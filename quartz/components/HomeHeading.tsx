import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "./types"

// Landing pages (site root, /ko/, /en/) show their own hero instead of the
// generic article header, so ArticleTitle/Breadcrumbs/ContentMeta are hidden
// there (see isHomePage in quartz.layout.ts) - but that leaves those pages
// with zero <h1>, which both screen readers and SEO expect one of. This
// renders the page's title as a real heading without changing how the page
// looks, the same visually-hidden technique spa.inline.ts already uses for
// its route-announcer live region.
const HomeHeading: QuartzComponent = ({ fileData, cfg }: QuartzComponentProps) => {
  const title = fileData.frontmatter?.title ?? cfg.pageTitle
  return <h1 class="visually-hidden">{title}</h1>
}

HomeHeading.css = `
h1.visually-hidden {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}
`

export default (() => HomeHeading) satisfies QuartzComponentConstructor
