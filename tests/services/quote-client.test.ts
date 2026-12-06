import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { fetchQuote } from "@/services/quote-client";

const TOKEN_URL = "https://token.actions.example/oidc?api-version=2.0";
const ENDPOINT = "https://quotely.example.vercel.app/api/quote";

const jsonResponse = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json" },
  });

describe("quote-client", () => {
  const fetchMock = vi.fn<typeof fetch>();

  beforeEach(() => {
    vi.stubEnv("ACTIONS_ID_TOKEN_REQUEST_URL", TOKEN_URL);
    vi.stubEnv("ACTIONS_ID_TOKEN_REQUEST_TOKEN", "runner-request-token");
    vi.stubGlobal("fetch", fetchMock);
  });

  afterEach(() => {
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
    fetchMock.mockReset();
  });

  it("should throw when the GitHub OIDC variables are missing", async () => {
    vi.stubEnv("ACTIONS_ID_TOKEN_REQUEST_URL", "");

    await expect(fetchQuote(ENDPOINT)).rejects.toThrow("id-token: write");
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("should request the OIDC token with the runner request token", async () => {
    fetchMock
      .mockResolvedValueOnce(jsonResponse({ value: "github-oidc-jwt" }))
      .mockResolvedValueOnce(jsonResponse({ runId: "wrun_1" }))
      .mockResolvedValueOnce(
        jsonResponse({ status: "completed", quote: { title: "T", text: "Q" } }),
      );

    await fetchQuote(ENDPOINT, 0);

    expect(fetchMock).toHaveBeenNthCalledWith(1, TOKEN_URL, {
      headers: { Authorization: "Bearer runner-request-token" },
    });
  });

  it("should start the workflow, poll its run and return the quote", async () => {
    fetchMock
      .mockResolvedValueOnce(jsonResponse({ value: "github-oidc-jwt" }))
      .mockResolvedValueOnce(jsonResponse({ runId: "wrun_1" }))
      .mockResolvedValueOnce(jsonResponse({ status: "running" }))
      .mockResolvedValueOnce(
        jsonResponse({
          status: "completed",
          quote: { title: "Small Steps", text: "Keep going." },
        }),
      );

    const quote = await fetchQuote(ENDPOINT, 0);
    const headers = { "x-vercel-trusted-oidc-idp-token": "github-oidc-jwt" };

    expect(fetchMock).toHaveBeenNthCalledWith(2, ENDPOINT, {
      method: "POST",
      headers,
    });
    expect(fetchMock).toHaveBeenNthCalledWith(3, `${ENDPOINT}/wrun_1`, {
      headers,
    });
    expect(fetchMock).toHaveBeenCalledTimes(4);
    expect(quote).toEqual({ title: "Small Steps", text: "Keep going." });
  });

  it("should throw when the workflow run fails", async () => {
    fetchMock
      .mockResolvedValueOnce(jsonResponse({ value: "github-oidc-jwt" }))
      .mockResolvedValueOnce(jsonResponse({ runId: "wrun_1" }))
      .mockResolvedValueOnce(jsonResponse({ status: "failed" }));

    await expect(fetchQuote(ENDPOINT, 0)).rejects.toThrow(
      "Quote workflow run wrun_1 failed",
    );
  });

  it("should throw when the status request fails", async () => {
    fetchMock
      .mockResolvedValueOnce(jsonResponse({ value: "github-oidc-jwt" }))
      .mockResolvedValueOnce(jsonResponse({ runId: "wrun_1" }))
      .mockResolvedValueOnce(jsonResponse({}, 500));

    await expect(fetchQuote(ENDPOINT, 0)).rejects.toThrow(
      "Quote status returned 500",
    );
  });

  it("should throw when the run does not finish before the timeout", async () => {
    vi.spyOn(Date, "now")
      .mockReturnValueOnce(0)
      .mockReturnValue(10 * 60_000);
    fetchMock
      .mockResolvedValueOnce(jsonResponse({ value: "github-oidc-jwt" }))
      .mockResolvedValueOnce(jsonResponse({ runId: "wrun_1" }));

    await expect(fetchQuote(ENDPOINT, 0)).rejects.toThrow(
      "Quote workflow run wrun_1 timed out",
    );
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });

  it("should throw when the OIDC token request fails", async () => {
    fetchMock.mockResolvedValueOnce(jsonResponse({}, 403));

    await expect(fetchQuote(ENDPOINT)).rejects.toThrow(
      "GitHub OIDC token request failed: 403",
    );
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it("should throw when the quote endpoint rejects the request", async () => {
    fetchMock
      .mockResolvedValueOnce(jsonResponse({ value: "github-oidc-jwt" }))
      .mockResolvedValueOnce(jsonResponse({}, 401));

    await expect(fetchQuote(ENDPOINT, 0)).rejects.toThrow(
      "Quote endpoint returned 401",
    );
  });
});
