export function escapeHtml(value = "") {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export function toAbsoluteUrl(baseUrl, pathname = "/") {
  return new URL(pathname, `${baseUrl}/`).toString();
}

export function renderJsonLd(items = []) {
  return items
    .filter(Boolean)
    .map(
      (item) =>
        `<script type="application/ld+json">${safeJson(item)}</script>`
    )
    .join("");
}

export function safeJson(value) {
  return JSON.stringify(value).replaceAll("<", "\\u003c");
}

export function renderAttributes(attributes = {}) {
  return Object.entries(attributes)
    .filter(([, value]) => value !== undefined && value !== null && value !== false)
    .map(([key, value]) =>
      value === true
        ? key
        : `${key}="${escapeHtml(String(value))}"`
    )
    .join(" ");
}

export function slugToTitle(slug) {
  return slug
    .split("-")
    .map((segment) => segment.charAt(0).toUpperCase() + segment.slice(1))
    .join(" ");
}
