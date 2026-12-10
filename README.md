# EngiTrail data challenge: Clean a messy supplier export

A practice challenge from the [EngiTrail](https://engitrail.com) data track. Level: **Beginner**.
Interview type: **coding**.

## The problem

A training company buys sign-up lists from a supplier. Each week the supplier sends a CSV export,
and each week it's messy: extra spaces, names in capitals, emails in mixed case, dates written four
different ways, phone numbers in every format, and the same person twice. Last month a script
quietly threw away the rows it didn't like, and nobody noticed 40 customers had gone missing.

The rows are already read from the CSV for you (`src/supplier-export.ts`): each one has `name`,
`email`, `phone` and `signed_up`, all as text. Build the functions in `src/clean.ts`:

| Function                | What it does                                                                                                                                                                                                                            |
| ----------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `cleanText(value)`      | Trims both ends and turns every run of whitespace (spaces, tabs, line breaks, non-breaking spaces) into one space.                                                                                                                      |
| `normaliseName(value)`  | Cleans the text, lower-cases it, then upper-cases the first letter and every letter right after a space, hyphen or apostrophe: `"  anne-marie  o'BRIEN"` becomes `"Anne-Marie O'Brien"`. Empty: `null`.                                 |
| `normaliseEmail(value)` | Cleans the text and lower-cases it. Valid only with exactly one `@`, something before it, no space anywhere, and a domain with at least one dot and no empty part (`example.com` yes; `example`, `.com`, `a..com` no). Invalid: `null`. |
| `parseDate(value)`      | Reads one of the four date formats below into `YYYY-MM-DD`. Anything else, or a date that doesn't exist, is `null`.                                                                                                                     |
| `normalisePhone(value)` | Turns a UK number into `+44` and 10 digits. Not a UK number: `null`.                                                                                                                                                                    |
| `cleanRows(rows)`       | Cleans every row and returns `{ clean, rejected }`.                                                                                                                                                                                     |

**The four date formats** (after cleaning the text):

| Format       | Example      | Notes                                                               |
| ------------ | ------------ | ------------------------------------------------------------------- |
| `YYYY-MM-DD` | `2026-03-04` | Exactly 4, 2 and 2 digits.                                          |
| `D/M/YYYY`   | `4/3/2026`   | Day and month have 1 or 2 digits. **Always day first** (see below). |
| `D Mon YYYY` | `4 Mar 2026` | Day has 1 or 2 digits; `Mon` is `Jan` to `Dec`, any letter case.    |
| `YYYYMMDD`   | `20260304`   | Exactly 8 digits.                                                   |

`03/04/2026` could mean 3 April or 4 March. The supplier is in the UK, so a date with slashes is
**always day/month/year**: it's 3 April. A US-style date such as `12/31/2026` is rejected, because
there's no month 31. A date must exist: `2026-02-30` and `31 Apr 2026` are rejected, and 29 February
only exists in a leap year (divisible by 4, except century years not divisible by 400).

**Phone numbers:** remove spaces, hyphens, dots and brackets. Then take off `+44` or `0044`, or
nothing if the number starts with `0`, and then one leading `0` if there is one (so
`+44 (0)20 7946 0018` works). What's left must be exactly 10 digits that don't start with `0`.
Anything else, including any other country, isn't a UK number. An empty phone is allowed: the clean
row has `phone: null`.

**cleanRows** looks at the rows in order. Row numbers start at 1. For each row it collects every
problem, in this order and with exactly this wording:

| Problem                    | Reason                                                   |
| -------------------------- | -------------------------------------------------------- |
| Name empty                 | `name is missing`                                        |
| Email empty / not valid    | `email is missing` / `email is not valid`                |
| Phone not empty and not UK | `phone is not a UK number`                               |
| Date empty / not readable  | `signed_up is missing` / `signed_up is not a valid date` |

A row with any problem goes to `rejected` as `{ row, reasons }`. A good row is normalised; if it's
exactly the same as an earlier clean row (all four fields, after normalising), it goes to `rejected`
with the single reason `duplicate of row N`, where N is that earlier row. Otherwise it goes to
`clean`. `clean` and `rejected` keep the input order.

## Constraints

- Work in `src/clean.ts`. Don't change `src/supplier-export.ts` or the function names and types.
- Never drop a row silently: every input row ends up in `clean` or in `rejected`.
- Use plain TypeScript and Node: no extra packages, and no date library (`new Date()` accepts dates
  like 30 February, so it can't be your check).
- Don't write answers in for particular values: EngiTrail checks the rules with other rows.

## Done means

- Text is trimmed and whitespace collapsed; names, emails and phone numbers are normalised as stated.
- All four date formats read correctly, slashes are day first, and impossible dates are rejected.
- Duplicates after normalising are reported with the row they repeat.
- Every rejected row lists every reason, in the stated order and wording.
- The starter tests and the template's own tests pass, and `npm run typecheck` is clean.

## Getting started

New to this? You need [Node.js](https://nodejs.org) 22.18 or newer. Then:

```sh
npm ci
npm test            # the starter tests fail until you build the functions
npm run typecheck
```

1. On GitHub, click **Use this template** to make your own copy of this repository.
2. In EngiTrail, open the challenge and connect your copy.
3. Plan your approach on the challenge's Plan board, then build it on the branch EngiTrail
   creates and open a pull request.

When you submit, EngiTrail runs these tests plus extra checks of the same rules on the commit you
submit. Their code isn't shown, so build to the rules above rather than to the tests.
