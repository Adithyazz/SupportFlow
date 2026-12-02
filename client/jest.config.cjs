module.exports = {
  testEnvironment: 'jsdom',
  transform: { '^.+\\.(ts|tsx|js|jsx)$': 'babel-jest' },
  moduleFileExtensions: ['ts','tsx','js','jsx'],
  setupFilesAfterEnv: ['<rootDir>/src/setupTests.ts'],
  testPathIgnorePatterns: ['/node_modules/','/e2e/']
};
