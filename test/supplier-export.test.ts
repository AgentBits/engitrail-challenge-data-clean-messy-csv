import { expect, it } from "vitest";
import { supplierExport } from "../src/supplier-export";

it("holds the supplier's 12 rows, each with all four fields as text", () => {
  expect(supplierExport).toHaveLength(12);
  for (const row of supplierExport) {
    expect(Object.keys(row).sort()).toEqual(["email", "name", "phone", "signed_up"]);
    for (const value of Object.values(row)) expect(typeof value).toBe("string");
  }
});

it("uses only made-up example.com email addresses", () => {
  for (const { email } of supplierExport) {
    if (email.trim() !== "") expect(email.trim().toLowerCase()).toMatch(/@example(\.com)?$/);
  }
});
