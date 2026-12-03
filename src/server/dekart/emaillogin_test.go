package dekart

import (
	"context"
	"dekart/src/proto"
	"dekart/src/server/jwtkeys"
	"dekart/src/server/notifications"
	"dekart/src/server/user"
	"errors"
	"net/http/httptest"
	"net/url"
	"testing"

	"github.com/stretchr/testify/require"
	"google.golang.org/grpc/codes"
	"google.golang.org/grpc/status"
)

type failingLoginMail struct{ notifications.Service }

func (failingLoginMail) SendEmailLoginLink(context.Context, string, string) error {
	return errors.New("delivery failed")
}

func TestEmailLoginRPCs(t *testing.T) {
	s, _ := workspaceDeleteFixture(t)
	for k, v := range map[string]string{"DEKART_EMAIL_LOGIN": "1", "DEKART_REQUIRE_GOOGLE_OAUTH": "1", "DEKART_RESEND_API_KEY": "test", "DEKART_RESEND_FROM_EMAIL": "test@dekart.xyz", "DEKART_APP_URL": "https://dekart.xyz"} {
		t.Setenv(k, v)
	}
	_, err := jwtkeys.EnsureBootstrapKeyInMemory(context.Background(), s.db)
	require.NoError(t, err)
	s.notifications = failingLoginMail{notifications.NewNoop()}
	// The fixture uses all SQLite migrations, as production does.
	s.emailAuth = newEmailStore(s.db)
	for _, email := range []string{"person@gmail.com", "not an email"} {
		_, err := s.RequestEmailLink(context.Background(), &proto.RequestEmailLinkRequest{Email: email})
		require.Equal(t, codes.InvalidArgument, status.Code(err))
		require.Contains(t, err.Error(), "Use Continue with Google for personal email addresses.")
	}
	_, err = s.RequestEmailLink(context.Background(), &proto.RequestEmailLinkRequest{Email: "person@dekart.xyz"})
	require.Equal(t, codes.Unavailable, status.Code(err))
	env, err := s.GetEnv(context.Background(), &proto.GetEnvRequest{})
	require.NoError(t, err)
	found := false
	for _, v := range env.Variables {
		if v.Type == proto.GetEnvResponse_Variable_TYPE_EMAIL_LOGIN {
			require.Equal(t, "1", v.Value)
			found = true
		}
	}
	require.True(t, found)
}

type captureLoginMail struct {
	notifications.Service
	link *string
}

func (m captureLoginMail) SendEmailLoginLink(_ context.Context, _ string, link string) error {
	*m.link = link
	return nil
}

// emailServer uses the real migrations and enabled configuration without sending mail.
func emailServer(t *testing.T) Server {
	t.Helper()
	s, _ := workspaceDeleteFixture(t)
	for k, v := range map[string]string{"DEKART_EMAIL_LOGIN": "1", "DEKART_REQUIRE_GOOGLE_OAUTH": "1", "DEKART_RESEND_API_KEY": "test", "DEKART_RESEND_FROM_EMAIL": "test@dekart.xyz", "DEKART_APP_URL": "https://dekart.xyz"} {
		t.Setenv(k, v)
	}
	_, err := jwtkeys.EnsureBootstrapKeyInMemory(context.Background(), s.db)
	require.NoError(t, err)
	s.emailAuth = newEmailStore(s.db)
	return s
}

func TestEmailLoginAccountAndSignOut(t *testing.T) {
	s := emailServer(t)
	ctx := context.Background()
	var link string
	s.notifications = captureLoginMail{notifications.NewNoop(), &link}
	_, err := s.db.Exec("INSERT INTO users (email,sensitive_scope) VALUES ('alice@dekart.xyz','google scopes')")
	require.NoError(t, err)
	sent, err := s.RequestEmailLink(ctx, &proto.RequestEmailLinkRequest{Email: " Alice@Dekart.xyz ", Next: "/workspace/invite/test"})
	require.NoError(t, err)
	require.EqualValues(t, 60, sent.ResendAfterSeconds)
	parsed, err := url.Parse(link)
	require.NoError(t, err)
	require.Empty(t, parsed.RawQuery)
	require.Equal(t, "/login/email", parsed.Path)
	fragment, err := url.ParseQuery(parsed.Fragment)
	require.NoError(t, err)
	require.Equal(t, "/workspace/invite/test", fragment.Get("next"))
	signed, err := s.SignInWithEmailLink(ctx, &proto.SignInWithEmailLinkRequest{LinkToken: fragment.Get("token")})
	require.NoError(t, err)
	require.Equal(t, "alice@dekart.xyz", signed.Email)
	var scope string
	require.NoError(t, s.db.QueryRow("SELECT sensitive_scope FROM users WHERE email = $1", signed.Email).Scan(&scope))
	require.Equal(t, "google scopes", scope)
	other, err := s.SignInWithEmailLink(ctx, &proto.SignInWithEmailLinkRequest{LinkToken: fragment.Get("token")})
	require.NoError(t, err)
	check := user.NewClaimsCheck(user.ClaimsCheckConfig{RequireGoogleOAuth: true, GoogleOAuthClientId: "test", GoogleOAuthSecret: "test", EmailAuth: s.emailAuth}, s.db)
	request := httptest.NewRequest("GET", "/", nil)
	request.Header.Set("Authorization", "Bearer "+signed.SessionToken)
	authCtx := check.GetContext(request)
	require.NotNil(t, user.GetClaims(authCtx))
	_, err = s.SignOutEmailSession(authCtx, &proto.SignOutEmailSessionRequest{})
	require.NoError(t, err)
	require.Nil(t, user.GetClaims(check.GetContext(request)))
	email, err := s.emailAuth.SessionEmail(ctx, other.SessionToken)
	require.NoError(t, err)
	require.Equal(t, signed.Email, email)
	_, err = s.SignOutEmailSession(ctx, &proto.SignOutEmailSessionRequest{})
	require.NoError(t, err)
	_, err = s.SignInWithEmailLink(ctx, &proto.SignInWithEmailLinkRequest{LinkToken: "bad"})
	require.Equal(t, codes.Unauthenticated, status.Code(err))
	_, err = s.RequestEmailLink(ctx, &proto.RequestEmailLinkRequest{Email: "alice@dekart.xyz"})
	require.Equal(t, codes.ResourceExhausted, status.Code(err))
}

