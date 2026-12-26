import { APICallError } from "ai";
import { MockLanguageModelV4 } from "ai/test";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { start } from "workflow/api";
import { generateQuoteWorkflow } from "@/workflows/generate-quote";

const { gatewayMock } = vi.hoisted(() => ({ gatewayMock: vi.fn() }));

// Only the model is faked: generateText and Output.object run for real.
vi.mock("ai", async (importOriginal) => ({
  ...(await importOriginal<typeof import("ai")>()),
  gateway: gatewayMock,
}));

type GenerateResult = Awaited<ReturnType<MockLanguageModelV4["doGenerate"]>>;

const textResult = (text: string): GenerateResult => ({
  content: [{ type: "text", text }],
  finishReason: { unified: "stop", raw: undefined },
  usage: {
    inputTokens: {
      total: 10,
      noCache: 10,
      cacheRead: undefined,
      cacheWrite: undefined,
    },
    outputTokens: { total: 20, text: 20, reasoning: undefined },
  },
  warnings: [],
});

const doGenerate = vi.fn<MockLanguageModelV4["doGenerate"]>();

describe("generateQuoteWorkflow", () => {
  beforeEach(() => {
    doGenerate.mockReset();
    gatewayMock.mockReturnValue(new MockLanguageModelV4({ doGenerate }));
  });

  it("should complete with the generated quote", async () => {
    doGenerate.mockResolvedValue(
      textResult('{"title":"Small Steps","text":"Keep going."}'),
    );

    const run = await start(generateQuoteWorkflow);

    await expect(run.returnValue).resolves.toEqual({
      title: "Small Steps",
      text: "Keep going.",
    });
    expect(await run.status).toBe("completed");
  });

  it("should request JSON with a required title and text", async () => {
    doGenerate.mockResolvedValue(
      textResult('{"title":"Small Steps","text":"Keep going."}'),
    );

    const run = await start(generateQuoteWorkflow);
    await run.returnValue;

    expect(doGenerate.mock.calls[0]?.[0].responseFormat).toMatchObject({
      type: "json",
      schema: { required: ["title", "text"] },
    });
  });

  it("should retry the step when the output does not match the schema", async () => {
    doGenerate
      .mockResolvedValueOnce(textResult('{"title":"No Text"}'))
      .mockResolvedValue(textResult('{"title":"Second Try","text":"Again."}'));

    const run = await start(generateQuoteWorkflow);

    await expect(run.returnValue).resolves.toEqual({
      title: "Second Try",
      text: "Again.",
    });
    expect(doGenerate).toHaveBeenCalledTimes(2);
  });

  it("should retry the step after a retryable error", async () => {
    doGenerate
      .mockRejectedValueOnce(new Error("socket hang up"))
      .mockResolvedValue(textResult('{"title":"Second Try","text":"Again."}'));

    const run = await start(generateQuoteWorkflow);

    await expect(run.returnValue).resolves.toEqual({
      title: "Second Try",
      text: "Again.",
    });
    expect(doGenerate).toHaveBeenCalledTimes(2);
  });

  it("should fail without retrying on a non-retryable API error", async () => {
    doGenerate.mockRejectedValue(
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
    expect(doGenerate).toHaveBeenCalledTimes(1);
  });
});
