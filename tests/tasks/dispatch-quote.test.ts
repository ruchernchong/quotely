import { getToken } from "@vercel/connect";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import dispatchQuoteTask, {
  dispatchQuoteWorkflow,
} from "@/tasks/dispatch-quote";

vi.mock("@vercel/connect", () => ({ getToken: vi.fn() }));
// nitro/task pulls in Nitro's virtual task registry, which only exists in a build.
vi.mock("nitro/task", () => ({ defineTask: <T>(task: T) => task }));

const DISPATCH_URL =
  "https://api.github.com/repos/ruchernchong/quotely/actions/workflows/generate-quote.yml/dispatches";

describe("dispatch-quote task", () => {
  const fetchMock = vi.fn<typeof fetch>();

  beforeEach(() => {
    vi.mocked(getToken).mockResolvedValue("ghs_installation_token");
    vi.stubGlobal("fetch", fetchMock);
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.mocked(getToken).mockReset();
    fetchMock.mockReset();
  });

  it("should request an app token from the GitHub connector", async () => {
    fetchMock.mockResolvedValueOnce(new Response(null, { status: 204 }));

    await dispatchQuoteWorkflow();

    expect(getToken).toHaveBeenCalledWith("github/quotely-dispatch", {
      subject: { type: "app" },
    });
  });

  it("should dispatch the Generate Quote workflow on main", async () => {
    fetchMock.mockResolvedValueOnce(new Response(null, { status: 204 }));

    await dispatchQuoteWorkflow();

    expect(fetchMock).toHaveBeenCalledWith(DISPATCH_URL, {
      method: "POST",
      headers: {
        Accept: "application/vnd.github+json",
        Authorization: "Bearer ghs_installation_token",
        "X-GitHub-Api-Version": "2022-11-28",
      },
      body: JSON.stringify({ ref: "main" }),
    });
  });

  it("should throw with the GitHub response when the dispatch fails", async () => {
    fetchMock.mockResolvedValueOnce(
      new Response("Resource not accessible by integration", { status: 403 }),
    );

    await expect(dispatchQuoteWorkflow()).rejects.toThrow(
      "GitHub workflow dispatch failed: 403 Resource not accessible by integration",
    );
  });

  it("should not call GitHub when Vercel Connect has no token", async () => {
    vi.mocked(getToken).mockRejectedValueOnce(new Error("no_token"));

    await expect(dispatchQuoteWorkflow()).rejects.toThrow("no_token");
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("should dispatch the workflow when the scheduled task runs", async () => {
    fetchMock.mockResolvedValueOnce(new Response(null, { status: 204 }));

    const result = await dispatchQuoteTask.run({
      name: "quote:dispatch",
      payload: {},
      context: {},
    });

    expect(result).toEqual({ result: "dispatched" });
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });
});
