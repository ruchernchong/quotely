export const QUOTES_JSON_PATH = "./quotes.json";
export const QUOTES_DIR = "./quotes";

// Daily dispatch of the Generate Quote GitHub workflow (src/tasks/dispatch-quote.ts).
// Connector UID from `vercel connect create github --name quotely-dispatch`.
export const GITHUB_CONNECTOR = "github/quotely-dispatch";
export const GITHUB_REPO = "ruchernchong/quotely";
export const GITHUB_WORKFLOW = "generate-quote.yml";
export const GITHUB_WORKFLOW_REF = "main";
