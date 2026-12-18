---
title: SshCurity
---

<!-- No-JS fallback: GitHub Pages serves this file as-is, so a plain meta refresh is
     the only redirect a crawler or scriptless browser will ever see. Wrapped in
     <noscript> so it never runs for JS-enabled visitors (browsers schedule a meta
     refresh at parse time and do not un-schedule it just because a later script
     removes the tag, so this can't be done as a plain <meta> cancelled by the script
     below) -- this keeps the JS redirect and its "nolang" escape hatch fully in
     control whenever JS is available. The URL is relative ("ko/", not "/ko/") so
     this keeps working if the site ever moves under a subpath. -->

<noscript><meta http-equiv="refresh" content="0; url=ko/"></noscript>

<div style="text-align:center; padding: 3rem 1rem;">

## SshCurity

<p><a href="ko/">한국어로 계속하기 →</a></p>
<p><a href="en/">Continue in English →</a></p>

</div>

<script>
  // Default everyone to /ko/ for now: the English site is a structural skeleton only
  // (translation is phase 2), so auto-redirecting by browser language would send
  // English readers to mostly 'translation pending' stub pages. Visitors who want the
  // skeleton anyway can still use the 'Continue in English' link above.
  //
  // ponytail: no double-quote characters in this block. Quartz renders raw HTML
  // <script> bodies from markdown through hast-util-to-jsx-runtime -> preact-render-
  // to-string, and that pipeline HTML-entity-escapes text nodes (quotes included)
  // without a <script>/<style> raw-text exception, so a double-quoted string here
  // would be shipped to the browser as `&quot;` and fail as a syntax error. Single
  // quotes round-trip untouched. Upgrade path: a patch to hast-util-to-jsx-runtime
  // or preact-render-to-string, out of scope for a content fix.
  //
  // Wait for the SPA router's 'nav' event instead of running at parse time: Quartz
  // (enableSPA) morphs this page's content into the DOM on a client-side link click
  // (e.g. the Home breadcrumb from /ko/OSCP/<post>) without updating the address bar
  // first, so a relative location.replace('ko/') run immediately would resolve
  // against the PREVIOUS page's URL (-> /ko/OSCP/ko/, a 404). 'nav' only fires after
  // history.pushState, by which point location is correct for both a real full page
  // load and an SPA transition - every other interactive component script in this
  // codebase (e.g. mermaid.inline.ts) relies on the same event for the same reason.
  // One-shot: this page's own script node is discarded on the next navigation away,
  // but the listener closure is not, so it must remove itself or it would keep
  // reacting to unrelated future page changes.
  document.addEventListener('nav', function onNav() {
    document.removeEventListener('nav', onNav)
    if (!location.search.includes('nolang')) {
      location.replace('ko/')
    }
  })
</script>
