import { expect, it } from "vitest";
import { cleanRows, parseDate } from "../../../src/clean";
import { supplierExport } from "../../../src/supplier-export";

it("cleanRows keeps the five good rows of the export, normalised", () => {
  expect(cleanRows(supplierExport).clean).toEqual([
    {
      name: "Ana Lima",
      email: "ana.lima@example.com",
      phone: "+447700900123",
      signed_up: "2026-03-14",
    },
    {
      name: "Ben O'Neill",
      email: "ben.oneill@example.com",
      phone: "+442079460018",
      signed_up: "2026-03-14",
    },
    { name: "Chloe Smith-Jones", email: "chloe@example.com", phone: null, signed_up: "2026-03-03" },
    {
      name: "Eve Turner",
      email: "eve.turner@example.com",
      phone: "+447700900789",
      signed_up: "2026-04-07",
    },
    {
      name: "Grace Hall",
      email: "grace.hall@example.com",
      phone: "+442079460555",
      signed_up: "2028-02-29",
    },
  ]);
});

it("cleanRows rejects the other seven rows with every reason", () => {
  expect(cleanRows(supplierExport).rejected).toEqual([
    { row: 4, reasons: ["email is not valid"] },
    { row: 5, reasons: ["duplicate of row 1"] },
    {
      row: 6,
      reasons: [
        "name is missing",
        "email is missing",
        "phone is not a UK number",
        "signed_up is not a valid date",
      ],
    },
    { row: 8, reasons: ["email is not valid", "signed_up is not a valid date"] },
    { row: 10, reasons: ["phone is not a UK number"] },
    { row: 11, reasons: ["signed_up is not a valid date"] },
    { row: 12, reasons: ["duplicate of row 7"] },
  ]);
});

it("parseDate reads each of the four formats", () => {
  expect(parseDate("2026-03-14")).toBe("2026-03-14");
  expect(parseDate("14/03/2026")).toBe("2026-03-14");
  expect(parseDate("14 Mar 2026")).toBe("2026-03-14");
  expect(parseDate("20260314")).toBe("2026-03-14");
});
