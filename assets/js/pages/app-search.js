window.LP = window.LP || {};
LP.pages = LP.pages || {};

LP.pages.search = (function () {
  "use strict";

  var API = "https://flathub.org/api/v2/appstream";
  var INDEX_TIMEOUT = 9000;
  var DETAIL_TIMEOUT = 8000;
  var MAX_RESULTS = 12;
  var MIN_CHARS = 2;

  var state = {
    query: "",
    status: "idle",
    results: [],
    total: 0,
    localMatches: [],
    alternatives: [],
    hint: "",
    seq: 0,
    index: null,
    indexPromise: null,
    details: {},
    pendingDetails: {},
    catalog: null,
    initialized: false
  };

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

  function humanize(id) {
    var last = String(id || "").split(".").pop() || String(id || "");
    return last
      .replace(/[_-]+/g, " ")
      .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
      .replace(/\s+/g, " ")
      .trim();
  }

  function fetchJson(url, timeout) {
    return new Promise(function (resolve, reject) {
      var controller = null;
      if (typeof AbortController !== "undefined") {
        controller = new AbortController();
      }
      var finished = false;

      function fail(error) {
        if (finished) return;
        finished = true;
        clearTimeout(timer);
        reject(error);
      }

      function succeed(data) {
        if (finished) return;
        finished = true;
        clearTimeout(timer);
        resolve(data);
      }

      var timer = setTimeout(function () {
        if (controller) {
          try {
            controller.abort();
          } catch (_) {
            controller = null;
          }
        }
        fail(new Error("timeout"));
      }, timeout);

      var options = {
        method: "GET",
        headers: { Accept: "application/json" },
        cache: "no-store"
      };
      if (controller) options.signal = controller.signal;

      try {
        fetch(url, options)
          .then(function (response) {
            if (!response.ok) {
              throw new Error("HTTP " + response.status);
            }
            return response.json();
          })
          .then(succeed, fail);
      } catch (error) {
        fail(error);
      }
    });
  }

  function catalogIndex() {
    if (state.catalog) return state.catalog;
    var map = {};
    (LP.data.apps || []).forEach(function (app) {
      (app.install || []).forEach(function (method) {
        var match = /\bflatpak\s+install\s+flathub\s+([^\s]+)/.exec(
          String(method.cmd || "")
        );
        if (match) {
          var key = match[1].toLocaleLowerCase("en");
          if (!map[key]) map[key] = app;
        }
      });
    });
    state.catalog = map;
    return map;
  }

  function catalogFor(id) {
    var map = catalogIndex();
    return map[String(id || "").toLocaleLowerCase("en")] || null;
  }

  function ensureIndex(force) {
    if (state.index && !force) {
      return Promise.resolve(state.index);
    }
    if (state.indexPromise && !force) {
      return state.indexPromise;
    }
    var request = fetchJson(API, INDEX_TIMEOUT).then(
      function (list) {
        if (!Array.isArray(list)) {
          throw new Error("unexpected payload");
        }
        var filtered = list.filter(function (item) {
          return typeof item === "string" && item.length > 0;
        });
        if (state.indexPromise === request) {
          state.index = filtered;
          state.indexPromise = null;
        }
        return filtered;
      },
      function (error) {
        if (state.indexPromise === request) {
          state.indexPromise = null;
        }
        throw error;
      }
    );
    state.indexPromise = request;
    return request;
  }

  function scoreCandidate(qt, qcompact, tokens, name, keys, id) {
    var n = normalize(name);
    var k = normalize(keys || "");
    var fid = normalize(id);
    var ncompact = n.replace(/\s+/g, "");
    var score = 0;

    if (n === qt) score += 120;
    else if (n.indexOf(qt) === 0) score += 85;
    else if (n.indexOf(qt) !== -1) score += 65;
    else if (qcompact.length >= 4 && ncompact.indexOf(qcompact) !== -1) score += 55;

    if (fid.indexOf(qt) !== -1) score += 30;
    if (k.indexOf(qt) !== -1) score += 20;

    for (var i = 0; i < tokens.length; i++) {
      var token = tokens[i];
      var compactHit =
        qcompact.length >= 4 &&
        token.length >= 3 &&
        ncompact.indexOf(token.replace(/\s+/g, "")) !== -1;
      if (n.indexOf(token) !== -1 || compactHit) {
        score += 20;
      } else if (k.indexOf(token) !== -1) {
        score += 12;
      } else if (fid.indexOf(token) !== -1) {
        score += 6;
      } else {
        return 0;
      }
    }

    return score;
  }

  function searchFlatpakIndex(query, ids) {
    var qt = normalize(query);
    var qcompact = qt.replace(/\s+/g, "");
    var tokens = qt.split(/\s+/).filter(Boolean);
    var byId = {};

    function consider(id, name, keys, isLocal) {
      var score = scoreCandidate(qt, qcompact, tokens, name, keys, id);
      if (score <= 0) return;
      if (!isLocal) score -= 8;
      var existing = byId[id];
      if (existing) {
        if (isLocal && !existing.local) {
          byId[id] = { id: id, name: name, local: true, score: score + 8 };
        } else if (score > existing.score) {
          existing.score = score;
        }
        return;
      }
      byId[id] = { id: id, name: name, local: isLocal, score: score };
    }

    var flatpak = LP.data.flatpak || {};
    (flatpak.apps || []).forEach(function (entry) {
      if (!entry || !entry.id) return;
      consider(entry.id, entry.name || humanize(entry.id), entry.keys || "", true);
    });

    (ids || []).forEach(function (id) {
      if (byId[id] && byId[id].local) return;
      consider(id, humanize(id), "", false);
    });

    var list = Object.keys(byId).map(function (key) {
      return byId[key];
    });
    list.sort(function (a, b) {
      if (b.score !== a.score) return b.score - a.score;
      return a.name.localeCompare(b.name, LP.i18n.lang || "en");
    });

    return list;
  }

  function catalogMatches(query) {
    var qt = normalize(query);
    var tokens = qt.split(/\s+/).filter(Boolean);
    if (!tokens.length) return [];

    return (LP.data.apps || [])
      .filter(function (app) {
        var hay = normalize(
          [
            app.name,
            app.id,
            LP.ui.pick(app.summary) || "",
            (app.tags || []).join(" "),
            app.type || ""
          ].join(" ")
        );
        return tokens.every(function (token) {
          return hay.indexOf(token) !== -1;
        });
      })
      .slice(0, 8);
  }

  function findAlternatives(query) {
    var qt = normalize(query);
    var rules = (LP.data.flatpak && LP.data.flatpak.alternatives) || [];
    var apps = [];
    var seen = {};

    rules.forEach(function (rule) {
      var matched = (rule.match || []).some(function (term) {
        var nt = normalize(term);
        if (!nt) return false;
        if (qt === nt) return true;
        if (qt.indexOf(nt) !== -1) return true;
        if (qt.length >= 4 && nt.indexOf(qt) !== -1) return true;
        return false;
      });
      if (!matched) return;
      (rule.apps || []).forEach(function (appId) {
        if (seen[appId]) return;
        var app = LP.data.app(appId);
        if (!app) return;
        seen[appId] = true;
        apps.push(app);
      });
    });

    return apps;
  }

  function isProprietary(detail) {
    if (!detail) return false;
    var license = String(detail.project_license || "");
    if (detail.is_free_license === false) return true;
    return /^LicenseRef-proprietary/i.test(license);
  }

  function isVerified(detail) {
    if (!detail) return false;
    var metadata = detail.metadata;
    if (!metadata || typeof metadata !== "object") return false;
    return metadata["flathub::verification::verified"] === true;
  }

  function detailOf(id) {
    var entry = state.details[id];
    return entry && entry.status === "ok" ? entry.data : null;
  }

  function detailFailed(id) {
    var entry = state.details[id];
    return Boolean(entry && entry.status === "error");
  }

  function displayName(entry) {
    var detail = detailOf(entry.id);
    return (detail && detail.name) || entry.name || entry.id;
  }

  function displaySummary(entry) {
    var detail = detailOf(entry.id);
    if (detail && detail.summary) return detail.summary;
    if (entry.catalog) {
      var summary = LP.ui.pick(entry.catalog.summary);
      if (summary) return summary;
    }
    if (detailFailed(entry.id)) return "";
    if (!detail) return LP.i18n.t("search.loadingDetails");
    return "";
  }

  function badgesHtml(entry) {
    var t = LP.ui.t;
    var esc = LP.ui.esc;
    var parts = [];
    var detail = detailOf(entry.id);

    if (entry.catalog) {
      parts.push(
        '<a class="badge badge-muted badge-link" href="' +
          LP.routes.href("app", entry.catalog.id, LP.i18n.lang) +
          '">' +
          LP.icon("book-open") +
          esc(t("search.catalogBadge")) +
          "</a>"
      );
    }

    if (detail) {
      if (isVerified(detail)) {
        parts.push(
          '<span class="badge badge-accent">' +
            LP.icon("shield-check") +
            esc(t("search.verified")) +
            "</span>"
        );
      }
      if (isProprietary(detail)) {
        parts.push(
          '<span class="badge badge-warn">' +
            LP.icon("alert-circle") +
            esc(t("search.proprietaryNote")) +
            "</span>"
        );
      } else {
        parts.push(
          '<span class="badge">' +
            LP.icon("check") +
            esc(t("search.freeLicense")) +
            "</span>"
        );
      }
    }

    return parts.join("");
  }

  function metaExtraHtml(entry) {
    var t = LP.ui.t;
    var esc = LP.ui.esc;
    var detail = detailOf(entry.id);

    if (detail) {
      var rows = [];
      if (detail.developer_name) {
        rows.push(
          "<div><dt>" +
            esc(t("search.developerLabel")) +
            "</dt><dd>" +
            esc(detail.developer_name) +
            "</dd></div>"
        );
      }
      if (detail.project_license) {
        rows.push(
          "<div><dt>" +
            esc(t("search.licenseLabel")) +
            "</dt><dd>" +
            esc(detail.project_license) +
            "</dd></div>"
        );
      }
      if (rows.length) {
        return '<dl class="result-meta">' + rows.join("") + "</dl>";
      }
      return "";
    }

    if (detailFailed(entry.id)) {
      return (
        '<p class="result-detail-error">' +
        LP.icon("info") +
        "<span>" +
        esc(t("search.detailError")) +
        "</span></p>"
      );
    }

    return (
      '<p class="result-detail-loading">' +
      '<span class="spinner spinner-sm" aria-hidden="true"></span>' +
      "<span>" +
      esc(t("search.loadingDetails")) +
      "</span></p>"
    );
  }

  function installButton(command) {
    return (
      '<button type="button" class="copy-btn" data-copy="' +
      LP.ui.esc(command) +
      '" aria-label="' +
      LP.ui.esc(LP.i18n.t("search.installCommand")) +
      '">' +
      LP.icon("copy") +
      "<span>" +
      LP.ui.esc(LP.i18n.t("common.copy")) +
      "</span></button>"
    );
  }

  function resultCard(entry) {
    var t = LP.ui.t;
    var esc = LP.ui.esc;
    var name = displayName(entry);
    var summary = displaySummary(entry);
    var markApp = entry.catalog || {
      name: name,
      icon: entry.icon || ""
    };
    var command = "flatpak install flathub " + entry.id;

    return (
      '<article class="app-result" data-result="' +
      esc(entry.id) +
      '">' +
      '<div class="app-result-head">' +
      LP.ui.appMark(markApp, "app-mark-lg") +
      '<div class="app-result-ident">' +
      '<h3 class="result-name">' +
      esc(name) +
      "</h3>" +
      '<p class="app-result-summary">' +
      esc(summary) +
      "</p>" +
      '<div class="badge-row result-badges">' +
      badgesHtml(entry) +
      "</div>" +
      "</div>" +
      "</div>" +
      '<div class="result-meta-extra">' +
      metaExtraHtml(entry) +
      "</div>" +
      '<div class="result-install">' +
      '<div class="result-install-label">' +
      LP.icon("square-terminal") +
      "<span>" +
      esc(t("search.installCommand")) +
      "</span></div>" +
      '<div class="install-command">' +
      '<code id="cmd-' +
      esc(entry.id.replace(/[^A-Za-z0-9_-]/g, "-")) +
      '">' +
      esc(command) +
      "</code>" +
      installButton(command) +
      "</div>" +
      '<p class="result-install-hint">' +
      esc(t("search.installHint")) +
      "</p>" +
      "</div>" +
      '<div class="result-actions">' +
      '<span class="result-id"><span>' +
      esc(t("search.idLabel")) +
      ":</span> <code>" +
      esc(entry.id) +
      "</code></span>" +
      '<div class="result-action-links">' +
      (entry.catalog
        ? '<a class="btn btn-sm btn-primary" href="' +
          LP.routes.href("app", entry.catalog.id, LP.i18n.lang) +
          '">' +
          LP.icon("book-open") +
          esc(t("search.openInGuide")) +
          "</a>"
        : "") +
      '<a class="btn btn-sm btn-secondary" href="https://flathub.org/apps/' +
      encodeURIComponent(entry.id) +
      '" target="_blank" rel="noopener noreferrer">' +
      LP.icon("external-link") +
      esc(t("search.viewOnFlathub")) +
      "</a>" +
      "</div>" +
      "</div>" +
      "</article>"
    );
  }

  function alternativesHtml() {
    var list = state.alternatives || [];
    if (!list.length) return "";
    var t = LP.ui.t;
    var esc = LP.ui.esc;

    var cards = list
      .map(function (app) {
        return (
          '<a class="alt-card" href="' +
          LP.routes.href("app", app.id, LP.i18n.lang) +
          '">' +
          LP.ui.appMark(app) +
          "<div>" +
          '<h4 class="alt-name">' +
          esc(app.name) +
          "</h4>" +
          '<p class="alt-summary">' +
          esc(LP.ui.pick(app.summary)) +
          "</p>" +
          '<span class="distro-cta">' +
          esc(t("search.openInGuide")) +
          LP.icon("arrow-right") +
          "</span>" +
          "</div>" +
          "</a>"
        );
      })
      .join("");

    return (
      '<section class="alt-section" aria-labelledby="alt-title">' +
      '<h3 class="alt-title" id="alt-title">' +
      LP.icon("sparkles") +
      esc(t("search.alternativesTitle")) +
      "</h3>" +
      '<p class="alt-lead">' +
      esc(t("search.alternativesText", { q: state.query })) +
      "</p>" +
      '<div class="alt-grid">' +
      cards +
      "</div>" +
      "</section>"
    );
  }

  function localSectionHtml() {
    var list = state.localMatches || [];
    if (!list.length) return "";
    var t = LP.ui.t;
    var esc = LP.ui.esc;

    return (
      '<section class="local-section" aria-labelledby="local-title">' +
      '<h3 class="alt-title" id="local-title">' +
      LP.icon("book-open") +
      esc(t("search.offlineResultsTitle")) +
      "</h3>" +
      '<div class="app-list">' +
      list.map(LP.ui.appRow).join("") +
      "</div>" +
      "</section>"
    );
  }

  function skeletonHtml() {
    var cells = "";
    for (var i = 0; i < 3; i++) {
      cells +=
        '<div class="app-result is-skeleton" aria-hidden="true">' +
        '<div class="app-result-head">' +
        '<span class="skeleton skeleton-mark"></span>' +
        '<div class="app-result-ident">' +
        '<span class="skeleton skeleton-line skeleton-line-title"></span>' +
        '<span class="skeleton skeleton-line skeleton-line-wide"></span>' +
        '<span class="skeleton skeleton-line skeleton-line-short"></span>' +
        "</div>" +
        "</div>" +
        '<span class="skeleton skeleton-block"></span>' +
        "</div>";
    }
    return cells;
  }

  function idleHtml() {
    var t = LP.ui.t;
    var html = "";
    if (state.hint) {
      html +=
        '<p class="search-notice" role="status">' +
        LP.icon("info") +
        "<span>" +
        LP.ui.esc(state.hint) +
        "</span></p>";
    }
    html += LP.ui.emptyState({
      icon: "search",
      title: t("search.idleTitle"),
      text: t("search.idleText")
    });
    return html;
  }

  function errorHtml() {
    var t = LP.ui.t;
    var esc = LP.ui.esc;
    var local = localSectionHtml();
    var html =
      '<div class="alert alert-error" role="alert">' +
      '<span class="alert-icon">' +
      LP.icon("wifi") +
      "</span>" +
      '<div class="alert-body">' +
      "<strong>" +
      esc(t("search.errorTitle")) +
      "</strong>" +
      "<p>" +
      esc(t("search.errorText")) +
      "</p>" +
      "</div>" +
      '<button type="button" class="btn btn-sm btn-secondary" data-action="retry">' +
      LP.icon("activity") +
      esc(t("search.retry")) +
      "</button>" +
      "</div>";

    if (local) {
      html += local;
    } else {
      html +=
        '<p class="search-empty-inline">' +
        LP.icon("info") +
        "<span>" +
        esc(t("search.offlineNoResults")) +
        "</span></p>";
    }

    html += alternativesHtml();
    return html;
  }

  function resultsHtml() {
    var t = LP.ui.t;
    var esc = LP.ui.esc;

    if (state.status === "loading") {
      return (
        '<div class="search-loading">' +
        '<p class="search-status" role="status">' +
        '<span class="spinner" aria-hidden="true"></span>' +
        "<span>" +
        esc(t("search.searching")) +
        "</span></p>" +
        '<div class="result-list" aria-hidden="true">' +
        skeletonHtml() +
        "</div>" +
        "</div>"
      );
    }

    if (state.status === "error") {
      return errorHtml();
    }

    if (state.status !== "done") {
      return idleHtml();
    }

    var local = localSectionHtml();
    var alts = alternativesHtml();

    if (!state.results.length) {
      return (
        LP.ui.emptyState({
          icon: "search",
          title: t("search.emptyTitle"),
          text: t("search.emptyText", { q: state.query })
        }) +
        local +
        alts
      );
    }

    return (
      '<div class="results-head">' +
      "<div>" +
      '<h2 class="results-title">' +
      esc(t("search.resultsTitle", { q: state.query })) +
      "</h2>" +
      '<p class="results-count" role="status">' +
      esc(t("search.resultsCount", { n: state.total })) +
      "</p>" +
      "</div>" +
      '<p class="results-source">' +
      LP.icon("globe") +
      "<span>" +
      esc(t("search.sourceNote")) +
      "</span></p>" +
      "</div>" +
      '<div class="result-list">' +
      state.results.map(resultCard).join("") +
      "</div>" +
      local +
      alts
    );
  }

  function head() {
    var t = LP.ui.t;
    return (
      '<div class="container">' +
      LP.ui.pageHead({
        breadcrumb: LP.ui.breadcrumb([
          { label: t("common.homeLabel"), href: LP.routes.href("home", null, LP.i18n.lang) },
          { label: t("nav.search") }
        ]),
        icon: "search",
        title: t("search.title"),
        lead: t("search.lead")
      }) +
      "</div>"
    );
  }

  function render() {
    var t = LP.ui.t;
    var esc = LP.ui.esc;
    var popular = (LP.data.flatpak && LP.data.flatpak.popular) || [];
    var chips = popular
      .map(function (item) {
        return (
          '<button type="button" class="chip" data-query="' +
          esc(item.q) +
          '">' +
          esc(item.label) +
          "</button>"
        );
      })
      .join("");

    return (
      head() +
      '<div class="container page-body">' +
      '<section class="search-panel">' +
      '<form class="app-search-form" id="app-search-form" role="search" novalidate>' +
      '<label class="visually-hidden" for="app-search-input">' +
      esc(t("search.formLabel")) +
      "</label>" +
      '<div class="search-input-wrap">' +
      '<span class="field-icon">' +
      LP.icon("search") +
      "</span>" +
      '<input type="search" id="app-search-input" class="input input-lg" ' +
      'name="q" autocomplete="off" spellcheck="false" maxlength="80" ' +
      'placeholder="' +
      esc(t("search.placeholder")) +
      '" value="' +
      esc(state.query) +
      '" aria-describedby="app-search-hint">' +
      '<button type="button" class="field-clear" id="app-search-clear"' +
      (state.query ? "" : " hidden") +
      ' aria-label="' +
      esc(t("search.clear")) +
      '">' +
      LP.icon("x") +
      "</button>" +
      "</div>" +
      '<button type="submit" class="btn btn-primary btn-lg" id="app-search-submit">' +
      LP.icon("search") +
      "<span>" +
      esc(t("search.submit")) +
      "</span>" +
      "</button>" +
      "</form>" +
      '<div class="popular-row">' +
      '<span class="popular-label">' +
      esc(t("search.popularTitle")) +
      ":</span>" +
      '<div class="chip-row" id="app-search-popular">' +
      chips +
      "</div>" +
      "</div>" +
      "</section>" +
      '<div class="search-results" id="search-results" aria-live="polite">' +
      resultsHtml() +
      "</div>" +
      '<section class="search-hint">' +
      '<span class="search-hint-icon">' +
      LP.icon("info") +
      "</span>" +
      "<div>" +
      '<h2 class="search-hint-title">' +
      esc(t("search.hintTitle")) +
      "</h2>" +
      '<p class="search-hint-text">' +
      esc(t("search.hintText")) +
      "</p>" +
      '<p class="search-hint-note">' +
      LP.icon("shield-check") +
      "<span>" +
      esc(t("search.hintNote")) +
      "</span></p>" +
      "</div>" +
      "</section>" +
      "</div>"
    );
  }

  function syncRobots(query) {
    try {
      var robots = document.querySelector('meta[name="robots"]');
      if (!robots) return;
      robots.setAttribute(
        "content",
        query
          ? "noindex, follow"
          : "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
      );
    } catch (_) {}
  }

  function syncUrl(query) {
    syncRobots(query);
    try {
      var url = new URL(window.location.href);
      if (query) url.searchParams.set("q", query);
      else url.searchParams.delete("q");
      window.history.replaceState(null, "", url.toString());
    } catch (_) {
      return;
    }
  }

  function paint() {
    var el = document.getElementById("search-results");
    if (el) el.innerHTML = resultsHtml();
  }

  function hydrate(seq, list) {
    list.forEach(function (entry) {
      if (!entry || !entry.id) return;
      if (state.details[entry.id] || state.pendingDetails[entry.id]) return;
      var id = entry.id;
      state.pendingDetails[id] = true;
      fetchJson(API + "/" + encodeURIComponent(id), DETAIL_TIMEOUT).then(
        function (data) {
          delete state.pendingDetails[id];
          if (data && typeof data === "object" && !Array.isArray(data)) {
            state.details[id] = { status: "ok", data: data };
          } else {
            state.details[id] = { status: "error" };
          }
          if (seq === state.seq) patchDetail(id);
        },
        function () {
          delete state.pendingDetails[id];
          state.details[id] = { status: "error" };
          if (seq === state.seq) patchDetail(id);
        }
      );
    });
  }

  function findEntry(id) {
    for (var i = 0; i < state.results.length; i++) {
      if (state.results[i].id === id) return state.results[i];
    }
    return null;
  }

  function patchDetail(id) {
    var entry = findEntry(id);
    if (!entry) return;
    var cards = document.querySelectorAll(".app-result[data-result]");
    for (var i = 0; i < cards.length; i++) {
      var card = cards[i];
      if (card.getAttribute("data-result") !== id) continue;
      var nameEl = card.querySelector(".result-name");
      var summaryEl = card.querySelector(".app-result-summary");
      var badgesEl = card.querySelector(".result-badges");
      var metaEl = card.querySelector(".result-meta-extra");
      if (nameEl) nameEl.textContent = displayName(entry);
      if (summaryEl) summaryEl.textContent = displaySummary(entry);
      if (badgesEl) badgesEl.innerHTML = badgesHtml(entry);
      if (metaEl) metaEl.innerHTML = metaExtraHtml(entry);
    }
  }

  function finishSearch(seq, query, ids) {
    var list = searchFlatpakIndex(query, ids);
    var top = list.slice(0, MAX_RESULTS);
    var shownCatalog = {};
    top.forEach(function (entry) {
      entry.catalog = catalogFor(entry.id);
      if (entry.catalog) shownCatalog[entry.catalog.id] = true;
    });

    state.results = top;
    state.total = list.length;
    state.localMatches = catalogMatches(query).filter(function (app) {
      return !shownCatalog[app.id];
    });
    state.alternatives = findAlternatives(query);
    state.status = "done";
    state.hint = "";
    paint();
    hydrate(seq, top);
  }

  function finishOffline(seq, query) {
    state.results = [];
    state.total = 0;
    state.localMatches = catalogMatches(query);
    state.alternatives = findAlternatives(query);
    state.status = "error";
    state.hint = "";
    paint();
  }

  function runSearch(raw, forceIndex) {
    var query = String(raw == null ? "" : raw)
      .replace(/\s+/g, " ")
      .trim()
      .slice(0, 80);
    state.query = query;
    syncUrl(query);

    if (query.length < MIN_CHARS) {
      state.seq += 1;
      state.status = "idle";
      state.hint = query.length ? LP.i18n.t("search.minChars") : "";
      state.results = [];
      state.total = 0;
      state.localMatches = [];
      state.alternatives = [];
      paint();
      return;
    }

    var seq = (state.seq += 1);
    state.status = "loading";
    state.hint = "";
    paint();

    ensureIndex(forceIndex || !state.index).then(
      function (ids) {
        if (seq !== state.seq) return;
        finishSearch(seq, query, ids);
      },
      function () {
        if (seq !== state.seq) return;
        finishOffline(seq, query);
      }
    );
  }

  function setInputValue(value) {
    var input = document.getElementById("app-search-input");
    if (input) input.value = value;
    var clear = document.getElementById("app-search-clear");
    if (clear) clear.hidden = !value;
  }

  function wire() {
    var form = document.getElementById("app-search-form");
    var input = document.getElementById("app-search-input");
    var clear = document.getElementById("app-search-clear");
    var results = document.getElementById("search-results");

    if (form && input) {
      form.addEventListener("submit", function (event) {
        event.preventDefault();
        runSearch(input.value, false);
      });

      input.addEventListener("input", function () {
        if (clear) clear.hidden = !input.value;
        if (
          state.status === "done" ||
          state.status === "error" ||
          state.hint
        ) {
          if (input.value.trim().length < MIN_CHARS) {
            runSearch(input.value, false);
          }
        }
      });
    }

    if (clear && input) {
      clear.addEventListener("click", function () {
        setInputValue("");
        runSearch("", false);
        input.focus();
      });
    }

    Array.prototype.slice
      .call(document.querySelectorAll("#app-search-popular [data-query]"))
      .forEach(function (chip) {
        chip.addEventListener("click", function () {
          var value = chip.getAttribute("data-query") || "";
          setInputValue(value);
          runSearch(value, false);
          if (input && input.focus) input.focus();
        });
      });

    if (results) {
      results.addEventListener("click", function (event) {
        var target = event.target;
        if (!target || !target.closest) return;

        var retry = target.closest('[data-action="retry"]');
        if (retry) {
          runSearch(state.query, true);
          return;
        }

        var copyBtn = target.closest("[data-copy]");
        if (copyBtn) {
          var text = copyBtn.getAttribute("data-copy") || "";
          LP.ui.copyText(text, function (ok) {
            LP.ui.copyFeedback(copyBtn, ok);
          });
        }
      });
    }

    if (!state.initialized) {
      state.initialized = true;
      var initial = LP.param("q");
      if (initial && String(initial).trim().length) {
        var value = String(initial).slice(0, 80);
        setInputValue(value);
        if (input) state.query = value;
        runSearch(value, false);
      }
    }
  }

  return {
    render: render,
    wire: wire,
    search: runSearch
  };
})();
