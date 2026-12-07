import { resolve } from "node:path";
import { defineConfig } from "nitro";

export default defineConfig({
  modules: ["workflow/nitro"],
  routes: { "/**": "./src/server.ts" },
  experimental: { tasks: true },
  // Nitro does not resolve config task handlers, so pass an absolute path.
  tasks: {
    "quote:dispatch": {
      handler: resolve(import.meta.dirname, "src/tasks/dispatch-quote.ts"),
    },
  },
  // Daily at 00:00 UTC. With `vercel.schedules: "private"`, Nitro emits a Vercel Schedule
  // that targets a private `_vercel/tasks` function (schedule/v1beta trigger), which only
  // Vercel Schedules can invoke; the public catch-all answers 404 on that route.
  scheduledTasks: { "0 0 * * *": "quote:dispatch" },
  scheduler: { runner: false },
  vercel: { schedules: "private" },
});
