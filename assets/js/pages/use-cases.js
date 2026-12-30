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

  var bound = false;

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
      '" href="#usecase-' +
      esc(item.id) +
      '" data-uc-open="' +
      esc(item.id) +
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

  function distroCard(entry) {
    var distro = LP.data.distro(entry.id);
    if (!distro) return "";
    return (
      '<div class="uc-distro-card">' +
      '<div class="uc-distro-head">' +
      LP.ui.distroMark(distro, "uc-distro-mark") +
      "<div>" +
      '<h4 class="uc-distro-name">' +
      esc(distro.name) +
      "</h4>" +
      '<span class="uc-distro-meta">' +
      esc(distro.packageManager || "") +
      "</span>" +
      "</div>" +
      "</div>" +
      '<p class="uc-distro-reason">' +
      esc(pick(entry.reason)) +
      "</p>" +
      '<div class="uc-distro-actions">' +
      '<a class="uc-inline-link" href="' +
      route("distro", distro.id) +
      '">' +
      esc(t("uc.case.distroPage")) +
      LP.icon("arrow-right") +
      "</a>" +
      '<a class="uc-inline-link" href="' +
      route("distroinstall", distro.id) +
      '">' +
      esc(t("uc.case.installGuide")) +
      LP.icon("arrow-right") +
      "</a>" +
      "</div>" +
      "</div>"
    );
  }

  function appMethodsHtml(app) {
    var methods = app.install || [];
    if (!methods.length) return "";
    return (
      '<div class="uc-app-install">' +
      '<span class="uc-app-install-label">' +
      LP.icon("download") +
      esc(t("uc.case.installTitle")) +
      "</span>" +
      '<ul class="uc-app-methods">' +
      methods
        .map(function (method) {
          return (
            '<li class="uc-app-method">' +
            '<span class="uc-app-method-label">' +
            esc(method.label) +
            "</span>" +
            '<code class="uc-app-cmd">' +
            esc(method.cmd) +
            "</code>" +
            '<button type="button" class="uc-copy copy-btn" data-copy="' +
            esc(method.cmd) +
            '" aria-label="' +
            esc(t("common.copy") + ": " + method.cmd) +
            '">' +
            LP.icon("copy") +
            "<span>" +
            esc(t("common.copy")) +
            "</span>" +
            "</button>" +
            "</li>"
          );
        })
        .join("") +
      "</ul>" +
      "</div>"
    );
  }

  function appCard(entry) {
    var app = LP.data.app(entry.id);
    if (!app) return "";
    var tags = Array.isArray(app.tags) ? app.tags.slice(0, 3) : [];
    return (
      '<article class="uc-app-card">' +
      '<div class="uc-app-head">' +
      LP.ui.appMark(app, "uc-app-mark") +
      '<div class="uc-app-title-wrap">' +
      "<h4 class=\"uc-app-name\"><a href=\"" +
      route("app", app.id) +
      '">' +
      esc(app.name) +
      "</a></h4>" +
      '<div class="uc-app-badges">' +
      (app.license ? '<span class="badge">' + esc(app.license) + "</span>" : "") +
      (app.type ? '<span class="badge badge-muted">' + esc(app.type) + "</span>" : "") +
      "</div>" +
      "</div>" +
      "</div>" +
      '<p class="uc-app-summary">' +
      esc(pick(app.summary)) +
      "</p>" +
      '<p class="uc-app-role">' +
      esc(pick(entry.role)) +
      "</p>" +
      (tags.length
        ? '<div class="uc-app-tags">' +
          tags
            .map(function (tag) {
              return '<span class="tag">' + esc(tag) + "</span>";
            })
            .join("") +
          "</div>"
        : "") +
      appMethodsHtml(app) +
      '<a class="uc-inline-link uc-app-link" href="' +
      route("app", app.id) +
      '">' +
      esc(t("uc.case.viewApp")) +
      LP.icon("arrow-right") +
      "</a>" +
      "</article>"
    );
  }

  function extrasHtml(item) {
    var list = item.extras || [];
    if (!list.length) return "";
    var rows = list
      .map(function (entry) {
        var app = LP.data.app(entry.id);
        if (!app) return "";
        return (
          '<li class="uc-extra-row">' +
          LP.ui.appMark(app, "uc-extra-mark") +
          '<div class="uc-extra-body">' +
          '<a class="uc-extra-name" href="' +
          route("app", app.id) +
          '">' +
          esc(app.name) +
          "</a>" +
          '<p class="uc-extra-role">' +
          esc(pick(entry.role)) +
          "</p>" +
          "</div>" +
          LP.icon("arrow-right") +
          "</li>"
        );
      })
      .join("");
    return (
      '<section class="uc-case-block">' +
      '<h4 class="uc-case-block-title">' +
      LP.icon("plus") +
      esc(t("uc.case.extrasTitle")) +
      "</h4>" +
      '<p class="uc-case-block-lead">' +
      esc(t("uc.case.extrasLead")) +
      "</p>" +
      '<ul class="uc-extras-list">' +
      rows +
      "</ul>" +
      "</section>"
    );
  }

  function stepsHtml(item) {
    var steps = item.steps || [];
    return (
      '<section class="uc-case-block uc-steps-block">' +
      '<h4 class="uc-case-block-title">' +
      LP.icon("list") +
      esc(t("uc.case.stepsTitle")) +
      "</h4>" +
      '<p class="uc-case-block-lead">' +
      esc(t("uc.case.stepsLead")) +
      "</p>" +
      '<ol class="uc-steps">' +
      steps
        .map(function (step, index) {
          var title = typeof step.title === "string" ? step.title : pick(step.title);
          var text = typeof step.text === "string" ? step.text : pick(step.text);
          return (
            '<li class="uc-step">' +
            '<span class="uc-step-num">' +
            esc(String(index + 1).padStart(2, "0")) +
            "</span>" +
            '<div class="uc-step-body">' +
            '<h5 class="uc-step-title">' +
            esc(title) +
            "</h5>" +
            "<p>" +
            esc(text) +
            "</p>" +
            "</div>" +
            "</li>"
          );
        })
        .join("") +
      "</ol>" +
      "</section>"
    );
  }

  function commandsHtml(item) {
    var list = item.commands || [];
    if (!list.length) return "";
    return (
      '<section class="uc-case-block uc-commands-block">' +
      '<h4 class="uc-case-block-title">' +
      LP.icon("terminal") +
      esc(t("uc.case.commandsTitle")) +
      "</h4>" +
      '<p class="uc-case-block-lead">' +
      esc(t("uc.case.commandsLead")) +
      "</p>" +
      '<div class="uc-command-list">' +
      list
        .map(function (entry) {
          var label = typeof entry.label === "string" ? entry.label : pick(entry.label);
          var note = entry.note ? pick(entry.note) : "";
          return (
            '<div class="uc-command">' +
            '<div class="uc-command-head">' +
            '<span class="uc-command-label">' +
            esc(label) +
            "</span>" +
            '<button type="button" class="uc-copy copy-btn" data-copy="' +
            esc(entry.cmd) +
            '" aria-label="' +
            esc(t("common.copy") + ": " + entry.cmd) +
            '">' +
            LP.icon("copy") +
            "<span>" +
            esc(t("common.copy")) +
            "</span>" +
            "</button>" +
            "</div>" +
            '<pre class="uc-command-code"><span class="prompt" aria-hidden="true">$</span><code>' +
            esc(entry.cmd) +
            "</code></pre>" +
            (note
              ? '<p class="uc-command-note">' +
                LP.icon("info") +
                "<span>" +
                esc(note) +
                "</span></p>"
              : "") +
            "</div>"
          );
        })
        .join("") +
      "</div>" +
      "</section>"
    );
  }

  function listHtml(items, icon, className) {
    if (!items || !items.length) return "";
    return (
      '<ul class="' +
      className +
      '">' +
      items
        .map(function (item) {
          return (
            "<li>" +
            LP.icon(icon) +
            "<span>" +
            esc(item) +
            "</span></li>"
          );
        })
        .join("") +
      "</ul>"
    );
  }

  function articleRefsHtml(ids) {
    var list = (ids || [])
      .map(function (id) {
        return LP.data.article(id);
      })
      .filter(Boolean);
    if (!list.length) return "";
    return (
      '<section class="uc-case-block uc-refs-block">' +
      '<h4 class="uc-case-block-title">' +
      LP.icon("book-open") +
      esc(t("uc.case.articlesTitle")) +
      "</h4>" +
      '<p class="uc-case-block-lead">' +
      esc(t("uc.case.articlesLead")) +
      "</p>" +
      '<div class="uc-ref-list">' +
      list
        .map(function (article) {
          return (
            '<a class="uc-ref-card" href="' +
            route("article", article.id) +
            '">' +
            '<span class="uc-ref-icon">' +
            LP.icon("book-open") +
            "</span>" +
            '<span class="uc-ref-body">' +
            '<span class="uc-ref-title">' +
            esc(pick(article.title)) +
            "</span>" +
            '<span class="uc-ref-summary">' +
            esc(pick(article.summary)) +
            "</span>" +
            '<span class="uc-ref-meta">' +
            (article.level
              ? '<span class="badge badge-muted">' + esc(pick(article.level)) + "</span>"
              : "") +
            (article.readingTime
              ? '<span class="badge">' +
                esc(t("articles.readingTime", { n: article.readingTime })) +
                "</span>"
              : "") +
            "</span>" +
            "</span>" +
            '<span class="uc-ref-cta">' +
            esc(t("uc.case.openGuide")) +
            LP.icon("arrow-right") +
            "</span>" +
            "</a>"
          );
        })
        .join("") +
      "</div>" +
      "</section>"
    );
  }

  function categoriesHtml(ids) {
    var list = (ids || [])
      .map(function (id) {
        return LP.data.category(id);
      })
      .filter(Boolean);
    if (!list.length) return "";
    return (
      '<section class="uc-case-block">' +
      '<h4 class="uc-case-block-title">' +
      LP.icon("grid-2x2") +
      esc(t("uc.case.categoriesTitle")) +
      "</h4>" +
      '<p class="uc-case-block-lead">' +
      esc(t("uc.case.categoriesLead")) +
      "</p>" +
      '<div class="uc-cat-links">' +
      list
        .map(function (category) {
          return (
            '<a class="uc-cat-link" href="' +
            route("category", category.id) +
            '">' +
            '<span class="uc-cat-icon">' +
            LP.icon(category.icon || "grid-2x2") +
            "</span>" +
            "<span>" +
            esc(pick(category.title)) +
            "</span>" +
            '<span class="badge badge-muted">' +
            esc(category.appCount || "") +
            "</span>" +
            "</a>"
          );
        })
        .join("") +
      "</div>" +
      "</section>"
    );
  }

  function relatedHtml(ids) {
    var list = (ids || [])
      .map(function (id) {
        return LP.data.useCase(id);
      })
      .filter(Boolean);
    if (!list.length) return "";
    return (
      '<section class="uc-case-block">' +
      '<h4 class="uc-case-block-title">' +
      LP.icon("layers") +
      esc(t("uc.case.relatedTitle")) +
      "</h4>" +
      '<div class="uc-related-list">' +
      list
        .map(function (item) {
          return (
            '<a class="uc-related-link uc-tone-' +
            esc(item.tone || "teal") +
            '" href="#usecase-' +
            esc(item.id) +
            '" data-uc-open="' +
            esc(item.id) +
            '">' +
            '<span class="uc-related-icon">' +
            LP.icon(extraIconsForCase(item)) +
            "</span>" +
            '<span class="uc-related-title">' +
            esc(pick(item.title)) +
            "</span>" +
            LP.icon("arrow-right") +
            "</a>"
          );
        })
        .join("") +
      "</div>" +
      "</section>"
    );
  }

  function caseHtml(item, index) {
    var distros = (item.distros || []).map(distroCard).join("");
    var apps = (item.apps || []).map(appCard).join("");
    var overview = (item.overview && item.overview[LP.i18n.lang]) || [];
    var outcomes = (item.outcomes && item.outcomes[LP.i18n.lang]) || [];
    var checklist = (item.checklist && item.checklist[LP.i18n.lang]) || [];
    var pitfalls = (item.pitfalls && item.pitfalls[LP.i18n.lang]) || [];
    return (
      '<details class="uc-case uc-tone-' +
      esc(item.tone || "teal") +
      '" id="usecase-' +
      esc(item.id) +
      '" data-uc-case data-uc-id="' +
      esc(item.id) +
      '" data-group="' +
      esc(item.group) +
      '" data-search="' +
      esc(searchTextFor(item)) +
      '"' +
      (index === 0 ? " open" : "") +
      ">" +
      '<summary class="uc-case-summary">' +
      '<span class="uc-case-summary-icon">' +
      LP.icon(extraIconsForCase(item)) +
      "</span>" +
      '<span class="uc-case-summary-copy">' +
      '<span class="uc-case-summary-group">' +
      esc(t("uc.groups." + item.group)) +
      "</span>" +
      '<span class="uc-case-summary-title">' +
      esc(pick(item.title)) +
      "</span>" +
      '<span class="uc-case-summary-sub">' +
      esc(pick(item.subtitle)) +
      "</span>" +
      "</span>" +
      '<span class="uc-case-summary-meta">' +
      '<span class="badge">' +
      LP.icon("book-open") +
      esc(t("uc.explorer.readTime", { n: item.readMinutes || 50 })) +
      "</span>" +
      '<span class="badge badge-muted">' +
      esc(t("uc.explorer.distrosN", { n: (item.distros || []).length })) +
      "</span>" +
      '<span class="badge badge-muted">' +
      esc(t("uc.explorer.appsN", { n: (item.apps || []).length })) +
      "</span>" +
      '<span class="uc-case-chevron">' +
      LP.icon("chevron-down") +
      "</span>" +
      "</span>" +
      "</summary>" +
      '<div class="uc-case-body">' +
      '<section class="uc-case-block">' +
      '<h4 class="uc-case-block-title">' +
      LP.icon("info") +
      esc(t("uc.case.overviewTitle")) +
      "</h4>" +
      '<div class="uc-overview">' +
      overview
        .map(function (paragraph) {
          return "<p>" + esc(paragraph) + "</p>";
        })
        .join("") +
      "</div>" +
      (outcomes.length
        ? '<div class="uc-outcomes"><span class="uc-subhead">' +
          esc(t("uc.case.outcomesTitle")) +
          "</span>" +
          listHtml(outcomes, "check", "uc-outcomes-list") +
          "</div>"
        : "") +
      "</section>" +
      '<section class="uc-case-block">' +
      '<h4 class="uc-case-block-title">' +
      LP.icon("layers") +
      esc(t("uc.case.distrosTitle")) +
      "</h4>" +
      '<p class="uc-case-block-lead">' +
      esc(t("uc.case.distrosLead")) +
      "</p>" +
      '<div class="uc-distro-grid">' +
      distros +
      "</div>" +
      "</section>" +
      '<section class="uc-case-block">' +
      '<h4 class="uc-case-block-title">' +
      LP.icon("package") +
      esc(t("uc.case.appsTitle")) +
      "</h4>" +
      '<p class="uc-case-block-lead">' +
      esc(t("uc.case.appsLead")) +
      "</p>" +
      '<div class="uc-app-grid">' +
      apps +
      "</div>" +
      "</section>" +
      extrasHtml(item) +
      stepsHtml(item) +
      commandsHtml(item) +
      '<section class="uc-case-block uc-two-col">' +
      '<div class="uc-list-card uc-list-check">' +
      '<h4 class="uc-case-block-title">' +
      LP.icon("check") +
      esc(t("uc.case.checklistTitle")) +
      "</h4>" +
      listHtml(checklist, "check", "uc-check-list") +
      "</div>" +
      '<div class="uc-list-card uc-list-warn">' +
      '<h4 class="uc-case-block-title">' +
      LP.icon("alert-circle") +
      esc(t("uc.case.pitfallsTitle")) +
      "</h4>" +
      listHtml(pitfalls, "alert-circle", "uc-warn-list") +
      "</div>" +
      "</section>" +
      articleRefsHtml(item.articles) +
      categoriesHtml(item.categories) +
      relatedHtml(item.related) +
      '<div class="uc-case-foot">' +
      '<a class="btn btn-secondary btn-sm" href="' +
      route("chooser") +
      '">' +
      LP.icon("sparkles") +
      esc(t("uc.final.ctaChooser")) +
      "</a>" +
      '<a class="btn btn-secondary btn-sm" href="' +
      route("articles") +
      '">' +
      LP.icon("book-open") +
      esc(t("uc.case.articlesTitle")) +
      "</a>" +
      '<a class="btn btn-secondary btn-sm" href="' +
      route("distros") +
      '">' +
      LP.icon("layers") +
      esc(t("uc.final.ctaDistros")) +
      "</a>" +
      "</div>" +
      "</div>" +
      "</details>"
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
      featured.map(function (article) {
        return LP.ui.articleCard(article, { cta: t("uc.case.openGuide") });
      }).join("") +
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

    var casesSection =
      '<section class="section uc-cases-section" id="baslangic-paketleri" aria-labelledby="uc-cases-title">' +
      '<div class="container">' +
      '<div class="section-head uc-cases-head">' +
      "<div>" +
      '<span class="eyebrow">' +
      LP.icon("layers") +
      esc(t("uc.explorer.eyebrow")) +
      "</span>" +
      '<h2 class="section-title" id="uc-cases-title">' +
      esc(t("uc.explorer.title")) +
      "</h2>" +
      "</div>" +
      '<div class="uc-cases-tools">' +
      '<button type="button" class="uc-tool-btn" data-uc-expand-all>' +
      LP.icon("plus") +
      esc(t("uc.case.expandAll")) +
      "</button>" +
      '<button type="button" class="uc-tool-btn" data-uc-collapse-all>' +
      LP.icon("minus") +
      esc(t("uc.case.collapseAll")) +
      "</button>" +
      "</div>" +
      "</div>" +
      '<div class="uc-cases-list" id="uc-cases-list">' +
      cases
        .map(function (item, index) {
          return caseHtml(item, index);
        })
        .join("") +
      "</div>" +
      "</div>" +
      "</section>";

    return (
      hero +
      preflight +
      how +
      explorer +
      casesSection +
      libraryHtml() +
      finalHtml()
    );
  }

  function openCase(id, updateHash) {
    var detail = document.getElementById("usecase-" + id);
    if (!detail) return;
    detail.open = true;
    var card = document.querySelector('[data-uc-card][data-uc-id="' + id + '"]');
    if (card && card.hidden) {
      clearFilters(false);
    }
    if (updateHash) {
      try {
        history.replaceState(null, "", "#usecase-" + id);
      } catch (_) {}
    }
    var reduce = false;
    try {
      reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    } catch (_) {}
    try {
      detail.scrollIntoView({
        behavior: reduce ? "auto" : "smooth",
        block: "start"
      });
    } catch (_) {
      detail.scrollIntoView();
    }
  }

  function filterState() {
    var input = document.getElementById("uc-search-input");
    var query = normalize(input ? input.value : "");
    var activeChip = document.querySelector(".uc-chip.is-active");
    var group = activeChip ? activeChip.getAttribute("data-uc-group") : "all";
    var cards = Array.prototype.slice.call(document.querySelectorAll("[data-uc-card]"));
    var cases = Array.prototype.slice.call(document.querySelectorAll("[data-uc-case]"));
    var shown = 0;
    cards.forEach(function (card) {
      var haystack = card.getAttribute("data-search") || normalize(card.textContent);
      var okGroup = group === "all" || card.getAttribute("data-group") === group;
      var okQuery = !query || haystack.indexOf(query) !== -1;
      var visible = okGroup && okQuery;
      card.hidden = !visible;
      if (visible) shown++;
    });
    cases.forEach(function (detail) {
      var post = detail.getAttribute("data-search") || "";
      var title = detail.querySelector(".uc-case-summary-title");
      var haystack = post || (title ? normalize(title.textContent) : "");
      var okGroup = group === "all" || detail.getAttribute("data-group") === group;
      var okQuery = !query || haystack.indexOf(query) !== -1;
      detail.hidden = !(okGroup && okQuery);
      if (!okGroup || !okQuery) detail.open = false;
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

  function bind() {
    if (bound) return;
    bound = true;
    document.addEventListener("click", function (event) {
      var copyBtn = event.target.closest ? event.target.closest(".uc-copy[data-copy]") : null;
      if (copyBtn) {
        var text = copyBtn.getAttribute("data-copy") || "";
        LP.ui.copyText(text, function (ok) {
          LP.ui.copyFeedback(copyBtn, ok);
        });
        return;
      }
      var openLink = event.target.closest ? event.target.closest("[data-uc-open]") : null;
      if (openLink) {
        var id = openLink.getAttribute("data-uc-open");
        if (id) {
          event.preventDefault();
          openCase(id, true);
        }
      }
    });
    window.addEventListener("hashchange", function () {
      var match = /^#usecase-(.+)$/.exec(window.location.hash || "");
      if (match) openCase(decodeURIComponent(match[1]), false);
    });
  }

  function wire() {
    bind();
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
    document.querySelectorAll("[data-uc-expand-all]").forEach(function (button) {
      button.addEventListener("click", function () {
        document.querySelectorAll("[data-uc-case]").forEach(function (detail) {
          if (!detail.hidden) detail.open = true;
        });
      });
    });
    document.querySelectorAll("[data-uc-collapse-all]").forEach(function (button) {
      button.addEventListener("click", function () {
        document.querySelectorAll("[data-uc-case]").forEach(function (detail) {
          detail.open = false;
        });
      });
    });
    filterState();
    var match = /^#usecase-(.+)$/.exec(window.location.hash || "");
    if (match) {
      setTimeout(function () {
        openCase(decodeURIComponent(match[1]), false);
      }, 0);
    }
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
