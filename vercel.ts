import type { VercelConfig } from "@vercel/config/v1";

export const config: VercelConfig = {
  functions: {
    "api/quote.ts": {
      includeFiles: "src/prompts/**",
    },
  },
  // Skip deployments for the daily quote commits, which only touch quote data.
  ignoreCommand:
    "git diff --quiet HEAD^ HEAD -- . ':(exclude)quotes' ':(exclude)quotes.json'",
};
