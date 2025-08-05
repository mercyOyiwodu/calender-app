const { renderCalendar } = require('../calendar.js');

describe('Calendar Rendering', () => {
  beforeAll(() => {
    document.body.innerHTML = `
      <div id="calendarBody"></div>
      <select id="viewType">
        <option value="week">Week</option>
      </select>
      <div id="currentWeek"></div>
    `;
  });

  test('renders week view', () => {
    renderCalendar();
    expect(document.getElementById('calendarBody').children.length).toBeGreaterThan(0);
  });
});
