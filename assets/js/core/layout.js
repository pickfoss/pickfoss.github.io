window.LP = window.LP || {};

LP.layout = (function () {
  "use strict";

  var NAV = [
    { page: "categories", href: "categories.html", key: "nav.categories" },
    { page: "why", href: "why.html", key: "nav.why" },
    { page: "distros", href: "distros.html", key: "nav.distros" },
    { page: "chooser", href: "chooser.html", key: "nav.chooser" },
    { page: "search", href: "app-search.html", key: "nav.search" },
    { page: "articles", href: "articles.html", key: "nav.articles" },
    { page: "mobile", href: "mobile.html", key: "nav.mobile" },
    { page: "about", href: "about.html", key: "nav.about" }
  ];

  var logo =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" ' +
    'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<path d="M4 7l4.5 5L4 17"></path><path d="M12 17h8"></path></svg>';

  function activePage(page) {
    if (page === "category" || page === "app" || page === "categories") {
      return "categories";
    }
    if (page === "distro" || page === "distroinstall") {
      return "distros";
    }
    if (page === "article") {
      return "articles";
    }
    if (
      page === "mobile" ||
      page === "mobileroms" ||
      page === "mobilerom" ||
      page === "mobiledevices" ||
      page === "mobiledevice" ||
      page === "mobileapps" ||
      page === "mobileapp" ||
      page === "mobilechooser" ||
      page === "mobilecredits"
    ) {
      return "mobile";
    }
    return page;
  }

  function navItems(page, mobile) {
    return NAV.map(function (item) {
      var current = activePage(page) === item.page;
      return (
        '<a class="' +
        (mobile ? "" : "nav-link") +
        '" href="' +
        LP.routes.href(item.page, null, LP.i18n.lang) +
        '"' +
        (current ? ' aria-current="page"' : "") +
        ">" +
        LP.ui.esc(LP.i18n.t(item.key)) +
        "</a>"
      );
    }).join("");
  }

  function brand() {
    return (
      '<a class="brand" href="' +
      LP.routes.href("home", null, LP.i18n.lang) +
      '" aria-label="' +
      LP.ui.esc(LP.i18n.t("common.home")) +
      '">' +
      '<span class="brand-box">' +
      logo +
      "</span>" +
      '<span class="brand-name">Pick<span>FOSS</span></span>' +
      "</a>"
    );
  }

  function header(page) {
    var lang = LP.i18n.lang;
    var themeLabel =
      LP.theme.current === "dark"
        ? LP.i18n.t("common.themeToLight")
        : LP.i18n.t("common.themeToDark");

    return (
      '<div class="container header-inner">' +
      brand() +
      '<nav class="main-nav" aria-label="' +
      LP.ui.esc(LP.i18n.t("nav.primary")) +
      '">' +
      navItems(page, false) +
      "</nav>" +
      '<div class="header-actions">' +
      '<div class="lang-switch" role="group" aria-label="' +
      LP.ui.esc(LP.i18n.t("common.language")) +
      '">' +
      '<button type="button" data-lang="tr" aria-pressed="' +
      (lang === "tr") +
      '">TR</button>' +
      '<button type="button" data-lang="en" aria-pressed="' +
      (lang === "en") +
      '">EN</button>' +
      "</div>" +
      '<button type="button" class="icon-btn" id="theme-toggle" aria-label="' +
      LP.ui.esc(themeLabel) +
      '" title="' +
      LP.ui.esc(themeLabel) +
      '">' +
      LP.icon(LP.theme.current === "dark" ? "sun" : "moon") +
      "</button>" +
      '<button type="button" class="icon-btn menu-toggle" id="menu-toggle" ' +
      'aria-expanded="false" aria-controls="mobile-menu" aria-label="' +
      LP.ui.esc(LP.i18n.t("common.menu")) +
      '">' +
      LP.icon("menu") +
      "</button>" +
      "</div>" +
      "</div>" +
      '<div class="mobile-menu" id="mobile-menu" data-open="false">' +
      '<nav aria-label="' +
      LP.ui.esc(LP.i18n.t("nav.mobile")) +
      '">' +
      navItems(page, true) +
      "</nav>" +
      "</div>"
    );
  }

  function footer() {
    var links = LP.config.links;
    function route(page) {
      return LP.routes.href(page, null, LP.i18n.lang);
    }

    return (
      '<footer class="site-footer">' +
      '<div class="container">' +
      '<div class="footer-grid">' +
      '<div class="footer-brand">' +
      brand() +
      "<p>" +
      LP.ui.esc(LP.i18n.t("footer.tagline")) +
      "</p>" +
      "</div>" +
      "<div>" +
      '<h2 class="footer-heading">' +
      LP.ui.esc(LP.i18n.t("footer.explore")) +
      "</h2>" +
      '<ul class="footer-links">' +
      '<li><a href="' + route("categories") + '">' +
      LP.ui.esc(LP.i18n.t("nav.categories")) +
      "</a></li>" +
      '<li><a href="' + route("why") + '">' +
      LP.ui.esc(LP.i18n.t("footer.whyLink")) +
      "</a></li>" +
      '<li><a href="' + route("distros") + '">' +
      LP.ui.esc(LP.i18n.t("nav.distros")) +
      "</a></li>" +
      '<li><a href="' + route("chooser") + '">' +
      LP.ui.esc(LP.i18n.t("nav.chooser")) +
      "</a></li>" +
      '<li><a href="' + route("search") + '">' +
      LP.ui.esc(LP.i18n.t("nav.search")) +
      "</a></li>" +
      '<li><a href="' + route("articles") + '">' +
      LP.ui.esc(LP.i18n.t("nav.articles")) +
      "</a></li>" +
      '<li><a href="' + route("mobile") + '">' +
      LP.ui.esc(LP.i18n.t("nav.mobile")) +
      "</a></li>" +
      '<li><a href="' + route("home") + '#featured">' +
      LP.ui.esc(LP.i18n.t("home.featuredTitle")) +
      "</a></li>" +
      "</ul>" +
      "</div>" +
      "<div>" +
      '<h2 class="footer-heading">' +
      LP.ui.esc(LP.i18n.t("footer.resources")) +
      "</h2>" +
      '<ul class="footer-links">' +
      '<li><a href="' +
      links.gnu +
      '" target="_blank" rel="noopener noreferrer">' +
      LP.ui.esc(LP.i18n.t("footer.gnuPhilosophy")) +
      "</a></li>" +
      '<li><a href="' +
      links.fsf +
      '" target="_blank" rel="noopener noreferrer">Free Software Foundation</a></li>' +
      '<li><a href="' +
      links.osi +
      '" target="_blank" rel="noopener noreferrer">Open Source Initiative</a></li>' +
      '<li><a href="' +
      links.linuxFoundation +
      '" target="_blank" rel="noopener noreferrer">Linux Foundation</a></li>' +
      '<li><a href="' +
      links.pardus +
      '" target="_blank" rel="noopener noreferrer">Pardus</a></li>' +
      '<li><a href="' +
      links.flathub +
      '" target="_blank" rel="noopener noreferrer">Flathub</a></li>' +
      '<li><a href="' +
      links.dpg +
      '" target="_blank" rel="noopener noreferrer">Digital Public Goods Alliance</a></li>' +
      "</ul>" +
      "</div>" +
      "<div>" +
      '<h2 class="footer-heading">' +
      LP.ui.esc(LP.i18n.t("footer.project")) +
      "</h2>" +
      '<ul class="footer-links">' +
      '<li><a href="' + route("about") + '#methodology">' +
      LP.ui.esc(LP.i18n.t("about.methodologyTitle")) +
      "</a></li>" +
      '<li><a href="' + route("about") + '#credits">' +
      LP.ui.esc(LP.i18n.t("about.creditsTitle")) +
      "</a></li>" +
      '<li><a href="' + route("developers") + '">' +
      LP.ui.esc(LP.i18n.t("nav.developers")) +
      "</a></li>" +
      "</ul>" +
      "</div>" +
      "</div>" +
      '<div class="footer-bottom">' +
      "<span>© " +
      new Date().getFullYear() +
      " PickFOSS<span class=\"dot\">·</span>" +
      LP.ui.esc(LP.i18n.t("footer.rights")) +
      "</span>" +
      "<span>" +
      LP.ui.esc(LP.i18n.t("footer.credits")) +
      "</span>" +
      "</div>" +
      "</div>" +
      "</footer>"
    );
  }

  function wire() {
    var themeBtn = document.getElementById("theme-toggle");
    var menuBtn = document.getElementById("menu-toggle");
    var menu = document.getElementById("mobile-menu");

    document.querySelectorAll(".lang-switch button").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var nextLang = btn.getAttribute("data-lang");
        if (LP.routes && LP.routes.isClean()) {
          LP.routes.switchLanguage(nextLang);
        } else {
          LP.i18n.setLang(nextLang);
        }
      });
    });

    if (themeBtn) {
      themeBtn.addEventListener("click", function () {
        LP.theme.toggle();
      });
    }

    if (menuBtn && menu) {
      menuBtn.addEventListener("click", function () {
        var open = menu.getAttribute("data-open") === "true";
        menu.setAttribute("data-open", String(!open));
        menuBtn.setAttribute("aria-expanded", String(!open));
        menuBtn.innerHTML = LP.icon(open ? "menu" : "x");
      });

      menu.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", function () {
          menu.setAttribute("data-open", "false");
          menuBtn.setAttribute("aria-expanded", "false");
          menuBtn.innerHTML = LP.icon("menu");
        });
      });
    }

    updateThemeButton();
  }

  function updateThemeButton() {
    var btn = document.getElementById("theme-toggle");
    if (!btn) return;
    var isDark = LP.theme.current === "dark";
    var label = isDark
      ? LP.i18n.t("common.themeToLight")
      : LP.i18n.t("common.themeToDark");
    btn.innerHTML = LP.icon(isDark ? "sun" : "moon");
    btn.setAttribute("aria-label", label);
    btn.setAttribute("title", label);
  }

  function mount() {
    var page = document.body.getAttribute("data-page") || "home";
    var headerEl = document.getElementById("site-header");
    var footerEl = document.getElementById("site-footer");

    if (!document.querySelector(".icon-sprite")) {
      var sprite = document.createElement("div");
      sprite.innerHTML = LP.iconSprite();
      document.body.insertBefore(sprite.firstChild, document.body.firstChild);
    }

    if (headerEl) headerEl.innerHTML = header(page);
    if (footerEl) footerEl.innerHTML = footer();

    wire();
  }

  function refresh() {
    mount();
    document.dispatchEvent(new CustomEvent("lp:layoutrefresh"));
  }

  document.addEventListener("lp:themechange", updateThemeButton);

  return {
    mount: mount,
    refresh: refresh
  };
})();
