import { GetUserStreamRequest } from 'dekart-proto/dekart_pb'
import { Dekart } from 'dekart-proto/dekart_pb_service'
import { getConnectionsList } from './connection'
import { grpcStream, grpcStreamCancel } from './grpc'
import { updateLocalStorage } from './localStorage'
import { updateSessionStorage } from './sessionStorage'
import { getDeviceTokens, getWorkspace } from './workspace'
import { UNKNOWN_EMAIL } from '../lib/constants'

export function setClaimEmailCookie () {
  const claimEmailCookie = document.cookie
    .split('; ')
    .find(row => row.startsWith('dekart-dev-claim-email='))?.split('=')[1] || null
  return { type: setClaimEmailCookie.name, claimEmailCookie }
}

export function userStreamUpdate (userStream) {
  return async (dispatch, getState) => {
    const { isCloud, emailLinkEnabled } = getState().env
    dispatch({
      type: userStreamUpdate.name,
      userStream,
      isAnonymous: userStream.email === UNKNOWN_EMAIL && (isCloud || emailLinkEnabled)
    })
  }
}

export function subscribeUserStream () {
  return (dispatch) => {
    dispatch({ type: subscribeUserStream.name })
    const request = new GetUserStreamRequest()
    const prevRes = {
      connectionUpdate: -1,
      workspaceUpdate: -1,
      planType: -1,
      tokenUpdate: -1
    }
    dispatch(grpcStream(Dekart.GetUserStream, request, (message, err) => {
      if (message) {
        dispatch(updateLocalStorage('loginHint', message.email))
        dispatch(userStreamUpdate(message))
        if (prevRes.workspaceUpdate !== message.workspaceUpdate || prevRes.planType !== message.planType) {
          prevRes.workspaceUpdate = message.workspaceUpdate
          prevRes.planType = message.planType
          dispatch(getWorkspace())
        }
        // Auth-disabled self-hosted mode uses UNKNOWN_EMAIL, but still has workspace-scoped device tokens.
        if (message.workspaceId && prevRes.tokenUpdate !== message.tokenUpdate) {
          prevRes.tokenUpdate = message.tokenUpdate
          dispatch(getDeviceTokens())
        }
        if (message.planType > 0 || message.isDefaultWorkspace) {
          // update only when subscription is active to avoid 404 errors
          if (prevRes.connectionUpdate !== message.connectionUpdate) {
            prevRes.connectionUpdate = message.connectionUpdate
            dispatch(getConnectionsList())
          }
        }
      }
      return err
    }))
  }
}

export function switchPlayground (isPlayground, redirect = '/') {
  return (dispatch, getState) => {
    dispatch(updateSessionStorage('isPlayground', isPlayground))
    window.location.href = redirect
  }
}

export function needSensitiveScopes () {
  return { type: needSensitiveScopes.name }
}

export function unsubscribeUserStream () {
  return (dispatch, getState) => {
    dispatch(grpcStreamCancel(Dekart.GetUserStream))
    dispatch({ type: unsubscribeUserStream.name })
  }
}
