# Planet Earth v2.0 Patch Notes

[![Planet Earth v2.0 Patch Notes](https://make.fun/badge/competition/u-moni-craft-planet-earth-v2-0-patch-notes-e3b9117c.svg)](https://make.fun/bounty/u-moni-craft-planet-earth-v2-0-patch-notes-e3b9117c)
[![Repo rank](https://make.fun/badge/repo-rank/HasanAsgap/planet-earth-patch-notes.svg)](https://make.fun/bounty/u-moni-craft-planet-earth-v2-0-patch-notes-e3b9117c)
[![Repo reward](https://make.fun/badge/repo-reward/HasanAsgap/planet-earth-patch-notes.svg)](https://make.fun/bounty/u-moni-craft-planet-earth-v2-0-patch-notes-e3b9117c)

One dry changelog line for Planet Earth v2.0 — a known issue the planet still carries:

> Known issue: Mondays still ship weekly and cannot be uninstalled.

## Entry

`main.ts` writes the line to `/output/entry.txt` deterministically. The line is 65 characters — inside the 1–180 character gate — with a self-gate (`validateLine()`) and read-back verification. No trailing newline.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
```

## Contest

[Planet Earth v2.0 Patch Notes](https://make.fun/bounty/u-moni-craft-planet-earth-v2-0-patch-notes-e3b9117c) — make.fun, $2, top 3 take the reward.
