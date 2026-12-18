import { FullSlug, resolveRelative } from "../util/path"
import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "./types"
import { classNames } from "../util/lang"
import { currentLang } from "../util/i18nRouting"

interface Options {
  title?: string
  limit: number
}

const defaultOptions: Options = {
  limit: 12,
}

export default ((userOpts?: Partial<Options>) => {
  const opts = { ...defaultOptions, ...userOpts }

  const SidebarTags: QuartzComponent = ({ fileData, allFiles, displayClass }: QuartzComponentProps) => {
    const counts = new Map<string, number>()
    for (const file of allFiles) {
      for (const tag of file.frontmatter?.tags ?? []) {
        counts.set(tag, (counts.get(tag) ?? 0) + 1)
      }
    }

    const topTags = [...counts.entries()]
      .sort(([aTag, a], [bTag, b]) => b - a || aTag.localeCompare(bTag))
      .slice(0, opts.limit)

    if (topTags.length === 0) return null

    const lang = fileData.slug ? currentLang(fileData.slug) : undefined
    const defaultTitle = lang === "en" ? "Top Tags" : "주요 태그"

    return (
      <div class={classNames(displayClass, "sidebar-tags")}>
        <h3>{opts.title ?? defaultTitle}</h3>
        <ul class="sidebar-tags-list">
          {topTags.map(([tag, count]) => {
            const linkDest = resolveRelative(fileData.slug!, `tags/${tag}` as FullSlug)
            return (
              <li>
                <a href={linkDest} class="internal tag-link">
                  {tag} <span class="tag-count">{count}</span>
                </a>
              </li>
            )
          })}
        </ul>
      </div>
    )
  }

  SidebarTags.css = `
  .sidebar-tags h3 {
    margin: 0 0 0.5rem 0;
    font-size: 0.9rem;
    color: var(--darkgray);
  }
  .sidebar-tags-list {
    list-style: none;
    display: flex;
    flex-wrap: wrap;
    gap: 0.3rem;
    padding-left: 0;
    margin: 0 0 1rem 0;
  }
  .sidebar-tags-list a.tag-link {
    display: block;
    border-radius: 8px;
    background-color: var(--highlight);
    border: 1px solid var(--lightgray);
    color: var(--darkgray) !important;
    padding: 0.15rem 0.4rem;
    font-size: 0.75rem;
  }
  .sidebar-tags-list a.tag-link:hover {
    color: var(--secondary) !important;
    border-color: var(--secondary);
  }
  .sidebar-tags-list .tag-count {
    color: var(--gray);
  }
  `

  return SidebarTags
}) satisfies QuartzComponentConstructor
