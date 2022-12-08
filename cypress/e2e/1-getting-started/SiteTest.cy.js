/// <reference types="cypress" />


describe('Site Test', () => {

  let email="bob8@email.com"
  it('Register & logout', () => {
    cy.visit('https://localhost:8443/')
    cy.contains("Login").click()
    cy.get('[id="customer.emailAddress"]').type(email)
    cy.get('[id="customer.firstName"]').type("Bob")
    cy.get('[id="customer.lastName"]').type("Smith")
    // cy.get('#password').type("password")
    cy.get(':nth-child(5) > .label-floating > #password').type("password")
    cy.get('#passwordConfirm').type("password")
    cy.get('#registrationForm > .btn').click()
    // This is trying to click Customer Logo.
    cy.get('.navbar-right > :nth-child(1) > .dropdown-toggle').click()
    cy.contains("Logout").click()
  })

  it('Login & Buy', () => {
    cy.visit('https://localhost:8443/')
    cy.contains("Login").click()
    cy.get('[id="username"]').type(email)
    cy.get('#password').type("password")
    cy.contains('button','Login').click()
    cy.get('.navbar-right > :nth-child(1) > .dropdown-toggle').click()
    cy.contains("My Profile").click()
    //This is for adding address in customer profile.
    cy.contains("Manage Addresses").click()
    cy.get('#addressName').type("home")
    cy.get('#fullName').type("Bob Smith")
    cy.get('#addressLine1').type("11 Home Rd")
    cy.get('#city').type("Plano")
    cy.get('#state').select("TX")
    cy.get('#postalCode').type("75012")
    cy.get('#phone').type("9810567890")
    cy.get('.checkbox-material').click()
    cy.contains('Save').click()
    //This is for adding payment in customer profile.
   cy.contains("Manage Payments").click()
   cy.get('.js-chooseAddress > .billing-address-btn').click()
   cy.get('#paymentName').type("Red")
   cy.get('.js-creditCardData > .row > .col-sm-6')
   cy.contains('Save').click()
   cy.wait(2000)
   //This is to logout.
   cy.get('.navbar-right > :nth-child(1) > .dropdown-toggle').click()
   cy.contains("Logout").click()
  })

  it('Guest Buys Hotsauce', () => {

  })

})
