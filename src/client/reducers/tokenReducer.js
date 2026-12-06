import { setRedirectState } from '../actions/redirect'
import { localStorageInit } from '../actions/localStorage'
import { EMAIL_TOKEN_TYPE } from '../actions/emailLogin'
import { setSnapshotToken } from '../actions/token'

export default function token (state = null, action) {
  switch (action.type) {
    case setRedirectState.name: {
      const tokenJson = action.redirectState.getTokenJson()
      if (tokenJson) {
        return JSON.parse(tokenJson)
      }
      return state
    }
    case localStorageInit.name:
      return action.current.emailSessionToken
        ? { access_token: action.current.emailSessionToken, token_type: EMAIL_TOKEN_TYPE }
        : state
    case setSnapshotToken.name:
      return action.token
    default:
      return state
  }
}
