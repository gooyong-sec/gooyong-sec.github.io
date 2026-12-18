import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "./types"
import { classNames } from "../util/lang"
import { currentLang, resolveAlternateSlug } from "../util/i18nRouting"
import { FullSlug, joinSegments, pathToRoot } from "../util/path"

const LanguageSwitch: QuartzComponent = ({
  fileData,
  allFiles,
  displayClass,
}: QuartzComponentProps) => {
  const slug = (fileData.slug ?? ("index" as FullSlug)) as FullSlug
  const lang = currentLang(slug)
  const baseDir = pathToRoot(slug)

  // Unlike hreflang (which should omit an alternate it isn't sure about), this switcher link
  // always needs somewhere to go - fall back to that language's home page when there's no
  // genuine translated counterpart for the current page yet.
  const koHref = lang ? (resolveAlternateSlug(slug, "ko", allFiles) ?? ("ko/" as FullSlug)) : ("ko/" as FullSlug)
  const enHref = lang ? (resolveAlternateSlug(slug, "en", allFiles) ?? ("en/" as FullSlug)) : ("en/" as FullSlug)

  return (
    <div class={classNames(displayClass, "lang-switch")}>
      <a href={joinSegments(baseDir, koHref)} class={lang === "ko" ? "lang-current" : ""}>
        KO
      </a>
      <span>·</span>
      <a href={joinSegments(baseDir, enHref)} class={lang === "en" ? "lang-current" : ""}>
        EN
      </a>
    </div>
  )
}

LanguageSwitch.css = `
.lang-switch {
  display: flex;
  align-items: center;
  gap: 0.3rem;
  font-size: 0.8rem;
  font-family: var(--bodyFont);
  color: var(--gray);
}
.lang-switch a {
  color: var(--gray);
  text-decoration: none;
  padding: 0.1rem 0.45rem;
  border-radius: 999px;
  border: 1px solid transparent;
}
.lang-switch a.lang-current {
  color: var(--secondary);
  font-weight: 600;
  border-color: var(--secondary);
}
.lang-switch a:hover {
  color: var(--secondary);
}
`

export default (() => LanguageSwitch) satisfies QuartzComponentConstructor
