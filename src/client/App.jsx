import React, { useEffect } from 'react'
import { Helmet } from 'react-helmet'
import {
  BrowserRouter as Router,
  Switch,
  Route,
  Redirect,
  useParams
} from 'react-router-dom'
import ReportPage from './ReportPage'
import HomePage from './HomePage'
import { QuestionOutlined, WarningOutlined } from '@ant-design/icons'
import Result from 'antd/es/result'
import { useSelector, useDispatch } from 'react-redux'
import { getUsage } from './actions/usage'
import { AuthState, PlanType, RedirectState as DekartRedirectState } from 'dekart-proto/dekart_pb'
import { getEnv } from './actions/env'
import { authRedirect, setRedirectState } from './actions/redirect'
import { setClaimEmailCookie, subscribeUserStream, switchPlayground, unsubscribeUserStream } from './actions/user'
import WorkspacePage from './WorkspacePage'
import GrantScopesPage from './GrantScopesPage'
import { loadLocalStorage } from './actions/localStorage'
import { useHistory, useLocation } from 'react-router-dom/cjs/react-router-dom'
import Button from 'antd/es/button'
import { loadSessionStorage } from './actions/sessionStorage'
import { Loading } from './Loading'
import WorkspaceReadOnlyBanner from './WorkspaceReadOnlyBanner'
import NewVersion from './NewVersion'
import styles from './App.module.css'
import { WorkspaceSelectorLight } from './WorkspaceSelector'
import DeviceAuthorizePage from './DeviceAuthorizePage'
import TrialPage from './TrialPage'
import { setSnapshotToken } from './actions/token'
import { getWorkspace } from './actions/workspace'
import LoginPage from './LoginPage'
import EmailLinkPage from './EmailLinkPage'
import { clearLogin, EMAIL_TOKEN_TYPE } from './actions/emailLogin'
import { LOCAL_STORAGE_KEY, UNKNOWN_EMAIL } from './lib/constants'
import { pendingDeviceAuthorizationKey } from './lib/deviceAuth'

// RedirectState reads states passed in the URL from the server
function RedirectState () {
  const dispatch = useDispatch()
  const url = new URL(window.location.href)
  const params = new URLSearchParams(url.search)
  let redirectState = null
  if (params.has('redirect_state')) {
    const redirectStateBase64 = params.get('redirect_state')
    const redirectStateStr = atob(redirectStateBase64)
    const redirectStateArr = [].map.call(redirectStateStr, x => x.charCodeAt(0))
    const redirectStateBytes = new Uint8Array(redirectStateArr)
    redirectState = DekartRedirectState.deserializeBinary(redirectStateBytes)
  }
  useEffect(() => {
    if (redirectState) {
      dispatch(setRedirectState(redirectState))
    }
  }, [redirectState, dispatch])
  if (redirectState) {
    params.delete('redirect_state')
    url.search = params.toString()
    return <Redirect to={`${url.pathname}${url.search}`} /> // apparently receives only pathname and search
  }
  return null
}

function useIsReportUrl () {
  const location = useLocation()
  return location.pathname.startsWith('/reports/')
}

function isSnapshotRoute (pathname) {
  return /^\/reports\/[a-f0-9-]+\/snapshot$/.test(pathname)
}

