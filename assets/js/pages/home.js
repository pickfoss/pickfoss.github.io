window.LP = window.LP || {};
LP.pages = LP.pages || {};

LP.pages.home = {
  render: function () {
    var t = LP.ui.t;
    var esc = LP.ui.esc;
    var categories = LP.data.categories;
    var featured = LP.data.featured();
    var distroCount = (LP.data.distros || []).length;
    var romCount = (LP.data.mobileRoms || []).length;
    var deviceCount = (LP.data.mobileDevices || []).length;
    var brandCount = (LP.data.mobileBrands || []).length;
    var mobileAppCount = (LP.data.mobileApps || []).length;
    var appCount = LP.data.totalApps();
    var phoneApps = (LP.data.featuredMobileApps
      ? LP.data.featuredMobileApps()
      : []
    )
      .filter(function (app) {
        return app.icon;
      })
      .slice(0, 6)
      .map(function (app) {
        return (
          '<span class="hero-scene-phone-app"><img src="' +
          esc(app.icon) +
          '" alt="" loading="eager" decoding="async" width="32" height="32"></span>'
        );
      })
      .join("");
    var sceneDistros = [
      "pardus",
      "linux-mint",
      "arch",
      "fedora",
      "debian",
      "ubuntu"
    ]
      .map(function (id) {
        return (
          '<span class="hero-scene-distro"><img src="/assets/img/distros/' +
          id +
          '.svg" alt="" loading="eager" decoding="async" width="24" height="24"></span>'
        );
      })
      .join("");
    var sceneCode = [
      ['<span class="c-key">const</span> <span class="c-var">pickfoss</span> = {', 0],
      ['  <span class="c-prop">apps</span>: <span class="c-num">' + appCount + '</span>,', 0],
      ['  <span class="c-prop">distros</span>: <span class="c-num">' + distroCount + '</span>,', 0],
      ['  <span class="c-prop">roms</span>: <span class="c-num">' + romCount + '</span>,', 0],
      ['  <span class="c-prop">openSource</span>: <span class="c-key">true</span>', 0],
      ['};', 0]
    ]
      .map(function (line, index) {
        return (
          '<span class="hero-scene-code-line"><span class="hero-scene-ln">' +
          (index + 1) +
          '</span><span class="hero-scene-code-text">' +
          line[0] +
          "</span></span>"
        );
      })
      .join("");

    var stats = [
      { value: String(categories.length), label: t("home.statCategories") },
      { value: String(LP.data.totalApps()), label: t("home.statApps") },
      { value: String((LP.data.distros || []).length), label: t("home.statDistros") },
      { value: t("home.statOpenSourceValue"), label: t("home.statOpenSource") }
    ]
      .map(function (stat) {
        return (
          '<div class="hero-stat">' +
          '<div class="stat-value">' +
          esc(stat.value) +
          "</div>" +
          '<div class="stat-label">' +
          esc(stat.label) +
          "</div></div>"
        );
      })
      .join("");

    var hero =
      '<section class="hero">' +
      '<div class="container">' +
      '<div class="hero-grid">' +
      '<div class="hero-copy">' +
      '<span class="eyebrow">' +
      esc(t("home.eyebrow")) +
      "</span>" +
      '<h1 class="hero-title">' +
      esc(t("home.title")) +
      "</h1>" +
      '<p class="hero-lead">' +
      esc(t("home.lead")) +
      "</p>" +
      '<div class="hero-actions">' +
      '<a class="btn btn-primary" href="' + LP.routes.href("categories", null, LP.i18n.lang) + '">' +
      esc(t("home.primaryCta")) +
      LP.icon("arrow-right") +
      "</a>" +
      '<a class="btn btn-secondary" href="' + LP.routes.href("why", null, LP.i18n.lang) + '#public-sector">' +
      esc(t("home.secondaryCta")) +
      "</a>" +
      "</div>" +
      '<div class="hero-stats">' +
      stats +
      "</div>" +
      "</div>" +
      '<div class="hero-side">' +
      '<div class="hero-scene-wrap">' +
      '<div class="hero-scene" aria-hidden="true">' +
      '<span class="hero-scene-glow hero-scene-glow-a"></span>' +
      '<span class="hero-scene-glow hero-scene-glow-b"></span>' +
      '<div class="hero-scene-monitor">' +
      '<div class="hero-scene-monitor-screen">' +
      '<div class="hero-scene-editor-bar">' +
      '<span class="hero-scene-lights"><i></i><i></i><i></i></span>' +
      '<span class="hero-scene-editor-app">' +
      '<img class="hero-scene-editor-logo" src="/assets/img/apps/vscodium.webp" alt="" loading="eager" decoding="async" width="18" height="18">' +
      "<span>VSCodium</span>" +
      "</span>" +
      '<span class="hero-scene-editor-file">pickfoss.config.js</span>' +
      "</div>" +
      '<div class="hero-scene-editor">' +
      '<div class="hero-scene-tabs"><span class="is-active">pickfoss.config.js</span><span>README.md</span></div>' +
      '<div class="hero-scene-code">' +
      sceneCode +
      "</div>" +
      '<div class="hero-scene-status"><span>main*</span><span>UTF-8 · LF</span></div>' +
      "</div>" +
      "</div>" +
      '<span class="hero-scene-monitor-neck"></span>' +
      '<span class="hero-scene-monitor-base"></span>' +
      "</div>" +
      '<div class="hero-scene-laptop">' +
      '<div class="hero-scene-laptop-screen">' +
      '<div class="hero-scene-laptop-bar">' +
      '<span class="hero-scene-laptop-dots"><i></i><i></i><i></i></span>' +
      '<span class="hero-scene-laptop-title">' +
      LP.icon("terminal") +
      "<span>" +
      esc(t("home.sceneDistros", { n: distroCount })) +
      "</span></span>" +
      "</div>" +
      '<div class="hero-scene-laptop-grid">' +
      sceneDistros +
      "</div>" +
      "</div>" +
      '<span class="hero-scene-laptop-base"></span>' +
      "</div>" +
      '<div class="hero-scene-phone">' +
      '<div class="hero-scene-phone-screen">' +
      '<span class="hero-scene-phone-widget">' +
      '<span class="hero-scene-phone-widget-icon">' +
      LP.icon("sparkles") +
      "</span>" +
      '<span class="hero-scene-phone-widget-copy"><strong>PickFOSS</strong><span>' +
      esc(t("home.sceneApps", { n: appCount })) +
      "</span></span>" +
      "</span>" +
      '<div class="hero-scene-phone-apps">' +
      phoneApps +
      "</div>" +
      "</div>" +
      "</div>" +
      '<span class="hero-scene-roms">' +
      '<img src="/assets/img/mobile/roms/lineageos/logo.webp" alt="" loading="eager" decoding="async" width="28" height="28">' +
      '<img src="/assets/img/mobile/roms/grapheneos/logo.webp" alt="" loading="eager" decoding="async" width="28" height="28">' +
      "<span>" +
      esc(t("home.sceneRoms", { n: romCount })) +
      "</span>" +
      "</span>" +
      '<span class="hero-scene-open">' +
      LP.icon("shield-check") +
      "<span>" +
      esc(t("home.sceneOpen")) +
      "</span>" +
      "</span>" +
      "</div>" +
      '<a class="pardus-badge pardus-badge-hero" href="' + LP.routes.href("distro", "pardus", LP.i18n.lang) + '">' +
      '<span class="pardus-badge-logo">' +
      '<img src="/assets/img/distros/pardus.svg" alt="" loading="eager">' +
      "</span>" +
      '<span class="pardus-badge-copy">' +
      "<strong>" +
      esc(t("home.pardusBadgeTitle")) +
      "</strong>" +
      "<span>" +
      esc(t("home.pardusBadgeText")) +
      "</span>" +
      "</span>" +
      LP.icon("arrow-right") +
      "</a>" +
      "</div>" +
      "</div>" +
      "</div>" +
      "</div>" +
      "</section>";

    var tools = [
      {
        icon: "layers",
        tone: "teal",
        title: t("home.toolDistrosTitle"),
        text: t("home.toolDistrosText"),
        cta: t("home.toolDistrosCta"),
        href: LP.routes.href("distros", null, LP.i18n.lang)
      },
      {
        icon: "sparkles",
        tone: "amber",
        title: t("home.toolChooserTitle"),
        text: t("home.toolChooserText"),
        cta: t("home.toolChooserCta"),
        href: LP.routes.href("chooser", null, LP.i18n.lang)
      },
      {
        icon: "search",
        tone: "ink",
        title: t("home.toolSearchTitle"),
        text: t("home.toolSearchText"),
        cta: t("home.toolSearchCta"),
        href: LP.routes.href("search", null, LP.i18n.lang)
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
      '<section class="section tools-section" id="tools">' +
      '<div class="container">' +
      '<div class="section-head tools-head">' +
      "<div>" +
      '<span class="eyebrow">' +
      esc(t("home.toolsEyebrow")) +
      "</span>" +
      '<h2 class="section-title tools-title">' +
      esc(t("home.toolsTitle")) +
      "</h2>" +
      '<p class="section-lead">' +
      esc(t("home.toolsLead")) +
      "</p>" +
      "</div>" +
      "</div>" +
      '<div class="tool-grid">' +
      tools +
      "</div>" +
      "</div>" +
      "</section>";

    var useCasesSection =
      '<section class="section uc-promo-section" id="use-cases" aria-labelledby="home-usecases-title">' +
      '<div class="container">' +
      '<div class="uc-promo">' +
      '<div class="uc-promo-copy">' +
      '<span class="eyebrow uc-promo-eyebrow">' +
      LP.icon("book-open") +
      esc(t("home.useCasesEyebrow")) +
      "</span>" +
      '<h2 class="uc-promo-title" id="home-usecases-title">' +
      esc(t("home.useCasesTitle")) +
      "</h2>" +
      '<p class="uc-promo-text">' +
      esc(t("home.useCasesText")) +
      "</p>" +
      '<p class="uc-promo-hint">' +
      LP.icon("info") +
      "<span>" +
      esc(t("home.useCasesHint")) +
      "</span></p>" +
      '<div class="uc-promo-actions">' +
      '<a class="btn btn-primary" href="' +
      LP.routes.href("usecases", null, LP.i18n.lang) +
      '">' +
      LP.icon("briefcase") +
      esc(t("home.useCasesCta")) +
      LP.icon("arrow-right") +
      "</a>" +
      '<a class="btn btn-secondary" href="' +
      LP.routes.href("articles", null, LP.i18n.lang) +
      '">' +
      LP.icon("book-open") +
      esc(t("home.useCasesGuides")) +
      "</a>" +
      "</div>" +
      '<div class="uc-promo-links">' +
      '<a href="' +
      LP.routes.href("why", null, LP.i18n.lang) +
      '">' +
      LP.icon("sparkles") +
      esc(t("home.useCasesWhy")) +
      "</a>" +
      '<a href="' +
      LP.routes.href("distros", null, LP.i18n.lang) +
      '">' +
      LP.icon("layers") +
      esc(t("home.useCasesDistros")) +
      "</a>" +
      '<a href="' +
      LP.routes.href("chooser", null, LP.i18n.lang) +
      '">' +
      LP.icon("sparkles") +
      esc(t("nav.chooser")) +
      "</a>" +
      '<span class="uc-promo-badge">' +
      LP.icon("book-open") +
      esc(t("home.useCasesBadge", { n: 32, g: LP.data.articles.length })) +
      "</span>" +
      "</div>" +
      "</div>" +
      '<div class="uc-promo-art" aria-hidden="true">' +
      '<span class="uc-promo-glow uc-promo-glow-a"></span>' +
      '<span class="uc-promo-glow uc-promo-glow-b"></span>' +
      '<div class="uc-promo-laptop">' +
      '<span class="uc-promo-laptop-bar"><i></i><i></i><i></i></span>' +
      '<span class="uc-promo-laptop-row">' +
      '<span class="uc-promo-app">' +
      LP.icon("briefcase") +
      '<span>' +
      esc(t("home.useCasesStep1")) +
      '</span></span>' +
      '<span class="uc-promo-app">' +
      LP.icon("monitor") +
      '<span>' +
      esc(t("home.useCasesStep2")) +
      '</span></span>' +
      '<span class="uc-promo-app">' +
      LP.icon("book-open") +
      '<span>' +
      esc(t("home.useCasesStep3")) +
      '</span></span>' +
      '</span>' +
      '<span class="uc-promo-laptop-lines"><i></i><i></i><i class="is-short"></i></span>' +
      '</div>' +
      '<span class="uc-promo-book uc-promo-book-a"></span>' +
      '<span class="uc-promo-book uc-promo-book-b"></span>' +
      '<span class="uc-promo-pencil"></span>' +
      '<span class="uc-promo-chip uc-promo-chip-a">' +
      LP.icon("book-open") +
      esc(t("home.useCasesEyebrow")) +
      '</span>' +
      '<span class="uc-promo-chip uc-promo-chip-b">' +
      LP.icon("check") +
      esc(t("home.useCasesReady")) +
      '</span>' +
      "</div>" +
      "</div>" +
      "</div>" +
      "</section>";

    var categorySection =
      '<section class="section" id="categories">' +
      '<div class="container">' +
      '<div class="section-head">' +
      "<div>" +
      '<h2 class="section-title">' +
      esc(t("home.categoriesTitle")) +
      "</h2>" +
      '<p class="section-lead">' +
      esc(t("home.categoriesLead")) +
      "</p>" +
      "</div>" +
      '<div class="section-links">' +
      '<a class="section-link" href="' + LP.routes.href("apps", null, LP.i18n.lang) + '">' +
      esc(t("home.appsCatalogLink", { n: appCount })) +
      LP.icon("arrow-right") +
      "</a>" +
      '<a class="section-link" href="' + LP.routes.href("categories", null, LP.i18n.lang) + '">' +
      esc(t("home.allCategories")) +
      LP.icon("arrow-right") +
      "</a>" +
      "</div>" +
      "</div>" +
      '<div class="category-grid">' +
      categories.map(LP.ui.categoryCard).join("") +
      "</div>" +
      "</div>" +
      "</section>";

    var whyCallout =
      '<section class="why-promo-section" aria-labelledby="why-promo-title">' +
      '<div class="container">' +
      '<a class="why-promo" href="' + LP.routes.href("why", null, LP.i18n.lang) + '">' +
      '<span class="why-promo-icon" aria-hidden="true">' +
      LP.icon("sparkles") +
      "</span>" +
      '<span class="why-promo-body">' +
      '<span class="why-promo-eyebrow">' +
      esc(t("home.whyCalloutEyebrow")) +
      "</span>" +
      '<h2 class="why-promo-title" id="why-promo-title">' +
      esc(t("home.whyCalloutTitle")) +
      "</h2>" +
      '<span class="why-promo-text">' +
      esc(t("home.whyCalloutText")) +
      "</span>" +
      "</span>" +
      '<span class="why-promo-cta">' +
      esc(t("home.whyCalloutCta")) +
      LP.icon("arrow-right") +
      "</span>" +
      "</a>" +
      "</div>" +
      "</section>";

    var featuredSection =
      '<section class="section" id="featured">' +
      '<div class="container">' +
      '<div class="section-head">' +
      "<div>" +
      '<h2 class="section-title">' +
      esc(t("home.featuredTitle")) +
      "</h2>" +
      '<p class="section-lead">' +
      esc(t("home.featuredLead")) +
      "</p>" +
      "</div>" +
      '<a class="section-link" href="' + LP.routes.href("apps", null, LP.i18n.lang) + '">' +
      esc(t("home.viewAll")) +
      LP.icon("arrow-right") +
      "</a>" +
      "</div>" +
      '<div class="featured-grid">' +
      featured.map(LP.ui.appRow).join("") +
      "</div>" +
      "</div>" +
      "</section>";

    var pinnedGuides = LP.data.pinnedArticles();
    var guide = pinnedGuides[0] || LP.data.sortedArticles()[0] || null;
    var guideCount = LP.data.articles.length;

    var guidesSection =
      '<section class="section guides-section" id="guides" aria-labelledby="guides-title">' +
      '<div class="container">' +
      '<div class="guides-panel' +
      (guide ? "" : " guides-panel-solo") +
      '">' +
      '<div class="guides-intro">' +
      '<span class="eyebrow guides-eyebrow">' +
      LP.icon("book-open") +
      esc(t("home.guidesEyebrow")) +
      "</span>" +
      '<h2 class="guides-title" id="guides-title">' +
      esc(t("home.guidesTitle")) +
      "</h2>" +
      '<p class="guides-lead">' +
      esc(t("home.guidesLead")) +
      "</p>" +
      '<div class="guides-actions">' +
      '<a class="btn btn-primary" href="' + LP.routes.href("articles", null, LP.i18n.lang) + '">' +
      esc(t("home.guidesCta")) +
      LP.icon("arrow-right") +
      "</a>" +
      (guideCount
        ? '<a class="guides-count-link" href="' + LP.routes.href("articles", null, LP.i18n.lang) + '">' +
          LP.icon("book-open") +
          esc(t("home.guidesCount", { n: guideCount })) +
          "</a>"
        : "") +
      "</div>" +
      "</div>" +
      (guide
        ? '<div class="guides-feature">' +
          LP.ui.articleCard(guide, {
            featured: true,
            cta: t("home.guidesRead")
          }) +
          "</div>"
        : "") +
      "</div>" +
      "</div>" +
      "</section>";

    var mobileTools = [
      {
        icon: "layers",
        tone: "teal",
        title: t("home.toolRomsTitle"),
        text: t("home.toolRomsText", { r: romCount }),
        cta: t("home.toolRomsCta"),
        href: LP.routes.href("mobileroms", null, LP.i18n.lang)
      },
      {
        icon: "smartphone",
        tone: "amber",
        title: t("home.toolPhonesTitle"),
        text: t("home.toolPhonesText", { d: deviceCount, b: brandCount }),
        cta: t("home.toolPhonesCta"),
        href: LP.routes.href("mobiledevices", null, LP.i18n.lang)
      },
      {
        icon: "sparkles",
        tone: "ink",
        title: t("home.toolRomChooserTitle"),
        text: t("home.toolRomChooserText"),
        cta: t("home.toolRomChooserCta"),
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

    var mobileSection =
      '<section class="section mobile-promo-section" id="mobile" aria-labelledby="home-mobile-title">' +
      '<div class="container">' +
      '<div class="section-head mobile-promo-head">' +
      "<div>" +
      '<span class="eyebrow mobile-promo-eyebrow">' +
      LP.icon("smartphone") +
      esc(t("home.mobileEyebrow")) +
      "</span>" +
      '<h2 class="section-title" id="home-mobile-title">' +
      esc(t("home.mobileTitle")) +
      "</h2>" +
      '<p class="section-lead">' +
      esc(t("home.mobileLead", { r: romCount, d: deviceCount, a: mobileAppCount })) +
      "</p>" +
      "</div>" +
      '<div class="section-links">' +
      '<a class="section-link" href="' + LP.routes.href("mobileapps", null, LP.i18n.lang) + '">' +
      esc(t("home.mobileAppsLink", { n: mobileAppCount })) +
      LP.icon("arrow-right") +
      "</a>" +
      '<a class="section-link" href="' + LP.routes.href("mobile", null, LP.i18n.lang) + '">' +
      esc(t("home.mobileAll")) +
      LP.icon("arrow-right") +
      "</a>" +
      "</div>" +
      "</div>" +
      '<div class="tool-grid">' +
      mobileTools +
      "</div>" +
      "</div>" +
      "</section>";

    var principles = [
      { icon: "package", title: t("home.principle1Title"), text: t("home.principle1Text") },
      { icon: "monitor", title: t("home.principle2Title"), text: t("home.principle2Text") },
      { icon: "code-xml", title: t("home.principle3Title"), text: t("home.principle3Text") }
    ]
      .map(function (item) {
        return (
          '<article class="principle">' +
          '<span class="principle-icon">' +
          LP.icon(item.icon) +
          "</span>" +
          '<h3 class="principle-title">' +
          esc(item.title) +
          "</h3>" +
          '<p class="principle-text">' +
          esc(item.text) +
          "</p>" +
          "</article>"
        );
      })
      .join("");

    var principleSection =
      '<section class="section" id="principles">' +
      '<div class="container">' +
      '<div class="section-head">' +
      "<div>" +
      '<h2 class="section-title">' +
      esc(t("home.principlesTitle")) +
      "</h2>" +
      "</div>" +
      "</div>" +
      '<div class="principle-grid">' +
      principles +
      "</div>" +
      "</div>" +
      "</section>";

    var ctaSection =
      '<section class="section">' +
      '<div class="container">' +
      '<div class="cta-band cta-band-flush">' +
      "<div>" +
      "<h2>" +
      esc(t("home.ctaTitle")) +
      "</h2>" +
      "<p>" +
      esc(t("home.ctaText")) +
      "</p>" +
      "</div>" +
      '<a class="btn btn-secondary" href="' + LP.routes.href("why", null, LP.i18n.lang) + '">' +
      esc(t("home.ctaButton")) +
      LP.icon("arrow-right") +
      "</a>" +
      "</div>" +
      "</div>" +
      "</section>";

    return (
      hero +
      whyCallout +
      toolsSection +
      useCasesSection +
      categorySection +
      featuredSection +
      guidesSection +
      mobileSection +
      principleSection +
      ctaSection
    );
  }
};
