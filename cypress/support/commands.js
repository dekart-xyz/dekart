// custom cypress commands
// see https://on.cypress.io/custom-commands
/* eslint-disable no-undef */

let googleOAuthInterceptInstalled = false
let googleOAuthRedirectState = ''
let googleOAuthReturnUrl = ''
const mcpDeviceTokens = new Map()

Cypress.on('test:before:run', () => {
  googleOAuthInterceptInstalled = false
  googleOAuthRedirectState = ''
  googleOAuthReturnUrl = ''
})

Cypress.Commands.add('setDevClaimsEmail', (email) => {
  cy.setCookie('dekart-dev-claim-email', email)
})

// mcpDeviceToken runs the browser authorization flow and reuses its bearer token within a spec.
Cypress.Commands.add('mcpDeviceToken', (email, { fresh = false, deviceName = 'cypress-mcp' } = {}) => {
  const key = `${Cypress.spec.relative}:${email || 'default'}`
  if (!fresh && mcpDeviceTokens.has(key)) return cy.wrap(mcpDeviceTokens.get(key), { log: false })

  const apiBase = `${Cypress.env('DEKART_E2E_API_URL')}/api/v1`
  return cy.request('POST', `${apiBase}/device`, { device_name: deviceName }).then(start => {
    expect(start.status, 'device start status').to.eq(200)
    expect(start.body.device_id, 'device_id').to.be.a('string')
    expect(start.body.device_id.length, 'device_id length').to.be.greaterThan(0)
    expect(start.body.auth_url, 'device authorization URL').to.include('/device/authorize')
    if (email) cy.setDevClaimsEmail(email)
    cy.visit(start.body.auth_url)
    cy.contains('button', 'Authorize', { timeout: 30000 }).click()
    cy.contains('Device authorized', { timeout: 30000 }).should('be.visible')
    return cy.request('POST', `${apiBase}/device/token`, { device_id: start.body.device_id })
      .then(response => {
        expect(response.body.status, 'device token status').to.eq('authorized')
        expect(response.body.token, 'device token').to.be.a('string')
        expect(response.body.token.length, 'device token length').to.be.greaterThan(0)
        mcpDeviceTokens.set(key, response.body.token)
        return response.body.token
      })
  })
})

// The left pane is shared between map settings and widgets and opens on widgets,
// so Kepler's side panel is hidden until the map tab is selected.
Cypress.Commands.add('openLayerPanel', () => {
  // selectPane only ever opens the pane, so clicking unconditionally is idempotent and
  // leaves the retry to the assertion below, which survives a remount back to the default.
  cy.get('[data-testid="map-settings-tab"]', { timeout: 120000 }).click()
  // Fail here rather than in the caller's selector if the panel never opened.
  cy.get('[data-testid="map-settings-tab"]', { timeout: 60000 }).should('have.attr', 'aria-expanded', 'true')
  cy.get('.side-panel--container', { timeout: 60000 }).should('be.visible')
})

// Clicks inside Kepler's panel are swallowed while queries run, so wait before clicking there.
Cypress.Commands.add('waitForMapSettingsEnabled', () => {
  cy.get('[class*="mapSettingsDisabled"]', { timeout: 120000 }).should('not.exist')
})

// enterQuery pastes SQL atomically so Ace auto-closing and indentation cannot alter it.
Cypress.Commands.add('enterQuery', (sql) => {
  cy.get('.ace_editor:not(.ace_autocomplete):visible textarea', { timeout: 30000 }).first()
    .focus()
    .type('{selectall}', { force: true })
    .then($textarea => {
      const view = $textarea[0].ownerDocument.defaultView
      const clipboardData = new view.DataTransfer()
      clipboardData.setData('text/plain', sql)
      $textarea[0].dispatchEvent(new view.ClipboardEvent('paste', {
        bubbles: true,
        cancelable: true,
        clipboardData
      }))
    })
})

