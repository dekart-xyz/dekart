package app

import (
	"database/sql"
	"dekart/src/proto"
	"dekart/src/server/dekart"
	"dekart/src/server/deviceauth"
	"dekart/src/server/emailauth"
	"dekart/src/server/user"
	"net/http"
	"os"
	"regexp"
	"strconv"
	"strings"
	"time"

	"github.com/gorilla/mux"
	"github.com/improbable-eng/grpc-web/go/grpcweb"
	"github.com/rs/zerolog/log"
	"google.golang.org/grpc"
)

// ResponseWriter implementation which allows to override status code
type ResponseWriter struct {
	w          http.ResponseWriter
	statusCode int
}

type idleTimeoutResponseWriter struct {
	http.ResponseWriter
	timeout    time.Duration
	controller *http.ResponseController
}

// newIdleTimeoutResponseWriter starts a rolling write deadline for a streaming response.
func newIdleTimeoutResponseWriter(w http.ResponseWriter, timeout time.Duration) (*idleTimeoutResponseWriter, error) {
	controller := http.NewResponseController(w)
	// Dataset streaming requires deadline control from the concrete server writer.
	if err := controller.SetWriteDeadline(time.Now().Add(timeout)); err != nil {
		return nil, err
	}
	return &idleTimeoutResponseWriter{ResponseWriter: w, timeout: timeout, controller: controller}, nil
}

// Write extends the deadline only after the response makes progress.
func (w *idleTimeoutResponseWriter) Write(p []byte) (int, error) {
	n, err := w.ResponseWriter.Write(p)
	// Only a completed non-empty write proves that the client is still receiving data.
	if err != nil || n == 0 {
		return n, err
	}
	// Stop the stream if its rolling deadline can no longer be maintained.
	if deadlineErr := w.controller.SetWriteDeadline(time.Now().Add(w.timeout)); deadlineErr != nil {
		return n, deadlineErr
	}
	return n, nil
}

// Header implementation
func (m ResponseWriter) Header() http.Header {
	return m.w.Header()
}

// Write implementation
func (m ResponseWriter) Write(b []byte) (int, error) {
	return m.w.Write(b)
}

// WriteHeader overrides statusOk with configured header
func (m ResponseWriter) WriteHeader(statusCode int) {
	if statusCode != http.StatusOK {
		log.Warn().Int("statusCode", statusCode).Msg("Status code is not OK")
		m.w.WriteHeader(statusCode)
	} else {
		m.w.WriteHeader(m.statusCode)
	}
}

var allowedOrigin string = os.Getenv("DEKART_CORS_ORIGIN")

// Keep a small response buffer above snapshot/browserless timeout (60s)
// so backend can send a proper error payload instead of socket write timeout.
const defaultHTTPWriteTimeoutSeconds = 65
const maxHTTPWriteTimeoutSeconds = 65

func getHTTPWriteTimeout() time.Duration {
	if writeTimeoutInt, err := strconv.Atoi(strings.TrimSpace(os.Getenv("DEKART_HTTP_WRITE_TIMEOUT_SECONDS"))); err == nil && writeTimeoutInt > 0 {
		if writeTimeoutInt > maxHTTPWriteTimeoutSeconds {
			writeTimeoutInt = maxHTTPWriteTimeoutSeconds
		}
		return time.Duration(writeTimeoutInt) * time.Second
	}
	return time.Duration(defaultHTTPWriteTimeoutSeconds) * time.Second
}

func getAllowedOrigin(origin string) string {
	if matchOrigin(origin) {
		return origin
	}
	return "null"
}

func matchOrigin(origin string) bool {
	if origin == "" {
		return true
	}
	if strings.TrimSpace(origin) == strings.TrimSpace(os.Getenv("DEKART_APP_URL")) {
		return true
	}
	if strings.TrimSpace(origin) == strings.TrimSpace(os.Getenv("DEKART_SNAPSHOT_RENDER_BASE_URL_DEV")) {
		return true
	}
	if allowedOrigin == "" || allowedOrigin == "*" {
		log.Warn().Msg("DEKART_CORS_ORIGIN is empty or *")
		return true
	}
	//check if allowedOrigin contains wildcard using strings.Contains
	if strings.Contains(allowedOrigin, "*") {
		regexPattern := strings.ReplaceAll(allowedOrigin, "*", ".*")
		match, err := regexp.MatchString(regexPattern, origin)
		if err != nil {
			log.Error().Err(err).Msg("failed to match origin")
			return false
		}
		return match
	}

	result := origin == allowedOrigin
	if !result {
		log.Warn().Str("origin", origin).Str("allowedOrigin", allowedOrigin).Msg("Origin is not allowed")
	}
	return result
}

