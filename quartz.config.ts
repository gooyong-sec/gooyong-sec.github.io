import { QuartzConfig } from "./quartz/cfg"
import * as Plugin from "./quartz/plugins"

/**
 * Quartz 4 Configuration
 *
 * See https://quartz.jzhao.xyz/configuration for more information.
 */
const config: QuartzConfig = {
  configuration: {
    pageTitle: "SshCurity",
    pageTitleSuffix: "",
    enableSPA: true,
    enablePopovers: true,
    analytics: null,
    locale: "ko-KR",
    baseUrl: "sshcurity.github.io",
    ignorePatterns: ["private", "templates", ".obsidian"],
    defaultDateType: "modified",
    theme: {
      fontOrigin: "googleFonts",
      cdnCaching: true,
      typography: {
        header: "Schibsted Grotesk",
        body: "Source Sans Pro",
        code: "IBM Plex Mono",
      },
      // Two named, owned palettes (see docs/theme-palettes.md for the WCAG AA
      // contrast table): "C" 화이트 모던 테크 (lightMode) and "B" 다크 엔지니어
      // (darkMode). Both feed Mermaid's runtime theme (mermaid.inline.ts reads
      // these same --light/--dark/--secondary/--tertiary vars), code blocks,
      // callouts and tables, so there is a single source of truth per theme.
      //
      // secondary/tertiary are intentionally one muted steel-blue hue, lighter
      // (tertiary) for hover in dark mode and darker for hover in light mode -
      // not two different colors - so "accent" never reads as two accents.
      // Previous neon cyan/green (dark) and brighter blue/teal (light) passed
      // contrast too, but high chroma at high contrast is what read as
      // "colorful"; highlight dropped the colored tint for a neutral gray one
      // for the same reason. See THEME_PALETTES.md for the recomputed ratios.
      // lightgray (chip/card/table/hr borders) was raised one notch darker/lighter
      // from its original #e3e7ec/#1c2530 - at ~1.24:1 against the page background
      // those borders fell far short of WCAG 1.4.11's non-text 3:1, so edges on
      // chips and cards (SidebarTags, TagList, CvePocLink/SecurityIssuesLink) were
      // nearly invisible. This only gets partway to 3:1 (~1.6:1): going further
      // would darken it into a visible gray box around every table and callout
      // sitewide. It's the improve-without-restyling-everything step the task
      // asked for, not a full AA/AAA fix.
      colors: {
        lightMode: {
          light: "#ffffff",
          lightgray: "#c7cedb",
          gray: "#636b7d",
          darkgray: "#475065",
          dark: "#1b2330",
          secondary: "#3d5f8f",
          tertiary: "#2b4468",
          highlight: "rgba(27, 35, 48, 0.06)",
          textHighlight: "#bfdbfe99",
        },
        darkMode: {
          light: "#0b0f14",
          lightgray: "#2a3747",
          gray: "#7e8fa3",
          darkgray: "#aab4c0",
          dark: "#e6edf3",
          secondary: "#6f93c0",
          tertiary: "#8aa9cc",
          highlight: "rgba(230, 237, 243, 0.08)",
          textHighlight: "#4ade8055",
        },
      },
    },
  },
  plugins: {
    transformers: [
      Plugin.FrontMatter(),
      Plugin.CreatedModifiedDate({
        priority: ["frontmatter", "git", "filesystem"],
      }),
      Plugin.SyntaxHighlighting({
        theme: {
          light: "github-light",
          dark: "github-dark",
        },
        keepBackground: false,
      }),
      Plugin.ObsidianFlavoredMarkdown({ enableInHtmlEmbed: false }),
      Plugin.GitHubFlavoredMarkdown(),
      Plugin.TableOfContents(),
      Plugin.CrawlLinks({ markdownLinkResolution: "shortest", lazyLoad: true }),
      Plugin.Description(),
      Plugin.Latex({ renderEngine: "katex" }),
    ],
    filters: [Plugin.RemoveDrafts()],
    emitters: [
      Plugin.AliasRedirects(),
      Plugin.ComponentResources(),
      Plugin.ContentPage(),
      Plugin.FolderPage(),
      Plugin.TagPage(),
      Plugin.ContentIndex({
        enableSiteMap: true,
        enableRSS: true,
      }),
      Plugin.Assets(),
      Plugin.Static(),
      Plugin.Favicon(),
      Plugin.NotFoundPage(),
      // Comment out CustomOgImages to speed up build time
      Plugin.CustomOgImages(),
      Plugin.LocalTools(),
    ],
  },
}

export default config
