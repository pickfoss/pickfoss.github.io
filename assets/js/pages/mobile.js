window.LP = window.LP || {};
LP.pages = LP.pages || {};

LP.pages.mobile = (function () {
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

  function romLogo(rom, extraClass) {
    return (
      '<span class="m-rom-logo m-logo-' +
      (rom.logoBg === "dark" ? "dark" : "light") +
      (extraClass ? " " + extraClass : "") +
      '">' +
      '<img src="' +
      esc(rom.logo) +
      '" alt="" loading="eager" width="56" height="56">' +
      "</span>"
    );
  }

  function gmsLabel(rom) {
    var names = {
      none: "gmsNone",
      sandboxed: "gmsSandboxed",
      microg: "gmsMicrog",
      gapps: "gmsGapps",
      optional: "gmsOptional",
      vanilla: "gmsVanilla"
    };
    return t("mobile.common." + (names[rom.gms] || "gmsVanilla"));
  }

  function statusBadge(rom) {
    if (rom.status === "discontinued") {
      return '<span class="badge badge-muted">' + esc(t("mobile.common.statusDiscontinued")) + "</span>";
    }
    return '<span class="badge badge-accent">' + esc(t("mobile.common.statusActive")) + "</span>";
  }

  var COVER_INDEX = { grapheneos: 0 };

  function coverShot(rom) {
    var shots = rom.screenshots || [];
    if (COVER_INDEX[rom.id] !== undefined && shots[COVER_INDEX[rom.id]]) {
      return shots[COVER_INDEX[rom.id]];
    }
    for (var i = 0; i < shots.length; i++) {
      if (shots[i].height >= shots[i].width * 1.15) return shots[i];
    }
    return shots[0] || null;
  }

  function featuredCard(rom) {
    var shot = coverShot(rom);
    var shotHtml = shot
      ? '<span class="m-feature-shot' +
        (rom.id === "grapheneos" ? " is-contain" : "") +
        '"><img src="' +
        esc(shot.src) +
        '" alt="' +
        esc(pick(shot.caption)) +
        '" loading="eager" width="' +
        (shot.width || 450) +
        '" height="' +
        (shot.height || 1000) +
        '"></span>'
      : "";
    return (
      '<a class="m-feature-card" href="' +
      LP.routes.href("mobilerom", rom.id, LP.i18n.lang) +
      '">' +
      shotHtml +
      '<span class="m-feature-body">' +
      '<span class="m-feature-top">' +
      romLogo(rom, "m-rom-logo-sm") +
      '<span class="m-feature-name">' +
      esc(rom.name) +
      "</span>" +
      "</span>" +
      '<span class="m-feature-tag">' +
      esc(pick(rom.tagline)) +
      "</span>" +
      '<span class="m-feature-meta">' +
      '<span class="badge badge-muted">' +
      esc(t("mobile.roms.androidShort", { v: rom.android })) +
      "</span>" +
      '<span class="badge">' +
      esc(t("mobile.roms.devicesCount", { n: rom.officialCount || 0 })) +
      "</span>" +
      "</span>" +
      '<span class="m-feature-cta">' +
      esc(t("mobile.roms.detailCta")) +
      LP.icon("arrow-right") +
      "</span>" +
      "</span>" +
      "</a>"
    );
  }

  function latestRow(rom) {
    return (
      '<a class="m-latest-row" href="' +
      LP.routes.href("mobilerom", rom.id, LP.i18n.lang) +
      '">' +
      romLogo(rom, "m-rom-logo-sm") +
      '<span class="m-latest-main">' +
      '<span class="m-latest-name">' +
      esc(rom.name) +
      "</span>" +
      '<span class="m-latest-tag">' +
      esc(pick(rom.base)) +
      "</span>" +
      "</span>" +
      '<span class="m-latest-side">' +
      '<span class="badge badge-accent">' +
      esc("Android " + rom.android) +
      "</span>" +
      '<span class="m-latest-count">' +
      esc(t("mobile.roms.devicesCount", { n: rom.officialCount || 0 })) +
      "</span>" +
      LP.icon("chevron-right") +
      "</span>" +
      "</a>"
    );
  }

  function brandLink(brand) {
    var inner = brand.icon
      ? '<img src="' + esc(brand.icon) + '" alt="" loading="eager" width="24" height="24">'
      : '<span class="m-brand-mono" style="background:' +
        esc(brand.color || "#607d8b") +
        '">' +
        esc(brand.name.slice(0, 2).toUpperCase()) +
        "</span>";
    return (
      '<a class="m-brand-chip" href="' +
      LP.routes.href("mobiledevices", null, LP.i18n.lang) +
      "?brand=" +
      encodeURIComponent(brand.id) +
      '">' +
      '<span class="m-brand-chip-icon">' +
      inner +
      "</span>" +
      '<span class="m-brand-chip-name">' +
      esc(brand.name) +
      "</span>" +
      "</a>"
    );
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
      (app.license ? '<span class="badge">' + esc(app.license) + "</span>" : "") +
      LP.icon("arrow-right") +
      "</div>" +
      "</a>"
    );
  }

  function categoryCard(category) {
    var count = category.appCount || LP.data.mobileAppsInCategory(category.id).length;
    return (
      '<a class="category-card" href="' +
      LP.routes.href("mobileapps", null, LP.i18n.lang) +
      "?category=" +
      encodeURIComponent(category.id) +
      '">' +
      '<div class="category-card-top">' +
      '<span class="category-icon">' +
      LP.icon(category.icon || "smartphone") +
      "</span>" +
      '<span class="category-arrow">' +
      LP.icon("arrow-right") +
      "</span>" +
      "</div>" +
      '<h3 class="category-title">' +
      esc(pick(category.name)) +
      "</h3>" +
      '<p class="category-desc">' +
      esc(pick(category.description)) +
      "</p>" +
      '<div class="category-foot">' +
      '<span class="count">' +
      esc(t("common.appCount", { n: count })) +
      "</span>" +
      "<span>" +
      esc(t("mobile.apps.title")) +
      "</span>" +
      "</div>" +
      "</a>"
    );
  }

  function render() {
    var t = LP.ui.t;
    var roms = LP.data.mobileRoms || [];
    var devices = LP.data.mobileDevices || [];
    var brands = LP.data.mobileBrands || [];
    var appCategories = LP.data.mobileAppCategories || [];
    var mobileApps = LP.data.mobileApps || [];
    var featuredApps = LP.data.featuredMobileApps
      ? LP.data.featuredMobileApps().slice(0, 8)
      : [];

    var activeRoms = roms.filter(function (rom) {
      return rom.status === "active";
    });
    var featured = roms.filter(function (rom) {
      return rom.featured;
    });
    if (featured.length < 4) featured = activeRoms;
    featured = featured.slice(0, 4);
    var latest = activeRoms
      .slice()
      .sort(function (a, b) {
        var diff = (parseInt(b.android, 10) || 0) - (parseInt(a.android, 10) || 0);
        if (diff !== 0) return diff;
        return String(a.name).localeCompare(String(b.name));
      })
      .slice(0, 6);
    var topBrands = brands.slice(0, 12);

    var heroTiles = featuredApps
      .filter(function (app) {
        return app.icon;
      })
      .slice(0, 8)
      .map(function (app) {
        return (
          '<span class="m-hub-phone-app"><img src="' +
          esc(app.icon) +
          '" alt="" loading="eager" decoding="async" width="40" height="40"></span>'
        );
      })
      .join("");

    var heroSide =
      '<div class="m-hub-side">' +
      '<div class="m-hub-phone" aria-hidden="true">' +
      '<div class="m-hub-phone-screen">' +
      '<div class="m-hub-phone-status"><span>09:41</span><span class="m-hub-phone-dots"><i></i><i></i><i></i></span></div>' +
      '<div class="m-hub-phone-widget">' +
      '<span class="m-hub-phone-widget-icon">' +
      LP.icon("sparkles") +
      "</span>" +
      '<span class="m-hub-phone-widget-copy"><strong>PickFOSS</strong><span>' +
      esc(t("mobile.hub.heroPhoneMeta", { r: roms.length, n: mobileApps.length })) +
      "</span></span>" +
      "</div>" +
      '<div class="m-hub-phone-apps">' +
      heroTiles +
      "</div>" +
      "</div>" +
      "</div>" +
      '<a class="m-hub-badge" href="' +
      LP.routes.href("mobileapps", null, LP.i18n.lang) +
      '">' +
      '<span class="m-hub-badge-icon"><img src="/assets/img/mobile/apps/org-fdroid-fdroid.png" alt="" loading="eager" decoding="async" width="36" height="36"></span>' +
      '<span class="m-hub-badge-copy"><strong>' +
      esc(t("mobile.hub.heroBadgeTitle", { n: mobileApps.length })) +
      "</strong><span>" +
      esc(t("mobile.hub.heroBadgeText")) +
      "</span></span>" +
      LP.icon("arrow-right") +
      "</a>" +
      "</div>";

    var head =
      '<section class="m-hub-hero">' +
      '<div class="container">' +
      LP.ui.breadcrumb([
        { label: t("common.homeLabel"), href: LP.routes.href("home", null, LP.i18n.lang) },
        { label: t("nav.mobile") }
      ]) +
      '<div class="m-hub-grid">' +
      '<div class="m-hub-copy">' +
      '<span class="eyebrow">' +
      LP.icon("smartphone") +
      esc(t("mobile.hub.eyebrow")) +
      "</span>" +
      '<h1 class="m-hub-title">' +
      esc(t("mobile.hub.title")) +
      "</h1>" +
      '<p class="m-hub-lead">' +
      esc(t("mobile.hub.lead")) +
      "</p>" +
      '<div class="hero-actions">' +
      '<a class="btn btn-primary" href="' + LP.routes.href("mobilechooser", null, LP.i18n.lang) + '">' +
      LP.icon("sparkles") +
      esc(t("mobile.hub.ctaChooser")) +
      "</a>" +
      '<a class="btn btn-secondary" href="' + LP.routes.href("mobileroms", null, LP.i18n.lang) + '">' +
      LP.icon("layers") +
      esc(t("mobile.hub.ctaRoms")) +
      "</a>" +
      "</div>" +
      '<div class="hero-stats m-hub-stats">' +
      '<div class="hero-stat"><div class="stat-value">' +
      esc(String(roms.length)) +
      '</div><div class="stat-label">' +
      esc(t("mobile.hub.statRoms")) +
      "</div></div>" +
      '<div class="hero-stat"><div class="stat-value">' +
      esc(String(devices.length)) +
      '</div><div class="stat-label">' +
      esc(t("mobile.hub.statDevices")) +
      "</div></div>" +
      '<div class="hero-stat"><div class="stat-value">' +
      esc(String(appCategories.length)) +
      '</div><div class="stat-label">' +
      esc(t("mobile.hub.statCategories")) +
      "</div></div>" +
      '<div class="hero-stat"><div class="stat-value">' +
      esc(String(mobileApps.length)) +
      '</div><div class="stat-label">' +
      esc(t("mobile.hub.statApps")) +
      "</div></div>" +
      "</div>" +
      "</div>" +
      heroSide +
      "</div>" +
      "</div>" +
      "</section>";

    var tools = [
      {
        icon: "layers",
        tone: "teal",
        title: t("mobile.roms.title"),
        text: t("mobile.hub.toolRomsText"),
        cta: t("mobile.hub.ctaRoms"),
        href: LP.routes.href("mobileroms", null, LP.i18n.lang)
      },
      {
        icon: "smartphone",
        tone: "amber",
        title: t("mobile.devices.title"),
        text: t("mobile.hub.toolDevicesText"),
        cta: t("mobile.hub.ctaDevices"),
        href: LP.routes.href("mobiledevices", null, LP.i18n.lang)
      },
      {
        icon: "sparkles",
        tone: "ink",
        title: t("mobile.chooser.title"),
        text: t("mobile.hub.toolChooserText"),
        cta: t("mobile.hub.ctaChooser"),
        href: LP.routes.href("mobilechooser", null, LP.i18n.lang)
      }
    ]
      .map(function (tool, index) {
        return (
          '<a class="tool-card tool-card-' +
          tool.tone +
          '" href="' +
          tool.href +
          '">' +
          '<span class="tool-index">' +
          esc("0" + (index + 1)) +
          "</span>" +
          '<span class="tool-icon">' +
          LP.icon(tool.icon) +
          "</span>" +
          '<h3 class="tool-title">' +
          esc(tool.title) +
          "</h3>" +
          '<p class="tool-text">' +
          esc(tool.text) +
          "</p>" +
          '<span class="tool-link">' +
          esc(tool.cta) +
          LP.icon("arrow-right") +
          "</span>" +
          "</a>"
        );
      })
      .join("");

    var toolsSection =
      '<section class="section m-section">' +
      '<div class="container">' +
      '<div class="section-head"><div>' +
      '<h2 class="section-title">' +
      esc(t("mobile.hub.toolsTitle")) +
      "</h2></div></div>" +
      '<div class="tool-grid">' +
      tools +
      "</div>" +
      "</div>" +
      "</section>";

    var fdroidSection =
      '<section class="section m-section m-fdroid-section" id="fdroid">' +
      '<div class="container">' +
      '<div class="m-fdroid-panel">' +
      '<div class="m-fdroid-panel-main">' +
      '<span class="m-fdroid-icon">' +
      LP.icon("shield-check") +
      "</span>" +
      "<div>" +
      '<span class="eyebrow">' +
      esc(t("mobile.apps.title")) +
      "</span>" +
      '<h2 class="m-fdroid-title">' +
      esc(t("mobile.hub.fdroidTitle")) +
      "</h2>" +
      '<p class="m-fdroid-text">' +
      esc(t("mobile.hub.fdroidText")) +
      "</p>" +
      '<div class="m-fdroid-forks">' +
      '<strong>' +
      esc(t("mobile.hub.fdroidForksTitle")) +
      "</strong>" +
      "<p>" +
      esc(t("mobile.hub.fdroidForksText")) +
      "</p>" +
      "</div>" +
      '<div class="hero-actions">' +
      '<a class="btn btn-primary btn-sm" href="https://f-droid.org/" target="_blank" rel="noopener noreferrer">' +
      LP.icon("external-link") +
      esc(t("mobile.apps.fdroidCta")) +
      "</a>" +
      '<a class="btn btn-secondary btn-sm" href="' +
      LP.routes.href("mobileapps", null, LP.i18n.lang) +
      '">' +
      LP.icon("grid-2x2") +
      esc(t("mobile.hub.allApps")) +
      "</a>" +
      "</div>" +
      "</div>" +
      "</div>" +
      "</div>" +
      "</div>" +
      "</section>";

    var categoriesSection =
      '<section class="section m-section" id="mobil-kategoriler">' +
      '<div class="container">' +
      '<div class="section-head">' +
      "<div>" +
      '<h2 class="section-title">' +
      esc(t("mobile.hub.categoriesTitle")) +
      "</h2>" +
      '<p class="section-lead">' +
      esc(t("mobile.hub.categoriesLead")) +
      "</p>" +
      "</div>" +
      '<a class="section-link" href="' +
      LP.routes.href("mobileapps", null, LP.i18n.lang) +
      '">' +
      esc(t("mobile.hub.allApps")) +
      LP.icon("arrow-right") +
      "</a>" +
      "</div>" +
      '<div class="category-grid">' +
      appCategories.map(categoryCard).join("") +
      "</div>" +
      "</div>" +
      "</section>";

    var appsSection =
      '<section class="section m-section" id="mobil-uygulamalar">' +
      '<div class="container">' +
      '<div class="section-head">' +
      "<div>" +
      '<h2 class="section-title">' +
      esc(t("mobile.hub.appsTitle")) +
      "</h2>" +
      '<p class="section-lead">' +
      esc(t("mobile.hub.appsLead")) +
      "</p>" +
      "</div>" +
      '<a class="section-link" href="' +
      LP.routes.href("mobileapps", null, LP.i18n.lang) +
      '">' +
      esc(t("mobile.hub.allApps")) +
      LP.icon("arrow-right") +
      "</a>" +
      "</div>" +
      '<div class="featured-grid">' +
      featuredApps.map(appRow).join("") +
      "</div>" +
      "</div>" +
      "</section>";

    var featuredSection =
      '<section class="section m-section">' +
      '<div class="container">' +
      '<div class="section-head"><div>' +
      '<h2 class="section-title">' +
      esc(t("mobile.hub.featuredTitle")) +
      "</h2>" +
      '<p class="section-lead">' +
      esc(t("mobile.hub.featuredLead")) +
      "</p></div>" +
      '<a class="section-link" href="' + LP.routes.href("mobileroms", null, LP.i18n.lang) + '">' +
      esc(t("mobile.hub.allRoms")) +
      LP.icon("arrow-right") +
      "</a></div>" +
      '<div class="m-feature-grid">' +
      featured.map(featuredCard).join("") +
      "</div>" +
      "</div>" +
      "</section>";

    var latestSection =
      '<section class="section m-section">' +
      '<div class="container">' +
      '<div class="section-head"><div>' +
      '<span class="eyebrow">' +
      LP.icon("zap") +
      esc(t("mobile.hub.latestBadge")) +
      "</span>" +
      '<h2 class="section-title">' +
      esc(t("mobile.hub.latestTitle")) +
      "</h2>" +
      '<p class="section-lead">' +
      esc(t("mobile.hub.latestLead")) +
      "</p></div></div>" +
      '<div class="m-latest-grid">' +
      latest.map(latestRow).join("") +
      "</div>" +
      "</div>" +
      "</section>";

    var brandsSection =
      '<section class="section m-section">' +
      '<div class="container">' +
      '<div class="section-head"><div>' +
      '<h2 class="section-title">' +
      esc(t("mobile.hub.brandsTitle")) +
      "</h2>" +
      '<p class="section-lead">' +
      esc(t("mobile.hub.brandsLead")) +
      "</p></div>" +
      '<a class="section-link" href="' + LP.routes.href("mobiledevices", null, LP.i18n.lang) + '">' +
      esc(t("mobile.hub.allDevices")) +
      LP.icon("arrow-right") +
      "</a></div>" +
      '<div class="m-brand-strip">' +
      topBrands.map(brandLink).join("") +
      "</div>" +
      "</div>" +
      "</section>";

    var chooserSection =
      '<section class="section m-section">' +
      '<div class="container">' +
      '<div class="m-chooser-promo">' +
      '<div class="m-chooser-promo-copy">' +
      '<span class="eyebrow">' +
      LP.icon("sparkles") +
      "PickFOSS" +
      "</span>" +
      '<h2 class="m-chooser-promo-title">' +
      esc(t("mobile.hub.chooserTitle")) +
      "</h2>" +
      '<p class="m-chooser-promo-text">' +
      esc(t("mobile.hub.chooserText")) +
      "</p>" +
      "</div>" +
      '<a class="btn btn-primary" href="' + LP.routes.href("mobilechooser", null, LP.i18n.lang) + '">' +
      esc(t("mobile.hub.chooserCta")) +
      LP.icon("arrow-right") +
      "</a>" +
      "</div>" +
      "</div>" +
      "</section>";

    var creditNote =
      '<section class="section m-section m-credit-note-section">' +
      '<div class="container">' +
      '<div class="m-credit-note">' +
      LP.icon("info") +
      '<p>' +
      esc(t("mobile.hub.creditsNote")) +
      ' <a href="' +
      LP.routes.href("mobilecredits", null, LP.i18n.lang) +
      '">' +
      esc(t("mobile.hub.ctaCredits")) +
      "</a></p>" +
      "</div>" +
      "</div>" +
      "</section>";

    return (
      head +
      toolsSection +
      fdroidSection +
      categoriesSection +
      appsSection +
      featuredSection +
      latestSection +
      brandsSection +
      chooserSection +
      creditNote
    );
  }

  return { render: render };
})();
