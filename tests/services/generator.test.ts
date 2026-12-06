import { generateObject } from "ai";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { LENGTHS, STYLES, THEMES, TONES } from "@/config/quote-variety";
import { generateQuote } from "@/services/generator";

vi.mock("ai", () => ({ generateObject: vi.fn() }));

const generateObjectMock = vi.mocked(generateObject);

describe("generator", () => {
  beforeEach(() => {
    generateObjectMock.mockReset();
    generateObjectMock.mockResolvedValue({
      object: { title: "Small Steps", text: "Keep going." },
    } as Awaited<ReturnType<typeof generateObject>>);
  });

  const callArgs = async () => {
    await generateQuote();
    const args = generateObjectMock.mock.calls[0]?.[0];
    if (!args) {
      throw new Error("generateObject was not called");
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

  it("should route through AI Gateway with a provider/model string", async () => {
    const { model } = await callArgs();

    expect(typeof model).toBe("string");
    expect(model).toMatch(/^[a-z0-9-]+\/[a-z0-9.-]+$/);
  });

  it("should pass distinct provider/model fallbacks to AI Gateway", async () => {
    const { model, providerOptions } = await callArgs();
    const fallbacks = providerOptions?.gateway?.models;

    expect(Array.isArray(fallbacks)).toBe(true);
    expect(fallbacks).not.toHaveLength(0);
    for (const fallback of fallbacks as unknown[]) {
      expect(fallback).toMatch(/^[a-z0-9-]+\/[a-z0-9.-]+$/);
      expect(fallback).not.toBe(model);
    }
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
