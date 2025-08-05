module.exports = {
  testEnvironment: 'jsdom',
  testPathIgnorePatterns: ['/node_modules/', '/public/js/__tests__/cypress/'],
  transform: {
    '^.+\\.js$': 'babel-jest',
  },
};
