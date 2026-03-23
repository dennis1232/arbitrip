"use client";

import { useRouter, usePathname, useSearchParams } from "next/navigation";
import { LOCALES, type Locale } from "../i18n";

export function useLocale() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const v = searchParams.get("locale");
  const locale = v && LOCALES.includes(v as Locale) ? (v as Locale) : "en";

  function setLocale(next: Locale) {
    const params = new URLSearchParams(searchParams.toString());
    params.set("locale", next);
    const query = params.toString();
    router.replace(`${pathname}${query ? `?${query}` : ""}`, { scroll: false });
  }

  return { locale, setLocale };
}
