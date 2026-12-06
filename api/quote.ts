import { generateQuote } from "../src/services/generator.js";

// Reachable only through Deployment Protection + Trusted Sources (GitHub Actions OIDC).
// AI Gateway authenticates with the deployment's Vercel OIDC token, so no API key is needed.
export async function GET(): Promise<Response> {
  return Response.json(await generateQuote());
}
