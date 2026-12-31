window.LP = window.LP || {};

LP.routes = (function () {
  "use strict";

  var DEFAULT_ORIGIN = "https://pickfoss.org";

  var SEGMENTS = {
    categories: { en: "categories", tr: "categories" },
    app: { en: "apps", tr: "apps" },
    apps: { en: "apps", tr: "apps" },
    search: { en: "search", tr: "search" },
    distros: { en: "distros", tr: "distros" },
    distro: { en: "distros", tr: "distros" },
    distroinstall: { en: "distros", tr: "distros" },
    chooser: { en: "chooser", tr: "chooser" },
    why: { en: "why", tr: "why" },
    about: { en: "about", tr: "about" },
    developers: { en: "developers", tr: "developers" },
    articles: { en: "articles", tr: "articles" },
    article: { en: "articles", tr: "articles" },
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

  var ARTICLE_ALIASES = {
    "linux-kurulum-baslangic": "linux-installation-guide",
    "linux-kurulum-sonrasi-ilk-10-adim": "linux-post-install-first-10-steps",
    "kamu-kurumlari-acik-kaynak-gecis": "public-sector-open-source-migration",
    "yerel-yapay-zeka-acik-kaynak": "run-open-source-ai-locally",
    "kendi-sunucunu-kur-docker-rehberi": "build-your-own-home-server",
    "linux-oyun-rehberi": "linux-gaming-guide",
    "bios-uefi-detayli-rehber": "bios-uefi-guide",
    "gizlilik-mahremiyet-ipuclari": "privacy-and-security-guide"
  };

  var LEGACY_FILES = {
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

  var LEGACY_ENTITY_PAGES = {
    app: true,
    distro: true,
    article: true,
    category: true
  };

  function normalizeId(page, id) {
    if (page === "article" && id && ARTICLE_ALIASES[id]) {
      return ARTICLE_ALIASES[id];
    }
    return id;
  }

  var cacheKey = "";
  var cacheValue = null;

  function normalizeLang(lang) {
    return lang === "tr" ? "tr" : "en";
  }

  function encodeId(id) {
    return encodeURIComponent(String(id == null ? "" : id));
  }

  function href(page, id, lang) {
    lang = normalizeLang(lang);
    var pre = lang === "tr" ? "/tr" : "";

    if (!page || page === "home" || page === "index") return pre + "/";
    if (page === "notfound" || page === "404") return "/404.html";

    if (page === "category") {
      if (!id) return pre + "/" + SEGMENTS.categories[lang] + "/";
      return pre + "/" + SEGMENTS.categories[lang] + "/" + encodeId(id) + "/";
    }

    if (page === "distroinstall") {
      if (!id) return pre + "/" + SEGMENTS.distros[lang] + "/";
      return pre + "/" + SEGMENTS.distros[lang] + "/" + encodeId(id) + "/install/";
    }

    if (page === "rominstall") {
      if (!id) return pre + "/" + SEGMENTS.mobileroms[lang] + "/";
      return pre + "/" + SEGMENTS.mobileroms[lang] + "/" + encodeId(id) + "/install/";
    }

    if (page === "app" || page === "distro" || page === "article" || page === "mobilerom" || page === "mobiledevice" || page === "mobileapp" || page === "usecase") {
      if (!id) {
        var fallback =
          page === "app"
            ? "apps"
            : page === "distro"
            ? "distros"
            : page === "mobilerom"
            ? "mobileroms"
            : page === "mobiledevice"
            ? "mobiledevices"
            : page === "mobileapp"
            ? "mobileapps"
            : page === "usecase"
            ? "usecases"
            : "articles";
        return href(fallback, null, lang);
      }
      id = normalizeId(page, id);
      return pre + "/" + SEGMENTS[page][lang] + "/" + encodeId(id) + "/";
    }

    if (SEGMENTS[page]) {
      return pre + "/" + SEGMENTS[page][lang] + "/";
    }

    return pre + "/";
  }

  function parsePath(pathname) {
    if (typeof pathname !== "string" || !pathname) return null;
    var p = pathname.split("?")[0].split("#")[0];
    if (!p) return null;

    var parts = p.split("/").filter(Boolean);
    var lang = "en";
    if (parts[0] === "tr") {
      lang = "tr";
      parts.shift();
    }

    if (p.charAt(0) !== "/") return null;
    if (pathname.indexOf("/index.html") !== -1) return null;

    if (!parts.length) return { lang: lang, page: "home", id: null };

    var first = parts[0];

    if (first === SEGMENTS.mobile[lang]) {
      if (parts.length === 1) {
        return { lang: lang, page: "mobile", id: null };
      }
      if (parts.length === 2) {
        if (parts[1] === "roms") return { lang: lang, page: "mobileroms", id: null };
        if (parts[1] === "devices") return { lang: lang, page: "mobiledevices", id: null };
        if (parts[1] === "chooser") return { lang: lang, page: "mobilechooser", id: null };
        if (parts[1] === "credits") return { lang: lang, page: "mobilecredits", id: null };
        if (parts[1] === "apps") return { lang: lang, page: "mobileapps", id: null };
        return null;
      }
      if (parts.length === 4 && parts[1] === "roms" && parts[3] === "install") {
        var romInstallId = "";
        try {
          romInstallId = decodeURIComponent(parts[2]);
        } catch (_) {
          romInstallId = parts[2];
        }
        if (!romInstallId) return null;
        return { lang: lang, page: "rominstall", id: romInstallId };
      }
      if (parts.length === 3 && (parts[1] === "roms" || parts[1] === "devices" || parts[1] === "apps")) {
        var mobileId = "";
        try {
          mobileId = decodeURIComponent(parts[2]);
        } catch (_) {
          mobileId = parts[2];
        }
        if (!mobileId) return null;
        if (parts[1] === "roms") {
          return { lang: lang, page: "mobilerom", id: mobileId };
        }
        if (parts[1] === "apps") {
          return { lang: lang, page: "mobileapp", id: mobileId };
        }
        return { lang: lang, page: "mobiledevice", id: mobileId };
      }
      return null;
    }

    if (first === SEGMENTS.distros[lang] && parts.length === 3 && parts[2] === "install") {
      var installId = "";
      try {
        installId = decodeURIComponent(parts[1]);
      } catch (_) {
        installId = parts[1];
      }
      if (!installId) return null;
      return { lang: lang, page: "distroinstall", id: installId };
    }

    if (parts.length > 2) return null;

    if (parts.length === 1) {
      if (first === SEGMENTS.categories[lang]) {
        return { lang: lang, page: "categories", id: null };
      }
      if (first === SEGMENTS.apps[lang]) {
        return { lang: lang, page: "apps", id: null };
      }
      var hubs = [
        "search",
        "distros",
        "chooser",
        "why",
        "about",
        "developers",
        "articles",
        "usecases"
      ];
      for (var i = 0; i < hubs.length; i++) {
        var hub = hubs[i];
        if (first === SEGMENTS[hub][lang]) {
          return { lang: lang, page: hub, id: null };
        }
      }
      return null;
    }

    var id = "";
    try {
      id = decodeURIComponent(parts[1]);
    } catch (_) {
      id = parts[1];
    }
    if (!id) return null;

    if (first === SEGMENTS.usecase[lang]) {
      return { lang: lang, page: "usecase", id: normalizeId("usecase", id) };
    }
    if (first === SEGMENTS.categories[lang]) {
      return { lang: lang, page: "category", id: normalizeId("category", id) };
    }
    if (first === SEGMENTS.app[lang]) {
      return { lang: lang, page: "app", id: normalizeId("app", id) };
    }
    if (first === SEGMENTS.distro[lang]) {
      return { lang: lang, page: "distro", id: normalizeId("distro", id) };
    }
    if (first === SEGMENTS.article[lang]) {
      return { lang: lang, page: "article", id: normalizeId("article", id) };
    }
    return null;
  }

  function currentPathname() {
    try {
      return window.location.pathname || "/";
    } catch (_) {
      return "/";
    }
  }

  function currentSearch() {
    try {
      return window.location.search || "";
    } catch (_) {
      return "";
    }
  }

  function currentHash() {
    try {
      return window.location.hash || "";
    } catch (_) {
      return "";
    }
  }

  function decodeParam(value) {
    try {
      return decodeURIComponent(String(value).replace(/\+/g, " "));
    } catch (_) {
      return String(value);
    }
  }

  function parseQuery(search) {
    var out = {};
    if (!search) return out;
    var s = String(search).replace(/^\?/, "");
    if (!s) return out;
    var pairs = s.split("&");
    for (var i = 0; i < pairs.length; i++) {
      if (!pairs[i]) continue;
      var eq = pairs[i].indexOf("=");
      var key = eq === -1 ? pairs[i] : pairs[i].slice(0, eq);
      var value = eq === -1 ? "" : pairs[i].slice(eq + 1);
      try {
        out[decodeURIComponent(key.replace(/\+/g, " "))] = decodeParam(value);
      } catch (_) {}
    }
    return out;
  }

  function storedLang() {
    try {
      if (LP.prefs && typeof LP.prefs.get === "function") {
        return LP.prefs.get("lp-lang");
      }
    } catch (_) {}
    return null;
  }

  function legacyResolve(pathname, search) {
    var base = String(pathname || "").split("/").pop() || "";
    var page = LEGACY_FILES[base];
    if (!page) return null;
    var query = parseQuery(search || "");
    var lang = "en";
    if (query.lang === "tr" || query.lang === "en") {
      lang = query.lang;
    } else {
      var stored = storedLang();
      if (stored === "tr" || stored === "en") lang = stored;
    }
    var id = null;
    if (page === "category") {
      id = query.k || null;
    } else if (page === "app" || page === "distro" || page === "article" || page === "mobilerom" || page === "mobiledevice" || page === "mobileapp") {
      id = query.id || null;
    }
    if (LEGACY_ENTITY_PAGES[page] && !id) id = null;
    if (id) id = normalizeId(page, id);
    return { lang: lang, page: page, id: id };
  }

  function resolve() {
    var pathname = currentPathname();
    var search = currentSearch();
    var key = pathname + "|" + search;
    if (key === cacheKey && cacheValue) return cacheValue;

    var clean = parsePath(pathname);
    var result = clean || legacyResolve(pathname, search);
    if (!result) {
      result = { lang: "en", page: "home", id: null };
    }

    cacheKey = key;
    cacheValue = result;
    return result;
  }

  function isClean() {
    return !!parsePath(currentPathname());
  }

  function legacyToClean(hrefValue) {
    if (typeof hrefValue !== "string" || !hrefValue) return hrefValue;
    var raw = hrefValue.trim();
    if (/^(?:[a-z][a-z0-9+.-]*:|\/\/|#)/i.test(raw)) return hrefValue;

    var match = /^(?:\.\/)?([a-z0-9-]+\.html)(?:\?([^#]*))?(#.*)?$/i.exec(
      raw
    );
    if (!match) {
      var absolute = /^https?:\/\/(?:www\.)?pickfoss\.org\/([a-z0-9-]+\.html)(?:\?([^#]*))?(#.*)?$/i.exec(
        raw
      );
      if (!absolute) return hrefValue;
      match = [raw, absolute[1], absolute[2], absolute[3]];
    }

    var page = LEGACY_FILES[match[1].toLowerCase()];
    if (!page) return hrefValue;

    var query = parseQuery(match[2] || "");
    var lang =
      query.lang === "tr" || query.lang === "en"
        ? query.lang
        : resolve().lang;

    if (page === "notfound") return "/404.html";

    var id = null;
    if (page === "category") id = query.k || null;
    else if (page === "app" || page === "distro" || page === "article" || page === "mobilerom" || page === "mobiledevice" || page === "mobileapp") {
      id = query.id || null;
    }
    if (id) id = normalizeId(page, id);

    var target = href(page, id, lang);
    if (page === "search" && query.q) {
      target += "?q=" + encodeURIComponent(query.q);
    }
    if (match[3]) target += match[3];
    return target;
  }

  function switchLanguage(target, options) {
    target = normalizeLang(target);
    var cur = resolve();
    if (target === cur.lang) return false;
    if (cur.page === "notfound") return false;

    try {
      if (LP.prefs && typeof LP.prefs.set === "function") {
        LP.prefs.set("lp-lang", target);
      }
    } catch (_) {}

    try {
      if (typeof sessionStorage !== "undefined" && (cur.page === "chooser" || cur.page === "mobilechooser")) {
        sessionStorage.setItem("lp-chooser-keep", "1");
      }
    } catch (_) {}

    var next = href(cur.page, cur.id || null, target);
    var query = "";
    try {
      var params = new URLSearchParams(window.location.search || "");
      var kept = new URLSearchParams();
      ["q", "m", "a", "brand", "rom", "year", "category"].forEach(function (key) {
        var value = params.get(key);
        if (value) kept.set(key, value);
      });
      var queryString = kept.toString();
      if (queryString) query = "?" + queryString;
    } catch (_) {}

    var dest = next + query + currentHash();
    var current =
      currentPathname() + currentSearch() + currentHash();
    if (dest === current) return false;

    try {
      if (typeof sessionStorage !== "undefined") {
        sessionStorage.setItem(
          "lp-lang-nav",
          JSON.stringify({
            dest: dest,
            y:
              typeof window.scrollY === "number"
                ? window.scrollY
                : window.pageYOffset || 0,
            t: new Date().getTime()
          })
        );
      }
    } catch (_) {}

    try {
      if (options && options.replace) {
        window.location.replace(dest);
      } else {
        window.location.assign(dest);
      }
    } catch (_) {}
    return true;
  }

  function restoreScrollAfterLanguageSwitch() {
    try {
      if (typeof sessionStorage === "undefined") return;
      var raw = sessionStorage.getItem("lp-lang-nav");
      if (!raw) return;
      sessionStorage.removeItem("lp-lang-nav");
      var data = JSON.parse(raw);
      if (!data || new Date().getTime() - data.t > 10000) return;
      var actual =
        currentPathname() + currentSearch() + currentHash();
      if (actual !== data.dest) return;
      if (data.y > 0) {
        window.scrollTo(0, data.y);
      }
    } catch (_) {}
  }

  function siteOrigin() {
    var origin = DEFAULT_ORIGIN;
    try {
      if (LP.config && LP.config.siteUrl) origin = LP.config.siteUrl;
    } catch (_) {}
    return String(origin).replace(/\/+$/, "");
  }

  function absolute(page, id, lang) {
    return siteOrigin() + href(page, id, lang);
  }

  if (typeof document !== "undefined" && document.addEventListener) {
    document.addEventListener("DOMContentLoaded", function () {
      setTimeout(restoreScrollAfterLanguageSwitch, 0);
    });
  }

  return {
    segments: SEGMENTS,
    legacyFiles: LEGACY_FILES,
    href: href,
    absolute: absolute,
    parsePath: parsePath,
    resolve: resolve,
    isClean: isClean,
    legacyToClean: legacyToClean,
    switchLanguage: switchLanguage,
    parseQuery: parseQuery,
    get lang() {
      return resolve().lang;
    },
    get page() {
      return resolve().page;
    },
    get id() {
      return resolve().id || null;
    }
  };
})();
