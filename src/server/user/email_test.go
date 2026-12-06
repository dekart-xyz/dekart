package user

import (
	"context"
	"crypto/rsa"
	"crypto/x509"
	"database/sql"
	"encoding/base64"
	"encoding/pem"
	"golang.org/x/oauth2"
	"io"
	"net/http"
	"net/http/httptest"
	"os"
	"os/exec"
	"strconv"
	"strings"
	"testing"
	"time"

	"dekart/src/server/emailauth"
	"github.com/stretchr/testify/require"
)

func TestNormalizeEmail(t *testing.T) {
	require.Equal(t, "alice@company.com", NormalizeEmail(" Alice@Company.com "))
	require.Equal(t, UnknownEmail, NormalizeEmail(UnknownEmail))
	check := NewClaimsCheck(ClaimsCheckConfig{DevClaims: true}, nil)
	req := httptest.NewRequest("GET", "/", nil)
	req.Header.Set("X-Dekart-Claim-Email", " Alice@Company.com ")
	require.Equal(t, "alice@company.com", GetClaims(check.GetContext(req)).Email)
}

func TestEmailSessionClaims(t *testing.T) {
	key, pub := generateDeviceJWTKeyPair(t)
	// Use the same key helper as device tests and the public emailauth contract.
	priv := encodeEmailTestKey(key)
	db, err := sql.Open("sqlite3", ":memory:")
	require.NoError(t, err)
	defer db.Close()
	migration, err := os.ReadFile("../../../sqlite/migrations/000056_email_login.up.sql")
	require.NoError(t, err)
	_, err = db.Exec(string(migration))
	require.NoError(t, err)
	store := emailauth.NewStore(db, priv, pub, time.Hour, time.Now)
	var link string
	_, err = store.RequestLink(context.Background(), "Alice@Company.com", func(s string) error { link = s; return nil })
	require.NoError(t, err)
	token, _, err := store.SignIn(context.Background(), link)
	require.NoError(t, err)
	t.Setenv("DEKART_CLOUD", "1")
	check := NewClaimsCheck(ClaimsCheckConfig{RequireGoogleOAuth: true, RequireEmailLink: true, GoogleOAuthClientId: "test", GoogleOAuthSecret: "test", EmailAuthStore: store}, db)
	googleCalls := 0
	client := &http.Client{Transport: emailGoogleTransport{calls: &googleCalls}}
	req := httptest.NewRequest("GET", "/", nil).WithContext(context.WithValue(context.Background(), oauth2.HTTPClient, client))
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
	req.Header.Set("Authorization", "Bearer "+link)
	require.Nil(t, GetClaims(check.GetContext(req)))
	require.Equal(t, 0, googleCalls)
}

func encodeEmailTestKey(key *rsa.PrivateKey) []byte {
	return pem.EncodeToMemory(&pem.Block{Type: "RSA PRIVATE KEY", Bytes: x509.MarshalPKCS1PrivateKey(key)})
}

// Invalid combinations must stop startup, rather than silently selecting a provider.
func TestEmailAuthConflictingFlags(t *testing.T) {
	if os.Getenv("TEST_EMAIL_AUTH_CONFIG_CHILD") == "1" {
		config := ClaimsCheckConfig{RequireEmailLink: true}
		switch os.Getenv("TEST_EMAIL_AUTH_OTHER") {
		case "google":
			config.RequireGoogleOAuth = true
		case "iap":
			config.RequireIAP = true
		case "oidc":
			config.RequireOIDC = true
		case "amazon":
			config.RequireAmazonOIDC = true
		case "snowflake":
			config.RequireSnowflakeContext = true
		}
		NewClaimsCheck(config, nil)
		return
	}
	for _, other := range []string{"google", "iap", "oidc", "amazon", "snowflake"} {
		t.Run(other, func(t *testing.T) {
			cmd := exec.Command(os.Args[0], "-test.run=^TestEmailAuthConflictingFlags$")
			cmd.Env = append(os.Environ(), "TEST_EMAIL_AUTH_CONFIG_CHILD=1", "TEST_EMAIL_AUTH_OTHER="+other, "DEKART_CLOUD=", "DEKART_REQUIRE_EMAIL_LINK=1")
			output, err := cmd.CombinedOutput()
			require.Error(t, err)
			require.Contains(t, string(output), "mutually exclusive")
		})
	}
}

func TestDeviceTokenEmailAfterLowercaseMigration(t *testing.T) {
	key, pub := generateDeviceJWTKeyPair(t)
	t.Setenv(deviceAuthPublicKeyEnv, base64.StdEncoding.EncodeToString(pub))
	db, err := sql.Open("sqlite3", ":memory:")
	require.NoError(t, err)
	defer db.Close()
	createDeviceSessionFixture(t, db)
	check := NewClaimsCheck(ClaimsCheckConfig{RequireGoogleOAuth: true, GoogleOAuthClientId: "test", GoogleOAuthSecret: "test"}, db)
	req := httptest.NewRequest("GET", "/", nil)
	req.Header.Set("Authorization", "Bearer "+signDeviceToken(t, key, "User@Example.com", "workspace-1"))
	claims := GetClaims(check.GetContext(req))
	require.NotNil(t, claims)
	require.Equal(t, "user@example.com", claims.Email)
}

type emailGoogleTransport struct{ calls *int }

func (tr emailGoogleTransport) RoundTrip(req *http.Request) (*http.Response, error) {
	*tr.calls++
	return &http.Response{StatusCode: 200, Header: make(http.Header), Body: io.NopCloser(strings.NewReader(`{"email":"Alice@Company.com","scope":"email profile"}`))}, nil
}

func TestEmailConfigGoogleRouting(t *testing.T) {
	for _, google := range []bool{false, true} {
		t.Run(strconv.FormatBool(google), func(t *testing.T) {
			calls := 0
			client := &http.Client{Transport: emailGoogleTransport{calls: &calls}}
			check := NewClaimsCheck(ClaimsCheckConfig{RequireGoogleOAuth: google, RequireEmailLink: !google, GoogleOAuthClientId: "test", GoogleOAuthSecret: "test"}, nil)
			req := httptest.NewRequest("GET", "/", nil).WithContext(context.WithValue(context.Background(), oauth2.HTTPClient, client))
			req.Header.Set("Authorization", "Bearer google-token")
			claims := GetClaims(check.GetContext(req))
			if google {
				require.NotNil(t, claims)
				require.Equal(t, "alice@company.com", claims.Email)
				require.Equal(t, "google-token", claims.AccessToken)
				require.Equal(t, 1, calls)
			} else {
				require.Nil(t, claims)
				require.Zero(t, calls)
			}
		})
	}
}
