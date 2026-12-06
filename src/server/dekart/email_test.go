package dekart

import (
	"context"
	"crypto/rand"
	"crypto/rsa"
	"crypto/x509"
	"database/sql"
	"encoding/base64"
	"encoding/pem"
	"errors"
	"net/http/httptest"
	"net/url"
	"path/filepath"
	"testing"
	"time"

	"dekart/src/proto"
	"dekart/src/server/emailauth"
	"dekart/src/server/notifications"
	"dekart/src/server/user"
	"github.com/stretchr/testify/require"
	"google.golang.org/grpc/codes"
	"google.golang.org/grpc/status"
)

type failedEmailNotifications struct{ notifications.Service }

func (failedEmailNotifications) SendEmailLoginLink(context.Context, string, string) error {
	return errors.New("send failure")
}

func TestEmailLinkRPCPersonalAddress(t *testing.T) {
	t.Setenv("DEKART_REQUIRE_EMAIL_LINK", "1")
	s := Server{}
	for _, google := range []string{"", "1"} {
		t.Setenv("DEKART_REQUIRE_GOOGLE_OAUTH", google)
		_, err := s.RequestEmailLink(context.Background(), &proto.RequestEmailLinkRequest{Email: "someone@gmail.com"})
		require.Equal(t, codes.InvalidArgument, status.Code(err))
		if google == "1" {
			require.Equal(t, "Use Continue with Google for personal email addresses.", status.Convert(err).Message())
		} else {
			require.Equal(t, "Use your work email address.", status.Convert(err).Message())
		}
	}
}

func TestEmailLinkRPCSendFailure(t *testing.T) {
	t.Setenv("DEKART_REQUIRE_EMAIL_LINK", "1")
	db := workspaceDeleteDatabase(t)
	s := Server{db: db, notifications: failedEmailNotifications{}, emailAuth: newEmailTestStore(t, db, time.Now)}
	_, err := s.RequestEmailLink(context.Background(), &proto.RequestEmailLinkRequest{Email: "Alice@dekart.xyz"})
	require.Equal(t, codes.Unavailable, status.Code(err))
}

func TestEmailLinkGetEnv(t *testing.T) {
	for _, tc := range []struct{ cloud, google, email, want string }{{"", "1", "", ""}, {"", "", "1", "1"}, {"1", "1", "", "1"}} {
		t.Setenv("DEKART_CLOUD", tc.cloud)
		t.Setenv("DEKART_REQUIRE_GOOGLE_OAUTH", tc.google)
		t.Setenv("DEKART_REQUIRE_EMAIL_LINK", tc.email)
		env, err := (Server{db: workspaceDeleteDatabase(t)}).GetEnv(context.Background(), &proto.GetEnvRequest{})
		require.NoError(t, err)
		var got string
		for _, v := range env.Variables {
			if v.Type == proto.GetEnvResponse_Variable_TYPE_REQUIRE_EMAIL_LINK {
				got = v.Value
			}
		}
		require.Equal(t, tc.want, got)
	}
}

func newEmailTestStore(t *testing.T, db *sql.DB, now func() time.Time) *emailauth.Store {
	t.Helper()
	key, err := rsa.GenerateKey(rand.Reader, 2048)
	require.NoError(t, err)
	priv := pem.EncodeToMemory(&pem.Block{Type: "RSA PRIVATE KEY", Bytes: x509.MarshalPKCS1PrivateKey(key)})
	der, err := x509.MarshalPKIXPublicKey(&key.PublicKey)
	require.NoError(t, err)
	pub := pem.EncodeToMemory(&pem.Block{Type: "PUBLIC KEY", Bytes: der})
	t.Setenv("DEKART_DEVICE_AUTH_PRIVATE_KEY", base64.StdEncoding.EncodeToString(priv))
	t.Setenv("DEKART_DEVICE_AUTH_PUBLIC_KEY", base64.StdEncoding.EncodeToString(pub))
	return emailauth.NewStore(db, priv, pub, time.Hour, now)
}

