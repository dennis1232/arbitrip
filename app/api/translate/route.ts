import { NextRequest } from "next/server";
import { getCached, setCache } from "@/lib/db";
import { translateTexts } from "./translate";
import { type Locale } from "@/lib/context/TranslationContext";

// Sliding-window rate limiter: max LLM calls per IP per window
const WINDOW_MS = 60_000;
const MAX_CALLS = 10;
const ipWindows = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (ipWindows.get(ip) ?? []).filter(
    (t) => now - t < WINDOW_MS,
  );
  if (timestamps.length >= MAX_CALLS) return true;
  timestamps.push(now);
  ipWindows.set(ip, timestamps);
  return false;
}

export async function POST(req: NextRequest) {
  const body = (await req.json()) as { texts?: string[]; locale?: string };
  const { texts, locale } = body;

  if (!texts?.length || !locale) {
    return Response.json({ error: "Missing params" }, { status: 400 });
  }

  const result: Record<string, string> = {};
  const uncached: string[] = [];

  for (const text of texts) {
    if (!text?.trim()) continue;
    const cached = getCached(text, locale);
    if (cached) {
      result[text] = cached;
    } else {
      uncached.push(text);
    }
  }

  if (uncached.length > 0) {
    const ip =
      req.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "unknown";
    if (isRateLimited(ip)) {
      return Response.json({ error: "Too many requests" }, { status: 429 });
    }

    const translated = await translateTexts(
      uncached,
      locale as Exclude<Locale, "en">,
    );
    for (const [src, trans] of Object.entries(translated)) {
      setCache(src, locale, trans);
      result[src] = trans;
    }
  }

  return Response.json(result);
}
