import { clearLogin } from '../actions/emailLogin'
import { combineReducers } from 'redux'
import { openReport, reportUpdate } from '../actions/report'
import { duckDBJobStates, queries, queryExecutionsPending, queryJobs, queryParams, queryStatus, runAllQueriesPending } from './queryReducer'
import { setUsage } from '../actions/usage'
import { setEnv } from '../actions/env'
import { newRelease } from '../actions/version'
import keplerGl from './keplerReducer'
import stream from './streamReducer'
import widgets from './widgetsReducer'
import token from './tokenReducer'
import connection from './connectionReducer'
import user from './userReducer'
import workspace from './workspaceReducer'
import location from './locationReducer'
import httpError from './httpErrorReducer'
import dataset from './datasetReducer'
import storage from './storageReducer'
import { setRedirectState } from '../actions/redirect'
import sessionStorage from './sessionStorageReducer'
import readme from './readmeReducer'
import analytics from './analyticsReducer'
import snapshots from './snapshotsReducer'
import fileUploadStatus from './fileUploadReducer'
import deviceTokens from './deviceTokensReducer'
import { hasOpenedKeplerPanel, mapPreview, report, reportDirectAccessEmails, reportsList, reportStatus } from './reportReducer'

function files (state = [], action) {
  switch (action.type) {
    case openReport.name:
      return []
    case reportUpdate.name:
      return action.filesList
    default:
      return state
  }
}

const defaultUsage = { loaded: false, stats: null }
function usage (state = defaultUsage, action) {
  switch (action.type) {
    case setUsage.name:
      return {
        loaded: true,
        stats: action.stats
      }
    default:
      return state
  }
}

const defaultEnv = { loaded: false, variables: {}, authEnabled: null, authConfigured: false, authType: 'UNSPECIFIED', serverTime: null, receivedTime: null }
function env (state = defaultEnv, action) {
  switch (action.type) {
    case setRedirectState.name:
      return {
        ...state,
        loaded: false // reset when user auth details like token change
      }
    case setEnv.name: {
      const googleOAuthEnabled = action.variables.REQUIRE_GOOGLE_OAUTH === '1'
      const emailLinkEnabled = action.variables.REQUIRE_EMAIL_LINK === '1'
      const oidcEnabled = action.variables.REQUIRE_OIDC === '1'
      const isSnowpark = action.variables.IS_SNOWPARK === '1'
      const authConfigured = (
        googleOAuthEnabled ||
        emailLinkEnabled ||
        oidcEnabled ||
        action.variables.REQUIRE_IAP === '1' ||
        action.variables.REQUIRE_AMAZON_OIDC === '1' ||
        isSnowpark
      )
      return {
        loaded: true,
        variables: action.variables,
        authEnabled: action.variables.AUTH_ENABLED === '1',
        authConfigured,
        googleOAuthEnabled,
        emailLinkEnabled,
        oidcEnabled,
        uxConfig: JSON.parse(action.variables.CLOUD_UX_CONFIG_JSON || '{}'),
        isCloud: action.variables.DEKART_CLOUD === '1',
        isSnowpark,
        serverTime: action.serverTime,
        receivedTime: Math.floor(Date.now() / 1000)
      }
    }
    default:
      return state
  }
}

function release (state = null, action) {
  switch (action.type) {
    case newRelease.name:
      return action.release
    default:
      return state
  }
}

const reducer = combineReducers({
  keplerGl,
  widgets,
  report,
  reportStatus,
  reportsList,
  reportDirectAccessEmails,
  env,
  httpError,
  release,
  files,
  fileUploadStatus,
  usage,
  connection,
  token,
  stream,
  user,
  workspace,
  deviceTokens,
  dataset,
  storage,
  queries,
  queryStatus,
  queryExecutionsPending,
  runAllQueriesPending,
  queryParams,
  queryJobs,
  duckDBJobStates,
  sessionStorage,
  readme,
  analytics,
  snapshots,
  location,
  mapPreview,
  hasOpenedKeplerPanel
})

// Discard all identity and report state when this browser signs out.
export default function rootReducer (state, action) {
  return reducer(action.type === clearLogin.name ? undefined : state, action)
}
