window.LP = window.LP || {};
LP.pages = LP.pages || {};

LP.pages.apps = (function () {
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
      if (cat && LP.data.category(cat)) state.category = cat;
      if (q) state.query = q.slice(0, 80);
    } catch (_) {}
  }

  function appRow(app) {
    var category = LP.data.category(app.categoryId);
    return (
      '<a class="app-row" href="' +
      LP.routes.href("app", app.id, LP.i18n.lang) +
      '">' +
      LP.ui.appMark(app) +
      '<div class="app-row-body">' +
      '<div class="app-row-head">' +
      '<span class="app-row-name">' +
      esc(app.name) +
      "</span>" +
      (category
        ? '<span class="badge badge-muted">' +
          esc(pick(category.title)) +
          "</span>"
        : "") +
      "</div>" +
      '<p class="app-row-summary">' +
      esc(pick(app.summary)) +
      "</p>" +
      "</div>" +
      '<div class="app-row-side">' +
      (app.license ? '<span class="badge">' + esc(app.license) + "</span>" : "") +
      LP.icon("arrow-right") +
      "</div>" +
      "</a>"
    );
  }

  function filteredApps() {
    var tokens = normalize(state.query).split(/\s+/).filter(Boolean);
    return (LP.data.apps || []).filter(function (app) {
      if (state.category !== "all" && app.categoryId !== state.category) {
        return false;
      }
      if (!tokens.length) return true;
      var category = LP.data.category(app.categoryId);
      var sub = LP.data.subcategory(app.categoryId, app.subcategoryId);
      var summary = app.summary || {};
      var categoryTitle = (category && category.title) || {};
      var subTitle = (sub && sub.title) || {};
      var hay = normalize(
        [
          app.name,
          app.id,
          summary.tr || "",
          summary.en || "",
          app.type || "",
          app.license || "",
          (app.tags || []).join(" "),
          categoryTitle.tr || "",
          categoryTitle.en || "",
          subTitle.tr || "",
          subTitle.en || ""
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
        title: t("apps.emptyTitle"),
        text: t("apps.emptyText"),
        action:
          '<button type="button" class="btn btn-secondary" id="apps-clear">' +
          LP.icon("x") +
          esc(t("apps.clearFilters")) +
          "</button>"
      });
    }
    return list.map(appRow).join("");
  }

  function countText(shown, total) {
    return t("apps.count", { shown: shown, total: total });
  }

  function chip(id, label, active) {
    return (
      '<button type="button" class="chip' +
      (active ? " is-active" : "") +
      '" data-app-cat="' +
      esc(id) +
      '" aria-pressed="' +
      active +
      '">' +
      esc(label) +
      "</button>"
    );
  }

  function infoPanel() {
    return (
      '<div class="m-fdroid-panel">' +
      '<div class="m-fdroid-panel-main">' +
      '<span class="m-fdroid-icon">' +
      LP.icon("package") +
      "</span>" +
      "<div>" +
      '<h2 class="m-fdroid-title">' +
      esc(t("apps.infoTitle")) +
      "</h2>" +
      '<p class="m-fdroid-text">' +
      esc(t("apps.infoText")) +
      "</p>" +
      '<p class="m-fdroid-note">' +
      esc(t("apps.infoNote")) +
      "</p>" +
      "</div>" +
      "</div>" +
      '<div class="m-fdroid-panel-side">' +
      '<a class="btn btn-secondary btn-sm" href="' +
      LP.routes.href("search", null, LP.i18n.lang) +
      '">' +
      LP.icon("search") +
      esc(t("apps.infoCta")) +
      "</a>" +
      "</div>" +
      "</div>"
    );
  }

  function render() {
    initState();
    var apps = LP.data.apps || [];
    var categories = LP.data.categories || [];
    var total = apps.length;
    var shown = filteredApps().length;
    var head = LP.ui.pageHead({
      breadcrumb: LP.ui.breadcrumb([
        { label: t("common.homeLabel"), href: LP.routes.href("home", null, LP.i18n.lang) },
        { label: t("apps.title") }
      ]),
      icon: "grid-2x2",
      title: t("apps.title"),
      lead: t("apps.lead", { n: total, c: categories.length }),
      meta: [countText(total, total)]
    });
    var chips =
      chip("all", t("apps.all"), state.category === "all") +
      categories
        .map(function (category) {
          return chip(category.id, pick(category.title), state.category === category.id);
        })
        .join("");
    var controls =
      '<div class="m-controls" id="apps-controls">' +
      '<div class="field search-field">' +
      '<label class="visually-hidden" for="apps-search">' +
      esc(t("apps.filterLabel")) +
      "</label>" +
      '<span class="field-icon">' +
      LP.icon("search") +
      "</span>" +
      '<input type="search" id="apps-search" class="input" autocomplete="off" maxlength="80" placeholder="' +
      esc(t("apps.searchPlaceholder")) +
      '" value="' +
      esc(state.query) +
      '">' +
      '<button type="button" class="field-clear"' +
      (state.query ? "" : " hidden") +
      ' id="apps-search-clear" aria-label="' +
      esc(t("search.clear")) +
      '">' +
      LP.icon("x") +
      "</button></div>" +
      '<div class="chip-row" role="group" aria-label="' +
      esc(t("apps.filterLabel")) +
      '">' +
      chips +
      "</div>" +
      '<p class="result-count" id="apps-count" aria-live="polite">' +
      esc(countText(shown, total)) +
      "</p>" +
      "</div>";
    return (
      '<div class="container">' +
      head +
      "</div>" +
      '<div class="container page-body">' +
      infoPanel() +
      controls +
      '<div class="featured-grid m-app-grid" id="apps-list">' +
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
      var next =
        window.location.pathname + (qs ? "?" + qs : "") + (window.location.hash || "");
      window.history.replaceState(window.history.state, "", next);
    } catch (_) {}
  }

  function bindClear() {
    var emptyClear = document.getElementById("apps-clear");
    if (emptyClear) {
      emptyClear.addEventListener("click", function () {
        state.query = "";
        state.category = "all";
        var input = document.getElementById("apps-search");
        if (input) input.value = "";
        sync();
        writeUrl();
      });
    }
  }

  function sync() {
    var total = (LP.data.apps || []).length;
    var listEl = document.getElementById("apps-list");
    var countEl = document.getElementById("apps-count");
    var clearInput = document.getElementById("apps-search-clear");
    if (listEl) listEl.innerHTML = listHtml();
    if (countEl) countEl.textContent = countText(filteredApps().length, total);
    if (clearInput) clearInput.hidden = !state.query;
    Array.prototype.slice
      .call(document.querySelectorAll("[data-app-cat]"))
      .forEach(function (button) {
        var active = button.getAttribute("data-app-cat") === state.category;
        button.classList.toggle("is-active", active);
        button.setAttribute("aria-pressed", String(active));
      });
    bindClear();
  }

  function wire() {
    initState();
    var input = document.getElementById("apps-search");
    var clear = document.getElementById("apps-search-clear");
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
      .call(document.querySelectorAll("[data-app-cat]"))
      .forEach(function (button) {
        button.addEventListener("click", function () {
          state.category = button.getAttribute("data-app-cat") || "all";
          sync();
          writeUrl();
        });
      });
    bindClear();
  }

  return { render: render, wire: wire };
})();
