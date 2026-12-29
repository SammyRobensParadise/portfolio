const nextJest = require('next/jest')

const createJestConfig = nextJest({ dir: './' })

/** @type {import('jest').Config} */
const config = {
  clearMocks: true,
  setupFilesAfterEnv: ['<rootDir>/jest.setup.ts'],
  /* Default to jsdom for component tests. API-route and pure-helper suites
     opt into the node environment with a `@jest-environment node` docblock. */
  testEnvironment: 'jest-environment-jsdom',
  testPathIgnorePatterns: ['<rootDir>/.next/', '<rootDir>/node_modules/', '<rootDir>/e2e/'],
  collectCoverageFrom: [
    'global/helpers/**/*.ts',
    'pages/api/**/*.ts',
    'components/**/*.tsx',
    '!**/*.d.ts'
  ],
  moduleNameMapper: {
    '\\.(css|less|scss|sass)$': '<rootDir>/__mocks__/styleMock.js',
    '\\.svg$': '<rootDir>/__mocks__/svgMock.js'
  }
}

module.exports = createJestConfig(config)
