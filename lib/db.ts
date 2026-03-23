import Database from "better-sqlite3";
import fs from "fs";
import path from "path";
import { createHash } from "crypto";

const DB_PATH = path.join(process.cwd(), ".cache", "translations.db");

let _db: Database.Database | null = null;

export function getDb(): Database.Database {
  if (_db) return _db;
  fs.mkdirSync(path.dirname(DB_PATH), { recursive: true });
  _db = new Database(DB_PATH);
  _db.exec(`
    CREATE TABLE IF NOT EXISTS translations (
      source_hash   TEXT NOT NULL,
      locale        TEXT NOT NULL,
      translated_text TEXT NOT NULL,
      PRIMARY KEY (source_hash, locale)
    )
  `);
  return _db;
}

export function hashText(text: string): string {
  return createHash("sha256").update(text).digest("hex");
}

export function getCached(sourceText: string, locale: string): string | null {
  const hash = hashText(sourceText);
  const row = getDb()
    .prepare("SELECT translated_text FROM translations WHERE source_hash=? AND locale=?")
    .get(hash, locale) as { translated_text: string } | undefined;
  return row?.translated_text ?? null;
}

export function setCache(sourceText: string, locale: string, translatedText: string): void {
  const hash = hashText(sourceText);
  getDb()
    .prepare(
      "INSERT OR REPLACE INTO translations (source_hash, locale, translated_text) VALUES (?,?,?)"
    )
    .run(hash, locale, translatedText);
}
