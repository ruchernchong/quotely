import { H3 } from "h3";
import { generateQuote } from "./services/generator";

// Reachable only through Deployment Protection + Trusted Sources (GitHub Actions OIDC).
// AI Gateway authenticates with the deployment's Vercel OIDC token, so no API key is needed.
const app = new H3();

app.get("/", () => ({
  name: "quotely",
  endpoints: { quote: "GET /api/quote" },
}));

app.get("/api/quote", () => generateQuote());

export default app;
