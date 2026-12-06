import { getRouterParam, H3, HTTPError } from "h3";
import { getRun, start } from "workflow/api";
import { generateQuoteWorkflow } from "./workflows/generate-quote";

// Reachable only through Deployment Protection + Trusted Sources (GitHub Actions OIDC).
// AI Gateway authenticates with the deployment's Vercel OIDC token, so no API key is needed.
const app = new H3();

app.get("/", () => ({
  name: "quotely",
  endpoints: {
    start: "POST /api/quote",
    status: "GET /api/quote/:runId",
  },
}));

// Starts the durable quote workflow and returns at once with its run ID.
app.post("/api/quote", async () => {
  // Pin the run's storage and queue to Singapore, where the project's functions run.
  const run = await start(generateQuoteWorkflow, [], { region: "sin1" });
  return { runId: run.runId };
});

app.get("/api/quote/:runId", async (event) => {
  const run = getRun(getRouterParam(event, "runId") ?? "");
  if (!(await run.exists)) {
    throw new HTTPError({ status: 404, message: "Workflow run not found" });
  }

  const status = await run.status;
  if (status !== "completed") {
    return { status };
  }
  return { status, quote: await run.returnValue };
});

export default app;