func TestEmailSignInPreservesMigratedAccount(t *testing.T) {
	t.Setenv("DEKART_REQUIRE_EMAIL_LINK", "1")
	db, err := sql.Open("sqlite3", ":memory:")
	require.NoError(t, err)
	defer db.Close()
	db.SetMaxOpenConns(1)
	files, err := filepath.Glob("../../../sqlite/migrations/*.up.sql")
	require.NoError(t, err)
	for _, file := range files {
		if filepath.Base(file) != "000057_lowercase_emails.up.sql" {
			execMigration(t, db, filepath.Join("sqlite/migrations", filepath.Base(file)))
		}
	}
	_, err = db.Exec(`INSERT INTO users (email,sensitive_scope) VALUES ('Alice@Company.com','google-consent'),('bob@company.com',''),('BOB@Company.com',''),('UNKNOWN_EMAIL',''),('CASE@company.com',''),('Case@company.com','');
 INSERT INTO workspaces (id,name) VALUES ('workspace-1','Acme');
 INSERT INTO workspace_log (id,workspace_id,email,status,authored_by,role) VALUES ('invite-1','workspace-1','Alice@Company.com',1,'Owner@Company.com',1),('invite-2','workspace-1','Invited@Company.com',1,'Owner@Company.com',2);
 INSERT INTO confirmation_log (workspace_log_id,accepted,authored_by) VALUES ('invite-1',true,'Alice@Company.com');
 INSERT INTO reports (id,author_email,title) VALUES ('report-1','Alice@Company.com','Report');
 INSERT INTO report_analytics (report_id,email) VALUES ('report-1','reader@company.com'),('report-1','Reader@Company.com'),('report-1','Other@Company.com'),('report-1','CASE@company.com'),('report-1','Case@company.com');`)
	require.NoError(t, err)
	execMigration(t, db, "sqlite/migrations/000057_lowercase_emails.up.sql")
	var conflicting int
	require.NoError(t, db.QueryRow("SELECT COUNT(*) FROM users WHERE email IN ('CASE@company.com','Case@company.com')").Scan(&conflicting))
	require.Equal(t, 2, conflicting)
	require.NoError(t, db.QueryRow("SELECT COUNT(*) FROM report_analytics WHERE email IN ('CASE@company.com','Case@company.com')").Scan(&conflicting))
	require.Equal(t, 2, conflicting)
	var analyticsCount int
	require.NoError(t, db.QueryRow("SELECT COUNT(*) FROM report_analytics WHERE email IN ('reader@company.com','Reader@Company.com','other@company.com')").Scan(&analyticsCount))
	require.Equal(t, 3, analyticsCount)
	s := Server{db: db, emailAuth: newEmailTestStore(t, db, time.Now)}
	var link string
	_, err = s.emailAuth.RequestLink(context.Background(), "Alice@Company.com ", func(v string) error { link = v; return nil })
	require.NoError(t, err)
	signed, err := s.SignInWithEmailLink(context.Background(), &proto.SignInWithEmailLinkRequest{LinkToken: link})
	require.NoError(t, err)
	require.Equal(t, "alice@company.com", signed.Email)
	var scope, workspace string
	require.NoError(t, db.QueryRow("SELECT sensitive_scope FROM users WHERE email = $1", signed.Email).Scan(&scope))
	require.Equal(t, "google-consent", scope)
	require.NoError(t, db.QueryRow("SELECT workspace_id FROM workspace_log WHERE email = $1", signed.Email).Scan(&workspace))
	require.Equal(t, "workspace-1", workspace)
	var count int
	require.NoError(t, db.QueryRow("SELECT COUNT(*) FROM users WHERE email IN ('BOB@Company.com','bob@company.com','UNKNOWN_EMAIL')").Scan(&count))
	require.Equal(t, 3, count)
	check := user.NewClaimsCheck(user.ClaimsCheckConfig{RequireEmailLink: true, EmailAuthStore: s.emailAuth}, db)
	req := httptest.NewRequest("GET", "/", nil)
	req.Header.Set("Authorization", "Bearer "+signed.SessionToken)
	req.Header.Set("X-Dekart-Workspace-Id", "workspace-1")
	ctx := s.SetWorkspaceContext(check.GetContext(req), req)
	require.NotNil(t, user.GetClaims(ctx))
	require.Equal(t, "workspace-1", user.CheckWorkspaceCtx(ctx).ID)
	invites, err := s.getInvites(ctx, "invited@company.com")
	require.NoError(t, err)
	require.Len(t, invites, 1)
	_, err = s.SignOutEmailSession(ctx, &proto.SignOutEmailSessionRequest{})
	require.NoError(t, err)
	require.Nil(t, user.GetClaims(check.GetContext(req)))
	// A new address enters existing onboarding with no Google scope.
	var newLink string
	_, err = s.emailAuth.RequestLink(context.Background(), "new@company.com", func(v string) error { newLink = v; return nil })
	require.NoError(t, err)
	_, err = s.SignInWithEmailLink(context.Background(), &proto.SignInWithEmailLinkRequest{LinkToken: newLink})
	require.NoError(t, err)
	require.NoError(t, db.QueryRow("SELECT sensitive_scope FROM users WHERE email = 'new@company.com'").Scan(&scope))
	require.Empty(t, scope)
}

