# Clean a messy CSV

## Data you need

Nothing to download. The supplier's export is already in the repository, read from CSV into
`src/supplier-export.ts` (one object per row, every value as text). Everyone in it is made up.
You don't need to change that file: your work is `src/clean.ts`.

## Run the tests

On a fresh copy, `npm test` shows **3 failed, 2 passed**. The three starter tests in
`challenges/starter/visible/` fail with `Error: cleanRows isn't built yet` or
`Error: parseDate isn't built yet` until you build them. That's the starting point, not a broken
setup. The two that pass are the template's own tests in `test/`, and they should keep passing.
`npm run typecheck` is clean from the start.

## If something goes wrong

- **`TypeError: Map.groupBy is not a function`** after the test results: your Node.js is too old
  for the test runner (we saw it on Node 20). Install Node 22.18 or newer (`node --version` to
  check), then run `npm ci` again.
- **`npm warn EBADENGINE Unsupported engine`** during `npm ci`: the same cause. Update Node.
