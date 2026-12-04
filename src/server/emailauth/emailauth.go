package emailauth

import (
	"context"
	"crypto/rand"
	"crypto/sha256"
	"database/sql"
	"dekart/src/server/jwtkeys"
	"encoding/base64"
	"encoding/hex"
	"errors"
	"strings"
	"time"

	"github.com/golang-jwt/jwt"
	"github.com/google/uuid"
)

const audience = "dekart-email-login"
const sessionPrefix = "ems_"

var ErrInvalidLink = errors.New("invalid or expired sign-in link")

type RateLimitedError struct{ RetryAfter time.Duration }

func (e *RateLimitedError) Error() string { return "too many sign-in links requested" }

type Store struct {
	db                          *sql.DB
	privateKeyPEM, publicKeyPEM []byte
	sessionLifetime             time.Duration
	now                         func() time.Time
}

// NewStore uses the shared signing keys and an injected clock for fixed session deadlines.
func NewStore(db *sql.DB, privateKeyPEM, publicKeyPEM []byte, sessionLifetime time.Duration, now func() time.Time) *Store {
	return &Store{db: db, privateKeyPEM: privateKeyPEM, publicKeyPEM: publicKeyPEM, sessionLifetime: sessionLifetime, now: now}
}

// RequestLink records an attempt before counting so concurrent senders include earlier sends.
func (s *Store) RequestLink(ctx context.Context, email string, send func(linkToken string) error) (time.Duration, error) {
	email = strings.ToLower(strings.TrimSpace(email))
	now := s.now().UTC()
	if _, err := s.db.ExecContext(ctx, "DELETE FROM email_login_sends WHERE created_at <= $1", now.Add(-24*time.Hour)); err != nil {
		return 0, err
	}
	if _, err := s.db.ExecContext(ctx, "DELETE FROM email_sessions WHERE expires_at <= $1", now); err != nil {
		return 0, err
	}
	id := uuid.NewString()
	if _, err := s.db.ExecContext(ctx, "INSERT INTO email_login_sends (id,email,created_at) VALUES ($1,$2,$3)", id, email, now); err != nil {
		return 0, err
	}
	retryAfter, err := s.sendLimit(ctx, email, now)
	// A refused request must not consume a send, including a failed database check.
	if err != nil || retryAfter > 0 {
		_, deleteErr := s.db.ExecContext(ctx, "DELETE FROM email_login_sends WHERE id = $1", id)
		if deleteErr != nil {
			return 0, deleteErr
		}
		if err != nil {
			return 0, err
		}
		return retryAfter, &RateLimitedError{RetryAfter: retryAfter}
	}
	key, err := jwtkeys.ParseRSAPrivateKeyFromPEM(s.privateKeyPEM)
	if err != nil {
		return 0, err
	}
	token, err := jwt.NewWithClaims(jwt.SigningMethodRS256, jwt.StandardClaims{Audience: audience, Subject: email, IssuedAt: now.Unix(), ExpiresAt: now.Add(15 * time.Minute).Unix()}).SignedString(key)
	if err != nil {
		return 0, err
	}
	if err = send(token); err != nil {
		return 0, err
	}
	return time.Minute, nil
}

// sendLimit includes this attempt and returns the longest wait required by any exceeded window.
func (s *Store) sendLimit(ctx context.Context, email string, now time.Time) (time.Duration, error) {
	rows, err := s.db.QueryContext(ctx, "SELECT created_at FROM email_login_sends WHERE email = $1 AND created_at > $2 ORDER BY created_at", email, now.Add(-24*time.Hour))
	if err != nil {
		return 0, err
	}
	defer rows.Close()
	windows := []time.Duration{time.Minute, time.Hour, 24 * time.Hour}
	limits := []int{1, 5, 10}
	counts := [3]int{}
	var first [3]time.Time
	for rows.Next() {
		var created time.Time
		if err := rows.Scan(&created); err != nil {
			return 0, err
		}
		for i, window := range windows {
			if created.After(now.Add(-window)) {
				counts[i]++
				if first[i].IsZero() {
					first[i] = created
				}
			}
		}
	}
	if err := rows.Err(); err != nil {
		return 0, err
	}
	var wait time.Duration
	for i, limit := range limits {
		if counts[i] > limit {
			remaining := first[i].Add(windows[i]).Sub(now)
			if remaining > wait {
				wait = remaining
			}
		}
	}
	return wait, nil
}

// SignIn verifies only email-link JWTs; each use creates an independent session.
func (s *Store) SignIn(ctx context.Context, linkToken string) (string, string, error) {
	key, err := jwtkeys.ParseRSAPublicKeyFromPEM(s.publicKeyPEM)
	if err != nil {
		return "", "", err
	}
	claims := &jwt.StandardClaims{}
	parser := jwt.Parser{ValidMethods: []string{jwt.SigningMethodRS256.Alg()}, SkipClaimsValidation: true}
	token, err := parser.ParseWithClaims(linkToken, claims, func(*jwt.Token) (interface{}, error) { return key, nil })
	now := s.now().UTC()
	// The injected clock determines expiry rather than jwt's process-wide clock.
	if err != nil || !token.Valid || claims.Audience != audience || claims.Subject == "" || claims.ExpiresAt <= now.Unix() || claims.IssuedAt > now.Unix() {
		return "", "", ErrInvalidLink
	}
	email := strings.ToLower(strings.TrimSpace(claims.Subject))
	random := make([]byte, 32)
	if _, err = rand.Read(random); err != nil {
		return "", "", err
	}
	session := sessionPrefix + base64.RawURLEncoding.EncodeToString(random)
	_, err = s.db.ExecContext(ctx, "INSERT INTO email_sessions (token_hash,email,created_at,expires_at) VALUES ($1,$2,$3,$4)", sessionHash(session), email, now, now.Add(s.sessionLifetime))
	if err != nil {
		return "", "", err
	}
	return session, email, nil
}

// SessionEmail resolves active sessions without extending their deadline.
func (s *Store) SessionEmail(ctx context.Context, sessionToken string) (string, error) {
	var email string
	err := s.db.QueryRowContext(ctx, "SELECT email FROM email_sessions WHERE token_hash = $1 AND expires_at > $2", sessionHash(sessionToken), s.now().UTC()).Scan(&email)
	if errors.Is(err, sql.ErrNoRows) {
		return "", nil
	}
	return email, err
}

// DeleteSession makes the next request unauthenticated, even when called repeatedly.
func (s *Store) DeleteSession(ctx context.Context, sessionToken string) error {
	_, err := s.db.ExecContext(ctx, "DELETE FROM email_sessions WHERE token_hash = $1", sessionHash(sessionToken))
	return err
}

func IsSessionToken(token string) bool { return strings.HasPrefix(token, sessionPrefix) }

// sessionHash keeps bearer credentials out of stored rows.
func sessionHash(token string) string {
	hash := sha256.Sum256([]byte(token))
	return hex.EncodeToString(hash[:])
}
