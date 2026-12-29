// The tests delete data, so they always use their own database.
process.env.DB_NAME = "catalog_test_db";
process.loadEnvFile(new URL(".env", import.meta.url)); // keeps values already set

export default {
  testEnvironment: "node",
  roots: ["<rootDir>/tests"],
  extensionsToTreatAsEsm: [".ts"],
  // Source files import each other as .js, but only the .ts files exist here.
  moduleNameMapper: { "^(\\.{1,2}/.*)\\.js$": "$1" },
  transform: {
    "^.+\\.ts$": ["ts-jest", { useESM: true, tsconfig: "tests/tsconfig.json" }],
  },
};
