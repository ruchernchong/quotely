import { resolve } from "node:path";
import { configDefaults, defineConfig } from "vitest/config";

export default defineConfig({
  resolve: {
    alias: {
      "@": resolve(import.meta.dirname, "src"),
    },
  },
  test: {
    exclude: [
      ...configDefaults.exclude,
      ".claude/**",
      "**/*.integration.test.ts",
    ],
    coverage: {
      reporter: ["text", "lcov", "json-summary"],
    },
  },
});
