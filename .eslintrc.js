module.exports = {
  root: true,
  env: {
    node: true,
    es2025: true,
  },
  extends: ["eslint:recommended"],
  rules: {
    eqeqeq: ["error", "always"],
    "no-unused-vars": ["warn"],
    semi: ["error", "always"],
    quotes: ["error", "single"],
    "no-console": ["warn"],
    curly: ["error", "all"],
    "no-var": "error",
    "prefer-const": "warn",
    indent: ["error", 2],
    "no-trailing-spaces": "error"
  }
};
