window.LP = window.LP || {};

LP.boot = (function () {
  "use strict";

  function pageName() {
    return document.body.getAttribute("data-page") || "home";
  }

  function safeT(key, fallback) {
    try {
      var value = LP.i18n.t(key);
      if (value && value !== key) return value;
    } catch (_) {}
    return fallback;
  }

  function setMeta(selector, value) {
    if (!value) return;
    var el = document.querySelector(selector);
    if (el) el.setAttribute("content", value);
  }

  function applyMeta(page) {
    var mod = LP.pages && LP.pages[page];
    var meta = null;

    if (mod && typeof mod.meta === "function") {
      try {
        meta = mod.meta();
      } catch (_) {
        meta = null;
      }
    }

    var dictionary =
      (LP.data.ui && (LP.data.ui[LP.i18n.lang] || LP.data.ui.en)) || {};
    var fallback = (dictionary.meta && dictionary.meta[page]) || {};
    if (!meta) {
      meta = fallback;
    } else {
      meta = {
        title: meta.title || fallback.title,
        description: meta.description || fallback.description
      };
    }

    if (meta.title) {
      document.title = meta.title;
      setMeta('meta[property="og:title"]', meta.title);
      setMeta('meta[name="twitter:title"]', meta.title);
    }

    if (meta.description) {
      setMeta('meta[name="description"]', meta.description);
      setMeta('meta[property="og:description"]', meta.description);
      setMeta('meta[name="twitter:description"]', meta.description);
    }

    if (LP.i18n && LP.i18n.lang) {
      document.documentElement.lang = LP.i18n.lang;
    }

    if (LP.seo && typeof LP.seo.apply === "function") {
      LP.seo.apply(meta, page);
    }

    var skip = document.querySelector(".skip-link");
    if (skip) skip.textContent = LP.i18n.t("common.skip");
  }

  function errorHtml() {
    var title = LP.ui.esc(safeT("common.errorTitle", "Bir sorun oluştu"));
    var text = LP.ui.esc(
      safeT(
        "common.errorText",
        "Bu bölüm yüklenirken beklenmeyen bir hata oluştu. Ana sayfaya dönüp tekrar deneyebilirsiniz."
      )
    );
    var home = LP.ui.esc(safeT("common.goHome", "Ana sayfaya dön"));
    return (
      '<div class="container page-body">' +
      '<div class="empty" role="alert">' +
      '<span class="empty-icon">' +
      LP.icon("alert-circle") +
      "</span>" +
      '<h1 class="empty-title">' +
      title +
      "</h1>" +
      '<p class="empty-text">' +
      text +
      "</p>" +
      '<a class="btn btn-primary" href="' +
      LP.routes.href("home", null, LP.i18n.lang) +
      '">' +
      LP.icon("home") +
      home +
      "</a>" +
      "</div>" +
      "</div>"
    );
  }

  function render(page) {
    var mod = LP.pages && LP.pages[page];
    var app = document.getElementById("app");

    try {
      LP.layout.mount();
    } catch (error) {
      if (typeof console !== "undefined" && console.error) {
        console.error("PickFOSS layout error:", error);
      }
    }

    if (!app) return;

    if (!mod || typeof mod.render !== "function") {
      app.innerHTML = errorHtml();
      applyMeta(page);
      return;
    }

    try {
      app.innerHTML = mod.render();
      if (typeof mod.wire === "function") mod.wire();
    } catch (error) {
      if (typeof console !== "undefined" && console.error) {
        console.error("PickFOSS render error:", error);
      }
      app.innerHTML = errorHtml();
    }

    applyMeta(page);
  }






  function syncPrefs() {
    try {
      if (LP.theme && typeof LP.theme.sync === "function") LP.theme.sync();
    } catch (error) {
      if (typeof console !== "undefined" && console.error) {
        console.error("PickFOSS theme sync error:", error);
      }
    }

    try {
      if (LP.i18n && typeof LP.i18n.sync === "function") LP.i18n.sync();
    } catch (error) {
      if (typeof console !== "undefined" && console.error) {
        console.error("PickFOSS i18n sync error:", error);
      }
    }
  }

  function start() {
    try {
      LP.i18n.init();
    } catch (error) {
      if (typeof console !== "undefined" && console.error) {
        console.error("PickFOSS i18n error:", error);
      }
    }

    try {
      LP.theme.init();
    } catch (error) {
      if (typeof console !== "undefined" && console.error) {
        console.error("PickFOSS theme error:", error);
      }
    }

    try {
      LP.data.init();
    } catch (error) {
      if (typeof console !== "undefined" && console.error) {
        console.error("PickFOSS data error:", error);
      }
    }

    var page = pageName();
    render(page);

    LP.i18n.onChange(function () {
      render(page);
    });

    window.addEventListener("pageshow", syncPrefs);

    window.addEventListener("storage", function (event) {
      if (
        !event.key ||
        event.key === "lp-theme" ||
        event.key === "lp-palette" ||
        event.key === "lp-lang"
      ) {
        syncPrefs();
      }
    });

    window.addEventListener("focus", syncPrefs);

    document.addEventListener("visibilitychange", function () {
      if (!document.hidden) syncPrefs();
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start);
  } else {
    start();
  }

  return {
    start: start,
    render: render
  };
})();
