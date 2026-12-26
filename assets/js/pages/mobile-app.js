window.LP = window.LP || {};
LP.pages = LP.pages || {};

LP.pages.mobileapp = (function () {
  "use strict";

  function esc(value) {
    return LP.ui.esc(value);
  }

  function t(key, vars) {
    return LP.i18n.t(key, vars);
  }

  function pick(value) {
    return LP.ui.pick(value);
  }

  function current() {
    return LP.data.mobileApp(LP.param("id"));
  }

  function appName(app) {
    return LP.i18n.lang === "tr" && app.nameTr ? app.nameTr : app.name;
  }

  function notFound() {
    return (
      '<div class="container page-body">' +
      LP.ui.emptyState({
        icon: "search",
        title: t("mobile.apps.emptyTitle"),
        text: t("mobile.apps.emptyText"),
        action:
          '<a class="btn btn-primary" href="' +
          LP.routes.href("mobileapps", null, LP.i18n.lang) +
          '">' +
          LP.icon("arrow-left") +
          esc(t("mobile.apps.backToApps")) +
          "</a>"
      }) +
      "</div>"
    );
  }

  function appIcon(app, extra) {
    return (
      '<span class="app-mark m-app-icon' +
      (extra ? " " + extra : "") +
      '" aria-hidden="true">' +
      (app.icon
        ? '<img src="' +
          esc(app.icon) +
          '" alt="" loading="eager" width="64" height="64">'
        : esc(LP.ui.initials(appName(app)))) +
      "</span>"
    );
  }

  function relatedRow(app) {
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
      (app.license ? '<span class="badge">' + esc(app.license) + "</span>" : "") +
      LP.icon("arrow-right") +
      "</div>" +
      "</a>"
    );
  }

  function meta() {
    var app = current();
    if (!app) return null;
    return {
      title: t("mobile.apps.metaTitle", { name: appName(app) }),
      description: (appName(app) + ": " + pick(app.summary)).slice(0, 390)
    };
  }

  function render() {
    var app = current();
    if (!app) return notFound();
    var category = LP.data.mobileAppCategory(app.categoryId);
    var name = appName(app);
    var links = [
      app.fdroid
        ? '<a class="btn btn-primary" href="' +
          esc(app.fdroid) +
          '" target="_blank" rel="noopener noreferrer">' +
          LP.icon("external-link") +
          esc(t("mobile.apps.openFdroid")) +
          "</a>"
        : "",
      app.source
        ? '<a class="btn btn-secondary" href="' +
          esc(app.source) +
          '" target="_blank" rel="noopener noreferrer">' +
          LP.icon("github") +
          esc(t("mobile.apps.sourceLabel")) +
          "</a>"
        : "",
      app.website
        ? '<a class="btn ' +
          (app.fdroid ? "btn-secondary" : "btn-primary") +
          '" href="' +
          esc(app.website) +
          '" target="_blank" rel="noopener noreferrer">' +
          LP.icon("globe") +
          esc(t("mobile.apps.websiteLabel")) +
          "</a>"
        : ""
    ]
      .filter(Boolean)
      .join("");
    var related = (LP.data.mobileAppsInCategory(app.categoryId) || [])
      .filter(function (item) {
        return item.id !== app.id;
      })
      .slice(0, 6);
    var tags = [];
    if (category) tags.push('<span class="badge badge-accent">' + esc(pick(category.name)) + "</span>");
    if (app.license) tags.push('<span class="badge">' + esc(app.license) + "</span>");
    tags.push('<span class="badge badge-muted">' + esc(app.package) + "</span>");
    if (app.lastUpdated) {
      tags.push('<span class="badge badge-muted">' + esc(t("mobile.apps.updatedLabel") + ": " + app.lastUpdated) + "</span>");
    }
    return (
      '<section class="app-hero">' +
      '<div class="container">' +
      LP.ui.breadcrumb([
        { label: t("common.homeLabel"), href: LP.routes.href("home", null, LP.i18n.lang) },
        { label: t("nav.mobile"), href: LP.routes.href("mobile", null, LP.i18n.lang) },
        { label: t("mobile.apps.title"), href: LP.routes.href("mobileapps", null, LP.i18n.lang) },
        { label: name }
      ]) +
      '<div class="app-hero-main">' +
      '<div class="app-identity">' +
      appIcon(app, "app-mark-lg") +
      "<div>" +
      '<h1 class="app-title">' +
      esc(name) +
      "</h1>" +
      '<p class="app-summary">' +
      esc(pick(app.summary)) +
      "</p>" +
      '<div class="app-badges">' +
      tags.join("") +
      "</div>" +
      "</div>" +
      "</div>" +
      '<div class="app-hero-actions">' +
      links +
      "</div>" +
      "</div>" +
      "</div>" +
      "</section>" +
      '<div class="container page-body">' +
      '<div class="m-detail-layout">' +
      '<section class="content-block m-detail-block">' +
      '<h2 class="content-title">' +
      LP.icon("info") +
      esc(t("mobile.apps.installTitle")) +
      "</h2>" +
      '<p class="m-prose">' +
      esc(t("mobile.apps.installText")) +
      "</p>" +
      (app.fdroid
        ? '<div class="m-callout m-callout-accent" style="margin-top:16px">' +
          LP.icon("shield-check") +
          "<div><strong>" +
          esc(t("mobile.apps.fdroidTitle")) +
          "</strong><p>" +
          esc(t("mobile.apps.fdroidText")) +
          "</p></div>" +
          "</div>"
        : '<div class="m-callout m-callout-accent" style="margin-top:16px">' +
          LP.icon("info") +
          "<div><strong>" +
          esc(t("mobile.apps.directTitle")) +
          "</strong><p>" +
          esc(t("mobile.apps.directText")) +
          "</p></div>" +
          "</div>") +
      "</section>" +
      (related.length
        ? '<section class="content-block m-detail-block">' +
          '<h2 class="content-title">' +
          LP.icon("grid-2x2") +
          esc(t("mobile.apps.relatedTitle")) +
          "</h2>" +
          '<div class="featured-grid m-app-grid">' +
          related.map(relatedRow).join("") +
          "</div>" +
          "</section>"
        : "") +
      '<a class="btn btn-secondary" href="' +
      LP.routes.href("mobileapps", null, LP.i18n.lang) +
      '">' +
      LP.icon("arrow-left") +
      esc(t("mobile.apps.backToApps")) +
      "</a>" +
      "</div>" +
      "</div>"
    );
  }

  return { render: render, meta: meta };
})();
