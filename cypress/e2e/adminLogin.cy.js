describe("Login admin page", () => {

  beforeEach(() => {
    cy.visit("http://qamid.tmweb.ru/admin");
  });

  it("Should input fields visible", () => {
    cy
      .getElement("adminPage loginField")
      .should("exist")
      .and("be.visible");

    cy
      .getElement("adminPage passField")
      .should("exist")
      .and("be.visible");

    cy
      .getElement("adminPage button")
      .should("exist")
      .and("be.visible");
  })

  it("Should correct main page title", () => {
    cy.
      getData("adminAcc valid").then((admin) => {
        cy  
          .login(admin.email, admin.pass);
      });
    cy
      .getElement("adminPage sucessfulLogin")
      .should("be.visible");
  });

  it("Should not login admin page invalid email", () => {
    cy
      .getData("adminAcc invalidEmail").then((admin) => {
        cy
          .login(admin.email, admin.pass);
      });

    cy
      .checkError();
  })

  it("Should not login admin page invalid password", () => {
    cy
      .getData("adminAcc invalidPass").then((admin) => {
        cy
          .login(admin.email, admin.pass);
      });
    
    cy
      .checkError();
  })

  it("Should not login admin page empty fields", () => {
    cy
      .getElement("adminPage button")
      .click();
    
    cy
      .getElement("adminPage loginField")
      .then(($input) => {
        expect($input[0].checkValidity()).to.be.false;
      });

    cy
      .getElement("adminPage passField")
      .then(($input) => {
        expect($input[0].checkValidity()).to.be.false;
      });

    cy
      .getElement("adminPage button")
      .should("exist");
  })
})
