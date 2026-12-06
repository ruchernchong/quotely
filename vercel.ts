import type { VercelConfig } from "@vercel/config/v1";

export const config: VercelConfig = {
  framework: "h3",
  build: {
    env: {
      // Build the h3 app with the unified @vercel/backends builder.
      VERCEL_EXPERIMENTAL_BACKENDS: "1",
    },
  },
  // Skip deployments for the daily quote commits, which only touch quote data.
  ignoreCommand:
    "git diff --quiet HEAD^ HEAD -- . ':(exclude)quotes' ':(exclude)quotes.json'",
};
