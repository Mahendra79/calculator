import { build } from "esbuild";
import { cp, mkdir, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { blogPosts } from "../src/data/blog.mjs";
import { calculators, calculatorIndex } from "../src/data/calculators.mjs";
import { contentPages } from "../src/data/pages.mjs";
import { baseUrl, site } from "../src/data/site.mjs";
import { renderHomePage } from "../src/templates/pages/home.mjs";
import { renderCalculatorPage } from "../src/templates/pages/calculator.mjs";
import { renderArticlePage } from "../src/templates/pages/article.mjs";
import { renderBlogIndexPage } from "../src/templates/pages/blog-index.mjs";
import { renderContentPage } from "../src/templates/pages/content.mjs";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, "..");
const distDir = path.join(rootDir, "dist");
const assetSourceDir = path.join(rootDir, "src", "assets");
const assetOutputDir = path.join(distDir, "assets");

const searchIndex = [
  ...calculatorIndex,
  {
    title: "CalculatorHub Blog",
    description: "Articles and guides that support the calculator library.",
    href: "/blog/",
    category: "Blog"
  },
  ...blogPosts.map((post) => ({
    title: post.title,
    description: post.description,
    href: `/blog/${post.slug}/`,
    category: post.category
  })),
  ...contentPages.map((page) => ({
    title: page.title,
    description: page.description,
    href: `/${page.slug}/`,
    category: "Information"
  }))
];

const articleLookup = new Map(blogPosts.map((post) => [post.slug, post]));

async function ensureCleanDist() {
  await rm(distDir, { recursive: true, force: true });
  await mkdir(assetOutputDir, { recursive: true });
}

async function buildAssets() {
  await Promise.all([
    build({
      entryPoints: [path.join(rootDir, "src", "scripts", "main.js")],
      outfile: path.join(assetOutputDir, "app.min.js"),
      bundle: true,
      format: "iife",
      minify: true,
      sourcemap: false,
      target: ["es2019"]
    }),
    build({
      entryPoints: [path.join(rootDir, "src", "styles", "main.css")],
      outfile: path.join(assetOutputDir, "app.min.css"),
      bundle: true,
      minify: true,
      sourcemap: false,
      loader: {
        ".svg": "file"
      }
    }),
    cp(assetSourceDir, assetOutputDir, { recursive: true })
  ]);
}

async function writePage(relativePath, html) {
  const targetPath = path.join(distDir, relativePath);
  await mkdir(path.dirname(targetPath), { recursive: true });
  await writeFile(targetPath, html, "utf8");
}

function buildSitemap(paths) {
  const urls = paths
    .map(
      (pathname) =>
        `<url><loc>${new URL(pathname, `${baseUrl}/`).toString()}</loc></url>`
    )
    .join("");

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`;
}

async function buildSite() {
  const writtenPaths = ["/"];

  await writePage(
    "index.html",
    renderHomePage({
      site,
      baseUrl,
      calculators,
      blogPosts,
      searchIndex
    })
  );

  await writePage(
    "blog/index.html",
    renderBlogIndexPage({
      site,
      baseUrl,
      searchIndex,
      blogPosts
    })
  );
  writtenPaths.push("/blog/");

  for (const calculator of calculators.filter((item) => item.live)) {
    const relatedPosts = calculator.blogLinks
      .map((href) => articleLookup.get(href.replace("/blog/", "").replaceAll("/", "")))
      .filter(Boolean);
    const pagePath = `calculators/${calculator.slug}/index.html`;
    const publicPath = `/calculators/${calculator.slug}/`;

    await writePage(
      pagePath,
      renderCalculatorPage({
        site,
        baseUrl,
        calculator,
        searchIndex,
        relatedPosts
      })
    );

    writtenPaths.push(publicPath);
  }

  for (const article of blogPosts) {
    const relatedLinks = [
      {
        title: "BMI Calculator",
        text: "Move from the guide into a live health calculator.",
        href: "/calculators/bmi-calculator/"
      },
      {
        title: "Calculator categories",
        text: "Browse the broader content structure from the homepage.",
        href: "/#categories"
      },
      ...blogPosts
        .filter((post) => post.slug !== article.slug)
        .slice(0, 1)
        .map((post) => ({
          title: post.title,
          text: post.excerpt,
          href: `/blog/${post.slug}/`
        }))
    ];
    const pagePath = `blog/${article.slug}/index.html`;
    const publicPath = `/blog/${article.slug}/`;

    await writePage(
      pagePath,
      renderArticlePage({
        site,
        baseUrl,
        article,
        searchIndex,
        relatedLinks
      })
    );

    writtenPaths.push(publicPath);
  }

  for (const page of contentPages) {
    const pagePath = `${page.slug}/index.html`;
    const publicPath = `/${page.slug}/`;

    await writePage(
      pagePath,
      renderContentPage({
        site,
        baseUrl,
        page,
        searchIndex
      })
    );

    writtenPaths.push(publicPath);
  }

  await writeFile(
    path.join(distDir, "robots.txt"),
    `User-agent: *\nAllow: /\nSitemap: ${new URL("/sitemap.xml", `${baseUrl}/`).toString()}\n`,
    "utf8"
  );

  await writeFile(
    path.join(distDir, "sitemap.xml"),
    buildSitemap(writtenPaths),
    "utf8"
  );
}

await ensureCleanDist();
await buildAssets();
await buildSite();
