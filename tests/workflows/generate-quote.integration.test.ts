import { APICallError, generateText } from "ai";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { start } from "workflow/api";
import { generateQuoteWorkflow } from "@/workflows/generate-quote";

vi.mock("ai", async (importOriginal) => ({
  ...(await importOriginal<typeof import("ai")>()),
  generateText: vi.fn(),
}));

const generateTextMock = vi.mocked(generateText);

describe("generateQuoteWorkflow", () => {
  beforeEach(() => {
    generateTextMock.mockReset();
  });

  it("should complete with the generated quote", async () => {
    generateTextMock.mockResolvedValue({
      output: { title: "Small Steps", text: "Keep going." },
    } as Awaited<ReturnType<typeof generateText>>);

    const run = await start(generateQuoteWorkflow);

    await expect(run.returnValue).resolves.toEqual({
      title: "Small Steps",
      text: "Keep going.",
    });
    expect(await run.status).toBe("completed");
  });

  it("should retry the step after a retryable error", async () => {
    generateTextMock
      .mockRejectedValueOnce(new Error("socket hang up"))
      .mockResolvedValue({
        output: { title: "Second Try", text: "Again." },
      } as Awaited<ReturnType<typeof generateText>>);

    const run = await start(generateQuoteWorkflow);

    await expect(run.returnValue).resolves.toEqual({
      title: "Second Try",
      text: "Again.",
    });
    expect(generateTextMock).toHaveBeenCalledTimes(2);
  });

  it("should fail without retrying on a non-retryable API error", async () => {
    generateTextMock.mockRejectedValue(
      new APICallError({
        message: "Unauthorized",
        url: "https://ai-gateway.vercel.sh/v1",
        requestBodyValues: {},
        statusCode: 401,
      }),
    );

    const run = await start(generateQuoteWorkflow);

    await expect(run.returnValue).rejects.toThrow();
    expect(await run.status).toBe("failed");
    expect(generateTextMock).toHaveBeenCalledTimes(1);
  });
});
