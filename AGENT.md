# AGENT.md — boost-x-daily-20261217-2000

- Pool: the newest @makefunai posts at or above the kit's floor post for this round (see kit RULES.txt for the exact floor).
- For each pool post: quote it from @hamsetya and LIKE the pool post itself.
- Each quote post must include @makefunai and its own distinct play code from the kit route; keep drafts ≤280 characters with disjoint core wording.
- `POSTS.json` currently holds a placeholder URL only. It MUST be replaced with Ham's real quote-post links before submitting — never submit the placeholder.
- Entries close 2026-12-18T20:00Z (03:00 WIB, 19 Dec).
- `main.ts` validates `POSTS.json` (1–4 unique X status URLs) and writes canonical `posts.json` to the output dir. Stdlib only, deterministic.
