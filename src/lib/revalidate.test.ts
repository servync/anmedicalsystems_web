import { describe, expect, it } from "vitest";
import * as route from "@/app/api/revalidate/route";
import { handleRevalidate, secretMatches, SITE_SNAPSHOT_TAG } from "./revalidate";

const SECRET = "dev-revalidate-secret-change-me-0123456789";

function post(body: unknown, secret?: string | null) {
  const headers = new Headers({ "content-type": "application/json" });
  if (secret != null) headers.set("x-revalidate-secret", secret);
  return new Request("http://localhost/api/revalidate", {
    method: "POST",
    headers,
    body: typeof body === "string" ? body : JSON.stringify(body),
  });
}

async function run(request: Request, secret: string | undefined = SECRET) {
  const tags: string[] = [];
  const res = await handleRevalidate(request, secret, (tag) => tags.push(tag));
  return { status: res.status, body: await res.json(), tags };
}

describe("secretMatches", () => {
  it("matches equal secrets", () => {
    expect(secretMatches(SECRET, SECRET)).toBe(true);
  });

  it("rejects different, shorter, longer, empty or missing values without throwing", () => {
    expect(secretMatches(SECRET, SECRET.replace(/.$/, "x"))).toBe(false);
    expect(secretMatches(SECRET, "short")).toBe(false);
    expect(secretMatches(SECRET, SECRET + "extra")).toBe(false);
    expect(secretMatches(SECRET, "")).toBe(false);
    expect(secretMatches(SECRET, null)).toBe(false);
  });

  it("never matches when no secret is configured", () => {
    expect(secretMatches(undefined, "")).toBe(false);
    expect(secretMatches("", "")).toBe(false);
  });
});

describe("handleRevalidate", () => {
  it("revalidates the snapshot tag with the right secret", async () => {
    const r = await run(post({ tag: SITE_SNAPSHOT_TAG }, SECRET));
    expect(r).toEqual({ status: 200, body: { revalidated: true }, tags: [SITE_SNAPSHOT_TAG] });
  });

  it("returns 401 for a missing or wrong secret, before looking at the body", async () => {
    for (const secret of [null, "wrong", ""]) {
      const r = await run(post({ tag: SITE_SNAPSHOT_TAG }, secret));
      expect(r.status).toBe(401);
      expect(r.tags).toEqual([]);
    }
    const unconfigured = await handleRevalidate(post({ tag: SITE_SNAPSHOT_TAG }, SECRET), undefined, () => {
      throw new Error("must not revalidate");
    });
    expect(unconfigured.status).toBe(401);
  });

  it("returns 400 for an unknown tag or a bad body", async () => {
    for (const body of [{ tag: "other" }, {}, "not json", { tag: ["site-snapshot"] }]) {
      const r = await run(post(body, SECRET));
      expect(r.status).toBe(400);
      expect(r.tags).toEqual([]);
    }
  });

  it("does not leak details in error bodies", async () => {
    const r = await run(post("not json", SECRET));
    expect(Object.keys(r.body)).toEqual(["error"]);
    expect(JSON.stringify(r.body)).not.toMatch(/JSON|position|token/i);
  });
});

describe("revalidate route", () => {
  it("only exports POST, so Next answers 405 for other methods", () => {
    const methods = ["GET", "HEAD", "PUT", "PATCH", "DELETE", "OPTIONS"];
    expect(methods.filter((m) => m in route)).toEqual([]);
    expect(typeof route.POST).toBe("function");
  });
});
