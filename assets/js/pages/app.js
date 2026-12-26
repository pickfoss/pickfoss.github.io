window.LP = window.LP || {};
LP.pages = LP.pages || {};

LP.pages.app = (function () {
  "use strict";

  function current() {
    return LP.data.app(LP.param("id"));
  }

  function notFound() {
    var t = LP.ui.t;
    return (
      '<div class="container page-body">' +
      LP.ui.emptyState({
        icon: "search",
        title: t("app.notFoundTitle"),
        text: t("app.notFoundText"),
        action:
          '<a class="btn btn-primary" href="' + LP.routes.href("categories", null, LP.i18n.lang) + '">' +
          LP.icon("arrow-left") +
          LP.ui.esc(t("app.backToCategories")) +
          "</a>"
      }) +
      "</div>"
    );
  }

  function usageBlock(app) {
    var t = LP.ui.t;
    var esc = LP.ui.esc;
    var usage = app.usage ? LP.ui.pick(app.usage) : null;
    if (!usage || typeof usage !== "object") return "";

    var steps = (usage.steps || [])
      .map(function (step) {
        return "<li>" + esc(step) + "</li>";
      })
      .join("");

    var tips = (usage.tips || [])
      .map(function (tip) {
        return (
          '<div class="tip">' +
          '<div class="tip-head">' +
          "<code>" +
          esc(tip.cmd) +
          "</code>" +
          '<button type="button" class="tip-copy" data-copy="' +
          esc(tip.cmd) +
          '">' +
          LP.icon("copy") +
          "<span>" +
          esc(t("common.copy")) +
          "</span></button>" +
          "</div>" +
          '<p class="tip-desc">' +
          esc(tip.desc) +
          "</p>" +
          "</div>"
        );
      })
      .join("");

    return (
      '<section class="content-block">' +
      '<h2 class="content-title">' +
      LP.icon("list") +
      esc(t("app.usageTitle")) +
      "</h2>" +
      (steps
        ? '<h3 class="content-title sub-title">' +
          LP.icon("circle-help") +
          esc(t("app.quickStart")) +
          "</h3>" +
          '<ol class="steps">' +
          steps +
          "</ol>"
        : "") +
      (tips
        ? '<h3 class="content-title sub-title">' +
          LP.icon("command") +
          esc(t("app.quickCommands")) +
          "</h3>" +
          '<div class="tips">' +
          tips +
          "</div>"
        : "") +
      "</section>"
    );
  }

  function installFallback() {
    var t = LP.ui.t;
    return (
      '<section class="panel">' +
      '<div class="panel-head">' +
      '<h2 class="panel-title">' +
      LP.icon("download") +
      LP.ui.esc(t("app.installTitle")) +
      "</h2>" +
      "</div>" +
      '<p class="panel-note">' +
      LP.icon("info") +
      "<span>" +
      LP.ui.esc(t("app.noInstall")) +
      "</span></p>" +
      "</section>"
    );
  }

  function render() {
    var t = LP.ui.t;
    var esc = LP.ui.esc;
    var app = current();

    if (!app) return notFound();

    var category = LP.data.category(app.categoryId);
    var related = LP.data.related(app, 3);

    var breadcrumbItems = [{ label: t("common.homeLabel"), href: LP.routes.href("home", null, LP.i18n.lang) }];
    if (category) {
      breadcrumbItems.push({ label: t("nav.categories"), href: LP.routes.href("categories", null, LP.i18n.lang) });
      breadcrumbItems.push({
        label: LP.ui.pick(category.title),
        href:
          LP.routes.href("apps", null, LP.i18n.lang) +
          "?category=" +
          encodeURIComponent(category.id)
      });
    } else {
      breadcrumbItems.push({ label: t("nav.categories"), href: LP.routes.href("categories", null, LP.i18n.lang) });
    }
    breadcrumbItems.push({ label: app.name });

    var tags = (app.tags || [])
      .map(function (tag) {
        return '<span class="tag">' + esc(tag) + "</span>";
      })
      .join("");

    var actions =
      (app.url
        ? '<a class="btn btn-primary" href="' +
          esc(app.url) +
          '" target="_blank" rel="noopener noreferrer">' +
          LP.icon("external-link") +
          esc(t("app.officialSite")) +
          "</a>"
        : "") +
      (app.docsUrl
        ? '<a class="btn btn-secondary" href="' +
          esc(app.docsUrl) +
          '" target="_blank" rel="noopener noreferrer">' +
          LP.icon("book-open") +
          esc(t("app.docs")) +
          "</a>"
        : "");

    var hero =
      '<section class="app-hero">' +
      '<div class="container">' +
      LP.ui.breadcrumb(breadcrumbItems) +
      '<div class="app-hero-main">' +
      '<div class="app-identity">' +
      LP.ui.appMark(app, "app-mark-lg") +
      "<div>" +
      '<h1 class="app-title">' +
      esc(app.name) +
      "</h1>" +
      '<p class="app-summary">' +
      esc(LP.ui.pick(app.summary)) +
      "</p>" +
      '<div class="app-badges">' +
      LP.ui.badges(app) +
      "</div>" +
      (tags ? '<div class="tag-row app-tags">' + tags + "</div>" : "") +
      "</div>" +
      "</div>" +
      (actions ? '<div class="app-hero-actions">' + actions + "</div>" : "") +
      "</div>" +
      "</div>" +
      "</section>";

    var overview =
      '<section class="content-block">' +
      '<h2 class="content-title">' +
      LP.icon("file-text") +
      esc(t("app.descriptionTitle")) +
      "</h2>" +
      '<div class="prose"><p>' +
      esc(LP.ui.pick(app.description)) +
      "</p></div>" +
      "</section>";

    var relatedBlock = related.length
      ? '<section class="content-block">' +
        '<h2 class="content-title">' +
        LP.icon("layers") +
        esc(t("app.relatedTitle")) +
        "</h2>" +
        '<div class="app-list">' +
        related.map(LP.ui.appRow).join("") +
        "</div>" +
        "</section>"
      : "";

    var install = LP.ui.installPanel(app) || installFallback();

    var layout =
      '<div class="container">' +
      '<div class="app-layout">' +
      '<div class="app-main">' +
      overview +
      usageBlock(app) +
      relatedBlock +
      "</div>" +
      '<aside class="app-aside">' +
      install +
      LP.ui.metaList(app, category) +
      "</aside>" +
      "</div>" +
      "</div>";

    return hero + layout;
  }

  function wire() {
    var app = current();
    if (!app) return;
    var methods = app.install || [];
    var t = LP.ui.t;

    var panel = document.getElementById("install-panel");
    if (panel && methods.length) {
      var tabs = Array.prototype.slice.call(panel.querySelectorAll(".tab"));
      var cmdEl = document.getElementById("install-command");
      var noteEl = document.getElementById("install-note");
      var copyBtn = document.getElementById("copy-command");
      var active = 0;

      var select = function (index) {
        if (index < 0 || index >= methods.length) return;
        active = index;
        tabs.forEach(function (tab) {
          var on = Number(tab.getAttribute("data-index")) === index;
          tab.setAttribute("aria-selected", on ? "true" : "false");
        });
        cmdEl.textContent = methods[index].cmd;
        if (noteEl && noteEl.lastElementChild) {
          noteEl.lastElementChild.textContent = LP.ui.installNote(methods[index]);
        }
        if (copyBtn) {
          copyBtn.classList.remove("is-copied");
          if (copyBtn._lpTimer) clearTimeout(copyBtn._lpTimer);
          copyBtn.innerHTML =
            LP.icon("copy") +
            '<span id="copy-command-label">' +
            LP.ui.esc(t("common.copy")) +
            "</span>";
        }
      };

      tabs.forEach(function (tab) {
        tab.addEventListener("click", function () {
          select(Number(tab.getAttribute("data-index")));
        });
      });

      if (copyBtn && cmdEl) {
        copyBtn.addEventListener("click", function () {
          LP.ui.copyText(methods[active].cmd, function (ok) {
            LP.ui.copyFeedback(copyBtn, ok);
          });
        });
      }
    }

    Array.prototype.slice
      .call(document.querySelectorAll(".tip-copy"))
      .forEach(function (button) {
        button.addEventListener("click", function () {
          var text = button.getAttribute("data-copy") || "";
          LP.ui.copyText(text, function (ok) {
            LP.ui.copyFeedback(button, ok);
          });
        });
      });
  }

  return {
    render: render,
    wire: wire,
    meta: function () {
      var app = current();
      if (!app) {
        return { title: LP.i18n.t("app.notFoundTitle") + " — " + (LP.config.name || "PickFOSS") };
      }
      return {
        title: app.name + " — " + (LP.config.name || "PickFOSS"),
        description: LP.ui.pick(app.summary)
      };
    }
  };
})();
