window.LP = window.LP || {};
LP.pages = LP.pages || {};

LP.pages.articles = (function () {
  "use strict";

  function render() {
    var t = LP.ui.t;
    var esc = LP.ui.esc;
    var all = LP.data.sortedArticles();

    var meta = [
      t("articles.metaCount", { n: all.length }),
      t("articles.metaLevel")
    ];

    var head = LP.ui.pageHead({
      breadcrumb: LP.ui.breadcrumb([
        { label: t("common.homeLabel"), href: LP.routes.href("home", null, LP.i18n.lang) },
        { label: t("nav.articles") }
      ]),
      icon: "book-open",
      title: t("articles.title"),
      lead: t("articles.lead"),
      meta: meta
    });

    var body = "";

    if (!all.length) {
      body =
        '<div class="articles-empty">' +
        LP.ui.emptyState({
          icon: "book-open",
          title: t("articles.emptyTitle"),
          text: t("articles.emptyText")
        }) +
        "</div>";
    } else {
      body =
        '<div class="article-grid">' +
        all
          .map(function (article) {
            return LP.ui.articleCard(article);
          })
          .join("") +
        "</div>";
    }

    var cta =
      '<div class="cta-band cta-band-flush articles-cta">' +
      "<div>" +
      "<h2>" +
      esc(t("articles.ctaTitle")) +
      "</h2>" +
      "<p>" +
      esc(t("articles.ctaText")) +
      "</p>" +
      "</div>" +
      '<div class="articles-cta-actions">' +
      '<a class="btn btn-primary" href="' + LP.routes.href("search", null, LP.i18n.lang) + '">' +
      LP.icon("search") +
      esc(t("articles.ctaApps")) +
      "</a>" +
      '<a class="btn btn-secondary" href="' + LP.routes.href("distros", null, LP.i18n.lang) + '">' +
      LP.icon("layers") +
      esc(t("articles.ctaDistros")) +
      "</a>" +
      "</div>" +
      "</div>";

    return (
      '<div class="container">' +
      head +
      "</div>" +
      '<div class="container page-body articles-page">' +
      body +
      cta +
      "</div>"
    );
  }

  return {
    render: render,
    meta: function () {
      return {
        title: LP.i18n.t("meta.articles.title"),
        description: LP.i18n.t("meta.articles.description")
      };
    }
  };
})();