func configureGRPC(dekartServer *dekart.Server) *grpcweb.WrappedGrpcServer {
	server := grpc.NewServer()
	proto.RegisterDekartServer(server, dekartServer)
	if allowedOrigin == "" || allowedOrigin == "null" {
		log.Info().Msg("CORS is disabled")
		return grpcweb.WrapServer(server)
	}
	return grpcweb.WrapServer(
		server,
		grpcweb.WithOriginFunc(func(origin string) bool {
			return matchOrigin(origin)
		}),
	)
}

func setOriginHeader(w http.ResponseWriter, r *http.Request) {
	origin := r.Header.Get("Origin")
	if origin == "" {
		return
	}
	w.Header().Add("Vary", "Origin")
	w.Header().Add("Vary", "Access-Control-Request-Method")
	w.Header().Add("Vary", "Access-Control-Request-Headers")
	w.Header().Set("Access-Control-Allow-Origin", getAllowedOrigin(origin))
	w.Header().Set("Access-Control-Allow-Headers", "Authorization, Content-Type, X-Dekart-Playground, X-Dekart-Claim-Email, X-Dekart-Report-Id, X-Dekart-Logged-In, X-Dekart-Workspace-Id")
	w.Header().Set("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS")
	w.Header().Set("Access-Control-Max-Age", "600")
	w.Header().Set("Access-Control-Allow-Credentials", "true")
}

