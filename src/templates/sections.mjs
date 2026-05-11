import { escapeHtml } from "./utils.mjs";

export function renderHeader(site) {
  return `
    <header class="site-header">
      <div class="site-shell header-bar">
        <a class="brand" href="/" aria-label="${escapeHtml(site.name)} home">
          <span class="brand-mark" aria-hidden="true">${escapeHtml(site.logoMark)}</span>
          <span class="brand-copy">
            <span class="brand-name">${escapeHtml(site.name)}</span>
            <span class="brand-tag">${escapeHtml(site.tagline)}</span>
          </span>
        </a>
        <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="site-panel" data-nav-toggle>
          Menu
        </button>
        <div class="header-panel" id="site-panel" data-header-panel>
          <nav class="primary-nav" aria-label="Primary">
            ${site.primaryNavigation
              .map(
                (item) =>
                  `<a href="${escapeHtml(item.href)}">${escapeHtml(item.label)}</a>`
              )
              .join("")}
          </nav>
          <form class="search-form" data-site-search-form role="search" novalidate>
            <label class="sr-only" for="site-search">Search calculators and guides</label>
            <input
              id="site-search"
              name="query"
              type="search"
              list="site-search-list"
              placeholder="Search calculators and guides"
              autocomplete="off"
              data-search-input
            />
            <button type="submit">Search</button>
            <p class="search-status" data-search-status aria-live="polite"></p>
          </form>
        </div>
      </div>
      <div class="category-rail">
        <nav class="site-shell category-links" aria-label="Calculator categories">
          ${site.categoryLinks
            .map(
              (item) =>
                `<a class="chip-link" href="${escapeHtml(item.href)}">${escapeHtml(item.label)}</a>`
            )
            .join("")}
        </nav>
      </div>
    </header>
  `;
}

export function renderFooter(site) {
  return `
    <footer class="site-footer">
      <div class="site-shell footer-grid">
        <div>
          <p class="footer-brand">${escapeHtml(site.name)}</p>
          <p class="footer-copy">
            Fast, clear calculators with helpful explanations, lightweight pages, and privacy-friendly browser-based results.
          </p>
        </div>
        <nav class="footer-links" aria-label="Footer">
          ${site.footerLinks
            .map(
              (item) =>
                `<a href="${escapeHtml(item.href)}">${escapeHtml(item.label)}</a>`
            )
            .join("")}
        </nav>
      </div>
      <div class="site-shell footer-meta">
        <p>&copy; ${escapeHtml(site.launchYear)} ${escapeHtml(site.name)}. All rights reserved.</p>
      </div>
    </footer>
  `;
}

export function renderAdSlot({
  title = "Advertisement",
  hint = "Responsive ad placement",
  modifier = "",
  label = "Ad slot"
} = {}) {
  return `
    <aside class="ad-slot ${escapeHtml(modifier)}" aria-label="${escapeHtml(title)}">
      <p class="ad-slot__eyebrow">${escapeHtml(title)}</p>
      <div class="ad-slot__box">
        <strong>${escapeHtml(label)}</strong>
        <span>${escapeHtml(hint)}</span>
      </div>
    </aside>
  `;
}

export function renderBreadcrumbs(items = []) {
  const listItems = items
    .map((item, index) => {
      const isLast = index === items.length - 1;

      return `
        <li>
          ${
            isLast
              ? `<span aria-current="page">${escapeHtml(item.label)}</span>`
              : `<a href="${escapeHtml(item.href)}">${escapeHtml(item.label)}</a>`
          }
        </li>
      `;
    })
    .join("");

  return `
    <nav class="breadcrumb" aria-label="Breadcrumb">
      <ol>${listItems}</ol>
    </nav>
  `;
}

