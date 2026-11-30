const { defineConfig } = require("eslint/config");
const expoConfig = require("eslint-config-expo/flat");

module.exports = defineConfig([
  expoConfig,
  { ignores: ["dist/*", ".expo/*"] },
  { rules: { "react/no-multi-comp": ["error", { ignoreStateless: false }] } },
]);
