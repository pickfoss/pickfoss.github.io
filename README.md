# PickFOSS — Open Source & Linux Guide

<p align="center">
  <a href="README.tr.md"><img src="https://img.shields.io/badge/README-T%C3%BCrk%C3%A7e-E30A17?style=for-the-badge&logo=googletranslate&logoColor=white" alt="Türkçe README"></a>
  <a href="https://pickfoss.org/"><img src="https://img.shields.io/badge/Live%20site-pickfoss.org-0A4D47?style=for-the-badge&logo=firefoxbrowser&logoColor=white" alt="Live site"></a>
  <a href="https://pickfoss.org/tr/"><img src="https://img.shields.io/badge/T%C3%BCrk%C3%A7e%20site-pickfoss.org%2Ftr%2F-C8102E?style=for-the-badge&logo=googletranslate&logoColor=white" alt="Türkçe site"></a>
</p>

**Prefer Turkish?** Click the **Türkçe README** button above or open [README.tr.md](README.tr.md).

PickFOSS is an independent, bilingual (English and Turkish) guide to free and open-source software and Linux distributions. It covers **555 curated applications**, **60 Linux distributions**, **15 software categories**, **10 in-depth guides**, and a **12-question Linux chooser**. This repository contains the source code and the static-site pipeline that prerenders every page into real HTML during the build.

The site is published on **GitHub Pages** as a fully static website. Every push to `main` rebuilds, verifies, and deploys the site; new guides, applications, and distributions automatically receive prerendered pages, sitemap entries, RSS feed items, and schema.org data.

- Live site (English): https://pickfoss.org/
- Live site (Turkish): https://pickfoss.org/tr/

## By the numbers

| Metric | Value |
| --- | --- |
| Open-source applications | 555 |
| Linux distributions | 60 |
| Software categories | 15 |
| In-depth guides | 10 |
| Linux chooser questions | 12 |
| Languages | 2 (English at `/`, Turkish under `/tr/`) |
| Indexable prerendered URLs | 1,298 (649 routes × 2 languages) |
| Generated HTML pages | 1,299 (1,298 indexable pages + `/404.html`) |
| Legacy redirect pages | 12 |

## Site tour

A quick trailer of what each page offers. Every English URL has a Turkish counterpart under `/tr/` with the same English slugs.

