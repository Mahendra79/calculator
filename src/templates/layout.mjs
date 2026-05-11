import { renderFooter, renderHeader } from "./sections.mjs";
import {
  escapeHtml,
  renderAttributes,
  renderJsonLd,
  safeJson,
  toAbsoluteUrl
} from "./utils.mjs";

export function renderLayout({
  site,
  baseUrl,
  searchIndex = [],
  pageTitle,
  metaDescription,
  canonicalPath,
  socialTitle,
  socialDescription,
  socialImagePath = "/assets/og-default.svg",
  bodyAttributes = {},
  structuredData = [],
  mainContent,
  pageType = "website"
}) {
  const absoluteCanonical = toAbsoluteUrl(baseUrl, canonicalPath);
  const absoluteSocialImage = toAbsoluteUrl(baseUrl, socialImagePath);
  const searchJson = safeJson(searchIndex);
  const bodyAttributeString = renderAttributes(bodyAttributes);
  const title = escapeHtml(pageTitle);
  const description = escapeHtml(metaDescription);
  const ogTitle = escapeHtml(socialTitle || pageTitle);
  const ogDescription = escapeHtml(socialDescription || metaDescription);

  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>${title}</title>
    <meta name="description" content="${description}" />
    <meta name="robots" content="index, follow" />
    <meta name="theme-color" content="#215dc9" />
    <link rel="canonical" href="${escapeHtml(absoluteCanonical)}" />
    <link rel="icon" href="/assets/favicon.svg" type="image/svg+xml" />
    <meta property="og:type" content="${escapeHtml(pageType)}" />
    <meta property="og:title" content="${ogTitle}" />
    <meta property="og:description" content="${ogDescription}" />
    <meta property="og:url" content="${escapeHtml(absoluteCanonical)}" />
    <meta property="og:image" content="${escapeHtml(absoluteSocialImage)}" />
    <meta property="og:site_name" content="${escapeHtml(site.name)}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${ogTitle}" />
    <meta name="twitter:description" content="${ogDescription}" />
    <meta name="twitter:image" content="${escapeHtml(absoluteSocialImage)}" />
    <link rel="preload" href="/assets/app.min.css" as="style" />
    <link rel="stylesheet" href="/assets/app.min.css" />
    ${renderJsonLd(structuredData)}
  </head>
  <body ${bodyAttributeString}>
    <a class="skip-link" href="#main-content">Skip to content</a>
    ${renderHeader(site)}
    <main id="main-content">
      ${mainContent}
    </main>
    ${renderFooter(site)}
    <datalist id="site-search-list">
      ${searchIndex
        .map(
          (item) => `<option value="${escapeHtml(item.title)}"></option>`
        )
        .join("")}
    </datalist>
    <script id="search-index-data" type="application/json">${searchJson}</script>
    <script defer src="/assets/app.min.js"></script>
  </body>
</html>`;
}
