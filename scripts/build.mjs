import fs from "node:fs";
import fsp from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { execFileSync } from "node:child_process";
import { JSDOM, ResourceLoader, VirtualConsole } from "jsdom";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const DIST = path.join(ROOT, "dist");

const TEMPLATE_OF = {
  home: "index.html",
  categories: "categories.html",
  apps: "apps.html",
  category: "category.html",
  app: "app.html",
  search: "app-search.html",
  distros: "distros.html",
  distro: "distro.html",
  chooser: "chooser.html",
  articles: "articles.html",
  article: "article.html",
  why: "why.html",
  about: "about.html",
  developers: "developers.html",
  distroinstall: "distro-install.html",
  mobile: "mobile.html",
  mobileroms: "mobile-roms.html",
  mobilerom: "mobile-rom.html",
  rominstall: "mobile-rom-install.html",
  mobiledevices: "mobile-devices.html",
  mobiledevice: "mobile-device.html",
  mobilechooser: "mobile-chooser.html",
  mobilecredits: "mobile-credits.html",
  mobileapps: "mobile-apps.html",
  mobileapp: "mobile-app.html",
  usecases: "use-cases.html",
  usecase: "use-case.html",
  notfound: "404.html"
};

const STATIC_PAGES = [
  "home",
  "categories",
  "apps",
  "distros",
  "chooser",
  "search",
  "articles",
  "why",
  "about",
  "developers",
  "mobile",
  "mobileroms",
  "mobiledevices",
  "mobilechooser",
  "mobilecredits",
  "mobileapps",
  "usecases"
];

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

const LEGACY_FILE_TO_PAGE = {
  "index.html": "home",
  "categories.html": "categories",
  "category.html": "category",
  "app.html": "app",
  "app-search.html": "search",
  "distros.html": "distros",
  "distro.html": "distro",
  "chooser.html": "chooser",
  "why.html": "why",
  "about.html": "about",
  "developers.html": "developers",
  "articles.html": "articles",
  "article.html": "article",
  "404.html": "notfound"
};

const SEGMENTS = {
  categories: { en: "categories", tr: "categories" },
  app: { en: "apps", tr: "apps" },
  apps: { en: "apps", tr: "apps" },
  search: { en: "search", tr: "search" },
  distros: { en: "distros", tr: "distros" },
  distro: { en: "distros", tr: "distros" },
  chooser: { en: "chooser", tr: "chooser" },
  why: { en: "why", tr: "why" },
  about: { en: "about", tr: "about" },
  developers: { en: "developers", tr: "developers" },
  articles: { en: "articles", tr: "articles" },
  article: { en: "articles", tr: "articles" },
  distroinstall: { en: "distros", tr: "distros" },
  mobile: { en: "mobile", tr: "mobile" },
  mobileroms: { en: "mobile/roms", tr: "mobile/roms" },
  mobilerom: { en: "mobile/roms", tr: "mobile/roms" },
  rominstall: { en: "mobile/roms", tr: "mobile/roms" },
  mobiledevices: { en: "mobile/devices", tr: "mobile/devices" },
  mobiledevice: { en: "mobile/devices", tr: "mobile/devices" },
  mobilechooser: { en: "mobile/chooser", tr: "mobile/chooser" },
  mobilecredits: { en: "mobile/credits", tr: "mobile/credits" },
  mobileapps: { en: "mobile/apps", tr: "mobile/apps" },
  mobileapp: { en: "mobile/apps", tr: "mobile/apps" },
  usecases: { en: "use-cases", tr: "use-cases" },
  usecase: { en: "use-cases", tr: "use-cases" }
};

const ARTICLE_ALIASES = {
  "linux-kurulum-baslangic": "linux-installation-guide",
  "linux-kurulum-sonrasi-ilk-10-adim": "linux-post-install-first-10-steps",
  "kamu-kurumlari-acik-kaynak-gecis": "public-sector-open-source-migration",
  "yerel-yapay-zeka-acik-kaynak": "run-open-source-ai-locally",
  "kendi-sunucunu-kur-docker-rehberi": "build-your-own-home-server",
  "linux-oyun-rehberi": "linux-gaming-guide",
  "bios-uefi-detayli-rehber": "bios-uefi-guide",
  "gizlilik-mahremiyet-ipuclari": "privacy-and-security-guide",
};

