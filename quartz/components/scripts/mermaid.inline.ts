import { registerEscapeHandler, removeAllChildren } from "./util"

interface Position {
  x: number
  y: number
}

class DiagramPanZoom {
  private isDragging = false
  private startPan: Position = { x: 0, y: 0 }
  private currentPan: Position = { x: 0, y: 0 }
  private scale = 1
  private readonly MIN_SCALE = 0.5
  private readonly MAX_SCALE = 3

  cleanups: (() => void)[] = []

  constructor(
    private container: HTMLElement,
    private content: HTMLElement,
  ) {
    this.setupEventListeners()
    this.setupNavigationControls()
    this.resetTransform()
  }

  private setupEventListeners() {
    // Mouse drag events
    const mouseDownHandler = this.onMouseDown.bind(this)
    const mouseMoveHandler = this.onMouseMove.bind(this)
    const mouseUpHandler = this.onMouseUp.bind(this)

    // Touch drag events
    const touchStartHandler = this.onTouchStart.bind(this)
    const touchMoveHandler = this.onTouchMove.bind(this)
    const touchEndHandler = this.onTouchEnd.bind(this)

    const resizeHandler = this.resetTransform.bind(this)

    this.container.addEventListener("mousedown", mouseDownHandler)
    document.addEventListener("mousemove", mouseMoveHandler)
    document.addEventListener("mouseup", mouseUpHandler)

    this.container.addEventListener("touchstart", touchStartHandler, { passive: false })
    document.addEventListener("touchmove", touchMoveHandler, { passive: false })
    document.addEventListener("touchend", touchEndHandler)

    window.addEventListener("resize", resizeHandler)

    this.cleanups.push(
      () => this.container.removeEventListener("mousedown", mouseDownHandler),
      () => document.removeEventListener("mousemove", mouseMoveHandler),
      () => document.removeEventListener("mouseup", mouseUpHandler),
      () => this.container.removeEventListener("touchstart", touchStartHandler),
      () => document.removeEventListener("touchmove", touchMoveHandler),
      () => document.removeEventListener("touchend", touchEndHandler),
      () => window.removeEventListener("resize", resizeHandler),
    )
  }

  cleanup() {
    for (const cleanup of this.cleanups) {
      cleanup()
    }
  }

  private setupNavigationControls() {
    const controls = document.createElement("div")
    controls.className = "mermaid-controls"

    // Zoom controls
    const zoomIn = this.createButton("+", () => this.zoom(0.1))
    const zoomOut = this.createButton("-", () => this.zoom(-0.1))
    const resetBtn = this.createButton("Reset", () => this.resetTransform())

    controls.appendChild(zoomOut)
    controls.appendChild(resetBtn)
    controls.appendChild(zoomIn)

    this.container.appendChild(controls)
  }

  private createButton(text: string, onClick: () => void): HTMLButtonElement {
    const button = document.createElement("button")
    button.textContent = text
    button.className = "mermaid-control-button"
    button.addEventListener("click", onClick)
    window.addCleanup(() => button.removeEventListener("click", onClick))
    return button
  }

  private onMouseDown(e: MouseEvent) {
    if (e.button !== 0) return // Only handle left click
    this.isDragging = true
    this.startPan = { x: e.clientX - this.currentPan.x, y: e.clientY - this.currentPan.y }
    this.container.style.cursor = "grabbing"
  }

  private onMouseMove(e: MouseEvent) {
    if (!this.isDragging) return
    e.preventDefault()

    this.currentPan = {
      x: e.clientX - this.startPan.x,
      y: e.clientY - this.startPan.y,
    }

    this.updateTransform()
  }

  private onMouseUp() {
    this.isDragging = false
    this.container.style.cursor = "grab"
  }

  private onTouchStart(e: TouchEvent) {
    if (e.touches.length !== 1) return
    this.isDragging = true
    const touch = e.touches[0]
    this.startPan = { x: touch.clientX - this.currentPan.x, y: touch.clientY - this.currentPan.y }
  }

  private onTouchMove(e: TouchEvent) {
    if (!this.isDragging || e.touches.length !== 1) return
    e.preventDefault() // Prevent scrolling

    const touch = e.touches[0]
    this.currentPan = {
      x: touch.clientX - this.startPan.x,
      y: touch.clientY - this.startPan.y,
    }

    this.updateTransform()
  }

  private onTouchEnd() {
    this.isDragging = false
  }

