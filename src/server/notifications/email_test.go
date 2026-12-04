package notifications

import (
	"context"
	"net/http"
	"testing"

	"github.com/stretchr/testify/require"
)

func TestEmailLoginDelivery(t *testing.T) {
	payloads := []resendEmailPayload{}
	service := resendService{apiKey: "test", fromEmail: "signin@dekart.xyz", httpClient: &http.Client{Transport: workspaceDeleteEmailTransport{payloads: &payloads, t: t}}}
	link := "https://app.dekart.xyz/login/email#token=signed&next=%2Freports"
	require.NoError(t, service.SendEmailLoginLink(context.Background(), "alice@company.com", link))
	require.Len(t, payloads, 1)
	payload := payloads[0]
	require.Equal(t, "Sign in to Dekart", payload.Subject)
	require.Equal(t, []string{"alice@company.com"}, payload.To)
	require.Contains(t, payload.Text, link)
	require.Contains(t, payload.Text, "15 minutes")
	require.Contains(t, payload.Text, "ignore this email")
	require.Contains(t, payload.Html, "#token=signed&amp;next=")
	require.Error(t, NewNoop().SendEmailLoginLink(context.Background(), "alice@company.com", link))
}
