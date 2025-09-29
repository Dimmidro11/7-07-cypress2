describe("Correctness main page", () => {

  beforeEach(() => {
    cy.visit("/");
  });

  it("Should correct main page title", () => {
    cy
      .getData("websiteData title").then((title) => {
        cy
          .getElement("mainPage title")
          .should("contain", title)
          .and("be.visible");
      });
  });

  it("Should chose current day", () => {
    let date = new Date();
    cy
      .getElement("mainPage chosenDay")
      .should("contain", date.getDate())
      .and("be.visible");
  });

  it("Should week contian 7 days", () => {
    cy
      .getData("websiteData weekLength").then((weekLength) => {
        cy
          .getElement("mainPage week")
          .should("have.length", weekLength)
          .and("be.visible");
      });
  });

  it("Should correct movies count", () => {
    cy
      .getData("websiteData moviesCount").then((moviesCount) => {
        cy
          .getElement("mainPage movies")
          .should("have.length", moviesCount)
          .and("be.visible");
      });
  });

  it("Should movies title exist", () => {
    cy
      .getSelector("mainPage moviesTitle")
      .then((title) => {
        cy
          .getElement("mainPage movies")
          .each(($el) => {
            cy
              .wrap($el)
              .find(title)
              .should("exist")
              .and("be.visible");
          })
      });
  });

  it("Should movies description exist", () => {
    cy
      .getSelector("mainPage moviesDescription")
      .then((description) => {
        cy
          .getElement("mainPage movies")
          .each(($el) => {
            cy
              .wrap($el)
              .find(description)
              .should("exist")
              .and("be.visible");
          })
      });
  });

  it("Should movies duration exist", () => {
    cy
      .getSelector("mainPage moviesDuration")
      .then((duration) => {
        cy
          .getElement("mainPage movies")
          .each(($el) => {
            cy
              .wrap($el)
              .find(duration)
              .should("exist")
              .and("be.visible");
          })
      });
  });

  it("Should movie origin exist", () => {
    cy
      .getSelector("mainPage moviesOrigin")
      .then((origin) => {
        cy
          .getElement("mainPage movies")
          .each(($el) => {
            cy
              .wrap($el)
              .find(origin)
              .should("exist")
              .and("be.visible");
          })
      });
  });

  it("Should movie time exist for available movie", () => {
    cy
      .getSelector("mainPage moviesTime")
      .then((time) => {
        cy
          .getElement("mainPage moviesSeance")
          .each(($el) => {
            cy
              .wrap($el)
              .find(time)
              .should("exist")
              .and("be.visible");
          });
      });
  });

  it("Should movie poster exist", () => {
    cy
      .getSelector("mainPage moviesPosterImage")
      .then((image) => {
        cy
          .getElement("mainPage movies")
          .each(($el) => {
            cy
              .wrap($el)
              .find(image)
              .should("exist")
              .and("be.visible");
          });
      });
  });

  it("Should movie sessions be unclickable if time more then session", () => {
    cy
      .getSelector("mainPage buttonTime").then((selector) => {
            cy
              .getElement("mainPage moviesTime")
              .each(($el) => {
                cy
                  .wrap($el)
                  .invoke("text")
                  .then((text) => {
                    const date = new Date();
                    let realTime = `${date.getHours()}:${date.getMinutes()}`;
                    if (text < realTime) {
                      cy
                        .wrap($el)
                        .should("have.class", selector);
                    } else {
                      cy
                        .wrap($el)
                        .should("not.have.class", selector);
                    }
                  });
              });
      });

  });
});