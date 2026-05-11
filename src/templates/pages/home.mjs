import {
  renderAdSlot,
  renderBlogCards,
  renderCategoryCards,
  renderFaqSection,
  renderTrustCards
} from "../sections.mjs";
import { renderLayout } from "../layout.mjs";
import { escapeHtml, toAbsoluteUrl } from "../utils.mjs";

export function renderHomePage({
  site,
  baseUrl,
  calculators,
  blogPosts,
  searchIndex
}) {
  const featured = calculators.find((calculator) => calculator.live);
  const homeIntro =
    "CalculatorHub is built for people who want fast answers without sacrificing trust. Every calculator page is designed to load quickly, work cleanly on mobile, and explain the underlying formula in plain language so users are not left guessing what a result actually means. That combination matters: an online calculator is only useful when the numbers feel dependable, the interface is easy to use, and the surrounding content provides enough context to help visitors make sense of the output. This site is also intentionally privacy-friendly. The starter architecture keeps calculations in the browser, avoids account creation, and removes unnecessary friction so people can arrive, calculate, and move on. For publishers, the structure is equally practical. Shared templates, reusable content sections, and data-driven page generation make it possible to grow from a single tool into a much larger calculator library without redesigning the entire site or duplicating markup across hundreds of pages. The result is a frontend-only platform that supports organic search, internal linking, ad placements, and future expansion while staying lightweight, readable, and easy to maintain. Visitors get a calm experience, publishers get a scalable foundation, and both sides benefit from a website that values speed, clarity, and accuracy over clutter.";

  const mainContent = `
    <section class="hero">
      <div class="site-shell hero-grid">
        <div class="hero-copy">
          <p class="section-kicker">Trusted online tools</p>
          <h1>Fast, Accurate, Free Online Calculators</h1>
          <p class="hero-lead">
            Lightweight calculator pages with clear formulas, strong internal linking, privacy-friendly browser logic, and space to grow into a large publishing library.
          </p>
          <div class="hero-points">
            <span>Browser-based calculations</span>
            <span>SEO-ready content structure</span>
            <span>Responsive ad placements</span>
          </div>
          <div class="hero-actions">
            <a class="button button--primary" href="/calculators/${escapeHtml(featured.slug)}/">Try the featured calculator</a>
            <a class="button button--secondary" href="#categories">Browse categories</a>
          </div>
        </div>
        <article class="feature-card">
          <p class="feature-card__eyebrow">Featured calculator</p>
          <h2><a href="/calculators/${escapeHtml(featured.slug)}/">${escapeHtml(featured.title)}</a></h2>
          <p>${escapeHtml(featured.description)}</p>
          <ul class="feature-list">
            ${featured.highlights.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}
          </ul>
          <a class="text-link" href="/calculators/${escapeHtml(featured.slug)}/">Open calculator</a>
        </article>
      </div>
    </section>

    <section class="site-shell intro-section">
      <article class="content-panel">
        <div class="section-heading">
          <p class="section-kicker">About the website</p>
          <h2>Built for trust, speed, and long-term scale</h2>
        </div>
        <p class="intro-copy">${escapeHtml(homeIntro)}</p>
      </article>
    </section>

    <section class="site-shell">
      ${renderAdSlot({
        modifier: "ad-slot--inline deferred-section",
        hint: "Reserved for a responsive banner without crowding the hero or featured tool.",
        label: "728 x 90 / fluid"
      })}
    </section>

    <section class="site-shell">
      ${renderCategoryCards(site.categoryCards)}
    </section>

    <section class="site-shell">
      ${renderTrustCards(site.trustPoints)}
    </section>

    <section class="site-shell">
      ${renderFaqSection({
        title: "Common questions about CalculatorHub",
        description: "Clear answers help visitors understand how the site works before they rely on a result.",
        faqs: site.homeFaqs,
        sectionId: "home-faq"
      })}
    </section>

    <section class="site-shell" id="blog-preview">
      ${renderBlogCards({
        title: "Helpful guides and supporting content",
        description: "The site pairs tools with articles so visitors can understand when and how to use each calculator.",
        posts: blogPosts.slice(0, 3)
      })}
    </section>

    <section class="site-shell">
      ${renderAdSlot({
        modifier: "ad-slot--inline deferred-section",
        hint: "Reserved for a lower-page responsive unit before the footer.",
        label: "In-content / fluid"
      })}
    </section>
  `;

  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: site.name,
      url: baseUrl,
      description: site.description
    },
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      name: site.name,
      url: baseUrl,
      logo: toAbsoluteUrl(baseUrl, "/assets/favicon.svg")
    }
  ];

  return renderLayout({
    site,
    baseUrl,
    searchIndex,
    pageTitle: `${site.name} | ${site.tagline}`,
    metaDescription:
      "Browse fast, trustworthy online calculators with clear explanations, mobile-friendly design, and privacy-friendly frontend-only logic.",
    canonicalPath: "/",
    mainContent,
    structuredData
  });
}
