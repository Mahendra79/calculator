import {
  renderAdSlot,
  renderBlogCards,
  renderBreadcrumbs,
  renderFaqSection,
  renderRelatedCards
} from "../sections.mjs";
import { renderLayout } from "../layout.mjs";
import { escapeHtml, toAbsoluteUrl } from "../utils.mjs";

function renderCalculatorFields(fields) {
  return fields
    .map((field) => {
      if (field.type === "select") {
        return `
          <div class="form-field">
            <label for="${escapeHtml(field.name)}">${escapeHtml(field.label)}</label>
            <select id="${escapeHtml(field.name)}" name="${escapeHtml(field.name)}" data-unit-select>
              ${field.options
                .map(
                  (option) =>
                    `<option value="${escapeHtml(option.value)}">${escapeHtml(option.label)}</option>`
                )
                .join("")}
            </select>
          </div>
        `;
      }

      const groupAttribute = field.group ? ` data-field-group="${escapeHtml(field.group)}"` : "";
      const isHiddenByDefault = field.group && field.group !== "metric";
      const hiddenAttribute = isHiddenByDefault ? " hidden" : "";
      const disabledAttribute = isHiddenByDefault ? " disabled" : "";

      return `
        <div class="form-field"${groupAttribute}${hiddenAttribute}>
          <label for="${escapeHtml(field.name)}">${escapeHtml(field.label)}</label>
          <input
            id="${escapeHtml(field.name)}"
            name="${escapeHtml(field.name)}"
            type="${escapeHtml(field.type)}"
            min="${escapeHtml(field.min)}"
            max="${escapeHtml(field.max)}"
            step="${escapeHtml(field.step)}"
            placeholder="${escapeHtml(field.placeholder)}"
            inputmode="decimal"
            ${field.required ? "required" : ""}
            ${disabledAttribute}
          />
        </div>
      `;
    })
    .join("");
}