func TestEmailLoginNewAccountAndRedirect(t *testing.T) {
	for _, next := range []string{"https://evil.example/", "//evil.example/", ""} {
		t.Run(next, func(t *testing.T) {
			s := emailServer(t)
			var link string
			s.notifications = captureLoginMail{notifications.NewNoop(), &link}
			_, err := s.RequestEmailLink(context.Background(), &proto.RequestEmailLinkRequest{Email: "new@dekart.xyz", Next: next})
			require.NoError(t, err)
			parsed, err := url.Parse(link)
			require.NoError(t, err)
			fragment, err := url.ParseQuery(parsed.Fragment)
			require.NoError(t, err)
			require.False(t, fragment.Has("next"))
			signed, err := s.SignInWithEmailLink(context.Background(), &proto.SignInWithEmailLinkRequest{LinkToken: fragment.Get("token")})
			require.NoError(t, err)
			var scope string
			require.NoError(t, s.db.QueryRow("SELECT sensitive_scope FROM users WHERE email = $1", signed.Email).Scan(&scope))
			require.Empty(t, scope)
		})
	}
}

func TestEmailLoginDisabled(t *testing.T) {
	s := Server{}
	_, err := s.RequestEmailLink(context.Background(), &proto.RequestEmailLinkRequest{})
	require.Equal(t, codes.Unimplemented, status.Code(err))
	_, err = s.SignInWithEmailLink(context.Background(), &proto.SignInWithEmailLinkRequest{})
	require.Equal(t, codes.Unimplemented, status.Code(err))
	_, err = s.SignOutEmailSession(context.Background(), &proto.SignOutEmailSessionRequest{})
	require.NoError(t, err)
}

// Existing Google identities must retain their workspaces when signing in by email.
func TestEmailLoginPreservesMixedCaseGoogleAccount(t *testing.T) {
	s := emailServer(t)
	ctx := context.Background()
	var link string
	s.notifications = captureLoginMail{notifications.NewNoop(), &link}
	_, err := s.db.Exec(`INSERT INTO users (email,sensitive_scope) VALUES ('Alice@Dekart.xyz','existing Google scopes');
 INSERT INTO workspace_log (id,workspace_id,email,status,authored_by,role)
 VALUES ('mixed-case-member','delete-me','Alice@Dekart.xyz',1,'admin@example.com',2);
 INSERT INTO confirmation_log(workspace_log_id,accepted,authored_by)
 VALUES ('mixed-case-member',TRUE,'Alice@Dekart.xyz')`)
	require.NoError(t, err)
	before, err := s.getUserWorkspaces(ctx, "Alice@Dekart.xyz")
	require.NoError(t, err)
	require.Len(t, before, 1)
	// The account existed before the new migration ran at startup.
	execMigration(t, s.db, "sqlite/migrations/000057_lowercase_emails.up.sql")
	_, err = s.RequestEmailLink(ctx, &proto.RequestEmailLinkRequest{Email: "Alice@Dekart.xyz"})
	require.NoError(t, err)
	parsed, err := url.Parse(link)
	require.NoError(t, err)
	fragment, err := url.ParseQuery(parsed.Fragment)
	require.NoError(t, err)
	signed, err := s.SignInWithEmailLink(ctx, &proto.SignInWithEmailLinkRequest{LinkToken: fragment.Get("token")})
	require.NoError(t, err)
	after, err := s.getUserWorkspaces(ctx, signed.Email)
	require.NoError(t, err)
	require.Len(t, after, 1, "the same email must retain the existing Google account's workspace")
	var count int
	require.NoError(t, s.db.QueryRow("SELECT COUNT(*) FROM users WHERE lower(email) = 'alice@dekart.xyz'").Scan(&count))
	require.Equal(t, 1, count)
	var scope string
	require.NoError(t, s.db.QueryRow("SELECT sensitive_scope FROM users WHERE email=$1", signed.Email).Scan(&scope))
	require.Equal(t, "existing Google scopes", scope)
	require.Equal(t, before[0].Role, after[0].Role)
}
