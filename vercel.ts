import type { VercelConfig } from "@vercel/config/v1";

export const config: VercelConfig = {
  // Nitro builds the h3 app and compiles the "use workflow"/"use step" directives.
  framework: "nitro",
  buildCommand: "pnpm build",
  // Skip deployments for semantic-release commits and for the daily quote
  // commits, which only touch quote data.
  ignoreCommand:
    "git log -1 --format=%s | grep -q '^chore: release ' || git diff --quiet HEAD^ HEAD -- . ':(exclude)quotes' ':(exclude)quotes.json'",
};
