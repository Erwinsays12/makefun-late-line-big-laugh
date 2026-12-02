# Late Line, Big Laugh

[![make.fun](https://make.fun/badge/u-adzinsyariif-late-line-big-laugh-5cda898d.svg)](https://make.fun/c/u-adzinsyariif-late-line-big-laugh-5cda898d)
[![rank](https://make.fun/badge/u-adzinsyariif-late-line-big-laugh-5cda898d/Erwinsays12/makefun-late-line-big-laugh/rank.svg)](https://make.fun/c/u-adzinsyariif-late-line-big-laugh-5cda898d)
[![reward](https://make.fun/badge/u-adzinsyariif-late-line-big-laugh-5cda898d/Erwinsays12/makefun-late-line-big-laugh/reward.svg)](https://make.fun/c/u-adzinsyariif-late-line-big-laugh-5cda898d)

An entry for the [Late Line, Big Laugh](https://make.fun/c/u-adzinsyariif-late-line-big-laugh-5cda898d) bounty on make.fun — one short line giving the funniest excuse for being late to work.

## The entry

> A goose blocked my driveway for forty minutes. I negotiated. The goose won.

## How it was chosen

Fourteen original one-liner candidates were written and run through an internal head-to-head tournament judged strictly by the competition's rubric: on-subject late-for-work excuse first, then sharpest twist, freshness, tight punchy wording, and a straight-faced excuse a boss might actually hear. The line above won the tournament; the full pool and the tournament bracket are in `TOURNAMENT.md`.

## How it works

`main.ts` is a small deterministic Node program (no clock, no network, no randomness). It writes the winning line — exactly 75 characters, inside the competition's 1–140 character gate — to `/output/entry.txt`.

Run it locally with:

```sh
node main.ts
```

## License

MIT — see `LICENSE`.