func configureHTTP(dekartServer *dekart.Server, claimsCheck user.ClaimsCheck) *mux.Router {
	router := mux.NewRouter()
	api := router.PathPrefix("/api/v1/").Subrouter()
	api.HandleFunc("/dataset-source/{dataset}/{source}.{extension:csv|geojson|json|parquet}", func(w http.ResponseWriter, r *http.Request) {
		setOriginHeader(w, r)
		if r.Method == http.MethodOptions {
			return
		}
		streamWriter, err := newIdleTimeoutResponseWriter(w, getHTTPWriteTimeout())
		// Fail before headers are sent when the server cannot enforce the idle timeout.
		if err != nil {
			log.Error().Err(err).Msg("failed to configure dataset source write timeout")
			http.Error(w, http.StatusText(http.StatusInternalServerError), http.StatusInternalServerError)
			return
		}
		dekartServer.ServeDatasetSource(streamWriter, r)
	}).Methods("GET", "OPTIONS")

	api.HandleFunc("/report/{report}/analytics.csv", func(w http.ResponseWriter, r *http.Request) {
		setOriginHeader(w, r)
		if r.Method == http.MethodOptions {
			return
		}
		dekartServer.ServeReportAnalytics(w, r)
	}).Methods("GET", "OPTIONS")
	api.HandleFunc("/reports", func(w http.ResponseWriter, r *http.Request) {
		setOriginHeader(w, r)
		if r.Method == http.MethodOptions {
			return
		}
		dekartServer.HandleCreateReport(w, r)
	}).Methods("POST", "OPTIONS")
	api.HandleFunc("/datasets", func(w http.ResponseWriter, r *http.Request) {
		setOriginHeader(w, r)
		if r.Method == http.MethodOptions {
			return
		}
		dekartServer.HandleCreateDataset(w, r)
	}).Methods("POST", "OPTIONS")
	api.HandleFunc("/files", func(w http.ResponseWriter, r *http.Request) {
		setOriginHeader(w, r)
		if r.Method == http.MethodOptions {
			return
		}
		dekartServer.HandleCreateFile(w, r)
	}).Methods("POST", "OPTIONS")
	api.HandleFunc("/mcp/tools", func(w http.ResponseWriter, r *http.Request) {
		setOriginHeader(w, r)
		if r.Method == http.MethodOptions {
			return
		}
		dekartServer.HandleMCPTools(w, r)
	}).Methods("GET", "OPTIONS")
	api.HandleFunc("/mcp/call", func(w http.ResponseWriter, r *http.Request) {
		setOriginHeader(w, r)
		if r.Method == http.MethodOptions {
			return
		}
		dekartServer.HandleMCPCall(w, r)
	}).Methods("POST", "OPTIONS")
	router.HandleFunc("/snapshot/report/{token}.png", func(w http.ResponseWriter, r *http.Request) {
		setOriginHeader(w, r)
		if r.Method == http.MethodOptions {
			return
		}
		dekartServer.HandleSnapshotReport(w, r)
	}).Methods("GET", "OPTIONS")

	api.HandleFunc("/query-source/{query}/{source}.sql", func(w http.ResponseWriter, r *http.Request) {
		setOriginHeader(w, r)
		if r.Method == http.MethodOptions {
			return
		}
		dekartServer.ServeQuerySource(w, r)
	}).Methods("GET", "OPTIONS")

	api.HandleFunc("/file/{id}/upload-sessions", func(w http.ResponseWriter, r *http.Request) {
		setOriginHeader(w, r)
		if r.Method == http.MethodOptions {
			return
		}
		dekartServer.HandleStartFileUploadSession(w, r)
	}).Methods("POST", "OPTIONS")
	api.HandleFunc("/file/{id}/upload-sessions/{session_id}/parts/{part_number}", func(w http.ResponseWriter, r *http.Request) {
		setOriginHeader(w, r)
		if r.Method == http.MethodOptions {
			return
		}
		dekartServer.HandleUploadFilePart(w, r)
	}).Methods("PUT", "OPTIONS")
	api.HandleFunc("/file/{id}/upload-sessions/{session_id}/complete", func(w http.ResponseWriter, r *http.Request) {
		setOriginHeader(w, r)
		if r.Method == http.MethodOptions {
			return
		}
		dekartServer.HandleCompleteFileUploadSession(w, r)
	}).Methods("POST", "OPTIONS")
	api.HandleFunc("/file/{id}/upload-sessions/{session_id}", func(w http.ResponseWriter, r *http.Request) {
		setOriginHeader(w, r)
		if r.Method == http.MethodOptions {
			return
		}
		dekartServer.HandleAbortFileUploadSession(w, r)
	}).Methods("DELETE", "OPTIONS")
	api.HandleFunc("/version", func(w http.ResponseWriter, r *http.Request) {
		handleVersionCheck(dekartServer, w, r)
	}).Methods("GET", "OPTIONS")
	api.HandleFunc("/version/{cli_name}", func(w http.ResponseWriter, r *http.Request) {
		handleCLIVersionCheck(dekartServer, w, r)
	}).Methods("GET", "OPTIONS")
	api.HandleFunc("/device", func(w http.ResponseWriter, r *http.Request) {
		setOriginHeaderIfExists(w, r)
		if r.Method == http.MethodOptions {
			return
		}
		dekartServer.HandleDeviceStart(w, r)
	}).Methods("POST", "OPTIONS")
	api.HandleFunc("/device/token", func(w http.ResponseWriter, r *http.Request) {
		setOriginHeaderIfExists(w, r)
		if r.Method == http.MethodOptions {
			return
		}
		dekartServer.HandleDeviceToken(w, r)
	}).Methods("POST", "OPTIONS")

	if claimsCheck.RequireGoogleOAuth {
		api.HandleFunc("/authenticate", func(w http.ResponseWriter, r *http.Request) {
			setOriginHeader(w, r)
			if r.Method == http.MethodOptions {
				return
			}
			claimsCheck.Authenticate(w, r)
		}).Methods("GET", "OPTIONS")
	}
	api.Use(mux.CORSMethodMiddleware(router))

	// Health check
	router.HandleFunc("/health", func(w http.ResponseWriter, r *http.Request) {
		w.WriteHeader(http.StatusOK)
	}).Methods("GET")

	// Serve map preview
	router.HandleFunc("/map-preview/{report}.png", func(w http.ResponseWriter, r *http.Request) {
		setOriginHeader(w, r)
		if r.Method == http.MethodOptions {
			return
		}
		dekartServer.ServeMapPreview(w, r)
	}).Methods("GET", "OPTIONS")
	// Serve static files
	staticPath := os.Getenv("DEKART_STATIC_FILES")
	if staticPath != "" {
		staticFilesHandler := NewStaticFilesHandler(staticPath, dekartServer)

		router.HandleFunc("/", staticFilesHandler.ServeIndex)
		// Email links and the login screen are client routes, including direct visits from email.
		router.HandleFunc("/login", staticFilesHandler.ServeIndex)
		router.HandleFunc("/login/email", staticFilesHandler.ServeIndex)
		router.HandleFunc("/shared", staticFilesHandler.ServeIndex)
		router.HandleFunc("/connections", staticFilesHandler.ServeIndex)
		router.HandleFunc("/reports/{id}", staticFilesHandler.ServeIndex)
		router.HandleFunc("/reports/{id}/edit", staticFilesHandler.ServeIndex) // deprecated
		router.HandleFunc("/reports/{id}/source", staticFilesHandler.ServeIndex)
		router.HandleFunc("/reports/{id}/snapshot", staticFilesHandler.ServeIndex)
		router.HandleFunc("/workspace", staticFilesHandler.ServeIndex)
		router.HandleFunc("/workspace/create", staticFilesHandler.ServeIndex)
		router.HandleFunc("/workspace/join", staticFilesHandler.ServeIndex)
		router.HandleFunc("/workspace/plan", staticFilesHandler.ServeIndex)
		router.HandleFunc("/workspace/trial", staticFilesHandler.ServeIndex)
		router.HandleFunc("/workspace/members", staticFilesHandler.ServeIndex)
		router.HandleFunc("/workspace/tokens", staticFilesHandler.ServeIndex)
		router.HandleFunc("/workspace/invite/{id}", staticFilesHandler.ServeIndex)
		router.HandleFunc("/device/authorize", staticFilesHandler.ServeIndex)
		router.HandleFunc("/playground", staticFilesHandler.ServeIndex)
		router.HandleFunc("/grant-scopes", staticFilesHandler.ServeIndex)
		router.HandleFunc("/400", func(w http.ResponseWriter, r *http.Request) {
			staticFilesHandler.ServeIndex(ResponseWriter{w: w, statusCode: http.StatusBadRequest}, r)
		})
		router.PathPrefix("/").Handler(staticFilesHandler)
	} else {
		log.Warn().Msg("DEKART_STATIC_FILES is empty; UI will not be served")
	}

	return router
}

