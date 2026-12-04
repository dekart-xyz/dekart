package dekart

import (
	"context"
	"database/sql"
	"dekart/src/proto"
	"dekart/src/server/conn"
	"dekart/src/server/emailauth"
	"dekart/src/server/job"
	"dekart/src/server/jwtkeys"
	"dekart/src/server/notifications"
	"dekart/src/server/report"
	"dekart/src/server/secrets"
	"dekart/src/server/storage"
	"dekart/src/server/user"
	"encoding/json"
	"fmt"
	"io"
	"io/ioutil"
	"net/http"
	"os"
	"strings"
	"time"

	"github.com/rs/zerolog/log"
	"google.golang.org/grpc/codes"
	"google.golang.org/grpc/status"
)

// Server is Dekart Endpoints implementation (HTTP and GRPC)
type Server struct {
	emailAuth     *emailauth.Store
	db            *sql.DB
	reportStreams *report.Streams
	userStreams   *user.Streams
	storage       storage.Storage
	notifications notifications.Service
	proto.UnimplementedDekartServer
	jobs         job.Store
	licenseState RuntimeLicenseState
}

// Unauthenticated error returned when no user claims in context
var Unauthenticated error = status.Error(codes.Unauthenticated, "UNAUTHENTICATED")

type RuntimeLicenseState struct {
	Required  bool
	ExpiresAt *time.Time
}

// NewServer returns new Dekart Server
func NewServer(db *sql.DB, storageBucket storage.Storage, jobs job.Store) *Server {
	return NewServerWithRuntimeLicense(db, storageBucket, jobs, RuntimeLicenseState{})
}

// NewServerWithRuntimeLicense returns a Dekart server with runtime license state.
func NewServerWithRuntimeLicense(db *sql.DB, storageBucket storage.Storage, jobs job.Store, licenseState RuntimeLicenseState) *Server {
	server := Server{
		emailAuth:     newEmailStore(db),
		db:            db,
		reportStreams: report.NewStreams(),
		userStreams:   user.NewStreams(),
		storage:       storageBucket,
		jobs:          jobs,
		notifications: notifications.NewFromEnv(),
		licenseState:  licenseState,
	}
	if IsSqlite() {
		go server.startBackups()
	}
	return &server

}

func (s Server) runtimeLicenseReadOnly() bool {
	if !s.licenseState.Required || s.licenseState.ExpiresAt == nil {
		return false
	}
	return !time.Now().Before(*s.licenseState.ExpiresAt)
}

func workspaceReadOnlyError(workspaceInfo user.WorkspaceInfo) error {
	if workspaceInfo.ReadOnlyReason == proto.GetWorkspaceResponse_READ_ONLY_REASON_LICENSE_KEY_EXPIRED {
		return status.Error(codes.PermissionDenied, "license key expired; update DEKART_LICENSE_KEY to edit this workspace")
	}
	return status.Error(codes.PermissionDenied, "workspace is read-only")
}

func requireWorkspaceWrite(ctx context.Context) error {
	workspaceInfo := checkWorkspace(ctx)
	if workspaceInfo.ReadOnly {
		return workspaceReadOnlyError(workspaceInfo)
	}
	return nil
}

func (s Server) requireWorkspaceIDWrite(ctx context.Context, workspaceID string) error {
	if err := s.requireRuntimeLicenseWrite(); err != nil {
		return err
	}
	subscription, err := s.getSubscription(ctx, workspaceID)
	if err != nil {
		return status.Error(codes.Internal, err.Error())
	}
	if subscription != nil && subscription.Expired {
		return workspaceReadOnlyError(user.WorkspaceInfo{
			ReadOnly:       true,
			ReadOnlyReason: proto.GetWorkspaceResponse_READ_ONLY_REASON_SUBSCRIPTION_EXPIRED,
		})
	}
	isCloud := os.Getenv("DEKART_CLOUD") != ""
	if subscription != nil && isTrialGatedWorkspace(isCloud, subscription.PlanType) {
		// Cloud Personal workspaces must not mutate existing reports before the trial starts.
		return workspaceReadOnlyError(user.WorkspaceInfo{
			ReadOnly:       true,
			ReadOnlyReason: proto.GetWorkspaceResponse_READ_ONLY_REASON_TRIAL_NOT_STARTED,
		})
	}
	return nil
}

