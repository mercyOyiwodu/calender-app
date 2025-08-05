describe('Calendar App', () => {
    beforeEach(() => {
      cy.visit('http://localhost:3000/public/index.html');
    });
  
    it('loads the calendar', () => {
      cy.contains('Calendar Scheduler');
      cy.get('#calendarBody').should('exist');
    });
  
    it('creates a new event', () => {
      cy.get('#newEvent').click();
      cy.get('#eventTitle').type('Team Meeting');
      cy.get('#startDate').type('2023-05-15');
      cy.get('#startTime').type('10:00');
      cy.get('#endDate').type('2023-05-15');
      cy.get('#endTime').type('11:00');
      cy.get('#eventForm').submit();
      cy.contains('Team Meeting');
    });
  });