package notifications

import (
	"bytes"
	"context"
	"encoding/json"
	"fmt"
	"io"
	"net/http"
	"strings"
)

// newEmailRequest keeps delivery credentials and JSON headers consistent across emails.
func (s *resendService) newEmailRequest(ctx context.Context, body []byte) (*http.Request, error) {
	req, err := http.NewRequestWithContext(ctx, http.MethodPost, "https://api.resend.com/emails", bytes.NewReader(body))
	if err != nil {
		return nil, err
	}
	req.Header.Set("Authorization", "Bearer "+s.apiKey)
	req.Header.Set("Content-Type", "application/json")
	return req, nil
}

// dispatchEmail preserves Resend error details for notification-specific logging.
func (s *resendService) dispatchEmail(payload resendEmailPayload) error {
	body, err := json.Marshal(payload)
	if err != nil {
		return fmt.Errorf("marshal resend payload: %w", err)
	}
	req, err := s.newEmailRequest(context.Background(), body)
	if err != nil {
		return fmt.Errorf("create resend request: %w", err)
	}
	resp, err := s.httpClient.Do(req)
	if err != nil {
		return fmt.Errorf("send resend request: %w", err)
	}
	defer resp.Body.Close()
	if resp.StatusCode >= 300 {
		respBody, _ := io.ReadAll(io.LimitReader(resp.Body, 4*1024))
		if isInvalidRecipientEmail(resp.StatusCode, respBody) {
			return errInvalidRecipientEmail
		}
		return fmt.Errorf("resend responded with %d: %s", resp.StatusCode, strings.TrimSpace(string(respBody)))
	}
	return nil
}

func isInvalidRecipientEmail(statusCode int, body []byte) bool {
	if statusCode != http.StatusUnprocessableEntity {
		return false
	}
	var resendErr resendErrorResponse
	if err := json.Unmarshal(body, &resendErr); err != nil {
		return false
	}
	message := strings.ToLower(resendErr.Message)
	return strings.Contains(message, "invalid `to` field") || strings.Contains(message, "invalid 'to' field")
}