  private zoom(delta: number) {
    const newScale = Math.min(Math.max(this.scale + delta, this.MIN_SCALE), this.MAX_SCALE)

    // Zoom around center
    const rect = this.content.getBoundingClientRect()
    const centerX = rect.width / 2
    const centerY = rect.height / 2

    const scaleDiff = newScale - this.scale
    this.currentPan.x -= centerX * scaleDiff
    this.currentPan.y -= centerY * scaleDiff

    this.scale = newScale
    this.updateTransform()
  }

  private updateTransform() {
    this.content.style.transform = `translate(${this.currentPan.x}px, ${this.currentPan.y}px) scale(${this.scale})`
  }

  private resetTransform() {
    const svg = this.content.querySelector("svg")!
    const rect = svg.getBoundingClientRect()
    const width = rect.width / this.scale
    const height = rect.height / this.scale

    this.scale = 1
    this.currentPan = {
      x: (this.container.clientWidth - width) / 2,
      y: (this.container.clientHeight - height) / 2,
    }
    this.updateTransform()
  }
}

const cssVars = [
  "--secondary",
  "--tertiary",
  "--gray",
  "--light",
  "--lightgray",
  "--highlight",
  "--dark",
  "--darkgray",
  "--codeBg",
  "--bodyFont",
] as const

// Mix two #rrggbb colors; t=0 -> a, t=1 -> b. Lets one formula derive tints for light and dark themes.
// CSS minification can shorten a theme color like #ffffff to #fff, so expand #rgb to #rrggbb
// first - the bare 4-char form otherwise reads past the string end into NaN (e.g. "#e11aNaN"),
// which mermaid.initialize() then rejects outright, breaking every diagram in that theme. A
// theme color isn't expected to ever be rgb()/a named color/anything else non-hex, but if one
// ever is, skip mixing instead of repeating the same NaN crash on a format this can't parse.
function mix(a: string, b: string, t: number): string {
  const expand = (h: string) => {
    const s = h.trim()
    return s.length === 4 ? "#" + [...s.slice(1)].map((c) => c + c).join("") : s
  }
  const [ea, eb] = [expand(a), expand(b)]
  const hexColor = /^#[0-9a-fA-F]{6,8}$/
  if (!hexColor.test(ea) || !hexColor.test(eb)) return a
  const p = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16))
  const [x, y] = [p(ea), p(eb)]
  return (
    "#" +
    x
      .map((v, i) =>
        Math.round(v + (y[i] - v) * t)
          .toString(16)
          .padStart(2, "0"),
      )
      .join("")
  )
}

// Semantic tint by marker emoji in the label: 🚨 risk, 🛡️/✅ safe, ⚠️ caution.
const SEMANTIC: [RegExp, string][] = [
  [/🚨/, "#d1495b"],
  [/🛡️|✅/, "#2a9d8f"],
  [/⚠️/, "#e09f3e"],
]

function tintSemantic(svg: SVGElement, bg: string) {
  const paint = (shapes: NodeListOf<SVGElement>, hue: string, fillT: number) => {
    for (const s of shapes) {
      s.style.setProperty("fill", mix(bg, hue, fillT), "important")
      s.style.setProperty("stroke", mix(bg, hue, 0.75), "important")
    }
  }
  for (const el of svg.querySelectorAll<SVGElement>(".node, .cluster")) {
    const label = el.querySelector(".nodeLabel, .cluster-label, .label")?.textContent ?? ""
    const hit = SEMANTIC.find(([re]) => re.test(label))
    if (!hit) continue
    const isCluster = el.classList.contains("cluster")
    paint(
      el.querySelectorAll(isCluster ? ":scope > rect" : "rect, polygon, circle, path.basic"),
      hit[1],
      isCluster ? 0.06 : 0.14,
    )
  }
}

// mermaid is vendored under /static/vendor/mermaid/ and loaded same-origin, but the fetch can
// still fail (e.g. a broken deploy, an ad/script blocker). Show a clear notice instead of
// leaving raw diagram source text on the page when that happens.
function showMermaidLoadError(nodes: NodeListOf<HTMLElement>) {
  for (const node of nodes) {
    const pre = node.parentElement as HTMLPreElement
    if (!pre || pre.previousElementSibling?.classList.contains("mermaid-load-error")) continue
    const notice = document.createElement("div")
    notice.className = "mermaid-load-error"
    notice.textContent =
      "⚠️ 다이어그램을 불러오지 못했습니다 (렌더링 스크립트 로드 실패). 아래는 원본 다이어그램 코드입니다."
    pre.before(notice)
  }
}