const TR_SEGMENT_ALIASES = {
  kategoriler: "categories",
  "kullanim-alanlari": "use-cases",
  uygulamalar: "apps",
  arama: "search",
  dagitimlar: "distros",
  secici: "chooser",
  neden: "why",
  hakkimizda: "about",
  gelistiriciler: "developers",
  makaleler: "articles",
  mobil: "mobile"
};

const today = new Date().toISOString().slice(0, 10);
const gitDateCache = new Map();

function log(...args) {
  console.log(...args);
}

function clearDir(dir) {
  fs.rmSync(dir, { recursive: true, force: true });
  fs.mkdirSync(dir, { recursive: true });
}

function ensureDir(filePath) {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
}

function gitLastMod(relPath) {
  if (gitDateCache.has(relPath)) return gitDateCache.get(relPath);
  let value = null;
  try {
    const out = execFileSync(
      "git",
      ["log", "-1", "--format=%cs", "--", relPath],
      { cwd: ROOT, encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }
    ).trim();
    if (/^\d{4}-\d{2}-\d{2}$/.test(out)) value = out;
  } catch (_) {}
  if (!value) value = today;
  gitDateCache.set(relPath, value);
  return value;
}

function maxDate(a, b) {
  if (!a) return b;
  if (!b) return a;
  return a > b ? a : b;
}

function escapeXml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function loadSiteData() {
  const dom = new JSDOM("<!DOCTYPE html><html><head></head><body></body></html>", {
    url: "https://pickfoss.org/",
    runScripts: "outside-only"
  });
  const w = dom.window;

  const coreFiles = [
    "assets/js/core/routes.js",
    "assets/js/core/config.js",
    "assets/js/core/store.js"
  ];
  for (const rel of coreFiles) {
    w.eval(fs.readFileSync(path.join(ROOT, rel), "utf8"));
  }

  const indexHtml = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
  const dataScripts = [];
  const scriptRe = /<script src="assets\/(js\/data\/[^"]+)"><\/script>/g;
  let m;
  while ((m = scriptRe.exec(indexHtml))) {
    dataScripts.push("assets/" + m[1]);
  }
  if (!dataScripts.length) throw new Error("No data scripts found in index.html");

  for (const rel of dataScripts) {
    w.eval(fs.readFileSync(path.join(ROOT, rel), "utf8"));
  }

  const useCasesTemplate = fs.readFileSync(
    path.join(ROOT, TEMPLATE_OF.usecases),
    "utf8"
  );
  const useCaseScriptRe =
    /<script src="assets\/(js\/data\/use-cases-[^"]+)"><\/script>/g;
  const loadedScripts = new Set(dataScripts);
  let useCaseMatch;
  while ((useCaseMatch = useCaseScriptRe.exec(useCasesTemplate))) {
    const rel = "assets/" + useCaseMatch[1];
    if (loadedScripts.has(rel)) continue;
    loadedScripts.add(rel);
    w.eval(fs.readFileSync(path.join(ROOT, rel), "utf8"));
  }

  w.LP.data.init();

  const plain = (value) => JSON.parse(JSON.stringify(value));
  return {
    config: plain(w.LP.config),
    apps: plain(w.LP.data.apps),
    distros: plain(w.LP.data.distros),
    categories: plain(w.LP.data.categories),
    developers: plain(w.LP.data.developers),
    articles: plain(w.LP.data.articles),
    mobileRoms: plain(w.LP.data.mobileRoms),
    mobileDevices: plain(w.LP.data.mobileDevices),
    mobileBrands: plain(w.LP.data.mobileBrands),
    mobileApps: plain(w.LP.data.mobileApps),
    mobileAppCategories: plain(w.LP.data.mobileAppCategories),
    distroGuides: plain(w.LP.data.distroGuides),
    useCases: plain(w.LP.data.useCases),
    routes: {
      href: (page, id, lang) => w.LP.routes.href(page, id, lang)
    },
    dataScripts
  };
}

class LocalResourceLoader extends ResourceLoader {
  fetch(url) {
    try {
      const u = new URL(url);
      const p = u.pathname;
      const idx = p.indexOf("/assets/");
      if (idx === -1) {
        return null;
      }
      const rel = decodeURIComponent(p.slice(idx + 1));
      const file = path.resolve(ROOT, rel);
      if (!file.startsWith(path.join(ROOT, "assets") + path.sep)) {
        return null;
      }
      if (file.endsWith(".css")) {
        return Promise.resolve(Buffer.from(""));
      }
      if (file.endsWith(".js")) {
        return Promise.resolve(fs.readFileSync(file));
      }
      return Promise.resolve(Buffer.from(""));
    } catch (_) {
      return null;
    }
  }
}

