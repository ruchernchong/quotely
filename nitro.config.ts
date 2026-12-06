import { defineConfig } from "nitro";

export default defineConfig({
  modules: ["workflow/nitro"],
  routes: { "/**": "./src/server.ts" },
  workflow: { dirs: ["src/workflows"], runtime: "nodejs26.x" },
});
