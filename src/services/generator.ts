import { readFileSync } from "node:fs";
import { generateObject } from "ai";
import { z } from "zod";
import type { GeneratedQuote } from "@/types/quote";
import { generateVariety } from "../config/quote-variety.js";

// A static path, so Vercel's file tracing ships the prompt with the function.
const promptTemplate = readFileSync(
  new URL("../prompts/generate-quote.md", import.meta.url),
  "utf-8",
);

export const generateQuote = async (): Promise<GeneratedQuote> => {
  const variety = generateVariety();

  const prompt = promptTemplate
    .replace("{{theme}}", variety.theme)
    .replace("{{tone}}", variety.tone)
    .replace("{{style}}", variety.style)
    .replace("{{length}}", variety.length.range);

  const { object } = await generateObject({
    // Free-tier models; AI Gateway tries the fallbacks in order if the primary fails.
    model: "nvidia/nemotron-3.5-lightning-free",
    providerOptions: {
      gateway: {
        models: ["recursive/flint-v1.1", "alibaba/qwen4-35b-a3b"],
      },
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
