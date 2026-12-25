#!/usr/bin/env node
/**
 * PickFOSS build verifier.
 *
 * Audits everything that is generated into dist/:
 *  - every sitemap URL has a prerendered HTML file
 *  - canonical, hreflang, Open Graph, robots and JSON-LD are correct
 *  - every internal link and asset reference resolves
 *  - sitemap, feeds, robots.txt and legacy redirect stubs are valid
 *  - CSS and other static assets are byte-identical to the source files
 */

import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { fileURLToPath } from "node:url";
import { JSDOM } from "jsdom";
import { parse } from "node-html-parser";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const DIST = path.join(ROOT, "dist");
const ORIGIN = "https://pickfoss.org";

const issues = [];
const stats = { pages: 0, links: 0, assets: 0, schemas: 0, sitemapUrls: 0 };

function fail(message) {
  issues.push(message);
}

function walk(dir) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walk(full));
    else out.push(full);
  }
  return out;
}

function rel(p) {
  return path.relative(DIST, p).split(path.sep).join("/");
}

function sha256(buffer) {
  return crypto.createHash("sha256").update(buffer).digest("hex");
}

function existsAsUrl(urlPath) {
  const clean = decodeURIComponent(urlPath.split("#")[0].split("?")[0]);
  const target = path.join(DIST, clean.replace(/^\/+/, ""));
  if (clean.endsWith("/")) return fs.existsSync(path.join(target, "index.html"));
  return fs.existsSync(target);
}

if (!fs.existsSync(DIST)) {
  console.error("dist/ does not exist. Run `npm run build` first.");
  process.exit(1);
}

const LEGACY_STUBS = [
  "categories.html",
  "category.html",
  "app.html",
  "app-search.html",
  "distros.html",
  "distro.html",
  "chooser.html",
  "why.html",
  "about.html",
  "developers.html",
  "articles.html",
  "article.html"
];

// ---------------------------------------------------------------------------
// Required files
// ---------------------------------------------------------------------------
for (const required of [
  "index.html",
  "404.html",
  "sitemap.xml",
  "robots.txt",
  "feed.xml",
  "tr/feed.xml",
  "CNAME",
  ".nojekyll",
  "site.webmanifest",
  "llms.txt",
  "legacy-redirect.js",
  ...LEGACY_STUBS
]) {
  if (!fs.existsSync(path.join(DIST, required))) {
    fail(`missing required file: ${required}`);
  }
}

// CNAME must match the configured canonical host.
try {
  const cname = fs.readFileSync(path.join(DIST, "CNAME"), "utf8").trim();
  if (cname !== new URL(ORIGIN).host) fail(`CNAME is "${cname}", expected ${ORIGIN}`);
} catch (_) {}

// ---------------------------------------------------------------------------
// Static assets must be byte-identical copies of the source assets
// ---------------------------------------------------------------------------
const sourceAssets = walk(path.join(ROOT, "assets"));
for (const srcFile of sourceAssets) {
  const relPath = path.relative(path.join(ROOT, "assets"), srcFile);
  const distFile = path.join(DIST, "assets", relPath);
  if (!fs.existsSync(distFile)) {
    fail(`asset missing from dist: assets/${relPath.split(path.sep).join("/")}`);
    continue;
  }
  if (sha256(fs.readFileSync(srcFile)) !== sha256(fs.readFileSync(distFile))) {
    fail(`asset differs from source: assets/${relPath.split(path.sep).join("/")}`);
  }
  stats.assets++;
}
const distAssets = walk(path.join(DIST, "assets"));
if (distAssets.length !== sourceAssets.length) {
  fail(`dist/assets has ${distAssets.length} files, source has ${sourceAssets.length}`);
}
if (!fs.existsSync(path.join(ROOT, "site.webmanifest"))) {
  fail("source site.webmanifest missing");
} else if (
  sha256(fs.readFileSync(path.join(ROOT, "site.webmanifest"))) !==
  sha256(fs.readFileSync(path.join(DIST, "site.webmanifest")))
) {
  fail("dist/site.webmanifest differs from source");
}