// mermaid is loaded from this site's own /static/vendor/mermaid/ (vendored, same-origin - no
// cdnjs.cloudflare.com dependency) instead of a CDN. This import() only pulls in the entry
// module and the ~17 files/~500KiB it imports statically (mermaid core, no diagram renderers);
// mermaid.run() below separately (and without this timeout) dynamically imports just the
// renderer for whatever diagram type the page actually uses - this site only ever has
// flowchart/sequenceDiagram diagrams, so that's one more small chunk, not the full ~2.6MiB
// vendor payload. A single merged bundle was tried instead (one request, no per-type lazy
// loading) but that forces the whole ~2.6MiB/~740KiB-gzip payload through this same 9s budget,
// which is *more* likely to time out on a slow link than the many-small-files baseline it was
// meant to fix (see docs/vendoring-mermaid.md) - esbuild's own code splitting (still vendored
// as many files) keeps the required-before-render path small instead. A stalled fetch (e.g. a
// flaky connection) can still leave the dynamic import pending forever, so nothing ever shows
// the fallback notice - race it against a bounded wait instead.
function withTimeout<T>(promise: Promise<T>, ms: number): Promise<T> {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error(`mermaid: import timed out after ${ms}ms`)), ms)
    promise.then(
      (v) => {
        clearTimeout(timer)
        resolve(v)
      },
      (e) => {
        clearTimeout(timer)
        reject(e)
      },
    )
  })
}

