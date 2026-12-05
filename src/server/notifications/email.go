package notifications

import (
	"context"
	"encoding/json"
	"errors"
	"fmt"
	"html"
)

func (noopService) SendEmailLoginLink(context.Context, string, string) error {
	return errors.New("email delivery is not configured")
}

// SendEmailLoginLink sends synchronously so a failed delivery can be retried by the user.
func (s *resendService) SendEmailLoginLink(ctx context.Context, to, linkURL string) error {
	text := "Sign in to Dekart as " + to + ": " + linkURL + "\n\nThis link works for 15 minutes. If you didn't ask for it, ignore this email."
	body, err := json.Marshal(resendEmailPayload{
		From:    s.fromEmail,
		To:      []string{to},
		Subject: "Sign in to Dekart",
		Text:    text,
		Html: fmt.Sprintf(`<!doctype html><html><body style="margin:0;background:#f5f5f5;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,'Helvetica Neue',Arial,sans-serif;color:rgba(0,0,0,0.85)">
<table role="presentation" width="100%%" cellspacing="0" cellpadding="0"><tr><td align="center" style="padding:40px 16px">
<table role="presentation" width="100%%" cellspacing="0" cellpadding="0" style="max-width:600px;background:white;border:1px solid #f0f0f0;border-radius:2px">
<tr><td align="center" height="56" style="background:#2b323b;color:#7cc4e4;font-size:22px;font-weight:500;letter-spacing:0.2px">Dekart</td></tr>
<tr><td style="padding:40px 48px">
<h1 style="margin:0 0 20px;font-size:22px;line-height:30px;font-weight:600">Sign in to Dekart</h1>
<p style="margin:0 0 20px;font-size:14px;line-height:22px">Hi, click the button below to sign in as <strong>%s</strong>. This link works for 15 minutes.</p>
<p style="margin:0 0 20px"><a href="%s" style="display:inline-block;padding:12px 28px;background:#1890ff;color:white;border-radius:2px;font-size:16px;font-weight:500;text-decoration:none">Sign in to Dekart</a></p>
<p style="margin:0 0 20px;font-size:13px;line-height:20px;color:rgba(0,0,0,0.6)">Button not working? Paste this link into your browser:<br><a href="%s" style="color:#1890ff;word-break:break-all">%s</a></p>
<p style="margin:0;padding-top:20px;border-top:1px solid #f0f0f0;font-size:12px;line-height:20px;color:rgba(0,0,0,0.6)">If you didn't ask for it, ignore this email. Nobody can sign in without this link.</p>
</td></tr></table></td></tr></table></body></html>`, html.EscapeString(to), html.EscapeString(linkURL), html.EscapeString(linkURL), html.EscapeString(linkURL)),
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
