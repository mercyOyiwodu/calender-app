const { formatDate, formatTime } = require('../utils.js');

describe('Utility Functions', () => {
  test('formatDate formats correctly', () => {
    const date = new Date('2023-05-15');
    expect(formatDate(date)).toMatch(/May 15/);
  });

  test('formatTime formats correctly', () => {
    expect(formatTime('13:45')).toBe('1:45 PM');
    expect(formatTime('09:00')).toBe('9:00 AM');
  });
});