Cypress.Commands.add('psql', (sql, options = {}) => {
  const escaped = sql
    .replace(/\\/g, '\\\\')
    .replace(/"/g, '\\"')
    .replace(/\$/g, '\\$')
    .replace(/`/g, '\\`')
  return cy.exec(
    'case "$DEKART_POSTGRES_HOST" in localhost|127.0.0.1|::1) ;; *) echo "Refusing to mutate non-local Postgres host: $DEKART_POSTGRES_HOST" >&2; exit 1;; esac; ' +
    'PGPASSWORD="$DEKART_POSTGRES_PASSWORD" psql ' +
      '-h "$DEKART_POSTGRES_HOST" ' +
      '-p "$DEKART_POSTGRES_PORT" ' +
      '-U "$DEKART_POSTGRES_USER" ' +
      '-d "$DEKART_POSTGRES_DB" ' +
      '-v ON_ERROR_STOP=1 ' +
      '-Atc "' + escaped + '"',
    options
  )
})

Cypress.Commands.add('resetCloudTestDatabase', () => {
  cy.psql(`
    DO $$
    DECLARE stmt text;
    BEGIN
      IF current_database() <> 'dekart' THEN
        RAISE EXCEPTION 'Refusing to reset unexpected database %', current_database();
      END IF;

      SELECT string_agg(format('TRUNCATE TABLE %I.%I CASCADE', schemaname, tablename), '; ')
      INTO stmt
      FROM pg_tables
      WHERE schemaname = 'public'
        AND tablename NOT IN ('schema_migrations', 'instance_keys');

      IF stmt IS NOT NULL THEN
        EXECUTE stmt;
      END IF;
    END $$;
  `)
})

Cypress.Commands.add('assertDatasetRows', (label, rows, timeout = 120000) => {
  const formattedRows = rows.toLocaleString('en-US')
  cy.openLayerPanel()
  cy.contains('.source-data-title .dataset-name', label, { timeout }).should($name => {
    const section = $name.closest('.source-data-title').parent().parent()
    expect(section.find('.source-data-rows').text()).to.contain(`${formattedRows} rows`)
  })
})

Cypress.Commands.add('assertDatasetTable', (label, fields, values = []) => {
  cy.get('body').then($body => {
    if ($body.find('button[title="Save this map"]').length) {
      cy.get('button[title="Save this map"]').should('not.be.disabled')
      cy.wait(2000)
    }
  })
  cy.openLayerPanel()
  cy.waitForMapSettingsEnabled()
  cy.contains('.source-data-title .dataset-name', label, { timeout: 120000 }).then($name => {
    const section = $name.closest('.source-data-title').parent().parent()
    const icon = section.find('.show-data-table svg')[0]
    expect(icon, `data table button for ${label}`).to.not.equal(undefined)
    icon.dispatchEvent(new icon.ownerDocument.defaultView.MouseEvent('click', { bubbles: true, cancelable: true }))
  })
  cy.get('#dataset-modal', { timeout: 30000 }).should('be.visible')
  fields.forEach(field => {
    cy.get(`#dataset-modal .header-cell[title="${field}"]`, { timeout: 120000 }).should('be.visible')
  })
  values.forEach(value => {
    cy.get(`#dataset-modal .cell[title="${value}"]`, { timeout: 120000 }).should('be.visible')
  })
  cy.get('.modal--close').click()
  cy.get('#dataset-modal').should('not.exist')
})

Cypress.Commands.add('ensureTestWorkspace', () => {
  cy.get('body', { timeout: 30000 }).should(($body) => {
    const workspaceReady = $body.find('button#dekart-create-report').length > 0 ||
      $body.find('button#dekart-start-trial').length > 0 ||
      $body.find('button#dekart-create-workspace').length > 0 ||
      $body.text().includes('Create Workspace')
    expect(workspaceReady).to.equal(true)
  }).then(($body) => {
    if ($body.find('button#dekart-create-report').length > 0) {
      return
    }
    if ($body.find('button#dekart-start-trial').length > 0) {
      cy.get('button#dekart-start-trial').click()
      cy.get('button#dekart-create-report', { timeout: 30000 }).should('be.visible')
      return
    }
    if ($body.find('button#dekart-create-workspace').length > 0) {
      cy.get('button#dekart-create-workspace').click()
    } else {
      cy.contains('button', 'Create Workspace').click()
    }
    cy.get('input#name').type('test')
    cy.get('body').then($workspace => {
      if ($workspace.find('#source').length) {
        cy.get('#source').click()
        cy.get('.ant-select-item-option').contains('Google Search').click()
      }
    })
    cy.get('button:contains("Create")').click()
    cy.get('button#dekart-start-trial', { timeout: 30000 }).click()
    // Wait for trial activation and workspace selection before the calling test navigates again.
    cy.get('button#dekart-create-report', { timeout: 30000 }).should('be.visible')
  })
})

Cypress.Commands.add('stubGoogleOAuthToken', (refreshTokenEnvName = 'DEV_REFRESH_TOKEN', returnPath = '/') => {
  cy.task('googleOAuthRedirectState', { refreshTokenEnvName }).then((redirectState) => {
    googleOAuthRedirectState = redirectState
    googleOAuthReturnUrl = new URL(returnPath, Cypress.config('baseUrl')).toString()
    if (googleOAuthInterceptInstalled) {
      return
    }
    googleOAuthInterceptInstalled = true
    // These specs exercise returning Google users; new visitors choose on /login.
    cy.on('window:before:load', win => {
      const key = 'dekart-local-storage-v1'
      const stored = JSON.parse(win.localStorage.getItem(key) || '{}')
      win.localStorage.setItem(key, JSON.stringify({ ...stored, lastLoginMethod: 'google' }))
    })
    cy.intercept('GET', '**/api/v1/authenticate*', (req) => {
      const url = new URL(googleOAuthReturnUrl)
      url.searchParams.set('redirect_state', googleOAuthRedirectState)
      req.redirect(url.toString())
    }).as('authenticate')
  })
})
