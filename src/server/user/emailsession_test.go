package user

import (
	"context"
	"database/sql"
	"dekart/src/server/emailauth"
	"dekart/src/server/jwtkeys"
	"fmt"
	"net/http"
	"net/http/httptest"
	"os"
	"testing"
	"time"

	_ "github.com/mattn/go-sqlite3"
	"github.com/stretchr/testify/require"
)

type rejectGoogleTransport struct{ t *testing.T }

func (r rejectGoogleTransport) RoundTrip(*http.Request) (*http.Response, error) {
	r.t.Fatal("email bearer reached Google")
	return nil, nil
}

func TestEmailSessionContext(t *testing.T) {
	for _, google := range []bool{false, true} {
		t.Run(fmt.Sprintf("google=%t", google), func(t *testing.T) {

			db, err := sql.Open("sqlite3", ":memory:")
			require.NoError(t, err)
			defer db.Close()
			db.SetMaxOpenConns(1)
			migration, err := os.ReadFile("../../../sqlite/migrations/000056_email_login.up.sql")
			require.NoError(t, err)
			_, err = db.Exec(string(migration))
			require.NoError(t, err)
			migration, err = os.ReadFile("../../../sqlite/migrations/000046_create_instance_keys.up.sql")
			require.NoError(t, err)
			_, err = db.Exec(string(migration))
			require.NoError(t, err)
			_, err = jwtkeys.EnsureBootstrapKeyInMemory(context.Background(), db)
			require.NoError(t, err)
			priv, pub, err := jwtkeys.GetBootstrapKeyPairFromMemory()
			require.NoError(t, err)
			now := time.Now()
			store := emailauth.NewStore(db, priv, pub, time.Hour, func() time.Time { return now })
			var link string
			_, err = store.RequestLink(context.Background(), "Alice@Company.com ", func(v string) error { link = v; return nil })
			require.NoError(t, err)
			token, _, err := store.SignIn(context.Background(), link)
			require.NoError(t, err)
			old := http.DefaultTransport
			http.DefaultTransport = rejectGoogleTransport{t}
			defer func() { http.DefaultTransport = old }()
			config := ClaimsCheckConfig{RequireEmail: true, EmailAuth: store}
			if google {
				config.GoogleOAuthClientId = "test"
				config.GoogleOAuthSecret = "test"
			}
			check := NewClaimsCheck(config, db)
			req := httptest.NewRequest("GET", "/", nil)
			req.Header.Set("Authorization", "Bearer "+token)
			claims := GetClaims(check.GetContext(req))
			require.NotNil(t, claims)
			require.Equal(t, "alice@company.com", claims.Email)
			require.Empty(t, claims.AccessToken)
			require.Equal(t, token, claims.EmailSessionToken)
			require.NoError(t, store.DeleteSession(context.Background(), token))
			require.Nil(t, GetClaims(check.GetContext(req)))
			req.Header.Set("Authorization", "Bearer "+token+"unknown")
			require.Nil(t, GetClaims(check.GetContext(req)))
			check.EmailAuth = nil
			require.Nil(t, GetClaims(check.GetContext(req)))
			// A sign-in link must not be accepted as a device or Google bearer.
			req.Header.Set("Authorization", "Bearer "+link)
			require.Nil(t, GetClaims(check.GetContext(req)))
			check.EmailAuth = store
			expired, _, err := store.SignIn(context.Background(), link)
			require.NoError(t, err)
			now = now.Add(time.Hour)
			req.Header.Set("Authorization", "Bearer "+expired)
			require.Nil(t, GetClaims(check.GetContext(req)))
		})
	}
}

func TestGetContextNormalizesEmail(t *testing.T) {
	check := NewClaimsCheck(ClaimsCheckConfig{DevClaims: true}, nil)
	for _, tc := range []struct{ input, want string }{{" Alice@Company.com ", "alice@company.com"}, {UnknownEmail, UnknownEmail}} {
		req := httptest.NewRequest("GET", "/", nil)
		req.Header.Set("X-Dekart-Claim-Email", tc.input)
		claims := GetClaims(check.GetContext(req))
		require.NotNil(t, claims)
		require.Equal(t, tc.want, claims.Email)
	}
}
