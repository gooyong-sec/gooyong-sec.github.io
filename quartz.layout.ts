import { PageLayout, SharedLayout } from "./quartz/cfg"
import * as Component from "./quartz/components"
import { learningOrderSort } from "./quartz/learningOrder"

const explorerSortFn = learningOrderSort

// Home pages (site root + per-language landing pages) show their own hero
// instead of the generic article header, so breadcrumbs/title/date-and-
// reading-time would just repeat "SshCurity" and metadata nobody asked for.
const isHomePage = (slug: string) => slug === "index" || slug === "ko/index" || slug === "en/index"

// components shared across all pages
export const sharedPageComponents: SharedLayout = {
  head: Component.Head(),
  header: [],
  afterBody: [
    Component.PageNavigation(),
    Component.ConditionalRender({
      component: Component.RecentNotes({
        title: "최근 글",
        limit: 5,
        showTags: false,
        // Only real Korean articles: drop index/listing pages (folder notes, the
        // site root, "(translation pending)" EN stubs all end in "/index"), the
        // privacy policy, and the about page.
        filter: (page) => {
          const slug = page.slug ?? ""
          return (
            slug.startsWith("ko/") &&
            !slug.endsWith("/index") &&
            slug !== "ko/privacy-policy" &&
            slug !== "ko/about"
          )
        },
      }),
      condition: (page) => page.fileData.slug === "index" || page.fileData.slug === "ko/index",
    }),
  ],
  footer: Component.Footer({ links: {} }),
}

// components for pages that display a single page (e.g. a single note)
export const defaultContentPageLayout: PageLayout = {
  beforeBody: [
    Component.ConditionalRender({
      component: Component.HomeHeading(),
      condition: (page) => isHomePage(page.fileData.slug ?? ""),
    }),
    Component.ConditionalRender({
      component: Component.Breadcrumbs(),
      condition: (page) => !isHomePage(page.fileData.slug ?? ""),
    }),
    Component.ConditionalRender({
      component: Component.ArticleTitle(),
      condition: (page) => !isHomePage(page.fileData.slug ?? ""),
    }),
    Component.ConditionalRender({
      component: Component.ContentMeta(),
      condition: (page) => !isHomePage(page.fileData.slug ?? ""),
    }),
    Component.TagList(),
    Component.MobileOnly(Component.TableOfContents({ layout: "legacy", defaultOpen: false })),
  ],
  left: [
    Component.PageTitle(),
    Component.SecurityIssuesLink(),
    Component.CvePocLink(),
    Component.MobileOnly(Component.Spacer()),
    Component.Flex({
      components: [
        {
          Component: Component.Search(),
          grow: true,
        },
        { Component: Component.ReaderMode() },
      ],
    }),
    Component.Explorer({ sortFn: explorerSortFn }),
    Component.SidebarTags(),
  ],
  right: [
    Component.DesktopOnly(Component.TableOfContents()),
    Component.Graph(),
    Component.Backlinks(),
  ],
}

// components for pages that display lists of pages  (e.g. tags or folders)
//
// The ko/ and en/ language folders have a real content/<lang>/index.md, so
// FolderPage (not ContentPage) renders their landing page through this
// layout - the same isHomePage components-to-hide logic as
// defaultContentPageLayout has to be repeated here or those two pages keep
// the generic "SshCurity" article-title/breadcrumbs/reading-time header.
export const defaultListPageLayout: PageLayout = {
  beforeBody: [
    Component.ConditionalRender({
      component: Component.HomeHeading(),
      condition: (page) => isHomePage(page.fileData.slug ?? ""),
    }),
    Component.ConditionalRender({
      component: Component.Breadcrumbs(),
      condition: (page) => !isHomePage(page.fileData.slug ?? ""),
    }),
    Component.ConditionalRender({
      component: Component.ArticleTitle(),
      condition: (page) => !isHomePage(page.fileData.slug ?? ""),
    }),
    Component.ConditionalRender({
      component: Component.ContentMeta(),
      condition: (page) => !isHomePage(page.fileData.slug ?? ""),
    }),
  ],
  left: [
    Component.PageTitle(),
    Component.SecurityIssuesLink(),
    Component.CvePocLink(),
    Component.MobileOnly(Component.Spacer()),
    Component.Flex({
      components: [
        {
          Component: Component.Search(),
          grow: true,
        },
      ],
    }),
    Component.Explorer({ sortFn: explorerSortFn }),
    Component.SidebarTags(),
  ],
  right: [],
}
