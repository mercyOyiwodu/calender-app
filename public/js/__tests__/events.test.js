const { saveEvent, deleteEvent } = require('../events.js');

describe('Event Management', () => {
  beforeEach(() => {
    localStorage.clear();
    global.alert = jest.fn(); // Mock alert to avoid errors in tests
  });

  test('saveEvent creates new event', () => {
    const result = saveEvent({
      title: 'Test Event',
      description: '',
      startDate: '2023-05-15',
      startTime: '10:00',
      endDate: '2023-05-15',
      endTime: '11:00',
      color: '#4e73df'
    });
    expect(result).toBe(true);
    expect(JSON.parse(localStorage.getItem('calendarEvents'))).toHaveLength(1);
  });

  test('deleteEvent removes event', () => {
    localStorage.clear();
    global.alert = jest.fn(); // Mock alert to avoid errors in tests
    const event = {
      title: 'Test Event',
      description: '',
      startDate: '2023-05-15',
      startTime: '10:00',
      endDate: '2023-05-15',
      endTime: '11:00',
      color: '#4e73df'
    };
    const resultSave = saveEvent(event);
    const events = JSON.parse(localStorage.getItem('calendarEvents')) || [];
    expect(resultSave).toBe(true);
    expect(events.length).toBeGreaterThan(0);
    const resultDelete = deleteEvent(events[0].id);
    expect(resultDelete).toBe(true);
    expect(JSON.parse(localStorage.getItem('calendarEvents'))).toHaveLength(0);
  });
});
