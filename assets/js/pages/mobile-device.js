window.LP = window.LP || {};
LP.pages = LP.pages || {};

LP.pages.mobiledevice = (function () {
  "use strict";

  var SPEC_ORDER = [
    "released",
    "soc",
    "ram",
    "cpu",
    "architecture",
    "gpu",
    "network",
    "storage",
    "sdcard",
    "screen",
    "cameras",
    "battery",
    "dimensions",
    "os",
    "bluetooth",
    "wifi",
    "peripherals",
    "models",
    "currentVersion",
    "previousVersions",
    "maintainer",
    "kernel"
  ];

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
    return LP.data.mobileDevice(LP.param("id"));
  }

  function romLogo(rom, extraClass) {
    return (
      '<span class="m-rom-logo m-logo-' +
      (rom.logoBg === "dark" ? "dark" : "light") +
      (extraClass ? " " + extraClass : "") +
      '">' +
      '<img src="' +
      esc(rom.logo) +
      '" alt="" loading="eager" width="52" height="52">' +
      "</span>"
    );
  }

  function notFound() {
    return (
      '<div class="container page-body">' +
      LP.ui.emptyState({
        icon: "smartphone",
        title: t("mobile.devices.emptyTitle"),
        text: t("mobile.devices.emptyText"),
        action:
          '<a class="btn btn-primary" href="' +
          LP.routes.href("mobiledevices", null, LP.i18n.lang) +
          '">' +
          LP.icon("arrow-left") +
          esc(t("mobile.device.back")) +
          "</a>"
      }) +
      "</div>"
    );
  }

  function meta() {
    var device = current();
    if (!device) return null;
    return {
      title: t("mobile.device.metaTitle", {
        name: device.name + " (" + device.codename + ")"
      }),
      description: pick(device.metaDescription || device.description)
    };
  }

  function specRow(key, value) {
    var label = t("mobile.specLabels." + key);
    if (label === "mobile.specLabels." + key) label = key;
    return (
      '<div class="m-spec-row">' +
      "<dt>" +
      esc(label) +
      "</dt>" +
      "<dd>" +
      esc(value) +
      "</dd>" +
      "</div>"
    );
  }

  function specValue(value) {
    return String(value == null ? "" : value)
      .replace(/\s*·\s*/g, " · ")
      .replace(/\s{2,}/g, " ")
      .trim();
  }

  function supportCard(entry) {
    var rom = LP.data.mobileRom(entry.rom);
    if (!rom) return "";
    var status = entry.status === "official" ? t("mobile.common.official") : t("mobile.common.unofficial");
    return (
      '<a class="m-support-card" href="' +
      LP.routes.href("mobilerom", rom.id, LP.i18n.lang) +
      '">' +
      romLogo(rom, "m-rom-logo-sm") +
      '<span class="m-support-body">' +
      '<span class="m-support-name">' +
      esc(rom.name) +
      "</span>" +
      '<span class="m-support-tag">' +
      esc(pick(rom.tagline)) +
      "</span>" +
      '<span class="m-support-meta">' +
      '<span class="badge ' +
      (entry.status === "official" ? "badge-accent" : "badge-muted") +
      '">' +
      esc(status) +
      " · Android " +
      esc(rom.android) +
      "</span>" +
      "</span>" +
      "</span>" +
      '<span class="m-support-cta">' +
      esc(t("mobile.device.romCta")) +
      LP.icon("arrow-right") +
      "</span>" +
      "</a>"
    );
  }

  function sameBrandCard(device) {
    return (
      '<a class="m-device-mini" href="' +
      LP.routes.href("mobiledevice", device.id, LP.i18n.lang) +
      '">' +
      '<span class="m-device-mini-img">' +
      '<img src="' +
      esc(device.image) +
      '" alt="' +
      esc(device.name) +
      '" loading="lazy" width="' +
      (device.imageWidth || 300) +
      '" height="' +
      (device.imageHeight || 300) +
      '">' +
      "</span>" +
      '<span class="m-device-mini-body">' +
      '<span class="m-device-mini-name">' +
      esc(device.name) +
      "</span>" +
      '<span class="m-device-mini-code">' +
      esc(device.codename + (device.releaseYear ? " · " + device.releaseYear : "")) +
      "</span>" +
      "</span>" +
      LP.icon("chevron-right") +
      "</a>"
    );
  }

  function render() {
    var device = current();
    if (!device) return notFound();

    var specs = device.specs || {};
    var specRows = SPEC_ORDER.filter(function (key) {
      return specs[key] !== undefined && specs[key] !== null && String(specs[key]).trim() !== "";
    })
      .map(function (key) {
        return specRow(key, specValue(specs[key]));
      })
      .join("");

    var support = (device.support || []).slice().sort(function (a, b) {
      if (a.status !== b.status) return a.status === "official" ? -1 : 1;
      var ra = LP.data.mobileRom(a.rom);
      var rb = LP.data.mobileRom(b.rom);
      return String(ra ? ra.name : a.rom).localeCompare(String(rb ? rb.name : b.rom));
    });
    var supportHtml = support.length
      ? support.map(supportCard).join("")
      : LP.ui.emptyState({
          icon: "layers",
          title: t("mobile.device.noRoms"),
          text: t("mobile.chooser.lead"),
          action:
            '<a class="btn btn-primary" href="' +
            LP.routes.href("mobilechooser", null, LP.i18n.lang) +
            '">' +
            LP.icon("sparkles") +
            esc(t("mobile.device.chooserCta")) +
            "</a>"
        });

    var others = (LP.data.mobileDevices || [])
      .filter(function (item) {
        return item.brandId === device.brandId && item.id !== device.id;
      })
      .slice(0, 4);

    var hero =
      '<section class="m-device-hero">' +
      '<div class="container">' +
      LP.ui.breadcrumb([
        { label: t("common.homeLabel"), href: LP.routes.href("home", null, LP.i18n.lang) },
        { label: t("nav.mobile"), href: LP.routes.href("mobile", null, LP.i18n.lang) },
        { label: t("mobile.devices.title"), href: LP.routes.href("mobiledevices", null, LP.i18n.lang) },
        { label: device.name }
      ]) +
      '<div class="m-device-hero-main">' +
      '<div class="m-device-photo">' +
      '<img src="' +
      esc(device.image) +
      '" alt="' +
      esc(device.name) +
      '" width="' +
      (device.imageWidth || 300) +
      '" height="' +
      (device.imageHeight || 300) +
      '">' +
      '<p class="m-device-photo-credit">' +
      LP.icon("image") +
      "<span>" +
      esc(t("mobile.device.imageCredit")) +
      ": " +
      '<a href="' +
      esc((device.imageCredit && device.imageCredit.source) || "#") +
      '" target="_blank" rel="noopener noreferrer">' +
      esc((device.imageCredit && device.imageCredit.author) || "LineageOS Wiki") +
      "</a> · " +
      esc((device.imageCredit && device.imageCredit.license) || "") +
      "</span></p>" +
      "</div>" +
      '<div class="m-device-identity">' +
      '<span class="eyebrow">' +
      esc(device.vendor + (device.releaseYear ? " · " + device.releaseYear : "")) +
      "</span>" +
      '<h1 class="m-device-title">' +
      esc(device.name) +
      "</h1>" +
      '<p class="m-device-codename">' +
      esc(device.codename) +
      "</p>" +
      '<div class="m-badge-row">' +
      '<span class="badge badge-accent">' +
      LP.icon("shield-check") +
      esc(t("mobile.devices.romSupport", { n: support.length })) +
      "</span>" +
      (specs.soc ? '<span class="badge">' + esc(specs.soc) + "</span>" : "") +
      (specs.currentVersion
        ? '<span class="badge badge-muted">LineageOS ' + esc(specs.currentVersion) + "</span>"
        : "") +
      "</div>" +
      '<p class="m-device-summary">' +
      esc(pick(device.description)) +
      "</p>" +
      '<div class="hero-actions">' +
      '<a class="btn btn-primary" href="' +
      LP.routes.href("mobilechooser", null, LP.i18n.lang) +
      '">' +
      LP.icon("sparkles") +
      esc(t("mobile.device.chooserCta")) +
      "</a>" +
      '<a class="btn btn-secondary" href="' +
      esc((device.imageCredit && device.imageCredit.source) || "#") +
      '" target="_blank" rel="noopener noreferrer">' +
      LP.icon("book-open") +
      esc(t("mobile.device.wikiSource")) +
      "</a>" +
      "</div>" +
      "</div>" +
      "</div>" +
      "</div>" +
      "</section>";

    var specsSection =
      '<section class="content-block m-detail-block">' +
      '<h2 class="content-title">' +
      LP.icon("cpu") +
      esc(t("mobile.device.specsTitle")) +
      "</h2>" +
      '<dl class="m-spec-grid">' +
      specRows +
      "</dl>" +
      "</section>";

    var romsSection =
      '<section class="content-block m-detail-block">' +
      '<div class="m-section-head-row"><div>' +
      '<h2 class="content-title">' +
      LP.icon("layers") +
      esc(t("mobile.device.romsTitle")) +
      "</h2>" +
      '<p class="m-block-lead">' +
      esc(t("mobile.device.romsLead")) +
      "</p></div>" +
      '<span class="badge badge-accent">' +
      esc(t("mobile.devices.romSupport", { n: support.length })) +
      "</span></div>" +
      '<div class="m-support-grid">' +
      supportHtml +
      "</div>" +
      "</section>";

    var installSection =
      '<section class="content-block m-detail-block">' +
      '<div class="m-callout m-callout-warn">' +
      LP.icon("alert-circle") +
      "<div><strong>" +
      esc(t("mobile.device.installTitle")) +
      "</strong><p>" +
      esc(t("mobile.device.installText")) +
      "</p></div>" +
      "</div>" +
      "</section>";

    var sameBrand =
      others.length
        ? '<section class="content-block m-detail-block">' +
          '<div class="m-section-head-row"><h2 class="content-title">' +
          LP.icon("smartphone") +
          esc(t("mobile.device.sameBrandTitle")) +
          "</h2>" +
          '<a class="section-link" href="' +
          LP.routes.href("mobiledevices", null, LP.i18n.lang) +
          "?brand=" +
          encodeURIComponent(device.brandId) +
          '">' +
          esc(t("mobile.device.allDevices")) +
          LP.icon("arrow-right") +
          "</a></div>" +
          '<div class="m-device-mini-grid m-device-mini-grid-compact">' +
          others.map(sameBrandCard).join("") +
          "</div>" +
          "</section>"
        : "";

    return (
      hero +
      '<div class="container m-detail-layout">' +
      specsSection +
      romsSection +
      installSection +
      sameBrand +
      "</div>"
    );
  }

  return { render: render, meta: meta };
})();