func (s Server) requireReportWorkspaceWrite(ctx context.Context, reportID string) error {
	var workspaceID sql.NullString
	var isPlayground bool
	err := s.db.QueryRowContext(ctx, `
		SELECT workspace_id, is_playground
		FROM reports
		WHERE id = $1
	`, reportID).Scan(&workspaceID, &isPlayground)
	if err == sql.ErrNoRows {
		return status.Error(codes.NotFound, "report not found")
	}
	if err != nil {
		return status.Error(codes.Internal, err.Error())
	}
	if isPlayground {
		return s.requireRuntimeLicenseWrite()
	}
	if !workspaceID.Valid {
		return status.Error(codes.Internal, "report workspace is empty")
	}
	return s.requireWorkspaceIDWrite(ctx, workspaceID.String)
}

func (s Server) requireRuntimeLicenseWrite() error {
	if s.runtimeLicenseReadOnly() {
		return workspaceReadOnlyError(user.WorkspaceInfo{
			ReadOnly:       true,
			ReadOnlyReason: proto.GetWorkspaceResponse_READ_ONLY_REASON_LICENSE_KEY_EXPIRED,
		})
	}
	return nil
}

// Shutdown cancels all jobs
func (s Server) Shutdown(ctx context.Context) {
	s.jobs.CancelAll(ctx)
	s.CreateBackup(false)
}

func defaultString(s, def string) string {
	if s == "" {
		return def
	}
	return s
}

func canStoreMapPreview() bool {
	return os.Getenv("DEKART_CLOUD_STORAGE_BUCKET") != "" && os.Getenv("DEKART_STORAGE") != "PG"
}

type ProjectList struct {
	Projects []struct {
		Id string `json:"id"`
	} `json:"projects"`
}

// GetGcpProjectList returns list of GCP projects for connection autosuggest
func (s Server) GetGcpProjectList(ctx context.Context, req *proto.GetGcpProjectListRequest) (*proto.GetGcpProjectListResponse, error) {
	claims := user.GetClaims(ctx)
	if claims == nil {
		return nil, Unauthenticated
	}
	tokenSource := user.GetTokenSource(ctx)
	if tokenSource == nil {
		// In self-hosted auth-disabled mode, Google OAuth token is intentionally absent.
		// Return empty projects instead of 401 to avoid breaking unrelated connection flows.
		if claims.Email == user.UnknownEmail && os.Getenv("DEKART_CLOUD") == "" {
			return &proto.GetGcpProjectListResponse{Projects: []string{}}, nil
		}
		log.Warn().Msg("GetGcpProjectList called without token source")
		return nil, Unauthenticated
	}

	token, err := tokenSource.Token()
	if err != nil {
		log.Err(err).Msg("Cannot get token")
		return nil, status.Error(codes.Internal, err.Error())
	}
	httpClient := &http.Client{}
	r, err := http.NewRequestWithContext(ctx, "GET", "https://www.googleapis.com/bigquery/v2/projects?maxResults=100000", nil)
	if err != nil {
		log.Err(err).Msg("Cannot create request")
		return nil, status.Error(codes.Internal, err.Error())
	}
	token.SetAuthHeader(r)
	resp, err := httpClient.Do(r)
	if err != nil {
		log.Err(err).Msg("Cannot list projects")
		return nil, status.Error(codes.Internal, err.Error())
	}
	defer resp.Body.Close()
	body, err := ioutil.ReadAll(resp.Body)
	if err != nil {
		log.Err(err).Msg("Cannot read response")
		return nil, status.Error(codes.Internal, err.Error())
	}
	projectList := &ProjectList{}
	err = json.Unmarshal(body, projectList)
	if err != nil {
		log.Err(err).Msg("Cannot unmarshal response")
		return nil, status.Error(codes.Internal, err.Error())
	}
	var projects []string
	for _, project := range projectList.Projects {
		projects = append(projects, project.Id)
	}
	return &proto.GetGcpProjectListResponse{
		Projects: projects,
	}, nil
}

