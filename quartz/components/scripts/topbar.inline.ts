// --topbar-height drives body padding and the sticky-sidebar offset (see
// topbar.scss / base.scss). It wraps onto two rows on mobile, and the exact
// height depends on font metrics/label length, so measure the real rendered
// bar instead of hardcoding a number that would drift out of sync.
function setupTopBar() {
  const topbar = document.querySelector(".topbar") as HTMLElement | null
  if (!topbar) return

  const syncHeight = () => {
    document.documentElement.style.setProperty("--topbar-height", `${topbar.offsetHeight}px`)
  }
  syncHeight()

  const observer = new ResizeObserver(syncHeight)
  observer.observe(topbar)
  window.addCleanup(() => observer.disconnect())
}

document.addEventListener("nav", setupTopBar)
