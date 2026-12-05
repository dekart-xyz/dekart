package dekart

import (
	"context"
	"dekart/src/proto"
	"dekart/src/server/deviceauth"
	"dekart/src/server/emailauth"
	"dekart/src/server/user"
	"errors"
	"fmt"
	"math"
	"net/mail"
	"net/url"
	"os"
	"strconv"
	"strings"
	"time"

	"google.golang.org/grpc/codes"
	"google.golang.org/grpc/status"
)

// emailLinksEnabled includes Cloud's implicit email method without changing its flags.
func emailLinksEnabled() bool {
	return os.Getenv("DEKART_REQUIRE_EMAIL_LINK") == "1" || (os.Getenv("DEKART_CLOUD") == "1" && os.Getenv("DEKART_REQUIRE_GOOGLE_OAUTH") == "1")
}

// configureEmailAuth fails startup when email sign-in cannot deliver usable links.
func (s *Server) configureEmailAuth() error {
	if !emailLinksEnabled() {
		return nil
	}
	for _, name := range []string{"DEKART_RESEND_API_KEY", "DEKART_RESEND_FROM_EMAIL", "DEKART_APP_URL"} {
		if strings.TrimSpace(os.Getenv(name)) == "" {
			return fmt.Errorf("%s is required for email links", name)
		}
	}
	days := 90
	if raw := os.Getenv("DEKART_EMAIL_SESSION_DAYS"); raw != "" {
		var err error
		days, err = strconv.Atoi(raw)
		if err != nil || days <= 0 || days > int(math.MaxInt64/int64(24*time.Hour)) {
			return errors.New("DEKART_EMAIL_SESSION_DAYS must be a positive whole number of days")
		}
	}
	priv, pub, err := deviceauth.KeyPair()
	if err != nil {
		return err
	}
	s.emailAuth = emailauth.NewStore(s.db, priv, pub, time.Duration(days)*24*time.Hour, time.Now)
	return nil
}

// RequestEmailLink accepts work addresses without disclosing whether an account exists.
func (s Server) RequestEmailLink(ctx context.Context, req *proto.RequestEmailLinkRequest) (*proto.RequestEmailLinkResponse, error) {
	if !emailLinksEnabled() {
		return nil, status.Error(codes.Unimplemented, "Email sign-in is disabled")
	}
	email := user.NormalizeEmail(req.Email)
	address, err := mail.ParseAddress(email)
	if err != nil || address.Address != email || !user.IsCompanyEmail(email) {
		message := "Use your work email address."
		if os.Getenv("DEKART_REQUIRE_GOOGLE_OAUTH") == "1" {
			message = "Use Continue with Google for personal email addresses."
		}
		return nil, status.Error(codes.InvalidArgument, message)
	}
	wait, err := s.emailAuth.RequestLink(ctx, email, func(token string) error {
		fragment := url.Values{"token": {token}}
		// Only local paths can be followed after sign-in.
		if strings.HasPrefix(req.Next, "/") && !strings.HasPrefix(req.Next, "//") {
			fragment.Set("next", req.Next)
		}
		link := strings.TrimRight(os.Getenv("DEKART_APP_URL"), "/") + "/login/email#" + fragment.Encode()
		return s.notifications.SendEmailLoginLink(ctx, email, link)
	})
	if err != nil {
		var limited *emailauth.RateLimitedError
		if errors.As(err, &limited) {
			return nil, status.Error(codes.ResourceExhausted, "Too many sign-in links requested. Try again later.")
		}
		return nil, status.Error(codes.Unavailable, "We couldn't send your link. Try again.")
	}
	return &proto.RequestEmailLinkResponse{ResendAfterSeconds: int64(wait / time.Second)}, nil
}

// SignInWithEmailLink creates a normal user without changing existing Google scope consent.
func (s Server) SignInWithEmailLink(ctx context.Context, req *proto.SignInWithEmailLinkRequest) (*proto.SignInWithEmailLinkResponse, error) {
	if !emailLinksEnabled() {
		return nil, status.Error(codes.Unimplemented, "Email sign-in is disabled")
	}
	token, email, err := s.emailAuth.SignIn(ctx, req.LinkToken)
	if errors.Is(err, emailauth.ErrInvalidLink) {
		return nil, status.Error(codes.Unauthenticated, "This sign-in link is invalid or expired.")
	}
	if err != nil {
		return nil, status.Error(codes.Internal, "Could not sign in")
	}
	_, err = s.db.ExecContext(ctx, `INSERT INTO users (email, sensitive_scope) VALUES ($1, '') ON CONFLICT (email) DO UPDATE SET updated_at = CURRENT_TIMESTAMP`, email)
	if err != nil {
		_ = s.emailAuth.DeleteSession(ctx, token)
		return nil, status.Error(codes.Internal, "Could not sign in")
	}
	return &proto.SignInWithEmailLinkResponse{SessionToken: token, Email: email}, nil
}

// SignOutEmailSession revokes this browser's session without affecting other browsers.
func (s Server) SignOutEmailSession(ctx context.Context, req *proto.SignOutEmailSessionRequest) (*proto.SignOutEmailSessionResponse, error) {
	claims := user.GetClaims(ctx)
	if claims != nil && claims.EmailSessionToken != "" && s.emailAuth != nil {
		if err := s.emailAuth.DeleteSession(ctx, claims.EmailSessionToken); err != nil {
			return nil, status.Error(codes.Internal, "Could not sign out")
		}
	}
	return &proto.SignOutEmailSessionResponse{}, nil
}
