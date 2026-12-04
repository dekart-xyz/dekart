package user

import (
	"context"
	"flag"
	"fmt"
	"golang.org/x/oauth2"
	"net/http"
	"net/http/httptest"
	"net/url"
	"os"
	"os/exec"
	"testing"

	"dekart/src/server/emailauth"
	"github.com/stretchr/testify/require"
)

// A subprocess observes startup refusal without replacing the logger's exit behavior.
func TestRequireEmailStartup(t *testing.T) {
	if args := flag.Args(); len(args) == 1 {
		mode := args[0]
		config := ClaimsCheckConfig{RequireEmail: true}
		if mode == "google" || mode == "both" {
			config.GoogleOAuthClientId = "test-client"
			config.GoogleOAuthSecret = "test-secret"
		}
		if mode == "email" || mode == "both" {
			config.EmailAuth = emailauth.NewStore(nil, nil, nil, 0, nil)
		}
		NewClaimsCheck(config, nil)
		return
	}
	for _, mode := range []string{"google", "email", "both", "neither"} {
		t.Run(mode, func(t *testing.T) {
			cmd := exec.Command(os.Args[0], "-test.run=^TestRequireEmailStartup$", "--", mode)
			output, err := cmd.CombinedOutput()
			if mode == "neither" {
				require.Error(t, err)
				require.Contains(t, string(output), "sign-in method")
			} else {
				require.NoError(t, err, "%s", output)
			}
		})
	}
}

// A real token-info response proves Google sign-in still works with the renamed requirement.
func TestRequireEmailGoogleSignIn(t *testing.T) {
	google := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		require.Equal(t, "google-token", r.URL.Query().Get("access_token"))
		w.Header().Set("Content-Type", "application/json")
		_, _ = w.Write([]byte(`{"email":"Alice@Company.com","scope":"email profile"}`))
	}))
	defer google.Close()
	for _, withEmail := range []bool{false, true} {
		t.Run(fmt.Sprintf("email=%t", withEmail), func(t *testing.T) {
			config := ClaimsCheckConfig{RequireEmail: true, GoogleOAuthClientId: "test", GoogleOAuthSecret: "test"}
			if withEmail {
				config.EmailAuth = emailauth.NewStore(nil, nil, nil, 0, nil)
			}
			check := NewClaimsCheck(config, nil)
			transport := &googleTokenTransport{target: google.URL}
			client := &http.Client{Transport: transport}
			req := httptest.NewRequest("GET", "/", nil)
			req = req.WithContext(context.WithValue(req.Context(), oauth2.HTTPClient, client))
			req.Header.Set("Authorization", "Bearer google-token")
			claims := GetClaims(check.GetContext(req))
			require.NotNil(t, claims)
			require.Equal(t, "alice@company.com", claims.Email)
			require.Equal(t, "google-token", claims.AccessToken)
		})
	}
}

type googleTokenTransport struct{ target string }

// Point only token-info calls at the local HTTP server; never contact Google in this test.
func (g *googleTokenTransport) RoundTrip(req *http.Request) (*http.Response, error) {
	target, err := url.Parse(g.target)
	if err != nil {
		return nil, err
	}
	copy := req.Clone(req.Context())
	copy.URL.Scheme = target.Scheme
	copy.URL.Host = target.Host
	return http.DefaultTransport.RoundTrip(copy)
}
