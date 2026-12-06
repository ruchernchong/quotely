import "dotenv/config";
import { format } from "date-fns";
import { QUOTES_JSON_PATH } from "@/config";
import { generateQuote } from "@/services/generator";
import { JsonStorage } from "@/services/json-storage";
import { MarkdownStorage } from "@/services/markdown-storage";
import { fetchQuote } from "@/services/quote-client";
import type { Quote } from "@/types/quote";

const main = async (): Promise<void> => {
  // QUOTE_DATES (space or comma separated yyyy-MM-dd) backfills those dates instead of today.
  const dates = process.env.QUOTE_DATES?.split(/[\s,]+/).filter(Boolean) ?? [];
  const backfill = dates.length > 0;
  const invalid = dates.filter((date) => !/^\d{4}-\d{2}-\d{2}$/.test(date));
  if (invalid.length > 0) {
    throw new Error(`Invalid QUOTE_DATES: ${invalid.join(", ")}`);
  }
  if (dates.length === 0) {
    dates.push(format(new Date(), "yyyy-MM-dd"));
  }

  const endpoint = process.env.QUOTE_ENDPOINT;

  // Initialize storage services
  const jsonStorage = new JsonStorage();
  const markdownStorage = new MarkdownStorage();

  for (const date of dates) {
    const { title, text } = endpoint
      ? await fetchQuote(endpoint)
      : await generateQuote();

    const quote: Quote = {
      title,
      text,
      date,
      // Markdown paths come from the timestamp, so backfills use the date's midnight (UTC)
      timestamp: backfill ? `${date}T00:00:00.000Z` : new Date().toISOString(),
    };

    // Check if quote already exists for the date
    const existingQuote = await jsonStorage.getQuoteByDate(date);

    if (existingQuote) {
      // Replace existing quote
      await markdownStorage.deleteQuote(existingQuote);
      await jsonStorage.replaceQuoteByDate(quote);
      console.log(`🔄 Replaced existing quote for ${date}`);
    } else {
      // Add new quote before the first later date (appends for today)
      const quotes = await jsonStorage.loadQuotes();
      const index = quotes.findIndex((existing) => existing.date > date);
      quotes.splice(index === -1 ? quotes.length : index, 0, quote);
      await jsonStorage.saveQuotes(quotes);
      console.log(`✅ Quote saved for ${date}`);
    }

    // Save to Markdown
    const filePath = await markdownStorage.saveQuote(quote, quote.date);

    // Log details
    console.log(`📝 Title: ${title}`);
    console.log(`💬 Quote: ${text}`);
    console.log(`💾 Saved to:`);
    console.log(`   - ${QUOTES_JSON_PATH}`);
    console.log(`   - ${filePath}`);
  }
};

main().catch((error) => {
  console.error("❌ Error saving quote:", error);
  process.exit(1);
});
