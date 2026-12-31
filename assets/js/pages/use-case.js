window.LP = window.LP || {};
LP.pages = LP.pages || {};

LP.pages.usecase = (function () {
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

  function route(page, id) {
    return LP.routes.href(page, id || null, LP.i18n.lang);
  }

  function iconFor(item) {
    return item.icon || "book-open";
  }

  function current() {
    return LP.data.useCase(LP.param("id"));
  }

  function localizedList(item, key) {
    if (!item || !item[key]) return [];
    var value = item[key][LP.i18n.lang] || item[key].en || item[key].tr;
    return Array.isArray(value) ? value : [];
  }

  function notFound() {
    return (
      '<div class="container page-body">' +
      LP.ui.emptyState({
        icon: "layers",
        title: t("uc.detail.notFoundTitle"),
        text: t("uc.detail.notFoundText"),
        action:
          '<a class="btn btn-primary" href="' +
          route("usecases") +
          '">' +
          LP.icon("arrow-left") +
          esc(t("uc.detail.backToCases")) +
          "</a>"
      }) +
      "</div>"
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
    var summaryText = pick(app.summary);
    var roleText = pick(entry.role);
    var sameText = summaryText && roleText && summaryText === roleText;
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
      esc(sameText ? roleText : summaryText) +
      "</p>" +
      (sameText || !roleText
        ? ""
        : '<p class="uc-app-role">' + esc(roleText) + "</p>") +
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
      '<section class="uc-detail-panel uc-case-block">' +
      '<h2 class="uc-case-block-title">' +
      LP.icon("plus") +
      esc(t("uc.case.extrasTitle")) +
      "</h2>" +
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
    if (!steps.length) return "";
    return (
      '<section class="uc-detail-panel uc-case-block uc-steps-block">' +
      '<h2 class="uc-case-block-title">' +
      LP.icon("list") +
      esc(t("uc.case.stepsTitle")) +
      "</h2>" +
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
            '<h3 class="uc-step-title">' +
            esc(title) +
            "</h3>" +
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
      '<section class="uc-detail-panel uc-case-block uc-commands-block">' +
      '<h2 class="uc-case-block-title">' +
      LP.icon("terminal") +
      esc(t("uc.case.commandsTitle")) +
      "</h2>" +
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
      '<section class="uc-detail-panel uc-case-block uc-refs-block">' +
      '<h2 class="uc-case-block-title">' +
      LP.icon("book-open") +
      esc(t("uc.case.articlesTitle")) +
      "</h2>" +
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
      '<section class="uc-detail-panel uc-case-block">' +
      '<h2 class="uc-case-block-title">' +
      LP.icon("grid-2x2") +
      esc(t("uc.case.categoriesTitle")) +
      "</h2>" +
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
      '<section class="uc-detail-panel uc-case-block">' +
      '<h2 class="uc-case-block-title">' +
      LP.icon("layers") +
      esc(t("uc.case.relatedTitle")) +
      "</h2>" +
      '<div class="uc-related-list">' +
      list
        .map(function (item) {
          return (
            '<a class="uc-related-link uc-tone-' +
            esc(item.tone || "teal") +
            '" href="' +
            route("usecase", item.id) +
            '">' +
            '<span class="uc-related-icon">' +
            LP.icon(iconFor(item)) +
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

  function heroHtml(item) {
    var distroCount = (item.distros || []).length;
    var appCount = (item.apps || []).length;
    var stepCount = (item.steps || []).length;
    var guideCount = (item.articles || []).length;
    var stats = [
      { value: distroCount, label: t("uc.detail.statDistros") },
      { value: appCount, label: t("uc.detail.statApps") },
      { value: stepCount, label: t("uc.detail.statSteps") },
      { value: guideCount, label: t("uc.detail.statGuides") }
    ]
      .map(function (stat) {
        return (
          '<div class="uc-detail-stat">' +
          '<strong>' +
          esc(String(stat.value)) +
          "</strong>" +
          "<span>" +
          esc(stat.label) +
          "</span>" +
          "</div>"
        );
      })
      .join("");
    return (
      '<section class="uc-detail-hero uc-tone-' +
      esc(item.tone || "teal") +
      '">' +
      '<div class="container">' +
      LP.ui.breadcrumb([
        { label: t("common.homeLabel"), href: route("home") },
        { label: t("nav.usecases"), href: route("usecases") },
        { label: pick(item.title) }
      ]) +
      '<div class="uc-detail-hero-grid">' +
      '<div class="uc-detail-hero-copy">' +
      '<span class="eyebrow">' +
      LP.icon(iconFor(item)) +
      esc(t("uc.groups." + item.group)) +
      "</span>" +
      '<h1 class="uc-detail-title">' +
      esc(pick(item.title)) +
      "</h1>" +
      '<p class="uc-detail-subtitle">' +
      esc(pick(item.subtitle)) +
      "</p>" +
      '<p class="uc-detail-lead">' +
      esc(pick(item.summary)) +
      "</p>" +
      '<div class="uc-detail-badges">' +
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
      "</div>" +
      '<div class="hero-actions">' +
      '<a class="btn btn-secondary" href="' +
      route("usecases") +
      '">' +
      LP.icon("arrow-left") +
      esc(t("uc.detail.backToCases")) +
      "</a>" +
      '<a class="btn btn-primary" href="' +
      route("chooser") +
      '">' +
      LP.icon("sparkles") +
      esc(t("uc.final.ctaChooser")) +
      "</a>" +
      "</div>" +
      "</div>" +
      '<aside class="uc-detail-stats" aria-label="' +
      esc(t("uc.case.overviewTitle")) +
      '">' +
      '<span class="uc-detail-mark">' +
      LP.icon(iconFor(item)) +
      "</span>" +
      '<div class="uc-detail-stat-grid">' +
      stats +
      "</div>" +
      "</aside>" +
      "</div>" +
      "</div>" +
      "</section>"
    );
  }

  function othersHtml(item) {
    var others = (LP.data.useCases || []).filter(function (entry) {
      return entry.id !== item.id;
    });
    if (!others.length) return "";
    var cards = others
      .map(function (entry) {
        return (
          '<a class="uc-other-card uc-tone-' +
          esc(entry.tone || "teal") +
          '" href="' +
          route("usecase", entry.id) +
          '">' +
          '<span class="uc-other-icon">' +
          LP.icon(iconFor(entry)) +
          "</span>" +
          '<span class="uc-other-copy">' +
          '<span class="uc-other-group">' +
          esc(t("uc.groups." + entry.group)) +
          "</span>" +
          '<span class="uc-other-title">' +
          esc(pick(entry.title)) +
          "</span>" +
          '<span class="uc-other-sub">' +
          esc(pick(entry.subtitle)) +
          "</span>" +
          "</span>" +
          '<span class="uc-other-arrow">' +
          LP.icon("arrow-right") +
          "</span>" +
          "</a>"
        );
      })
      .join("");
    return (
      '<section class="section uc-others-section" aria-labelledby="uc-others-title">' +
      '<div class="container">' +
      '<div class="section-head uc-others-head">' +
      "<div>" +
      '<span class="eyebrow">' +
      LP.icon("layers") +
      esc(t("nav.usecases")) +
      "</span>" +
      '<h2 class="section-title" id="uc-others-title">' +
      esc(t("uc.detail.otherTitle")) +
      "</h2>" +
      '<p class="section-lead">' +
      esc(t("uc.detail.otherLead")) +
      "</p>" +
      "</div>" +
      '<div class="section-links">' +
      '<a class="section-link" href="' +
      route("usecases") +
      '">' +
      esc(t("uc.detail.otherAll")) +
      LP.icon("arrow-right") +
      "</a>" +
      "</div>" +
      "</div>" +
      '<div class="uc-others-grid">' +
      cards +
      "</div>" +
      '<div class="uc-detail-foot">' +
      '<a class="btn btn-secondary" href="' +
      route("usecases") +
      '">' +
      LP.icon("arrow-left") +
      esc(t("uc.detail.backToCases")) +
      "</a>" +
      '<a class="btn btn-secondary" href="' +
      route("chooser") +
      '">' +
      LP.icon("sparkles") +
      esc(t("uc.final.ctaChooser")) +
      "</a>" +
      '<a class="btn btn-secondary" href="' +
      route("articles") +
      '">' +
      LP.icon("book-open") +
      esc(t("uc.final.ctaArticles")) +
      "</a>" +
      '<a class="btn btn-secondary" href="' +
      route("distros") +
      '">' +
      LP.icon("layers") +
      esc(t("uc.final.ctaDistros")) +
      "</a>" +
      "</div>" +
      "</div>" +
      "</section>"
    );
  }

  function render() {
    var item = current();
    if (!item) return notFound();
    var overview = localizedList(item, "overview");
    var outcomes = localizedList(item, "outcomes");
    var checklist = localizedList(item, "checklist");
    var pitfalls = localizedList(item, "pitfalls");
    var distros = (item.distros || []).map(distroCard).join("");
    var apps = (item.apps || []).map(appCard).join("");

    var overviewPanel =
      '<section class="uc-detail-panel uc-case-block">' +
      '<h2 class="uc-case-block-title">' +
      LP.icon("info") +
      esc(t("uc.case.overviewTitle")) +
      "</h2>" +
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
      "</section>";

    var distrosPanel =
      '<section class="uc-detail-panel uc-case-block">' +
      '<h2 class="uc-case-block-title">' +
      LP.icon("layers") +
      esc(t("uc.case.distrosTitle")) +
      "</h2>" +
      '<p class="uc-case-block-lead">' +
      esc(t("uc.case.distrosLead")) +
      "</p>" +
      '<div class="uc-distro-grid">' +
      distros +
      "</div>" +
      "</section>";

    var appsPanel =
      '<section class="uc-detail-panel uc-case-block">' +
      '<h2 class="uc-case-block-title">' +
      LP.icon("package") +
      esc(t("uc.case.appsTitle")) +
      "</h2>" +
      '<p class="uc-case-block-lead">' +
      esc(t("uc.case.appsLead")) +
      "</p>" +
      '<div class="uc-app-grid">' +
      apps +
      "</div>" +
      "</section>";

    var listsPanel =
      '<section class="uc-detail-panel uc-case-block uc-two-col">' +
      '<div class="uc-list-card uc-list-check">' +
      '<h2 class="uc-case-block-title">' +
      LP.icon("check") +
      esc(t("uc.case.checklistTitle")) +
      "</h2>" +
      listHtml(checklist, "check", "uc-check-list") +
      "</div>" +
      '<div class="uc-list-card uc-list-warn">' +
      '<h2 class="uc-case-block-title">' +
      LP.icon("alert-circle") +
      esc(t("uc.case.pitfallsTitle")) +
      "</h2>" +
      listHtml(pitfalls, "alert-circle", "uc-warn-list") +
      "</div>" +
      "</section>";

    return (
      '<div class="uc-detail-page uc-tone-' +
      esc(item.tone || "teal") +
      '">' +
      heroHtml(item) +
      '<div class="container uc-detail-body">' +
      overviewPanel +
      distrosPanel +
      appsPanel +
      extrasHtml(item) +
      stepsHtml(item) +
      commandsHtml(item) +
      listsPanel +
      articleRefsHtml(item.articles) +
      categoriesHtml(item.categories) +
      relatedHtml(item.related) +
      "</div>" +
      othersHtml(item) +
      "</div>"
    );
  }

  function bind() {
    if (bound) return;
    bound = true;
    document.addEventListener("click", function (event) {
      var copyBtn = event.target.closest ? event.target.closest(".uc-copy[data-copy]") : null;
      if (!copyBtn) return;
      var text = copyBtn.getAttribute("data-copy") || "";
      LP.ui.copyText(text, function (ok) {
        LP.ui.copyFeedback(copyBtn, ok);
      });
    });
  }

  function wire() {
    bind();
  }

  function meta() {
    var item = current();
    if (!item) {
      return {
        title: t("uc.detail.notFoundTitle") + " — PickFOSS",
        description: t("uc.detail.notFoundText")
      };
    }
    var description = pick(item.summary);
    if (description.length > 380) description = description.slice(0, 377) + "...";
    return {
      title: pick(item.title) + " — " + t("nav.usecases") + " — PickFOSS",
      description: description
    };
  }

  return {
    render: render,
    wire: wire,
    meta: meta
  };
})();
