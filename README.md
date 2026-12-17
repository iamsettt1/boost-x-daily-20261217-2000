# boost-x-daily-20261217-2000

[![make.fun bounty](https://make.fun/badge/boost-x-daily-20261217-2000.svg)](https://make.fun/c/boost-x-daily-20261217-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261217-2000/iamsettt1/boost-x-daily-20261217-2000/rank.svg)](https://make.fun/c/boost-x-daily-20261217-2000/leaderboard)
[![reward](https://make.fun/badge/boost-x-daily-20261217-2000/iamsettt1/boost-x-daily-20261217-2000/reward.svg)](https://make.fun/c/boost-x-daily-20261217-2000/leaderboard)

Four quote posts answering the newest @makefunai pool posts, listed in `POSTS.json` and validated by `main.ts`.

## Run it

```sh
node main.ts
```

`main.ts` reads `POSTS.json` from `MAKEFUN_BOT_DIR` (or the current directory), validates that it holds 1–4 unique `https://x.com/<handle>/status/<id>` URLs, and writes the canonical JSON to `posts.json` inside `MAKEFUN_OUTPUT_DIR` (or `/output` when present, otherwise `./out`). Node standard library only; the same input always produces byte-identical output.

---

Built for [make.fun](https://make.fun/?ref=9j3w1sg2&utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261217-2000) — join with referral `9j3w1sg2`.
