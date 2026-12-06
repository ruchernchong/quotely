import type { GeneratedQuote } from "@/types/quote";

// Calls the protected Vercel function, authenticating with this GitHub Actions job's OIDC token (Trusted Sources).
export const fetchQuote = async (endpoint: string): Promise<GeneratedQuote> => {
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
