describe("Moovie booking tests", () => {

  beforeEach(() => {
    cy
      .visit("/");
  });

  it("Should book movie seance", () => {
    cy
      .clickTommorow();
    // Также есть команда для клика по дню недели, записанному в фикстуре, например, Пн
    
    cy
      .selectMovieSession();

    cy
      .selectSeat();

    cy 
      .confirmSeat();

    cy
      .checkBooking();
  });
});