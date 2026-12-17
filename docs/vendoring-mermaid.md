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
- **Contents**: 65 files, 2.4 MiB total — the ESM entry
  (`mermaid.esm.min.mjs`) plus its 63 content-hashed chunk files under
  `chunks/mermaid.esm.min/`, plus `LICENSE`. Sourcemaps were excluded.

To update: download the new version's tarball from
`https://registry.npmjs.org/mermaid/-/mermaid-<version>.tgz`, verify its
hash against `npm view mermaid@<version> dist.integrity`, then replace
`mermaid.esm.min.mjs` and the `chunks/mermaid.esm.min/` directory with the
new tarball's `dist/mermaid.esm.min.mjs` and `dist/chunks/mermaid.esm.min/`
(dropping `.map` files), and update the import path's version comment in
`mermaid.inline.ts` if one is kept.
