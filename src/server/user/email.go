package user

import (
	"context"
	"dekart/src/server/emailauth"
	"strings"

	"github.com/golang-jwt/jwt"
)

// NormalizeEmail keeps exact database comparisons consistent across identity providers.
func NormalizeEmail(email string) string {
	if email == UnknownEmail {
		return email
	}
	return strings.ToLower(strings.TrimSpace(email))
}

// validateBearerToken keeps Dekart credentials away from Google token validation.
func (c ClaimsCheck) validateBearerToken(ctx context.Context, header string) *Claims {
	token, ok := normalizeBearerToken(header)
	if !ok {
		return nil
	}
	if emailauth.IsSessionToken(token) {
		if c.EmailAuthStore == nil {
			return nil
		}
		email, err := c.EmailAuthStore.SessionEmail(ctx, token)
		if err != nil || email == "" {
			return nil
		}
		return &Claims{Email: email, EmailSessionToken: token}
	}
	if claims := validateSnapshotToken(token); claims != nil {
		return claims
	}
	if shouldValidateAsDeviceToken(token) {
		return c.validateDeviceAuthToken(ctx, header)
	}
	// Email links are exchanged only by SignInWithEmailLink, never as bearer credentials.
	if looksLikeJWT(token) {
		claims := jwt.MapClaims{}
		parser := jwt.Parser{}
		_, _, _ = parser.ParseUnverified(token, claims)
		if claimHasAudience(claims["aud"], "dekart-email-login") {
			return nil
		}
	}
	if c.RequireGoogleOAuth {
		return c.validateAuthToken(ctx, header)
	}
	return nil
}
