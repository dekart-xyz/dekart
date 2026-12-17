// Critical path: Trial acknowledgement and paid flow
/* eslint-disable no-undef */
import copy from '../../fixtures/copy.json'

describe('cloud basic flow', () => {
  before(() => {
    cy.resetCloudTestDatabase()
  })

  it('with private token', () => {
    cy.stubGoogleOAuthToken('DEV_REFRESH_TOKEN')
    cy.visit('/')
    cy.ensureTestWorkspace()

    // create new report
    cy.get('button#dekart-create-report').click()
    cy.location('pathname').should('match', /\/reports\/.*\/source/).as('reportPath', { type: 'static' })

    // click #dekart-add-connection
    cy.get('#dekart-add-connection', { timeout: 30000 }).should('be.visible').click()

    // create connection
    cy.get('button:contains("BigQuery")').click()
    cy.location('pathname').then((pathname) => {
      cy.stubGoogleOAuthToken('DEV_REFRESH_TOKEN', pathname)
    })
    cy.get('button:contains("Connect with Google")').click()
    const randomConnectionName = `test-${Math.floor(Math.random() * 1000000)}`
    cy.get('div.ant-modal-title').should('contain', 'BigQuery')
    cy.get('input#connectionName').click()
    cy.get('input#connectionName').should('be.focused').then(([input]) => {
      expect(input.readOnly).to.equal(false)
      // Enter the fixture name in one event so browser load cannot interrupt keystrokes.
      const { Event, HTMLInputElement } = input.ownerDocument.defaultView
      const { set } = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')
      set.call(input, randomConnectionName)
      input.dispatchEvent(new Event('input', { bubbles: true }))
    })
    cy.get('input#connectionName').should('have.value', randomConnectionName)
    cy.get('input#bigqueryProjectId').clear() // prevent autofill
    cy.get('input#bigqueryProjectId').type('dekart-dev')
    cy.get('input#cloudStorageBucket').type('dekart-dev')
    cy.get('button:contains("Test Connection")').click()
    cy.get('button#saveConnection').should('be.enabled')
    // Keep authentication on the report when saving returns from connection management.
    cy.get('@reportPath').then(path => {
      cy.stubGoogleOAuthToken('DEV_REFRESH_TOKEN', path)
    })
    cy.get('button#saveConnection').click()
    cy.get('@reportPath').then(path => {
      cy.location('pathname', { timeout: 30000 }).should('eq', path)
    })
    cy.contains('button', randomConnectionName, { timeout: 30000 }).scrollIntoView().click()
    cy.get('textarea').type(copy.simple_sql_query, { force: true })
    cy.get(`button:contains("${copy.execute}")`).click()
    cy.get(`span:contains("${copy.ready}")`, { timeout: 20000 }).should('be.visible')
    cy.get(`span:contains("${copy.downloading}")`).should('contain', 'kB') // size of result shown

    // share report
    cy.get('button#dekart-share-report').click()
    cy.get('span:contains("No Access")').click()
    cy.get('div.dekart-share-view').click({ force: true })
    cy.get('button').contains('Done').click()
    cy.stubGoogleOAuthToken('DEV_REFRESH_TOKEN', '/')
    cy.visit('/')
    cy.contains('.ant-radio-button-wrapper', 'Shared Maps', { timeout: 30000 }).click()
    cy.get('span.anticon-team').should('be.visible')
  })
})
