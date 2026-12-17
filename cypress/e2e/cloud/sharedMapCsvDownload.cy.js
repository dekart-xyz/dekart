// Regression: dekart#353 CSV 404 on a shared map in a non-default workspace
/* eslint-disable no-undef */

const sharedWorkspaceId = '00000000-0000-0000-0000-000000000901'
const otherWorkspaceId = '00000000-0000-0000-0000-000000000902'
const memberInviteId = '00000000-0000-0000-0000-000000000903'
const authorEmail = 'csv-map-author@example.com'
const memberEmail = 'csv-map-member@example.com'
const outsiderEmail = 'csv-map-outsider@example.com'
const title = 'Shared CSV map'
const csvDownload = '**/api/v1/dataset-source/**/*.csv*'

describe('CSV downloads for a workspace-shared map', () => {
  beforeEach(() => {
    cy.resetCloudTestDatabase()
    // The later membership makes Other workspace the member's server default.
    cy.psql(`
      INSERT INTO workspaces (id, name)
      VALUES ('${sharedWorkspaceId}', 'CSV workspace'), ('${otherWorkspaceId}', 'Other workspace');
      INSERT INTO workspace_log (id, workspace_id, email, status, authored_by, role, created_at)
      VALUES (gen_random_uuid(), '${sharedWorkspaceId}', '${authorEmail}', 1, '${authorEmail}', 1, NOW()),
             ('${memberInviteId}', '${sharedWorkspaceId}', '${memberEmail}', 1, '${authorEmail}', 2, NOW() - INTERVAL '2 days'),
             (gen_random_uuid(), '${otherWorkspaceId}', '${memberEmail}', 1, '${memberEmail}', 1, NOW()),
             (gen_random_uuid(), '${otherWorkspaceId}', '${outsiderEmail}', 1, '${outsiderEmail}', 2, NOW());
      INSERT INTO confirmation_log (workspace_log_id, accepted, authored_by, created_at)
      VALUES ('${memberInviteId}', TRUE, '${memberEmail}', NOW() - INTERVAL '1 day');
      INSERT INTO subscription_log (workspace_id, authored_by, plan_type, trial_ends_at)
      VALUES ('${sharedWorkspaceId}', '${authorEmail}', 6, NOW() + INTERVAL '14 days'),
             ('${otherWorkspaceId}', '${memberEmail}', 6, NOW() + INTERVAL '14 days');
    `)

    cy.setDevClaimsEmail(authorEmail)
    // The upload helpers lack dev claims. Rewrite only the author's upload requests.
    cy.intercept(/\/api\/v1\/file\/[^/]+\/upload-sessions(?:\/|$)/, request => {
      request.headers['x-dekart-claim-email'] = authorEmail
    })
    cy.visit('/')
    cy.get('#dekart-create-report', { timeout: 30000 }).click()
    cy.contains('button', 'Upload File').click()
    cy.get('input[type="file"]').selectFile('cypress/fixtures/sample.csv', { force: true })
    cy.contains('button', /^Upload$/).click()
    cy.contains('Ready', { timeout: 60000 }).should('be.visible')
    cy.get('[data-testid="number-value"]', { timeout: 120000 }).should('have.text', '8,276')
    cy.get('[title="Click to edit map title"]').click()
    cy.get('#dekart-report-title-input').clear().type(`${title}{enter}`)
    cy.get('#dekart-save-button .anticon-cloud', { timeout: 60000 }).should('exist')
    cy.get('#dekart-share-report').click()
    cy.contains('span', 'No Access').click()
    cy.get('.dekart-share-view').click({ force: true })
    // Sharing updates the displayed value before the server confirms the change.
    cy.get('.ant-modal [class*="workspaceStatusSelect"]').should($select => {
      expect($select).not.to.have.class('ant-select-loading')
      expect($select.find('.ant-select-selection-item')).to.have.text('View')
    })
    cy.contains('button', 'Done').click()

    // Reopen the saved map to get the real CSV URL for both access checks.
    cy.intercept('GET', csvDownload).as('authorCsv')
    cy.location('pathname').should('match', /^\/reports\/[a-f0-9-]+\/source$/).then(path => {
      cy.visit(path.replace(/\/source$/, ''))
    })
    cy.wait('@authorCsv', { requestTimeout: 60000 }).then(({ request, response }) => {
      expect(response.statusCode).to.eq(200)
      cy.wrap(request.url).as('csvUrl')
      cy.wrap(request.headers['x-dekart-report-id']).as('reportId')
    })
  })

  it('loads the saved CSV for a member who selects the shared workspace', () => {
    cy.clearLocalStorage()
    cy.clearAllSessionStorage()
    cy.setDevClaimsEmail(memberEmail)
    cy.visit('/')
    const workspacePicker = '[class*="workspaceSelector"] .ant-select-selection-item'
    cy.contains(workspacePicker, 'Other workspace', { timeout: 30000 }).click()
    cy.contains('.ant-select-item-option', 'CSV workspace').click()
    cy.contains(workspacePicker, 'CSV workspace', { timeout: 30000 }).should('be.visible')
    cy.contains('.ant-radio-button-wrapper', 'Shared Maps').click()
    cy.intercept('GET', csvDownload).as('memberCsv')
    cy.contains('.dekart-map-card', title, { timeout: 30000 }).click()
    cy.wait('@memberCsv', { requestTimeout: 60000 }).then(({ request, response }) => {
      expect(request.headers['x-dekart-claim-email']).to.eq(memberEmail)
      expect(response.statusCode, 'member CSV download').to.eq(200)
      expect(request.headers['x-dekart-workspace-id']).to.eq(sharedWorkspaceId)
    })
    cy.get('[data-testid="number-value"]', { timeout: 120000 }).should('have.text', '8,276')
    cy.assertDatasetRows('sample.csv', 8276)
  })

  it('refuses the same CSV to a non-member who sends the shared workspace ID', () => {
    cy.get('@reportId').then(reportId => {
      cy.get('@csvUrl').then(url => {
        cy.request({
          url,
          headers: {
            'X-Dekart-Claim-Email': outsiderEmail,
            'X-Dekart-Logged-In': 'true',
            'X-Dekart-Report-Id': reportId,
            'X-Dekart-Workspace-Id': sharedWorkspaceId
          },
          failOnStatusCode: false
        }).its('status').should('eq', 404)
      })
    })
  })
})
