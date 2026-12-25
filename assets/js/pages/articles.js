window.LP = window.LP || {};
LP.pages = LP.pages || {};

LP.pages.articles = (function () {
  "use strict";

  var state = { query: "", category: "all" };
  var entriesCache = null;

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

  function collectText(value, parts) {
    if (value == null) return;
    if (typeof value === "string") {
      if (value) parts.push(value);
      return;
    }
    if (Array.isArray(value)) {
      value.forEach(function (item) {
        collectText(item, parts);
      });
      return;
    }
    if (typeof value === "object") {
      if (typeof value.tr === "string") parts.push(value.tr);
      if (typeof value.en === "string") parts.push(value.en);
      Object.keys(value).forEach(function (key) {
        if (key === "tr" || key === "en") return;
        collectText(value[key], parts);
      });
    }
  }

  function buildEntries() {
    var list = document.getElementById("article-list");
    if (!list) return [];
    var all = LP.data.sortedArticles();
    var byId = {};
    all.forEach(function (article) {
      byId[article.id] = article;
    });
    var cards = Array.prototype.slice.call(
      list.querySelectorAll("[data-article-id]")
    );
    return cards.map(function (el, index) {
      var id = el.getAttribute("data-article-id") || "";
      var article = byId[id] || {};
      var parts = [id, article.category || ""];
      if (article.category) {
        parts.push(LP.ui.articleCategoryLabel(article.category));
      }
      collectText(article.title, parts);
      collectText(article.summary, parts);
      collectText(article.highlights, parts);
      collectText(article.tags, parts);
      collectText(article.sections, parts);
      return {
        id: id,
        el: el,
        index: index,
        category: article.category || "",
        title: normalize(LP.ui.pick(article.title) || ""),
        summary: normalize(LP.ui.pick(article.summary) || ""),
        tags: normalize((LP.ui.pick(article.tags) || []).join(" ")),
        body: normalize(parts.join(" "))
      };
    });
  }

  function getEntries() {
    if (!entriesCache) entriesCache = buildEntries();
    return entriesCache;
  }

  function scoreEntry(entry, tokens, phrase) {
    var score = 0;
    for (var i = 0; i < tokens.length; i++) {
      var token = tokens[i];
      if (entry.title.indexOf(token) !== -1) score += 30;
      else if (entry.tags.indexOf(token) !== -1) score += 18;
      else if (entry.summary.indexOf(token) !== -1) score += 10;
      else if (entry.body.indexOf(token) !== -1) score += 4;
      else return 0;
    }
    if (phrase && phrase.length >= 3 && entry.title.indexOf(phrase) !== -1) {
      score += 20;
    }
    return score || 1;
  }

  function syncUrl() {
    var active = Boolean(state.query.trim() || state.category !== "all");
    try {
      var robots = document.querySelector('meta[name="robots"]');
      if (robots) {
        robots.setAttribute(
          "content",
          active
            ? "noindex, follow"
            : "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
        );
      }
    } catch (_) {}
    try {
      var url = new URL(window.location.href);
      if (state.query.trim()) url.searchParams.set("q", state.query);
      else url.searchParams.delete("q");
      if (state.category !== "all") {
        url.searchParams.set("category", state.category);
      } else {
        url.searchParams.delete("category");
      }
      window.history.replaceState(
        null,
        "",
        url.pathname + url.search + url.hash
      );
    } catch (_) {}
  }

  function sync(updateUrl) {
    var t = LP.ui.t;
    var entries = getEntries();
    var input = document.getElementById("article-search");
    var clear = document.getElementById("article-search-clear");
    var list = document.getElementById("article-list");
    var count = document.getElementById("article-result-count");
    var empty = document.getElementById("article-empty");
    var reset = document.getElementById("article-reset");
    if (input && input.value !== state.query) input.value = state.query;

    var phrase = normalize(state.query).replace(/\s+/g, " ").trim();
    var tokens = phrase.split(/\s+/).filter(Boolean);
    var active = Boolean(state.query.trim() || state.category !== "all");
    var scores = {};
    var shown = 0;

    entries.forEach(function (entry) {
      var allowed =
        state.category === "all" || entry.category === state.category;
      var score = allowed ? scoreEntry(entry, tokens, phrase) : 0;
      scores[entry.id] = score;
      entry.el.hidden = score <= 0;
      if (score > 0) shown += 1;
    });

    var ordered = entries.slice().sort(function (a, b) {
      var sa = scores[a.id] || 0;
      var sb = scores[b.id] || 0;
      if (sa !== sb) return sb - sa;
      return a.index - b.index;
    });
    if (list) {
      ordered.forEach(function (entry) {
        list.appendChild(entry.el);
      });
    }

    if (count) {
      count.textContent = t("articles.resultsCount", {
        shown: shown,
        total: entries.length
      });
    }
    if (empty) empty.hidden = shown > 0;
    if (clear) clear.hidden = !state.query;
    if (reset) reset.hidden = !active;

    Array.prototype.slice
      .call(document.querySelectorAll("[data-article-category]"))
      .forEach(function (button) {
        var isActive =
          (button.getAttribute("data-article-category") || "all") ===
          state.category;
        button.classList.toggle("is-active", isActive);
        button.setAttribute("aria-pressed", String(isActive));
      });

    if (updateUrl) syncUrl();
  }

  function render() {
    var t = LP.ui.t;
    var esc = LP.ui.esc;
    var all = LP.data.sortedArticles();
    var categories = LP.ui.articleCategories();

    var meta = [
      t("articles.metaCount", { n: all.length }),
      t("articles.metaLevel")
    ];

    var head = LP.ui.pageHead({
      breadcrumb: LP.ui.breadcrumb([
        { label: t("common.homeLabel"), href: LP.routes.href("home", null, LP.i18n.lang) },
        { label: t("nav.articles") }
      ]),
      icon: "book-open",
      title: t("articles.title"),
      lead: t("articles.lead"),
      meta: meta
    });

    var chips = categories
      .map(function (item) {
        var active = state.category === item.id;
        return (
          '<button type="button" class="chip' +
          (active ? " is-active" : "") +
          '" data-article-category="' +
          esc(item.id) +
          '" aria-pressed="' +
          active +
          '">' +
          esc(item.label) +
          "</button>"
        );
      })
      .join("");

    var controls =
      '<div class="articles-controls" id="article-controls">' +
      '<div class="field article-search-field">' +
      '<label class="visually-hidden" for="article-search">' +
      esc(t("articles.searchLabel")) +
      "</label>" +
      '<span class="field-icon">' +
      LP.icon("search") +
      "</span>" +
      '<input type="search" id="article-search" class="input" ' +
      'autocomplete="off" spellcheck="false" maxlength="80" ' +
      'placeholder="' +
      esc(t("articles.searchPlaceholder")) +
      '" value="' +
      esc(state.query) +
      '" aria-controls="article-list">' +
      '<button type="button" class="field-clear" id="article-search-clear"' +
      (state.query ? "" : " hidden") +
      ' aria-label="' +
      esc(t("search.clear")) +
      '">' +
      LP.icon("x") +
      "</button>" +
      "</div>" +
      '<div class="chip-row" role="group" aria-label="' +
      esc(t("articles.filterLabel")) +
      '">' +
      chips +
      "</div>" +
      '<div class="articles-controls-meta">' +
      '<p class="result-count" id="article-result-count" aria-live="polite">' +
      esc(t("articles.resultsCount", { shown: all.length, total: all.length })) +
      "</p>" +
      '<button type="button" class="text-btn articles-reset" id="article-reset" hidden>' +
      LP.icon("x") +
      "<span>" +
      esc(t("articles.clearFilters")) +
      "</span></button>" +
      "</div>" +
      "</div>";

    var body = "";

    if (!all.length) {
      body =
        '<div class="articles-empty">' +
        LP.ui.emptyState({
          icon: "book-open",
          title: t("articles.emptyTitle"),
          text: t("articles.emptyText")
        }) +
        "</div>";
    } else {
      body =
        controls +
        '<div class="article-grid" id="article-list">' +
        all
          .map(function (article) {
            return LP.ui.articleCard(article);
          })
          .join("") +
        "</div>" +
        '<div class="articles-no-results" id="article-empty" hidden>' +
        LP.ui.emptyState({
          icon: "search",
          title: t("articles.noResultsTitle"),
          text: t("articles.noResultsText")
        }) +
        "</div>";
    }

    var cta =
      '<div class="cta-band cta-band-flush articles-cta">' +
      "<div>" +
      "<h2>" +
      esc(t("articles.ctaTitle")) +
      "</h2>" +
      "<p>" +
      esc(t("articles.ctaText")) +
      "</p>" +
      "</div>" +
      '<div class="articles-cta-actions">' +
      '<a class="btn btn-primary" href="' + LP.routes.href("search", null, LP.i18n.lang) + '">' +
      LP.icon("search") +
      esc(t("articles.ctaApps")) +
      "</a>" +
      '<a class="btn btn-secondary" href="' + LP.routes.href("distros", null, LP.i18n.lang) + '">' +
      LP.icon("layers") +
      esc(t("articles.ctaDistros")) +
      "</a>" +
      "</div>" +
      "</div>";

    return (
      '<div class="container">' +
      head +
      "</div>" +
      '<div class="container page-body articles-page">' +
      body +
      cta +
      "</div>"
    );
  }

  function wire() {
    entriesCache = null;
    var input = document.getElementById("article-search");
    var clear = document.getElementById("article-search-clear");
    var reset = document.getElementById("article-reset");
    var controls = document.getElementById("article-controls");
    if (!controls) return;

    try {
      var params = new URLSearchParams(window.location.search);
      var q = (params.get("q") || "").slice(0, 80);
      var cat = params.get("category") || "all";
      var valid = LP.ui.articleCategories().some(function (item) {
        return item.id === cat;
      });
      state.query = q;
      state.category = valid ? cat : "all";
      if (input) input.value = state.query;
    } catch (_) {
      state.query = state.query || "";
      state.category = state.category || "all";
    }

    if (input) {
      input.addEventListener("input", function () {
        state.query = input.value.slice(0, 80);
        sync(true);
      });
      input.addEventListener("search", function () {
        state.query = input.value.slice(0, 80);
        sync(true);
      });
    }

    if (clear) {
      clear.addEventListener("click", function () {
        state.query = "";
        if (input) {
          input.value = "";
          input.focus();
        }
        sync(true);
      });
    }

    if (reset) {
      reset.addEventListener("click", function () {
        state.query = "";
        state.category = "all";
        if (input) {
          input.value = "";
          input.focus();
        }
        sync(true);
      });
    }

    Array.prototype.slice
      .call(document.querySelectorAll("[data-article-category]"))
      .forEach(function (button) {
        button.addEventListener("click", function () {
          state.category = button.getAttribute("data-article-category") || "all";
          sync(true);
        });
      });

    sync(false);
  }

  return {
    render: render,
    wire: wire,
    meta: function () {
      return {
        title: LP.i18n.t("meta.articles.title"),
        description: LP.i18n.t("meta.articles.description")
      };
    }
  };
})();
