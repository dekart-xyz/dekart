package emailauth

import (
	"context"
	"crypto/rand"
	"crypto/sha256"
	"database/sql"
	"dekart/src/server/jwtkeys"
	"encoding/hex"
	"errors"
	"strings"
	"time"

	"github.com/golang-jwt/jwt"
	"github.com/google/uuid"
)

const sessionPrefix = "dekart_email_"
const audience = "dekart-email-login"

var ErrInvalidLink = errors.New("invalid or expired sign-in link")

type RateLimitedError struct{ RetryAfter time.Duration }

func (e *RateLimitedError) Error() string {
	return "Too many sign-in links requested. Try again later."
}

type Store struct {
	db                          *sql.DB
	privateKeyPEM, publicKeyPEM []byte
	sessionLifetime             time.Duration
	now                         func() time.Time
}

// NewStore uses the shared signing keys and an injected clock for fixed session deadlines.
func NewStore(db *sql.DB, privateKeyPEM, publicKeyPEM []byte, sessionLifetime time.Duration, now func() time.Time) *Store {
	return &Store{
		db: db, privateKeyPEM: privateKeyPEM, publicKeyPEM: publicKeyPEM,
		sessionLifetime: sessionLifetime, now: now,
	}
}

// cleanup retains only sends that still affect limits and sessions that can authenticate.
func (s *Store) cleanup(ctx context.Context, now time.Time) error {
	if _, err := s.db.ExecContext(ctx, "DELETE FROM email_login_sends WHERE created_at <= $1", now.Add(-24*time.Hour)); err != nil {
		return err
	}
	_, err := s.db.ExecContext(ctx, "DELETE FROM email_sessions WHERE expires_at <= $1", now)
	return err
}

// RequestLink records the attempt before sending so delivery failures count across instances.
func (s *Store) RequestLink(ctx context.Context, email string, send func(linkToken string) error) (time.Duration, error) {
	email = strings.ToLower(strings.TrimSpace(email))
	now := s.now().UTC()
	if err := s.cleanup(ctx, now); err != nil {
		return 0, err
	}
	// Record before counting so requests on other instances see this attempt too.
	id := uuid.NewString()
	_, err := s.db.ExecContext(ctx, `
		INSERT INTO email_login_sends (id,email,created_at) VALUES ($1,$2,$3)`,
		id, email, now)
	if err != nil {
		return 0, err
	}
	sends, err := s.recentSends(ctx, email)
	if err != nil {
		return 0, err
	}
	var retry time.Duration
	for _, limit := range []struct {
		count  int
		window time.Duration
	}{{1, time.Minute}, {5, time.Hour}, {10, 24 * time.Hour}} {
		// This attempt is already included; only attempts beyond the allowed count are refused.
		if len(sends) > limit.count {
			wait := sends[limit.count].Add(limit.window).Sub(now)
			if wait > retry {
				retry = wait
			}
		}
	}
	if retry > 0 {
		// Refused attempts must not extend the wait for later requests.
		if _, err := s.db.ExecContext(ctx, "DELETE FROM email_login_sends WHERE id = $1", id); err != nil {
			return 0, err
		}
		return retry, &RateLimitedError{RetryAfter: retry}
	}
	key, err := jwtkeys.ParseRSAPrivateKeyFromPEM(s.privateKeyPEM)
	if err != nil {
		return 0, err
	}
	token, err := jwt.NewWithClaims(jwt.SigningMethodRS256, jwt.MapClaims{
		"iss": "dekart.xyz", "aud": audience, "email": email,
		"iat": now.Unix(), "exp": now.Add(15 * time.Minute).Unix(),
	}).SignedString(key)
	if err != nil {
		return 0, err
	}
	return time.Minute, send(token)
}

// recentSends closes the query before a send attempt needs the database connection.
func (s *Store) recentSends(ctx context.Context, email string) ([]time.Time, error) {
	rows, err := s.db.QueryContext(ctx, `
		SELECT created_at FROM email_login_sends
		WHERE email = $1 ORDER BY created_at DESC`, email)
	if err != nil {
		return nil, err
	}
	defer rows.Close()
	var sends []time.Time
	for rows.Next() {
		var at time.Time
		if err := rows.Scan(&at); err != nil {
			return nil, err
		}
		sends = append(sends, at)
	}
	return sends, rows.Err()
}

// SignIn validates a link with the injected clock and creates an independent opaque session.
func (s *Store) SignIn(ctx context.Context, linkToken string) (string, string, error) {
	key, err := jwtkeys.ParseRSAPublicKeyFromPEM(s.publicKeyPEM)
	if err != nil {
		return "", "", err
	}
	claims := jwt.MapClaims{}
	parser := jwt.Parser{ValidMethods: []string{jwt.SigningMethodRS256.Alg()}, SkipClaimsValidation: true}
	token, err := parser.ParseWithClaims(linkToken, claims, func(*jwt.Token) (interface{}, error) { return key, nil })
	if err != nil || !token.Valid {
		return "", "", ErrInvalidLink
	}
	email, _ := claims["email"].(string)
	exp, _ := claims["exp"].(float64)
	now := s.now().UTC()
	// Link and device tokens share keys but must never authenticate as each other.
	if !claims.VerifyAudience(audience, true) || !claims.VerifyIssuer("dekart.xyz", true) ||
		exp <= float64(now.Unix()) || email == "" {
		return "", "", ErrInvalidLink
	}
	email = strings.ToLower(strings.TrimSpace(email))
	if err := s.cleanup(ctx, now); err != nil {
		return "", "", err
	}
	buf := make([]byte, 32)
	if _, err := rand.Read(buf); err != nil {
		return "", "", err
	}
	session := sessionPrefix + hex.EncodeToString(buf)
	_, err = s.db.ExecContext(ctx, `
		INSERT INTO email_sessions (token_hash,email,created_at,expires_at)
		VALUES ($1,$2,$3,$4)`, tokenHash(session), email, now, now.Add(s.sessionLifetime))
	if err != nil {
		return "", "", err
	}
	return session, email, nil
}

// SessionEmail checks persistent state on every request so deletion takes effect immediately.
func (s *Store) SessionEmail(ctx context.Context, sessionToken string) (string, error) {
	now := s.now().UTC()
	if err := s.cleanup(ctx, now); err != nil {
		return "", err
	}
	var email string
	err := s.db.QueryRowContext(ctx, `
		SELECT email FROM email_sessions WHERE token_hash = $1 AND expires_at > $2`,
		tokenHash(sessionToken), now).Scan(&email)
	if errors.Is(err, sql.ErrNoRows) {
		return "", nil
	}
	return email, err
}

// DeleteSession signs out only the browser holding this token.
func (s *Store) DeleteSession(ctx context.Context, sessionToken string) error {
	_, err := s.db.ExecContext(ctx, "DELETE FROM email_sessions WHERE token_hash = $1", tokenHash(sessionToken))
	return err
}

func IsSessionToken(token string) bool { return strings.HasPrefix(token, sessionPrefix) }

// tokenHash keeps bearer credentials out of persistent storage.
func tokenHash(token string) string {
	sum := sha256.Sum256([]byte(token))
	return hex.EncodeToString(sum[:])
}
