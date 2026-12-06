import { APICallError } from "ai";
import { FatalError } from "workflow";
import { generateQuote } from "../services/generator";
import type { GeneratedQuote } from "../types/quote";

// The AI call runs as a durable step; the workflow only orchestrates it.
// Retries happen here (re-queued, nothing waits in a function) instead of inside the AI SDK.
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
generateQuoteStep.maxRetries = 2;

export async function generateQuoteWorkflow(): Promise<GeneratedQuote> {
  "use workflow";
  return generateQuoteStep();
}
