window.LP = window.LP || {};
LP.pages = LP.pages || {};

LP.pages.category = (function () {
  "use strict";

  var observer = null;
  var scrollHandler = null;

  function current() {
    return LP.data.category(LP.param("k"));
  }

  function notFound() {
    var t = LP.ui.t;
    return (
      '<div class="container page-body">' +
      LP.ui.emptyState({
        icon: "folder",
        title: t("category.notFoundTitle"),
        text: t("category.notFoundText"),
        action:
          '<a class="btn btn-primary" href="' + LP.routes.href("categories", null, LP.i18n.lang) + '">' +
          LP.icon("arrow-left") +
          LP.ui.esc(t("category.backToCategories")) +
          "</a>"
      }) +
      "</div>"
    );
  }

  function subLink(sub, mobile) {
    return (
      '<a class="' +
      (mobile ? "" : "sidebar-link") +
      '" data-sub="' +
      LP.ui.esc(sub.id) +
      '" href="#sub-' +
      LP.ui.esc(sub.id) +
      '"><span>' +
      LP.ui.esc(LP.ui.pick(sub.title)) +
      "</span><span>" +
      LP.ui.esc(String(sub.appCount)) +
      "</span></a>"
    );
  }

  function render() {
    var t = LP.ui.t;
    var esc = LP.ui.esc;
    var category = current();

    if (!category) return notFound();

    var subcategories = category.subcategories;
    var total = LP.data.appsInCategory(category.id).length;

    var head = LP.ui.pageHead({
      breadcrumb: LP.ui.breadcrumb([
        { label: t("common.homeLabel"), href: LP.routes.href("home", null, LP.i18n.lang) },
        { label: t("nav.categories"), href: LP.routes.href("categories", null, LP.i18n.lang) },
        { label: LP.ui.pick(category.title) }
      ]),
      icon: category.icon,
      title: LP.ui.pick(category.title),
      lead: LP.ui.pick(category.description),
      meta: [
        t("common.appCount", { n: total }),
        t("common.subcategoryCount", { n: subcategories.length })
      ]
    });

    var sidebar =
      '<aside class="sidebar">' +
      '<p class="sidebar-label">' +
      esc(t("category.sidebarTitle")) +
      "</p>" +
      '<nav class="sidebar-nav" aria-label="' +
      esc(t("category.sidebarTitle")) +
      '">' +
      subcategories
        .map(function (sub) {
          var active = sub.id === subcategories[0].id;
          return (
            '<a class="sidebar-link' +
            (active ? " is-active" : "") +
            '" data-sub="' +
            esc(sub.id) +
            '" href="#sub-' +
            esc(sub.id) +
            '"><span>' +
            esc(LP.ui.pick(sub.title)) +
            "</span><span>" +
            esc(String(sub.appCount)) +
            "</span></a>"
          );
        })
        .join("") +
      "</nav>" +
      '<p class="sidebar-note">' +
      esc(t("category.sidebarNote")) +
      "</p>" +
      "</aside>";

    var content;

    var appsBase = LP.routes.href("apps", null, LP.i18n.lang);
    var catalogBar =
      '<div class="container">' +
      '<div class="m-controls category-catalog">' +
      '<form class="catalog-jump-form" action="' +
      esc(appsBase) +
      '" method="get" role="search">' +
      '<div class="field search-field">' +
      '<label class="visually-hidden" for="category-catalog-search">' +
      esc(t("apps.searchPlaceholder")) +
      "</label>" +
      '<span class="field-icon">' +
      LP.icon("search") +
      "</span>" +
      '<input type="search" id="category-catalog-search" name="q" class="input" autocomplete="off" maxlength="80" placeholder="' +
      esc(t("apps.searchPlaceholder")) +
      '">' +
      "</div>" +
      '<input type="hidden" name="category" value="' +
      esc(category.id) +
      '">' +
      '<button type="submit" class="btn btn-secondary btn-sm">' +
      LP.icon("search") +
      "<span>" +
      esc(t("apps.searchButton")) +
      "</span></button>" +
      "</form>" +
      '<div class="chip-row" role="group" aria-label="' +
      esc(t("apps.filterLabel")) +
      '">' +
      (LP.data.categories || [])
        .map(function (item) {
          var active = item.id === category.id;
          return (
            '<a class="chip' +
            (active ? " is-active" : "") +
            '" href="' +
            esc(appsBase + "?category=" + encodeURIComponent(item.id)) +
            '">' +
            esc(LP.ui.pick(item.title)) +
            "</a>"
          );
        })
        .join("") +
      "</div>" +
      "</div>" +
      "</div>";

    if (!total) {
      content =
        '<div>' +
        LP.ui.emptyState({
          icon: category.icon,
          title: t("category.emptyTitle"),
          text: t("category.emptyText"),
          action:
            '<a class="btn btn-secondary" href="' + LP.routes.href("categories", null, LP.i18n.lang) + '">' +
            LP.icon("arrow-left") +
            esc(t("category.backToCategories")) +
            "</a>"
        }) +
        "</div>";
    } else {
      var groups = subcategories
        .map(function (sub) {
          var apps = LP.data.appsInSubcategory(category.id, sub.id);
          if (!apps.length) return "";

          return (
            '<section class="group" id="sub-' +
            esc(sub.id) +
            '" data-sub="' +
            esc(sub.id) +
            '">' +
            '<div class="group-head">' +
            '<h2 class="group-title">' +
            esc(LP.ui.pick(sub.title)) +
            "</h2>" +
            '<span class="group-count">' +
            esc(t("common.appCount", { n: apps.length })) +
            "</span>" +
            "</div>" +
            '<div class="app-list">' +
            apps.map(LP.ui.appRow).join("") +
            "</div>" +
            "</section>"
          );
        })
        .join("");

      content =
        '<div class="category-content">' +
        '<nav class="subnav" aria-label="' +
        esc(t("category.sidebarTitle")) +
        '">' +
        subcategories
          .map(function (sub) {
            return subLink(sub, true);
          })
          .join("") +
        "</nav>" +
        groups +
        "</div>";
    }

    return (
      '<div class="container">' +
      head +
      "</div>" +
      catalogBar +
      '<div class="container category-layout">' +
      sidebar +
      content +
      "</div>"
    );
  }

  function cleanup() {
    if (observer) {
      observer.disconnect();
      observer = null;
    }
    if (scrollHandler) {
      window.removeEventListener("scroll", scrollHandler);
      scrollHandler = null;
    }
  }

  function wire() {
    cleanup();

    var links = Array.prototype.slice.call(
      document.querySelectorAll(".sidebar-link")
    );
    var groups = Array.prototype.slice.call(
      document.querySelectorAll(".group[data-sub]")
    );
    if (!links.length || !groups.length) return;

    function setActive(id) {
      links.forEach(function (link) {
        link.classList.toggle("is-active", link.getAttribute("data-sub") === id);
      });
    }

    links.forEach(function (link) {
      link.addEventListener("click", function () {
        setActive(link.getAttribute("data-sub"));
      });
    });

    if ("IntersectionObserver" in window) {
      observer = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              setActive(entry.target.getAttribute("data-sub"));
            }
          });
        },
        { rootMargin: "-130px 0px -62% 0px", threshold: 0 }
      );
      groups.forEach(function (group) {
        observer.observe(group);
      });
    } else {
      scrollHandler = function () {
        var offset = window.scrollY + 160;
        var active = groups[0];
        groups.forEach(function (group) {
          if (group.offsetTop <= offset) active = group;
        });
        setActive(active.getAttribute("data-sub"));
      };
      window.addEventListener("scroll", scrollHandler, { passive: true });
      scrollHandler();
    }
  }

  return {
    render: render,
    wire: wire,
    meta: function () {
      var category = current();
      if (!category) {
        return {
          title: LP.i18n.t("category.notFoundTitle") + " — " + (LP.config.name || "PickFOSS")
        };
      }
      return {
        title: LP.ui.pick(category.title) + " — " + (LP.config.name || "PickFOSS"),
        description: LP.ui.pick(category.description)
      };
    }
  };
})();
