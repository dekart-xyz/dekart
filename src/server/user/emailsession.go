package user

import (
	"context"

	"github.com/golang-jwt/jwt"
)

// validateEmailSession reads the current database record so sign-out applies immediately.
func (c ClaimsCheck) validateEmailSession(ctx context.Context, token string) *Claims {
	// Disabled email sign-in must reject its codes without trying Google.
	if c.EmailAuth == nil {
		return nil
	}
	email, err := c.EmailAuth.SessionEmail(ctx, token)
	if err != nil || email == "" {
		return nil
	}
	return &Claims{Email: email, EmailSessionToken: token}
}

// isEmailLinkToken keeps emailed links out of Google validation even before redemption.
func isEmailLinkToken(token string) bool {
	claims := jwt.MapClaims{}
	_, _, err := new(jwt.Parser).ParseUnverified(token, claims)
	return err == nil && claimHasAudience(claims["aud"], "dekart-email-login")
}
