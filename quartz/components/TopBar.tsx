import { pathToRoot } from "../util/path"
import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "./types"
import LanguageSwitchConstructor from "./LanguageSwitch"
import DarkmodeConstructor from "./Darkmode"
import SearchConstructor from "./Search"
import ReaderModeConstructor from "./ReaderMode"
import { currentLang } from "../util/i18nRouting"
import { concatenateResources } from "../util/resources"
import styles from "./styles/topbar.scss"
// @ts-ignore
import topBarScript from "./scripts/topbar.inline"

const LanguageSwitch = LanguageSwitchConstructor()
const Darkmode = DarkmodeConstructor()
const Search = SearchConstructor()
const ReaderMode = ReaderModeConstructor()

// Fixed, full-width bar rendered outside the sidebar grid (see renderPage.tsx):
// logo + nav links + search/language/theme actions in a single row on desktop
// and tablet. On mobile the nav drops to its own full-width second row (see
// topbar.scss) since there isn't enough width for all three nav links plus
// the action icons on one line; --topbar-height is bumped accordingly for
// that breakpoint so the page-offset math below still lines up.
const TopBar: QuartzComponent = (props: QuartzComponentProps) => {
  const { cfg, fileData } = props
  const baseDir = pathToRoot(fileData.slug!)
  const lang = fileData.slug ? currentLang(fileData.slug) : undefined
  const navLangPrefix = lang === "en" ? "en" : "ko"
  const securityIssuesLabel = lang === "en" ? "Security Issues · ATT&CK Index" : "보안 이슈 · ATT&CK 정리"
  const cvePocLabel = lang === "en" ? "CVE · PoC Tracker" : "CVE · PoC 트래커"
  const aboutLabel = lang === "en" ? "About" : "소개"
  return (
    <div class="topbar">
      <a href={baseDir} class="topbar-logo">
        {cfg.pageTitle}
      </a>
      <nav class="topbar-nav">
        <a href="/security-issues/" data-router-ignore class="topbar-nav-link">
          {securityIssuesLabel}
        </a>
        <a href="/CVE-PoC/" data-router-ignore class="topbar-nav-link">
          {cvePocLabel}
        </a>
        <a href={`/${navLangPrefix}/about`} class="topbar-nav-link">
          {aboutLabel}
        </a>
      </nav>
      <div class="topbar-actions">
        <Search {...props} />
        <ReaderMode {...props} />
        <LanguageSwitch {...props} />
        <Darkmode {...props} />
      </div>
    </div>
  )
}

TopBar.css = [styles, LanguageSwitch.css, Darkmode.css, Search.css, ReaderMode.css].filter(
  Boolean,
) as string[]
TopBar.beforeDOMLoaded = concatenateResources(Darkmode.beforeDOMLoaded, ReaderMode.beforeDOMLoaded)
TopBar.afterDOMLoaded = concatenateResources(Search.afterDOMLoaded, topBarScript)

export default (() => TopBar) satisfies QuartzComponentConstructor
