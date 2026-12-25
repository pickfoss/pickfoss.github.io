window.LP = window.LP || {};
LP.pages = LP.pages || {};

LP.pages.categories = {
  render: function () {
    var t = LP.ui.t;
    var categories = LP.data.categories;

    var breadcrumb = LP.ui.breadcrumb([
      { label: t("common.homeLabel"), href: LP.routes.href("home", null, LP.i18n.lang) },
      { label: t("nav.categories") }
    ]);

    var head = LP.ui.pageHead({
      breadcrumb: breadcrumb,
      icon: "grid-2x2",
      title: t("categories.title"),
      lead: t("categories.lead"),
      meta: [
        t("categories.countLabel", {
          c: categories.length,
          a: LP.data.totalApps()
        })
      ]
    });

    var body = categories.length
      ? '<div class="category-grid">' +
        categories.map(LP.ui.categoryCard).join("") +
        "</div>"
      : LP.ui.emptyState({
          icon: "grid-2x2",
          title: t("categories.emptyTitle"),
          text: t("categories.emptyText")
        });

    return (
      '<div class="container">' +
      head +
      "</div>" +
      '<div class="container page-body">' +
      body +
      "</div>"
    );
  }
};