// GetEnv variables to the client
func (s Server) GetEnv(ctx context.Context, req *proto.GetEnvRequest) (*proto.GetEnvResponse, error) {
	claims := user.GetClaims(ctx)
	var variables []*proto.GetEnvResponse_Variable
	if claims == nil {
		// unauthenticated user, no sensitive variables must be exposed
		variables = []*proto.GetEnvResponse_Variable{
			{
				Type:  proto.GetEnvResponse_Variable_TYPE_REQUIRE_OIDC,
				Value: defaultString(os.Getenv("DEKART_REQUIRE_OIDC"), ""),
			},
			{
				Type:  proto.GetEnvResponse_Variable_TYPE_UX_DISABLE_VERSION_CHECK,
				Value: defaultString(os.Getenv("DEKART_UX_DISABLE_VERSION_CHECK"), ""),
			},
			{
				Type:  proto.GetEnvResponse_Variable_TYPE_VERSION_CHECK_URL,
				Value: defaultString(os.Getenv("DEKART_VERSION_CHECK_URL"), ""),
			},
			{
				Type:  proto.GetEnvResponse_Variable_TYPE_VERSION_CHECK_FORCE_CURRENT_VERSION,
				Value: defaultString(os.Getenv("DEKART_VERSION_CHECK_FORCE_CURRENT_VERSION"), ""),
			},
		}
	} else {
		// authenticated user
		homePageUrl := os.Getenv("DEKART_UX_HOMEPAGE")
		if homePageUrl == "" {
			homePageUrl = "https://dekart.xyz/cloud/"
		}
		var authEnabled string
		if claims.Email != user.UnknownEmail {
			authEnabled = "1"
		}

		var userDefinedConnection string
		if conn.IsUserDefined() {
			userDefinedConnection = "1"
		}

		var allowWorkspaceCreation string
		if user.CanCreateWorkspace(claims.Email) {
			allowWorkspaceCreation = "1"
		}

		var storeMapPreview string
		if canStoreMapPreview() {
			storeMapPreview = "1"
		}

		variables = []*proto.GetEnvResponse_Variable{
			{
				Type:  proto.GetEnvResponse_Variable_TYPE_MAPBOX_TOKEN,
				Value: os.Getenv("DEKART_MAPBOX_TOKEN"),
			},
			{
				Type:  proto.GetEnvResponse_Variable_TYPE_UX_DATA_DOCUMENTATION,
				Value: os.Getenv("DEKART_UX_DATA_DOCUMENTATION"),
			},
			{
				Type:  proto.GetEnvResponse_Variable_TYPE_UX_ACCESS_ERROR_INFO_HTML,
				Value: os.Getenv("DEKART_UX_ACCESS_ERROR_INFO_HTML"),
			},
			{
				Type:  proto.GetEnvResponse_Variable_TYPE_UX_NOT_FOUND_ERROR_INFO_HTML,
				Value: os.Getenv("DEKART_UX_NOT_FOUND_ERROR_INFO_HTML"),
			},
			{
				Type:  proto.GetEnvResponse_Variable_TYPE_UX_SAMPLE_QUERY_SQL,
				Value: os.Getenv("DEKART_UX_SAMPLE_QUERY_SQL"),
			},
			{
				Type:  proto.GetEnvResponse_Variable_TYPE_UX_HOMEPAGE,
				Value: homePageUrl,
			},
			{
				Type:  proto.GetEnvResponse_Variable_TYPE_ALLOW_FILE_UPLOAD,
				Value: FileUploadEnvValue(),
			},
			{
				Type:  proto.GetEnvResponse_Variable_TYPE_DATASOURCE,
				Value: defaultString(os.Getenv("DEKART_DATASOURCE"), "USER"),
			},
			{
				Type:  proto.GetEnvResponse_Variable_TYPE_STORAGE,
				Value: defaultString(os.Getenv("DEKART_STORAGE"), "USER"),
			},
			{
				Type:  proto.GetEnvResponse_Variable_TYPE_REQUIRE_IAP,
				Value: defaultString(os.Getenv("DEKART_REQUIRE_IAP"), ""),
			},
			{
				Type:  proto.GetEnvResponse_Variable_TYPE_REQUIRE_AMAZON_OIDC,
				Value: defaultString(os.Getenv("DEKART_REQUIRE_AMAZON_OIDC"), ""),
			},
			{
				Type:  proto.GetEnvResponse_Variable_TYPE_DISABLE_USAGE_STATS,
				Value: defaultString(os.Getenv("DEKART_DISABLE_USAGE_STATS"), ""),
			},
			{
				Type:  proto.GetEnvResponse_Variable_TYPE_REQUIRE_OIDC,
				Value: defaultString(os.Getenv("DEKART_REQUIRE_OIDC"), ""),
			},
			{
				Type:  proto.GetEnvResponse_Variable_TYPE_BIGQUERY_PROJECT_ID,
				Value: defaultString(os.Getenv("DEKART_BIGQUERY_PROJECT_ID"), ""),
			},
			{
				Type:  proto.GetEnvResponse_Variable_TYPE_CLOUD_STORAGE_BUCKET,
				Value: defaultString(os.Getenv("DEKART_CLOUD_STORAGE_BUCKET"), ""),
			},
			{
				Type:  proto.GetEnvResponse_Variable_TYPE_AES_KEY,
				Value: secrets.GetClientKeyBase64(*claims),
			},
			{
				Type:  proto.GetEnvResponse_Variable_TYPE_AES_IV,
				Value: secrets.GetClientIVBase64(*claims),
			},
			{
				Type:  proto.GetEnvResponse_Variable_TYPE_AUTH_ENABLED,
				Value: authEnabled,
			},
			{
				Type:  proto.GetEnvResponse_Variable_TYPE_USER_DEFINED_CONNECTION,
				Value: userDefinedConnection,
			},
			{
				Type:  proto.GetEnvResponse_Variable_TYPE_UX_DISABLE_VERSION_CHECK,
				Value: defaultString(os.Getenv("DEKART_UX_DISABLE_VERSION_CHECK"), ""),
			},
			{
				Type:  proto.GetEnvResponse_Variable_TYPE_VERSION_CHECK_URL,
				Value: defaultString(os.Getenv("DEKART_VERSION_CHECK_URL"), ""),
			},
			{
				Type:  proto.GetEnvResponse_Variable_TYPE_VERSION_CHECK_FORCE_CURRENT_VERSION,
				Value: defaultString(os.Getenv("DEKART_VERSION_CHECK_FORCE_CURRENT_VERSION"), ""),
			},
			{
				Type:  proto.GetEnvResponse_Variable_TYPE_ALLOW_WORKSPACE_CREATION,
				Value: allowWorkspaceCreation,
			},
			{
				Type:  proto.GetEnvResponse_Variable_TYPE_WORKSPACE_DEFAULT_ROLE,
				Value: user.GetWorkspaceDefaultRole().String(),
			},
			{
				Type:  proto.GetEnvResponse_Variable_TYPE_CLOUD_UX_CONFIG_JSON,
				Value: defaultString(os.Getenv("DEKART_CLOUD_UX_CONFIG_JSON"), "{}"),
			},
			{
				Type:  proto.GetEnvResponse_Variable_TYPE_DEKART_CLOUD,
				Value: defaultString(os.Getenv("DEKART_CLOUD"), ""),
			},
			{
				Type:  proto.GetEnvResponse_Variable_TYPE_MAX_FILE_UPLOAD_SIZE,
				Value: fmt.Sprintf("%d", getMaxFileUploadSize()),
			},
			{
				Type:  proto.GetEnvResponse_Variable_TYPE_IS_SNOWPARK,
				Value: defaultString(os.Getenv("DEKART_REQUIRE_SNOWFLAKE_CONTEXT"), ""),
			},
			{
				Type:  proto.GetEnvResponse_Variable_TYPE_GEOSQL_MCP_URL,
				Value: os.Getenv("DEKART_GEOSQL_MCP_URL"),
			},
			{
				Type:  proto.GetEnvResponse_Variable_TYPE_STORE_MAP_PREVIEW,
				Value: storeMapPreview,
			},
		}

	}
	if instanceID := s.versionCheckInstanceID(ctx); instanceID != "" {
		variables = append(variables, &proto.GetEnvResponse_Variable{
			Type:  proto.GetEnvResponse_Variable_TYPE_INSTANCE_ID,
			Value: instanceID,
		})
	}
	// Sign-in requirements and the available methods are public before login.
	requireEmail, googleSignIn := "", ""
	if os.Getenv("DEKART_REQUIRE_EMAIL") == "1" || os.Getenv("DEKART_REQUIRE_GOOGLE_OAUTH") == "1" {
		requireEmail = "1"
	}
	// Match the Google route, which is only served in email sign-in mode.
	if requireEmail == "1" && os.Getenv("DEKART_GOOGLE_OAUTH_CLIENT_ID") != "" && os.Getenv("DEKART_GOOGLE_OAUTH_SECRET") != "" {
		googleSignIn = "1"
	}
	variables = append(variables,
		&proto.GetEnvResponse_Variable{Type: proto.GetEnvResponse_Variable_TYPE_REQUIRE_EMAIL, Value: requireEmail},
		&proto.GetEnvResponse_Variable{Type: proto.GetEnvResponse_Variable_TYPE_GOOGLE_SIGN_IN, Value: googleSignIn})
	// The login screen needs this flag before authentication too.
	emailLogin := ""
	if s.emailAuth != nil {
		emailLogin = "1"
	}
	variables = append(variables, &proto.GetEnvResponse_Variable{Type: proto.GetEnvResponse_Variable_TYPE_EMAIL_LOGIN, Value: emailLogin})
	return &proto.GetEnvResponse{
		Variables:  variables,
		ServerTime: time.Now().Unix(),
	}, nil
}

