# PickFOSS — Open Source & Free Software Guide

<p align="center">
  <a href="README.tr.md"><img src="https://img.shields.io/badge/README-T%C3%BCrk%C3%A7e-E30A17?style=for-the-badge&logo=googletranslate&logoColor=white" alt="Türkçe README"></a>
  <a href="https://pickfoss.org/"><img src="https://img.shields.io/badge/Live%20site-pickfoss.org-0A4D47?style=for-the-badge&logo=firefoxbrowser&logoColor=white" alt="Live site"></a>
  <a href="https://pickfoss.org/tr/"><img src="https://img.shields.io/badge/T%C3%BCrk%C3%A7e%20site-pickfoss.org%2Ftr%2F-C8102E?style=for-the-badge&logo=googletranslate&logoColor=white" alt="Türkçe site"></a>
</p>

**Prefer Turkish?** Click the **Türkçe README** button above or open [README.tr.md](README.tr.md).

PickFOSS is an independent guide to open source and free software, covering Linux distributions, custom ROMs and open-source apps. It speaks English and Turkish. Right now it covers 1142 hand picked apps, 60 Linux distros with 60 installation guides, 18 software categories, 68 in-depth guides, 32 detailed use cases (each on its own page), a Linux chooser with a 12 question quick quiz and a 22 question detailed one, and a Mobile section with 16 custom ROMs, 324 supported phones, 926 open-source mobile apps in 12 categories and a 15 question ROM chooser. This repo holds the source and the static site pipeline that turns every page into real HTML at build time.

The site is hosted on GitHub Pages and it's fully static. Every push to `main` rebuilds it, checks the output and deploys. Add a guide, an app, a distro or a use case and it gets its own prerendered page, sitemap entry, RSS item and schema.org data on the next build.

- Live site (English): https://pickfoss.org/
- Live site (Turkish): https://pickfoss.org/tr/

## By the numbers

| Metric | Value |
| --- | --- |
| Open source applications | 1142 |
| Linux distributions | 60 |
| Software categories | 18 |
| Distribution installation guides | 60 (one for every distribution) |
| Custom ROMs | 16 |
| Supported phones | 324 (25 brands, including 17 POCO X models) |
| Mobile app categories | 12 |
| Open source mobile apps | 926 (selected from the F-Droid index and official sources) |
| Linux chooser questions | 12 quick or 22 detailed |
| ROM chooser questions | 15 |
| Detailed use cases | 32 (one dedicated bilingual page per use case) |
| Languages | 2 (English at `/` and Turkish under `/tr/`) |
| Indexable prerendered URLs | 5.358 (2.679 routes × 2 languages) |
| Generated HTML pages | 5.359 (5.358 indexable pages plus `/404.html`) |
| Legacy redirect pages | 12 |

## Site tour

A quick look at what every page gives you. Every English URL has a Turkish twin under `/tr/` with the same English slug.

