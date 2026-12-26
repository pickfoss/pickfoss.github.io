window.LP = window.LP || {};
LP.pages = LP.pages || {};

LP.pages.developers = {
  render: function () {
    var t = LP.ui.t;
    var esc = LP.ui.esc;
    var developers = LP.data.developers;

    var head = LP.ui.pageHead({
      breadcrumb: LP.ui.breadcrumb([
        { label: t("common.homeLabel"), href: LP.routes.href("home", null, LP.i18n.lang) },
        { label: t("nav.developers") }
      ]),
      icon: "users",
      title: t("developers.title"),
      lead: t("developers.lead"),
      meta: [t("developers.countLabel", { n: developers.length })]
    });

    var cards = developers
      .map(function (dev, index) {
        var role = dev.role ? LP.ui.pick(dev.role) : t("developers.role");
        return (
          '<article class="dev-card' +
          (dev.featured ? " dev-card-featured" : "") +
          '">' +
          '<span class="dev-index" aria-hidden="true">' +
          esc("0" + (index + 1)) +
          "</span>" +
          '<div class="dev-avatar" aria-hidden="true">' +
          esc(dev.initials || LP.ui.initials(dev.name)) +
          "</div>" +
          '<h2 class="dev-name">' +
          esc(dev.name) +
          "</h2>" +
          '<p class="dev-role">' +
          esc(role) +
          "</p>" +
          "</article>"
        );
      })
      .join("");

    return (
      '<div class="container">' +
      head +
      "</div>" +
      '<div class="container">' +
      '<div class="dev-grid">' +
      cards +
      "</div>" +
      "</div>"
    );
  }
};
