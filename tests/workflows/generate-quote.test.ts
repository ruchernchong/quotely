import { APICallError } from "ai";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { FatalError } from "workflow";
import { generateQuote } from "@/services/generator";
import {
  generateQuoteStep,
  generateQuoteWorkflow,
} from "@/workflows/generate-quote";

vi.mock("@/services/generator", () => ({ generateQuote: vi.fn() }));

const generateQuoteMock = vi.mocked(generateQuote);

const apiCallError = (statusCode: number) =>
  new APICallError({
    message: `status ${statusCode}`,
    url: "https://ai-gateway.vercel.sh/v1",
    requestBodyValues: {},
    statusCode,
  });

// Without the workflow compiler "use step" is a no-op, so the step runs as a plain function.
describe("generateQuoteStep", () => {
  beforeEach(() => {
    generateQuoteMock.mockReset();
  });

  it("should return the generated quote", async () => {
    generateQuoteMock.mockResolvedValue({ title: "T", text: "Q" });

    await expect(generateQuoteStep()).resolves.toEqual({
      title: "T",
      text: "Q",
    });
  });

  it("should return the step's quote from the workflow", async () => {
    generateQuoteMock.mockResolvedValue({ title: "T", text: "Q" });

    await expect(generateQuoteWorkflow()).resolves.toEqual({
      title: "T",
      text: "Q",
    });
  });

  it("should fail without retrying on a non-retryable API error", async () => {
    generateQuoteMock.mockRejectedValue(apiCallError(401));

    await expect(generateQuoteStep()).rejects.toBeInstanceOf(FatalError);
  });

  it("should rethrow a retryable API error so the step retries", async () => {
    const error = apiCallError(503);
    generateQuoteMock.mockRejectedValue(error);

    await expect(generateQuoteStep()).rejects.toBe(error);
  });
});
