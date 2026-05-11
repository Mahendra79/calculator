import { renderBreadcrumbs, renderRelatedCards } from "../sections.mjs";
import { renderLayout } from "../layout.mjs";
import { escapeHtml, toAbsoluteUrl } from "../utils.mjs";

export function renderArticlePage({
  site,
  baseUrl,
  article,
  searchIndex,
  relatedLinks
}) {
  const canonicalPath = `/blog/${article.slug}/`;
  const breadcrumbItems = [
    { label: "Home", href: "/" },
    { label: "Blog", href: "/blog/" },
    { label: article.title, href: canonicalPath }
  ];

  const mainContent = `
    <section class="page-hero">
      <div class="site-shell">
        ${renderBreadcrumbs(breadcrumbItems)}
        <div class="page-hero__copy">
          <p class="section-kicker">${escapeHtml(article.category)} · ${escapeHtml(article.readTime)}</p>
          <h1>${escapeHtml(article.heroTitle)}</h1>
          <p class="page-hero__lead">${escapeHtml(article.description)}</p>
        </div>
      </div>
    </section>

    <section class="site-shell article-layout">
      <article class="content-panel article-content">
        ${article.body
          .map(
            (section) => `
              <section class="article-section">
                <h2>${escapeHtml(section.heading)}</h2>
                ${section.paragraphs.map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`).join("")}
              </section>
            `
          )
          .join("")}
      </article>
    </section>

    <section class="site-shell">
      ${renderRelatedCards({
        title: "Keep exploring",
        description: "These internal links help visitors move from guidance to tools and back again.",
        items: relatedLinks
      })}
    </section>
  `;

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.description,
    datePublished: article.published,
    dateModified: article.published,
    author: {
      "@type": "Organization",
      name: site.name
    },
    publisher: {
      "@type": "Organization",
      name: site.name,
      logo: {
        "@type": "ImageObject",
        url: toAbsoluteUrl(baseUrl, "/assets/favicon.svg")
      }
    },
    mainEntityOfPage: toAbsoluteUrl(baseUrl, canonicalPath)
  };

  return renderLayout({
    site,
    baseUrl,
    searchIndex,
    pageTitle: `${article.title} | ${site.name}`,
    metaDescription: article.description,
    canonicalPath,
    socialTitle: article.title,
    socialDescription: article.description,
    structuredData: [articleSchema],
    mainContent,
    pageType: "article"
  });
}
