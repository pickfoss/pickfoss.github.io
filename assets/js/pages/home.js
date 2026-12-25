window.LP = window.LP || {};
LP.pages = LP.pages || {};

LP.pages.home = {
  render: function () {
    var t = LP.ui.t;
    var esc = LP.ui.esc;
    var categories = LP.data.categories;
    var featured = LP.data.featured();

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
      '<div class="terminal">' +
      '<div class="terminal-bar">' +
      '<span class="terminal-dot"></span><span class="terminal-dot"></span><span class="terminal-dot"></span>' +
      '<span class="terminal-name">' +
      esc(t("home.terminalName")) +
      "</span>" +
      "</div>" +
      '<div class="terminal-body">' +
      '<span class="line note">' +
      esc(t("home.terminalComment")) +
      "</span>" +
      '<span class="line"><span class="prompt">$ </span><span class="cmd">' +
      esc(t("home.terminalInstall")) +
      "</span></span>" +
      '<span class="line note">' +
      esc(t("home.terminalNote")) +
      "</span>" +
      "</div>" +
      "</div>" +
      '<a class="pardus-badge pardus-badge-hero" href="' + LP.routes.href("distro", "pardus", LP.i18n.lang) + '">' +
      '<span class="pardus-badge-logo">' +
      '<img src="/assets/img/distros/pardus.svg" alt="" loading="lazy">' +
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
      '<a class="section-link" href="' + LP.routes.href("categories", null, LP.i18n.lang) + '">' +
      esc(t("home.allCategories")) +
      LP.icon("arrow-right") +
      "</a>" +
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
      '<a class="section-link" href="' + LP.routes.href("categories", null, LP.i18n.lang) + '">' +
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
      categorySection +
      featuredSection +
      guidesSection +
      principleSection +
      ctaSection
    );
  }
};
