import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "./types"
import { classNames } from "../util/lang"
import { currentLang } from "../util/i18nRouting"

const SecurityIssuesLink: QuartzComponent = ({ displayClass, fileData }: QuartzComponentProps) => {
  const lang = fileData.slug ? currentLang(fileData.slug) : undefined
  return (
    <a
      href="/security-issues/"
      data-router-ignore
      class={classNames(displayClass, "security-issues-link")}
    >
      {lang === "en" ? "Security Issues · ATT&CK Index" : "보안 이슈 · ATT&CK 정리"}
    </a>
  )
}

SecurityIssuesLink.css = `
a.security-issues-link,
a.security-issues-link.internal {
  display: block;
  margin: 0.5rem 0 1rem 0;
  padding: 0.3rem 0 0.3rem 0.6rem !important;
  background: none !important;
  border: none;
  border-left: 3px solid var(--gray);
  color: var(--darkgray) !important;
  font-size: 0.95rem;
  font-weight: 700;
  text-decoration: none;
  line-height: 1.3;
}

a.security-issues-link:hover,
a.security-issues-link.internal:hover {
  color: var(--secondary) !important;
  border-left-color: var(--secondary);
}

@media (max-width: 800px) {
  a.security-issues-link,
  a.security-issues-link.internal {
    display: inline-block;
    margin: 0.3rem 0.2rem;
    padding: 0.2rem 0.55rem !important;
    background: var(--highlight) !important;
    border: 1px solid var(--lightgray);
    border-radius: 999px;
    font-size: 0.78rem;
    white-space: nowrap;
    box-sizing: border-box;
    max-width: 100%;
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  a.security-issues-link:hover,
  a.security-issues-link.internal:hover {
    border-color: var(--secondary);
  }
}
`

export default (() => SecurityIssuesLink) satisfies QuartzComponentConstructor
