import { APICallError, generateObject } from "ai";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { start } from "workflow/api";
import { generateQuoteWorkflow } from "@/workflows/generate-quote";

vi.mock("ai", async (importOriginal) => ({
  ...(await importOriginal<typeof import("ai")>()),
  generateObject: vi.fn(),
}));

const generateObjectMock = vi.mocked(generateObject);

describe("generateQuoteWorkflow", () => {
  beforeEach(() => {
    generateObjectMock.mockReset();
  });

  it("should complete with the generated quote", async () => {
    generateObjectMock.mockResolvedValue({
      object: { title: "Small Steps", text: "Keep going." },
    } as Awaited<ReturnType<typeof generateObject>>);

    const run = await start(generateQuoteWorkflow);

    await expect(run.returnValue).resolves.toEqual({
      title: "Small Steps",
      text: "Keep going.",
    });
    expect(await run.status).toBe("completed");
  });

  it("should retry the step after a retryable error", async () => {
    generateObjectMock
      .mockRejectedValueOnce(new Error("socket hang up"))
      .mockResolvedValue({
        object: { title: "Second Try", text: "Again." },
      } as Awaited<ReturnType<typeof generateObject>>);

    const run = await start(generateQuoteWorkflow);

    await expect(run.returnValue).resolves.toEqual({
      title: "Second Try",
      text: "Again.",
    });
    expect(generateObjectMock).toHaveBeenCalledTimes(2);
  });

  it("should fail without retrying on a non-retryable API error", async () => {
    generateObjectMock.mockRejectedValue(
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
    expect(generateObjectMock).toHaveBeenCalledTimes(1);
  });
});
