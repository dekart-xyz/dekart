package app

import (
	"dekart/src/server/user"
	"net/http"
	"net/http/httptest"
	"os"
	"path/filepath"
	"testing"

	"github.com/stretchr/testify/require"
)

// Login links must load the client with a successful response on the production server.
func TestEmailLoginRoutes(t *testing.T) {
	dir := t.TempDir()
	require.NoError(t, os.WriteFile(filepath.Join(dir, "index.html"), []byte("<html>login app</html>"), 0600))
	t.Setenv("DEKART_STATIC_FILES", dir)
	router := configureHTTP(nil, user.ClaimsCheck{})
	for _, path := range []string{"/login", "/login/email"} {
		t.Run(path, func(t *testing.T) {
			response := httptest.NewRecorder()
			router.ServeHTTP(response, httptest.NewRequest(http.MethodGet, path, nil))
			require.Equal(t, http.StatusOK, response.Code)
			require.Contains(t, response.Body.String(), "login app")
		})
	}
}
