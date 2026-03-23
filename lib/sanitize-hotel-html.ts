import sanitizeHtml, { type IOptions } from "sanitize-html";

/** Allowlist for typical OTA policy/description HTML (Expedia-style lists & emphasis). */
const HOTEL_HTML: IOptions = {
  allowedTags: [
    "p",
    "br",
    "ul",
    "ol",
    "li",
    "strong",
    "b",
    "em",
    "i",
    "u",
    "span",
    "a",
    "h2",
    "h3",
    "h4",
  ],
  allowedAttributes: {
    a: ["href", "title", "target"],
  },
  allowedSchemes: ["http", "https", "mailto"],
  allowProtocolRelative: false,
  transformTags: {
    a: (_tagName: string, attribs: Record<string, string>) => ({
      tagName: "a",
      attribs: {
        href: attribs.href,
        title: attribs.title,
        rel: "noopener noreferrer",
        ...(attribs.target === "_blank" ? { target: "_blank" } : {}),
      },
    }),
  },
};

export function sanitizeHotelHtml(html: string): string {
  return sanitizeHtml(html, HOTEL_HTML);
}
