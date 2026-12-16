import { describe, expect, it } from "vitest";
import { accessFor } from "@/config/routes";
import { PLANS, planRank } from "./plans";
import { createDemoProvider } from "./data/demo";

// canWatch is re-implemented via planRank here to avoid importing server-only modules.
const can = (plan: keyof typeof PLANS, min: keyof typeof PLANS) => planRank(plan) >= planRank(min);

describe("entitlements", () => {
  it("orders plans", () => { expect(can("premium", "standard")).toBe(true); expect(can("free", "standard")).toBe(false); });
});
describe("route access table", () => {
  it("gates correctly", () => {
    expect(accessFor("/")).toBe("public"); expect(accessFor("/browse")).toBe("public");
    expect(accessFor("/watch/abc")).toBe("user"); expect(accessFor("/admin/content")).toBe("admin");
    expect(accessFor("/api/webhooks/stripe")).toBe("public"); expect(accessFor("/api/progress")).toBe("user");
  });
  it("does not treat prefix lookalikes as matches", () => { expect(accessFor("/administrator")).toBe("public"); });
});
describe("demo provider", () => {
  it("hides unpublished, searches, toggles list", () => {
    const d = createDemoProvider();
    expect(d.listTitles().every((t) => t.published)).toBe(true);
    expect(d.search("neon").length).toBe(1);
    expect(d.toggleList("u-demo", "neon-horizon")).toBe(true);
    expect(d.toggleList("u-demo", "neon-horizon")).toBe(false);
  });
});
