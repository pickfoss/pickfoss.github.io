window.LP = window.LP || {};
LP.pages = LP.pages || {};

LP.pages.mobilerom = (function () {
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
    return LP.data.mobileRom(LP.param("id"));
  }

  function romLogo(rom, extraClass) {
    return (
      '<span class="m-rom-logo m-logo-' +
      (rom.logoBg === "dark" ? "dark" : "light") +
      (extraClass ? " " + extraClass : "") +
      '">' +
      '<img src="' +
      esc(rom.logo) +
      '" alt="' +
      esc(rom.name + " logo") +
      '" loading="eager" width="72" height="72">' +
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

  function statusLabel(rom) {
    return rom.status === "discontinued"
      ? t("mobile.common.statusDiscontinued")
      : t("mobile.common.statusActive");
  }

  function notFound() {
    return (
      '<div class="container page-body">' +
      LP.ui.emptyState({
        icon: "layers",
        title: t("mobile.roms.emptyTitle"),
        text: t("mobile.roms.emptyText"),
        action:
          '<a class="btn btn-primary" href="' +
          LP.routes.href("mobileroms", null, LP.i18n.lang) +
          '">' +
          LP.icon("arrow-left") +
          esc(t("mobile.rom.backToRoms")) +
          "</a>"
      }) +
      "</div>"
    );
  }

  function meter(label, value) {
    var bars = "";
    for (var i = 1; i <= 5; i++) {
      bars += '<i class="' + (i <= value ? "on" : "") + '"></i>';
    }
    return (
      '<div class="m-rating-row">' +
      '<span class="m-rating-label">' +
      esc(label) +
      "</span>" +
      '<span class="m-meter m-meter-lg" aria-label="' +
      esc(label + ": " + value + "/5") +
      '"><span class="m-meter-bars">' +
      bars +
      "</span></span>" +
      "</div>"
    );
  }

  function screenshotFigure(shot) {
    var credit = shot.credit || {};
    return (
      '<figure class="m-shot">' +
      '<a class="m-shot-img" href="' +
      esc(shot.src) +
      '" target="_blank" rel="noopener noreferrer">' +
      '<img src="' +
      esc(shot.src) +
      '" alt="' +
      esc(pick(shot.caption)) +
      '" loading="lazy" width="' +
      (shot.width || 450) +
      '" height="' +
      (shot.height || 1000) +
      '">' +
      "</a>" +
      '<figcaption class="m-shot-caption">' +
      "<span>" +
      esc(pick(shot.caption)) +
      "</span>" +
      '<span class="m-shot-credit">' +
      (credit.source
        ? '<a href="' +
          esc(credit.source) +
          '" target="_blank" rel="noopener noreferrer">' +
          esc(credit.author || t("mobile.rom.creditLabel")) +
          "</a>"
        : esc(credit.author || "")) +
      (credit.license ? " · " + esc(credit.license) : "") +
      "</span>" +
      "</figcaption>" +
      "</figure>"
    );
  }

  function linkItem(icon, label, url) {
    if (!url) return "";
    return (
      '<a class="m-link-card" href="' +
      esc(url) +
      '" target="_blank" rel="noopener noreferrer">' +
      '<span class="m-link-icon">' +
      LP.icon(icon) +
      "</span>" +
      "<span>" +
      esc(label) +
      "</span>" +
      LP.icon("arrow-up-right") +
      "</a>"
    );
  }

  function deviceMini(device) {
    return (
      '<a class="m-device-mini" href="' +
      LP.routes.href("mobiledevice", device.id, LP.i18n.lang) +
      '" data-m-device-search="' +
      esc((device.name + " " + device.codename + " " + (device.aliases || []).join(" ") + " " + device.vendor).toLowerCase()) +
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
      esc(device.vendor + " · " + device.codename) +
      "</span>" +
      "</span>" +
      LP.icon("chevron-right") +
      "</a>"
    );
  }

  function similarRoms(rom) {
    var list = LP.data.mobileRoms || [];
    var scored = list
      .filter(function (item) {
        return item.id !== rom.id;
      })
      .map(function (item, index) {
        var score = 0;
        if (item.pixelLike === rom.pixelLike) score += 2;
        if (item.gms === rom.gms) score += 2;
        if (item.base && rom.base && pick(item.base) === pick(rom.base)) score += 2;
        if (item.status === rom.status) score += 1;
        if (item.relock === rom.relock) score += 1;
        ["privacy", "security", "customization", "performance", "stability"].forEach(function (key) {
          if (
            item.ratings &&
            rom.ratings &&
            Math.abs((item.ratings[key] || 0) - (rom.ratings[key] || 0)) <= 1
          ) {
            score += 1;
          }
        });
        return { rom: item, score: score, index: index };
      })
      .sort(function (a, b) {
        if (b.score !== a.score) return b.score - a.score;
        return a.index - b.index;
      });
    return scored.slice(0, 3).map(function (entry) {
      return entry.rom;
    });
  }

  function similarCard(rom) {
    return (
      '<a class="m-similar-card" href="' +
      LP.routes.href("mobilerom", rom.id, LP.i18n.lang) +
      '">' +
      romLogo(rom, "m-rom-logo-sm") +
      "<span>" +
      '<span class="m-similar-name">' +
      esc(rom.name) +
      "</span>" +
      '<span class="m-similar-tag">' +
      esc(pick(rom.tagline)) +
      "</span>" +
      "</span>" +
      LP.icon("arrow-right") +
      "</a>"
    );
  }

  function meta() {
    var rom = current();
    if (!rom) return null;
    return {
      title:
        rom.name +
        " — " +
        t("mobile.roms.title") +
        " — PickFOSS",
      description:
        (rom.name +
          ": " +
          pick(rom.tagline) +
          " Android " +
          rom.android +
          ", " +
          (rom.officialCount || 0) +
          " " +
          (LP.i18n.lang === "tr" ? "resmi desteklenen cihaz." : "officially supported devices."))
          .slice(0, 390)
    };
  }

  function render() {
    var rom = current();
    if (!rom) return notFound();

    var ratingLabels = [
      ["ratingPrivacy", "privacy"],
      ["ratingSecurity", "security"],
      ["ratingCustomization", "customization"],
      ["ratingPerformance", "performance"],
      ["ratingStability", "stability"],
      ["ratingBattery", "battery"],
      ["ratingEase", "ease"]
    ]
      .map(function (item) {
        return meter(t("mobile.rom." + item[0]), (rom.ratings && rom.ratings[item[1]]) || 0);
      })
      .join("");

    var officialDevices = LP.data.mobileDevicesForRom(rom.id, "official");
    var unofficialDevices = LP.data.mobileDevicesForRom(rom.id, "unofficial");
    var allDevices = officialDevices.concat(unofficialDevices);

    var deviceCards = allDevices.map(deviceMini).join("");
    var devicesSection =
      '<section class="content-block m-detail-block m-rom-devices" id="desteklenen-cihazlar">' +
      '<div class="m-section-head-row">' +
      '<div><h2 class="content-title">' +
      LP.icon("smartphone") +
      esc(t("mobile.rom.deviceTitle")) +
      "</h2>" +
      '<p class="m-block-lead">' +
      esc(t("mobile.rom.deviceLead")) +
      "</p></div>" +
      '<div class="m-rom-device-counts">' +
      '<span class="badge badge-accent">' +
      esc(t("mobile.rom.officialCount", { n: officialDevices.length })) +
      "</span>" +
      (unofficialDevices.length
        ? '<span class="badge badge-muted">' +
          esc(t("mobile.rom.unofficialCount", { n: unofficialDevices.length })) +
          "</span>"
        : "") +
      "</div>" +
      "</div>" +
      (allDevices.length
        ? '<div class="m-controls m-controls-compact">' +
          '<div class="field search-field">' +
          '<label class="visually-hidden" for="m-rom-device-search">' +
          esc(t("mobile.rom.filterDevicesPlaceholder")) +
          "</label>" +
          '<span class="field-icon">' +
          LP.icon("search") +
          "</span>" +
          '<input type="search" id="m-rom-device-search" class="input" autocomplete="off" placeholder="' +
          esc(t("mobile.rom.filterDevicesPlaceholder")) +
          '">' +
          "</div>" +
          '<p class="result-count" id="m-rom-device-count" aria-live="polite">' +
          esc(t("mobile.devices.count", { shown: allDevices.length, total: allDevices.length })) +
          "</p>" +
          "</div>" +
          '<div class="m-device-mini-grid" id="m-rom-device-list">' +
          deviceCards +
          "</div>" +
          '<div class="m-empty-inline" id="m-rom-device-empty" hidden>' +
          LP.icon("filter") +
          "<span>" +
          esc(t("mobile.devices.emptyText")) +
          "</span></div>"
        : LP.ui.emptyState({
            icon: "smartphone",
            title: t("mobile.rom.noDevices"),
            text: t("mobile.devices.emptyText")
          })) +
      "</section>";

    var links = [
      linkItem("globe", t("mobile.rom.website"), rom.website),
      linkItem("download", t("mobile.rom.download"), rom.download),
      linkItem("github", t("mobile.rom.source"), rom.source),
      linkItem("book-open", t("mobile.rom.docs"), rom.docs),
      linkItem("message-square", t("mobile.rom.community"), rom.community)
    ].join("");

    var similar = similarRoms(rom)
      .map(similarCard)
      .join("");

    var hero =
      '<section class="m-rom-hero m-rom-hero-' +
      esc(rom.id) +
      '">' +
      '<div class="container">' +
      LP.ui.breadcrumb([
        { label: t("common.homeLabel"), href: LP.routes.href("home", null, LP.i18n.lang) },
        { label: t("nav.mobile"), href: LP.routes.href("mobile", null, LP.i18n.lang) },
        { label: t("mobile.roms.title"), href: LP.routes.href("mobileroms", null, LP.i18n.lang) },
        { label: rom.name }
      ]) +
      '<div class="m-rom-hero-main">' +
      '<div class="m-rom-identity">' +
      romLogo(rom, "m-rom-logo-xl") +
      "<div>" +
      '<h1 class="m-rom-title">' +
      esc(rom.name) +
      "</h1>" +
      '<p class="m-rom-hero-tagline">' +
      esc(pick(rom.tagline)) +
      "</p>" +
      '<div class="m-badge-row">' +
      '<span class="badge ' +
      (rom.status === "discontinued" ? "badge-muted" : "badge-accent") +
      '">' +
      esc(statusLabel(rom)) +
      "</span>" +
      '<span class="badge">Android ' +
      esc(rom.android) +
      "</span>" +
      '<span class="badge">' +
      esc(pick(rom.base)) +
      "</span>" +
      '<span class="badge badge-muted">' +
      esc(gmsLabel(rom)) +
      "</span>" +
      "</div>" +
      "</div>" +
      "</div>" +
      '<div class="hero-actions m-rom-hero-actions">' +
      (rom.website
        ? '<a class="btn btn-primary" href="' +
          esc(rom.website) +
          '" target="_blank" rel="noopener noreferrer">' +
          LP.icon("external-link") +
          esc(t("mobile.rom.website")) +
          "</a>"
        : "") +
      '<a class="btn btn-secondary" href="' +
      LP.routes.href("mobilechooser", null, LP.i18n.lang) +
      '">' +
      LP.icon("sparkles") +
      esc(t("mobile.chooser.title")) +
      "</a>" +
      '<a class="btn btn-install-cta" href="' +
      LP.routes.href("rominstall", rom.id, LP.i18n.lang) +
      '">' +
      LP.icon("download") +
      esc(t("mobile.rom.installCta", { name: rom.name })) +
      "</a>" +
      "</div>" +
      "</div>" +
      '<dl class="m-rom-facts">' +
      '<div><dt>' +
      esc(t("mobile.rom.androidLabel")) +
      "</dt><dd>" +
      esc("Android " + rom.android) +
      "</dd></div>" +
      '<div><dt>' +
      esc(t("mobile.rom.baseLabel")) +
      "</dt><dd>" +
      esc(pick(rom.base)) +
      "</dd></div>" +
      '<div><dt>' +
      esc(t("mobile.rom.gmsLabel")) +
      "</dt><dd>" +
      esc(gmsLabel(rom)) +
      "</dd></div>" +
      '<div><dt>' +
      esc(t("mobile.rom.supportLabel")) +
      "</dt><dd>" +
      esc(t("mobile.roms.devicesCount", { n: allDevices.length })) +
      "</dd></div>" +
      "</dl>" +
      (rom.status === "discontinued"
        ? '<div class="m-callout m-callout-warn">' +
          LP.icon("info") +
          "<span>" +
          esc(t("mobile.rom.discontinuedNote")) +
          "</span></div>"
        : "") +
      "</div>" +
      "</section>";

    var gallery =
      rom.screenshots && rom.screenshots.length
        ? '<section class="content-block m-detail-block">' +
          '<h2 class="content-title">' +
          LP.icon("image") +
          esc(t("mobile.rom.galleryTitle")) +
          "</h2>" +
          '<p class="m-block-lead">' +
          esc(t("mobile.rom.galleryLead")) +
          "</p>" +
          '<div class="m-shot-grid">' +
          rom.screenshots.map(screenshotFigure).join("") +
          "</div>" +
          "</section>"
        : "";

    var overview =
      '<section class="content-block m-detail-block">' +
      '<div class="m-two-col">' +
      '<div>' +
      '<h2 class="content-title">' +
      LP.icon("file-text") +
      esc(t("mobile.rom.overviewTitle")) +
      "</h2>" +
      '<p class="m-prose">' +
      esc(pick(rom.description)) +
      "</p>" +
      '<div class="m-callout m-callout-accent">' +
      LP.icon("sparkles") +
      "<div><strong>" +
      esc(t("mobile.rom.forWhoTitle")) +
      "</strong><p>" +
      esc(pick(rom.forWho)) +
      "</p></div>" +
      "</div>" +
      "</div>" +
      '<aside class="m-side-panel">' +
      '<h2 class="m-side-title">' +
      esc(t("mobile.rom.ratingsTitle")) +
      "</h2>" +
      ratingLabels +
      "</aside>" +
      "</div>" +
      "</section>";

    var highlights =
      '<section class="content-block m-detail-block">' +
      '<h2 class="content-title">' +
      LP.icon("zap") +
      esc(t("mobile.rom.highlightsTitle")) +
      "</h2>" +
      '<ul class="check-list m-highlight-list">' +
      (rom.highlights || [])
        .map(function (line) {
          return "<li>" + LP.icon("check") + "<span>" + esc(pick(line)) + "</span></li>";
        })
        .join("") +
      "</ul>" +
      '<div class="m-pros-cons">' +
      '<div class="m-pros">' +
      '<h3 class="m-pros-title">' +
      LP.icon("check") +
      esc(t("mobile.rom.prosTitle")) +
      "</h3>" +
      "<ul>" +
      (rom.pros || [])
        .map(function (line) {
          return "<li>" + esc(pick(line)) + "</li>";
        })
        .join("") +
      "</ul>" +
      "</div>" +
      '<div class="m-cons">' +
      '<h3 class="m-pros-title">' +
      LP.icon("minus") +
      esc(t("mobile.rom.consTitle")) +
      "</h3>" +
      "<ul>" +
      (rom.cons || [])
        .map(function (line) {
          return "<li>" + esc(pick(line)) + "</li>";
        })
        .join("") +
      "</ul>" +
      "</div>" +
      "</div>" +
      "</section>";

    var notes =
      '<section class="content-block m-detail-block">' +
      '<div class="m-two-col m-two-col-even">' +
      '<div class="m-callout m-callout-accent">' +
      LP.icon("terminal") +
      "<div><strong>" +
      esc(t("mobile.rom.installTitle")) +
      "</strong><p>" +
      esc(pick(rom.installNote)) +
      "</p></div>" +
      "</div>" +
      '<div class="m-callout m-callout-warn">' +
      LP.icon("alert-circle") +
      "<div><strong>" +
      esc(t("mobile.rom.warningTitle")) +
      "</strong><p>" +
      esc(pick(rom.warning)) +
      "</p></div>" +
      "</div>" +
      "</div>" +
      "</section>";

    var linksSection =
      '<section class="content-block m-detail-block">' +
      '<h2 class="content-title">' +
      LP.icon("link") +
      esc(t("mobile.rom.linksTitle")) +
      "</h2>" +
      '<div class="m-link-grid">' +
      links +
      "</div>" +
      '<div class="m-credit-note m-credit-note-inline">' +
      LP.icon("info") +
      "<p>" +
      esc(t("mobile.hub.creditsNote")) +
      ' <a href="' +
      LP.routes.href("mobilecredits", null, LP.i18n.lang) +
      '">' +
      esc(t("mobile.hub.ctaCredits")) +
      "</a></p></div>" +
      "</section>";

    var similarSection =
      similar.length
        ? '<section class="content-block m-detail-block">' +
          '<h2 class="content-title">' +
          LP.icon("layers") +
          esc(t("mobile.rom.similarTitle")) +
          "</h2>" +
          '<div class="m-similar-grid">' +
          similar +
          "</div>" +
          "</section>"
        : "";

    return (
      hero +
      '<div class="container m-detail-layout">' +
      gallery +
      overview +
      highlights +
      devicesSection +
      notes +
      linksSection +
      similarSection +
      "</div>"
    );
  }

  function wire() {
    var input = document.getElementById("m-rom-device-search");
    var list = document.getElementById("m-rom-device-list");
    var count = document.getElementById("m-rom-device-count");
    var empty = document.getElementById("m-rom-device-empty");
    if (!input || !list) return;
    var rom = current();
    if (!rom) return;
    var devices = LP.data.mobileDevicesForRom(rom.id, "official").concat(
      LP.data.mobileDevicesForRom(rom.id, "unofficial")
    );
    var cards = Array.prototype.slice.call(list.querySelectorAll(".m-device-mini"));
    input.addEventListener("input", function () {
      var query = input.value.toLocaleLowerCase("tr").trim();
      var shown = 0;
      cards.forEach(function (card) {
        var hay = card.getAttribute("data-m-device-search") || "";
        var ok = !query || hay.indexOf(query) !== -1;
        card.hidden = !ok;
        if (ok) shown++;
      });
      if (count) {
        count.textContent = t("mobile.devices.count", { shown: shown, total: devices.length });
      }
      if (empty) empty.hidden = shown !== 0;
    });
  }

  return { render: render, wire: wire, meta: meta };
})();
