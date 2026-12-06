package notifications

import (
	"bytes"
	"context"
	"encoding/json"
	"errors"
	"fmt"
)

type emailLoginTemplateData struct {
	Email   string
	LinkURL string
}

func (noopService) SendEmailLoginLink(context.Context, string, string) error {
	return errors.New("email delivery is not configured")
}

// SendEmailLoginLink sends synchronously so a failed delivery can be retried by the user.
func (s *resendService) SendEmailLoginLink(ctx context.Context, to, linkURL string) error {
	templateData := emailLoginTemplateData{Email: to, LinkURL: linkURL}
	var htmlBody bytes.Buffer
	if err := htmlEmailLoginTemplate.Execute(&htmlBody, templateData); err != nil {
		return fmt.Errorf("render sign-in email html template: %w", err)
	}
	var textBody bytes.Buffer
	if err := textEmailLoginTemplate.Execute(&textBody, templateData); err != nil {
		return fmt.Errorf("render sign-in email text template: %w", err)
	}
	body, err := json.Marshal(resendEmailPayload{
		From:    s.fromEmail,
		To:      []string{to},
		Subject: "Sign in to Dekart",
		Text:    textBody.String(),
		Html:    htmlBody.String(),
	})
	if err != nil {
		return err
	}

	req, err := s.newEmailRequest(ctx, body)
	if err != nil {
		return err
	}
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
