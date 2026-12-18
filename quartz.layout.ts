import { PageLayout, SharedLayout } from "./quartz/cfg"
import * as Component from "./quartz/components"
import { learningOrderSort } from "./quartz/learningOrder"

const explorerSortFn = learningOrderSort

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
      component: Component.Breadcrumbs(),
      condition: (page) => page.fileData.slug !== "index",
    }),
    Component.ArticleTitle(),
    Component.ContentMeta(),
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
export const defaultListPageLayout: PageLayout = {
  beforeBody: [Component.Breadcrumbs(), Component.ArticleTitle(), Component.ContentMeta()],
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
