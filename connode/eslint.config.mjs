import js from "@eslint/js";
import globals from "globals";
import { defineConfig } from "eslint/config";

export default defineConfig([
    {
    ignores: [
      "eslint.config.mjs",
      'node_modules/', // Ignora todo el directorio node_modules
      'dist/'          // Ignora todo el directorio dist
    ]
  },
  {
    files: ["**/*.{js,mjs,cjs}"],
    plugins: { js },
    extends: ["js/recommended"],
    languageOptions: { globals: globals.node },
    rules: {
      eqeqeq: ["error", "always"], // exige === y !==
      semi: ["error", "always"],
      quotes: ["error", "single"],
    },
  },
  { files: ["**/*.js"], languageOptions: { sourceType: "commonjs" } },
  
]);