// ---------------------------------------------------------------------------
// Sitemap
// ---------------------------------------------------------------------------
const sitemapXml = fs.readFileSync(path.join(DIST, "sitemap.xml"), "utf8");
const smDoc = new JSDOM(sitemapXml, { contentType: "text/xml" });
if (smDoc.window.document.querySelector("parsererror")) {
  fail("sitemap.xml is not well-formed XML");
}
const smNs = { s: "http://www.sitemaps.org/schemas/sitemap/0.9", x: "http://www.w3.org/1999/xhtml" };
const sitemapUrls = [...smDoc.window.document.querySelectorAll("url")].map((node) => ({
  loc: node.querySelector("loc")?.textContent?.trim() || "",
  lastmod: node.querySelector("lastmod")?.textContent?.trim() || "",
  alternates: [...node.getElementsByTagNameNS(smNs.x, "link")].map((l) => ({
    hreflang: l.getAttribute("hreflang"),
    href: l.getAttribute("href")
  }))
}));
smDoc.window.close();
stats.sitemapUrls = sitemapUrls.length;
if (!sitemapUrls.length) fail("sitemap.xml has no <url> entries");
const locSet = new Set(sitemapUrls.map((u) => u.loc));
if (locSet.size !== sitemapUrls.length) fail("sitemap.xml contains duplicate <loc> entries");

for (const entry of sitemapUrls) {
  if (!entry.loc.startsWith(ORIGIN + "/")) fail(`sitemap loc outside origin: ${entry.loc}`);
  const u = new URL(entry.loc);
  if (!existsAsUrl(u.pathname)) fail(`sitemap URL has no file: ${entry.loc}`);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(entry.lastmod)) {
    fail(`sitemap entry has invalid lastmod: ${entry.loc} (${entry.lastmod})`);
  }
  if (entry.loc.includes("?")) fail(`sitemap URL contains a query string: ${entry.loc}`);
  {
    // Every path segment must be lowercase ASCII English; only the leading
    // "tr" segment marks Turkish. Old localized segments are not allowed.
    const segs = u.pathname.split("/").filter(Boolean);
    const rest = segs[0] === "tr" ? segs.slice(1) : segs;
    const allowedHubs = new Set([
      "categories", "apps", "search", "distros", "chooser",
      "why", "about", "developers", "articles"
    ]);
    const allowedCollections = new Set(["categories", "apps", "distros", "articles"]);
    if (!/^[a-z0-9\-/]+$/.test(u.pathname) || !u.pathname.endsWith("/")) {
      fail(`sitemap URL path is not clean lowercase ASCII: ${u.pathname}`);
    }
    if (rest.length === 0) {
      if (segs.length !== 0 && segs.length !== 1) fail(`bad home path: ${u.pathname}`);
    } else if (rest.length === 1) {
      if (!allowedHubs.has(rest[0])) fail(`non-English/unknown path segment: ${u.pathname}`);
    } else if (rest.length === 2) {
      if (!allowedCollections.has(rest[0])) fail(`unknown entity collection: ${u.pathname}`);
      if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(rest[1])) fail(`non-English entity slug: ${u.pathname}`);
    } else {
      fail(`unexpected path depth: ${u.pathname}`);
    }
  }
  const langs = entry.alternates.map((a) => a.hreflang).sort().join(",");
  if (langs !== "en,tr,x-default") {
    fail(`sitemap entry has bad hreflang alternates: ${entry.loc} (${langs})`);
  }
  for (const alt of entry.alternates) {
    if (!locSet.has(alt.href)) fail(`sitemap alternate not in sitemap: ${entry.loc} -> ${alt.href}`);
  }
}

// ---------------------------------------------------------------------------
// HTML pages (all sitemap URLs + 404; legacy stubs handled separately)
// ---------------------------------------------------------------------------
const pages = sitemapUrls.map((entry) => {
  const u = new URL(entry.loc);
  let file = path.join(DIST, u.pathname.replace(/^\/+/, ""));
  if (u.pathname.endsWith("/")) file = path.join(file, "index.html");
  return { loc: entry.loc, pathname: u.pathname, file };
});
pages.push({ loc: ORIGIN + "/404.html", pathname: "/404.html", file: path.join(DIST, "404.html") });

const titleByLang = new Map();

