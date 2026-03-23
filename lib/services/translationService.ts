import axios from "axios";
import type { Locale } from "../i18n";

export function interpolate(text: string, params?: Record<string, string>): string {
  if (!params) return text;
  return text.replace(/\{(\w+)\}/g, (_, key) => params[key] ?? `{${key}}`);
}

export function translationCacheKey(locale: Locale, sourceText: string): string {
  return `${locale}:${sourceText}`;
}

export async function fetchTranslations(
  texts: string[],
  locale: Locale
): Promise<Record<string, string>> {
  const { data } = await axios.post<Record<string, string>>("/api/translate", {
    texts,
    locale,
  });
  return data;
}

export function mergeTranslationResponse(
  prevCache: Map<string, string>,
  locale: Locale,
  translations: Record<string, string>
): Map<string, string> {
  const next = new Map(prevCache);
  for (const [sourceText, translatedText] of Object.entries(translations)) {
    next.set(translationCacheKey(locale, sourceText), translatedText);
  }
  return next;
}

export type ResolveTranslationResult = { display: string; shouldQueue: boolean };

/** Synchronous lookup + whether the source text should be queued for API translation. */
export function resolveTranslation(
  text: string,
  params: Record<string, string> | undefined,
  targetLocale: Locale,
  cache: Map<string, string>
): ResolveTranslationResult {
  if (!text || targetLocale === "en") {
    return { display: interpolate(text, params), shouldQueue: false };
  }

  const cached = cache.get(translationCacheKey(targetLocale, text));
  if (cached !== undefined) {
    return { display: interpolate(cached, params), shouldQueue: false };
  }

  return { display: interpolate(text, params), shouldQueue: true };
}
