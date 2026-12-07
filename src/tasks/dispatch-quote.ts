import { getToken } from "@vercel/connect";
import { defineTask } from "nitro/task";
import {
  GITHUB_CONNECTOR,
  GITHUB_REPO,
  GITHUB_WORKFLOW,
  GITHUB_WORKFLOW_REF,
} from "../config";

/**
 * Dispatches the Generate Quote GitHub workflow. Vercel Schedules runs this task in a
 * private function (`vercel.schedules: "private"` in nitro.config.ts), and Vercel Connect
 * returns a short-lived GitHub App installation token, so no GitHub token is stored.
 */
export async function dispatchQuoteWorkflow(): Promise<void> {
  const token = await getToken(GITHUB_CONNECTOR, { subject: { type: "app" } });

  const response = await fetch(
    `https://api.github.com/repos/${GITHUB_REPO}/actions/workflows/${GITHUB_WORKFLOW}/dispatches`,
    {
      method: "POST",
      headers: {
        Accept: "application/vnd.github+json",
        Authorization: `Bearer ${token}`,
        "X-GitHub-Api-Version": "2022-11-28",
      },
      body: JSON.stringify({ ref: GITHUB_WORKFLOW_REF }),
    },
  );

  if (!response.ok) {
    throw new Error(
      `GitHub workflow dispatch failed: ${response.status} ${await response.text()}`,
    );
  }
}

export default defineTask({
  meta: {
    name: "quote:dispatch",
    description: "Dispatch the Generate Quote GitHub workflow",
  },
  async run() {
    await dispatchQuoteWorkflow();
    return { result: "dispatched" };
  },
});
