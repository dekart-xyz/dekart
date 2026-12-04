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
	"sync"
	"sync/atomic"
	"testing"
	"time"

	"dekart/src/server/emailauth"
	"github.com/golang-jwt/jwt"
	_ "github.com/mattn/go-sqlite3"
	"github.com/stretchr/testify/require"
)

// fixture loads the production migration and uses a controllable clock.
func fixture(t *testing.T) (*emailauth.Store, *sql.DB, *time.Time, *rsa.PrivateKey) {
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
	return emailauth.NewStore(db, priv, pub, 90*24*time.Hour, func() time.Time { return now }), db, &now, key
}

// request captures the link as the mail transport would receive it.
func request(t *testing.T, s *emailauth.Store, email string) string {
	t.Helper()
	var token string
	wait, err := s.RequestLink(context.Background(), email, func(v string) error { token = v; return nil })
	require.NoError(t, err)
	require.Equal(t, time.Minute, wait)
	require.NotEmpty(t, token)
	return token
}

func TestLinkSessions(t *testing.T) {
	s, db, now, _ := fixture(t)
	ctx := context.Background()
	link := request(t, s, "Alice@Company.com ")
	first, email, err := s.SignIn(ctx, link)
	require.NoError(t, err)
	require.Equal(t, "alice@company.com", email)
	require.True(t, emailauth.IsSessionToken(first))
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
	*now = now.Add(90*24*time.Hour - time.Second)
	email, err = s.SessionEmail(ctx, second)
	require.NoError(t, err)
	require.NotEmpty(t, email)
	*now = now.Add(time.Second)
	email, err = s.SessionEmail(ctx, second)
	require.NoError(t, err)
	require.Empty(t, email)
}

func TestInvalidLinks(t *testing.T) {
	for _, kind := range []string{"expired", "tampered", "wrong audience", "device"} {
		t.Run(kind, func(t *testing.T) {
			s, _, now, key := fixture(t)
			ctx := context.Background()
			link := request(t, s, "alice@company.com")
			switch kind {
			case "expired":
				*now = now.Add(15 * time.Minute)
			case "tampered":
				link = link[:len(link)-10] + "AAAAAAAAAA"
			default:
				aud := "other"
				if kind == "device" {
					aud = "dekart-device-auth"
				}
				var err error
				link, err = jwt.NewWithClaims(jwt.SigningMethodRS256, jwt.MapClaims{"iss": "dekart.xyz", "email": "alice@company.com", "aud": aud, "exp": now.Add(time.Hour).Unix()}).SignedString(key)
				require.NoError(t, err)
			}
			_, _, err := s.SignIn(ctx, link)
			require.ErrorIs(t, err, emailauth.ErrInvalidLink)
		})
	}
}

func TestSendLimits(t *testing.T) {
	for _, tc := range []struct {
		name  string
		count int
		step  time.Duration
		wait  time.Duration
	}{{"minute", 1, 0, time.Minute}, {"hour", 5, time.Minute, 55 * time.Minute}, {"day", 10, time.Hour, 14 * time.Hour}} {
		t.Run(tc.name, func(t *testing.T) {
			s, _, now, _ := fixture(t)
			ctx := context.Background()
			for i := 0; i < tc.count; i++ {
				request(t, s, "alice@company.com")
				*now = now.Add(tc.step)
			}
			_, err := s.RequestLink(ctx, " ALICE@COMPANY.COM ", func(string) error { t.Fatal("throttled send called"); return nil })
			var limited *emailauth.RateLimitedError
			require.ErrorAs(t, err, &limited)
			require.Equal(t, tc.wait, limited.RetryAfter)
			*now = now.Add(tc.wait)
			request(t, s, "alice@company.com")
		})
	}
}

func TestFailedSendCountsAcrossStores(t *testing.T) {
	s, db, now, key := fixture(t)
	ctx := context.Background()
	failure := errors.New("mail unavailable")
	_, err := s.RequestLink(ctx, "alice@company.com", func(string) error { return failure })
	require.ErrorIs(t, err, failure)
	priv := pem.EncodeToMemory(&pem.Block{Type: "RSA PRIVATE KEY", Bytes: x509.MarshalPKCS1PrivateKey(key)})
	pubDER, err := x509.MarshalPKIXPublicKey(&key.PublicKey)
	require.NoError(t, err)
	pub := pem.EncodeToMemory(&pem.Block{Type: "PUBLIC KEY", Bytes: pubDER})
	s = emailauth.NewStore(db, priv, pub, time.Hour, func() time.Time { return *now })
	_, err = s.RequestLink(ctx, "alice@company.com", func(string) error { t.Fatal("send called"); return nil })
	var limited *emailauth.RateLimitedError
	require.ErrorAs(t, err, &limited)
	*now = now.Add(25 * time.Hour)
	request(t, s, "alice@company.com")
	var count int
	require.NoError(t, db.QueryRow("SELECT COUNT(*) FROM email_login_sends").Scan(&count))
	require.Equal(t, 1, count)
}

// Concurrent requests previously delivered several links inside the one-minute limit.
func TestConcurrentSendLimits(t *testing.T) {
	s, db, now, key := fixture(t)
	priv := pem.EncodeToMemory(&pem.Block{Type: "RSA PRIVATE KEY", Bytes: x509.MarshalPKCS1PrivateKey(key)})
	pubDER, err := x509.MarshalPKIXPublicKey(&key.PublicKey)
	require.NoError(t, err)
	pub := pem.EncodeToMemory(&pem.Block{Type: "PUBLIC KEY", Bytes: pubDER})
	other := emailauth.NewStore(db, priv, pub, time.Hour, func() time.Time { return *now })
	stores := []*emailauth.Store{s, other}
	const requests = 32
	start := make(chan struct{})
	results := make(chan error, requests)
	var delivered atomic.Int32
	var ready sync.WaitGroup
	ready.Add(requests)
	for i := 0; i < requests; i++ {
		go func(store *emailauth.Store) {
			ready.Done()
			<-start
			_, err := store.RequestLink(context.Background(), " Alice@Company.com ", func(string) error {
				delivered.Add(1)
				return nil
			})
			results <- err
		}(stores[i%len(stores)])
	}
	ready.Wait()
	close(start)
	for i := 0; i < requests; i++ {
		err := <-results
		if err != nil {
			var limited *emailauth.RateLimitedError
			require.ErrorAs(t, err, &limited)
		}
	}
	require.LessOrEqual(t, delivered.Load(), int32(1), "at most one link may be delivered at the fixed time")
	var stored int32
	require.NoError(t, db.QueryRow("SELECT COUNT(*) FROM email_login_sends").Scan(&stored))
	require.Equal(t, delivered.Load(), stored, "refused requests must leave no send row")
}

func TestRefusedSendLeavesNoRow(t *testing.T) {
	s, db, _, _ := fixture(t)
	request(t, s, "alice@company.com")
	_, err := s.RequestLink(context.Background(), "alice@company.com", func(string) error {
		t.Error("refused request delivered a link")
		return nil
	})
	var limited *emailauth.RateLimitedError
	require.ErrorAs(t, err, &limited)
	var stored int
	require.NoError(t, db.QueryRow("SELECT COUNT(*) FROM email_login_sends").Scan(&stored))
	require.Equal(t, 1, stored)
}
