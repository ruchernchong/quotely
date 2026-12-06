import { APICallError } from "ai";
import { FatalError } from "workflow";
import { generateQuote } from "../services/generator";
import type { GeneratedQuote } from "../types/quote";

// The AI call runs as a durable step; the workflow only orchestrates it.
export async function generateQuoteStep(): Promise<GeneratedQuote> {
  "use step";
  try {
    return await generateQuote();
  } catch (error) {
    // Auth, bad request and similar errors fail the same way on every attempt.
    if (APICallError.isInstance(error) && !error.isRetryable) {
      throw new FatalError(error.message);
    }
    throw error;
  }
}

export async function generateQuoteWorkflow(): Promise<GeneratedQuote> {
  "use workflow";
  return generateQuoteStep();
}