export function renderFaqSection({
  title = "Frequently asked questions",
  description = "",
  faqs = [],
  sectionId = "faq"
} = {}) {
  return `
    <section class="content-panel deferred-section" id="${escapeHtml(sectionId)}">
      <div class="section-heading">
        <p class="section-kicker">FAQ</p>
        <h2>${escapeHtml(title)}</h2>
        ${description ? `<p>${escapeHtml(description)}</p>` : ""}
      </div>
      <div class="faq-list">
        ${faqs
          .map(
            (faq, index) => `
              <details class="faq-item"${index === 0 ? " open" : ""}>
                <summary>${escapeHtml(faq.question)}</summary>
                <p>${escapeHtml(faq.answer)}</p>
              </details>
            `
          )
          .join("")}
      </div>
    </section>
  `;
}

export function renderBlogCards({
  title,
  description = "",
  posts = [],
  modifier = ""
} = {}) {
  return `
    <section class="content-panel deferred-section ${modifier}">
      <div class="section-heading">
        <p class="section-kicker">Guides</p>
        <h2>${escapeHtml(title)}</h2>
        ${description ? `<p>${escapeHtml(description)}</p>` : ""}
      </div>
      <div class="card-grid">
        ${posts
          .map(
            (post) => `
              <article class="info-card">
                <p class="info-card__meta">${escapeHtml(post.category)} · ${escapeHtml(post.readTime)}</p>
                <h3><a href="/blog/${escapeHtml(post.slug)}/">${escapeHtml(post.title)}</a></h3>
                <p>${escapeHtml(post.excerpt)}</p>
                <a class="text-link" href="/blog/${escapeHtml(post.slug)}/">Read article</a>
              </article>
            `
          )
          .join("")}
      </div>
    </section>
  `;
}

export function renderRelatedCards({
  title,
  description = "",
  items = []
} = {}) {
  return `
    <section class="content-panel deferred-section">
      <div class="section-heading">
        <p class="section-kicker">Related</p>
        <h2>${escapeHtml(title)}</h2>
        ${description ? `<p>${escapeHtml(description)}</p>` : ""}
      </div>
      <div class="card-grid">
        ${items
          .map(
            (item) => `
              <article class="info-card">
                ${item.badge ? `<span class="inline-badge">${escapeHtml(item.badge)}</span>` : ""}
                <h3><a href="${escapeHtml(item.href)}">${escapeHtml(item.title)}</a></h3>
                <p>${escapeHtml(item.text)}</p>
                <a class="text-link" href="${escapeHtml(item.href)}">Explore</a>
              </article>
            `
          )
          .join("")}
      </div>
    </section>
  `;
}

export function renderCategoryCards(categories = []) {
  return `
    <section class="content-panel deferred-section" id="categories">
      <div class="section-heading">
        <p class="section-kicker">Categories</p>
        <h2>Explore calculators by category</h2>
        <p>Each category is ready to scale as new calculators are added to the site configuration.</p>
      </div>
      <div class="card-grid card-grid--categories">
        ${categories
          .map(
            (category) => `
              <article class="info-card info-card--category" id="${escapeHtml(category.slug)}">
                <p class="info-card__meta">${escapeHtml(category.countLabel)}</p>
                <h3>${escapeHtml(category.name)}</h3>
                <p>${escapeHtml(category.description)}</p>
                <div class="mini-link-list">
                  ${category.featuredLinks
                    .map(
                      (link) =>
                        `<a class="text-link" href="${escapeHtml(link.href)}">${escapeHtml(link.label)}</a>`
                    )
                    .join("")}
                </div>
              </article>
            `
          )
          .join("")}
      </div>
    </section>
  `;
}

export function renderTrustCards(points = []) {
  return `
    <section class="content-panel deferred-section">
      <div class="section-heading">
        <p class="section-kicker">Why visitors trust it</p>
        <h2>Built for clarity, speed, and confidence</h2>
        <p>Trust is created through transparent formulas, lightweight pages, and calm design that avoids unnecessary friction.</p>
      </div>
      <div class="card-grid card-grid--trust">
        ${points
          .map(
            (point) => `
              <article class="trust-card">
                <span class="trust-card__icon" aria-hidden="true">+</span>
                <h3>${escapeHtml(point.title)}</h3>
                <p>${escapeHtml(point.text)}</p>
              </article>
            `
          )
          .join("")}
      </div>
    </section>
  `;
}
