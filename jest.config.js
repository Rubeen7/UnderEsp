module.exports = {
  preset: 'jest-expo',
  setupFilesAfterEnv: ['<rootDir>/jest.setup.js'],
  clearMocks: true,
  testMatch: ['**/__tests__/**/*.test.[jt]s?(x)'],
};
