Cypress.Commands.add("getSelector", (selector) => {
    cy
        .fixture("selectors.json")
        .then((selectors) => {
            const selectorsNav = selector.split(" ")
            const value = selectors[selectorsNav[0]][selectorsNav[1]];
            if (!value) throw new Error(`Селектор ${selectorsNav[0]}.${selectorsNav[1]} не найден`);
            return value;
        });
});

Cypress.Commands.add("getElement", (selector) => {
    cy
        .getSelector(selector)
        .then((target) => {
            return cy.get(target);
        })
})

Cypress.Commands.add("getData", (data) => {
    cy
        .fixture("data.json")
        .then((testData) => {
            const datas = data.split(" ")
            const value = testData[datas[0]][datas[1]];
            if (!value) throw new Error(`Данные ${datas[0]}.${datas[1]} не найденs`);
            return value;
        })
})

Cypress.Commands.add("login", (login, pass) => {
    cy
        .getSelector("adminPage loginField")
        .then((target) => {
            cy
                .get(target)
                .type(login);
        })
    
    cy
        .getSelector("adminPage passField")
        .then((target) => {
            cy
                .get(target)
                .type(pass);
        })

    cy
        .getSelector("adminPage button")
        .then((target) => {
            cy
                .get(target)
                .click();
        });
});

Cypress.Commands.add("checkError", () => {
    cy
        .getData("websiteData error").then((error) => {
            cy
            .getElement("invalidPage body")
            .should("contain", error)
            .and("be.visible");
        });
});

Cypress.Commands.add("clickDay", () => {
    cy
        .getData("testData day").then((day) => {
            cy
                .getElement("mainPage week")
                .each(($el) => {
                    cy
                        .wrap($el)
                        .invoke("text")
                        .then((text) => {
                            if (text.includes(day)) {
                                cy
                                    .wrap($el)
                                    .click();
                            };
                        });
                }); 
        });
});

Cypress.Commands.add("clickTommorow", () => {
    cy
        .getElement("mainPage week")
        .eq(1)
        .click();
});

Cypress.Commands.add("selectMovieSession", () => {
    cy
        .getData("testData movieTitle").then((name) => {
          cy
            .getData("testData hallName").then((hallName) => {
              cy
                .getData("testData movieSession").then((time) => {
                    cy
                        .contains(name)
                        .closest(".movie")
                        .contains(hallName)
                        .parent()
                        .contains(time)
                        .click();
                });
            });
        });
});

// Попробовать загать сюда переменные, чтобы не использовать then()

Cypress.Commands.add("selectSeat", () => {
    cy
        .getSelector("seatPage tableSeats")
        .then((table) => {
            cy
                .getData("testData seat")
                .then((seats) => {
                    seats.forEach(({row, seat}) => {
                        cy
                            .get(table)
                            .find(`:nth-child(${row}) > :nth-child(${seat})`)
                            .click();  
                    });
                });
        });

});

Cypress.Commands.add("confirmSeat", () => {
    cy.getElement("seatPage button").click();
});

Cypress.Commands.add("checkBooking", () => {
    cy
        .getData("testData movieTitle").then((name) => {
          cy
            .getData("testData hallName").then((hallName) => {
              cy
                .getData("testData movieSession").then((time) => {
                    cy
                        .getElement("confirmationPage title")
                        .should("contain", name)
                        .and("be.visible");

                    cy
                        .getElement("confirmationPage hall")
                        .should("contain", hallName)
                        .and("be.visible");

                    cy
                        .getElement("confirmationPage seance")
                        .should("contain", time)
                        .and("be.visible");

                    cy.getElement("confirmationPage button")
                    .should("exist")
                    .and("be.visible");
                });
            });
        });
});