"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState, Suspense } from "react";
import { type Locale, LOCALES, LOCALE_LABELS } from "../i18n";
import { useLocale } from "../hooks/useLocale";
import {
  fetchTranslations,
  mergeTranslationResponse,
  resolveTranslation,
} from "../services/translationService";

export type { Locale };
export { LOCALES, LOCALE_LABELS };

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
      const translations = await fetchTranslations(pendingTexts, locale);
      setTranslationCache((prev) => mergeTranslationResponse(prev, locale, translations));
    } catch (err) {
      console.error(err);
    }
  }, [locale]);

  const t = useCallback(
    (text: string, params?: Record<string, string>, localeOverride?: Locale): string => {
      const targetLocale = localeOverride ?? locale;
      const { display, shouldQueue } = resolveTranslation(text, params, targetLocale, translationCache);

      if (shouldQueue) {
        pendingTextsRef.current.add(text);
        if (flushTimerRef.current) clearTimeout(flushTimerRef.current);
        flushTimerRef.current = setTimeout(flush, 0);
      }

      return display;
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
