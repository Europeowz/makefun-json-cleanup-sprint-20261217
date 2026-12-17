# JSON Cleanup Sprint: One Program, Perfect Output

[![make.fun · u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88.svg)](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)
[![rank](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/Europeowz/makefun-json-cleanup-sprint-20261217/rank.svg)](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)
[![reward](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/Europeowz/makefun-json-cleanup-sprint-20261217/reward.svg)](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)

Entry for the make.fun competition
`u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88`.

## What this is

This is a judged-artifact (program/v1) competition: the entry is judged on
the single text the program writes to `/output/entry.txt` — the source code
of a Node.js 22 program that solves the JSON cleanup task:

- read a JSON array of objects from stdin,
- keep the first record for each `id`,
- sort the survivors by ascending numeric `id` (negatives numerically),
- write the resulting JSON array to stdout with every field preserved.

## Layout

- `main.ts` — the entry program. It writes the solution source, byte for
  byte, to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output`) and exits
  silently. It reads no stdin: the grader runs it with stdin closed.
- `LICENSE` — MIT.
- `.makefun/owner.json` — wallet claim for the entry.
- `BUILD.md` — approach, design choices, and practice-set results.
