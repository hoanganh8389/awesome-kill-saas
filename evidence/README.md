# Evidence

- `runs/<case-id>/` holds sanitized artifacts of one recorded run, referenced by its case file with a sha256 each. CI fails if a file is missing or changed. `.gitattributes` keeps these bytes as committed (`-text`).
- `harness/` holds acceptance checks that drive **published upstream tools**. They contain no business logic of their own:
  - `h2a-persistence.mjs` runs `@bizcity/html-to-anything@0.3.0` on the upstream example page and drives Microsoft Edge (through `playwright-core`, installed separately) to add an item, kill and restart the server, and read the item back. v1 had a check bug (recorded as a failed case); v2 is current.
  - `s2a-run.sh` + `s2a-quotation-230.test.ts` clone screenshot-to-anything at the pinned commit, run its example app tests on a throwaway Postgres 16 container, and add the pre-declared 230 / discount / restart checks through the app's own HTTP routes.

This is not a second evidence authority. Formal benchmark runs belong in [opensilk-benchmarks](https://github.com/hoanganh8389/opensilk-benchmarks), and Open Library / Evidence Ledger records stay in their own repositories. A case may link to them by run id.