function AppRedirect ({ allowWorkspaceRedirect = true }) {
  const location = useLocation()
  const httpError = useSelector(state => state.httpError)
  const { status, doNotAuthenticate } = httpError
  const { googleOAuthEnabled, emailLinkEnabled } = useSelector(state => state.env)
  const token = useSelector(state => state.token)
  const pendingDeviceID = useSelector(state => state.sessionStorage.current?.[pendingDeviceAuthorizationKey])
  const lastLoginMethod = useSelector(state => state.user.lastLoginMethod)
  const loginHint = useSelector(state => state.user.loginHint)
  const history = useHistory()
  const isCloud = useSelector(state => state.env.isCloud)
  const { newReportId } = useSelector(state => state.reportStatus)
  const userStream = useSelector(state => state.user.stream)
  const isPlayground = useSelector(state => state.user.isPlayground)
  const sensitiveScopesNeeded = useSelector(state => state.user.sensitiveScopesNeeded)
  const sensitiveScopesGranted = useSelector(state => state.user.sensitiveScopesGranted)
  const sensitiveScopesGrantedOnce = useSelector(state => state.user.sensitiveScopesGrantedOnce)
  const reportWillOpen = useSelector(state => state.reportStatus.willOpen)
  const report = useSelector(state => state.report)
  const redirectStateReceived = useSelector(state => state.user.redirectStateReceived)
  const dispatch = useDispatch()
  const isAnonymous = useSelector(state => state.user.isAnonymous)
  const isReportUrl = useIsReportUrl()
  const isWorkspaceUrl = location.pathname.startsWith('/workspace')
  // Accepting another workspace's invitation must not require a Personal trial.
  const isInviteUrl = location.pathname === '/workspace/join' || location.pathname.startsWith('/workspace/invite/')
  const isReportView = /^\/reports\/[a-f0-9-]+\/?$/.test(location.pathname)
  const trialNotStarted = isCloud && userStream?.planType === PlanType.TYPE_PERSONAL
  const needsTrialRedirect = trialNotStarted &&
    !isReportView && !isInviteUrl &&
    !['/workspace/trial', '/workspace/plan'].includes(location.pathname)

  const needsLogin = (googleOAuthEnabled || emailLinkEnabled) && (
    (status === 401 && doNotAuthenticate === false) || (isAnonymous && !isReportUrl)
  )
  // Existing browsers with a Google login hint predate the remembered method.
  const returningGoogle = lastLoginMethod === 'google' ||
    (lastLoginMethod === null && loginHint && loginHint !== UNKNOWN_EMAIL)
  const autoGoogle = googleOAuthEnabled && (!emailLinkEnabled || returningGoogle) &&
    token?.token_type !== EMAIL_TOKEN_TYPE

  useEffect(() => {
    // Expired email sessions must offer login again rather than switching providers.
    if (!needsLogin) return
    if (!autoGoogle) {
      let next = `${location.pathname}${location.search}`
      // Mail can open in another tab, where the requesting tab's sessionStorage is unavailable.
      if (location.pathname === '/device/authorize' && pendingDeviceID) {
        const params = new URLSearchParams(location.search)
        params.set('device_id', params.get('device_id') || pendingDeviceID)
        next = `/device/authorize?${params}`
      }
      if (token?.token_type === EMAIL_TOKEN_TYPE && status === 401) {
        dispatch(clearLogin())
        window.location.replace(`/login?next=${encodeURIComponent(next)}`)
        return
      }
      history.replace(`/login?next=${encodeURIComponent(next)}`)
      return
    }
    const state = new AuthState()
    state.setUiUrl(window.location.href)
    state.setAction(AuthState.Action.ACTION_REQUEST_CODE)
    state.setSensitiveScope(sensitiveScopesGranted || sensitiveScopesGrantedOnce)
    dispatch(authRedirect(state))
  }, [needsLogin, autoGoogle, status, token, location.pathname, location.search,
    history, dispatch, sensitiveScopesGrantedOnce, sensitiveScopesGranted, pendingDeviceID])

  if (needsLogin) return null

  if (httpError.status) {
    return <Redirect to={`/${httpError.status}`} push />
  }
  if (
    allowWorkspaceRedirect &&
    userStream &&
    (needsTrialRedirect || (!userStream.planType && !isWorkspaceUrl && !isPlayground)) &&
    !(reportWillOpen && !report) && // report is being loaded
    !(report?.isPlayground) && // playground report
    !(report?.isPublic) && // public report
    !(report?.hasDirectAccess) // public report
  ) {
    return <Redirect to={trialNotStarted ? '/workspace/trial' : '/workspace'} push />
  }

  if (newReportId) {
    const currentUrl = new URL(window.location.href)
    const params = currentUrl.search
    return <Redirect to={`/reports/${newReportId}/source${params}`} push />
  }

  // Email sessions do not receive Google's callback state before opening an existing map.
  if (
    (redirectStateReceived || token?.token_type === EMAIL_TOKEN_TYPE) && sensitiveScopesNeeded && !sensitiveScopesGranted
  ) {
    return <Redirect to='/grant-scopes' push />
  }

  return null
}

function RedirectToSource () {
  const { id } = useParams()
  return <Redirect to={`/reports/${id}/source`} />
}

function PageHistory ({ visitedPages }) {
  const location = useLocation()
  useEffect(() => {
    visitedPages.current.push(location.pathname)
  }, [location, visitedPages])
  return null
}

function SwitchToPlayground () {
  const dispatch = useDispatch()
  const isCloud = useSelector(state => state.env.isCloud)
  useEffect(() => {
    // Cloud always operates in a real workspace; playground remains self-hosted only.
    dispatch(switchPlayground(!isCloud))
  }, [dispatch, isCloud])
  return null
}

