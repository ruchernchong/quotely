import { gateway, generateObject } from "ai";
import { z } from "zod";
import type { GeneratedQuote } from "@/types/quote";
import { generateVariety } from "../config/quote-variety";
import { GENERATE_QUOTE_PROMPT } from "../prompts/generate-quote";

export const generateQuote = async (): Promise<GeneratedQuote> => {
  const variety = generateVariety();

  const prompt = GENERATE_QUOTE_PROMPT.replace("{{theme}}", variety.theme)
    .replace("{{tone}}", variety.tone)
    .replace("{{style}}", variety.style)
    .replace("{{length}}", variety.length.range);

  const { object } = await generateObject({
    model: gateway("anthropic/claude-haiku-5.5"),
    // The workflow step retries durably; in-process retries would hold the function during backoff.
    maxRetries: 0,
    // The step's function has maxDuration "max"; bound a hung call instead of paying for it.
    abortSignal: AbortSignal.timeout(120_000),
    // AI Gateway falls back to this free-tier model if Haiku fails.
    providerOptions: {
      gateway: { models: ["nvidia/nemotron-3.5-lightning-free"] },
    },
    schema: z.object({
      title: z
        .string()
        .describe(
          "A unique, creative title for the quote (3-6 words, avoid generic phrases)",
        ),
      text: z
        .string()
        .describe(
          "An inspiring quote matching the specified style, tone, and length",
        ),
    }),
    prompt,
  });

  return object;
};
