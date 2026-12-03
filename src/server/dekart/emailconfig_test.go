package dekart

import (
	"github.com/stretchr/testify/require"
	"testing"
	"time"
)

func TestEmailLoginConfig(t *testing.T) {
	for _, name := range []string{"DEKART_CLOUD", "DEKART_REQUIRE_GOOGLE_OAUTH", "DEKART_RESEND_API_KEY", "DEKART_RESEND_FROM_EMAIL", "DEKART_APP_URL", "DEKART_EMAIL_SESSION_DAYS"} {
		t.Run(name, func(t *testing.T) {
			for k, v := range map[string]string{"DEKART_EMAIL_LOGIN": "1", "DEKART_CLOUD": "1", "DEKART_REQUIRE_GOOGLE_OAUTH": "1", "DEKART_RESEND_API_KEY": "test", "DEKART_RESEND_FROM_EMAIL": "test@dekart.xyz", "DEKART_APP_URL": "https://dekart.xyz", "DEKART_EMAIL_SESSION_DAYS": "90"} {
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
	for k, v := range map[string]string{"DEKART_EMAIL_LOGIN": "1", "DEKART_CLOUD": "1", "DEKART_REQUIRE_GOOGLE_OAUTH": "1", "DEKART_RESEND_API_KEY": "test", "DEKART_RESEND_FROM_EMAIL": "test@dekart.xyz", "DEKART_APP_URL": "https://dekart.xyz", "DEKART_EMAIL_SESSION_DAYS": ""} {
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