function SnapshotRouteState () {
  const location = useLocation()
  const dispatch = useDispatch()
  const isSnapshotPath = isSnapshotRoute(location.pathname)

  useEffect(() => {
    if (!isSnapshotPath) {
      return
    }
    const snapshotToken = new URLSearchParams(location.search).get('snapshot_token') || ''
    if (!snapshotToken) {
      return
    }
    dispatch(setSnapshotToken({ access_token: snapshotToken }))
  }, [dispatch, isSnapshotPath, location.search])

  return null
}

function NotFoundPage () {
  const dispatch = useDispatch()
  const userStream = useSelector(state => state.user.stream)
  const workspaceId = userStream?.workspaceId
  const history = useHistory()
  const workspaces = userStream?.userWorkspacesList
  const sourceURL = useSelector(state => state.httpError.sourceURL)
  return (
    <>
      <Helmet>
        <title>404 - Page Not Found — Dekart</title>
      </Helmet>
      <Result
        icon={<QuestionOutlined />} title='404' subTitle={(
          <>
            <p>Page not found</p>
            {(userStream && !workspaceId) // stream is loaded and user is not in workspace
              ? (
                <div>
                  <p>To access private maps join workspace.</p>
                  <Button onClick={() => dispatch(switchPlayground(false, '/workspace'))}>Join workspace</Button>
                </div>
                )
              : (
                <>{workspaces
                  ? (
                      (workspaces.length > 1)
                        ? (
                          <>
                            <WorkspaceSelectorLight sourceURL={sourceURL} />
                          </>
                          )
                        : (
                          <div>
                            <Button onClick={() => history.push('/')}>Back to workspace</Button>
                          </div>
                          )
                    )
                  : null}
                </>
                )}
          </>
        )}
      />
    </>
  )
}

function ErrorPage ({ icon, title, subTitle }) {
  const history = useHistory()
  return (
    <>
      <Helmet>
        <title>{title} — Dekart</title>
      </Helmet>
      <Result
        icon={icon} title={title} subTitle={(
          <>
            <p>{subTitle}</p>
            <div>
              <Button onClick={() => history.push('/')}>Back to workspace</Button>
            </div>
          </>
          )}
      />
    </>
  )
}

// Clear this tab's identity when another tab removes the saved account.
function handleLoginStorage (dispatch, event) {
  if ((event.key === LOCAL_STORAGE_KEY && !event.newValue) || event.key === null) {
    dispatch(clearLogin())
    window.location.replace('/login?signed_out=1')
  }
}

