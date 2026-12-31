window.LP = window.LP || {};
LP.pages = LP.pages || {};

LP.pages.usecases = (function () {
  "use strict";

  var EXTRA_ICONS = {
    landmark: '<line x1="3" x2="21" y1="22" y2="22" /> <line x1="6" x2="6" y1="18" y2="11" /> <line x1="10" x2="10" y1="18" y2="11" /> <line x1="14" x2="14" y1="18" y2="11" /> <line x1="18" x2="18" y1="18" y2="11" /> <polygon points="12 2 20 7 4 7" />',
    "graduation-cap": '<path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z" /> <path d="M22 10v6" /> <path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5" />',
    "book-closed": '<path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" />',
    pencil: '<path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z" /> <path d="m15 5 4 4" />',
    laptop: '<path d="M20 16V7a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v9m16 0H4m16 0 1.28 2.55a1 1 0 0 1-.9 1.45H3.62a1 1 0 0 1-.9-1.45L4 16" />',
    stethoscope: '<path d="M11 2v2" /> <path d="M5 2v2" /> <path d="M5 3H4a2 2 0 0 0-2 2v4a6 6 0 0 0 12 0V5a2 2 0 0 0-2-2h-1" /> <path d="M8 15a6 6 0 0 0 12 0v-3" /> <circle cx="20" cy="10" r="2" />',
    scale: '<path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z" /> <path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z" /> <path d="M7 21h10" /> <path d="M12 3v18" /> <path d="M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2" />',
    calculator: '<rect width="16" height="20" x="4" y="2" rx="2" /> <line x1="8" x2="16" y1="6" y2="6" /> <line x1="16" x2="16" y1="14" y2="18" /> <path d="M16 10h.01" /> <path d="M12 10h.01" /> <path d="M8 10h.01" /> <path d="M12 14h.01" /> <path d="M8 14h.01" /> <path d="M12 18h.01" /> <path d="M8 18h.01" />',
    megaphone: '<path d="m3 11 18-5v12L3 14v-3z" /> <path d="M11.6 16.8a3 3 0 1 1-5.8-1.6" />',
    store: '<path d="m2 7 4.41-4.41A2 2 0 0 1 7.83 2h8.34a2 2 0 0 1 1.42.59L22 7" /> <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8" /> <path d="M15 22v-4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4" /> <path d="M2 7h20" />',
    baby: '<path d="M9 12h.01" /> <path d="M15 12h.01" /> <path d="M10 16c.5.3 1.2.5 2 .5s1.5-.2 2-.5" /> <path d="M19 6.3a9 9 0 0 1 1.8 3.9 2 2 0 0 1 0 3.6 9 9 0 0 1-17.6 0 2 2 0 0 1 0-3.6A9 9 0 0 1 12 3c2 0 3.5 1.1 3.5 2.5s-.9 2-2 2c-.8 0-1.5-.4-1.5-1" />',
    accessibility: '<circle cx="16" cy="4" r="1" /> <path d="m18 19 1-7-6 1" /> <path d="m5 8 3-3 5.5 3-2.36 3.5" /> <path d="M4.24 14.5a5 5 0 0 0 6.88 6" /> <path d="M13.76 17.5a5 5 0 0 0 6.88-6" />',
    battery: '<rect width="16" height="10" x="2" y="7" rx="2" ry="2" /> <line x1="22" x2="22" y1="11" y2="13" /> <line x1="6" x2="6" y1="11" y2="13" />',
    flask: '<path d="M10 2v6.355L4.382 18.23A2 2 0 0 0 6.118 21h11.764a2 2 0 0 0 1.736-2.77L14 8.355V2" /> <path d="M8.5 2h7" /> <path d="M7 16h10" />',
    camera: '<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3z" /> <circle cx="12" cy="13" r="3" />',
    mic: '<path d="M12 19v3" /> <path d="M19 10v2a7 7 0 0 1-14 0v-2" /> <rect x="9" y="2" width="6" height="13" rx="3" />',
    microscope: '<path d="M6 18h8" /> <path d="M3 22h18" /> <path d="M14 22a7 7 0 1 0 0-14h-1" /> <path d="M9 14h2" /> <path d="M9 12a2 2 0 0 1-2-2V6h6v4a2 2 0 0 1-2 2Z" /> <path d="M12 6V3a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v3" />',
    armchair: '<path d="M19 9V6a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v3" /> <path d="M3 16a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v2H7v-2a2 2 0 0 0-4 0Z" /> <path d="M5 18v2" /> <path d="M19 18v2" />',
    library: '<path d="m16 6 4 14" /> <path d="M12 6v14" /> <path d="M8 8v12" /> <path d="M4 4v16" />'
  };

  Object.keys(EXTRA_ICONS).forEach(function (name) {
    if (LP.icons && !LP.icons[name]) LP.icons[name] = EXTRA_ICONS[name];
  });

  function esc(value) {
    return LP.ui.esc(value);
  }

  function t(key, vars) {
    return LP.ui.t(key, vars);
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
      .replace(/[\u0300-\u036f]/g, "")
      .trim();
  }

  function route(page, id) {
    return LP.routes.href(page, id || null, LP.i18n.lang);
  }

  function extraIconsForCase(item) {
    return item.icon || "book-open";
  }

  function sceneHtml(cases) {
    var tiles = cases.slice(0, 6)
      .map(function (item) {
        return (
          '<span class="uc-scene-tile">' +
          LP.icon(extraIconsForCase(item)) +
          "<span>" +
          esc(pick(item.title)) +
          "</span>" +
          "</span>"
        );
      })
      .join("");
    var plan = ["plan1", "plan2", "plan3", "plan4"]
      .map(function (key, index) {
        return (
          '<li class="uc-scene-plan-item' +
          (index < 2 ? " is-done" : "") +
          '">' +
          '<span class="uc-scene-plan-check">' +
          LP.icon(index < 2 ? "check" : "circle-help") +
          "</span>" +
          "<span>" +
          esc(t("uc.scene." + key)) +
          "</span>" +
          "</li>"
        );
      })
      .join("");

    return (
      '<div class="uc-scene-wrap">' +
      '<div class="uc-scene" aria-hidden="true">' +
      '<span class="uc-scene-glow uc-scene-glow-a"></span>' +
      '<span class="uc-scene-glow uc-scene-glow-b"></span>' +
      '<div class="uc-scene-laptop">' +
      '<div class="uc-scene-screen">' +
      '<div class="uc-scene-bar">' +
      '<span class="uc-scene-dots"><i></i><i></i><i></i></span>' +
      '<span class="uc-scene-bar-title">' +
      LP.icon("book-open") +
      "<span>" +
      esc(t("uc.scene.barTitle")) +
      "</span>" +
      "</span>" +
      '<span class="uc-scene-bar-meta">' +
      esc(t("uc.scene.barMeta")) +
      "</span>" +
      "</div>" +
      '<div class="uc-scene-screen-body">' +
      '<div class="uc-scene-head">' +
      '<span class="uc-scene-badge">' +
      LP.icon("sparkles") +
      esc(t("uc.scene.status")) +
      "</span>" +
      '<span class="uc-scene-progress"><i></i><i></i><i></i><i></i></span>' +
      "</div>" +
      '<div class="uc-scene-tiles">' +
      tiles +
      "</div>" +
      '<div class="uc-scene-plan">' +
      '<span class="uc-scene-plan-title">' +
      esc(t("uc.scene.planTitle")) +
      "</span>" +
      '<ul class="uc-scene-plan-list">' +
      plan +
      "</ul>" +
      "</div>" +
      "</div>" +
      "</div>" +
      '<span class="uc-scene-laptop-base"></span>' +
      "</div>" +
      '<div class="uc-scene-tablet">' +
      '<div class="uc-scene-tablet-bar"><span></span><span></span><span></span></div>' +
      '<div class="uc-scene-tablet-body">' +
      '<span class="uc-scene-tablet-title">' +
      esc(t("uc.scene.planTitle")) +
      "</span>" +
      '<span class="uc-scene-tablet-line"></span>' +
      '<span class="uc-scene-tablet-line is-short"></span>' +
      '<span class="uc-scene-tablet-line"></span>' +
      '<span class="uc-scene-tablet-check">' +
      LP.icon("check") +
      "</span>" +
      "</div>" +
      "</div>" +
      '<div class="uc-scene-books">' +
      '<span class="uc-scene-book uc-scene-book-a"></span>' +
      '<span class="uc-scene-book uc-scene-book-b"></span>' +
      '<span class="uc-scene-book uc-scene-book-c"></span>' +
      '<span class="uc-scene-bookmark"></span>' +
      "</div>" +
      '<div class="uc-scene-pencil">' +
      '<span class="uc-scene-pencil-tip"></span>' +
      '<span class="uc-scene-pencil-body"></span>' +
      '<span class="uc-scene-pencil-end"></span>' +
      "</div>" +
      '<div class="uc-scene-note">' +
      '<span class="uc-scene-note-pin"></span>' +
      '<span class="uc-scene-note-step">' +
      esc(t("uc.scene.note1")) +
      "</span>" +
      '<span class="uc-scene-note-arrow">' +
      LP.icon("arrow-right") +
      "</span>" +
      '<span class="uc-scene-note-step">' +
      esc(t("uc.scene.note2")) +
      "</span>" +
      '<span class="uc-scene-note-arrow">' +
      LP.icon("arrow-right") +
      "</span>" +
      '<span class="uc-scene-note-step">' +
      esc(t("uc.scene.note3")) +
      "</span>" +
      "</div>" +
      '<span class="uc-scene-pill uc-scene-pill-top">' +
      LP.icon("layers") +
      esc(t("uc.scene.badgeAreas", { n: LP.data.useCases.length })) +
      "</span>" +
      '<span class="uc-scene-pill uc-scene-pill-bottom">' +
      LP.icon("book-open") +
      esc(t("uc.scene.badgeRead")) +
      "</span>" +
      "</div>" +
      "</div>"
    );
  }

  function preflightHtml() {
    var items = [
      {
        key: "why",
        icon: "sparkles",
        tone: "teal",
        href: route("why")
      },
      {
        key: "distros",
        icon: "layers",
        tone: "amber",
        href: route("distros")
      },
      {
        key: "chooser",
        icon: "sparkles",
        tone: "ink",
        href: route("chooser")
      },
      {
        key: "articles",
        icon: "book-open",
        tone: "teal",
        href: route("articles")
      }
    ];
    return items
      .map(function (item, index) {
        return (
          '<a class="uc-preflight-card uc-tone-' +
          item.tone +
          '" href="' +
          item.href +
          '">' +
          '<span class="uc-preflight-num">' +
          esc("0" + (index + 1)) +
          "</span>" +
          '<span class="uc-preflight-icon">' +
          LP.icon(item.icon) +
          "</span>" +
          '<h3 class="uc-preflight-title">' +
          esc(t("uc.preflight." + item.key + "Title")) +
          "</h3>" +
          '<p class="uc-preflight-text">' +
          esc(t("uc.preflight." + item.key + "Text")) +
          "</p>" +
          '<span class="uc-preflight-cta">' +
          esc(t("uc.preflight." + item.key + "Cta")) +
          LP.icon("arrow-right") +
          "</span>" +
          "</a>"
        );
      })
      .join("");
  }

  function howHtml() {
    var steps = [1, 2, 3]
      .map(function (n) {
        return (
          '<article class="uc-how-step">' +
          '<span class="uc-how-num">' +
          esc("0" + n) +
          "</span>" +
          "<div>" +
          '<h3 class="uc-how-title">' +
          esc(t("uc.how.step" + n + "Title")) +
          "</h3>" +
          '<p class="uc-how-text">' +
          esc(t("uc.how.step" + n + "Text")) +
          "</p>" +
          "</div>" +
          "</article>"
        );
      })
      .join("");
    return (
      '<div class="uc-how-head">' +
      '<h2 class="section-title">' +
      esc(t("uc.how.title")) +
      "</h2>" +
      "</div>" +
      '<div class="uc-how-grid">' +
      steps +
      "</div>" +
      '<p class="uc-how-note">' +
      LP.icon("info") +
      "<span>" +
      esc(t("uc.how.note")) +
      "</span></p>"
    );
  }

  function searchTextFor(item) {
    var parts = [
      item.title && item.title.tr,
      item.title && item.title.en,
      item.subtitle && item.subtitle.tr,
      item.subtitle && item.subtitle.en,
      item.summary && item.summary.tr,
      item.summary && item.summary.en,
      t("uc.groups." + item.group)
    ];
    (item.apps || []).forEach(function (entry) {
      var app = LP.data.app(entry.id);
      if (app) parts.push(app.name);
    });
    (item.extras || []).forEach(function (entry) {
      var app = LP.data.app(entry.id);
      if (app) parts.push(app.name);
    });
    (item.distros || []).forEach(function (entry) {
      var distro = LP.data.distro(entry.id);
      if (distro) parts.push(distro.name);
    });
    return normalize(parts.join(" "));
  }

  function caseCard(item, index) {
    var distroCount = (item.distros || []).length;
    var appCount = (item.apps || []).length;
    return (
      '<a class="uc-card uc-tone-' +
      esc(item.tone || "teal") +
      '" href="' +
      route("usecase", item.id) +
      '" data-uc-card data-uc-id="' +
      esc(item.id) +
      '" data-group="' +
      esc(item.group) +
      '" data-search="' +
      esc(searchTextFor(item)) +
      '">' +
      '<span class="uc-card-top">' +
      '<span class="uc-card-icon">' +
      LP.icon(extraIconsForCase(item)) +
      "</span>" +
      '<span class="uc-card-index">' +
      esc(String(index + 1).padStart(2, "0")) +
      "</span>" +
      "</span>" +
      '<span class="uc-card-group">' +
      esc(t("uc.groups." + item.group)) +
      "</span>" +
      '<h3 class="uc-card-title">' +
      esc(pick(item.title)) +
      "</h3>" +
      '<span class="uc-card-subtitle">' +
      esc(pick(item.subtitle)) +
      "</span>" +
      '<span class="uc-card-summary">' +
      esc(pick(item.summary)) +
      "</span>" +
      '<span class="uc-card-meta">' +
      '<span class="badge">' +
      LP.icon("book-open") +
      esc(t("uc.explorer.readTime", { n: item.readMinutes || 50 })) +
      "</span>" +
      '<span class="badge badge-muted">' +
      esc(t("uc.explorer.distrosN", { n: distroCount })) +
      "</span>" +
      '<span class="badge badge-muted">' +
      esc(t("uc.explorer.appsN", { n: appCount })) +
      "</span>" +
      "</span>" +
      '<span class="uc-card-cta">' +
      esc(t("uc.explorer.openCase")) +
      LP.icon("arrow-right") +
      "</span>" +
      "</a>"
    );
  }

  function libraryHtml() {
    var topics = [
      { key: 1, icon: "download", href: route("articles") },
      { key: 2, icon: "shield-check", href: route("articles") },
      { key: 3, icon: "server", href: route("articles") },
      { key: 4, icon: "briefcase", href: route("articles") },
      { key: 5, icon: "clapperboard", href: route("articles") },
      { key: 6, icon: "code-xml", href: route("articles") }
    ]
      .map(function (topic) {
        return (
          '<a class="uc-topic-card" href="' +
          topic.href +
          '">' +
          '<span class="uc-topic-icon">' +
          LP.icon(topic.icon) +
          "</span>" +
          '<span class="uc-topic-copy">' +
          "<strong>" +
          esc(t("uc.library.topic" + topic.key)) +
          "</strong>" +
          "<span>" +
          esc(t("uc.library.topic" + topic.key + "Text")) +
          "</span>" +
          "</span>" +
          LP.icon("arrow-right") +
          "</a>"
        );
      })
      .join("");
    var featured = LP.ui && LP.data.pinnedArticles
      ? LP.data.pinnedArticles().slice(0, 3)
      : [];
    if (featured.length < 3) {
      featured = LP.data.sortedArticles().slice(0, 4);
    }
    return (
      '<section class="section uc-library" id="rehberler" aria-labelledby="uc-library-title">' +
      '<div class="container">' +
      '<div class="section-head">' +
      "<div>" +
      '<span class="eyebrow">' +
      LP.icon("book-open") +
      esc(t("uc.library.eyebrow")) +
      "</span>" +
      '<h2 class="section-title" id="uc-library-title">' +
      esc(t("uc.library.title")) +
      "</h2>" +
      '<p class="section-lead">' +
      esc(t("uc.library.lead")) +
      "</p>" +
      "</div>" +
      '<div class="section-links">' +
      '<a class="section-link" href="' +
      route("articles") +
      '">' +
      esc(t("uc.library.allGuides")) +
      LP.icon("arrow-right") +
      "</a>" +
      '<a class="section-link" href="' +
      route("categories") +
      '">' +
      esc(t("uc.library.allCategories")) +
      LP.icon("arrow-right") +
      "</a>" +
      "</div>" +
      "</div>" +
      '<div class="uc-topic-grid">' +
      topics +
      "</div>" +
      '<div class="uc-library-spotlight">' +
      '<h3 class="uc-library-subtitle">' +
      esc(t("uc.library.spotlightTitle")) +
      "</h3>" +
      '<div class="featured-grid">' +
      featured
        .map(function (article) {
          return LP.ui.articleCard(article, { cta: t("uc.case.openGuide") });
        })
        .join("") +
      "</div>" +
      "</div>" +
      "</div>" +
      "</section>"
    );
  }

  function finalHtml() {
    return (
      '<section class="section uc-final-section">' +
      '<div class="container">' +
      '<div class="uc-final">' +
      '<div class="uc-final-copy">' +
      '<span class="eyebrow">' +
      LP.icon("sparkles") +
      esc(t("uc.final.eyebrow")) +
      "</span>" +
      '<h2 class="uc-final-title">' +
      esc(t("uc.final.title")) +
      "</h2>" +
      '<p class="uc-final-text">' +
      esc(t("uc.final.text")) +
      "</p>" +
      "</div>" +
      '<div class="uc-final-actions">' +
      '<a class="btn btn-primary" href="' +
      route("chooser") +
      '">' +
      esc(t("uc.final.ctaChooser")) +
      LP.icon("arrow-right") +
      "</a>" +
      '<a class="btn btn-secondary" href="' +
      route("distros") +
      '">' +
      esc(t("uc.final.ctaDistros")) +
      "</a>" +
      '<a class="btn btn-secondary" href="' +
      route("articles") +
      '">' +
      esc(t("uc.final.ctaArticles")) +
      "</a>" +
      '<a class="btn btn-secondary" href="' +
      route("why") +
      '">' +
      esc(t("uc.final.ctaWhy")) +
      "</a>" +
      "</div>" +
      "</div>" +
      "</div>" +
      "</section>"
    );
  }

  function render() {
    var cases = LP.data.useCases || [];
    var groups = ["public", "society", "tech", "creative"];
    var stats = [
      { value: String(cases.length), label: t("uc.statAreas") },
      { value: String((LP.data.distros || []).length), label: t("uc.statDistros") },
      { value: String(LP.data.totalApps ? LP.data.totalApps() : 0), label: t("uc.statApps") },
      { value: String((LP.data.articles || []).length), label: t("uc.statGuides") }
    ]
      .map(function (stat) {
        return (
          '<div class="hero-stat">' +
          '<div class="stat-value">' +
          esc(stat.value) +
          "</div>" +
          '<div class="stat-label">' +
          esc(stat.label) +
          "</div>" +
          "</div>"
        );
      })
      .join("");

    var groupButtons = ['<button type="button" class="uc-chip is-active" data-uc-group="all" aria-pressed="true">' +
      esc(t("uc.explorer.groupAll")) +
      "</button>"]
      .concat(
        groups.map(function (group) {
          return (
            '<button type="button" class="uc-chip" data-uc-group="' +
            group +
            '" aria-pressed="false">' +
            esc(t("uc.groups." + group)) +
            "</button>"
          );
        })
      )
      .join("");

    var hero =
      '<section class="uc-hero">' +
      '<div class="container">' +
      LP.ui.breadcrumb([
        { label: t("common.homeLabel"), href: route("home") },
        { label: t("nav.usecases") }
      ]) +
      '<div class="uc-hero-grid">' +
      '<div class="uc-hero-copy">' +
      '<span class="eyebrow">' +
      LP.icon("book-open") +
      esc(t("uc.eyebrow")) +
      "</span>" +
      '<h1 class="uc-hero-title">' +
      esc(t("uc.title")) +
      "</h1>" +
      '<p class="uc-hero-lead">' +
      esc(t("uc.lead")) +
      "</p>" +
      '<div class="hero-actions">' +
      '<a class="btn btn-primary" href="#paketler">' +
      LP.icon("book-open") +
      esc(t("uc.ctaExplore")) +
      "</a>" +
      '<a class="btn btn-secondary" href="' +
      route("chooser") +
      '">' +
      LP.icon("sparkles") +
      esc(t("uc.ctaChooser")) +
      "</a>" +
      '<a class="btn btn-secondary" href="' +
      route("why") +
      '">' +
      esc(t("uc.ctaWhy")) +
      "</a>" +
      "</div>" +
      '<div class="hero-stats uc-hero-stats">' +
      stats +
      "</div>" +
      "</div>" +
      sceneHtml(cases) +
      "</div>" +
      "</div>" +
      "</section>";

    var preflight =
      '<section class="section uc-preflight" aria-labelledby="uc-preflight-title">' +
      '<div class="container">' +
      '<div class="section-head">' +
      "<div>" +
      '<span class="eyebrow">' +
      LP.icon("info") +
      esc(t("uc.preflight.eyebrow")) +
      "</span>" +
      '<h2 class="section-title" id="uc-preflight-title">' +
      esc(t("uc.preflight.title")) +
      "</h2>" +
      '<p class="section-lead">' +
      esc(t("uc.preflight.lead")) +
      "</p>" +
      "</div>" +
      "</div>" +
      '<div class="uc-preflight-grid">' +
      preflightHtml() +
      "</div>" +
      "</div>" +
      "</section>";

    var how =
      '<section class="section uc-how" aria-label="' +
      esc(t("uc.how.title")) +
      '">' +
      '<div class="container">' +
      howHtml() +
      "</div>" +
      "</section>";

    var explorer =
      '<section class="section uc-explorer" id="paketler" aria-labelledby="uc-explorer-title">' +
      '<div class="container">' +
      '<div class="section-head">' +
      "<div>" +
      '<span class="eyebrow">' +
      LP.icon("grid-2x2") +
      esc(t("uc.explorer.eyebrow")) +
      "</span>" +
      '<h2 class="section-title" id="uc-explorer-title">' +
      esc(t("uc.explorer.title")) +
      "</h2>" +
      '<p class="section-lead">' +
      esc(t("uc.explorer.lead")) +
      "</p>" +
      "</div>" +
      "</div>" +
      '<div class="uc-controls">' +
      '<div class="uc-search">' +
      '<label class="visually-hidden" for="uc-search-input">' +
      esc(t("uc.explorer.searchLabel")) +
      "</label>" +
      '<span class="uc-search-icon">' +
      LP.icon("search") +
      "</span>" +
      '<input id="uc-search-input" class="uc-search-input" type="search" placeholder="' +
      esc(t("uc.explorer.searchPlaceholder")) +
      '" autocomplete="off" spellcheck="false">' +
      '<button type="button" class="uc-clear-btn" id="uc-clear-btn" hidden>' +
      esc(t("uc.explorer.clear")) +
      "</button>" +
      "</div>" +
      '<div class="uc-group-chips" role="group" aria-label="' +
      esc(t("uc.explorer.groupLabel")) +
      '">' +
      groupButtons +
      "</div>" +
      "</div>" +
      '<p class="uc-count" id="uc-count" aria-live="polite">' +
      esc(t("uc.explorer.count", { shown: cases.length, total: cases.length })) +
      "</p>" +
      '<div class="uc-card-grid" id="uc-card-grid">' +
      cases
        .map(function (item, index) {
          return caseCard(item, index);
        })
        .join("") +
      "</div>" +
      '<div class="empty uc-empty" id="uc-empty" hidden>' +
      '<span class="empty-icon">' +
      LP.icon("search") +
      "</span>" +
      '<h2 class="empty-title">' +
      esc(t("uc.explorer.emptyTitle")) +
      "</h2>" +
      '<p class="empty-text">' +
      esc(t("uc.explorer.emptyText")) +
      "</p>" +
      '<button type="button" class="btn btn-primary" id="uc-empty-clear">' +
      esc(t("uc.explorer.clear")) +
      "</button>" +
      "</div>" +
      "</div>" +
      "</section>";

    return (
      hero +
      preflight +
      how +
      explorer +
      libraryHtml() +
      finalHtml()
    );
  }

  function filterState() {
    var input = document.getElementById("uc-search-input");
    var query = normalize(input ? input.value : "");
    var activeChip = document.querySelector(".uc-chip.is-active");
    var group = activeChip ? activeChip.getAttribute("data-uc-group") : "all";
    var cards = Array.prototype.slice.call(document.querySelectorAll("[data-uc-card]"));
    var shown = 0;
    cards.forEach(function (card) {
      var haystack = card.getAttribute("data-search") || normalize(card.textContent);
      var okGroup = group === "all" || card.getAttribute("data-group") === group;
      var okQuery = !query || haystack.indexOf(query) !== -1;
      var visible = okGroup && okQuery;
      card.hidden = !visible;
      if (visible) shown++;
    });
    var total = cards.length;
    var count = document.getElementById("uc-count");
    if (count) count.textContent = t("uc.explorer.count", { shown: shown, total: total });
    var empty = document.getElementById("uc-empty");
    if (empty) empty.hidden = shown !== 0;
    var clear = document.getElementById("uc-clear-btn");
    if (clear) clear.hidden = !(query || group !== "all");
  }

  function clearFilters(shouldFocus) {
    var input = document.getElementById("uc-search-input");
    if (input) input.value = "";
    document.querySelectorAll(".uc-chip").forEach(function (chip) {
      var active = chip.getAttribute("data-uc-group") === "all";
      chip.classList.toggle("is-active", active);
      chip.setAttribute("aria-pressed", String(active));
    });
    filterState();
    if (input && shouldFocus !== false) input.focus();
  }

  function openLegacyHash() {
    var match = /^#usecase-(.+)$/.exec(window.location.hash || "");
    if (!match) return;
    var id = "";
    try {
      id = decodeURIComponent(match[1]);
    } catch (_) {
      id = match[1];
    }
    if (LP.data.useCase(id)) {
      window.location.replace(route("usecase", id));
    }
  }

  function wire() {
    var input = document.getElementById("uc-search-input");
    if (input) {
      input.addEventListener("input", filterState);
    }
    document.querySelectorAll(".uc-chip").forEach(function (chip) {
      chip.addEventListener("click", function () {
        document.querySelectorAll(".uc-chip").forEach(function (other) {
          var active = other === chip;
          other.classList.toggle("is-active", active);
          other.setAttribute("aria-pressed", String(active));
        });
        filterState();
      });
    });
    var clearBtn = document.getElementById("uc-clear-btn");
    if (clearBtn) clearBtn.addEventListener("click", clearFilters);
    var emptyClear = document.getElementById("uc-empty-clear");
    if (emptyClear) emptyClear.addEventListener("click", clearFilters);
    filterState();
    openLegacyHash();
  }

  function meta() {
    return {
      title: t("meta.usecases.title"),
      description: t("meta.usecases.description")
    };
  }

  return {
    render: render,
    wire: wire,
    meta: meta
  };
})();