export function renderCalculatorPage({
  site,
  baseUrl,
  calculator,
  searchIndex,
  relatedPosts
}) {
  const breadcrumbItems = [
    { label: "Home", href: "/" },
    { label: "Calculators", href: "/#categories" },
    { label: calculator.title, href: `/calculators/${calculator.slug}/` }
  ];

  const mainContent = `
    <section class="page-hero">
      <div class="site-shell">
        ${renderBreadcrumbs(breadcrumbItems)}
        <div class="page-hero__copy">
          <p class="section-kicker">${escapeHtml(calculator.eyebrow)}</p>
          <h1>${escapeHtml(calculator.heroTitle)}</h1>
          <p class="page-hero__lead">${escapeHtml(calculator.heroSubtitle)}</p>
          <p class="page-hero__text">${escapeHtml(calculator.description)}</p>
        </div>
      </div>
    </section>

    <section class="site-shell calculator-layout">
      <article class="calculator-main">
        <section class="calculator-card">
          <div class="calculator-card__header">
            <div>
              <h2>${escapeHtml(calculator.form.title)}</h2>
              <p>${escapeHtml(calculator.form.helpText)}</p>
            </div>
            <ul class="mini-stat-list">
              ${calculator.highlights
                .map((item) => `<li>${escapeHtml(item)}</li>`)
                .join("")}
            </ul>
          </div>
          <noscript>
            <p class="noscript-note">JavaScript is required to run this calculator because all calculations happen in the browser.</p>
          </noscript>
          <form class="calculator-form" data-calculator-form novalidate>
            ${renderCalculatorFields(calculator.form.fields)}
            <div class="form-actions">
              <button class="button button--primary" type="submit">Calculate</button>
              <button class="button button--secondary" type="reset">Reset</button>
            </div>
          </form>
          <section class="result-card" data-result-card aria-live="polite">
            <p class="result-card__eyebrow">${escapeHtml(calculator.result.title)}</p>
            <div class="result-card__topline">
              <h3 data-result-value>--</h3>
              <span class="result-badge" data-result-status>Waiting for input</span>
            </div>
            <p class="result-card__summary" data-result-summary>${escapeHtml(calculator.result.intro)}</p>
            <dl class="result-grid">
              <div>
                <dt>Healthy weight range</dt>
                <dd data-result-range>--</dd>
              </div>
              <div>
                <dt>Using units</dt>
                <dd data-result-units>Metric</dd>
              </div>
            </dl>
          </section>
        </section>

        ${renderAdSlot({
          modifier: "ad-slot--inline",
          hint: "Place a post-result unit here without interrupting the calculation flow.",
          label: "After result"
        })}

        <section class="content-panel">
          <div class="section-heading">
            <p class="section-kicker">Overview</p>
            <h2>What this calculator tells you</h2>
          </div>
          ${calculator.intro.map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`).join("")}
        </section>

        <section class="content-panel deferred-section">
          <div class="section-heading">
            <p class="section-kicker">Formula</p>
            <h2>${escapeHtml(calculator.formula.title)}</h2>
          </div>
          <div class="formula-box">${escapeHtml(calculator.formula.equation)}</div>
          ${calculator.formula.paragraphs.map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`).join("")}
          <ul class="note-list">
            ${calculator.formula.notes.map((note) => `<li>${escapeHtml(note)}</li>`).join("")}
          </ul>
        </section>

        <section class="site-shell site-shell--compact">
          ${renderFaqSection({
            title: `${calculator.title} FAQ`,
            description: "These answers help visitors interpret the BMI result responsibly.",
            faqs: calculator.faq,
            sectionId: "calculator-faq"
          })}
        </section>

        ${renderAdSlot({
          modifier: "ad-slot--inline deferred-section",
          hint: "Reserved for an FAQ follow-up placement.",
          label: "After FAQ"
        })}

        ${renderRelatedCards({
          title: "Related calculators",
          description: "The layout is ready for related tool expansion as the library grows.",
          items: calculator.related
        })}

        <section class="site-shell site-shell--compact">
          ${renderBlogCards({
            title: "More help around BMI and calculator UX",
            description: "Supporting content gives visitors more context than a raw number alone.",
            posts: relatedPosts
          })}
        </section>

        ${renderAdSlot({
          modifier: "ad-slot--inline deferred-section",
          hint: "A final content-safe slot before the footer and related navigation.",
          label: "Pre-footer placement"
        })}
      </article>

      <aside class="calculator-sidebar">
        ${renderAdSlot({
          modifier: "ad-slot--sidebar",
          hint: "Desktop sidebar unit. Stack below content on small screens.",
          label: "Sidebar 300 x 600"
        })}
        <section class="sidebar-card">
          <p class="section-kicker">Quick note</p>
          <h2>Use BMI as a screening tool</h2>
          <p>
            BMI is practical for quick checks, but it does not replace a full health assessment. Body composition, age, and medical context still matter.
          </p>
        </section>
      </aside>
    </section>
  `;

  const canonicalPath = `/calculators/${calculator.slug}/`;
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: calculator.faq.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer
      }
    }))
  };
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: breadcrumbItems.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.label,
      item: toAbsoluteUrl(baseUrl, item.href)
    }))
  };
  const appSchema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: calculator.title,
    applicationCategory: "CalculatorApplication",
    operatingSystem: "Any",
    browserRequirements: "Requires JavaScript",
    url: toAbsoluteUrl(baseUrl, canonicalPath),
    description: calculator.description,
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD"
    }
  };

  return renderLayout({
    site,
    baseUrl,
    searchIndex,
    pageTitle: calculator.metaTitle,
    metaDescription: calculator.metaDescription,
    canonicalPath,
    socialTitle: calculator.metaTitle,
    socialDescription: calculator.metaDescription,
    bodyAttributes: {
      "data-page": "calculator",
      "data-calculator-id": calculator.id
    },
    structuredData: [breadcrumbSchema, faqSchema, appSchema],
    mainContent,
    pageType: "website"
  });
}
