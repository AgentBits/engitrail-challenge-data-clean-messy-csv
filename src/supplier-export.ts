// The supplier's latest export, already read from CSV into one object per row. You don't need to
// change this file. Every person here is made up: emails use example.com and phone numbers come
// from the ranges Ofcom keeps for TV and radio dramas.

/** One row exactly as the supplier sent it. Every value is text, and any of them can be messy. */
export type RawRow = {
  name: string;
  email: string;
  phone: string;
  signed_up: string;
};

export const supplierExport: RawRow[] = [
  {
    name: "  ana   lima ",
    email: " Ana.Lima@Example.com ",
    phone: "07700 900123",
    signed_up: "2026-03-14",
  },
  {
    name: "BEN O'NEILL",
    email: "ben.oneill@example.com",
    phone: "+44 (0)20 7946 0018",
    signed_up: "14/03/2026",
  },
  { name: "chloe smith-jones", email: "chloe@example.com", phone: "", signed_up: "3 Mar 2026" },
  { name: "Dev\tPatel", email: "dev.patel@example", phone: "07700-900456", signed_up: "20260301" },
  {
    name: "ana lima",
    email: "ana.lima@example.com",
    phone: "+447700900123",
    signed_up: "14 mar 2026",
  },
  { name: "", email: "", phone: "12345", signed_up: "2026-02-30" },
  {
    name: "Eve Turner",
    email: "eve.turner@example.com",
    phone: "0044 7700 900789",
    signed_up: "07/04/2026",
  },
  {
    name: "Finn Walsh",
    email: "finn walsh@example.com",
    phone: "07700 900321",
    signed_up: "04/31/2026",
  },
  {
    name: "grace  hall",
    email: "GRACE.HALL@EXAMPLE.COM",
    phone: "020 7946 0555",
    signed_up: "29 Feb 2028",
  },
  {
    name: "Hari Rao",
    email: "hari.rao@example.com",
    phone: "+33 1 23 45 67 89",
    signed_up: "2026-05-01",
  },
  {
    name: "Isla Reid",
    email: "isla.reid@example.com",
    phone: "07700 900654",
    signed_up: "May 1 2026",
  },
  {
    name: "eve turner",
    email: " eve.turner@example.com",
    phone: "07700900789",
    signed_up: "2026-04-07",
  },
];
