// Clean the supplier's export. Every rule is in the README; the comments below give hints.
// Build the small functions first, then use them in cleanRows.
import type { RawRow } from "./supplier-export.ts";

/** A row that passed every rule, in its normalised form. */
export type CleanRow = {
  name: string;
  email: string;
  /** +44 followed by 10 digits, or null when the supplier left it empty. */
  phone: string | null;
  /** YYYY-MM-DD */
  signed_up: string;
};

/** A row that didn't make it, with every reason (row numbers start at 1). */
export type Rejected = { row: number; reasons: string[] };

export type CleanResult = { clean: CleanRow[]; rejected: Rejected[] };

/** Trims the ends and turns every run of whitespace inside into a single space. */
export function cleanText(value: string): string {
  // Hint: the regular expression /\s+/g matches every run of spaces, tabs, line breaks and
  // non-breaking spaces. Replace each run with " ", then trim().
  throw new Error("cleanText isn't built yet");
}

/** "  anne-marie   o'brien " -> "Anne-Marie O'Brien". Empty -> null. */
export function normaliseName(value: string): string | null {
  // Hint: cleanText first. Then lower-case everything and upper-case the first letter of the
  // name and every letter straight after a space, a hyphen (-) or an apostrophe (').
  throw new Error("normaliseName isn't built yet");
}

/** " Ana.Lima@Example.com " -> "ana.lima@example.com". Not a valid address -> null. */
export function normaliseEmail(value: string): string | null {
  // Hint: cleanText, then toLowerCase(). split("@") must give exactly two parts. The part before
  // the @ can't be empty, no space is allowed anywhere, and the domain needs at least one dot
  // with no empty piece around it ("example.com" yes; "example", ".com", "a..com" no).
  throw new Error("normaliseEmail isn't built yet");
}

/** Reads a date in one of the four formats in the README into YYYY-MM-DD, or null. */
export function parseDate(value: string): string | null {
  // Hint: try one regular expression per format, for example /^(\d{4})-(\d{2})-(\d{2})$/.
  // Slashes are always day/month/year. Then check the date is real: month 1-12, and a day that
  // exists in that month (February has 29 days in a leap year: divisible by 4, except
  // centuries that aren't divisible by 400). Pad the result with zeros: 2026-03-04.
  throw new Error("parseDate isn't built yet");
}

/** "07700 900123" -> "+447700900123". Not a UK number -> null. */
export function normalisePhone(value: string): string | null {
  // Hint: remove spaces, hyphens, dots and brackets. Then take off +44, 0044 or nothing (when
  // it starts with 0), and then one leading 0 if there is one. What's left must be exactly 10
  // digits that don't start with 0. Put "+44" in front.
  throw new Error("normalisePhone isn't built yet");
}

/** Cleans every row: each one ends up in `clean` or in `rejected`, never lost. */
export function cleanRows(rows: RawRow[]): CleanResult {
  // Hint: loop with forEach((raw, i) => ...): the row number is i + 1. Collect every reason
  // for a row before deciding. For duplicates, a Map from a key such as
  // JSON.stringify([name, email, phone, signed_up]) to the first row number works well.
  throw new Error("cleanRows isn't built yet");
}