function installPolyfills(window) {
  if (!window.matchMedia) {
    window.matchMedia = function (query) {
      return {
        matches: false,
        media: query,
        onchange: null,
        addListener: function () {},
        removeListener: function () {},
        addEventListener: function () {},
        removeEventListener: function () {},
        dispatchEvent: function () {
          return false;
        }
      };
    };
  }

  class ObserverStub {
    observe() {}
    unobserve() {}
    disconnect() {}
    takeRecords() {
      return [];
    }
  }
  window.IntersectionObserver = ObserverStub;
  window.ResizeObserver = ObserverStub;

  window.fetch = function () {
    return Promise.reject(new Error("pickfoss-build-offline"));
  };
  window.scrollTo = function () {};
  window.scrollBy = function () {};
  if (window.HTMLElement && window.HTMLElement.prototype) {
    window.HTMLElement.prototype.scrollIntoView = function () {};
  }
  if (window.Element && window.Element.prototype) {
    if (!window.Element.prototype.animate) {
      window.Element.prototype.animate = function () {
        return {
          cancel() {},
          finish() {},
          play() {},
          pause() {},
          addEventListener() {},
          finished: Promise.resolve()
        };
      };
    }
  }
}

async function createSession(origin, page, lang, firstRoute) {
  const template = fs.readFileSync(path.join(ROOT, TEMPLATE_OF[page]), "utf8");
  const errors = [];
  const virtualConsole = new VirtualConsole();
  virtualConsole.on("jsdomError", (error) => {
    const message = String((error && error.message) || error);
    if (/Not implemented|Could not parse CSS/i.test(message)) return;
    errors.push("jsdomError: " + message);
  });
  virtualConsole.on("error", (...args) => {
    errors.push(
      "console.error: " +
        args
          .map((a) => (a && a.stack ? a.stack : String(a)))
          .join(" ")
    );
  });

  let dom;
  const loadPromise = new Promise((resolve) => {
    dom = new JSDOM(template, {
      url: origin + firstRoute.path,
      runScripts: "dangerously",
      resources: new LocalResourceLoader(),
      pretendToBeVisual: true,
      virtualConsole,
      beforeParse(window) {
        installPolyfills(window);
        window.addEventListener("load", () => resolve(), { once: true });
      }
    });
  });

  await Promise.race([
    loadPromise,
    new Promise((_, reject) =>
      setTimeout(
        () =>
          reject(
            new Error(
              `Timed out loading session ${page}/${lang} at ${firstRoute.path}`
            )
          ),
        15000
      )
    )
  ]);

  await new Promise((resolve) => setTimeout(resolve, 20));

  const { window } = dom;
  if (!window.LP || !window.LP.data || !window.LP.data.isReady) {
    throw new Error(`Site data did not initialise for ${page}/${lang}`);
  }
  if (window.LP.i18n.lang !== lang) {
    throw new Error(
      `Language mismatch for ${page}/${lang}: got ${window.LP.i18n.lang} at ${firstRoute.path}`
    );
  }
  if (errors.length) {
    throw new Error(
      `Errors while rendering ${page}/${lang} (${firstRoute.path}):\n` +
        errors.join("\n")
    );
  }

  return { dom, window, errors };
}

function resetForNextRoute(window, route) {
  window.history.replaceState({}, "", route.path);
}

const LEGACY_REDIRECT_SCRIPT = `  <script data-legacy-redirect>
    (function () {
      try {
        var p = window.location.pathname || "/";
        var q = window.location.search || "";
        var h = window.location.hash || "";
        var changed = false;
        if (/\\/index\\.html$/.test(p)) {
          p = p.replace(/index\\.html$/, "");
          changed = true;
        }
        var m = /[?&]lang=(tr|en)(?:&|$)/.exec(q);
        if (m) {
          var lang = m[1];
          var isTr = p === "/tr" || p.indexOf("/tr/") === 0;
          if (lang === "tr" && !isTr) {
            p = p === "/" ? "/tr/" : "/tr" + p;
          } else if (lang === "en" && isTr) {
            p = p.replace(/^\\/tr(\\/|$)/, "/");
            if (!p) p = "/";
          }
          var parts = [];
          q
            .replace(/^\\?/, "")
            .split("&")
            .forEach(function (pair) {
              if (!pair) return;
              if (pair.split("=")[0] !== "lang") parts.push(pair);
            });
          q = parts.length ? "?" + parts.join("&") : "";
          changed = true;
        }
        var SEG_ALIASES = ${JSON.stringify(TR_SEGMENT_ALIASES)};
        var ARTICLE_ALIASES = ${JSON.stringify(ARTICLE_ALIASES)};
        var parts = p.split("/");
        var ti = parts[1] === "tr" ? 1 : 0;
        if (parts[1] === "tr" && SEG_ALIASES[parts[2]]) {
          parts[2] = SEG_ALIASES[parts[2]];
        }
        if (parts[ti + 1] === "articles" && ARTICLE_ALIASES[parts[ti + 2]]) {
          parts[ti + 2] = ARTICLE_ALIASES[parts[ti + 2]];
        }
        var mapped = parts.join("/");
        if (mapped !== p) {
          p = mapped || "/";
          changed = true;
        }
        if (changed) window.location.replace(p + q + h);
      } catch (e) {}
    })();
  </script>`;

