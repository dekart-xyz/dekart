package dekart

import (
	"context"
	"dekart/src/proto"
	"dekart/src/server/emailauth"
	"github.com/stretchr/testify/require"
	"testing"
	"time"
)

func TestEmailLoginConfig(t *testing.T) {
	t.Setenv("DEKART_REQUIRE_GOOGLE_OAUTH", "")
	for _, name := range []string{"DEKART_CLOUD", "DEKART_REQUIRE_EMAIL", "DEKART_RESEND_API_KEY", "DEKART_RESEND_FROM_EMAIL", "DEKART_APP_URL", "DEKART_EMAIL_SESSION_DAYS"} {
		t.Run(name, func(t *testing.T) {
			for k, v := range map[string]string{"DEKART_EMAIL_LOGIN": "1", "DEKART_CLOUD": "1", "DEKART_REQUIRE_EMAIL": "1", "DEKART_RESEND_API_KEY": "test", "DEKART_RESEND_FROM_EMAIL": "test@dekart.xyz", "DEKART_APP_URL": "https://dekart.xyz", "DEKART_EMAIL_SESSION_DAYS": "90"} {
				t.Setenv(k, v)
			}
			t.Setenv(name, "")
			if name == "DEKART_EMAIL_SESSION_DAYS" {
				t.Setenv(name, "1.5")
			}
			_, err := emailSessionLifetime()
			require.Error(t, err)
		})
	}
	t.Setenv("DEKART_EMAIL_LOGIN", "")
	_, err := emailSessionLifetime()
	require.NoError(t, err)
}

func TestEmailLoginDefaultLifetime(t *testing.T) {
	for k, v := range map[string]string{"DEKART_EMAIL_LOGIN": "1", "DEKART_CLOUD": "1", "DEKART_REQUIRE_EMAIL": "1", "DEKART_RESEND_API_KEY": "test", "DEKART_RESEND_FROM_EMAIL": "test@dekart.xyz", "DEKART_APP_URL": "https://dekart.xyz", "DEKART_EMAIL_SESSION_DAYS": ""} {
		t.Setenv(k, v)
	}
	lifetime, err := emailSessionLifetime()
	require.NoError(t, err)
	require.Equal(t, 90*24*time.Hour, lifetime)
	for _, v := range []string{"0", "-1", "9999999999999999999"} {
		t.Setenv("DEKART_EMAIL_SESSION_DAYS", v)
		_, err = emailSessionLifetime()
		require.Error(t, err)
	}
}

// Public settings distinguish required sign-in from the available Google option.
func TestGetEnvSignInMethods(t *testing.T) {
	for _, tc := range []struct {
		name, required, legacy, google, email string
	}{
		{name: "google", required: "1", google: "1"},
		{name: "email", required: "1", email: "1"},
		{name: "both", required: "1", google: "1", email: "1"},
		{name: "legacy", legacy: "1", google: "1"},
	} {
		t.Run(tc.name, func(t *testing.T) {
			t.Setenv("DEKART_REQUIRE_EMAIL", tc.required)
			t.Setenv("DEKART_REQUIRE_GOOGLE_OAUTH", tc.legacy)
			t.Setenv("DEKART_GOOGLE_OAUTH_CLIENT_ID", tc.google)
			t.Setenv("DEKART_GOOGLE_OAUTH_SECRET", tc.google)
			server, _ := workspaceDeleteFixture(t)
			if tc.email == "1" {
				server.emailAuth = emailauth.NewStore(nil, nil, nil, 0, nil)
			}
			result, err := server.GetEnv(context.Background(), &proto.GetEnvRequest{})
			require.NoError(t, err)
			values := map[int32]string{}
			for _, v := range result.Variables {
				values[int32(v.Type)] = v.Value
			}
			require.Equal(t, "1", values[35], "sign-in must be required without being tied to Google")
			require.Equal(t, tc.google, values[36], "Google is offered only when configured")
			require.Equal(t, tc.email, values[34])
			_, oldSent := values[10]
			require.False(t, oldSent, "the old combined setting is no longer sent")
		})
	}
}

// Other authentication modes must not advertise the Google route that they do not serve.
func TestGetEnvGoogleSignInRequiresEmailMode(t *testing.T) {
	t.Setenv("DEKART_REQUIRE_EMAIL", "")
	t.Setenv("DEKART_REQUIRE_GOOGLE_OAUTH", "")
	t.Setenv("DEKART_REQUIRE_IAP", "1")
	t.Setenv("DEKART_GOOGLE_OAUTH_CLIENT_ID", "configured-client")
	t.Setenv("DEKART_GOOGLE_OAUTH_SECRET", "configured-secret")
	server, _ := workspaceDeleteFixture(t)
	result, err := server.GetEnv(context.Background(), &proto.GetEnvRequest{})
	require.NoError(t, err)
	for _, variable := range result.Variables {
		if int32(variable.Type) == 36 {
			require.Empty(t, variable.Value, "Google sign-in is unavailable outside the email sign-in mode")
			return
		}
	}
	t.Fatal("missing Google sign-in setting")
}
