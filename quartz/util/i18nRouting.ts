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

// Falls back to the target language's home page when the translated counterpart doesn't
// exist yet (expected for most /en/ pages while translation is still phase 2 work).
export function resolveAlternateSlug(
  slug: FullSlug,
  lang: SiteLang,
  allFiles: QuartzPluginData[],
): FullSlug {
  const candidate = otherLangSlug(slug, lang)
  if (candidate && allFiles.some((f) => f.slug === candidate)) return candidate
  return `${lang}/` as FullSlug
}
