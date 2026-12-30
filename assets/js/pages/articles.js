window.LP = window.LP || {};
LP.pages = LP.pages || {};

LP.pages.articles = (function () {
  "use strict";

  var PAGE_SIZE = 24;
  var state = { query: "", category: "all", visible: PAGE_SIZE };
  var entriesCache = null;

  var BLOCKED_WORDS = {
    am: 1,
    amk: 1,
    aq: 1,
    oc: 1,
    pic: 1,
    pici: 1,
    piclik: 1,
    picler: 1,
    got: 1,
    gotu: 1,
    gotunu: 1,
    gotun: 1,
    gote: 1,
    sik: 1,
    siki: 1,
    sike: 1,
    dilso: 1,
    ass: 1,
    dick: 1,
    dicks: 1,
    cock: 1,
    cocks: 1,
    pussy: 1,
    cunt: 1,
    whores: 1,
    sluts: 1,
    boob: 1,
    boobs: 1,
    tit: 1,
    tits: 1,
    nude: 1,
    nudes: 1,
    vibrator: 1,
    vibrators: 1,
    xxx: 1,
    milf: 1,
    anal: 1,
    anus: 1,
    nsfw: 1,
    rape: 1,
    incest: 1,
    pedo: 1
  };

  var BLOCKED_PREFIXES = [
    "amcik",
    "amina",
    "aminakoy",
    "siktir",
    "sikis",
    "sikik",
    "sikeyim",
    "sikim",
    "sikerim",
    "sikiyim",
    "sikmek",
    "sikme",
    "yarra",
    "yarak",
    "tasak",
    "tassak",
    "gotveren",
    "gotlek",
    "orospu",
    "surtuk",
    "fahis",
    "pezevenk",
    "gavat",
    "yavsak",
    "serefsiz",
    "gerizekali",
    "kaltak",
    "kevase",
    "kahpe",
    "ibne",
    "pust",
    "godo",
    "dumbuk",
    "kancik",
    "salak",
    "aptal",
    "ahmak",
    "ezik",
    "keko",
    "dangalak",
    "budala",
    "namussuz",
    "edepsiz",
    "terbiyesiz",
    "ahlaksiz",
    "hiyar",
    "okuz",
    "esek",
    "zibidi",
    "sillik",
    "sigir",
    "dallama",
    "kasar",
    "seks",
    "sex",
    "porn",
    "dildo",
    "erotik",
    "erotic",
    "masturb",
    "hentai",
    "nudit",
    "orgasm",
    "blowjob",
    "handjob",
    "vibrat",
    "escort",
    "fuck",
    "shit",
    "bitch",
    "asshole",
    "whore",
    "slut",
    "penis",
    "vagina",
    "rape",
    "raped",
    "rapist",
    "nigger",
    "nigga",
    "faggot",
    "retard",
    "pedophil"
  ];

  function isBlockedQuery(phrase) {
    if (!phrase) return false;
    var tokens = phrase.split(/[^a-z0-9]+/).filter(Boolean);
    for (var i = 0; i < tokens.length; i++) {
      var token = tokens[i];
      if (BLOCKED_WORDS[token]) return true;
      for (var j = 0; j < BLOCKED_PREFIXES.length; j++) {
        if (token.indexOf(BLOCKED_PREFIXES[j]) === 0) return true;
      }
    }
    return false;
  }

  function prefersReducedMotion() {
    try {
      return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    } catch (_) {
      return false;
    }
  }

  function focusWithoutScroll(element) {
    if (!element || typeof element.focus !== "function") return;
    try {
      element.focus({ preventScroll: true });
    } catch (_) {
      element.focus();
    }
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
    var blocked = isBlockedQuery(phrase);
    var active = Boolean(state.query.trim() || state.category !== "all");
    var scores = {};

    entries.forEach(function (entry) {
      var allowed =
        state.category === "all" || entry.category === state.category;
      scores[entry.id] =
        allowed && !blocked ? scoreEntry(entry, tokens, phrase) : 0;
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

    var shown = 0;
    var matched = 0;
    var rank = 0;
    ordered.forEach(function (entry) {
      var isMatch = (scores[entry.id] || 0) > 0;
      var isVisible = false;
      if (isMatch) {
        matched += 1;
        rank += 1;
        isVisible = rank <= state.visible;
        if (isVisible) shown += 1;
      }
      entry.el.hidden = !isVisible;
    });

    var remaining = Math.max(0, matched - shown);
    var canCollapse = matched > PAGE_SIZE && state.visible > PAGE_SIZE;
    var more = document.getElementById("article-more");
    var less = document.getElementById("article-less");
    var moreWrap = document.getElementById("article-more-wrap");
    var showMore = remaining > 0;
    var showLess = canCollapse;
    if (moreWrap) moreWrap.hidden = !showMore && !showLess;
    if (more) more.hidden = !showMore;
    if (less) less.hidden = !showLess;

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
      '<div class="articles-controls-top">' +
      '<div class="field articles-search-field">' +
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
      "</div>" +
      '<div class="chip-row" role="group" aria-label="' +
      esc(t("articles.filterLabel")) +
      '">' +
      chips +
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
          .map(function (article, index) {
            return LP.ui.articleCard(article, { hidden: index >= PAGE_SIZE });
          })
          .join("") +
        "</div>" +
        '<div class="articles-more" id="article-more-wrap">' +
        '<button type="button" class="btn btn-secondary articles-more-btn" id="article-more" aria-controls="article-list"' +
        (all.length > PAGE_SIZE ? "" : " hidden") +
        '>' +
        '<span class="articles-more-label">' +
        esc(t("articles.showMore")) +
        "</span>" +
        LP.icon("chevron-down") +
        "</button>" +
        '<button type="button" class="btn btn-secondary articles-more-btn articles-less-btn" id="article-less" aria-controls="article-list" hidden>' +
        '<span class="articles-more-label">' +
        esc(t("articles.showLess")) +
        "</span>" +
        LP.icon("chevron-up") +
        "</button>" +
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
      state.visible = PAGE_SIZE;
      if (input) input.value = state.query;
    } catch (_) {
      state.query = state.query || "";
      state.category = state.category || "all";
      state.visible = PAGE_SIZE;
    }

    if (input) {
      input.addEventListener("input", function () {
        state.query = input.value.slice(0, 80);
        state.visible = PAGE_SIZE;
        sync(true);
      });
      input.addEventListener("search", function () {
        state.query = input.value.slice(0, 80);
        state.visible = PAGE_SIZE;
        sync(true);
      });
    }

    if (clear) {
      clear.addEventListener("click", function () {
        state.query = "";
        state.visible = PAGE_SIZE;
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
        state.visible = PAGE_SIZE;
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
          state.visible = PAGE_SIZE;
          sync(true);
        });
      });

    var less = document.getElementById("article-less");
    if (less) {
      less.addEventListener("click", function () {
        state.visible = PAGE_SIZE;
        sync(false);
        var list = document.getElementById("article-list");
        if (!list) return;
        var wrap = document.getElementById("article-more-wrap");
        var cards = list.querySelectorAll(".article-card:not([hidden])");
        var anchor =
          wrap || cards[Math.min(state.visible, cards.length) - 1] || null;
        if (anchor && typeof anchor.scrollIntoView === "function") {
          anchor.scrollIntoView({
            behavior: prefersReducedMotion() ? "auto" : "smooth",
            block: "end"
          });
        }
        focusWithoutScroll(document.getElementById("article-more"));
      });
    }

    var more = document.getElementById("article-more");
    if (more) {
      more.addEventListener("click", function () {
        var cardsBefore = document.querySelectorAll(
          "#article-list .article-card:not([hidden])"
        );
        var previous = cardsBefore.length;
        state.visible += PAGE_SIZE;
        sync(false);
        var cards = document.querySelectorAll(
          "#article-list .article-card:not([hidden])"
        );
        var target = cards[previous];
        if (target) {
          focusWithoutScroll(target);
          if (typeof target.scrollIntoView === "function") {
            target.scrollIntoView({
              behavior: prefersReducedMotion() ? "auto" : "smooth",
              block: "nearest"
            });
          }
        }
      });
    }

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