function postprocessHtml(html, route) {
  let out = html;

  out = out.replace(/<noscript>[\s\S]*?<\/noscript>\s*/gi, "");

  out = out.replace(/(\s(?:src|href|poster)=")assets\//g, "$1/assets/");
  out = out.replace(
    /(\s(?:href|src)=")(site\.webmanifest|sitemap\.xml)(")/g,
    "$1/$2$3"
  );
  out = out.replace(/(\s(?:src|href)=")\/assets\/fonts\//g, "$1/assets/fonts/");

  out = out.replace(
    /<script src="(\/assets\/js\/[^"]+)"><\/script>/g,
    '<script src="$1" defer></script>'
  );

  out = out.replace(
    /(<meta charset="utf-8">\s*)/,
    "$1" + LEGACY_REDIRECT_SCRIPT + "\n"
  );

  const feedLinks =
    '  <link rel="alternate" type="application/rss+xml" title="PickFOSS Articles — English" href="/feed.xml">\n' +
    '  <link rel="alternate" type="application/rss+xml" title="PickFOSS Makaleler — Türkçe" href="/tr/feed.xml">\n' +
    "</head>";
  out = out.replace(/<\/head>/i, feedLinks);

  return out;
}

async function build() {
  const startedAt = Date.now();
  const site = loadSiteData();
  const origin = String(site.config.siteUrl || "https://pickfoss.org").replace(
    /\/+$/,
    ""
  );
  const originUrl = new URL(origin + "/");
  const host = originUrl.host;

  log(`PickFOSS build — origin ${origin}`);
  log(
    `Data: ${site.apps.length} apps · ${site.distros.length} distros · ` +
      `${site.categories.length} categories · ${site.articles.length} articles · ` +
      `${site.mobileRoms.length} ROMs · ${site.mobileDevices.length} devices · ` +
      `${site.mobileApps.length} mobile apps`
  );

  clearDir(DIST);

  fs.cpSync(path.join(ROOT, "assets"), path.join(DIST, "assets"), {
    recursive: true
  });
  fs.copyFileSync(
    path.join(ROOT, "site.webmanifest"),
    path.join(DIST, "site.webmanifest")
  );
  if (fs.existsSync(path.join(ROOT, "llms.txt"))) {
    fs.copyFileSync(path.join(ROOT, "llms.txt"), path.join(DIST, "llms.txt"));
  }
  fs.writeFileSync(path.join(DIST, ".nojekyll"), "\n");
  if (host && !/\.github\.io$/i.test(host)) {
    fs.writeFileSync(path.join(DIST, "CNAME"), host + "\n");
  }

  const entities = [];
  for (const page of STATIC_PAGES) {
    entities.push({ page, id: null, key: page });
  }
  for (const category of site.categories) {
    entities.push({ page: "category", id: category.id, key: "category:" + category.id });
  }
  for (const distro of site.distros) {
    entities.push({ page: "distro", id: distro.id, key: "distro:" + distro.id });
  }
  for (const distro of site.distros) {
    entities.push({ page: "distroinstall", id: distro.id, key: "distroinstall:" + distro.id });
  }
  for (const article of site.articles) {
    entities.push({ page: "article", id: article.id, key: "article:" + article.id });
  }
  for (const app of site.apps) {
    entities.push({ page: "app", id: app.id, key: "app:" + app.id });
  }
  for (const rom of site.mobileRoms) {
    entities.push({ page: "mobilerom", id: rom.id, key: "mobilerom:" + rom.id });
    entities.push({ page: "rominstall", id: rom.id, key: "rominstall:" + rom.id });
  }
  for (const device of site.mobileDevices) {
    entities.push({ page: "mobiledevice", id: device.id, key: "mobiledevice:" + device.id });
  }
  for (const app of site.mobileApps) {
    entities.push({ page: "mobileapp", id: app.id, key: "mobileapp:" + app.id });
  }
  for (const useCase of site.useCases) {
    entities.push({ page: "usecase", id: useCase.id, key: "usecase:" + useCase.id });
  }

  const articleById = new Map(site.articles.map((a) => [a.id, a]));
  const appById = new Map(site.apps.map((a) => [a.id, a]));
  const distroById = new Map(site.distros.map((d) => [d.id, d]));

  function lastmodFor(entity, lang) {
    if (entity.page === "article") {
      const article = articleById.get(entity.id);
      if (article) {
        const value = String(article.updated || article.published || "");
        if (/^\d{4}-\d{2}-\d{2}$/.test(value)) return value;
      }
    }
    if (entity.page === "app") {
      const app = appById.get(entity.id);
      if (app) {
        return gitLastMod(`assets/js/data/apps/${app.categoryId}.js`);
      }
    }
    if (entity.page === "distro") {
      return gitLastMod("assets/js/data/distros.js");
    }
    if (entity.page === "category") {
      return gitLastMod("assets/js/data/categories.js");
    }
    if (entity.page === "distroinstall") {
      return maxDate(
        gitLastMod("assets/js/data/distros.js"),
        gitLastMod("distro-install.html")
      );
    }
    if (entity.page === "mobilerom") {
      return gitLastMod("assets/js/data/mobile-roms.js");
    }
    if (entity.page === "rominstall") {
      return maxDate(
        maxDate(
          gitLastMod("assets/js/data/mobile-roms.js"),
          gitLastMod("assets/js/data/rom-guides.js")
        ),
        maxDate(
          gitLastMod("mobile-rom-install.html"),
          gitLastMod("assets/js/pages/mobile-rom-install.js")
        )
      );
    }
    if (entity.page === "mobiledevice") {
      return gitLastMod("assets/js/data/mobile-devices.js");
    }
    if (entity.page === "mobileapp" || entity.page === "mobileapps") {
      return gitLastMod("assets/js/data/mobile-apps.js");
    }
    if (entity.page === "mobilecredits") {
      return maxDate(
        gitLastMod("assets/js/data/mobile-roms.js"),
        gitLastMod("assets/js/data/mobile-devices.js")
      );
    }
    if (entity.page === "articles" || entity.page === "home") {
      return maxDate(
        gitLastMod("assets/js/data/articles"),
        gitLastMod(TEMPLATE_OF[entity.page])
      );
    }
    if (entity.page === "apps") {
      return maxDate(
        gitLastMod("assets/js/data/apps"),
        gitLastMod(TEMPLATE_OF.apps)
      );
    }
    if (entity.page === "usecases" || entity.page === "usecase") {
      return maxDate(
        maxDate(
          gitLastMod("assets/js/data/use-cases-public.js"),
          gitLastMod("assets/js/data/use-cases-society.js")
        ),
        maxDate(
          maxDate(
            gitLastMod("assets/js/data/use-cases-tech.js"),
            gitLastMod("assets/js/data/use-cases-creative.js")
          ),
          maxDate(
            gitLastMod("assets/js/data/use-cases-ui.js"),
            maxDate(
              gitLastMod(TEMPLATE_OF.usecases),
              entity.page === "usecase"
                ? maxDate(
                    gitLastMod(TEMPLATE_OF.usecase),
                    gitLastMod("assets/js/pages/use-case.js")
                  )
                : ""
            )
          )
        )
      );
    }
    return gitLastMod(TEMPLATE_OF[entity.page] || "index.html");
  }

  const allRoutes = [];
  const sitemapEntities = [];
  for (const entity of entities) {
    const enPath = site.routes.href(entity.page, entity.id, "en");
    const trPath = site.routes.href(entity.page, entity.id, "tr");
    sitemapEntities.push({
      ...entity,
      enPath,
      trPath,
      lastmod: lastmodFor(entity)
    });
    allRoutes.push({ ...entity, lang: "en", path: enPath });
    allRoutes.push({ ...entity, lang: "tr", path: trPath });
  }

  log(
    `Routes: ${allRoutes.length} language pages (+ 404) · ` +
      `output dir ${path.relative(ROOT, DIST)}/`
  );

  const sessionOrder = [];
  const seenSession = new Set();
  for (const route of allRoutes) {
    const key = route.page + "|" + route.lang;
    if (!seenSession.has(key)) {
      seenSession.add(key);
      sessionOrder.push({ key, page: route.page, lang: route.lang });
    }
  }

  const routesBySession = new Map();
  for (const route of allRoutes) {
    const key = route.page + "|" + route.lang;
    if (!routesBySession.has(key)) routesBySession.set(key, []);
    routesBySession.get(key).push(route);
  }

  let written = 0;
  for (const sessionInfo of sessionOrder) {
    const routes = routesBySession.get(sessionInfo.key);
    const { window } = await createSession(
      origin,
      sessionInfo.page,
      sessionInfo.lang,
      routes[0]
    );

    for (let i = 0; i < routes.length; i++) {
      const route = routes[i];
      if (i > 0) {
        resetForNextRoute(window, route);
        window.LP.boot.render(route.page);
        await new Promise((resolve) => setTimeout(resolve, 0));
      }

      if (sessionInfo.page === "app" && !route.id) {
        throw new Error("App route without id");
      }
      const h1 = window.document.querySelector("h1");
      const html =
        "<!DOCTYPE html>\n" +
        window.document.documentElement.outerHTML;
      if (route.path !== "/404.html" && !h1) {
        throw new Error(`Missing <h1> on ${route.path}`);
      }

      const output = postprocessHtml(html, route);
      let target;
      if (route.path.endsWith("/")) {
        target = path.join(DIST, route.path, "index.html");
      } else {
        target = path.join(DIST, route.path.replace(/^\/+/, ""));
      }
      ensureDir(target);
      fs.writeFileSync(target, output, "utf8");
      written++;

      if (route.path === "/") {
      }
    }
  }

  {
    const route = {
      page: "notfound",
      id: null,
      lang: "en",
      path: "/404.html"
    };
    const { window } = await createSession(origin, "notfound", "en", route);
    const html =
      "<!DOCTYPE html>\n" + window.document.documentElement.outerHTML;
    fs.writeFileSync(path.join(DIST, "404.html"), postprocessHtml(html, route), "utf8");
    written++;
  }

  const priorityOf = (page) => {
    if (page === "home") return "1.0";
    if (page === "categories" || page === "apps" || page === "distros" || page === "articles") return "0.9";
    if (page === "mobile" || page === "mobileroms" || page === "mobiledevices" || page === "mobileapps" || page === "usecases") return "0.9";
    if (page === "category") return "0.8";
    if (page === "article") return "0.8";
    if (page === "mobilerom" || page === "mobiledevice" || page === "mobileapp" || page === "mobilechooser") return "0.8";
    if (page === "app" || page === "distro") return "0.7";
    if (page === "usecase") return "0.8";
    if (page === "distroinstall") return "0.7";
    if (page === "rominstall") return "0.7";
    if (page === "mobilecredits") return "0.4";
    return "0.7";
  };
  const changefreqOf = (page) => {
    if (
      page === "home" ||
      page === "articles" ||
      page === "categories" ||
      page === "apps" ||
      page === "mobile" ||
      page === "mobileroms" ||
      page === "mobiledevices" ||
      page === "mobileapps" ||
      page === "usecases"
    ) {
      return "weekly";
    }
    return "monthly";
  };

  const sitemapLines = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">'
  ];
  for (const entity of sitemapEntities) {
    const enUrl = origin + entity.enPath;
    const trUrl = origin + entity.trPath;
    const variants = [
      { hreflang: "tr", href: trUrl },
      { hreflang: "en", href: enUrl },
      { hreflang: "x-default", href: enUrl }
    ];
    for (const loc of [enUrl, trUrl]) {
      sitemapLines.push("  <url>");
      sitemapLines.push(`    <loc>${escapeXml(loc)}</loc>`);
      for (const v of variants) {
        sitemapLines.push(
          `    <xhtml:link rel="alternate" hreflang="${v.hreflang}" href="${escapeXml(
            v.href
          )}"/>`
        );
      }
      sitemapLines.push(`    <lastmod>${entity.lastmod}</lastmod>`);
      sitemapLines.push(`    <changefreq>${changefreqOf(entity.page)}</changefreq>`);
      sitemapLines.push(`    <priority>${priorityOf(entity.page)}</priority>`);
      sitemapLines.push("  </url>");
    }
  }
  sitemapLines.push("</urlset>");
  fs.writeFileSync(path.join(DIST, "sitemap.xml"), sitemapLines.join("\n") + "\n");

  fs.writeFileSync(
    path.join(DIST, "robots.txt"),
    [
      "User-agent: *",
      "Allow: /",
      "Disallow: /404.html",
      "Disallow: /*?q=",
      "",
      `Sitemap: ${origin}/sitemap.xml`,
      ""
    ].join("\n")
  );

  const pickLang = (value, code) => {
    if (value == null) return "";
    if (typeof value === "string") return value;
    return value[code] || value.en || value.tr || "";
  };
  const feedArticles = [...site.articles].sort((a, b) =>
    String(b.published || "").localeCompare(String(a.published || ""))
  );
  const buildFeed = (code) => {
    const feedPath = code === "tr" ? "/tr/feed.xml" : "/feed.xml";
    const listUrl = origin + site.routes.href("articles", null, code);
    const feedTitle =
      code === "tr"
        ? "PickFOSS — Makaleler ve Rehberler"
        : "PickFOSS — Articles & Guides";
    const feedDesc =
      code === "tr"
        ? "PickFOSS'taki açık kaynak ve özgür yazılım rehberleri: kurulum, gizlilik, yerel yapay zeka, sunucu, oyun ve kurumlar için geçiş yol haritaları."
        : "Open-source and free software guides from PickFOSS: installation, privacy, local AI, home servers, gaming, and public-sector migration roadmaps.";
    const latest =
      feedArticles
        .map((a) => String(a.updated || a.published || ""))
        .filter((d) => /^\d{4}-\d{2}-\d{2}$/.test(d))
        .sort()
        .pop() || today;
    const lines = [
      '<?xml version="1.0" encoding="UTF-8"?>',
      '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">',
      "  <channel>",
      `    <title>${escapeXml(feedTitle)}</title>`,
      `    <link>${escapeXml(listUrl)}</link>`,
      `    <description>${escapeXml(feedDesc)}</description>`,
      `    <language>${code === "tr" ? "tr-TR" : "en-US"}</language>`,
      `    <lastBuildDate>${new Date(latest + "T09:00:00Z").toUTCString()}</lastBuildDate>`,
      `    <atom:link href="${escapeXml(origin + feedPath)}" rel="self" type="application/rss+xml" />`
    ];
    for (const article of feedArticles) {
      const link = origin + site.routes.href("article", article.id, code);
      const pub = new Date(
        String(article.published || latest) + "T09:00:00Z"
      ).toUTCString();
      const level = pickLang(article.level, code);
      const tags = pickLang(article.tags, code);
      lines.push("    <item>");
      lines.push(`      <title>${escapeXml(pickLang(article.title, code))}</title>`);
      lines.push(`      <link>${escapeXml(link)}</link>`);
      lines.push(`      <guid isPermaLink="true">${escapeXml(link)}</guid>`);
      lines.push(`      <pubDate>${pub}</pubDate>`);
      lines.push(
        `      <description>${escapeXml(pickLang(article.summary, code))}</description>`
      );
      if (level) lines.push(`      <category>${escapeXml(level)}</category>`);
      if (Array.isArray(tags)) {
        for (const tag of tags) {
          lines.push(`      <category>${escapeXml(tag)}</category>`);
        }
      }
      lines.push("    </item>");
    }
    lines.push("  </channel>");
    lines.push("</rss>");
    return lines.join("\n") + "\n";
  };
  ensureDir(path.join(DIST, "feed.xml"));
  fs.writeFileSync(path.join(DIST, "feed.xml"), buildFeed("en"), "utf8");
  ensureDir(path.join(DIST, "tr", "feed.xml"));
  fs.writeFileSync(path.join(DIST, "tr", "feed.xml"), buildFeed("tr"), "utf8");

  fs.writeFileSync(
    path.join(DIST, "legacy-redirect.js"),
    buildLegacyStubScript(),
    "utf8"
  );
  for (const file of LEGACY_STUBS) {
    const html = buildLegacyStubHtml(file);
    fs.writeFileSync(path.join(DIST, file), html, "utf8");
  }

  const seconds = ((Date.now() - startedAt) / 1000).toFixed(1);
  log(`Prerendered ${written} HTML pages in ${seconds}s`);
  log("Done.");
}

function buildLegacyStubScript() {
  return `(function () {
  "use strict";
  var SEGMENTS = ${JSON.stringify(SEGMENTS)};
  var FILES = ${JSON.stringify(LEGACY_FILE_TO_PAGE)};
  var ARTICLE_ALIASES = ${JSON.stringify(ARTICLE_ALIASES)};
  function normalizeLang(value) {
    return value === "tr" ? "tr" : "en";
  }
  function href(page, id, lang) {
    lang = normalizeLang(lang);
    var pre = lang === "tr" ? "/tr" : "";
    if (page === "home") return pre + "/";
    if (page === "notfound") return "/404.html";
    if (page === "usecase") {
      if (!id) return pre + "/" + SEGMENTS.usecases[lang] + "/";
      return pre + "/" + SEGMENTS.usecase[lang] + "/" + encodeURIComponent(id) + "/";
    }
    if (page === "category") {
      if (!id) return pre + "/" + SEGMENTS.categories[lang] + "/";
      return pre + "/" + SEGMENTS.categories[lang] + "/" + encodeURIComponent(id) + "/";
    }
    if (page === "app" || page === "distro" || page === "article") {
      if (!id) {
        var fb = page === "app" ? "categories" : page === "distro" ? "distros" : "articles";
        return href(fb, null, lang);
      }
      return pre + "/" + SEGMENTS[page][lang] + "/" + encodeURIComponent(id) + "/";
    }
    if (SEGMENTS[page]) return pre + "/" + SEGMENTS[page][lang] + "/";
    return pre + "/";
  }
  function readCookie(name) {
    try {
      var parts = document.cookie ? document.cookie.split("; ") : [];
      for (var i = 0; i < parts.length; i++) {
        var pair = parts[i].split("=");
        if (pair[0] === name && pair.length > 1) {
          return decodeURIComponent(pair.slice(1).join("="));
        }
      }
    } catch (e) {}
    return null;
  }
  function storedLang() {
    var value = null;
    try { value = localStorage.getItem("lp-lang"); } catch (e) {}
    if (!value) value = readCookie("lp-lang");
    if (!value) {
      try {
        if (window.name && window.name.indexOf("LP_PREFS:") === 0) {
          var data = JSON.parse(window.name.slice(9));
          if (data && data["lp-lang"]) value = data["lp-lang"];
        }
      } catch (e) {}
    }
    return value === "tr" ? "tr" : value === "en" ? "en" : null;
  }
  function parseQuery(search) {
    var out = {};
    if (!search) return out;
    search.replace(/^\\?/, "").split("&").forEach(function (pair) {
      if (!pair) return;
      var eq = pair.indexOf("=");
      var key = eq === -1 ? pair : pair.slice(0, eq);
      var value = eq === -1 ? "" : pair.slice(eq + 1);
      try {
        out[decodeURIComponent(key.replace(/\\+/g, " "))] = decodeURIComponent(
          value.replace(/\\+/g, " ")
        );
      } catch (e) {}
    });
    return out;
  }
  var file = (location.pathname.split("/").pop() || "").toLowerCase();
  var page = FILES[file];
  if (!page || page === "notfound") {
    location.replace("/404.html");
    return;
  }
  var query = parseQuery(location.search || "");
  var lang = query.lang === "tr" || query.lang === "en" ? query.lang : storedLang() || "en";
  var id = null;
  if (page === "category") id = query.k || null;
  else if (page === "app" || page === "distro" || page === "article") id = query.id || null;
  if (page === "article" && id && ARTICLE_ALIASES[id]) id = ARTICLE_ALIASES[id];
  if ((page === "app" || page === "distro" || page === "article" || page === "category") && !id) {
    var fallback = page === "app" ? "categories" : page === "distro" ? "distros" : page === "article" ? "articles" : "categories";
    location.replace(href(fallback, null, lang));
    return;
  }
  var target = href(page, id, lang);
  if (page === "search" && query.q) target += "?q=" + encodeURIComponent(query.q);
  target += location.hash || "";
  location.replace(target);
})();
`;
}

function buildLegacyStubHtml(file) {
  const page = LEGACY_FILE_TO_PAGE[file] || "home";
  const label = escapeXml("PickFOSS — " + page);
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${label}</title>
  <meta name="robots" content="noindex, follow">
  <script>${buildLegacyStubScript()}</script>
</head>
<body>
  <p><a href="/">PickFOSS</a></p>
</body>
</html>
`;
}

build().catch((error) => {
  console.error(error);
  process.exit(1);
});