let mermaidImport = undefined
document.addEventListener("nav", async () => {
  const center = document.querySelector(".center") as HTMLElement
  const nodes = center.querySelectorAll("code.mermaid") as NodeListOf<HTMLElement>
  if (nodes.length === 0) return

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  let mermaid: any
  try {
    // Built through a non-literal expression on purpose: the site's esbuild step bundles this
    // script and would otherwise try to resolve a literal import() path against the filesystem
    // at build time (and fail, since this path only exists once copied into public/). Keeping
    // it as a runtime-computed string leaves the dynamic import alone for the browser to
    // resolve against the page's own origin instead.
    const mermaidModuleUrl = new URL("/static/vendor/mermaid/mermaid.esm.min.mjs", location.origin)
      .href
    mermaidImport ||= await withTimeout(
      import(/* @vite-ignore */ /* webpackIgnore: true */ mermaidModuleUrl),
      9000,
    )
    mermaid = mermaidImport.default
  } catch (err) {
    console.error("mermaid: failed to load", err)
    showMermaidLoadError(nodes)
    return
  }

  // textContent, not innerText: innerText reflects rendered layout, so it reads back empty
  // for a diagram sitting inside a collapsed <details> (display:none has no rendered text) -
  // themechange's re-render below would then overwrite the node with that empty string and
  // fail to re-parse it. textContent returns the real source regardless of visibility.
  const textMapping: WeakMap<HTMLElement, string> = new WeakMap()
  for (const node of nodes) {
    textMapping.set(node, node.textContent ?? "")
  }

  async function renderMermaid() {
    // de-init any other diagrams
    for (const node of nodes) {
      node.removeAttribute("data-processed")
      const oldText = textMapping.get(node)
      if (oldText) {
        node.innerHTML = oldText
      }
    }

    const computedStyleMap = cssVars.reduce(
      (acc, key) => {
        acc[key] = window.getComputedStyle(document.documentElement).getPropertyValue(key)
        return acc
      },
      {} as Record<(typeof cssVars)[number], string>,
    )

    const darkMode = document.documentElement.getAttribute("saved-theme") === "dark"
    const c = computedStyleMap
    const bg = c["--light"].trim()
    const accent = c["--secondary"].trim()
    const sage = c["--tertiary"].trim()
    const text = c["--dark"].trim()
    const darkgray = c["--darkgray"].trim()
    const lightgray = c["--lightgray"].trim()
    // The code block behind the diagram (`pre`) uses --codeBg, not --light/--dark -
    // node fill needs to contrast against *that* canvas, not the page background,
    // or a near-white/near-black fill lands almost on top of an equally pale/dark
    // --codeBg and nodes nearly vanish into it. Edge labels do the opposite: blend
    // toward --codeBg (via the badge border below) instead of standing out as a
    // stray solid rectangle.
    const canvasBg = c["--codeBg"].trim()
    const nodeFill = darkMode ? mix(lightgray, accent, 0.15) : bg
    const nodeBorder = accent
    const lineColor = mix(bg, darkgray, 0.85)
    mermaid.initialize({
      startOnLoad: false,
      securityLevel: "loose",
      theme: "base",
      themeVariables: {
        darkMode,
        background: bg,
        fontFamily: `${c["--bodyFont"]}, "Pretendard", "Apple SD Gothic Neo", "Malgun Gothic", sans-serif`,
        fontSize: "15px",
        primaryColor: nodeFill,
        primaryTextColor: text,
        primaryBorderColor: nodeBorder,
        secondaryColor: mix(bg, sage, 0.12),
        tertiaryColor: mix(bg, accent, 0.04),
        lineColor,
        textColor: text,
        clusterBkg: mix(bg, sage, darkMode ? 0.1 : 0.06),
        clusterBorder: mix(bg, sage, 0.5),
        titleColor: mix(text, accent, 0.35),
        edgeLabelBackground: canvasBg,
        nodeTextColor: text,
        actorBkg: nodeFill,
        actorBorder: nodeBorder,
        actorTextColor: text,
        actorLineColor: mix(bg, darkgray, 0.5),
        signalColor: lineColor,
        signalTextColor: text,
        labelBoxBkgColor: nodeFill,
        labelBoxBorderColor: nodeBorder,
        noteBkgColor: mix(bg, "#e09f3e", darkMode ? 0.18 : 0.12),
        noteBorderColor: mix(bg, "#e09f3e", 0.6),
        noteTextColor: text,
        activationBkgColor: mix(bg, accent, 0.15),
        activationBorderColor: nodeBorder,
      },
      flowchart: {
        padding: 14,
        nodeSpacing: 32,
        rankSpacing: 36,
        htmlLabels: true,
        // Default is 0 - without it, a subgraph's title sits flush against (and
        // gets visually clipped by) the first node inside it.
        subGraphTitleMargin: { top: 26, bottom: 10 },
      },
      sequence: {
        boxMargin: 10,
        messageMargin: 40,
        wrap: true,
      },
    })

    try {
      await mermaid.run({ nodes })
    } catch (err) {
      console.error("mermaid: failed to render diagram", err)
      showMermaidLoadError(nodes)
      return
    }
    for (const node of nodes) {
      const svg = node.querySelector("svg")
      if (svg) tintSemantic(svg, bg)
    }
  }

  await renderMermaid()
  document.addEventListener("themechange", renderMermaid)
  window.addCleanup(() => document.removeEventListener("themechange", renderMermaid))

  for (let i = 0; i < nodes.length; i++) {
    const codeBlock = nodes[i] as HTMLElement
    const pre = codeBlock.parentElement as HTMLPreElement
    const clipboardBtn = pre.querySelector(".clipboard-button") as HTMLButtonElement
    const expandBtn = pre.querySelector(".expand-button") as HTMLButtonElement

    const clipboardStyle = window.getComputedStyle(clipboardBtn)
    const clipboardWidth =
      clipboardBtn.offsetWidth +
      parseFloat(clipboardStyle.marginLeft || "0") +
      parseFloat(clipboardStyle.marginRight || "0")

    // Set expand button position
    expandBtn.style.right = `calc(${clipboardWidth}px + 0.3rem)`
    pre.prepend(expandBtn)

    // query popup container
    const popupContainer = pre.querySelector("#mermaid-container") as HTMLElement
    if (!popupContainer) return

    let panZoom: DiagramPanZoom | null = null
    function showMermaid() {
      const container = popupContainer.querySelector("#mermaid-space") as HTMLElement
      const content = popupContainer.querySelector(".mermaid-content") as HTMLElement
      if (!content) return
      removeAllChildren(content)

      // Clone the mermaid content
      const mermaidContent = codeBlock.querySelector("svg")!.cloneNode(true) as SVGElement
      content.appendChild(mermaidContent)

      // Show container
      popupContainer.classList.add("active")
      container.style.cursor = "grab"

      // Initialize pan-zoom after showing the popup
      panZoom = new DiagramPanZoom(container, content)
    }

    function hideMermaid() {
      popupContainer.classList.remove("active")
      panZoom?.cleanup()
      panZoom = null
    }

    expandBtn.addEventListener("click", showMermaid)
    registerEscapeHandler(popupContainer, hideMermaid)

    window.addCleanup(() => {
      panZoom?.cleanup()
      expandBtn.removeEventListener("click", showMermaid)
    })
  }
})
