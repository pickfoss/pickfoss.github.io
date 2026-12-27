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

  function subhead(icon, title) {
    return (
      '<h3 class="why-subhead">' +
      LP.icon(icon) +
      "<span>" +
      LP.ui.esc(title) +
      "</span></h3>"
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

  function termCard(icon, titleKey, textKey, tone) {
    var t = LP.ui.t;
    var esc = LP.ui.esc;
    return (
      '<div class="why-term' +
      (tone ? " why-term-" + tone : "") +
      '">' +
      '<span class="why-term-icon" aria-hidden="true">' +
      LP.icon(icon) +
      "</span>" +
      "<div>" +
      "<strong>" +
      esc(t(titleKey)) +
      "</strong>" +
      "<span>" +
      esc(t(textKey)) +
      "</span>" +
      "</div>" +
      "</div>"
    );
  }

  function benefitCard(icon, titleKey, textKey) {
    var t = LP.ui.t;
    var esc = LP.ui.esc;
    return (
      '<article class="why-benefit">' +
      '<span class="why-benefit-icon" aria-hidden="true">' +
      LP.icon(icon) +
      "</span>" +
      "<div>" +
      "<h3>" +
      esc(t(titleKey)) +
      "</h3>" +
      "<p>" +
      esc(t(textKey)) +
      "</p>" +
      "</div>" +
      "</article>"
    );
  }

  function render() {
    var t = LP.ui.t;
    var esc = LP.ui.esc;
    var links = (LP.config && LP.config.links) || {};
    var lang = LP.i18n.lang;

    var head =
      '<div class="container">' +
      LP.ui.pageHead({
        breadcrumb: LP.ui.breadcrumb([
          { label: t("common.homeLabel"), href: LP.routes.href("home", null, lang) },
          { label: t("nav.why") }
        ]),
        icon: "sparkles",
        title: t("why.title"),
        lead: t("why.lead"),
        meta: [
          t("why.metaFreedoms"),
          t("why.metaDistros"),
          t("why.metaRisks"),
          t("why.metaPardus")
        ]
      }) +
      "</div>";

    var tocItems = [
      { id: "open-source", label: t("why.tocOpenSource") },
      { id: "why-it-matters", label: t("why.tocWhy") },
      { id: "closed-source", label: t("why.tocClosed") },
      { id: "public-sector", label: t("why.tocPublic") },
      { id: "linux", label: t("why.tocLinux") },
      { id: "pardus", label: t("why.tocPardus") },
      { id: "choosing", label: t("why.tocChoose") },
      { id: "myths", label: t("why.tocMyths") },
      { id: "everyday", label: t("why.tocEveryday") },
      { id: "contribute", label: t("why.tocContribute") },
      { id: "getting-started", label: t("why.tocStart") },
      { id: "faq", label: t("why.tocFaq") }
    ];

    var jumpNav =
      '<div class="container">' +
      '<nav class="why-jump" aria-label="' +
      esc(t("why.tocTitle")) +
      '">' +
      tocItems
        .map(function (item) {
          return '<a href="#' + item.id + '">' + esc(item.label) + "</a>";
        })
        .join("") +
      "</nav>" +
      "</div>";

    var terms = [
      { icon: "book-open", key: "term1" },
      { icon: "file-text", key: "term2" },
      { icon: "package", key: "term3" },
      { icon: "code", key: "term4" },
      { icon: "link", key: "term5" },
      { icon: "globe", key: "term6" }
    ]
      .map(function (item) {
        return termCard(
          item.icon,
          "why." + item.key + "Title",
          "why." + item.key + "Text"
        );
      })
      .join("");

    var confusions = [
      { icon: "wallet", key: "confusion1" },
      { icon: "lock", key: "confusion2" },
      { icon: "box", key: "confusion3" }
    ]
      .map(function (item) {
        return termCard(
          item.icon,
          "why." + item.key + "Title",
          "why." + item.key + "Text",
          "warn"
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
      subhead("info", t("why.termsTitle")) +
      '<div class="why-terms">' +
      terms +
      "</div>" +
      subhead("alert-circle", t("why.confusionsTitle")) +
      '<div class="why-terms">' +
      confusions +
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
      "cpu",
      "link",
      "book-open",
      "briefcase"
    ];
    var benefits = benefitIcons
      .map(function (icon, index) {
        var n = index + 1;
        return benefitCard(
          icon,
          "why.benefit" + n + "Title",
          "why.benefit" + n + "Text"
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

    var compareKeys = [
      "source",
      "security",
      "control",
      "dependency",
      "cost",
      "privacy",
      "updates",
      "license",
      "longevity",
      "audit"
    ];
    var compareRows = compareKeys
      .map(function (key) {
        return compareRow(
          "why.compare" + key.charAt(0).toUpperCase() + key.slice(1) + "Label",
          "why.compare" + key.charAt(0).toUpperCase() + key.slice(1) + "Proprietary",
          "why.compare" + key.charAt(0).toUpperCase() + key.slice(1) + "Open"
        );
      })
      .join("");

    var whyBody =
      '<p class="why-lead">' +
      esc(t("why.whyLead")) +
      "</p>" +
      '<div class="why-benefits">' +
      benefits +
      "</div>" +
      subhead("shield-check", t("why.freedomsSubtitle")) +
      '<div class="freedom-grid">' +
      freedoms +
      "</div>" +
      subhead("list", t("why.compareTitle")) +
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

    var riskIcons = [
      "lock",
      "link",
      "file-text",
      "calendar",
      "activity",
      "printer",
      "globe"
    ];
    var risks = riskIcons
      .map(function (icon, index) {
        var n = index + 1;
        return (
          '<article class="why-risk">' +
          '<div class="why-risk-head">' +
          '<span class="why-risk-icon" aria-hidden="true">' +
          LP.icon(icon) +
          "</span>" +
          "<h4>" +
          esc(t("why.risk" + n + "Title")) +
          "</h4>" +
          "</div>" +
          "<p>" +
          esc(t("why.risk" + n + "Text")) +
          "</p>" +
          "</article>"
        );
      })
      .join("");

    var examples = [1, 2, 3, 4]
      .map(function (n) {
        return (
          '<article class="why-example">' +
          '<span class="why-example-tag">' +
          esc(t("why.example" + n + "Tag")) +
          "</span>" +
          "<h4>" +
          esc(t("why.example" + n + "Title")) +
          "</h4>" +
          "<p>" +
          esc(t("why.example" + n + "Text")) +
          "</p>" +
          "</article>"
        );
      })
      .join("");

    var checkItems = [1, 2, 3, 4, 5, 6]
      .map(function (n) {
        return (
          '<label class="why-check-item">' +
          '<input type="checkbox" name="why-check-' +
          n +
          '" value="' +
          n +
          '">' +
          "<span>" +
          esc(t("why.checkQ" + n)) +
          "</span>" +
          "</label>"
        );
      })
      .join("");

    var selfCheck =
      '<div class="why-check" id="why-selfcheck">' +
      '<div class="why-check-head">' +
      '<span class="why-check-icon" aria-hidden="true">' +
      LP.icon("shield-check") +
      "</span>" +
      "<div>" +
      '<h4 class="why-check-title">' +
      esc(t("why.checkTitle")) +
      "</h4>" +
      '<p class="why-check-text">' +
      esc(t("why.checkText")) +
      "</p>" +
      "</div>" +
      "</div>" +
      '<div class="why-check-list">' +
      checkItems +
      "</div>" +
      '<div class="why-check-result">' +
      '<div class="why-check-meter" role="progressbar" aria-label="' +
      esc(t("why.checkMeterLabel")) +
      '" aria-valuemin="0" aria-valuemax="6" aria-valuenow="0">' +
      "<span></span>" +
      "</div>" +
      '<span class="why-check-score" aria-live="polite">' +
      esc(t("why.checkScore", { n: 0 })) +
      "</span>" +
      '<p class="why-check-verdict" aria-live="polite">' +
      esc(t("why.checkVerdictLow")) +
      "</p>" +
      "</div>" +
      "</div>";

    var closedBody =
      '<p class="why-lead">' +
      esc(t("why.closedLead")) +
      "</p>" +
      subhead("alert-circle", t("why.risksTitle")) +
      '<div class="why-risks">' +
      risks +
      "</div>" +
      subhead("calendar", t("why.examplesTitle")) +
      '<div class="why-examples">' +
      examples +
      "</div>" +
      '<aside class="why-callout" role="note">' +
      '<span class="why-callout-icon" aria-hidden="true">' +
      LP.icon("info") +
      "</span>" +
      "<div>" +
      "<strong>" +
      esc(t("why.balanceTitle")) +
      "</strong>" +
      "<p>" +
      esc(t("why.balanceText")) +
      "</p>" +
      "</div>" +
      "</aside>" +
      selfCheck;

    var closedSection = section(
      "closed-source",
      "lock",
      t("why.closedEyebrow"),
      t("why.closedTitle"),
      closedBody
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

    var families = [1, 2, 3, 4, 5]
      .map(function (n) {
        return (
          '<article class="why-family">' +
          "<h4>" +
          esc(t("why.family" + n + "Name")) +
          "</h4>" +
          '<span class="why-family-examples">' +
          esc(t("why.family" + n + "Examples")) +
          "</span>" +
          "<p>" +
          esc(t("why.family" + n + "Text")) +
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
      "<p>" +
      esc(t("why.linuxP3")) +
      "</p>" +
      "</div>" +
      subhead("layers", t("why.partsTitle")) +
      '<div class="why-parts">' +
      parts +
      "</div>" +
      subhead("grid-2x2", t("why.familiesTitle")) +
      '<div class="why-families">' +
      families +
      "</div>" +
      '<div class="why-actions">' +
      '<a class="btn btn-sm btn-secondary" href="' +
      LP.routes.href("distros", null, lang) +
      '">' +
      esc(t("why.familiesCta")) +
      LP.icon("arrow-right") +
      "</a>" +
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
        return benefitCard(
          item.icon,
          "why.publicCard" + item.n + "Title",
          "why.publicCard" + item.n + "Text"
        );
      })
      .join("");

    var principles = [1, 2, 3, 4, 5, 6]
      .map(function (n) {
        return (
          '<article class="why-principle">' +
          '<span class="why-principle-num" aria-hidden="true">' +
          esc("0" + n) +
          "</span>" +
          "<h4>" +
          esc(t("why.principle" + n + "Title")) +
          "</h4>" +
          "<p>" +
          esc(t("why.principle" + n + "Text")) +
          "</p>" +
          "</article>"
        );
      })
      .join("");

    var publicBody =
      '<a class="pardus-badge why-pardus-badge" href="' +
      LP.routes.href("distro", "pardus", lang) +
      '">' +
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
      "</div>" +
      subhead("list", t("why.principlesTitle")) +
      '<div class="why-principles">' +
      principles +
      "</div>";

    var publicSection = section(
      "public-sector",
      "globe",
      t("why.publicEyebrow"),
      t("why.publicTitle"),
      publicBody
    );

    var pardusFacts = [1, 2, 3, 4, 5, 6]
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
      '<a class="btn btn-sm btn-primary" href="' +
      LP.routes.href("distro", "pardus", lang) +
      '">' +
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
          LP.routes.href("distro", distro.id, lang) +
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

    var quickPicks = [
      { id: "linux-mint", n: 1 },
      { id: "mx-linux", n: 2 },
      { id: "bazzite", n: 3 },
      { id: "tails", n: 4 },
      { id: "debian", n: 5 },
      { id: "pardus", n: 6 }
    ]
      .map(function (item) {
        var distro = LP.data.distro(item.id);
        if (!distro) return "";
        return (
          '<a class="why-quick" href="' +
          LP.routes.href("distro", distro.id, lang) +
          '">' +
          LP.ui.distroMark(distro) +
          '<span class="why-quick-body">' +
          '<span class="why-quick-need">' +
          esc(t("why.quick" + item.n + "Need")) +
          "</span>" +
          '<strong class="why-quick-name">' +
          esc(distro.name) +
          "</strong>" +
          '<span class="why-quick-text">' +
          esc(t("why.quick" + item.n + "Text")) +
          "</span>" +
          "</span>" +
          LP.icon("arrow-right") +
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
      '<a class="btn btn-primary" href="' +
      LP.routes.href("distros", null, lang) +
      '">' +
      esc(t("why.chooseCta")) +
      LP.icon("arrow-right") +
      "</a>" +
      '<a class="btn btn-secondary" href="' +
      LP.routes.href("chooser", null, lang) +
      '">' +
      LP.icon("sparkles") +
      esc(t("why.chooserCta")) +
      "</a>" +
      "</div>" +
      subhead("zap", t("why.quickTitle")) +
      '<p class="why-lead">' +
      esc(t("why.quickLead")) +
      "</p>" +
      '<div class="why-quick-grid">' +
      quickPicks +
      "</div>";

    var chooseSection = section(
      "choosing",
      "layout-dashboard",
      t("why.chooseEyebrow"),
      t("why.chooseTitle"),
      chooseBody
    );

    var myths = [1, 2, 3, 4, 5, 6, 7]
      .map(function (n) {
        return (
          '<details class="why-faq">' +
          "<summary>" +
          "<span>" +
          esc(t("why.myth" + n + "Q")) +
          "</span>" +
          LP.icon("chevron-down") +
          "</summary>" +
          '<div class="why-faq-body">' +
          "<p>" +
          '<span class="why-faq-tag why-faq-tag-myth">' +
          esc(t("why.mythTag")) +
          "</span>" +
          esc(t("why.myth" + n + "Myth")) +
          "</p>" +
          "<p>" +
          '<span class="why-faq-tag why-faq-tag-fact">' +
          esc(t("why.factTag")) +
          "</span>" +
          esc(t("why.myth" + n + "Fact")) +
          "</p>" +
          "</div>" +
          "</details>"
        );
      })
      .join("");

    var mythsBody =
      '<p class="why-lead">' +
      esc(t("why.mythsLead")) +
      "</p>" +
      '<div class="why-faq-list">' +
      myths +
      "</div>";

    var mythsSection = section(
      "myths",
      "circle-help",
      t("why.mythsEyebrow"),
      t("why.mythsTitle"),
      mythsBody
    );

    var week = [
      { n: 1, apps: ["firefox"] },
      { n: 2, apps: ["libreoffice"] },
      { n: 3, apps: ["thunderbird", "signal-desktop", "element"] },
      { n: 4, apps: ["vlc", "audacity", "kdenlive"] },
      { n: 5, apps: ["gimp", "inkscape", "krita"] },
      { n: 6, apps: ["bitwarden", "keepassxc", "tor-browser"] },
      { n: 7, apps: ["nextcloud", "immich", "syncthing"] }
    ]
      .map(function (day) {
        var chips = day.apps
          .map(function (id) {
            var app = LP.data.app(id);
            if (!app) return "";
            return (
              '<a class="why-app-chip" href="' +
              LP.routes.href("app", app.id, lang) +
              '">' +
              esc(app.name) +
              LP.icon("arrow-up-right") +
              "</a>"
            );
          })
          .join("");
        return (
          '<article class="why-day">' +
          '<div class="why-day-head">' +
          '<span class="why-day-num" aria-hidden="true">' +
          esc("0" + day.n) +
          "</span>" +
          "<div>" +
          '<span class="why-day-label">' +
          esc(t("why.dayLabel", { n: day.n })) +
          "</span>" +
          "<h4>" +
          esc(t("why.day" + day.n + "Title")) +
          "</h4>" +
          "</div>" +
          "</div>" +
          "<p>" +
          esc(t("why.day" + day.n + "Text")) +
          "</p>" +
          '<div class="why-day-links">' +
          chips +
          "</div>" +
          "</article>"
        );
      })
      .join("");

    var everydayBody =
      '<p class="why-lead">' +
      esc(t("why.everydayLead")) +
      "</p>" +
      '<div class="why-week">' +
      week +
      "</div>" +
      '<p class="why-note">' +
      LP.icon("info") +
      "<span>" +
      esc(t("why.everydayNote")) +
      "</span></p>" +
      '<div class="why-actions">' +
      '<a class="btn btn-secondary" href="' +
      LP.routes.href("apps", null, lang) +
      '">' +
      esc(t("why.everydayCta")) +
      LP.icon("arrow-right") +
      "</a>" +
      "</div>";

    var everydaySection = section(
      "everyday",
      "calendar",
      t("why.everydayEyebrow"),
      t("why.everydayTitle"),
      everydayBody
    );

    var wayIcons = [
      "share-2",
      "bug",
      "languages",
      "file-text",
      "heart-pulse",
      "users"
    ];
    var ways = wayIcons
      .map(function (icon, index) {
        var n = index + 1;
        return benefitCard(
          icon,
          "why.way" + n + "Title",
          "why.way" + n + "Text"
        );
      })
      .join("");

    var contributeBody =
      '<p class="why-lead">' +
      esc(t("why.contributeLead")) +
      "</p>" +
      '<div class="why-benefits">' +
      ways +
      "</div>" +
      '<div class="why-actions">' +
      '<a class="btn btn-secondary" href="' +
      LP.routes.href("developers", null, lang) +
      '">' +
      LP.icon("users") +
      esc(t("why.contributeCta")) +
      "</a>" +
      "</div>";

    var contributeSection = section(
      "contribute",
      "users",
      t("why.contributeEyebrow"),
      t("why.contributeTitle"),
      contributeBody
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
      '<a class="btn btn-primary" href="' +
      LP.routes.href("categories", null, lang) +
      '">' +
      esc(t("why.ctaPrimary")) +
      LP.icon("arrow-right") +
      "</a>" +
      '<a class="btn btn-secondary" href="' +
      LP.routes.href("chooser", null, lang) +
      '">' +
      LP.icon("sparkles") +
      esc(t("why.ctaSecondary")) +
      "</a>" +
      '<a class="btn btn-secondary" href="' +
      LP.routes.href("search", null, lang) +
      '">' +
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

    var faqs = [1, 2, 3, 4, 5, 6]
      .map(function (n) {
        return (
          '<details class="why-faq">' +
          "<summary>" +
          "<span>" +
          esc(t("why.faq" + n + "Q")) +
          "</span>" +
          LP.icon("chevron-down") +
          "</summary>" +
          '<div class="why-faq-body">' +
          "<p>" +
          esc(t("why.faq" + n + "A")) +
          "</p>" +
          "</div>" +
          "</details>"
        );
      })
      .join("");

    var faqBody =
      '<p class="why-lead">' +
      esc(t("why.faqLead")) +
      "</p>" +
      '<div class="why-faq-list">' +
      faqs +
      "</div>";

    var faqSection = section(
      "faq",
      "message-square",
      t("why.faqEyebrow"),
      t("why.faqTitle"),
      faqBody
    );

    var tocLinks = tocItems
      .map(function (item) {
        return '<a href="#' + item.id + '">' + esc(item.label) + "</a>";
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
      tocLinks +
      "</nav>" +
      "</div>" +
      '<div class="note-card why-side-card">' +
      "<strong>" +
      esc(t("why.asideQuickTitle")) +
      "</strong>" +
      '<ul class="why-side-links">' +
      '<li><a href="' +
      LP.routes.href("chooser", null, lang) +
      '">' +
      esc(t("why.asideQuickChooser")) +
      "</a></li>" +
      '<li><a href="' +
      LP.routes.href("apps", null, lang) +
      '">' +
      esc(t("why.asideQuickApps")) +
      "</a></li>" +
      '<li><a href="' +
      LP.routes.href("distros", null, lang) +
      '">' +
      esc(t("why.asideQuickDistros")) +
      "</a></li>" +
      "</ul>" +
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
      '<a class="btn btn-primary" href="' +
      LP.routes.href("categories", null, lang) +
      '">' +
      esc(t("why.ctaPrimary")) +
      LP.icon("arrow-right") +
      "</a>" +
      '<a class="btn btn-secondary" href="' +
      LP.routes.href("chooser", null, lang) +
      '">' +
      LP.icon("sparkles") +
      esc(t("why.ctaSecondary")) +
      "</a>" +
      "</div>" +
      "</div>" +
      "</div>";

    return (
      head +
      jumpNav +
      '<div class="container">' +
      '<div class="why-layout">' +
      '<div class="why-main">' +
      openSection +
      whySection +
      closedSection +
      publicSection +
      linuxSection +
      pardusSection +
      chooseSection +
      mythsSection +
      everydaySection +
      contributeSection +
      startSection +
      faqSection +
      "</div>" +
      aside +
      "</div>" +
      "</div>" +
      cta
    );
  }

  function wire() {
    var root = document.getElementById("why-selfcheck");
    if (!root) return;
    var boxes = root.querySelectorAll('input[type="checkbox"]');
    if (!boxes.length) return;
    var meter = root.querySelector(".why-check-meter");
    var fill = meter ? meter.querySelector("span") : null;
    var score = root.querySelector(".why-check-score");
    var verdict = root.querySelector(".why-check-verdict");

    function update() {
      var count = 0;
      for (var i = 0; i < boxes.length; i++) {
        if (boxes[i].checked) count++;
      }
      if (score) score.textContent = LP.ui.t("why.checkScore", { n: count });
      if (meter) meter.setAttribute("aria-valuenow", String(count));
      if (fill) {
        fill.style.width = Math.round((count / boxes.length) * 100) + "%";
      }
      if (verdict) {
        var key =
          count <= 2
            ? "why.checkVerdictLow"
            : count <= 4
              ? "why.checkVerdictMid"
              : "why.checkVerdictHigh";
        verdict.textContent = LP.ui.t(key);
      }
    }

    for (var j = 0; j < boxes.length; j++) {
      boxes[j].addEventListener("change", update);
    }
  }

  return { render: render, wire: wire };
})();
