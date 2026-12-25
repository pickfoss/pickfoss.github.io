window.LP = window.LP || {};
LP.pages = LP.pages || {};

LP.pages.notfound = {
  render: function () {
    var t = LP.ui.t;
    var esc = LP.ui.esc;

    return (
      '<div class="container">' +
      '<section class="notfound">' +
      '<div class="notfound-inner">' +
      '<span class="notfound-code">' +
      esc(t("notfound.code")) +
      "</span>" +
      '<h1 class="notfound-title">' +
      esc(t("notfound.title")) +
      "</h1>" +
      '<p class="notfound-text">' +
      esc(t("notfound.text")) +
      "</p>" +
      '<a class="btn btn-primary" href="' + LP.routes.href("home", null, LP.i18n.lang) + '">' +
      LP.icon("home") +
      esc(t("notfound.button")) +
      "</a>" +
      "</div>" +
      "</section>" +
      "</div>"
    );
  }
};