function AppContent () {
  const location = useLocation()
  const errorMessage = useSelector(state => state.httpError.message)
  const status = useSelector(state => state.httpError.status)
  const env = useSelector(state => state.env)
  const envLoaded = env.loaded
  const userDefinedConnection = useSelector(state => state.connection.userDefined)
  const userStream = useSelector(state => state.user.stream)
  const isAdmin = useSelector(state => state.user.isAdmin)
  const dispatch = useDispatch()
  const visitedPages = React.useRef(['/'])
  const storageLoaded = useSelector(state => state.storage.loaded)
  const page401 = window.location.pathname.startsWith('/401')
  const isSnapshotPath = isSnapshotRoute(location.pathname)
  const isLoginPath = location.pathname === '/login' || location.pathname === '/login/email'
  const planType = useSelector(state => state.user.stream?.planType)
  const trialEndsAt = useSelector(state => state.workspace.subscription?.cancelAt)

  useEffect(() => {
    dispatch(loadLocalStorage())
    dispatch(loadSessionStorage())
    dispatch(setClaimEmailCookie())
    // A storage removal is shared by sign-out and switch-account in other tabs.
    const onStorage = handleLoginStorage.bind(null, dispatch)
    window.addEventListener('storage', onStorage)
    return () => window.removeEventListener('storage', onStorage)
  }, [dispatch])

  useEffect(() => {
    if (page401 || envLoaded) {
      return
    }
    dispatch(getEnv())
  }, [dispatch, page401, envLoaded])

  // do not call API until storage is loaded and environment is loaded and not 401
  const loadData = storageLoaded && env.loaded && status !== 401 && !isLoginPath

  useEffect(() => {
    if (!loadData || isSnapshotPath) {
      return
    }
    // prevent open stream twice on first render
    const t = setTimeout(() => {
      dispatch(subscribeUserStream())
      dispatch(getUsage())
    }
    , 0)
    return () => {
      clearTimeout(t)
      dispatch(unsubscribeUserStream())
    }
  }, [dispatch, loadData, isSnapshotPath])

  useEffect(() => {
    if (planType !== PlanType.TYPE_TRIAL || !trialEndsAt) return
    // cancelAt has second precision while the database deadline may include fractional seconds.
    const timeout = setTimeout(() => dispatch(getWorkspace()), Math.max(0, trialEndsAt * 1000 - Date.now() + 1000))
    return () => clearTimeout(timeout)
  }, [dispatch, planType, trialEndsAt])

  // do not render until storage is loaded and environment is loaded
  const startRender = (isLoginPath && storageLoaded && env.loaded) || isSnapshotPath || loadData || page401 || status === 401
  if (!startRender) {
    return <Loading />
  }
  return (
    <>
      <div className={styles.appWithBanner}>
        <PageHistory visitedPages={visitedPages} />
        <RedirectState />
        <div className={styles.main}>
          <Switch>
            <Route exact path='/login/email'><EmailLinkPage /></Route>
            <Route exact path='/login'><LoginPage /></Route>
            <Route exact path='/device/authorize'>
              <AppRedirect allowWorkspaceRedirect={false} />
              <DeviceAuthorizePage />
            </Route>
            <Route exact path='/playground'>
              <SwitchToPlayground />
            </Route>
            <Route exact path='/'>
              <AppRedirect /> {/* AppRedirect ensures users are redirected to the workspace if there are payment issues, preventing access to restricted features. */}
              <HomePage reportFilter='my' />
            </Route>
            <Route exact path='/grant-scopes'>
              <GrantScopesPage visitedPages={visitedPages} />
            </Route>
            <Route exact path='/shared'>
              <AppRedirect />
              <HomePage reportFilter='discoverable' />
            </Route>
            <Route exact path='/connections'>
              <AppRedirect />
              {/* Wait for the role so an admin's direct URL survives initial loading. */}
              {userStream && (
                userDefinedConnection && isAdmin
                  ? <HomePage reportFilter='connections' />
                  : <Redirect to='/' />
              )}
            </Route>
            <Route path='/reports/:id/edit'>
              <RedirectToSource />
            </Route>
            <Route path='/reports/:id/source'>
              <AppRedirect />
              <ReportPage edit />
            </Route>
            <Route path='/reports/:id/snapshot'>
              <SnapshotRouteState />
              <ReportPage snapshot />
            </Route>
            <Route path='/reports/:id'>
              <AppRedirect />
              <ReportPage />
            </Route>
            <Route path='/workspace/invite/:inviteId'>
              <AppRedirect />
              {/* Invitation links open the same acceptance screen as the Join page. */}
              <WorkspacePage step='workspace' onboarding='join' />
            </Route>
            <Route exact path='/workspace/plan'>
              <AppRedirect />
              <WorkspacePage step='plan' />
            </Route>
            <Route exact path='/workspace/trial'>
              <AppRedirect />
              <TrialPage />
            </Route>
            <Route exact path='/workspace/members'>
              <AppRedirect />
              <WorkspacePage step='members' />
            </Route>
            <Route exact path='/workspace/tokens'>
              <AppRedirect />
              <WorkspacePage step='tokens' />
            </Route>
            <Route exact path='/workspace/create'>
              <AppRedirect />
              <WorkspacePage step='workspace' onboarding='create' />
            </Route>
            <Route exact path='/workspace/join'>
              <AppRedirect />
              <WorkspacePage step='workspace' onboarding='join' />
            </Route>
            <Route path='/workspace'>
              <AppRedirect />
              <WorkspacePage step='workspace' />
            </Route>
            <Route path='/400'>
              <ErrorPage icon={<WarningOutlined />} title='400' subTitle='Bad Request' />
            </Route>
            <Route path='/403'>
              <ErrorPage icon={<WarningOutlined />} title='403' subTitle={errorMessage || 'Forbidden'} />
            </Route>
            <Route path='/401'>
              <ErrorPage icon={<WarningOutlined />} title='401' subTitle={errorMessage || 'Unauthorized'} />
            </Route>
            <Route path='*'>
              <NotFoundPage />
            </Route>
          </Switch>
        </div>
        <NewVersion />
        {/* Workspace pages control their banner so joining can hide it. */}
        <Switch>
          <Route path='/login' />
          <Route path='/workspace' />
          <Route><WorkspaceReadOnlyBanner /></Route>
        </Switch>
      </div>
    </>
  )
}

export default function App () {
  return <Router><AppContent /></Router>
}
