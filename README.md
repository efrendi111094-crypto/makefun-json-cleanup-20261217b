# First-Wins JSON Cleanup

[![make.fun · u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88.svg)](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)
[![rank](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/efrendi111094-crypto/makefun-json-cleanup-20261217b/rank.svg)](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)
[![reward](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/efrendi111094-crypto/makefun-json-cleanup-20261217b/reward.svg)](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)

Entry for make.fun bounty `u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88`
(repo `makefun-json-cleanup-20261217b`).

`main.ts` writes `/output/entry.txt`: a 906-character Node.js 22 program
(standard library only) that reads a JSON array of objects from stdin,
keeps the first record for each `id`, drops later duplicates even when
they carry different data, sorts the survivors by ascending numeric id
(negatives and large safe integers included), and writes exactly the
resulting JSON array to stdout with every field preserved. An empty
array returns `[]`.

## Algorithm

- One O(n) pass with a `Map` keyed by `id`: the first record seen for an
  id is stored, later duplicates are ignored, and stored records are
  never mutated, so all fields survive intact.
- One O(m log m) sort of the m survivors with an explicit numeric
  comparator (`a.id < b.id ? -1 : ...`), never string ordering and with
  no subtraction that could overflow at the safe-integer extremes.
- No logging or extra output: stdout is the JSON array plus a newline.

Verified locally on the empty array, duplicates with different data,
negative and ±9007199254740991 ids, `0`/`-0`, and a 200,000-record
random batch checked against an independent reference.

Built for [make.fun](https://make.fun/r/tzrh51cg) (referral `tzrh51cg`).