func TestEmailStartupSettings(t *testing.T) {
	db := workspaceDeleteDatabase(t)
	newEmailTestStore(t, db, time.Now)
	for _, tc := range []struct{ name, value string }{{"DEKART_RESEND_API_KEY", "test"}, {"DEKART_RESEND_FROM_EMAIL", "test@dekart.xyz"}, {"DEKART_APP_URL", "https://example.com"}} {
		t.Setenv(tc.name, tc.value)
	}
	t.Setenv("DEKART_REQUIRE_EMAIL_LINK", "1")
	require.NoError(t, (&Server{db: db}).configureEmailAuth())
	for _, name := range []string{"DEKART_RESEND_API_KEY", "DEKART_RESEND_FROM_EMAIL", "DEKART_APP_URL"} {
		t.Run(name, func(t *testing.T) { t.Setenv(name, ""); require.Error(t, (&Server{db: db}).configureEmailAuth()) })
	}
	for _, days := range []string{"0", "-1", "1.5", "not-a-number", "99999999999999"} {
		t.Run(days, func(t *testing.T) {
			t.Setenv("DEKART_EMAIL_SESSION_DAYS", days)
			require.Error(t, (&Server{db: db}).configureEmailAuth())
		})
	}
	t.Setenv("DEKART_REQUIRE_EMAIL_LINK", "")
	t.Setenv("DEKART_REQUIRE_GOOGLE_OAUTH", "1")
	t.Setenv("DEKART_CLOUD", "1")
	require.NoError(t, (&Server{db: db}).configureEmailAuth())
	t.Setenv("DEKART_CLOUD", "")
	t.Setenv("DEKART_RESEND_API_KEY", "")
	require.NoError(t, (&Server{db: db}).configureEmailAuth())
}

// Invitations and report access must use the same normalized address as login.
func TestEmailEntryPointsNormalize(t *testing.T) {
	s, ctx := workspaceDeleteFixture(t)
	t.Setenv("DEKART_CLOUD", "")
	_, err := s.db.Exec(`UPDATE subscription_log SET plan_type=2;
 INSERT INTO reports (id,author_email,title,workspace_id) VALUES ('b088990a-410d-414f-baba-3ce46114d551','admin@example.com','Shared report','delete-me')`)
	require.NoError(t, err)
	ctx = user.SetWorkspaceCtx(ctx, user.WorkspaceInfo{ID: "delete-me", Name: "Acme", UserRole: proto.UserRole_ROLE_ADMIN, PlanType: proto.PlanType_TYPE_TEAM})
	_, err = s.UpdateWorkspaceUser(ctx, &proto.UpdateWorkspaceUserRequest{Email: " Invited@Company.com ", Role: proto.UserRole_ROLE_EDITOR, UserUpdateType: proto.UpdateWorkspaceUserRequest_USER_UPDATE_TYPE_ADD})
	require.NoError(t, err)
	var email string
	require.NoError(t, s.db.QueryRow("SELECT email FROM workspace_log WHERE email LIKE '%Invited%' OR email LIKE '%invited%'").Scan(&email))
	require.Equal(t, "invited@company.com", email)
	_, err = s.AddReportDirectAccess(ctx, &proto.AddReportDirectAccessRequest{ReportId: "b088990a-410d-414f-baba-3ce46114d551", Emails: []string{" Reader@Company.com "}})
	require.NoError(t, err)
	require.NoError(t, s.db.QueryRow("SELECT email FROM report_access_log LIMIT 1").Scan(&email))
	require.Equal(t, "reader@company.com", email)
}

type capturedEmailNotification struct {
	notifications.Service
	to, link *string
}

func (s capturedEmailNotification) SendEmailLoginLink(ctx context.Context, to, link string) error {
	*s.to = to
	*s.link = link
	return nil
}

// Only the fragment carries the token; non-local destinations never enter the email.
func TestEmailRPCLinkAndRateLimit(t *testing.T) {
	t.Setenv("DEKART_REQUIRE_EMAIL_LINK", "1")
	t.Setenv("DEKART_APP_URL", "https://app.example.com")
	for _, next := range []string{"/reports/one?x=1", "//evil.example.com", "https://evil.example.com", ""} {
		t.Run(next, func(t *testing.T) {
			db := workspaceDeleteDatabase(t)
			var to, link string
			s := Server{db: db, emailAuth: newEmailTestStore(t, db, time.Now), notifications: capturedEmailNotification{to: &to, link: &link}}
			response, err := s.RequestEmailLink(context.Background(), &proto.RequestEmailLinkRequest{Email: " Alice@dekart.xyz ", Next: next})
			require.NoError(t, err)
			require.Equal(t, int64(60), response.ResendAfterSeconds)
			require.Equal(t, "alice@dekart.xyz", to)
			parsed, err := url.Parse(link)
			require.NoError(t, err)
			require.Empty(t, parsed.RawQuery)
			require.Equal(t, "/login/email", parsed.Path)
			fragment, err := url.ParseQuery(parsed.Fragment)
			require.NoError(t, err)
			require.NotEmpty(t, fragment.Get("token"))
			if next == "/reports/one?x=1" {
				require.Equal(t, next, fragment.Get("next"))
			} else {
				require.Empty(t, fragment.Get("next"))
			}
			_, err = s.RequestEmailLink(context.Background(), &proto.RequestEmailLinkRequest{Email: "alice@dekart.xyz"})
			require.Equal(t, codes.ResourceExhausted, status.Code(err))
		})
	}
}
