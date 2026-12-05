package emailauth_test

import (
	"context"
	"crypto/rand"
	"crypto/rsa"
	"crypto/x509"
	"database/sql"
	"encoding/pem"
	"errors"
	"os"
	"strings"
	"sync"
	"sync/atomic"
	"testing"
	"time"

	"dekart/src/server/emailauth"
	"github.com/golang-jwt/jwt"
	_ "github.com/mattn/go-sqlite3"
	"github.com/stretchr/testify/require"
)

func setup(t *testing.T) (*emailauth.Store, *sql.DB, *time.Time, *rsa.PrivateKey) {
	t.Helper()
	db, err := sql.Open("sqlite3", ":memory:")
	require.NoError(t, err)
	db.SetMaxOpenConns(1)
	t.Cleanup(func() { db.Close() })
	migration, err := os.ReadFile("../../../sqlite/migrations/000056_email_login.up.sql")
	require.NoError(t, err)
	_, err = db.Exec(string(migration))
	require.NoError(t, err)
	key, err := rsa.GenerateKey(rand.Reader, 2048)
	require.NoError(t, err)
	priv := pem.EncodeToMemory(&pem.Block{Type: "RSA PRIVATE KEY", Bytes: x509.MarshalPKCS1PrivateKey(key)})
	pubDER, err := x509.MarshalPKIXPublicKey(&key.PublicKey)
	require.NoError(t, err)
	pub := pem.EncodeToMemory(&pem.Block{Type: "PUBLIC KEY", Bytes: pubDER})
	now := time.Now().UTC().Truncate(time.Second)
	return emailauth.NewStore(db, priv, pub, 2*time.Hour, func() time.Time { return now }), db, &now, key
}

func request(t *testing.T, s *emailauth.Store, email string) string {
	t.Helper()
	var token string
	wait, err := s.RequestLink(context.Background(), email, func(v string) error { token = v; return nil })
	require.NoError(t, err)
	require.Equal(t, time.Minute, wait)
	require.NotEmpty(t, token)
	return token
}

func TestLinksAndSessions(t *testing.T) {
	s, db, now, key := setup(t)
	ctx := context.Background()
	link := request(t, s, "Alice@Company.com ")
	first, email, err := s.SignIn(ctx, link)
	require.NoError(t, err)
	require.Equal(t, "alice@company.com", email)
	require.True(t, emailauth.IsSessionToken(first))
	require.NotContains(t, first, "alice")
	second, _, err := s.SignIn(ctx, link)
	require.NoError(t, err)
	require.NotEqual(t, first, second)
	email, err = s.SessionEmail(ctx, first)
	require.NoError(t, err)
	require.Equal(t, "alice@company.com", email)
	var hash string
	require.NoError(t, db.QueryRow("SELECT token_hash FROM email_sessions LIMIT 1").Scan(&hash))
	require.NotEqual(t, first, hash)
	require.NoError(t, s.DeleteSession(ctx, first))
	require.NoError(t, s.DeleteSession(ctx, first))
	email, err = s.SessionEmail(ctx, first)
	require.NoError(t, err)
	require.Empty(t, email)
	// Revoking one session leaves the other active; reads do not extend its deadline.
	*now = now.Add(time.Hour)
	email, err = s.SessionEmail(ctx, second)
	require.NoError(t, err)
	require.Equal(t, "alice@company.com", email)
	*now = now.Add(time.Hour)
	email, err = s.SessionEmail(ctx, second)
	require.NoError(t, err)
	require.Empty(t, email)
	_, _, err = s.SignIn(ctx, link)
	require.ErrorIs(t, err, emailauth.ErrInvalidLink)
	// A valid signature for the device audience must not grant an email session.
	device, err := jwt.NewWithClaims(jwt.SigningMethodRS256, jwt.MapClaims{"aud": "dekart-device-auth", "email": "alice@company.com", "exp": now.Add(time.Hour).Unix()}).SignedString(key)
	require.NoError(t, err)
	_, _, err = s.SignIn(ctx, device)
	require.ErrorIs(t, err, emailauth.ErrInvalidLink)
	_, _, err = s.SignIn(ctx, link+"tampered")
	require.ErrorIs(t, err, emailauth.ErrInvalidLink)
	require.False(t, emailauth.IsSessionToken(link))
}

func TestLinkExpiresAtFifteenMinutes(t *testing.T) {
	s, _, now, _ := setup(t)
	link := request(t, s, "alice@company.com")
	*now = now.Add(15 * time.Minute)
	_, _, err := s.SignIn(context.Background(), link)
	require.ErrorIs(t, err, emailauth.ErrInvalidLink)
}

func TestSendLimits(t *testing.T) {
	for _, tc := range []struct {
		name   string
		count  int
		step   time.Duration
		window time.Duration
	}{{"minute", 1, 0, time.Minute}, {"hour", 5, time.Minute, time.Hour}, {"day", 10, time.Hour, 24 * time.Hour}} {
		t.Run(tc.name, func(t *testing.T) {
			s, db, now, _ := setup(t)
			start := *now
			for i := 0; i < tc.count; i++ {
				request(t, s, "alice@company.com")
				*now = now.Add(tc.step)
			}
			_, err := s.RequestLink(context.Background(), " ALICE@Company.com ", func(string) error { t.Fatal("limited request sent"); return nil })
			var limited *emailauth.RateLimitedError
			require.ErrorAs(t, err, &limited)
			require.Positive(t, limited.RetryAfter)
			var count int
			require.NoError(t, db.QueryRow("SELECT COUNT(*) FROM email_login_sends").Scan(&count))
			require.Equal(t, tc.count, count)
			*now = start.Add(tc.window)
			request(t, s, "alice@company.com")
		})
	}
}

func TestFailedSendCounts(t *testing.T) {
	s, _, _, _ := setup(t)
	failure := errors.New("send failed")
	_, err := s.RequestLink(context.Background(), "alice@company.com", func(string) error { return failure })
	require.ErrorIs(t, err, failure)
	_, err = s.RequestLink(context.Background(), "alice@company.com", func(string) error { t.Fatal("must not send"); return nil })
	var limited *emailauth.RateLimitedError
	require.ErrorAs(t, err, &limited)
}

func TestConcurrentSendLimits(t *testing.T) {
	s, db, _, _ := setup(t)
	var sent atomic.Int32
	var wg sync.WaitGroup
	start := make(chan struct{})
	for i := 0; i < 32; i++ {
		wg.Add(1)
		go func() {
			defer wg.Done()
			<-start
			_, err := s.RequestLink(context.Background(), "alice@company.com", func(string) error { sent.Add(1); return nil })
			if err != nil {
				var limited *emailauth.RateLimitedError
				if !errors.As(err, &limited) {
					t.Errorf("request: %v", err)
				}
			}
		}()
	}
	close(start)
	wg.Wait()
	require.LessOrEqual(t, sent.Load(), int32(1))
	var count int
	require.NoError(t, db.QueryRow("SELECT COUNT(*) FROM email_login_sends").Scan(&count))
	require.Equal(t, int(sent.Load()), count)
}

func TestMalformedLinks(t *testing.T) {
	s, _, _, _ := setup(t)
	for _, token := range []string{"", "invalid", strings.Repeat("a", 100)} {
		_, _, err := s.SignIn(context.Background(), token)
		require.ErrorIs(t, err, emailauth.ErrInvalidLink)
	}
}
