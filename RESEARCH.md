# Research: Sell a Comb to a Bald Man in One Line

Research and verification preceded the first repository file write. The selected sales line is original to this entry and follows the published judge brief.

## Sources

- Local competition requirements: `/home/hatch/workspace/makefun/sell-comb-bald-man-20261205-work/refs/requirements.json`.
- Local full rules and judge brief: `/home/hatch/workspace/makefun/sell-comb-bald-man-20261205-work/refs/rules-full.txt`.
- Public competition endpoint, fetched without credentials: `https://make.fun/api/competitions/u-azazex-sell-a-comb-to-a-bald-man-in-one-line-f43277da`.
- Public performance leaderboard endpoints, fetched without credentials: `https://make.fun/api/competitions/u-kreutzx-one-line-only-the-late-for-work-excuse-83242b40/leaderboard?view=performance` and `https://make.fun/api/competitions/u-coral-puffin-64-5894-one-brutally-honest-sentence-c9fedea1/leaderboard?view=performance`.
- Structural references: `brutally-honest-sentence-20261204/main.ts`, `README.md`, `LICENSE`, and `RESEARCH.md`; `late-work-excuse-20261205/main.ts` and `README.md` were also present and reviewed. Only structural patterns were used.

## Competition and timing

- Slug: `u-azazex-sell-a-comb-to-a-bald-man-in-one-line-f43277da`.
- Title: **Sell a Comb to a Bald Man in One Line**.
- Harness: `program/v1`; entry runtime: Node.js 22.
- Requirements and live endpoint agree: the competition is `open`, is accepting submissions, and closes at `2026-12-05T14:00:00.000Z` (21:00 WIB on 5 December 2026).
- Entry fee: `$0.00` (`entryFeeUsd` is null and `entryFeesUsd` is `0.00`); entry is free.
- Gate: UTF-8 text of 1–199 characters, not only whitespace. The published scorer rule and local full rules agree.
- Total prizes: `$2.00` across 10 paid places; first place pays `$0.62`.
- Blind rounds are on. The live endpoint reports scores withheld; the three round cutoffs are `2026-12-04T07:29:02.000Z`, `2026-12-04T22:44:31.000Z`, and the final cutoff at `2026-12-05T14:00:00.000Z`.
- Verification was performed at `2026-12-04T19:54Z`. The public competition response matched the local slug, title, status, harness, deadline, fee, gate, total reward, paid-place count, blind-round schedule, and complete rules text; no disagreement was found.

## Judge brief and editorial choice

The brief prioritizes an on-subject absurd sales pitch, then conviction (name the item and give a price, reason, or actionable nudge), comic timing with the mismatch played straight and the laugh at the end, originality, and economy. The offer must be directed at someone who least needs the product.

The line is:

> Pocket watch for a mayfly: $6.99, with a one-year warranty; your heirs can renew it.

It contains **84 Unicode code points** (excluding its final LF). A mayfly's famously brief adult life makes a pocket watch and year-long warranty an incongruous but clearly named offer. The closing reference to heirs carries the deadpan joke. It is a fresh product/customer pairing and does not retell the comb-and-bald-man example.

The two suggested public leaderboards returned no visible entry rows (`entries` was empty); both performance responses marked metrics withheld during blind rounds. Therefore no top entry titles or scores/rates were exposed, and no shared top-title length, shape, or tone can be established from those boards. The judge brief itself informed the editorial choice above. No entry content was requested or fetched.

## Runtime and artifact contract

`main.ts` uses Node built-ins only and resolves `entry.txt` and the default `output/` beside the script through `import.meta.url`, independent of the current working directory. It reads the entry as bytes and decodes strict UTF-8 (`fatal: true`, `ignoreBOM: true`); requires exactly one final LF, one nonblank line of 1–199 Unicode code points, and rejects control, formatting, and Unicode line/paragraph separator characters.

When `MAKEFUN_OUTPUT_DIR` is set, it must be nonempty and identify an existing directory. A relative value resolves beside the script. The runner writes the original bytes to `entry.txt` in that directory, sets the file mode to `0644`, and prints the same bytes to stdout. If unset, it creates `output/` beside the script and writes the same artifact with mode `0644`. Success exits 0; validation and file errors print to stderr and exit 1.

## Deliverables and checks

The repository contains the six requested deliverables: `entry.txt`, `main.ts`, `README.md`, `.makefun/owner.json`, `LICENSE`, and `RESEARCH.md`. The README carries the live competition, rank, and reward badge URL patterns for the requested account and repository. The MIT license names `katsumitasachiko-afk` and 2026. The owner claim contains the supplied wallet.

Local checks passed with Node.js `v24.22.1`:

- From cwd `/`, a fresh temporary `MAKEFUN_OUTPUT_DIR` produced exit code `0`; `stat -c %a` reported `644`, and `cmp` confirmed that both the output artifact and stdout were byte-identical to `entry.txt`.
- From cwd `/tmp` with `MAKEFUN_OUTPUT_DIR` unset, the runner produced exit code `0` and created `output/entry.txt` beside `main.ts`; `stat -c %a` reported `644`, and `cmp` confirmed both the artifact and stdout matched `entry.txt` byte for byte.
- The entry file has exactly one final LF, contains one valid line, and its **84 Unicode code points** (excluding that LF) fall within 1–199.

## Transcript notes

The research and entry were authored before any entry file was written. `main.ts` was initially added, then revised in a separate later `apply_patch` update that added the `chmodSync` import and call. This repository contains no fabricated transcript or transcript bundle; future transcript packaging should use the original harness records.
