import { H3 } from "h3";
import { generateQuote } from "./services/generator.js";

// Reachable only through Deployment Protection + Trusted Sources (GitHub Actions OIDC).
// AI Gateway authenticates with the deployment's Vercel OIDC token, so no API key is needed.
const app = new H3();

app.get("/api/quote", () => generateQuote());

export default app;
