package app

import (
	"bytes"
	"encoding/base64"
	"net/http/httptest"
	"net/url"
	"testing"

	pb "dekart/src/proto"
	"dekart/src/server/dekart"
	"github.com/rs/zerolog"
	"github.com/rs/zerolog/log"
	"github.com/stretchr/testify/require"
	"google.golang.org/protobuf/proto"
)

// Both setting names must still expose the existing Google sign-in route.
func TestConfigureEmailRequirement(t *testing.T) {
	for _, setting := range []string{"DEKART_REQUIRE_EMAIL", "DEKART_REQUIRE_GOOGLE_OAUTH"} {
		t.Run(setting, func(t *testing.T) {
			for _, name := range []string{"DEKART_REQUIRE_EMAIL", "DEKART_REQUIRE_GOOGLE_OAUTH", "DEKART_EMAIL_LOGIN", "DEKART_REQUIRE_IAP", "DEKART_REQUIRE_OIDC", "DEKART_REQUIRE_AMAZON_OIDC", "DEKART_REQUIRE_SNOWFLAKE_CONTEXT", "DEKART_DEV_CLAIMS"} {
				t.Setenv(name, "")
			}
			t.Setenv(setting, "1")
			t.Setenv("DEKART_GOOGLE_OAUTH_CLIENT_ID", "test-client")
			t.Setenv("DEKART_GOOGLE_OAUTH_SECRET", "test-secret")
			var logs bytes.Buffer
			old := log.Logger
			log.Logger = zerolog.New(&logs)
			defer func() { log.Logger = old }()
			server := Configure(&dekart.Server{}, nil)
			state, err := proto.Marshal(&pb.AuthState{Action: pb.AuthState_ACTION_REQUEST_CODE, UiUrl: "http://localhost/", AuthUrl: "http://localhost/api/v1/authenticate"})
			require.NoError(t, err)
			request := httptest.NewRequest("GET", "/api/v1/authenticate?state="+url.QueryEscape(base64.StdEncoding.EncodeToString(state)), nil)
			response := httptest.NewRecorder()
			server.Handler.ServeHTTP(response, request)
			require.Equal(t, 302, response.Code)
			destination, err := url.Parse(response.Header().Get("Location"))
			require.NoError(t, err)
			require.Equal(t, "accounts.google.com", destination.Host)
			require.Equal(t, "test-client", destination.Query().Get("client_id"))
			if setting == "DEKART_REQUIRE_GOOGLE_OAUTH" {
				require.Contains(t, logs.String(), "use DEKART_REQUIRE_EMAIL instead")
			}
		})
	}
}

func TestEmailRequirementNeedsLicense(t *testing.T) {
	clearStartupLicenseEnv(t)
	t.Setenv("DEKART_REQUIRE_EMAIL", "1")
	_, err := ValidateStartupLicense(StartupLicenseConfig{}, validTestLicense)
	require.ErrorContains(t, err, "DEKART_LICENSE_KEY")
}
