package notifications

import (
	"bytes"
	"context"
	"encoding/json"
	"fmt"
	htmltemplate "html/template"
	"net/http"
	"text/template"
)

var htmlEmailLoginTemplate = htmltemplate.Must(htmltemplate.ParseFS(templateFS, "templates/email_login.html"))
var textEmailLoginTemplate = template.Must(template.ParseFS(templateFS, "templates/email_login.txt"))

func (noopService) SendEmailLoginLink(context.Context, string, string) error {
	return fmt.Errorf("email delivery is disabled")
}

// SendEmailLoginLink returns delivery failures to the caller and never logs the link.
func (s *resendService) SendEmailLoginLink(ctx context.Context, to, linkURL string) error {
	var htmlBody, textBody bytes.Buffer
	if err := htmlEmailLoginTemplate.Execute(&htmlBody, linkURL); err != nil {
		return err
	}
	if err := textEmailLoginTemplate.Execute(&textBody, linkURL); err != nil {
		return err
	}
	body, err := json.Marshal(resendEmailPayload{From: s.fromEmail, To: []string{to}, Subject: "Sign in to Dekart", Html: htmlBody.String(), Text: textBody.String()})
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
		return fmt.Errorf("email delivery failed")
	}
	defer resp.Body.Close()
	if resp.StatusCode >= 300 {
		return fmt.Errorf("email delivery returned status %d", resp.StatusCode)
	}
	return nil
}
