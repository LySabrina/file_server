module.exports = {
  preset: "ts-jest",
  testMatch: ["**/*/*.test.ts"],
  moduleDirectories: ["node_modules", "src"],
  moduleNameMapper: {
    "^src/(.*)$": "<rootDir>/src/$1",
  },
};