// Configure HTTP server with http and grpc
func Configure(dekartServer *dekart.Server, db *sql.DB) *http.Server {
	requireEmailLink := os.Getenv("DEKART_REQUIRE_EMAIL_LINK") == "1" || (os.Getenv("DEKART_CLOUD") == "1" && os.Getenv("DEKART_REQUIRE_GOOGLE_OAUTH") == "1")
	var emailStore *emailauth.Store
	// The server constructor has already validated delivery settings and the lifetime.
	if requireEmailLink {
		priv, pub, err := deviceauth.KeyPair()
		if err != nil {
			log.Fatal().Err(err).Msg("Email signing keys unavailable")
		}
		days := 90
		if raw := os.Getenv("DEKART_EMAIL_SESSION_DAYS"); raw != "" {
			days, _ = strconv.Atoi(raw)
		}
		emailStore = emailauth.NewStore(db, priv, pub, time.Duration(days)*24*time.Hour, time.Now)
	}
	claimsCheck := user.NewClaimsCheck(user.ClaimsCheckConfig{
		RequireEmailLink:        requireEmailLink,
		EmailAuthStore:          emailStore,
		Audience:                os.Getenv("DEKART_IAP_JWT_AUD"),
		RequireIAP:              os.Getenv("DEKART_REQUIRE_IAP") == "1",
		RequireSnowflakeContext: os.Getenv("DEKART_REQUIRE_SNOWFLAKE_CONTEXT") == "1",
		RequireAmazonOIDC:       os.Getenv("DEKART_REQUIRE_AMAZON_OIDC") == "1",
		RequireOIDC:             os.Getenv("DEKART_REQUIRE_OIDC") == "1",
		RequireGoogleOAuth:      os.Getenv("DEKART_REQUIRE_GOOGLE_OAUTH") == "1",
		Region:                  os.Getenv("AWS_REGION"),
		DevClaims:               os.Getenv("DEKART_DEV_CLAIMS") == "1",
		GoogleOAuthClientId:     os.Getenv("DEKART_GOOGLE_OAUTH_CLIENT_ID"),
		GoogleOAuthSecret:       os.Getenv("DEKART_GOOGLE_OAUTH_SECRET"),
		OIDCJWKSURL:             os.Getenv("DEKART_OIDC_JWKS_URL"),
		OIDCIssuer:              os.Getenv("DEKART_OIDC_ISSUER"),
		OIDCAudience:            os.Getenv("DEKART_OIDC_AUDIENCE"),
	}, db)

	grpcServer := configureGRPC(dekartServer)
	httpServer := configureHTTP(dekartServer, claimsCheck)

	port := os.Getenv("DEKART_PORT")
	log.Info().Msgf("Starting dekart at :%s", port)
	return &http.Server{
		Handler: http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
			reqWithClaims := r
			if r.Method != http.MethodOptions {
				reqWithClaims = r.WithContext(dekartServer.SetWorkspaceContext(claimsCheck.GetContext(r), r))
			}
			if grpcServer.IsAcceptableGrpcCorsRequest(r) || grpcServer.IsGrpcWebRequest(r) {
				grpcServer.ServeHTTP(w, reqWithClaims)
			} else {
				httpServer.ServeHTTP(w, reqWithClaims)
			}
		}),
		Addr:         ":" + port,
		WriteTimeout: getHTTPWriteTimeout(),
		ReadTimeout:  60 * time.Second,
	}
}

// setOriginHeaderIfExists avoids CORS-origin warnings for clients that do not send Origin header.
func setOriginHeaderIfExists(w http.ResponseWriter, r *http.Request) {
	if r.Header.Get("Origin") == "" {
		return
	}
	setOriginHeader(w, r)
}
