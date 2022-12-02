/// <reference types="cypress" />


describe('adminTest', () => {


  it('login & logout', () => {
    cy.visit('https://localhost:8444/admin/login')
    cy.get('[id="username"]').type("admin")
    cy.get('#password').type("admin")
    cy.contains("Sign In").click()
    cy.get('#accountdrop').click()
    cy.contains("Logout").click()
  })
})
