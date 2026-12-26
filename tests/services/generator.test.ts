import { generateText } from "ai";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { LENGTHS, STYLES, THEMES, TONES } from "@/config/quote-variety";
import { generateQuote } from "@/services/generator";

vi.mock("ai", async (importOriginal) => ({
  ...(await importOriginal<typeof import("ai")>()),
  generateText: vi.fn(),
}));

const generateTextMock = vi.mocked(generateText);

describe("generator", () => {
  beforeEach(() => {
    generateTextMock.mockReset();
    generateTextMock.mockResolvedValue({
      output: { title: "Small Steps", text: "Keep going." },
    } as Awaited<ReturnType<typeof generateText>>);
  });

  const callArgs = async () => {
    await generateQuote();
    const args = generateTextMock.mock.calls[0]?.[0];
    if (!args) {
      throw new Error("generateText was not called");
    }
    return args as {
      model: unknown;
      prompt: string;
      providerOptions?: { gateway?: { models?: unknown } };
    };
  };

  it("should return the generated title and text", async () => {
    await expect(generateQuote()).resolves.toEqual({
      title: "Small Steps",
      text: "Keep going.",
    });
  });

  it("should route through the AI Gateway provider", async () => {
    const { model } = await callArgs();

    expect(model).toMatchObject({
      provider: "gateway",
      modelId: expect.stringMatching(/^[a-z0-9-]+\/[a-z0-9.-]+$/),
    });
  });

  it("should pass one provider/model fallback to AI Gateway", async () => {
    const { model, providerOptions } = await callArgs();
    const fallbacks = providerOptions?.gateway?.models;

    expect(fallbacks).toHaveLength(1);
    expect((fallbacks as unknown[])[0]).toMatch(/^[a-z0-9-]+\/[a-z0-9.-]+$/);
    expect((fallbacks as unknown[])[0]).not.toBe(
      (model as { modelId: string }).modelId,
    );
  });

  it("should fill every placeholder in the prompt", async () => {
    const { prompt } = await callArgs();

    expect(prompt).not.toMatch(/\{\{\w+\}\}/);
  });

  it("should include a theme, tone, style and length from the variety lists", async () => {
    const { prompt } = await callArgs();

    expect(THEMES.some((theme) => prompt.includes(theme))).toBe(true);
    expect(TONES.some((tone) => prompt.includes(tone))).toBe(true);
    expect(STYLES.some((style) => prompt.includes(style))).toBe(true);
    expect(LENGTHS.some(({ range }) => prompt.includes(range))).toBe(true);
  });
});
