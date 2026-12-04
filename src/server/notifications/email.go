package notifications

import (
	"bytes"
	"context"
	"encoding/json"
	"errors"
	"html"
	"net/http"
)

func (noopService) SendEmailLoginLink(context.Context, string, string) error {
	return errors.New("email delivery is not configured")
}

// SendEmailLoginLink sends synchronously so a failed delivery can be retried by the user.
func (s *resendService) SendEmailLoginLink(ctx context.Context, to, linkURL string) error {
	text := "Sign in to Dekart: " + linkURL + "\n\nThis link works for 15 minutes. If you didn't ask for it, ignore this email."
	body, err := json.Marshal(resendEmailPayload{From: s.fromEmail, To: []string{to}, Subject: "Sign in to Dekart", Text: text, Html: `<p><a href="` + html.EscapeString(linkURL) + `">Sign in to Dekart</a></p><p>This link works for 15 minutes. If you didn't ask for it, ignore this email.</p>`})
	if err != nil {
		return err
	}
	req, err := http.NewRequestWithContext(ctx, http.MethodPost, "https://api.resend.com/emails", bytes.NewReader(body))
	if err != nil {
		return err
	}
	req.Header.Set("Authorization", "Bearer "+s.apiKey)
	req.Header.Set("Content-Type", "application/json")
	resp, err := s.httpClient.Do(req)
	if err != nil {
		return err
	}
	defer resp.Body.Close()
	// Do not include provider response bodies that might echo a sign-in token.
	if resp.StatusCode >= 300 {
		return errors.New("sign-in email delivery failed")
	}
	return nil
}
