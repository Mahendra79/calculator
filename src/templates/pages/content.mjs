import { renderBreadcrumbs } from "../sections.mjs";
import { renderLayout } from "../layout.mjs";
import { escapeHtml, toAbsoluteUrl } from "../utils.mjs";

export function renderContentPage({
  site,
  baseUrl,
  page,
  searchIndex
}) {
  const canonicalPath = `/${page.slug}/`;
  const breadcrumbItems = [
    { label: "Home", href: "/" },
    { label: page.heading, href: canonicalPath }
  ];

  const mainContent = `
    <section class="page-hero">
      <div class="site-shell">
        ${renderBreadcrumbs(breadcrumbItems)}
        <div class="page-hero__copy">
          <p class="section-kicker">Information</p>
          <h1>${escapeHtml(page.heading)}</h1>
          <p class="page-hero__lead">${escapeHtml(page.description)}</p>
        </div>
      </div>
    </section>

    <section class="site-shell article-layout">
      <article class="content-panel article-content">
        <p>${escapeHtml(page.intro)}</p>
        ${page.sections
          .map(
            (section) => `
              <section class="article-section">
                <h2>${escapeHtml(section.title)}</h2>
                <p>${escapeHtml(section.body)}</p>
              </section>
            `
          )
          .join("")}
      </article>
    </section>
  `;

  return renderLayout({
    site,
    baseUrl,
    searchIndex,
    pageTitle: `${page.title} | ${site.name}`,
    metaDescription: page.description,
    canonicalPath,
    socialTitle: page.title,
    socialDescription: page.description,
    structuredData: [
      {
        "@context": "https://schema.org",
        "@type": "WebPage",
        name: page.title,
        description: page.description,
        url: toAbsoluteUrl(baseUrl, canonicalPath)
      }
    ],
    mainContent
  });
}
