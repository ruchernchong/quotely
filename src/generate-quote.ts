import "dotenv/config";
import { format } from "date-fns";
import { QUOTES_JSON_PATH } from "@/config";
import { generateQuote } from "@/services/generator";
import { JsonStorage } from "@/services/json-storage";
import { MarkdownStorage } from "@/services/markdown-storage";
import type { GeneratedQuote, Quote } from "@/types/quote";

// Calls the protected Vercel function, authenticating with this GitHub Actions job's OIDC token (Trusted Sources).
const fetchQuote = async (endpoint: string): Promise<GeneratedQuote> => {
  const { ACTIONS_ID_TOKEN_REQUEST_URL, ACTIONS_ID_TOKEN_REQUEST_TOKEN } =
    process.env;
  if (!ACTIONS_ID_TOKEN_REQUEST_URL || !ACTIONS_ID_TOKEN_REQUEST_TOKEN) {
    throw new Error(
      "QUOTE_ENDPOINT requires a GitHub Actions job with `id-token: write` permission",
    );
  }

  const tokenResponse = await fetch(ACTIONS_ID_TOKEN_REQUEST_URL, {
    headers: { Authorization: `Bearer ${ACTIONS_ID_TOKEN_REQUEST_TOKEN}` },
  });
  if (!tokenResponse.ok) {
    throw new Error(
      `GitHub OIDC token request failed: ${tokenResponse.status}`,
    );
  }
  const { value } = (await tokenResponse.json()) as { value: string };

  const response = await fetch(endpoint, {
    headers: { "x-vercel-trusted-oidc-idp-token": value },
  });
  if (!response.ok) {
    throw new Error(`Quote endpoint returned ${response.status}`);
  }
  return (await response.json()) as GeneratedQuote;
};

const main = async (): Promise<void> => {
  const now = new Date();
  const today = format(now, "yyyy-MM-dd");

  const endpoint = process.env.QUOTE_ENDPOINT;
  const { title, text } = endpoint
    ? await fetchQuote(endpoint)
    : await generateQuote();

  const quote: Quote = {
    title,
    text,
    date: today,
    timestamp: now.toISOString(),
  };

  // Initialize storage services
  const jsonStorage = new JsonStorage();
  const markdownStorage = new MarkdownStorage();

  // Check if quote already exists for today
  const existingQuote = await jsonStorage.getQuoteByDate(today);

  if (existingQuote) {
    // Replace existing quote
    await markdownStorage.deleteQuote(existingQuote);
    await jsonStorage.replaceQuoteByDate(quote);
    console.log("🔄 Replaced existing quote for today");
  } else {
    // Add new quote
    const quotes = await jsonStorage.loadQuotes();
    quotes.push(quote);
    await jsonStorage.saveQuotes(quotes);
    console.log("✅ Quote saved successfully!");
  }

  // Save to Markdown
  const filePath = await markdownStorage.saveQuote(quote, quote.date);

  // Log details
  console.log(`📝 Title: ${title}`);
  console.log(`💬 Quote: ${text}`);
  console.log(`💾 Saved to:`);
  console.log(`   - ${QUOTES_JSON_PATH}`);
  console.log(`   - ${filePath}`);
};

main().catch((error) => {
  console.error("❌ Error saving quote:", error);
  process.exit(1);
});
