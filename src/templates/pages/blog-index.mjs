import { renderBlogCards, renderBreadcrumbs } from "../sections.mjs";
import { renderLayout } from "../layout.mjs";

export function renderBlogIndexPage({
  site,
  baseUrl,
  searchIndex,
  blogPosts
}) {
  const mainContent = `
    <section class="page-hero">
      <div class="site-shell">
        ${renderBreadcrumbs([
          { label: "Home", href: "/" },
          { label: "Blog", href: "/blog/" }
        ])}
        <div class="page-hero__copy">
          <p class="section-kicker">Guides and articles</p>
          <h1>CalculatorHub Blog</h1>
          <p class="page-hero__lead">
            Supporting content that explains formulas, user experience choices, and how to use calculators more confidently.
          </p>
        </div>
      </div>
    </section>

    <section class="site-shell article-layout">
      ${renderBlogCards({
        title: "Latest articles",
        description: "Use the blog to give each calculator stronger context, better internal links, and more depth than a thin tool page alone.",
        posts: blogPosts,
        modifier: ""
      })}
    </section>
  `;

  return renderLayout({
    site,
    baseUrl,
    searchIndex,
    pageTitle: `Blog | ${site.name}`,
    metaDescription:
      "Read calculator guides, trust checklists, and UX notes that support CalculatorHub tools and category expansion.",
    canonicalPath: "/blog/",
    structuredData: [
      {
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        name: `${site.name} Blog`,
        description:
          "Articles and guides that support the calculator library with context and internal links.",
        url: `${baseUrl}/blog/`
      }
    ],
    mainContent,
    pageType: "website"
  });
}
