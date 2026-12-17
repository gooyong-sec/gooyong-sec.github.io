import { QuartzPluginData } from "../plugins/vfile"
import { FullSlug } from "./path"

export type SiteLang = "ko" | "en"

// This site mirrors every page under /ko/ and /en/ with the same relative path, so the
// alternate-language slug is just a swap of the leading language segment.
export function otherLangSlug(slug: FullSlug, lang: SiteLang): FullSlug | undefined {
  if (slug.startsWith("ko/")) return lang === "ko" ? slug : (`en/${slug.slice(3)}` as FullSlug)
  if (slug.startsWith("en/")) return lang === "en" ? slug : (`ko/${slug.slice(3)}` as FullSlug)
  return undefined
}

export function currentLang(slug: FullSlug): SiteLang | undefined {
  if (slug.startsWith("ko/") || slug === "ko") return "ko"
  if (slug.startsWith("en/") || slug === "en") return "en"
  return undefined
}

// Returns the matching page in the other language, or undefined when no genuine counterpart
// exists yet (most individual /ko/ articles have no /en/ translation at all while translation
// is still phase 2 work) - callers should omit the hreflang alternate in that case rather than
// point it at an unrelated page.
export function resolveAlternateSlug(
  slug: FullSlug,
  lang: SiteLang,
  allFiles: QuartzPluginData[],
): FullSlug | undefined {
  const candidate = otherLangSlug(slug, lang)
  if (!candidate) return undefined
  if (allFiles.some((f) => f.slug === candidate)) return candidate
  // candidate may be a folder-listing page: Quartz auto-generates one for every folder that
  // has at least one file in it, even when the folder has no index.md of its own, so it never
  // shows up in allFiles directly. Treat it as a genuine counterpart if the folder has content.
  if (candidate.endsWith("/index")) {
    const folderPrefix = candidate.slice(0, -"index".length)
    if (allFiles.some((f) => f.slug?.startsWith(folderPrefix))) return candidate
  }
  return undefined
}