for (const page of pages) {
  if (!fs.existsSync(page.file)) {
    fail(`missing HTML file for ${page.loc}`);
    continue;
  }
  stats.pages++;
  const html = fs.readFileSync(page.file, "utf8");
  const isTr = page.pathname === "/tr/" || page.pathname.startsWith("/tr/");
  const is404 = page.pathname === "/404.html";
  const document = parse(html);
  const htmlEl = document.querySelector("html") || document;
  const head = document.querySelector("head") || document;

  // Language
  if ((htmlEl.getAttribute("lang") || "") !== (isTr ? "tr" : "en")) {
    fail(`${page.loc}: html lang is "${htmlEl.getAttribute("lang")}", expected ${isTr ? "tr" : "en"}`);
  }

  // Title / description
  const title = (document.querySelector("title")?.textContent || "").trim();
  if (!title) fail(`${page.loc}: empty title`);
  if (/Application — PickFOSS|undefined|\[object Object\]/.test(title)) {
    fail(`${page.loc}: placeholder/bad title "${title}"`);
  }
  if (!is404) {
    const titleKey = (isTr ? "tr:" : "en:") + title;
    if (titleByLang.has(titleKey)) {
      fail(`${page.loc}: duplicate title within language "${title}" (also ${titleByLang.get(titleKey)})`);
    } else {
      titleByLang.set(titleKey, page.loc);
    }
  }
  const description =
    head.querySelector('meta[name="description"]')?.getAttribute("content") || "";
  if (!description) fail(`${page.loc}: missing meta description`);
  if (description.length > 400) fail(`${page.loc}: meta description too long (${description.length})`);

  // H1 for indexable pages
  if (!is404 && !document.querySelector("h1")) fail(`${page.loc}: missing <h1>`);

  // Robots
  const robots = head.querySelector('meta[name="robots"]')?.getAttribute("content") || "";
  if (is404) {
    if (!/noindex/.test(robots)) fail(`${page.loc}: 404 page should be noindex`);
  } else if (!/^index, follow/.test(robots)) {
    fail(`${page.loc}: robots is "${robots}", expected index, follow`);
  }

  // Canonical + hreflang
  const canonical = head.querySelector('link[rel="canonical"]')?.getAttribute("href") || "";
  if (canonical !== page.loc) {
    fail(`${page.loc}: canonical is "${canonical}"`);
  }
  const hreflangs = {};
  for (const link of head.querySelectorAll('link[rel="alternate"][hreflang]')) {
    if ((link.getAttribute("type") || "").includes("rss")) continue;
    hreflangs[link.getAttribute("hreflang")] = link.getAttribute("href");
  }
  if (!hreflangs.tr || !hreflangs.en || !hreflangs["x-default"]) {
    fail(`${page.loc}: missing hreflang alternates (${Object.keys(hreflangs).join(",")})`);
  }
  if (hreflangs["x-default"] !== hreflangs.en) {
    fail(`${page.loc}: x-default must equal the English URL`);
  }
  if (!is404 && !hreflangs.tr.includes("/tr/") && hreflangs.tr !== ORIGIN + "/tr/") {
    fail(`${page.loc}: Turkish alternate is not under /tr/: ${hreflangs.tr}`);
  }
  const selfHreflang = isTr ? hreflangs.tr : hreflangs.en;
  if (selfHreflang !== page.loc && !is404) {
    fail(`${page.loc}: self hreflang mismatch (${selfHreflang})`);
  }
  for (const [code, href] of Object.entries(hreflangs)) {
    if (!href.startsWith(ORIGIN + "/")) fail(`${page.loc}: ${code} alternate not absolute on origin: ${href}`);
  }

  // Open Graph / Twitter
  const ogUrl = head.querySelector('meta[property="og:url"]')?.getAttribute("content") || "";
  if (ogUrl !== canonical) fail(`${page.loc}: og:url (${ogUrl}) != canonical (${canonical})`);
  if (!head.querySelector('meta[property="og:title"]')?.getAttribute("content")) {
    fail(`${page.loc}: missing og:title`);
  }
  if (!head.querySelector('meta[property="og:description"]')?.getAttribute("content")) {
    fail(`${page.loc}: missing og:description`);
  }
  const ogImage = head.querySelector('meta[property="og:image"]')?.getAttribute("content") || "";
  if (!ogImage.startsWith(ORIGIN + "/")) fail(`${page.loc}: og:image is not absolute (${ogImage})`);
  if (!head.querySelector('meta[name="twitter:card"]')) fail(`${page.loc}: missing twitter:card`);

  // JSON-LD
  const ldScripts = [...document.querySelectorAll('script[type="application/ld+json"]')];
  if (!ldScripts.length) fail(`${page.loc}: missing JSON-LD`);
  for (const script of ldScripts) {
    try {
      const data = JSON.parse(script.textContent);
      const graph = data["@graph"] || [data];
      stats.schemas++;
      if (!graph.length) fail(`${page.loc}: empty JSON-LD graph`);
      const types = graph.map((node) => node["@type"]);
      if (!types.includes("WebSite") || !types.includes("Organization")) {
        fail(`${page.loc}: JSON-LD graph lacks WebSite/Organization`);
      }
      const expectType = (() => {
        // Detail URLs are exactly /<section>/<id>/ (optionally under /tr/).
        const m = /^(?:\/tr)?\/(apps|distros|articles|categories)\/([^/]+)\/$/.exec(
          page.pathname
        );
        if (m) {
          if (m[1] === "apps" || m[1] === "distros") return "SoftwareApplication";
          if (m[1] === "articles") return "Article";
          return "CollectionPage";
        }
        if (/^(?:\/tr)?\/search\/$/.test(page.pathname)) return "SearchResultsPage";
        return null;
      })();
      if (expectType && !types.includes(expectType)) {
        fail(`${page.loc}: JSON-LD lacks ${expectType} (types: ${types.join(",")})`);
      }
      for (const node of graph) {
        const urls = [];
        if (node.url) urls.push(node.url);
        if (node["@id"]) urls.push(node["@id"]);
        if (node.target && node.target.urlTemplate) urls.push(node.target.urlTemplate);
        if (Array.isArray(node.itemListElement)) {
          for (const item of node.itemListElement) {
            if (item.url) urls.push(item.url);
            if (item.item) urls.push(item.item);
          }
        }
        for (const value of urls) {
          if (typeof value !== "string") continue;
          if (value.includes(".html") && !value.includes("/404.html")) {
            fail(`${page.loc}: stale .html URL in JSON-LD: ${value}`);
          }
          if (value.startsWith(ORIGIN) && !value.startsWith(ORIGIN + "/")) {
            fail(`${page.loc}: malformed schema URL: ${value}`);
          }
        }
      }
    } catch (error) {
      fail(`${page.loc}: invalid JSON-LD (${error.message})`);
    }
  }

  // Scripts
  for (const script of document.querySelectorAll('script[src]')) {
    if (!script.hasAttribute("defer")) {
      fail(`${page.loc}: script without defer: ${script.getAttribute("src")}`);
    }
  }
  for (const link of document.querySelectorAll('link[rel="stylesheet"]')) {
    const href = link.getAttribute("href") || "";
    if (!href.startsWith("/")) fail(`${page.loc}: stylesheet not root-absolute: ${href}`);
  }

  // Internal links
  for (const a of document.querySelectorAll("a[href]")) {
    const href = a.getAttribute("href");
    if (!href) continue;
    if (/^(?:https?:|mailto:|tel:|#)/i.test(href)) continue;
    stats.links++;
    if (!href.startsWith("/")) {
      fail(`${page.loc}: relative link ${href}`);
      continue;
    }
    if (/\.html(?:\?|$)/.test(href) && href !== "/404.html") {
      fail(`${page.loc}: legacy .html link ${href}`);
    }
    if (/[?&]lang=/.test(href)) fail(`${page.loc}: lang query param in link ${href}`);
    if (!existsAsUrl(href)) fail(`${page.loc}: broken link ${href}`);
    if (href.startsWith(ORIGIN)) fail(`${page.loc}: internal link absolute instead of root-relative ${href}`);
  }

  // Images + local assets
  for (const el of document.querySelectorAll("img[src], source[srcset], link[href], script[src]")) {
    const attr = el.hasAttribute("src") ? "src" : el.hasAttribute("href") ? "href" : "srcset";
    let value = el.getAttribute(attr) || "";
    if (!value) continue;
    if (/^(?:https?:|data:|mailto:|#)/i.test(value)) continue;
    if (!value.startsWith("/")) {
      if (el.getAttribute("rel") === "alternate") continue;
      fail(`${page.loc}: non-root-relative asset reference ${value}`);
      continue;
    }
    if (/\.html(?:\?|$)/.test(value) || /[?&]lang=/.test(value)) {
      fail(`${page.loc}: legacy URL in <${el.tagName.toLowerCase()}> ${value}`);
    }
    if (!existsAsUrl(value.split(" ")[0])) {
      fail(`${page.loc}: asset reference does not exist ${value}`);
    }
  }
}

// ---------------------------------------------------------------------------
// Legacy redirect stubs
// ---------------------------------------------------------------------------
for (const stub of LEGACY_STUBS) {
  const file = path.join(DIST, stub);
  if (!fs.existsSync(file)) continue;
  const html = fs.readFileSync(file, "utf8");
  if (!/name="robots" content="noindex, follow"/.test(html)) {
    fail(`legacy stub ${stub}: missing noindex, follow`);
  }
  if (!/location\.replace\(/.test(html)) {
    fail(`legacy stub ${stub}: missing client-side redirect`);
  }
}
if (!/location\.replace\(/.test(fs.readFileSync(path.join(DIST, "legacy-redirect.js"), "utf8"))) {
  fail("legacy-redirect.js does not redirect");
}

// Every HTML file in dist must be a sitemap page, the 404, a legacy stub, or index.
const expectedHtml = new Set(pages.map((p) => rel(p.file)));
for (const stub of LEGACY_STUBS) expectedHtml.add(stub);
for (const f of walk(DIST).filter((f) => f.endsWith(".html"))) {
  if (!expectedHtml.has(rel(f))) fail(`unexpected HTML file in dist: ${rel(f)}`);
}

// ---------------------------------------------------------------------------
// robots.txt
// ---------------------------------------------------------------------------
const robotsTxt = fs.readFileSync(path.join(DIST, "robots.txt"), "utf8");
for (const needle of [
  "User-agent: *",
  "Allow: /",
  "Disallow: /404.html",
  "Disallow: /*?q=",
  `Sitemap: ${ORIGIN}/sitemap.xml`
]) {
  if (!robotsTxt.includes(needle)) fail(`robots.txt missing "${needle}"`);
}

// ---------------------------------------------------------------------------
// RSS feeds
// ---------------------------------------------------------------------------
for (const feed of ["feed.xml", "tr/feed.xml"]) {
  const xml = fs.readFileSync(path.join(DIST, feed), "utf8");
  const doc = new JSDOM(xml, { contentType: "text/xml" });
  if (doc.window.document.querySelector("parsererror")) {
    fail(`${feed}: not well-formed XML`);
    continue;
  }
  const items = [...doc.window.document.querySelectorAll("item")];
  if (!items.length) fail(`${feed}: no items`);
  const expectedLang = feed.startsWith("tr/") ? "tr-TR" : "en-US";
  if (doc.window.document.querySelector("channel > language")?.textContent !== expectedLang) {
    fail(`${feed}: wrong channel language`);
  }
  for (const item of items) {
    const link = item.querySelector("link")?.textContent || "";
    if (!link.startsWith(ORIGIN + "/")) fail(`${feed}: item link not absolute (${link})`);
    if (!existsAsUrl(new URL(link).pathname)) fail(`${feed}: item link target missing (${link})`);
    if (feed.startsWith("tr/") && !link.includes("/tr/articles/")) {
      fail(`${feed}: Turkish item link not under /tr/articles/: ${link}`);
    }
    if (feed === "feed.xml" && !link.includes("/articles/")) {
      fail(`${feed}: English item link not under /articles/: ${link}`);
    }
    if (/\.html|\?lang=/.test(link)) fail(`${feed}: legacy URL in item link (${link})`);
    if (!item.querySelector("pubDate")?.textContent) fail(`${feed}: item missing pubDate`);
    if (!item.querySelector("description")?.textContent) fail(`${feed}: item missing description`);
  }
  doc.window.close();
}

// ---------------------------------------------------------------------------
// Report
// ---------------------------------------------------------------------------
console.log(
  `Checked ${stats.pages} HTML pages, ${stats.sitemapUrls} sitemap URLs, ` +
    `${stats.links} internal links, ${stats.assets} static assets, ${stats.schemas} JSON-LD blocks.`
);
if (issues.length) {
  console.error(`\n${issues.length} issue(s) found:`);
  for (const issue of issues.slice(0, 80)) console.error("  - " + issue);
  if (issues.length > 80) console.error(`  ... and ${issues.length - 80} more`);
  process.exit(1);
}
console.log("All checks passed.");
