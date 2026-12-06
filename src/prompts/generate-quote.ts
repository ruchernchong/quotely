// A TS module, not a .md file read from disk, so Nitro and the workflow step bundle both ship it.
export const GENERATE_QUOTE_PROMPT = `# Generate Motivational Quote

Generate a unique and memorable motivational quote with a title.

**Theme:** {{theme}}
**Tone:** {{tone}}
**Style:** {{style}}
**Length:** {{length}}

## Requirements

- Create a title that captures the essence in 3-6 words (should be unique and creative, not generic)
- Write the quote in the specified style and tone
- Keep the quote within the specified word count
- Make it inspiring and thought-provoking
- Do NOT use quotation marks in the quote text
- Avoid clichés and generic motivational phrases
- Be specific and memorable
- Return the title in the \`title\` field and the quote in the \`text\` field
`;
