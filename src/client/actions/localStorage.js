import { LOCAL_STORAGE_KEY } from '../lib/constants'

// Keep every persisted local-storage key declared in this default state.
const initialState = {
  sensitiveScopesGrantedOnce: false,
  loginHint: null,
  emailSessionToken: '',
  lastLoginMethod: null,
  preferredWorkspaceId: '',
  agentHintDismissedByUser: {}
}

let current = initialState

export default function localStorageReset () {
  current = { ...initialState }
  window.localStorage.removeItem(LOCAL_STORAGE_KEY)
  return {
    type: localStorageReset.name,
    current: initialState
  }
}

export function localStorageInit () {
  return {
    type: localStorageInit.name,
    current
  }
}

export function updateLocalStorage (key, value) {
  // Read the latest value so another tab's session is not overwritten.
  current = { ...initialState, ...JSON.parse(window.localStorage.getItem(LOCAL_STORAGE_KEY) || '{}'), [key]: value }
  window.localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(current))
  return {
    type: updateLocalStorage.name,
    current
  }
}

export function loadLocalStorage () {
  return (dispatch) => {
    const localStorageValue = window.localStorage.getItem(LOCAL_STORAGE_KEY)
    current = { ...initialState, ...JSON.parse(localStorageValue || '{}') }
    dispatch(localStorageInit())
  }
}
