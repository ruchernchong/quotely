import { generateObject } from "ai";
import { z } from "zod";
import type { GeneratedQuote } from "@/types/quote";
import { generateVariety } from "../config/quote-variety.js";
import { readMarkdown } from "../utils/read-markdown.js";

const promptTemplate = readMarkdown({
  filename: "generate-quote.md",
  importMetaUrl: import.meta.url,
});

export const generateQuote = async (): Promise<GeneratedQuote> => {
  const variety = generateVariety();

  const prompt = promptTemplate
    .replace("{{theme}}", variety.theme)
    .replace("{{tone}}", variety.tone)
    .replace("{{style}}", variety.style)
    .replace("{{length}}", variety.length.range);

  const { object } = await generateObject({
    model: "anthropic/claude-haiku-5.5",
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
