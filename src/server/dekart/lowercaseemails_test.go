package dekart

import (
	"context"
	"dekart/src/proto"
	"dekart/src/server/user"
	"github.com/stretchr/testify/require"
	"testing"
)

func TestLowercaseMigrationInviteAndCollisions(t *testing.T) {
	s, _ := workspaceDeleteFixture(t)
	_, err := s.db.Exec(`INSERT INTO users (email,sensitive_scope) VALUES
 ('alice@dekart.xyz','canonical scope'),('Alice@Dekart.xyz','other scope'),('UNKNOWN_EMAIL',''),
 ('Mixed@Dekart.xyz','one scope'),('MIXED@DEKART.XYZ','another scope');
 INSERT INTO workspace_log (id,workspace_id,email,status,authored_by,role) VALUES
 ('mixed-invite','delete-me',' Invited@Dekart.xyz ',1,' Admin@Example.com ',2);
 INSERT INTO reports(id,author_email) VALUES ('analytics-report','UNKNOWN_EMAIL');
 INSERT INTO report_analytics(report_id,email) VALUES
 ('analytics-report','reader@dekart.xyz'),('analytics-report','Reader@Dekart.xyz'),
 ('analytics-report',' Visitor@Dekart.xyz '),('analytics-report','UNKNOWN_EMAIL'),
 ('analytics-report','Mixed@Dekart.xyz'),('analytics-report','MIXED@DEKART.XYZ');`)
	require.NoError(t, err)
	execMigration(t, s.db, "sqlite/migrations/000057_lowercase_emails.up.sql")
	var email, author string
	require.NoError(t, s.db.QueryRow("SELECT email,authored_by FROM workspace_log WHERE id='mixed-invite'").Scan(&email, &author))
	require.Equal(t, "invited@dekart.xyz", email)
	require.Equal(t, "admin@example.com", author)
	invites, err := s.getInvites(context.Background(), email)
	require.NoError(t, err)
	require.Len(t, invites, 1)
	require.Equal(t, "mixed-invite", invites[0].InviteId)
	for _, email := range []string{"alice@dekart.xyz", "Alice@Dekart.xyz", "UNKNOWN_EMAIL", "Mixed@Dekart.xyz", "MIXED@DEKART.XYZ"} {
		var stored string
		require.NoError(t, s.db.QueryRow("SELECT email FROM users WHERE email=$1", email).Scan(&stored))
		require.Equal(t, email, stored)
	}
	for _, email := range []string{"reader@dekart.xyz", "Reader@Dekart.xyz", "visitor@dekart.xyz", "UNKNOWN_EMAIL", "Mixed@Dekart.xyz", "MIXED@DEKART.XYZ"} {
		var stored string
		require.NoError(t, s.db.QueryRow("SELECT email FROM report_analytics WHERE report_id='analytics-report' AND email=$1", email).Scan(&stored))
		require.Equal(t, email, stored)
	}
	require.NoError(t, s.db.QueryRow("SELECT author_email FROM reports WHERE id='analytics-report'").Scan(&author))
	require.Equal(t, user.UnknownEmail, author)
}

func TestWorkspaceInviteNormalizesEmail(t *testing.T) {
	s, ctx := workspaceDeleteFixture(t)
	ctx = user.SetWorkspaceCtx(ctx, user.WorkspaceInfo{ID: "delete-me", Name: "Workspace", UserRole: proto.UserRole_ROLE_ADMIN, PlanType: proto.PlanType_TYPE_TEAM})
	_, err := s.UpdateWorkspaceUser(ctx, &proto.UpdateWorkspaceUserRequest{Email: " Invited@Dekart.xyz ", UserUpdateType: proto.UpdateWorkspaceUserRequest_USER_UPDATE_TYPE_ADD, Role: proto.UserRole_ROLE_VIEWER})
	require.NoError(t, err)
	var email string
	require.NoError(t, s.db.QueryRow("SELECT email FROM workspace_log WHERE email LIKE '%Invited%' COLLATE NOCASE").Scan(&email))
	require.Equal(t, "invited@dekart.xyz", email)
}

func TestReportDirectAccessNormalizesEmail(t *testing.T) {
	s, ctx := workspaceDeleteFixture(t)
	ctx = user.SetWorkspaceCtx(ctx, user.WorkspaceInfo{ID: "delete-me", UserRole: proto.UserRole_ROLE_ADMIN, PlanType: proto.PlanType_TYPE_TEAM})
	_, err := s.db.Exec("UPDATE subscription_log SET trial_ends_at='2099-01-01' WHERE workspace_id='delete-me'")
	require.NoError(t, err)
	const id = "67fc8478-586f-463a-8fd1-1b61aa023144"
	_, err = s.db.Exec("INSERT INTO reports(id,workspace_id,author_email) VALUES($1,'delete-me','admin@example.com')", id)
	require.NoError(t, err)
	_, err = s.AddReportDirectAccess(ctx, &proto.AddReportDirectAccessRequest{ReportId: id, Emails: []string{" Reader@Dekart.xyz "}})
	require.NoError(t, err)
	var email string
	require.NoError(t, s.db.QueryRow("SELECT email FROM report_access_log WHERE report_id=$1", id).Scan(&email))
	require.Equal(t, "reader@dekart.xyz", email)
}
