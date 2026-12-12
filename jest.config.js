const nextJest = require("next/jest");

const createJestConfig = nextJest({ dir: "./" });

module.exports = createJestConfig({
  testEnvironment: "jsdom",
  setupFilesAfterEnv: ["<rootDir>/jest.setup.ts"],
  testMatch: ["**/__tests__/**/*.test.ts?(x)"],
  collectCoverageFrom: ["components/**/*.tsx", "pages/**/*.tsx", "utils/**/*.ts", "!pages/_app.tsx"],
});