| Page | English | Türkçe | What visitors find |
| --- | --- | --- | --- |
| Home | [`/`](https://pickfoss.org/) | [`/tr/`](https://pickfoss.org/tr/) | Hero with live counters for categories, apps, distros, and the open-source commitment; a terminal-style install demo; a Pardus badge; three tool cards for distributions, the chooser, and app search; a category grid; a Why FOSS promo; featured applications; a guides panel; and three core principles. |
| Categories | [`/categories/`](https://pickfoss.org/categories/) | [`/tr/categories/`](https://pickfoss.org/tr/categories/) | All 15 software categories with descriptions, subcategory breakdowns, and application counts. Each card leads to the category page. |
| Category detail | `/categories/{category-id}/` | `/tr/categories/{category-id}/` | Category introduction, subcategory navigation, and the full list of applications in that category with summaries, licences, type labels, and links to app detail pages. Includes an empty state and breadcrumb navigation. |
| Application detail | `/apps/{app-id}/` | `/tr/apps/{app-id}/` | Application overview, licence and type information, quick-start usage steps and tips, verified install commands for the relevant packaging methods (APT, DNF, Flatpak, Snap, pip, Cargo, Docker, script, or source), copy buttons, official site and documentation links, related applications, and `SoftwareApplication` structured data. |
| Search | [`/search/`](https://pickfoss.org/search/) | [`/tr/search/`](https://pickfoss.org/tr/search/) | Instant app search across the curated catalogue and Flathub. Shows application metadata, verified/catalogue badges, developer and licence details, install commands, a link to the PickFOSS guide page, and open-source alternatives for proprietary tools. Falls back to an offline result view if Flathub cannot be reached. Supports `?q=` queries. |
| Distributions | [`/distros/`](https://pickfoss.org/distros/) | [`/tr/distros/`](https://pickfoss.org/tr/distros/) | All 60 distributions with base, package manager, desktop, release model, ease rating, and best-for labels. Includes quick filters (all, beginner, rolling, enterprise, privacy, gaming), search, a recommended distributions carousel, a Pardus badge, and a link to the chooser. |
| Distribution detail | `/distros/{distro-id}/` | `/tr/distros/{distro-id}/` | Overview, who the distribution is for, highlights, first-step advice, technical specifications, official website, related distribution suggestions, and a chooser call-to-action. |
| Choose Your Linux | [`/chooser/`](https://pickfoss.org/chooser/) | [`/tr/chooser/`](https://pickfoss.org/tr/chooser/) | Interactive 12-question quiz covering experience, purpose, hardware, desktop preference, release model, package manager, customisation, privacy, long-term support, image-based systems, free-software policy, and modern hardware. Ranks the top five matching distributions with reasons and links to their detail pages. |
| Why FOSS? | [`/why/`](https://pickfoss.org/why/) | [`/tr/why/`](https://pickfoss.org/tr/why/) | Seven anchored sections: `#open-source` (terms and definitions), `#why-it-matters` (four freedoms, benefits, proprietary vs. open-source comparison), `#linux`, `#public-sector` (independence and migration), `#pardus`, `#choosing`, and `#getting-started`. |
| Articles & Guides | [`/articles/`](https://pickfoss.org/articles/) | [`/tr/articles/`](https://pickfoss.org/tr/articles/) | The guide library with pinned guides first, level badges, reading times, and a featured guide panel. Includes links to applications and distributions. |
| Guide detail | `/articles/{article-id}/` | `/tr/articles/{article-id}/` | Breadcrumb, title, level, reading time, published and updated dates, key highlights, table of contents, long-form sections, copyable code blocks, tables, callouts, embedded videos, external resources, sources, related-guide links, and `Article` + `BreadcrumbList` structured data. |
| About | [`/about/`](https://pickfoss.org/about/) | [`/tr/about/`](https://pickfoss.org/tr/about/) | Purpose, feature cards, the free-software definition and benefits, Pardus and public-sector context, methodology, references (FSF, GNU, OSI), credits, and contribution information. |
| Developers | [`/developers/`](https://pickfoss.org/developers/) | [`/tr/developers/`](https://pickfoss.org/tr/developers/) | The PickFOSS project members and their roles. |
| 404 | `/404.html` | served for unknown paths | Friendly not-found page with navigation back to the guide; marked `noindex`. |

### The guide library

All ten guides are available in English and Turkish. Pinned guides appear first in the library.

| Guide | English | Türkçe | Level | What it covers |
| --- | --- | --- | --- | --- |
| Linux installation guide | [`/articles/linux-installation-guide/`](https://pickfoss.org/articles/linux-installation-guide/) | [`/tr/articles/linux-installation-guide/`](https://pickfoss.org/tr/articles/linux-installation-guide/) | Beginner | A detailed beginner's guide to installing Linux: USB writers, distribution choice, ISO verification, Secure Boot, disk permissions, live USB, dual boot, first boot, and troubleshooting. |
| After installing Linux: the first 10 steps | [`/articles/linux-post-install-first-10-steps/`](https://pickfoss.org/articles/linux-post-install-first-10-steps/) | [`/tr/articles/linux-post-install-first-10-steps/`](https://pickfoss.org/tr/articles/linux-post-install-first-10-steps/) | Beginner | Updates, drivers, language and keyboard, Flatpak/Flathub, core applications, terminal basics, filesystem, backups, security and privacy, and Windows equivalents. |
| Public-sector open-source migration roadmap | [`/articles/public-sector-open-source-migration/`](https://pickfoss.org/articles/public-sector-open-source-migration/) | [`/tr/articles/public-sector-open-source-migration/`](https://pickfoss.org/tr/articles/public-sector-open-source-migration/) | Intermediate | A phased 12-month roadmap for public institutions moving to open source and Linux: inventory, priority matrix, Pardus, piloting, infrastructure, applications and data, security, training, budgeting, metrics, and common risks. |
| Running open-source AI on your own computer | [`/articles/run-open-source-ai-locally/`](https://pickfoss.org/articles/run-open-source-ai-locally/) | [`/tr/articles/run-open-source-ai-locally/`](https://pickfoss.org/tr/articles/run-open-source-ai-locally/) | Beginner | A 15-minute guide to running open-source AI models locally: hardware and RAM/VRAM sizing, open-weight licences, Ollama, llama.cpp, Jan, GPT4All, AnythingLLM, Open WebUI, quantization, RAG with your own documents, and security. |
| Build your own home server | [`/articles/build-your-own-home-server/`](https://pickfoss.org/articles/build-your-own-home-server/) | [`/tr/articles/build-your-own-home-server/`](https://pickfoss.org/tr/articles/build-your-own-home-server/) | Beginner | A 38-minute guide to building an open-source home server from an old PC, mini PC, or Raspberry Pi: hardware sizing, Debian/Ubuntu setup, SSH hardening, Docker Compose, Nextcloud, Immich, Pi-hole, Jellyfin, Vaultwarden, Tailscale/WireGuard, Caddy HTTPS, 3-2-1 backups, updates, and security. |
| Linux gaming guide | [`/articles/linux-gaming-guide/`](https://pickfoss.org/articles/linux-gaming-guide/) | [`/tr/articles/linux-gaming-guide/`](https://pickfoss.org/tr/articles/linux-gaming-guide/) | Beginner | A 34-minute guide to gaming on Linux: Steam and Steam Play, Proton versions, Wine 11 and prefixes, Protontricks, Lutris, Heroic Games Launcher, Bottles, MangoHud/GameMode/Gamescope, Bazzite vs. CachyOS vs. Nobara, anti-cheat reality, and troubleshooting. |
| BIOS & UEFI guide | [`/articles/bios-uefi-guide/`](https://pickfoss.org/articles/bios-uefi-guide/) | [`/tr/articles/bios-uefi-guide/`](https://pickfoss.org/tr/articles/bios-uefi-guide/) | Intermediate | A 23-minute guide to BIOS/UEFI firmware: how to enter it, boot order and NVRAM, Secure Boot, shim/MOK, TPM and BitLocker, common firmware settings, updates, password reset and recovery, and myths. |
| Privacy and security guide | [`/articles/privacy-and-security-guide/`](https://pickfoss.org/articles/privacy-and-security-guide/) | [`/tr/articles/privacy-and-security-guide/`](https://pickfoss.org/tr/articles/privacy-and-security-guide/) | Intermediate | A 41-minute guide to privacy from data to hardware: threat modelling, data inventory, password managers and 2FA/passkeys, browser and search-engine hardening, email and messaging, OS telemetry, DNS/VPN/Tor, disk and file encryption, network security, isolation, phones, social media, backups, secure disposal, physical and hardware security, and incident response. |
| A practical introduction to the Linux terminal | [`/articles/linux-terminal-guide/`](https://pickfoss.org/articles/linux-terminal-guide/) | [`/tr/articles/linux-terminal-guide/`](https://pickfoss.org/tr/articles/linux-terminal-guide/) | Beginner | A 30-minute hands-on guide to the Linux command line: command anatomy and shortcuts, navigation, file operations, permissions, pipes and text search, package management, processes and systemd logs, disks, networking, SSH, aliases, modern CLI tools, a first backup script, safety rules, troubleshooting, a cheat sheet, an end-to-end checklist, four videos (two English, two Turkish), and eight trusted references. |
| The best 40 open-source LLMs | [`/articles/best-40-open-source-llms/`](https://pickfoss.org/articles/best-40-open-source-llms/) | [`/tr/articles/best-40-open-source-llms/`](https://pickfoss.org/tr/articles/best-40-open-source-llms/) | Intermediate | A 15-minute guide to open-source LLMs: an AI primer, a direct pointer to Running Open-Source AI on Your Own Computer: A Local LLM Guide, and 40 hardware-tiered model picks from phones and 8–16 GB laptops to 24–48 GB workstations and 64 GB+ servers, plus eight uncensored community builds, licences, quantizations, copyable Ollama commands, safety notes, four videos (two English, two Turkish), and eight trusted references. |

### Categories at a glance

| Category | Subcategories covered |
| --- | --- |
| [Terminal & Shells](https://pickfoss.org/categories/terminal/) | Terminal emulators, shells and prompts, multiplexers and CLI tools |
| [System Utilities](https://pickfoss.org/categories/system/) | System monitors, disks and partitions, backup and sync, packages and devices |
| [Desktop](https://pickfoss.org/categories/desktop/) | Window managers, desktop environments, bars and launchers, themes and icons |
| [Privacy & Security](https://pickfoss.org/categories/privacy/) | Password managers, firewalls and VPN, encryption and privacy |
| [Multimedia](https://pickfoss.org/categories/multimedia/) | Video and screen capture, image and vector design, audio and music, media players |
| [Development](https://pickfoss.org/categories/development/) | Code editors, version control and build, containers, APIs and databases |
| [Gaming & Emulation](https://pickfoss.org/categories/gaming/) | Launchers and compatibility, emulators, performance tools |
| [AI & LLMs](https://pickfoss.org/categories/ai/) | Local runtimes, chat interfaces, image generation, ML tooling |
| [Networking & Servers](https://pickfoss.org/categories/networking/) | Remote access, network analysis, web servers and proxies, monitoring and automation |
| [Internet & Communication](https://pickfoss.org/categories/internet/) | Browsers, email, messaging, torrent and RSS |
| [Office & Productivity](https://pickfoss.org/categories/office/) | Office suites, notes and knowledge, PDF tools, planning and finance |
| [3D & Visualization](https://pickfoss.org/categories/graphics3d/) | Modelling and animation, CAD and engineering, visualization |
| [Hacking & Pentest](https://pickfoss.org/categories/hacking/) | Recon and scanning, exploitation and password auditing, forensics and reverse engineering |
| [Education & Science](https://pickfoss.org/categories/education/) | Learning and study, science and math, reference and dictionaries |
| [Virtualization & Cloud](https://pickfoss.org/categories/virtualization/) | Hypervisors and VMs, containers and orchestration, cloud and self-hosting |

Turkish category pages use the same English slug under `/tr/`, for example `/tr/categories/terminal/`.

## Project highlights

- **Prerendering:** Every URL is written as complete HTML at build time, so search engines see the full content without executing JavaScript. The browser rendering is identical; CSS, fonts, theme, and markup are not altered.
- **Clean, path-based URLs:** No query strings for normal pages (`/apps/firefox/`, `/categories/`). English lives at the root, Turkish under `/tr/`, and every path segment and slug is English in both languages.
- **SEO:** Unique `<title>` and meta descriptions, self-referencing canonical URLs, `hreflang` (`en`, `tr`, `x-default`), Open Graph and Twitter cards, `article:*` meta tags, rich JSON-LD (WebSite, Organization, WebPage, CollectionPage, BreadcrumbList, ItemList, SoftwareApplication with `offers`, Article), `robots.txt`, a 1,298-URL `sitemap.xml`, bilingual RSS feeds, and `llms.txt`.
- **Legacy URL compatibility:** Old URLs such as `app.html?id=...`, `category.html?k=...`, and `index.html?lang=tr` redirect to their clean equivalents through a `noindex, follow` redirect page, since GitHub Pages cannot issue server-side 301 redirects.
- **Continuous delivery:** Every push to `main` runs build → verify → deploy via GitHub Actions.
- **Static asset integrity:** `assets/css/*` and other static files are copied byte-for-byte into `dist/`; the verification script checks SHA-256 equality on every build.

## URL structure

English (default, root):

| Page | URL |
| --- | --- |
| Home | `/` |
| Categories | `/categories/` |
| Category | `/categories/{category-id}/` |
| Application | `/apps/{app-id}/` |
| Search | `/search/` (supports `?q=...`) |
| Distributions | `/distros/` |
| Distribution | `/distros/{distro-id}/` |
| Chooser | `/chooser/` |
| Why FOSS? | `/why/` |
| About | `/about/` |
| Developers | `/developers/` |
| Guides | `/articles/` |
| Guide | `/articles/{article-id}/` |
| 404 | `/404.html` |

Turkish (`/tr/` prefix, all segments remain English):

| Page | URL |
| --- | --- |
| Home | `/tr/` |
| Categories | `/tr/categories/` |
| Category | `/tr/categories/{category-id}/` |
| Application | `/tr/apps/{app-id}/` |
| Search | `/tr/search/` (supports `?q=...`) |
| Distributions | `/tr/distros/` |
| Distribution | `/tr/distros/{distro-id}/` |
| Chooser | `/tr/chooser/` |
| Why FOSS? | `/tr/why/` |
| About | `/tr/about/` |
| Developers | `/tr/developers/` |
| Guides | `/tr/articles/` |
| Guide | `/tr/articles/{article-id}/` |

Every page is generated in both languages: 649 routes × 2 = 1,298 indexable URLs, plus `/404.html` and 12 legacy redirect pages.

### Redirects and language behavior

- Legacy `.html` addresses (`*.html?id=...`, `*.html?k=...`, `*.html?lang=tr`, `/index.html`) redirect to their clean equivalents through `noindex, follow` pages. The redirect is client-side because GitHub Pages cannot send server-side 301 responses; the pages contain complete HTML.
- On clean URLs the language always comes from the **path** (`/tr/...` is Turkish, the root is English). Every segment outside the `/tr/` prefix is English (for example `/tr/apps/firefox/` and `/tr/articles/...`). The stored preference (`lp-lang`) is only used to redirect the root `/` to `/tr/` and to resolve legacy `.html` URLs. The language switch goes to the matching clean URL and updates the preference.
- Search result pages (`?q=...`) receive `noindex, follow` and are disallowed in `robots.txt`.
- Unknown paths receive a real HTTP 404 response from GitHub Pages and render `/404.html` (no soft 404).

## Repository layout

```text
.
├── *.html
├── assets/
│   ├── css/
│   ├── fonts/
│   ├── img/
│   └── js/
│       ├── boot.js
│       ├── core/
│       ├── data/
│       │   └── apps/
│       └── pages/
├── scripts/
│   ├── build.mjs
│   └── verify.mjs
├── .github/
│   └── workflows/
│       ├── ci.yml
│       └── deploy.yml
├── site.webmanifest
├── llms.txt
├── robots.txt
├── sitemap.xml
├── README.md
├── README.tr.md
└── dist/
```

| Path | Purpose |
| --- | --- |
| `*.html` | Source HTML templates used for development and as JSDOM templates. |
| `assets/css/` | Visual layer (base, layout, components). |
| `assets/fonts/`, `assets/img/` | Local fonts, icons, distro logos, and Open Graph images. |
| `assets/js/boot.js` | Client bootstrap and render orchestration. |
| `assets/js/core/routes.js` | Clean URL resolution, `href` generation, and legacy URL mapping. |
| `assets/js/core/config.js` | `LP.param`, `LP.prefs`, and `LP.config` (including `siteUrl`). |
| `assets/js/core/i18n.js` | Language initialization and synchronization. |
| `assets/js/core/layout.js` | Header, footer, navigation, language and theme controls. |
| `assets/js/core/seo.js` | Meta tags, canonical, hreflang, Open Graph, and JSON-LD. |
| `assets/js/core/ui.js`, `store.js`, `theme.js`, `icons.js` | Shared UI helpers, storage, theme handling, and SVG icons. |
| `assets/js/data/apps/*.js` | Application catalogue grouped by category (555 apps). |
| `assets/js/data/distros.js` | Distribution catalogue and comparison metadata (60 distros). |
| `assets/js/data/categories.js` | 15 categories with subcategories. |
| `assets/js/data/articles.js` | 10 bilingual, long-form guides with metadata and structured content. |
| `assets/js/data/developers.js` | Project members. |
| `assets/js/data/flatpak.js` | Flathub helper data for search. |
| `assets/js/data/ui.js` | Interface strings and chooser questions in English and Turkish. |
| `assets/js/pages/` | Page modules: home, categories, category, app, search, distros, distro, chooser, articles, article, why, about, developers, not-found. |
| `scripts/build.mjs` | JSDOM prerender pipeline plus sitemap, feeds, robots.txt, and legacy stubs. |
| `scripts/verify.mjs` | Build output audit for links, metadata, schema, feeds, sitemap, and assets. |
| `.github/workflows/deploy.yml` | `main` push → build + verify + GitHub Pages deployment. |
| `.github/workflows/ci.yml` | Pull requests and non-`main` branches → build + verify. |
| `site.webmanifest` | PWA manifest with icons and shortcuts. |
| `llms.txt` | LLM-friendly overview of the site and its content. |
| `robots.txt`, `sitemap.xml` | Crawler policy and route inventory. |
| `dist/` | Generated output; ignored by Git and produced in CI. |

## How the build pipeline works

1. **Load site data:** `build.mjs` executes `config.js`, `routes.js`, `store.js`, and the `data/` files inside JSDOM, then reads applications, distributions, categories, and guides.
2. **Prerender:** One JSDOM window is opened per page type and language. Inside that window, `history.replaceState` and `LP.boot.render(page)` run the real page code for every entity, and `document.documentElement.outerHTML` is written out. The output is the same markup the browser renders.
3. **Post-process:** In-page asset paths are made root-absolute (`/assets/...`), scripts receive `defer`, the legacy URL redirect script is inserted into `<head>`, RSS autodiscovery links are added, and the obsolete "JavaScript required" `<noscript>` note is removed.
4. **Generated files:** `dist/` contains every HTML page, `sitemap.xml` (1,298 URLs with `hreflang` alternates and `lastmod`), `robots.txt`, `feed.xml`, `tr/feed.xml`, `llms.txt`, `site.webmanifest`, `CNAME`, `.nojekyll`, legacy redirect pages, `legacy-redirect.js`, and a copy of `assets/`.
5. **Verification:** `verify.mjs` checks that sitemap files exist, canonical/hreflang/OG/robots/JSON-LD values are consistent, no internal links are broken, RSS and sitemap XML are valid, and static assets are byte-identical to their source files.

## Local development

Requirements: Node.js 20+ (CI uses Node 22). No extra tools are needed for GitHub Pages deployment.

```bash
npm ci
npm run build
npm run verify
npm run preview
```

- `npm ci` installs dependencies (`jsdom` and `node-html-parser`).
- `npm run build` renders every page into `dist/`.
- `npm run verify` audits SEO, links, feeds, and assets.
- `npm run preview` serves `dist/` at http://localhost:8080.

Notes:

- `npm run build` takes roughly 17–20 seconds and writes 1,299 HTML pages.
- Root-level `*.html` files are development templates; preview the generated `dist/` output rather than serving the repository root directly.
- The build derives `CNAME` from `LP.config.siteUrl` in `assets/js/core/config.js` (`https://pickfoss.org` becomes `CNAME: pickfoss.org`). Update that value before using a different domain.
- Sitemap `lastmod` values come from `published`/`updated` dates for guides and from git history for other pages. A shallow clone (without `fetch-depth: 0`) falls back to the build date; the workflow fetches full history.

## First-time GitHub Pages setup

1. Push the repository to GitHub (for example `pickfoss-site`) with `main` as the default branch.
2. In the repository, open **Settings → Pages → Build and deployment → Source** and choose **GitHub Actions**.
3. Under **Settings → Pages → Custom domain**, enter `pickfoss.org` and point DNS to GitHub Pages:
   - Apex `A` records: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`.
   - Optional `www` `CNAME`: `<username>.github.io`.
   - The build already writes `dist/CNAME`; the domain is attached after the Actions deployment.
4. Enable **Enforce HTTPS**.
5. Push to `main` (or run **Actions → Deploy to GitHub Pages → Run workflow**). The workflow publishes the site after build and verification pass.

After the first deployment:

- Confirm that `https://pickfoss.org/sitemap.xml` and `https://pickfoss.org/robots.txt` are reachable.
- Submit `sitemap.xml` to Google Search Console and Bing Webmaster Tools, adding both `https://pickfoss.org/` and `https://pickfoss.org/tr/` as properties.
- Because legacy `.html` URLs redirect client-side rather than with a 301, it is normal for new URLs to take a few weeks to settle in Search Console after the change. The redirect pages still move visitors to the right destination.

## Adding new content

### New guide / article

1. Add a new article object to `assets/js/data/articles.js` with `id`, `published`, `updated`, `title.tr`/`title.en`, `summary.tr`/`summary.en`, `level`, `tags`, `sections`, and related fields. Copying and updating an existing entry is the easiest route. Keep `id` lowercase ASCII with hyphens.
2. Run `npm run build && npm run verify` locally.
3. Commit and push to `main`.

After the push, Actions automatically:

- Generates `/articles/{id}/` and `/tr/articles/{id}/` as complete HTML.
- Adds `<title>`, meta description, `og:type=article`, `article:published_time`, `article:modified_time`, `article:section`, `article:tag`, `Article` + `BreadcrumbList` JSON-LD, and RSS items.
- Updates the `ItemList` schema on the guide listing pages.
- Adds both language URLs and their alternates to `sitemap.xml` and refreshes `feed.xml` and `tr/feed.xml`.
- Publishes the site.

### New application / distribution / category

Update the relevant data file and push: `assets/js/data/apps/*.js`, `assets/js/data/distros.js`, or `assets/js/data/categories.js`. The build automatically generates the new pages, category listings, search index, sitemap entries, feeds, and JSON-LD `ItemList` / `SoftwareApplication` nodes.

## Verification and quality assurance

`npm run verify` runs after every build and checks:

- 1,299 HTML pages (1,298 sitemap URLs plus 404), 47,145 internal links, 120 static assets, and 1,299 JSON-LD blocks.
- Correct `lang`, `<title>`, meta description, `robots`, canonical, `hreflang` (`en`/`tr`/`x-default`), `og:url`, `og:title`, `og:description`, `og:image`, and `twitter:card` on every page.
- Page-type-specific JSON-LD (`SoftwareApplication`, `Article`, `CollectionPage`, `SearchResultsPage`, and others).
- Sitemap `loc`/`lastmod`/alternate consistency and file mapping, RSS feed validity, `robots.txt`, and `noindex, follow` on redirect pages.
- SHA-256 equality between every `assets/` file and its `dist/assets/` copy, proving the static layer was copied unchanged.

For visual regression checks during development, serve the source pages and the `dist/` pages on different ports and compare full-page screenshots with headless Firefox. The last comparison in this project matched pixel-for-pixel at 1280×900 desktop and 390×844 mobile, in dark and light themes, in English and Turkish, across every page type.

## Technical notes

- `LP.routes` (`assets/js/core/routes.js`) resolves clean URLs and also generates every internal link through `href(page, id, lang)`. `legacyToClean` rewrites legacy `.html` links in guide content to clean URLs at runtime.
- `LP.param` reads `id`/`k`/`lang` from the path on clean URLs while keeping legacy query parameters backward compatible.
- `seo.js` always builds canonical and schema URLs as absolute URLs from `LP.config.siteUrl`, so subdirectories and preview environments do not break them.
- JSDOM has no real `localStorage` during the build, so language and theme preferences fall back to their defaults (English, dark), matching the first paint of the static HTML in a browser.
- The search page requests the external Flathub API; if the API cannot be reached, it falls back to an offline result/alternative view after a 9-second timeout.

## Credits

PickFOSS is an independent, community-maintained guide. Visit the [About page](https://pickfoss.org/about/) for methodology, references, and credits, and the [Developers page](https://pickfoss.org/developers/) for the project team.
