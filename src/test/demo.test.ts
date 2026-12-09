import { describe, expect, it } from "vitest";
import { validateDemoCredentials, kpis, modules } from "@/lib/demo";
describe("Prototype credentials", () => {
  it("accepts the exact provided demo account", () => {
    expect(
      validateDemoCredentials(
        "admin@orbitsolution.site",
        String.fromCharCode(65, 107, 105, 108, 97, 36, 49, 51),
      ),
    ).toBe(true);
  });
  it("rejects an incorrect password", () => {
    expect(validateDemoCredentials("admin@orbitsolution.site", "incorrect")).toBe(false);
  });
  it("rejects another account", () => {
    expect(
      validateDemoCredentials(
        "other@orbitsolution.site",
        String.fromCharCode(65, 107, 105, 108, 97, 36, 49, 51),
      ),
    ).toBe(false);
  });
});
describe("Requested business figures", () => {
  it("shows LKR 4.2M total revenue", () =>
    expect(kpis.find((k) => k.label === "Total revenue")?.value).toBe("LKR 4.2M"));
  it("shows LKR 1.24M net profit", () =>
    expect(kpis.find((k) => k.label === "Net profit")?.value).toBe("LKR 1.24M"));
  it("shows 1,284 total orders", () =>
    expect(kpis.find((k) => k.label === "Total orders")?.value).toBe("1,284"));
  it("shows LKR 9.6M inventory value", () =>
    expect(kpis.find((k) => k.label === "Inventory value")?.value).toBe("LKR 9.6M"));
  it("shows LKR 840K outstanding invoices", () =>
    expect(kpis.find((k) => k.label === "Outstanding invoices")?.value).toBe("LKR 840K"));
  it("shows 64 active employees", () =>
    expect(kpis.find((k) => k.label === "Active employees")?.value).toBe("64"));
  it("keeps each module row aligned with its columns", () => {
    for (const data of Object.values(modules)) {
      for (const row of data.rows) expect(row.length).toBe(data.columns.length);
    }
  });
});
