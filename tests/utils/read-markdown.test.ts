import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { GENERATE_QUOTE_PROMPT } from "@/prompts/generate-quote";
import { readMarkdown } from "@/utils/read-markdown";

describe("readMarkdown", () => {
  it("should read markdown file from prompts directory", () => {
    const content = readMarkdown({
      filename: "test-template.md",
      importMetaUrl: import.meta.url,
      directory: "prompts",
    });

    expect(content).toBeTruthy();
    expect(typeof content).toBe("string");
    expect(content.length).toBeGreaterThan(0);
  });

  it("should read file with template placeholders", () => {
    const content = readMarkdown({
      filename: "test-template.md",
      importMetaUrl: import.meta.url,
      directory: "prompts",
    });

    expect(content).toContain("{{title}}");
    expect(content).toContain("{{date}}");
    expect(content).toContain("{{text}}");
  });

  it("should throw error when file doesn't exist", () => {
    expect(() => {
      readMarkdown({
        filename: "non-existent.md",
        importMetaUrl: import.meta.url,
      });
    }).toThrow();
  });

  it("should read file with correct encoding", () => {
    const content = readMarkdown({
      filename: "test-template.md",
      importMetaUrl: import.meta.url,
      directory: "prompts",
    });

    expect(content).not.toContain("\uFFFD");
  });

  it("should work with production quote-frontmatter.md", () => {
    const projectRoot = join(import.meta.dirname, "../..");
    const quoteTemplate = readFileSync(
      join(projectRoot, "src/templates/quote-frontmatter.md"),
      "utf-8",
    );

    expect(quoteTemplate).toBeTruthy();
    expect(quoteTemplate).toContain("{{title}}");
    expect(quoteTemplate).toContain("{{date}}");
    expect(quoteTemplate).toContain("{{text}}");
  });

  it("should keep the template placeholders in the generate-quote prompt", () => {
    expect(GENERATE_QUOTE_PROMPT).toContain("{{theme}}");
    expect(GENERATE_QUOTE_PROMPT).toContain("{{tone}}");
    expect(GENERATE_QUOTE_PROMPT).toContain("{{style}}");
    expect(GENERATE_QUOTE_PROMPT).toContain("{{length}}");
  });
});
