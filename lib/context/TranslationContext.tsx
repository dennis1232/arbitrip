"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState, Suspense } from "react";
import axios from "axios";
import { type Locale, LOCALES, LOCALE_LABELS } from "../i18n";
import { useLocale } from "../hooks/useLocale";

export type { Locale };
export { LOCALES, LOCALE_LABELS };

function interpolate(text: string, params?: Record<string, string>): string {
  if (!params) return text;
  return text.replace(/\{(\w+)\}/g, (_, key) => params[key] ?? `{${key}}`);
}

interface TranslationContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: (text: string, params?: Record<string, string>, localeOverride?: Locale) => string;
}

const TranslationContext = createContext<TranslationContextValue | null>(null);

function TranslationProviderInner({ children }: { children: React.ReactNode }) {
  const { locale, setLocale } = useLocale();
  const [translationCache, setTranslationCache] = useState<Map<string, string>>(new Map());
  const pendingTextsRef = useRef<Set<string>>(new Set());
  const flushTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    setTranslationCache(new Map());
    pendingTextsRef.current.clear();
  }, [locale]);

  const flush = useCallback(async () => {
    const pendingTexts = [...pendingTextsRef.current];
    pendingTextsRef.current.clear();
    if (!pendingTexts.length) return;

    try {
      const { data: translations } = await axios.post<Record<string, string>>("/api/translate", {
        texts: pendingTexts,
        locale,
      });
      setTranslationCache((prevCache) => {
        const updatedCache = new Map(prevCache);
        for (const [sourceText, translatedText] of Object.entries(translations)) {
          updatedCache.set(`${locale}:${sourceText}`, translatedText);
        }
        return updatedCache;
      });
    } catch (err) {
      console.error(err);
    }
  }, [locale]);

  const t = useCallback(
    (text: string, params?: Record<string, string>, localeOverride?: Locale): string => {
      const targetLocale = localeOverride ?? locale;
      if (!text || targetLocale === "en") return interpolate(text, params);

      const cachedTranslation = translationCache.get(`${targetLocale}:${text}`);
      if (cachedTranslation !== undefined) return interpolate(cachedTranslation, params);

      pendingTextsRef.current.add(text);
      if (flushTimerRef.current) clearTimeout(flushTimerRef.current);
      flushTimerRef.current = setTimeout(flush, 0);
      return interpolate(text, params);
    },
    [locale, translationCache, flush]
  );

  return (
    <TranslationContext.Provider value={{ locale, setLocale, t }}>
      {children}
    </TranslationContext.Provider>
  );
}

export function TranslationProvider({ children }: { children: React.ReactNode }) {
  return (
    <Suspense>
      <TranslationProviderInner>{children}</TranslationProviderInner>
    </Suspense>
  );
}

export function useTranslation(): TranslationContextValue {
  const ctx = useContext(TranslationContext);
  if (!ctx) throw new Error("useTranslation must be used inside <TranslationProvider>");
  return ctx;
}
