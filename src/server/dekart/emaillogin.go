package dekart

import (
	"context"
	"database/sql"
	"dekart/src/proto"
	"dekart/src/server/deviceauth"
	"dekart/src/server/emailauth"
	"dekart/src/server/user"
	"errors"
	"fmt"
	"net/url"
	"os"
	"strconv"
	"strings"
	"time"

	"github.com/rs/zerolog/log"
	"google.golang.org/grpc/codes"
	"google.golang.org/grpc/status"
)

// emailSessionLifetime rejects incomplete Cloud configuration before serving requests.
func emailSessionLifetime() (time.Duration, error) {
	if os.Getenv("DEKART_EMAIL_LOGIN") != "1" {
		return 0, nil
	}
	// Either requirement setting enables email login during the upgrade release.
	if os.Getenv("DEKART_REQUIRE_EMAIL") != "1" && os.Getenv("DEKART_REQUIRE_GOOGLE_OAUTH") != "1" {
		return 0, fmt.Errorf("email login requires DEKART_REQUIRE_EMAIL=1")
	}
	for _, name := range []string{"DEKART_CLOUD"} {
		if os.Getenv(name) != "1" {
			return 0, fmt.Errorf("email login requires %s=1", name)
		}
	}
	for _, name := range []string{"DEKART_RESEND_API_KEY", "DEKART_RESEND_FROM_EMAIL", "DEKART_APP_URL"} {
		if strings.TrimSpace(os.Getenv(name)) == "" {
			return 0, fmt.Errorf("email login requires %s", name)
		}
	}
	days := 90
	if raw := os.Getenv("DEKART_EMAIL_SESSION_DAYS"); raw != "" {
		parsed, err := strconv.Atoi(raw)
		// Reject overflow as well as fractional or non-positive session durations.
		if err != nil || parsed <= 0 || int64(parsed) > int64((1<<63-1)/(24*time.Hour)) {
			return 0, fmt.Errorf("DEKART_EMAIL_SESSION_DAYS must be a positive whole number of days")
		}
		days = parsed
	}
	return time.Duration(days) * 24 * time.Hour, nil
}

// newEmailStore shares persistent sessions and the existing device signing keys.
func newEmailStore(db *sql.DB) *emailauth.Store {
	lifetime, err := emailSessionLifetime()
	if err != nil {
		log.Fatal().Err(err).Msg("Invalid email login configuration")
	}
	if lifetime == 0 {
		return nil
	}
	priv, pub, err := deviceauth.KeyPair()
	if err != nil {
		log.Fatal().Err(err).Msg("Cannot load email login signing keys")
	}
	return emailauth.NewStore(db, priv, pub, lifetime, time.Now)
}

// RequestEmailLink validates the address without revealing whether an account exists.
func (s Server) RequestEmailLink(ctx context.Context, req *proto.RequestEmailLinkRequest) (*proto.RequestEmailLinkResponse, error) {
	if s.emailAuth == nil {
		return nil, status.Error(codes.Unimplemented, "Email login is disabled")
	}
	email := user.NormalizeEmail(req.Email)
	if !user.IsCompanyEmail(email) {
		return nil, status.Error(codes.InvalidArgument, "Use Continue with Google for personal email addresses.")
	}
	fragment := url.Values{}
	// Only local paths are included in email links.
	if strings.HasPrefix(req.Next, "/") && !strings.HasPrefix(req.Next, "//") {
		fragment.Set("next", req.Next)
	}
	wait, err := s.emailAuth.RequestLink(ctx, email, func(token string) error {
		fragment.Set("token", token)
		link := strings.TrimRight(os.Getenv("DEKART_APP_URL"), "/") + "/login/email#" + fragment.Encode()
		return s.notifications.SendEmailLoginLink(ctx, email, link)
	})
	var limited *emailauth.RateLimitedError
	if errors.As(err, &limited) {
		return nil, status.Error(codes.ResourceExhausted, limited.Error())
	}
	if err != nil {
		return nil, status.Error(codes.Unavailable, "We couldn't send your link. Try again.")
	}
	return &proto.RequestEmailLinkResponse{ResendAfterSeconds: int64(wait / time.Second)}, nil
}

// SignInWithEmailLink creates the same user identity as Google without changing Google scopes.
func (s Server) SignInWithEmailLink(ctx context.Context, req *proto.SignInWithEmailLinkRequest) (*proto.SignInWithEmailLinkResponse, error) {
	if s.emailAuth == nil {
		return nil, status.Error(codes.Unimplemented, "Email login is disabled")
	}
	token, email, err := s.emailAuth.SignIn(ctx, req.LinkToken)
	if errors.Is(err, emailauth.ErrInvalidLink) {
		return nil, status.Error(codes.Unauthenticated, "This sign-in link is invalid or expired.")
	}
	if err != nil {
		return nil, status.Error(codes.Internal, "Could not create email session")
	}
	_, err = s.db.ExecContext(ctx, "INSERT INTO users (email, sensitive_scope) VALUES ($1, '') ON CONFLICT (email) DO UPDATE SET updated_at = CURRENT_TIMESTAMP", email)
	if err != nil {
		return nil, status.Error(codes.Internal, "Could not update user")
	}
	return &proto.SignInWithEmailLinkResponse{SessionToken: token, Email: email}, nil
}

// SignOutEmailSession revokes this browser without touching Google or other sessions.
func (s Server) SignOutEmailSession(ctx context.Context, req *proto.SignOutEmailSessionRequest) (*proto.SignOutEmailSessionResponse, error) {
	claims := user.GetClaims(ctx)
	if s.emailAuth != nil && claims != nil && claims.EmailSessionToken != "" {
		if err := s.emailAuth.DeleteSession(ctx, claims.EmailSessionToken); err != nil {
			return nil, status.Error(codes.Internal, "Could not sign out")
		}
	}
	return &proto.SignOutEmailSessionResponse{}, nil
}
