import { pathToRoot } from "../util/path"
import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "./types"
import LanguageSwitchConstructor from "./LanguageSwitch"
import DarkmodeConstructor from "./Darkmode"
import styles from "./styles/topbar.scss"

const LanguageSwitch = LanguageSwitchConstructor()
const Darkmode = DarkmodeConstructor()

// Fixed, full-width bar rendered outside the sidebar grid (see renderPage.tsx)
// so the theme toggle stays pinned to the top-right on every breakpoint,
// instead of living inside the left sidebar like default Quartz.
const TopBar: QuartzComponent = (props: QuartzComponentProps) => {
  const { cfg, fileData } = props
  const baseDir = pathToRoot(fileData.slug!)
  return (
    <div class="topbar">
      <a href={baseDir} class="topbar-logo">
        {cfg.pageTitle}
      </a>
      <div class="topbar-actions">
        <LanguageSwitch {...props} />
        <Darkmode {...props} />
      </div>
    </div>
  )
}

TopBar.css = [styles, LanguageSwitch.css, Darkmode.css].filter(Boolean) as string[]
TopBar.beforeDOMLoaded = Darkmode.beforeDOMLoaded

export default (() => TopBar) satisfies QuartzComponentConstructor
