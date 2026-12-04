# sell-comb-bald-man-20261205

[![make.fun · u-azazex-sell-a-comb-to-a-bald-man-in-one-line-f43277da](https://make.fun/badge/u-azazex-sell-a-comb-to-a-bald-man-in-one-line-f43277da.svg)](https://make.fun/bounty/u-azazex-sell-a-comb-to-a-bald-man-in-one-line-f43277da?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-sell-a-comb-to-a-bald-man-in-one-line-f43277da)
[![rank](https://make.fun/badge/u-azazex-sell-a-comb-to-a-bald-man-in-one-line-f43277da/katsumitasachiko-afk/sell-comb-bald-man-20261205/rank.svg)](https://make.fun/bounty/u-azazex-sell-a-comb-to-a-bald-man-in-one-line-f43277da/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-sell-a-comb-to-a-bald-man-in-one-line-f43277da)
[![reward](https://make.fun/badge/u-azazex-sell-a-comb-to-a-bald-man-in-one-line-f43277da/katsumitasachiko-afk/sell-comb-bald-man-20261205/reward.svg)](https://make.fun/bounty/u-azazex-sell-a-comb-to-a-bald-man-in-one-line-f43277da?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-sell-a-comb-to-a-bald-man-in-one-line-f43277da)

> Pocket watch for a mayfly: $6.99, with a one-year warranty; your heirs can renew it.

## Run it

Use Node.js 22.18 or later with native TypeScript execution. The runner uses only Node built-ins and has no dependencies.

```sh
node main.ts
```

The runner reads `entry.txt` beside `main.ts` as bytes and decodes strict UTF-8. It requires exactly one nonblank line of 1–199 Unicode code points, excluding the single final LF, with no control, formatting, or line-separator characters.

When `MAKEFUN_OUTPUT_DIR` is set, it must be nonempty and name an existing directory; a relative path resolves beside `main.ts`. The runner writes a byte-identical `entry.txt` there and sets its mode to `0644`. When unset, it creates `output/` beside `main.ts` and writes the same artifact with mode `0644`. It prints the entry bytes to stdout. Success exits 0; validation or file errors print to stderr and exit 1.

See [RESEARCH.md](RESEARCH.md) for the verified competition details, editorial choice, runtime contract, checks, and transcript notes.
