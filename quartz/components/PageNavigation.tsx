import { learningOrderSort } from "../learningOrder"
import { resolveRelative, simplifySlug } from "../util/path"
import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "./types"
import { currentLang } from "../util/i18nRouting"
import style from "./styles/pageNavigation.scss"

const PageNavigation: QuartzComponent = ({ fileData, allFiles }: QuartzComponentProps) => {
  const lang = fileData.slug ? currentLang(fileData.slug) : undefined
  const navLabel = lang === "en" ? "Post navigation" : "글 탐색"
  const previousLabel = lang === "en" ? "Previous post" : "이전 글"
  const nextLabel = lang === "en" ? "Next post" : "다음 글"
  // A landing page (site root, /ko/, /en/) isn't a sequential "article", so it
  // shouldn't offer a prev/next pair - checked against the raw slug rather than
  // its simplified form, since simplifySlug only strips a trailing "index"
  // segment, not the slash before it ("ko/index" -> "ko/", not "ko"), which a
  // same-string comparison against "index" alone never actually caught.
  if (
    fileData.slug === "index" ||
    fileData.slug === "ko/index" ||
    fileData.slug === "en/index"
  )
    return null

  const currentSlug = fileData.slug ? simplifySlug(fileData.slug) : undefined
  if (!currentSlug) return null

  const pages = allFiles
    .filter((page) => page.slug && page.frontmatter?.title && page.slug !== "index")
    .sort((a, b) => {
      const aSlug = simplifySlug(a.slug!)
      const bSlug = simplifySlug(b.slug!)
      const folderDiff = learningOrderSort(
        { displayName: aSlug.split("/")[0], isFolder: true },
        { displayName: bSlug.split("/")[0], isFolder: true },
      )
      if (folderDiff !== 0) return folderDiff

      const titleDiff = learningOrderSort(
        { displayName: a.frontmatter!.title!, isFolder: false },
        { displayName: b.frontmatter!.title!, isFolder: false },
      )
      if (titleDiff !== 0) return titleDiff
      return aSlug.localeCompare(bSlug, undefined, { numeric: true, sensitivity: "base" })
    })

  const currentIndex = pages.findIndex((page) => simplifySlug(page.slug!) === currentSlug)
  if (currentIndex === -1) return null

  const previous = pages[currentIndex - 1]
  const next = pages[currentIndex + 1]
  if (!previous && !next) return null

  return (
    <nav class="page-navigation" aria-label={navLabel}>
      {previous && (
        <a
          class="page-navigation-link previous internal"
          href={resolveRelative(fileData.slug!, previous.slug!)}
          aria-label={`${previousLabel}: ${previous.frontmatter!.title}`}
        >
          <span class="page-navigation-direction">← {previousLabel}</span>
          <span>{previous.frontmatter!.title}</span>
        </a>
      )}
      {next && (
        <a
          class="page-navigation-link next internal"
          href={resolveRelative(fileData.slug!, next.slug!)}
          aria-label={`${nextLabel}: ${next.frontmatter!.title}`}
        >
          <span class="page-navigation-direction">{nextLabel} →</span>
          <span>{next.frontmatter!.title}</span>
        </a>
      )}
    </nav>
  )
}

PageNavigation.css = style

export default (() => PageNavigation) satisfies QuartzComponentConstructor
