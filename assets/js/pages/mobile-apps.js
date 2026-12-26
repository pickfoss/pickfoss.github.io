window.LP = window.LP || {};
LP.pages = LP.pages || {};

LP.pages.mobileapps = (function () {
  "use strict";

  var state = { query: "", category: "all", initialized: false };

  function esc(value) {
    return LP.ui.esc(value);
  }

  function t(key, vars) {
    return LP.i18n.t(key, vars);
  }

  function pick(value) {
    return LP.ui.pick(value);
  }

  function normalize(value) {
    return String(value == null ? "" : value)
      .toLocaleLowerCase("tr")
      .replace(/ı/g, "i")
      .replace(/i̇/g, "i")
      .replace(/ç/g, "c")
      .replace(/ğ/g, "g")
      .replace(/ö/g, "o")
      .replace(/ş/g, "s")
      .replace(/ü/g, "u")
      .replace(/[âîû]/g, function (ch) {
        return { "â": "a", "î": "i", "û": "u" }[ch];
      })
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
  }

  function initState() {
    if (state.initialized) return;
    state.initialized = true;
    try {
      var params = new URLSearchParams(window.location.search || "");
      var cat = params.get("category");
      var q = params.get("q");
      if (cat && LP.data.mobileAppCategory(cat)) state.category = cat;
      if (q) state.query = q.slice(0, 80);
    } catch (_) {}
  }

  function appIcon(app) {
    return (
      '<span class="app-mark m-app-icon" aria-hidden="true">' +
      (app.icon
        ? '<img src="' +
          esc(app.icon) +
          '" alt="" loading="lazy" width="40" height="40">'
        : esc(LP.ui.initials(app.name))) +
      "</span>"
    );
  }

  function appName(app) {
    return LP.i18n.lang === "tr" && app.nameTr ? app.nameTr : app.name;
  }

  function appRow(app) {
    var category = LP.data.mobileAppCategory(app.categoryId);
    return (
      '<a class="app-row" href="' +
      LP.routes.href("mobileapp", app.id, LP.i18n.lang) +
      '">' +
      appIcon(app) +
      '<div class="app-row-body">' +
      '<div class="app-row-head">' +
      '<span class="app-row-name">' +
      esc(appName(app)) +
      "</span>" +
      (category
        ? '<span class="badge badge-muted">' +
          esc(pick(category.name)) +
          "</span>"
        : "") +
      "</div>" +
      '<p class="app-row-summary">' +
      esc(pick(app.summary)) +
      "</p>" +
      "</div>" +
      '<div class="app-row-side">' +
      (app.license
        ? '<span class="badge">' + esc(app.license) + "</span>"
        : "") +
      LP.icon("arrow-right") +
      "</div>" +
      "</a>"
    );
  }

  function filteredApps() {
    var tokens = normalize(state.query).split(/\s+/).filter(Boolean);
    return (LP.data.mobileApps || []).filter(function (app) {
      if (state.category !== "all" && app.categoryId !== state.category) return false;
      if (!tokens.length) return true;
      var category = LP.data.mobileAppCategory(app.categoryId);
      var summary = app.summary || {};
      var categoryName = (category && category.name) || {};
      var hay = normalize(
        [
          app.name,
          app.nameTr || "",
          app.package,
          summary.tr || "",
          summary.en || "",
          app.license,
          categoryName.tr || "",
          categoryName.en || ""
        ].join(" ")
      );
      return tokens.every(function (token) {
        return hay.indexOf(token) !== -1;
      });
    });
  }

  function listHtml() {
    var list = filteredApps();
    if (!list.length) {
      return LP.ui.emptyState({
        icon: "filter",
        title: t("mobile.apps.emptyTitle"),
        text: t("mobile.apps.emptyText"),
        action:
          '<button type="button" class="btn btn-secondary" id="m-apps-clear">' +
          LP.icon("x") +
          esc(t("mobile.apps.clearFilters")) +
          "</button>"
      });
    }
    return list.map(appRow).join("");
  }

  function countText(shown, total) {
    return t("mobile.apps.count", { shown: shown, total: total });
  }

  function chip(id, label, active) {
    return (
      '<button type="button" class="chip' +
      (active ? " is-active" : "") +
      '" data-m-app-cat="' +
      esc(id) +
      '" aria-pressed="' +
      active +
      '">' +
      esc(label) +
      "</button>"
    );
  }

  function render() {
    initState();
    var apps = LP.data.mobileApps || [];
    var categories = LP.data.mobileAppCategories || [];
    var total = apps.length;
    var shown = filteredApps().length;
    var head = LP.ui.pageHead({
      breadcrumb: LP.ui.breadcrumb([
        { label: t("common.homeLabel"), href: LP.routes.href("home", null, LP.i18n.lang) },
        { label: t("nav.mobile"), href: LP.routes.href("mobile", null, LP.i18n.lang) },
        { label: t("mobile.apps.title") }
      ]),
      icon: "smartphone",
      title: t("mobile.apps.title"),
      lead: t("mobile.apps.lead"),
      meta: [t("mobile.apps.count", { shown: total, total: total })]
    });
    var chips =
      chip("all", t("mobile.apps.all"), state.category === "all") +
      categories
        .map(function (category) {
          return chip(category.id, pick(category.name), state.category === category.id);
        })
        .join("");
    var fdroidInfo =
      '<div class="m-fdroid-panel">' +
      '<div class="m-fdroid-panel-main">' +
      '<span class="m-fdroid-icon">' +
      LP.icon("shield-check") +
      "</span>" +
      "<div>" +
      '<h2 class="m-fdroid-title">' +
      esc(t("mobile.apps.fdroidTitle")) +
      "</h2>" +
      '<p class="m-fdroid-text">' +
      esc(t("mobile.apps.fdroidText")) +
      "</p>" +
      '<p class="m-fdroid-note">' +
      esc(t("mobile.apps.fdroidNote")) +
      "</p>" +
      "</div>" +
      "</div>" +
      '<div class="m-fdroid-panel-side">' +
      '<a class="btn btn-secondary btn-sm" href="https://f-droid.org/" target="_blank" rel="noopener noreferrer">' +
      LP.icon("external-link") +
      esc(t("mobile.apps.fdroidCta")) +
      "</a>" +
      "</div>" +
      "</div>";
    var controls =
      '<div class="m-controls" id="m-apps-controls">' +
      '<div class="field search-field">' +
      '<label class="visually-hidden" for="m-apps-search">' +
      esc(t("mobile.apps.filterLabel")) +
      "</label>" +
      '<span class="field-icon">' +
      LP.icon("search") +
      "</span>" +
      '<input type="search" id="m-apps-search" class="input" autocomplete="off" placeholder="' +
      esc(t("mobile.apps.searchPlaceholder")) +
      '" value="' +
      esc(state.query) +
      '">' +
      '<button type="button" class="field-clear"' +
      (state.query ? "" : " hidden") +
      ' id="m-apps-search-clear" aria-label="' +
      esc(t("search.clear")) +
      '">' +
      LP.icon("x") +
      "</button></div>" +
      '<div class="chip-row" role="group" aria-label="' +
      esc(t("mobile.apps.filterLabel")) +
      '">' +
      chips +
      "</div>" +
      '<p class="result-count" id="m-apps-count" aria-live="polite">' +
      esc(countText(shown, total)) +
      "</p>" +
      "</div>";
    return (
      '<div class="container">' +
      head +
      "</div>" +
      '<div class="container page-body">' +
      fdroidInfo +
      controls +
      '<div class="featured-grid m-app-grid" id="m-apps-list">' +
      listHtml() +
      "</div>" +
      "</div>"
    );
  }

  function writeUrl() {
    try {
      if (!window.history || typeof window.history.replaceState !== "function") return;
      var params = new URLSearchParams();
      if (state.query) params.set("q", state.query);
      if (state.category !== "all") params.set("category", state.category);
      var qs = params.toString();
      var next = window.location.pathname + (qs ? "?" + qs : "") + (window.location.hash || "");
      window.history.replaceState(window.history.state, "", next);
    } catch (_) {}
  }

  function bindClear() {
    var emptyClear = document.getElementById("m-apps-clear");
    if (emptyClear) {
      emptyClear.addEventListener("click", function () {
        state.query = "";
        state.category = "all";
        var input = document.getElementById("m-apps-search");
        if (input) input.value = "";
        sync();
        writeUrl();
      });
    }
  }

  function sync() {
    var total = (LP.data.mobileApps || []).length;
    var listEl = document.getElementById("m-apps-list");
    var countEl = document.getElementById("m-apps-count");
    var clearInput = document.getElementById("m-apps-search-clear");
    if (listEl) listEl.innerHTML = listHtml();
    if (countEl) countEl.textContent = countText(filteredApps().length, total);
    if (clearInput) clearInput.hidden = !state.query;
    Array.prototype.slice
      .call(document.querySelectorAll("[data-m-app-cat]"))
      .forEach(function (button) {
        var active = button.getAttribute("data-m-app-cat") === state.category;
        button.classList.toggle("is-active", active);
        button.setAttribute("aria-pressed", String(active));
      });
    bindClear();
  }

  function wire() {
    initState();
    var input = document.getElementById("m-apps-search");
    var clear = document.getElementById("m-apps-search-clear");
    if (input) {
      input.addEventListener("input", function () {
        state.query = input.value.slice(0, 80);
        sync();
        writeUrl();
      });
    }
    if (clear) {
      clear.addEventListener("click", function () {
        state.query = "";
        if (input) {
          input.value = "";
          input.focus();
        }
        sync();
        writeUrl();
      });
    }
    Array.prototype.slice
      .call(document.querySelectorAll("[data-m-app-cat]"))
      .forEach(function (button) {
        button.addEventListener("click", function () {
          state.category = button.getAttribute("data-m-app-cat") || "all";
          sync();
          writeUrl();
        });
      });
    bindClear();
  }

  return { render: render, wire: wire };
})();