| Page | English | Türkçe | What visitors find |
| --- | --- | --- | --- |
| Home | [`/`](https://pickfoss.org/) | [`/tr/`](https://pickfoss.org/tr/) | A hero with live counters for categories, apps, distros and the open source promise. There is a terminal style install demo, a Pardus badge, three tool cards for distros, the chooser and app search, the category grid, a Why FOSS promo, featured apps, the guides panel and three core principles. |
| Categories | [`/categories/`](https://pickfoss.org/categories/) | [`/tr/categories/`](https://pickfoss.org/tr/categories/) | All 18 software categories with short descriptions, subcategory breakdowns and app counts. Every card opens the matching category page. |
| Apps catalogue | [`/apps/`](https://pickfoss.org/apps/) | [`/tr/apps/`](https://pickfoss.org/tr/apps/) | All 1142 open-source apps on one page with instant search, 18 category filter chips and links to app detail pages; supports `?q=` and `?category=`. |
| Category detail | `/categories/{category-id}/` | `/tr/categories/{category-id}/` | Category intro, subcategory navigation and every app in that category. Each app shows its summary, licence, type label and a link to its detail page. There is also an empty state and breadcrumbs. |
| Application detail | `/apps/{app-id}/` | `/tr/apps/{app-id}/` | App overview, licence and type, quick start steps and tips, install commands for the matching package managers (APT, DNF, Flatpak, snap, pip, Cargo, Docker, script or source), copy buttons, official site and docs links, similar apps and `SoftwareApplication` structured data. |
| Search | [`/search/`](https://pickfoss.org/search/) | [`/tr/search/`](https://pickfoss.org/tr/search/) | Instant search across the catalogue and Flathub. It shows app metadata, verified and catalogue badges, developer and licence info, install commands, a link to the PickFOSS guide and open source alternatives for proprietary tools. If Flathub can't be reached it falls back to an offline view. `?q=` queries work. |
| Distributions | [`/distros/`](https://pickfoss.org/distros/) | [`/tr/distros/`](https://pickfoss.org/tr/distros/) | All 60 distros with base, package manager, desktop, release model, ease rating and best for labels. Quick filters for all, beginner, rolling, enterprise, privacy and gaming. Plus search, a recommended distros carousel, a Pardus badge and a link to the chooser. |
| Distribution detail | `/distros/{distro-id}/` | `/tr/distros/{distro-id}/` | Overview, who the distro is for, highlights, first step advice, technical specs, official website, similar distros, a chooser call to action and a link to the installation guide. |
| Distribution installation guide | `/distros/{distro-id}/install/` | `/tr/distros/{distro-id}/install/` | Step-by-step installation guide for every distribution: download and verification, USB media, installation steps, drivers, package manager commands, recommended apps, post-install checklist, troubleshooting and official references. |
| Choose Your Linux | [`/chooser/`](https://pickfoss.org/chooser/) | [`/tr/chooser/`](https://pickfoss.org/tr/chooser/) | Two ways in: a 12 question quick quiz or a 22 question detailed quiz. Both modes ask for a base distribution and init system preference; the detailed mode adds package manager, customisation, free software policy, modern hardware, gaming, maintenance and accessibility questions, including visual impairment. Both rank the top five matches with reasons and links, every selected answer can be marked Priority or Not my priority to weight it in the ranking, and every result has a share button that builds a PickFOSS branded card and a link that reproduces the same result. |
| Why FOSS? | [`/why/`](https://pickfoss.org/why/) | [`/tr/why/`](https://pickfoss.org/tr/why/) | Twelve linked sections: `#open-source` (terms, definitions and concepts often confused with open source), `#why-it-matters` (nine benefits, the four freedoms and a ten-row closed vs open source comparison), `#closed-source` (seven structural risks of closed-source ecosystems, real-world lessons, a balanced view and an interactive self-check), `#public-sector` (independence and six procurement principles), `#linux` (components and distribution families), `#pardus`, `#choosing` (recommended picks and a quick pick by need), `#myths` (seven myths and facts), `#everyday` (free software in a week), `#contribute`, `#getting-started` and `#faq` (with FAQ structured data). |
| Articles & Guides | [`/articles/`](https://pickfoss.org/articles/) | [`/tr/articles/`](https://pickfoss.org/tr/articles/) | The guide library with pinned guides first, level badges, reading times and a featured guide panel. Links out to apps and distros. |
| Guide detail | `/articles/{article-id}/` | `/tr/articles/{article-id}/` | Breadcrumb, title, level, reading time, publish and update dates, key points, table of contents, the full text, copyable code blocks, tables, callouts, embedded videos, external resources, sources, related guides and `Article` plus `BreadcrumbList` structured data. |
| Use Cases | [`/use-cases/`](https://pickfoss.org/use-cases/) | [`/tr/use-cases/`](https://pickfoss.org/tr/use-cases/) | 32 detailed starter packs for professions, sectors and purposes with search and group filters. Every card opens its own page, and the hero highlights the 32 detailed use cases without repeating catalogue counters. |
| Use case detail | `/use-cases/{use-case-id}/` | `/tr/use-cases/{use-case-id}/` | Full bilingual starter pack: 4 overview paragraphs and 6 goals, 6 recommended distributions, 14-18 open-source apps with verified install commands, 6 additional tools, 12 migration steps, 6 quick-start commands, a 10-item checklist, 6 pitfalls, 8-12 related guides, 6 categories, 6 related packs, links to the other 31 use cases and `Article` plus `BreadcrumbList` JSON-LD. |
| Mobile & Custom ROMs | [`/mobile/`](https://pickfoss.org/mobile/) | [`/tr/mobile/`](https://pickfoss.org/tr/mobile/) | Mobile hub with live counters (ROMs, phones, categories, apps), Mobile tools, F-Droid and derivative client information, 12 mobile app categories, recommended apps, featured ROMs, current ROMs, brand shortcuts and the ROM chooser promo. |
| Custom ROMs | [`/mobile/roms/`](https://pickfoss.org/mobile/roms/) | [`/tr/mobile/roms/`](https://pickfoss.org/tr/mobile/roms/) | All 16 custom ROMs with search and filters for privacy, security, customisation, Google-free, Pixel-like, gaming and active projects. |
| Custom ROM detail | `/mobile/roms/{rom-id}/` | `/tr/mobile/roms/{rom-id}/` | Real screenshot gallery with source and licence credits, overview, pros and cons, ratings, searchable supported phones, installation note, warnings, links, similar ROMs and `SoftwareApplication` structured data. |
| Supported phones | [`/mobile/devices/`](https://pickfoss.org/mobile/devices/) | [`/tr/mobile/devices/`](https://pickfoss.org/tr/mobile/devices/) | 324 phones with brand icon buttons, search, ROM support filter and release year filter. |
| Phone detail | `/mobile/devices/{device-id}/` | `/tr/mobile/devices/{device-id}/` | Detailed specifications, officially supported custom ROMs, real device image with credit, installation warnings, same-brand phones and `Product` structured data. |
| Mobile apps | [`/mobile/apps/`](https://pickfoss.org/mobile/apps/) | [`/tr/mobile/apps/`](https://pickfoss.org/tr/mobile/apps/) | 926 open-source Android apps selected from F-Droid and official sources across 12 categories, with search, category filters, licences, source code links and F-Droid pages. |
| Mobile app detail | `/mobile/apps/{app-id}/` | `/tr/mobile/apps/{app-id}/` | App summary, category, licence, source code, website, F-Droid link, install note and related apps from the same category. |
| ROM chooser | [`/mobile/chooser/`](https://pickfoss.org/mobile/chooser/) | [`/tr/mobile/chooser/`](https://pickfoss.org/tr/mobile/chooser/) | A 15 question chooser that ranks the top five matching ROMs with reasons, lets you pick up to 3 priorities, 2 interface styles and 2 Google service preferences, and supports Priority or Not my priority marks on answers, plus a PickFOSS-branded share card (PNG download), copyable result link and native sharing. |
| Mobile image credits | [`/mobile/credits/`](https://pickfoss.org/mobile/credits/) | [`/tr/mobile/credits/`](https://pickfoss.org/tr/mobile/credits/) | Sources, authors, licences and copyright notice for every ROM screenshot, phone image, brand icon and app icon used in the Mobile section. |
| About | [`/about/`](https://pickfoss.org/about/) | [`/tr/about/`](https://pickfoss.org/tr/about/) | Purpose, feature cards including the Use Cases entry, the free software definition and its benefits, Pardus and public sector context, methodology, references (FSF, GNU, OSI), credits and how to contribute. |
| Developers | [`/developers/`](https://pickfoss.org/developers/) | [`/tr/developers/`](https://pickfoss.org/tr/developers/) | The people behind PickFOSS and what they do. |
| 404 | `/404.html` | shown for unknown paths | A simple not found page with links back to the guide. Marked `noindex`. |

### The guide library

Guides come in English and Turkish and new ones get added over time. Pinned guides sit at the top of the library. Here are a few examples:

| Guide | English | Türkçe | Level | What it covers |
| --- | --- | --- | --- | --- |
| Linux installation guide | [`/articles/linux-installation-guide/`](https://pickfoss.org/articles/linux-installation-guide/) | [`/tr/articles/linux-installation-guide/`](https://pickfoss.org/tr/articles/linux-installation-guide/) | Beginner | A long beginner guide to installing Linux. USB writers, picking a distro, ISO verification, Secure Boot, disk permissions, live USB, dual boot, first boot and troubleshooting. |
| After installing Linux: the first 10 steps | [`/articles/linux-post-install-first-10-steps/`](https://pickfoss.org/articles/linux-post-install-first-10-steps/) | [`/tr/articles/linux-post-install-first-10-steps/`](https://pickfoss.org/tr/articles/linux-post-install-first-10-steps/) | Beginner | Updates, drivers, language and keyboard, Flatpak and Flathub, core apps, terminal basics, the filesystem, backups, security and privacy plus Windows equivalents. |
| Running open source AI on your own computer | [`/articles/run-open-source-ai-locally/`](https://pickfoss.org/articles/run-open-source-ai-locally/) | [`/tr/articles/run-open-source-ai-locally/`](https://pickfoss.org/tr/articles/run-open-source-ai-locally/) | Beginner | A 15 minute guide to running open source AI models locally. Hardware and RAM or VRAM sizing, open weight licences, Ollama, llama.cpp, Jan, GPT4All, AnythingLLM, Open WebUI, quantization, RAG with your own documents and security. |
| Build your own home server | [`/articles/build-your-own-home-server/`](https://pickfoss.org/articles/build-your-own-home-server/) | [`/tr/articles/build-your-own-home-server/`](https://pickfoss.org/tr/articles/build-your-own-home-server/) | Beginner | A 38 minute guide to building an open source home server from an old PC, mini PC or Raspberry Pi. Hardware sizing, Debian and Ubuntu setup, SSH hardening, Docker Compose, Nextcloud, Immich, Pi-hole, Jellyfin, Vaultwarden, Tailscale and WireGuard, Caddy HTTPS, 3-2-1 backups, updates and security. |
| Linux gaming guide | [`/articles/linux-gaming-guide/`](https://pickfoss.org/articles/linux-gaming-guide/) | [`/tr/articles/linux-gaming-guide/`](https://pickfoss.org/tr/articles/linux-gaming-guide/) | Beginner | A 34 minute guide to gaming on Linux. Steam and Steam Play, Proton versions, Wine 11 and prefixes, Protontricks, Lutris, Heroic Games Launcher, Bottles, MangoHud, GameMode and Gamescope, Bazzite vs CachyOS vs Nobara, the anti cheat reality and troubleshooting. |
| Privacy and security guide | [`/articles/privacy-and-security-guide/`](https://pickfoss.org/articles/privacy-and-security-guide/) | [`/tr/articles/privacy-and-security-guide/`](https://pickfoss.org/tr/articles/privacy-and-security-guide/) | Intermediate | A 41 minute guide to privacy from your data all the way to hardware. Threat modelling, data inventory, password managers and 2FA or passkeys, browser and search engine hardening, email and messaging, OS telemetry, DNS, VPN and Tor, disk and file encryption, network security, isolation, phones, social media, backups, secure disposal, physical and hardware security and incident response. |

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
| [Virtualization & Cloud](https://pickfoss.org/categories/virtualization/) | Hypervisors and VMs, containers and orchestration, cloud and self hosting |
| [Maps & Geospatial](https://pickfoss.org/categories/maps/) | Navigation and map viewers, GIS and spatial analysis, OpenStreetMap and field mapping |
| [Smart Home & IoT](https://pickfoss.org/categories/smarthome/) | Hubs and automation, device firmware and sensors, cameras, voice and security |
| [Personal Health & Tracking](https://pickfoss.org/categories/health/) | Fitness and activity, health and habit tracking, medical records and imaging |

Turkish category pages use the same English slug under `/tr/`, for example `/tr/categories/terminal/`.

## Project highlights

- **Prerendering:** every URL is written as complete HTML at build time. Search engines see all the content without running JavaScript. It looks the same in the browser. CSS, fonts, theme and markup don't change.
- **Clean URLs:** normal pages have no query strings (`/apps/firefox/`, `/categories/`). English lives at the root and Turkish under `/tr/`. Every path segment and slug stays English in both languages.
- **SEO:** unique titles and meta descriptions, self referencing canonicals, `hreflang` (`en`, `tr`, `x-default`), Open Graph and Twitter cards, `article:*` meta tags, JSON-LD (WebSite, Organization, WebPage, CollectionPage, BreadcrumbList, ItemList, SoftwareApplication with offers and Article), `robots.txt`, a 5.358 URL `sitemap.xml`, bilingual RSS feeds and `llms.txt`.
- **Use cases:** 32 detailed bilingual starter packs, each on its own page with 6 recommended distros, 14-18 apps with verified install commands, 6 additional tools, 12 migration steps, 6 quick-start commands, 10 checklist items, 6 pitfalls, 8-12 related guides, 6 categories, 6 related packs and links to every other use case.
- **Mobile section:** 16 custom ROMs with real screenshots and credits, 324 phones with brand icons and filters, 926 open-source mobile apps from F-Droid and official sources in 12 categories with F-Droid client and derivative information, and a 15-question ROM chooser with a downloadable PNG share card and shareable result link.
- **Theme customizer:** a header palette menu switches between light and dark modes and six color themes (Turquoise & Amber, Lavender & Rose, Ocean & Coral, Forest & Gold, Rose & Turquoise, Slate & Copper). The choice is saved across pages and both languages with no flash on load.
- **Old URL support:** old links like `app.html?id=...`, `category.html?k=...` and `index.html?lang=tr` still work. They land on a `noindex, follow` page that sends you to the clean URL. GitHub Pages can't send server side 301s so the redirect happens in the browser.
- **Continuous delivery:** every push to `main` runs build, verify and deploy through GitHub Actions.
- **Static assets stay untouched:** files under `assets/` are copied into `dist/` byte for byte. The verify script checks SHA-256 hashes on every build.

## URL structure

English lives at the root:

| Page | URL |
| --- | --- |
| Home | `/` |
| Categories | `/categories/` |
| Apps catalogue | `/apps/` (supports `?q=...`, `?category=...`) |
| Category | `/categories/{category-id}/` |
| Application | `/apps/{app-id}/` |
| Search | `/search/` (supports `?q=...`) |
| Distributions | `/distros/` |
| Distribution | `/distros/{distro-id}/` |
| Distribution installation guide | `/distros/{distro-id}/install/` |
| Chooser | `/chooser/` |
| Why FOSS? | `/why/` |
| About | `/about/` |
| Developers | `/developers/` |
| Guides | `/articles/` |
| Guide | `/articles/{article-id}/` |
| Use cases | `/use-cases/` |
| Use case | `/use-cases/{use-case-id}/` |
| Mobile hub | `/mobile/` |
| Custom ROMs | `/mobile/roms/` |
| Custom ROM | `/mobile/roms/{rom-id}/` |
| Supported phones | `/mobile/devices/` |
| Phone | `/mobile/devices/{device-id}/` |
| Mobile apps | `/mobile/apps/` |
| Mobile app | `/mobile/apps/{app-id}/` |
| ROM chooser | `/mobile/chooser/` |
| Mobile image credits | `/mobile/credits/` |
| 404 | `/404.html` |

Turkish sits under `/tr/` and every segment stays English:

| Page | URL |
| --- | --- |
| Home | `/tr/` |
| Categories | `/tr/categories/` |
| Apps catalogue | `/tr/apps/` (supports `?q=...`, `?category=...`) |
| Category | `/tr/categories/{category-id}/` |
| Application | `/tr/apps/{app-id}/` |
| Search | `/tr/search/` (supports `?q=...`) |
| Distributions | `/tr/distros/` |
| Distribution | `/tr/distros/{distro-id}/` |
| Distribution installation guide | `/tr/distros/{distro-id}/install/` |
| Chooser | `/tr/chooser/` |
| Why FOSS? | `/tr/why/` |
| About | `/tr/about/` |
| Developers | `/tr/developers/` |
| Guides | `/tr/articles/` |
| Guide | `/tr/articles/{article-id}/` |
| Use cases | `/tr/use-cases/` |
| Use case | `/tr/use-cases/{use-case-id}/` |
| Mobile hub | `/tr/mobile/` |
| Custom ROMs | `/tr/mobile/roms/` |
| Custom ROM | `/tr/mobile/roms/{rom-id}/` |
| Supported phones | `/tr/mobile/devices/` |
| Phone | `/tr/mobile/devices/{device-id}/` |
| Mobile apps | `/tr/mobile/apps/` |
| Mobile app | `/tr/mobile/apps/{app-id}/` |
| ROM chooser | `/tr/mobile/chooser/` |
| Mobile image credits | `/tr/mobile/credits/` |

Every page exists in both languages. That's 2.679 routes times 2 which gives 5.358 indexable URLs, plus `/404.html` and 12 legacy redirect pages.

### Redirects and language behavior

- Old `.html` addresses (`*.html?id=...`, `*.html?k=...`, `*.html?lang=tr`, `/index.html`) go to their clean versions through `noindex, follow` pages. The redirect happens in the browser because GitHub Pages can't send server side 301s. The pages still contain full HTML.
- On clean URLs the language comes from the path. `/tr/...` is Turkish and the root is English. Every segment outside `/tr/` is English, like `/tr/apps/firefox/` and `/tr/articles/...`. The saved preference (`lp-lang`) is only used to send the root `/` to `/tr/` and to resolve old `.html` URLs. The language switch button goes to the matching clean URL and updates the preference.
- Search result pages (`?q=...`) get `noindex, follow` and are blocked in `robots.txt`.
- Unknown paths get a real HTTP 404 from GitHub Pages and show `/404.html`. No soft 404s.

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
| `assets/css/` | The visual layer: base, layout and components. |
| `assets/fonts/`, `assets/img/` | Local fonts, icons, distro logos and Open Graph images. |
| `assets/js/boot.js` | Client bootstrap and render flow. |
| `assets/js/core/routes.js` | Clean URL parsing, `href` generation and legacy URL mapping. |
| `assets/js/core/config.js` | `LP.param`, `LP.prefs` and `LP.config` including `siteUrl`. |
| `assets/js/core/i18n.js` | Language setup and sync. |
| `assets/js/core/layout.js` | Header, footer, navigation, language and theme controls. |
| `assets/js/core/seo.js` | Meta tags, canonical, hreflang, Open Graph and JSON-LD. |
| `assets/js/core/ui.js`, `store.js`, `theme.js`, `icons.js` | Shared UI helpers, storage, theme handling and SVG icons. |
| `assets/js/data/apps/*.js` | App catalogue grouped by category. 1142 apps in total. |
| `assets/js/data/distros.js` | Distro catalogue and comparison data. 60 distros. |
| `assets/js/data/categories.js` | 18 categories with their subcategories. |
| `assets/js/data/articles/*.js` | Bilingual content and metadata for the long guides, one module per guide id. |
| `assets/js/data/developers.js` | Project members. |
| `assets/js/data/flatpak.js` | Flathub helper data for search. |
| `assets/js/data/ui.js` | Interface strings for English and Turkish plus the Linux chooser questions. |
| `assets/js/data/mobile-ui.js` | Interface strings for the Mobile section in English and Turkish, the 15 ROM chooser questions and the share card texts. |
| `assets/js/data/mobile-roms.js` | 16 custom ROMs with bilingual descriptions, ratings, features and credited real screenshots. |
| `assets/js/data/mobile-devices.js` | 324 phones with specifications, real device images, image credits and supported ROM links. |
| `assets/js/data/mobile-brands.js` | 25 brand entries with icon paths and icon credits. |
| `assets/js/data/mobile-apps.js`, `assets/js/data/mobile-app-categories.js` | 926 open-source mobile apps from F-Droid and official sources and their 12 categories. |
| `assets/js/data/distro-guides/*.js` | Installation guide data for all 60 Linux distributions. |
| `assets/js/data/use-cases-*.js` | 32 bilingual detailed use cases with distro, app, step, command and checklist data. |
| `assets/img/mobile/` | Real ROM screenshots, phone images, brand icons and app icons used by the Mobile section. |
| `assets/js/pages/` | Page modules: home, categories, category, app, search, distros, distro, distro-install, chooser, articles, article, why, about, developers, not-found, mobile, mobile-roms, mobile-rom, mobile-devices, mobile-device, mobile-apps, mobile-app, mobile-chooser, mobile-credits, usecases and use-case. |
| `scripts/build.mjs` | JSDOM prerender pipeline plus sitemap, feeds, robots.txt and legacy stubs. |
| `scripts/verify.mjs` | Build output audit for links, metadata, schema, feeds, sitemap and assets. |
| `.github/workflows/deploy.yml` | Push to `main` builds, verifies and deploys to GitHub Pages. |
| `.github/workflows/ci.yml` | Pull requests and non `main` branches build and verify only. |
| `site.webmanifest` | PWA manifest with icons and shortcuts. |
| `llms.txt` | A quick overview of the site and its content for LLMs. |
| `robots.txt`, `sitemap.xml` | Crawler policy and the route list. |
| `dist/` | Generated output. Ignored by Git and built in CI. |

## How the build pipeline works

1. **Load the site data.** `build.mjs` runs `config.js`, `routes.js`, `store.js` and the `data/` files inside JSDOM. Then it reads the apps, distros, categories, guides, distribution installation guides, mobile ROMs, phones, brands, apps and use cases.
2. **Prerender.** It opens one JSDOM window per page type and language. Inside that window `history.replaceState` and `LP.boot.render(page)` run the real page code for every entry and the result is written with `document.documentElement.outerHTML`. That's the same markup the browser uses.
3. **Post process.** Asset paths inside the page become root absolute (`/assets/...`), scripts get `defer`, the old URL redirect script goes into `<head>`, RSS autodiscovery links are added and the old "JavaScript required" `<noscript>` note is removed.
4. **Write the files.** `dist/` gets every HTML page, `sitemap.xml` with 5.358 URLs and their `hreflang` alternates and `lastmod`, `robots.txt`, `feed.xml`, `tr/feed.xml`, `llms.txt`, `site.webmanifest`, `CNAME` when needed, `.nojekyll`, the legacy redirect pages, `legacy-redirect.js` and a copy of `assets/`.
5. **Verify.** `verify.mjs` checks that sitemap files exist, canonical, hreflang, Open Graph, robots and JSON-LD values line up, no internal link is broken, the RSS and sitemap XML are valid and the static assets match their source files byte for byte.

## Local development

You need Node.js 20 or newer. CI uses Node 22. Nothing else is needed for GitHub Pages.

```bash
npm ci
npm run build
npm run verify
npm run preview
```

- `npm ci` installs `jsdom` and `node-html-parser`.
- `npm run build` renders every page into `dist/`.
- `npm run verify` checks SEO, links, feeds and assets.
- `npm run preview` serves `dist/` at http://localhost:8080.

A few notes:

- A build takes about ten minutes and writes 5.359 HTML pages.
- The `*.html` files at the repo root are development templates. Preview the generated `dist/` output instead of serving the repo root.
- The build gets `CNAME` from `LP.config.siteUrl` in `assets/js/core/config.js`. Right now it's `https://pickfoss.org`. If that's a `.github.io` host no `CNAME` file is written. Update the value if you move to another domain.
- Sitemap `lastmod` values come from `published` and `updated` for guides and from git history for everything else. A shallow clone without `fetch-depth: 0` falls back to the build date. The workflow fetches full history.

## First time GitHub Pages setup

1. Push the repo to GitHub. Something like `pickfoss-site` works. Keep `main` as the default branch.
2. Open the repo settings, go to **Pages** then **Build and deployment** and set **Source** to **GitHub Actions**.
3. The build already handles `CNAME` for custom domains. For `pickfoss.org` you don't need to add one.
4. Enable **Enforce HTTPS** if you're on a custom domain.
5. Push to `main` or run **Actions → Deploy to GitHub Pages → Run workflow**. The site goes live after build and verify pass.

Once it's live:

- `https://pickfoss.org/sitemap.xml` and `https://pickfoss.org/robots.txt` should load.
- Submit `sitemap.xml` to Google Search Console and Bing Webmaster Tools. Add both `https://pickfoss.org/` and `https://pickfoss.org/tr/`.
- Old `.html` URLs redirect in the browser, not with a 301. It's normal if new URLs take a few weeks to settle in Search Console. Visitors still end up in the right place.

## Adding new content

### New guide or article

1. Add a new article module at `assets/js/data/articles/{id}.js`, where the file name matches the article `id`, and add its script tag to `index.html`, `articles.html` and `article.html` in the same order. It needs `id`, `published`, `updated`, `title.tr` and `title.en`, `summary.tr` and `summary.en`, `level`, `tags`, `sections` and the related fields. Copying an existing module and editing it is the easiest way. Keep the `id` lowercase ASCII with hyphens.
2. Run `npm run build && npm run verify` locally.
3. Commit and push to `main`.

GitHub Actions then does the rest:

- Creates `/articles/{id}/` and `/tr/articles/{id}/` as complete HTML.
- Adds `<title>`, the meta description, `og:type=article`, `article:published_time`, `article:modified_time`, `article:section`, `article:tag`, `Article` and `BreadcrumbList` JSON-LD and the RSS item.
- Updates the `ItemList` schema on the guide list pages.
- Adds both language URLs and their alternates to `sitemap.xml` and refreshes `feed.xml` and `tr/feed.xml`.
- Deploys the site.

### New application, distribution or category

Just edit the matching data file and push. That's `assets/js/data/apps/*.js`, `assets/js/data/distros.js` or `assets/js/data/categories.js`. The build creates the new pages, category listings, search index entries, sitemap records, feed items and the `ItemList` or `SoftwareApplication` JSON-LD for you.

### New mobile ROM, phone, mobile app or installation guide

- **Custom ROM:** add an entry to `assets/js/data/mobile-roms.js` with bilingual text, ratings, features and screenshot credits. Screenshots and logos go under `assets/img/mobile/roms/{id}/` and must carry source, author and licence details.
- **Phone:** add an entry to `assets/js/data/mobile-devices.js` with specifications, image credit and supported ROM IDs; put the real image under `assets/img/mobile/devices/{id}.webp`.
- **Mobile app:** add an entry to `assets/js/data/mobile-apps.js` (category from `assets/js/data/mobile-app-categories.js`). Apps must be open source and include licence and source links.
- **Distribution installation guide:** edit the matching file under `assets/js/data/distro-guides/` or add a new guide object for the distribution; the build renders `/distros/{id}/install/` in both languages.

### New use case

Edit the matching group file under `assets/js/data/use-cases-public.js`, `use-cases-society.js`, `use-cases-tech.js` or `use-cases-creative.js`. Keep both `tr` and `en` text for every field, use existing app, distro, article, category and use case IDs, and double-check counts before building. The build adds the new card to `/use-cases/`, creates `/use-cases/{id}/` and `/tr/use-cases/{id}/` with full metadata and schema, and updates the sitemap automatically.

Run `npm run build && npm run verify` after any change.

## Verification and quality checks

`npm run verify` runs after every build and checks:

- 5.359 HTML pages (5.358 sitemap URLs plus 404), 246.190 internal links, 1.971 static assets and 5.359 JSON-LD blocks.
- The right `lang`, `<title>`, meta description, `robots`, canonical, `hreflang` (`en`, `tr`, `x-default`), `og:url`, `og:title`, `og:description`, `og:image` and `twitter:card` on every page.
- Page specific JSON-LD like `SoftwareApplication`, `Article`, `CollectionPage` and `SearchResultsPage`.
- Sitemap `loc`, `lastmod` and alternate values plus the file matches. RSS validity. `robots.txt`. `noindex, follow` on redirect pages.
- SHA-256 hashes for every file under `assets/` against its copy in `dist/assets/`. That proves the static layer is copied without changes.

For visual checks while working you can serve the source pages and the `dist/` pages on different ports and compare full page screenshots with headless Firefox. Last time we did that at 1280×900 desktop and 390×844 mobile, dark and light, English and Turkish, across every page type. The output matched pixel for pixel.

## Technical notes

- `LP.routes` in `assets/js/core/routes.js` resolves clean URLs and generates every internal link through `href(page, id, lang)`. `legacyToClean` turns old `.html` links inside guide content into clean URLs at runtime.
- `LP.param` reads `id`, `k` and `lang` from the path on clean URLs and still understands the old query parameters.
- `seo.js` always builds canonical and schema URLs as absolute URLs from `LP.config.siteUrl`. That way subdirectories and preview environments don't break them.
- During the build JSDOM doesn't have a real `localStorage`. Language and theme fall back to English and dark. That matches what people see first in a real browser.
- The search page calls the Flathub API. If it can't reach it, it shows the offline result view after a 9 second timeout.
- Use case routes are clean URLs under `/use-cases/`: `/use-cases/` is the hub and `/use-cases/{use-case-id}/` is the detail page in both languages. Every detail page lists the other 31 use cases and links back to the hub.
- Mobile routes are nested clean URLs under `/mobile/` (`/mobile/roms/{id}/`, `/mobile/devices/{id}/`, `/mobile/apps/{id}/`). All of them are generated by `LP.routes.href` and resolved by `LP.routes.parsePath`.
- The ROM chooser has 15 questions and stores answers in the session and in a shareable `?a=` link. Its share modal builds a PickFOSS-branded PNG card on a canvas with the same UI as the Linux chooser.
- Mobile app data comes from the F-Droid index; app icons belong to their developers and are credited on the Mobile credits page. ROM screenshots and phone images carry per-image source, author and licence metadata.

## License

- Source code (build scripts, JavaScript, CSS, HTML templates and tooling) is licensed under the **GNU General Public License v2.0** — see [LICENSE](LICENSE).
- Website content (guides, articles, descriptions, translations and data) is licensed under **Creative Commons Attribution-ShareAlike 4.0 International** — see [LICENSE-CONTENT](LICENSE-CONTENT).
