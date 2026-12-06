import { setTimeout as sleep } from "node:timers/promises";
import type { GeneratedQuote } from "@/types/quote";

const POLL_INTERVAL_MS = 2_000;
const POLL_TIMEOUT_MS = 5 * 60_000;

type RunStatus = {
  status: "pending" | "running" | "completed" | "failed" | "cancelled";
  quote?: GeneratedQuote;
};

// Starts the quote workflow on the protected Vercel deployment and polls until it finishes,
// authenticating with this GitHub Actions job's OIDC token (Trusted Sources).
export const fetchQuote = async (
  endpoint: string,
  pollIntervalMs = POLL_INTERVAL_MS,
): Promise<GeneratedQuote> => {
  const { ACTIONS_ID_TOKEN_REQUEST_URL, ACTIONS_ID_TOKEN_REQUEST_TOKEN } =
    process.env;
  if (!ACTIONS_ID_TOKEN_REQUEST_URL || !ACTIONS_ID_TOKEN_REQUEST_TOKEN) {
    throw new Error(
      "QUOTE_ENDPOINT requires a GitHub Actions job with `id-token: write` permission",
    );
  }

  const tokenResponse = await fetch(ACTIONS_ID_TOKEN_REQUEST_URL, {
    headers: { Authorization: `Bearer ${ACTIONS_ID_TOKEN_REQUEST_TOKEN}` },
  });
  if (!tokenResponse.ok) {
    throw new Error(
      `GitHub OIDC token request failed: ${tokenResponse.status}`,
    );
  }
  const { value } = (await tokenResponse.json()) as { value: string };
  const headers = { "x-vercel-trusted-oidc-idp-token": value };

  const startResponse = await fetch(endpoint, { method: "POST", headers });
  if (!startResponse.ok) {
    throw new Error(`Quote endpoint returned ${startResponse.status}`);
  }
  const { runId } = (await startResponse.json()) as { runId: string };

  const deadline = Date.now() + POLL_TIMEOUT_MS;
  while (Date.now() < deadline) {
    await sleep(pollIntervalMs);

    const statusResponse = await fetch(`${endpoint}/${runId}`, { headers });
    if (!statusResponse.ok) {
      throw new Error(`Quote status returned ${statusResponse.status}`);
    }
    const { status, quote } = (await statusResponse.json()) as RunStatus;

    if (status === "completed" && quote) {
      return quote;
    }
    if (status === "failed" || status === "cancelled") {
      throw new Error(`Quote workflow run ${runId} ${status}`);
    }
  }
  throw new Error(`Quote workflow run ${runId} timed out`);
};
