window.LP = window.LP || {};
LP.pages = LP.pages || {};

LP.pages.why = (function () {
  "use strict";

  function section(id, icon, eyebrow, title, body) {
    return (
      '<section class="why-section" id="' +
      id +
      '" aria-labelledby="' +
      id +
      '-title">' +
      '<header class="why-section-head">' +
      '<span class="why-section-icon" aria-hidden="true">' +
      LP.icon(icon) +
      "</span>" +
      "<div>" +
      '<span class="eyebrow">' +
      LP.ui.esc(eyebrow) +
      "</span>" +
      '<h2 class="why-section-title" id="' +
      id +
      '-title">' +
      LP.ui.esc(title) +
      "</h2>" +
      "</div>" +
      "</header>" +
      body +
      "</section>"
    );
  }

  function compareRow(labelKey, proprietaryKey, openKey) {
    var t = LP.ui.t;
    var esc = LP.ui.esc;
    return (
      "<tr>" +
      '<th scope="row">' +
      esc(t(labelKey)) +
      "</th>" +
      "<td>" +
      esc(t(proprietaryKey)) +
      "</td>" +
      "<td>" +
      esc(t(openKey)) +
      "</td>" +
      "</tr>"
    );
  }

  function render() {
    var t = LP.ui.t;
    var esc = LP.ui.esc;
    var links = (LP.config && LP.config.links) || {};

    var head =
      '<div class="container">' +
      LP.ui.pageHead({
        breadcrumb: LP.ui.breadcrumb([
          { label: t("common.homeLabel"), href: LP.routes.href("home", null, LP.i18n.lang) },
          { label: t("nav.why") }
        ]),
        icon: "sparkles",
        title: t("why.title"),
        lead: t("why.lead"),
        meta: [
          t("why.metaFreedoms"),
          t("why.metaDistros"),
          t("why.metaPardus")
        ]
      }) +
      "</div>";




    var terms = [
      { key: "term1", icon: "book-open" },
      { key: "term2", icon: "file-text" },
      { key: "term3", icon: "package" }
    ]
      .map(function (item) {
        return (
          '<div class="why-term">' +
          '<span class="why-term-icon" aria-hidden="true">' +
          LP.icon(item.icon) +
          "</span>" +
          "<div>" +
          "<strong>" +
          esc(t("why." + item.key + "Title")) +
          "</strong>" +
          "<span>" +
          esc(t("why." + item.key + "Text")) +
          "</span>" +
          "</div>" +
          "</div>"
        );
      })
      .join("");

    var openBody =
      '<p class="why-lead">' +
      esc(t("why.introLead")) +
      "</p>" +
      '<div class="why-prose">' +
      "<p>" +
      esc(t("why.introP1")) +
      "</p>" +
      "<p>" +
      esc(t("why.introP2")) +
      "</p>" +
      "</div>" +
      '<h3 class="why-subhead">' +
      LP.icon("info") +
      "<span>" +
      esc(t("why.termsTitle")) +
      "</span></h3>" +
      '<div class="why-terms">' +
      terms +
      "</div>";

    var openSection = section(
      "open-source",
      "book-open",
      t("why.introEyebrow"),
      t("why.introTitle"),
      openBody
    );




    var benefitIcons = [
      "shield-check",
      "key",
      "users",
      "lock",
      "wallet",
      "cpu"
    ];
    var benefits = benefitIcons
      .map(function (icon, index) {
        var n = index + 1;
        return (
          '<article class="why-benefit">' +
          '<span class="why-benefit-icon" aria-hidden="true">' +
          LP.icon(icon) +
          "</span>" +
          "<div>" +
          "<h3>" +
          esc(t("why.benefit" + n + "Title")) +
          "</h3>" +
          "<p>" +
          esc(t("why.benefit" + n + "Text")) +
          "</p>" +
          "</div>" +
          "</article>"
        );
      })
      .join("");

    var freedoms = [1, 2, 3, 4]
      .map(function (n) {
        return (
          '<article class="freedom">' +
          '<div class="freedom-num">' +
          esc("0" + n) +
          "</div>" +
          '<h3 class="freedom-title">' +
          esc(t("about.freedom" + n + "Title")) +
          "</h3>" +
          '<p class="freedom-text">' +
          esc(t("about.freedom" + n + "Text")) +
          "</p>" +
          "</article>"
        );
      })
      .join("");

    var compareRows =
      compareRow(
        "why.compareSourceLabel",
        "why.compareSourceProprietary",
        "why.compareSourceOpen"
      ) +
      compareRow(
        "why.compareSecurityLabel",
        "why.compareSecurityProprietary",
        "why.compareSecurityOpen"
      ) +
      compareRow(
        "why.compareControlLabel",
        "why.compareControlProprietary",
        "why.compareControlOpen"
      ) +
      compareRow(
        "why.compareDependencyLabel",
        "why.compareDependencyProprietary",
        "why.compareDependencyOpen"
      ) +
      compareRow(
        "why.compareCostLabel",
        "why.compareCostProprietary",
        "why.compareCostOpen"
      );

    var whyBody =
      '<p class="why-lead">' +
      esc(t("why.whyLead")) +
      "</p>" +
      '<div class="why-benefits">' +
      benefits +
      "</div>" +
      '<h3 class="why-subhead">' +
      LP.icon("shield-check") +
      "<span>" +
      esc(t("why.freedomsSubtitle")) +
      "</span></h3>" +
      '<div class="freedom-grid">' +
      freedoms +
      "</div>" +
      '<h3 class="why-subhead">' +
      LP.icon("list") +
      "<span>" +
      esc(t("why.compareTitle")) +
      "</span></h3>" +
      '<div class="why-table-wrap" tabindex="0" role="region" aria-label="' +
      esc(t("why.compareTitle")) +
      '">' +
      '<table class="why-table">' +
      "<thead><tr>" +
      '<th scope="col">' +
      esc(t("why.compareColAspect")) +
      "</th>" +
      '<th scope="col">' +
      esc(t("why.compareColProprietary")) +
      "</th>" +
      '<th scope="col">' +
      esc(t("why.compareColOpen")) +
      "</th>" +
      "</tr></thead>" +
      "<tbody>" +
      compareRows +
      "</tbody>" +
      "</table>" +
      "</div>";

    var whySection = section(
      "why-it-matters",
      "shield-check",
      t("why.whyEyebrow"),
      t("why.whyTitle"),
      whyBody
    );




    var parts = [
      { key: "part1", icon: "cpu" },
      { key: "part2", icon: "monitor" },
      { key: "part3", icon: "package" },
      { key: "part4", icon: "download" }
    ]
      .map(function (item) {
        return (
          '<article class="why-part">' +
          '<span class="why-part-icon" aria-hidden="true">' +
          LP.icon(item.icon) +
          "</span>" +
          "<h3>" +
          esc(t("why." + item.key + "Title")) +
          "</h3>" +
          "<p>" +
          esc(t("why." + item.key + "Text")) +
          "</p>" +
          "</article>"
        );
      })
      .join("");

    var linuxBody =
      '<p class="why-lead">' +
      esc(t("why.linuxLead")) +
      "</p>" +
      '<div class="why-prose">' +
      "<p>" +
      esc(t("why.linuxP1")) +
      "</p>" +
      "<p>" +
      esc(t("why.linuxP2")) +
      "</p>" +
      "</div>" +
      '<h3 class="why-subhead">' +
      LP.icon("layers") +
      "<span>" +
      esc(t("why.partsTitle")) +
      "</span></h3>" +
      '<div class="why-parts">' +
      parts +
      "</div>";

    var linuxSection = section(
      "linux",
      "terminal",
      t("why.linuxEyebrow"),
      t("why.linuxTitle"),
      linuxBody
    );

    var publicCards = [
      { icon: "wallet", n: 1 },
      { icon: "key", n: 2 },
      { icon: "shield-check", n: 3 },
      { icon: "globe", n: 4 }
    ]
      .map(function (item) {
        return (
          '<article class="why-benefit">' +
          '<span class="why-benefit-icon" aria-hidden="true">' +
          LP.icon(item.icon) +
          "</span>" +
          "<div>" +
          "<h3>" +
          esc(t("why.publicCard" + item.n + "Title")) +
          "</h3>" +
          "<p>" +
          esc(t("why.publicCard" + item.n + "Text")) +
          "</p>" +
          "</div>" +
          "</article>"
        );
      })
      .join("");

    var publicBody =
      '<a class="pardus-badge why-pardus-badge" href="' + LP.routes.href("distro", "pardus", LP.i18n.lang) + '">' +
      '<span class="pardus-badge-logo">' +
      '<img src="/assets/img/distros/pardus.svg" alt="" loading="lazy">' +
      "</span>" +
      '<span class="pardus-badge-copy">' +
      "<strong>" +
      esc(t("why.pardusBadgeTitle")) +
      "</strong>" +
      "<span>" +
      esc(t("why.pardusBadgeText")) +
      "</span>" +
      "</span>" +
      LP.icon("arrow-right") +
      "</a>" +
      '<p class="why-lead">' +
      esc(t("why.publicLead")) +
      "</p>" +
      '<div class="why-prose">' +
      "<p>" +
      esc(t("why.publicP1")) +
      "</p>" +
      "<p>" +
      esc(t("why.publicP2")) +
      "</p>" +
      "</div>" +
      '<div class="why-benefits">' +
      publicCards +
      "</div>";

    var publicSection = section(
      "public-sector",
      "globe",
      t("why.publicEyebrow"),
      t("why.publicTitle"),
      publicBody
    );

    var pardusFacts = [1, 2, 3, 4]
      .map(function (n) {
        return (
          '<span class="why-fact">' +
          LP.icon("check") +
          esc(t("why.pardusFact" + n)) +
          "</span>"
        );
      })
      .join("");

    var pardusBody =
      '<p class="why-lead">' +
      esc(t("why.pardusLead")) +
      "</p>" +
      '<div class="why-pardus-grid">' +
      '<div class="why-prose">' +
      "<p>" +
      esc(t("why.pardusP1")) +
      "</p>" +
      "<p>" +
      esc(t("why.pardusP2")) +
      "</p>" +
      "<p>" +
      esc(t("why.pardusP3")) +
      "</p>" +
      "</div>" +
      '<aside class="why-pardus-card">' +
      '<div class="why-facts">' +
      pardusFacts +
      "</div>" +
      '<div class="why-pardus-actions">' +
      '<a class="btn btn-sm btn-primary" href="' + LP.routes.href("distro", "pardus", LP.i18n.lang) + '">' +
      esc(t("why.pardusCta")) +
      LP.icon("arrow-right") +
      "</a>" +
      (links.pardus
        ? '<a class="btn btn-sm btn-secondary" href="' +
          esc(links.pardus) +
          '" target="_blank" rel="noopener noreferrer">' +
          LP.icon("external-link") +
          esc(t("why.pardusSite")) +
          "</a>"
        : "") +
      "</div>" +
      "</aside>" +
      "</div>";

    var pardusSection = section(
      "pardus",
      "layers",
      t("why.pardusEyebrow"),
      t("why.pardusTitle"),
      pardusBody
    );

    var picks = [
      { id: "linux-mint", textKey: "why.pickMintText" },
      { id: "cachyos", textKey: "why.pickCachyosText" },
      { id: "mx-linux", textKey: "why.pickMxText" }
    ]
      .map(function (pick) {
        var distro = LP.data.distro(pick.id);
        if (!distro) return "";
        return (
          '<a class="why-pick" href="' +
          LP.routes.href("distro", distro.id, LP.i18n.lang) +
          '">' +
          '<div class="why-pick-head">' +
          LP.ui.distroMark(distro) +
          "<div>" +
          '<h3 class="why-pick-name">' +
          esc(distro.name) +
          "</h3>" +
          '<span class="why-pick-meta">' +
          esc(LP.ui.pick(distro.basedOn)) +
          " · " +
          esc(LP.ui.easeName(distro.ease)) +
          "</span>" +
          "</div>" +
          '<span class="badge badge-accent why-pick-badge">' +
          esc(t("why.pickBadge")) +
          "</span>" +
          "</div>" +
          '<p class="why-pick-text">' +
          esc(t(pick.textKey)) +
          "</p>" +
          '<span class="why-pick-cta">' +
          esc(t("why.chooseDistroCta")) +
          LP.icon("arrow-right") +
          "</span>" +
          "</a>"
        );
      })
      .join("");

    var chooseBody =
      '<p class="why-lead">' +
      esc(t("why.chooseLead")) +
      "</p>" +
      '<div class="why-picks">' +
      picks +
      "</div>" +
      '<p class="why-note">' +
      LP.icon("info") +
      "<span>" +
      esc(t("why.chooseNote")) +
      "</span></p>" +
      '<div class="why-actions">' +
      '<a class="btn btn-primary" href="' + LP.routes.href("distros", null, LP.i18n.lang) + '">' +
      esc(t("why.chooseCta")) +
      LP.icon("arrow-right") +
      "</a>" +
      '<a class="btn btn-secondary" href="' + LP.routes.href("chooser", null, LP.i18n.lang) + '">' +
      LP.icon("sparkles") +
      esc(t("why.chooserCta")) +
      "</a>" +
      "</div>";

    var chooseSection = section(
      "choosing",
      "layers",
      t("why.chooseEyebrow"),
      t("why.chooseTitle"),
      chooseBody
    );




    var steps = [1, 2, 3, 4, 5]
      .map(function (n) {
        return "<li>" + esc(t("why.step" + n)) + "</li>";
      })
      .join("");

    var startBody =
      '<ol class="steps why-steps">' +
      steps +
      "</ol>" +
      '<div class="why-actions">' +
      '<a class="btn btn-primary" href="' + LP.routes.href("categories", null, LP.i18n.lang) + '">' +
      esc(t("why.ctaPrimary")) +
      LP.icon("arrow-right") +
      "</a>" +
      '<a class="btn btn-secondary" href="' + LP.routes.href("chooser", null, LP.i18n.lang) + '">' +
      LP.icon("sparkles") +
      esc(t("why.ctaSecondary")) +
      "</a>" +
      '<a class="btn btn-secondary" href="' + LP.routes.href("search", null, LP.i18n.lang) + '">' +
      LP.icon("search") +
      esc(t("why.ctaTertiary")) +
      "</a>" +
      "</div>";

    var startSection = section(
      "getting-started",
      "check",
      t("why.startEyebrow"),
      t("why.startTitle"),
      startBody
    );




    var tocItems = [
      { href: "#open-source", label: t("why.tocOpenSource") },
      { href: "#why-it-matters", label: t("why.tocWhy") },
      { href: "#public-sector", label: t("why.tocPublic") },
      { href: "#linux", label: t("why.tocLinux") },
      { href: "#pardus", label: t("why.tocPardus") },
      { href: "#choosing", label: t("why.tocChoose") },
      { href: "#getting-started", label: t("why.tocStart") }
    ]
      .map(function (item) {
        return (
          '<a href="' +
          item.href +
          '">' +
          esc(item.label) +
          "</a>"
        );
      })
      .join("");

    var asideSources = [
      { href: links.fsf, label: t("why.asideLinkFsf") },
      { href: links.osi, label: t("why.asideLinkOsi") },
      { href: links.gnu, label: t("why.asideLinkGnu") }
    ]
      .filter(function (item) {
        return Boolean(item.href);
      })
      .map(function (item) {
        return (
          '<li><a href="' +
          esc(item.href) +
          '" target="_blank" rel="noopener noreferrer">' +
          esc(item.label) +
          "</a></li>"
        );
      })
      .join("");

    var aside =
      '<aside class="about-aside why-aside">' +
      '<div class="note-card toc-card">' +
      "<strong>" +
      esc(t("why.tocTitle")) +
      "</strong>" +
      '<nav class="toc" aria-label="' +
      esc(t("why.tocTitle")) +
      '">' +
      tocItems +
      "</nav>" +
      "</div>" +
      '<div class="note-card why-side-card">' +
      "<strong>" +
      esc(t("why.asideWhyTitle")) +
      "</strong>" +
      "<p>" +
      esc(t("why.asideWhyText")) +
      "</p>" +
      (asideSources
        ? '<ul class="why-side-links">' + asideSources + "</ul>"
        : "") +
      "</div>" +
      "</aside>";

    var cta =
      '<div class="container">' +
      '<div class="cta-band">' +
      "<div>" +
      "<h2>" +
      esc(t("why.ctaTitle")) +
      "</h2>" +
      "<p>" +
      esc(t("why.ctaText")) +
      "</p>" +
      "</div>" +
      '<div class="why-cta-actions">' +
      '<a class="btn btn-primary" href="' + LP.routes.href("categories", null, LP.i18n.lang) + '">' +
      esc(t("why.ctaPrimary")) +
      LP.icon("arrow-right") +
      "</a>" +
      '<a class="btn btn-secondary" href="' + LP.routes.href("chooser", null, LP.i18n.lang) + '">' +
      LP.icon("sparkles") +
      esc(t("why.ctaSecondary")) +
      "</a>" +
      "</div>" +
      "</div>" +
      "</div>";

    return (
      head +
      '<div class="container">' +
      '<div class="why-layout">' +
      '<div class="why-main">' +
      openSection +
      whySection +
      publicSection +
      linuxSection +
      pardusSection +
      chooseSection +
      startSection +
      "</div>" +
      aside +
      "</div>" +
      "</div>" +
      cta
    );
  }

  return { render: render };
})();
