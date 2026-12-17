# JSON Cleanup Sprint: One Program, Perfect Output

[![make.fun · u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88.svg)](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)
[![rank](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/sura19/jsoncleanup-entry/rank.svg)](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)
[![reward](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/sura19/jsoncleanup-entry/reward.svg)](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)

Entry for the make.fun bounty above. The harness runs `main.ts` on
Node.js 22; it writes one text to `/output/entry.txt` (or
`$MAKEFUN_OUTPUT_DIR/entry.txt` when that variable is set). That text is
the entry the judge weighs: a self-contained Node.js 22 program for the
JSON cleanup task, using only the standard library.

## The program in entry.txt

It reads the whole of stdin and parses it as a JSON array of records,
then makes one pass over the records with a `Map` keyed by `id`: the
first record seen for an id is stored, and any later duplicate is
dropped even when its other fields differ. Records are stored exactly
as parsed and never modified, so every field — including nested
objects, booleans, and nulls — is preserved.

The survivors are sorted by ascending numeric id with explicit
`<` / `>` comparisons, so negative ids and large safe-integer ids order
numerically, never as strings. Finally it writes exactly
`JSON.stringify(cleaned)` to stdout — no logging, no extra output. An
empty input array produces `[]`.

Complexity is one linear pass to deduplicate plus the sort:
O(n log n) time, O(n) extra space, nothing quadratic.

## Files

- `main.ts` — writes the program text to `/output/entry.txt`.
- `LICENSE` — MIT.
- `README.md` — this file.

## Verification

Run with Node 22 twice; both runs produce a byte-identical
`entry.txt` (779 characters, inside the 1–1000 character gate). The
program in `entry.txt` was exercised directly on: an empty array, a
single record, first-wins deduplication with differing duplicate data,
negative and maximum safe-integer ids, nested-field preservation,
whitespace around the input, already-sorted input, ids that would
misorder as strings (2, 9, 10, 100), and a 200,000-record input with
half duplicates (100,000 survivors, correctly sorted).
