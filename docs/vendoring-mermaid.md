# Vendored Mermaid bundle

`quartz/static/vendor/mermaid/` holds a vendored copy of mermaid's ESM-min
build, loaded by `quartz/components/scripts/mermaid.inline.ts` from the
site's own origin instead of cdnjs. Not an npm dependency (no entry in
`package.json`/lockfile) — fetched directly as an npm registry tarball.

- **Version**: `mermaid@11.4.0`
- **License**: MIT (Copyright 2014-2022 Knut Sveidqvist) — see the vendored
  `LICENSE` file alongside the bundle.
- **Integrity**: the downloaded tarball
  (`https://registry.npmjs.org/mermaid/-/mermaid-11.4.0.tgz`) was hashed
  locally and matched byte-for-byte against npm's published registry
  metadata (`npm view mermaid@11.4.0 dist.integrity` /
  `dist.shasum`) — sha512 `sha512-mxCfEYvADJqOiHfGpJXLs4/fAjHz448rH0pfY5fAoxiz70rQiDSzUUy4dNET2T08i46IVpjohPd6WWbzmRHiPA==`
  and sha1 `e510f45700ed4b31e1dc327b3a405ad9f6907ca3` both matched exactly.
- **Contents**: `mermaid.esm.min.mjs` + `chunks/` (63 files) + `LICENSE`,
  re-bundled from the upstream tarball's original 65 files (entry + 63
  content-hashed chunks under `chunks/mermaid.esm.min/`, 2.4 MiB total) with
  esbuild's own code splitting (`--splitting`, already a quartz
  devDependency, see below). This is **not** the upstream chunk layout
  byte-for-byte - esbuild re-split the same module graph, consolidating many
  of upstream's over-granular shared chunks - but it preserves the same
  load-time shape: the entry module's own `import()` in `mermaid.inline.ts`
  only has to wait for ~17 files / ~500 KiB (mermaid core, no diagram
  renderers) before it resolves; `mermaid.run()` then separately (and without
  that call's 9s timeout) dynamically imports just the renderer chunk for
  whatever diagram type the page actually uses (this site only ever has
  `flowchart`/`sequenceDiagram` diagrams - confirmed by grepping every
  ` ```mermaid ` block's first line across `content/`).

  An earlier attempt bundled everything (all 65 files, every diagram
  renderer) into one file with plain `--bundle` (no `--splitting`). That cut
  the request count to 1, but it also meant the *entire* ~2.6 MiB/~740 KiB-
  gzip payload - including renderers for diagram types this site never uses -
  had to finish inside the same 9s budget. Measured with Chrome DevTools
  network throttling against the previous many-small-files baseline (same
  page, 3 diagrams):

  | profile | before (many files) | single-bundle attempt | this fix (split, re-measured) |
  |---|---|---|---|
  | unrestricted | 1.35s | 1.14s | 2.2–2.5s (3 runs) |
  | 100ms RTT / 5 Mbps | 3.5s | 6.2s | 5.7s (1 run) |
  | 150ms RTT / 1.6 Mbps | 3.5→9.4s (succeeds) | **times out** | 3.0–10.2s (4 runs, all succeed) |
  | 400ms RTT / 0.8 Mbps | 19s (succeeds) | **times out** | 12.1–18.5s (3 runs, all succeed) |

  i.e. bundling everything into one request made the timeout *more* likely to
  fire on a slow link, not less - the real fix is keeping the required-before-
  render path small (code splitting), not minimizing file count at the cost
  of forcing unused diagram renderers through the same race. The "this fix"
  column resolves both tiers the single-bundle attempt timed out on, and
  roughly tracks the original many-files baseline's own timings.

  Caveat: the "before" and "single-bundle attempt" columns are the reviewer's
  own Chrome DevTools Protocol throttling numbers; the "this fix" column was
  measured with a hand-built Node `http` proxy (fixed per-request latency +
  paced chunked writes to cap bandwidth) fronting `quartz build --serve`,
  since no CDP-throttling tool was available in this environment - not
  literal CDP emulation, but the same added-latency/capped-bandwidth shape,
  and sufficient to show the architecture change (not just noise) accounts
  for the before/after difference.

To update: download the new version's tarball from
`https://registry.npmjs.org/mermaid/-/mermaid-<version>.tgz`, verify its
hash against `npm view mermaid@<version> dist.integrity`, extract it, then
re-split its `dist/mermaid.esm.min.mjs` and drop the result in place of the
vendored one:

```sh
node_modules/.bin/esbuild dist/mermaid.esm.min.mjs --bundle --splitting --format=esm --minify --outdir=quartz/static/vendor/mermaid --out-extension:.js=.mjs --chunk-names=chunks/[name]-[hash]
```

(esbuild version used: `0.27.7`, from this repo's `node_modules/.bin/esbuild
--version` - re-splitting is deterministic modulo esbuild's own version, but
isn't guaranteed byte-identical across esbuild versions.) Update the import
path's version comment in `mermaid.inline.ts` if one is kept. If mermaid adds
a diagram type this site starts using, no action is needed here - the loader
for it already exists in the entry module and is fetched lazily the first
time a page actually uses it.
