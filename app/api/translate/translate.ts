import Anthropic from "@anthropic-ai/sdk";

const anthropic = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

const LANGUAGE_NAMES: Record<string, string> = {
  fr: "French",
  he: "Hebrew",
};

export async function translateTexts(
  sourceTexts: string[],
  targetLocale: "fr" | "he",
): Promise<Record<string, string>> {
  if (sourceTexts.length === 0) return {};

  const languageName = LANGUAGE_NAMES[targetLocale];

  const indexedTexts = Object.fromEntries(
    sourceTexts.map((text, i) => [String(i), text]),
  );

  const response = await anthropic.messages.create({
    model: "claude-haiku-4-5-20251001",
    max_tokens: 4096,
    system: `You are a professional translator for a hotel booking platform, specializing in hospitality content.

Translate the hotel-related texts in the JSON object you receive. The JSON maps numeric keys to source strings in English.

Rules:
- Respond with ONLY a valid JSON object using the exact same numeric keys, with translated values.
- Translate naturally into ${languageName} — not word-for-word, but as a native speaker would write it for a hospitality context.
- Preserve all HTML tags (e.g. <p>, <strong>, <br>) exactly as-is; translate only the surrounding text.
- Preserve placeholders like {name} or {count} exactly as-is.
- Keep proper nouns (hotel names, brand names, city names) in their original form.
- Do not add explanations, comments, or any text outside the JSON.`,
    messages: [{ role: "user", content: JSON.stringify(indexedTexts) }],
  });

  const contentBlock = response.content[0];
  if (contentBlock.type !== "text") throw new Error("Unexpected response type");

  const rawJson = contentBlock.text
    .trim()
    .replace(/^```[\w]*\n?/, "")
    .replace(/\n?```$/, "")
    .trim();

  let parsedTranslations: Record<string, string>;
  try {
    parsedTranslations = JSON.parse(rawJson);
  } catch {
    throw new Error(`LLM returned invalid JSON: ${rawJson.slice(0, 200)}`);
  }

  return Object.fromEntries(
    sourceTexts
      .map((sourceText, i) => [sourceText, parsedTranslations[String(i)]])
      .filter(([, translatedText]) => translatedText),
  );
}
