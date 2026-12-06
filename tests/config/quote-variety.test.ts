import { describe, expect, it } from "vitest";
import {
  generateVariety,
  getRandomElement,
  LENGTHS,
  STYLES,
  THEMES,
  TONES,
} from "@/config/quote-variety";

describe("quote-variety", () => {
  it("should provide 7,200 combinations", () => {
    expect(THEMES.length * TONES.length * STYLES.length * LENGTHS.length).toBe(
      7200,
    );
  });

  it("should not contain duplicate entries", () => {
    for (const list of [THEMES, TONES, STYLES]) {
      expect(new Set(list).size).toBe(list.length);
    }
    expect(new Set(LENGTHS.map(({ name }) => name)).size).toBe(LENGTHS.length);
  });

  it("should throw when picking from an empty array", () => {
    expect(() => getRandomElement([])).toThrow(RangeError);
  });

  it("should return an element of the array", () => {
    const items = ["a", "b", "c"] as const;

    for (let i = 0; i < 20; i += 1) {
      expect(items).toContain(getRandomElement(items));
    }
  });

  it("should generate a variety from the defined lists", () => {
    const variety = generateVariety();

    expect(THEMES).toContain(variety.theme);
    expect(TONES).toContain(variety.tone);
    expect(STYLES).toContain(variety.style);
    expect(LENGTHS).toContain(variety.length);
  });
});
