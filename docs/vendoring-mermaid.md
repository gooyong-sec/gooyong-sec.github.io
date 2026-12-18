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
- **Contents**: `mermaid.esm.min.mjs` + `LICENSE`. The upstream tarball's 65
  files (entry + 63 content-hashed chunks under `chunks/mermaid.esm.min/`,
  2.4 MiB total) were bundled into this single file with esbuild (already a
  quartz devDependency, see below) — the entry module statically imports ~15
  chunks and mermaid.run() dynamically imports a diagram-type chunk per
  diagram used, so a cold cache meant up to 65 separate HTTP round trips
  before the single-entry `import()` in `mermaid.inline.ts` resolved, which
  could exceed its 9s timeout and leave the diagram unrendered. Bundling
  collapses that to one request; `mermaid.inline.ts` only ever uses
  `.default`, which survives the bundle.

To update: download the new version's tarball from
`https://registry.npmjs.org/mermaid/-/mermaid-<version>.tgz`, verify its
hash against `npm view mermaid@<version> dist.integrity`, extract it, then
bundle its `dist/mermaid.esm.min.mjs` into a single file and drop it in
place of the vendored one:

```sh
node_modules/.bin/esbuild dist/mermaid.esm.min.mjs --bundle --format=esm --minify --outfile=quartz/static/vendor/mermaid/mermaid.esm.min.mjs
```

There is no `chunks/` directory anymore — delete it if it's still present
from an older version. Update the import path's version comment in
`mermaid.inline.ts` if one is kept.
