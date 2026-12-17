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
    baseUrl: "gooyong-sec.github.io",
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
      colors: {
        lightMode: {
          light: "#ffffff",
          lightgray: "#e3e7ec",
          gray: "#636b7d",
          darkgray: "#475065",
          dark: "#1b2330",
          secondary: "#2457d6",
          tertiary: "#086890",
          highlight: "rgba(36, 87, 214, 0.08)",
          textHighlight: "#bfdbfe99",
        },
        darkMode: {
          light: "#0b0f14",
          lightgray: "#1c2530",
          gray: "#7e8fa3",
          darkgray: "#aab4c0",
          dark: "#e6edf3",
          secondary: "#35d0ea",
          tertiary: "#4ade80",
          highlight: "rgba(53, 208, 234, 0.12)",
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
