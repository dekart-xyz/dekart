// REVIEW: Keep expected sign-in failures on their screen and revoke an email session before discarding its only saved credential.
import { AuthState, RequestEmailLinkRequest, SignInWithEmailLinkRequest, SignOutEmailSessionRequest } from 'dekart-proto/dekart_pb'
import { Dekart } from 'dekart-proto/dekart_pb_service'
import { grpcCall } from './grpc'
import localStorageReset, { updateLocalStorage } from './localStorage'
import sessionStorageReset, { updateSessionStorage } from './sessionStorage'
import { authRedirect } from './redirect'
import { localNextPath } from '../lib/emailLogin'

export const EMAIL_TOKEN_TYPE = 'email'

// Keep expected login errors on the login screen rather than the global error route.
export function requestEmailLink (email, next) {
  return dispatch => new Promise((resolve, reject) => {
    const request = new RequestEmailLinkRequest()
    request.setEmail(email)
    request.setNext(localNextPath(next))
    dispatch(grpcCall(Dekart.RequestEmailLink, request, resolve, err => {
      reject(err)
      return null
    }))
  })
}

// Only the explicit Continue click exchanges a link for a persistent browser session.
export function signInWithEmailLink (linkToken, next) {
  return dispatch => new Promise((resolve, reject) => {
    const request = new SignInWithEmailLinkRequest()
    request.setLinkToken(linkToken)
    dispatch(grpcCall(Dekart.SignInWithEmailLink, request, response => {
      dispatch(updateLocalStorage('emailSessionToken', response.sessionToken))
      dispatch(updateLocalStorage('lastLoginMethod', EMAIL_TOKEN_TYPE))
      dispatch(updateLocalStorage('loginHint', response.email))
      window.location.replace(localNextPath(next))
      resolve()
    }, err => {
      reject(err)
      return null
    }))
  })
}

// Close streams and discard this identity before leaving the current page.
export function clearLogin () {
  return (dispatch, getState) => {
    Object.values(getState().stream).forEach(stream => stream?.cancel())
    dispatch(localStorageReset())
    dispatch(sessionStorageReset())
    dispatch({ type: clearLogin.name })
  }
}

// Keep revocation failure visible while retaining the browser's only session token.
function revokeEmailSession (dispatch) {
  return new Promise(resolve => {
    dispatch(grpcCall(Dekart.SignOutEmailSession, new SignOutEmailSessionRequest(), () => resolve(true), err => {
      resolve(false)
      return err
    }))
  })
}

// Authorize the requested BigQuery action, carrying only pending work across identities.
export function connectGoogle (returnPath) {
  return async (dispatch, getState) => {
    const { user, sessionStorage: { current } } = getState()
    const pending = {
      lastOpenedDialog: current.lastOpenedDialog,
      redirectWhenSaveConnection: current.redirectWhenSaveConnection,
      pendingDeviceAuthorization: current.pendingDeviceAuthorization
    }
    const revoked = await revokeEmailSession(dispatch)
    // Do not discard a session that the server could not revoke.
    if (!revoked) return
    const state = new AuthState()
    state.setUiUrl(new URL(localNextPath(returnPath), window.location.origin).href)
    state.setAction(AuthState.Action.ACTION_REQUEST_CODE)
    state.setSwitchAccount(true)
    state.setSensitiveScope(true)
    state.setLoginHint(user.stream?.email || user.loginHint || '')
    dispatch(clearLogin())
    Object.entries(pending).forEach(([key, value]) => {
      // Account preferences are cleared; only an interrupted action resumes after Google.
      if (value) dispatch(updateSessionStorage(key, value))
    })
    dispatch(authRedirect(state))
  }
}

// Email sign-out revokes only this browser's session and never calls Google.
export function signOut (switchAccount = false) {
  return async (dispatch, getState) => {
    const { token, env } = getState()
    // Keep the session available if the server could not revoke it.
    if (token.token_type === EMAIL_TOKEN_TYPE) {
      const revoked = await revokeEmailSession(dispatch)
      // Do not discard the only copy of a session the server has not revoked.
      if (!revoked) return
      dispatch(clearLogin())
      window.location.replace(switchAccount ? '/login?switch_account=1' : '/login?signed_out=1')
      return
    }
    const state = new AuthState()
    state.setUiUrl(env.emailLinkEnabled ? `${window.location.origin}/login?signed_out=1` : window.location.href)
    state.setAction(switchAccount ? AuthState.Action.ACTION_REQUEST_CODE : AuthState.Action.ACTION_REVOKE)
    state.setSwitchAccount(switchAccount)
    // Google revocation still uses the access token captured before clearing identity.
    if (!switchAccount) {
      state.setAccessTokenToRevoke(token.access_token)
    }
    dispatch(clearLogin())
    if (switchAccount && env.emailLinkEnabled) {
      window.location.replace('/login?switch_account=1')
      return
    }
    dispatch(authRedirect(state))
  }
}
