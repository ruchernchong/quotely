import { resolve } from "node:path";
import { workflow } from "@workflow/vitest";
import { defineConfig } from "vitest/config";

// Runs workflows in-process on a fresh Local World (no server, no AI Gateway).
export default defineConfig({
  plugins: [workflow()],
  resolve: {
    alias: {
      "@": resolve(import.meta.dirname, "src"),
    },
  },
  test: {
    include: ["tests/**/*.integration.test.ts"],
    testTimeout: 60_000,
    // Load the generated step bundles through Vitest so vi.mock("ai") reaches step code.
    server: { deps: { inline: [/@workflow\/vitest/] } },
  },
});