// versionCheckInstanceID returns only the self-hosted ID transmitted by version checks.
func (s Server) versionCheckInstanceID(ctx context.Context) string {
	// Cloud installations use workspace identity and must not emit a self-hosted instance ID.
	if os.Getenv("DEKART_CLOUD") != "" {
		return ""
	}
	for _, key := range []string{"CI", "CYPRESS_CI"} {
		// CI exercises the complete transport without persisting a test installation.
		if value := strings.TrimSpace(strings.ToLower(os.Getenv(key))); value == "1" || value == "true" || value == "yes" || value == "on" {
			return CITelemetryID
		}
	}
	instanceID, err := jwtkeys.GetActiveBootstrapInstanceID(ctx, s.db)
	// Identity lookup is best effort and must never prevent environment loading.
	if err != nil {
		return ""
	}
	return instanceID
}

// GetWherobotsConnectionHint returns a hint for Wherobots connection based on the provided host and key
func (s Server) GetWherobotsConnectionHint(ctx context.Context, req *proto.GetWherobotsConnectionHintRequest) (*proto.GetWherobotsConnectionHintResponse, error) {
	// REVIEW: Require a signed-in workspace admin before using credentials to request connection setup hints.
	claims := user.GetClaims(ctx)
	if claims == nil {
		return nil, Unauthenticated
	}
	if checkWorkspace(ctx).UserRole != proto.UserRole_ROLE_ADMIN {
		return nil, status.Error(codes.PermissionDenied, "only admins can get connection hints")
	}
	if req.WherobotsHost == "" || req.WherobotsKey == nil {
		return nil, status.Errorf(codes.InvalidArgument, "wherobots_host and wherobots_key are required")
	}
	apiKey := secrets.SecretToString(req.WherobotsKey, claims)

	// make http request to Wherobots API
	reqURL := fmt.Sprintf("https://%s/me/jupyter/lab/config-hint", req.WherobotsHost)
	httpReq, err := http.NewRequestWithContext(ctx, "GET", reqURL, nil)
	if err != nil {
		log.Error().Err(err).Msg("Failed to create HTTP request for Wherobots connection hint")
		return nil, status.Error(codes.Internal, fmt.Sprintf("failed to create request: %v", err))
	}
	httpReq.Header.Set("X-API-Key", apiKey)

	resp, err := http.DefaultClient.Do(httpReq)
	if err != nil {
		return nil, status.Error(codes.InvalidArgument, fmt.Sprintf("failed to call Wherobots API: %v", err))
	}
	defer resp.Body.Close()

	if resp.StatusCode != 200 {
		return nil, status.Error(codes.InvalidArgument, fmt.Sprintf("Wherobots API returned status %d", resp.StatusCode))
	}

	hintBytes, err := io.ReadAll(resp.Body)
	if err != nil {
		log.Error().Err(err).Msg("Failed to read response body from Wherobots connection hint")
		return nil, status.Error(codes.Internal, fmt.Sprintf("failed to read response body: %v", err))
	}
	hint := string(hintBytes)

	return &proto.GetWherobotsConnectionHintResponse{
		HintJson: hint,
	}, nil
}
