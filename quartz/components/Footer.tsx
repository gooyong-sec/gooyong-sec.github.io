import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "./types"
import style from "./styles/footer.scss"
import { version } from "../../package.json"
import { i18n } from "../i18n"
import { currentLang, pageLocale } from "../util/i18nRouting"

interface Options {
  links: Record<string, string>
}

export default ((opts?: Options) => {
  const Footer: QuartzComponent = ({ displayClass, cfg, fileData }: QuartzComponentProps) => {
    const year = new Date().getFullYear()
    const lang = (fileData.slug ? currentLang(fileData.slug) : undefined) ?? "ko"
    const locale = pageLocale(lang, cfg.locale)
    const links = {
      [lang === "en" ? "About" : "소개"]: `/${lang}/about`,
      [lang === "en" ? "Privacy Policy" : "개인정보처리방침"]: `/${lang}/privacy-policy`,
      ...(opts?.links ?? {}),
    }
    return (
      <footer class={`${displayClass ?? ""}`}>
        <p>
          {i18n(locale).components.footer.createdWith}{" "}
          <a href="https://quartz.jzhao.xyz/">Quartz v{version}</a> © {year}
        </p>
        {Object.keys(links).length > 0 && (
          <ul>
            {Object.entries(links).map(([text, link]) => (
              <li>
                <a href={link}>{text}</a>
              </li>
            ))}
          </ul>
        )}
      </footer>
    )
  }

  Footer.css = style
  return Footer
}) satisfies QuartzComponentConstructor
