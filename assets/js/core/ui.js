window.LP = window.LP || {};

LP.ui = (function () {
  "use strict";

  function esc(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function t(key, vars) {
    return LP.i18n.t(key, vars);
  }

  function pick(value) {
    return LP.i18n.pick(value);
  }

  function initials(name) {
    var words = String(name)
      .replace(/[^\p{L}\p{N} ]/gu, " ")
      .trim()
      .split(/\s+/)
      .filter(Boolean);

    if (!words.length) return "?";
    if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
    return (words[0][0] + words[1][0]).toUpperCase();
  }

  function appMark(app, extraClass) {
    var cls = "app-mark" + (extraClass ? " " + extraClass : "");
    var image = LP.appIcons && app && app.id && LP.appIcons[app.id];
    if (image) {
      return (
        '<span class="' +
        cls +
        ' has-img" aria-hidden="true"><img src="' +
        esc(image) +
        '" alt="" loading="lazy" width="38" height="38"></span>'
      );
    }
    var brand = app.icon && LP.brands[app.icon];
    var inner = brand ? LP.brandMark(app.icon) : esc(initials(app.name));
    return '<span class="' + cls + '" aria-hidden="true">' + inner + "</span>";
  }

  function categoryCard(category) {
    var count = category.appCount;
    var countText =
      count > 0
        ? t("common.appCount", { n: count })
        : t("common.comingSoon");
    var subText = t("common.subcategoryCount", {
      n: category.subcategories.length
    });

    return (
      '<a class="category-card" href="' +
      LP.routes.href("apps", null, LP.i18n.lang) +
      "?category=" +
      encodeURIComponent(category.id) +
      '">' +
      '<div class="category-card-top">' +
      '<span class="category-icon">' +
      LP.icon(category.icon) +
      "</span>" +
      '<span class="category-arrow">' +
      LP.icon("arrow-right") +
      "</span>" +
      "</div>" +
      '<h3 class="category-title">' +
      esc(pick(category.title)) +
      "</h3>" +
      '<p class="category-desc">' +
      esc(pick(category.description)) +
      "</p>" +
      '<div class="category-foot">' +
      '<span class="count">' +
      esc(countText) +
      "</span>" +
      "<span>" +
      esc(subText) +
      "</span>" +
      "</div>" +
      "</a>"
    );
  }

  function appRow(app) {
    var typeBadge = app.type
      ? '<span class="badge badge-muted">' + esc(app.type) + "</span>"
      : "";

    return (
      '<a class="app-row" href="' +
      LP.routes.href("app", app.id, LP.i18n.lang) +
      '">' +
      appMark(app) +
      '<div class="app-row-body">' +
      '<div class="app-row-head">' +
      '<span class="app-row-name">' +
      esc(app.name) +
      "</span>" +
      typeBadge +
      "</div>" +
      '<p class="app-row-summary">' +
      esc(pick(app.summary)) +
      "</p>" +
      "</div>" +
      '<div class="app-row-side">' +
      (app.license
        ? '<span class="badge">' + esc(app.license) + "</span>"
        : "") +
      LP.icon("arrow-right") +
      "</div>" +
      "</a>"
    );
  }

  function breadcrumb(items) {
    var parts = items.map(function (item, index) {
      var isLast = index === items.length - 1;
      if (isLast || !item.href) {
        return (
          '<span aria-current="page">' + esc(item.label) + "</span>"
        );
      }
      return (
        '<a href="' + esc(item.href) + '">' + esc(item.label) + "</a>"
      );
    });

    return (
      '<nav class="breadcrumb" aria-label="' +
      esc(t("common.breadcrumb")) +
      '">' +
      parts.join(LP.icon("chevron-right", "crumb-sep")) +
      "</nav>"
    );
  }

  function pageHead(options) {
    var meta = (options.meta || [])
      .map(function (item) {
        return '<span class="badge">' + esc(item) + "</span>";
      })
      .join("");

    return (
      '<header class="page-head">' +
      (options.breadcrumb || "") +
      '<div class="page-head-main">' +
      (options.icon
        ? '<span class="page-head-icon">' + LP.icon(options.icon) + "</span>"
        : "") +
      "<div>" +
      '<h1 class="page-title">' +
      esc(options.title) +
      "</h1>" +
      (options.lead
        ? '<p class="page-lead">' + esc(options.lead) + "</p>"
        : "") +
      (meta ? '<div class="page-meta">' + meta + "</div>" : "") +
      "</div>" +
      "</div>" +
      "</header>"
    );
  }

  function badges(app) {
    var items = [];
    if (app.type) {
      items.push(
        '<span class="badge badge-accent">' + esc(app.type) + "</span>"
      );
    }
    if (app.license) {
      items.push('<span class="badge">' + esc(app.license) + "</span>");
    }
    return items.join("");
  }

  function installNote(method) {
    if (method.note) {
      return typeof method.note === "string" ? method.note : pick(method.note);
    }
    var notes = t("installNotes");
    if (notes && typeof notes === "object" && notes[method.hint]) {
      return notes[method.hint];
    }
    return "";
  }

  function installPanel(app) {
    var methods = app.install || [];
    if (!methods.length) return "";

    var tabs = "";
    if (methods.length > 1) {
      tabs =
        '<div class="tabs" role="tablist" aria-label="' +
        esc(t("app.installMethods")) +
        '">' +
        methods
          .map(function (method, index) {
            return (
              '<button type="button" class="tab" role="tab" data-index="' +
              index +
              '" aria-selected="' +
              (index === 0 ? "true" : "false") +
              '">' +
              esc(method.label) +
              "</button>"
            );
          })
          .join("") +
        "</div>";
    }

    var first = methods[0];

    return (
      '<section class="panel" id="install-panel" aria-label="' +
      esc(t("app.installTitle")) +
      '">' +
      '<div class="panel-head">' +
      '<h2 class="panel-title">' +
      LP.icon("download") +
      esc(t("app.installTitle")) +
      "</h2>" +
      '<span class="badge badge-muted">' +
      esc(t("app.methodCount", { n: methods.length })) +
      "</span>" +
      "</div>" +
      tabs +
      '<div class="command">' +
      '<div class="command-head">' +
      '<span class="command-label">' +
      esc(t("app.commandLabel")) +
      "</span>" +
      '<button type="button" class="copy-btn" id="copy-command" data-label-id="copy-command-label">' +
      LP.icon("copy") +
      '<span id="copy-command-label">' +
      esc(t("common.copy")) +
      "</span></button>" +
      "</div>" +
      '<pre class="command-code"><span class="prompt" aria-hidden="true">$</span><span id="install-command">' +
      esc(first.cmd) +
      "</span></pre>" +
      "</div>" +
      '<p class="panel-note" id="install-note">' +
      LP.icon("info") +
      "<span>" +
      esc(installNote(first)) +
      "</span></p>" +
      "</section>"
    );
  }

  function metaList(app, category) {
    var sub = category
      ? LP.data.subcategory(category.id, app.subcategoryId)
      : null;

    var rows = [];

    if (category) {
      rows.push(
        "<div class=\"meta-row\"><dt>" +
          esc(t("app.categoryLabel")) +
          "</dt><dd><a href=\"" +
          LP.routes.href("category", category.id, LP.i18n.lang) +
          "\">" +
          esc(pick(category.title)) +
          "</a></dd></div>"
      );
    }

    if (sub) {
      rows.push(
        "<div class=\"meta-row\"><dt>" +
          esc(t("app.subcategoryLabel")) +
          "</dt><dd>" +
          esc(pick(sub.title)) +
          "</dd></div>"
      );
    }

    if (app.type) {
      rows.push(
        "<div class=\"meta-row\"><dt>" +
          esc(t("app.typeLabel")) +
          "</dt><dd>" +
          esc(app.type) +
          "</dd></div>"
      );
    }

    if (app.license) {
      rows.push(
        "<div class=\"meta-row\"><dt>" +
          esc(t("app.licenseLabel")) +
          "</dt><dd>" +
          esc(app.license) +
          "</dd></div>"
      );
    }

    if (app.url) {
      var host = app.url.replace(/^https?:\/\//, "").replace(/\/.*$/, "");
      rows.push(
        "<div class=\"meta-row\"><dt>" +
          esc(t("app.sourceLabel")) +
          "</dt><dd><a href=\"" +
          esc(app.url) +
          '" target="_blank" rel="noopener noreferrer">' +
          esc(host) +
          "</a></dd></div>"
      );
    }

    if (!rows.length) return "";

    return (
      '<section class="panel" aria-label="' +
      esc(t("app.metaTitle")) +
      '"><dl class="meta-list">' +
      rows.join("") +
      "</dl></section>"
    );
  }

  function copyText(text, done) {
    function fallback() {
      var area = document.createElement("textarea");
      area.value = text;
      area.setAttribute("readonly", "");
      area.style.position = "fixed";
      area.style.top = "-1000px";
      area.style.opacity = "0";
      document.body.appendChild(area);
      area.select();
      var ok = false;
      try {
        ok = document.execCommand("copy");
      } catch (_) {
        ok = false;
      }
      document.body.removeChild(area);
      done(ok);
    }

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(
        function () {
          done(true);
        },
        fallback
      );
    } else {
      fallback();
    }
  }

  function copyFeedback(button, ok) {
    if (!button) return;
    var label = ok ? t("common.copied") : t("common.copy");
    var spanId = button.getAttribute("data-label-id");
    button.innerHTML =
      LP.icon(ok ? "check" : "copy") +
      "<span" +
      (spanId ? ' id="' + esc(spanId) + '"' : "") +
      ">" +
      esc(label) +
      "</span>";
    button.classList.toggle("is-copied", ok);
    if (button._lpTimer) clearTimeout(button._lpTimer);
    button._lpTimer = setTimeout(function () {
      copyFeedback(button, false);
    }, 1600);
  }

  function safeColor(value) {
    return /^#[0-9a-fA-F]{3,8}$/.test(String(value || "")) ? value : "#145e73";
  }

  function isLightColor(hex) {
    var value = String(hex || "").replace("#", "");
    if (value.length === 3) {
      value = value[0] + value[0] + value[1] + value[1] + value[2] + value[2];
    }
    if (value.length < 6) return false;
    var r = parseInt(value.slice(0, 2), 16);
    var g = parseInt(value.slice(2, 4), 16);
    var b = parseInt(value.slice(4, 6), 16);
    return (0.299 * r + 0.587 * g + 0.114 * b) / 255 > 0.68;
  }

  var DISTRO_PNG_ICONS = { "chimera-linux": true, "oracle-linux": true };

  function distroLogoSrc(distro) {
    var id = String((distro && distro.id) || "");
    var ext = DISTRO_PNG_ICONS[id] ? ".png" : ".svg";
    return "/assets/img/distros/" + encodeURIComponent(id) + ext;
  }

  function distroMark(distro, extraClass) {
    var color = safeColor(distro.color);
    var cls = "distro-mark" + (extraClass ? " " + extraClass : "");
    var src = distroLogoSrc(distro);
    return (
      '<span class="' +
      cls +
      '" style="--dc:' +
      esc(color) +
      '" aria-hidden="true">' +
      '<img class="distro-logo" src="' +
      esc(src) +
      '" alt="" width="36" height="36" decoding="async">' +
      "</span>"
    );
  }

  function drawImageContained(ctx, image, cx, cy, boxW, boxH) {
    var iw = Number((image && (image.naturalWidth || image.width)) || 0);
    var ih = Number((image && (image.naturalHeight || image.height)) || 0);
    var dw = boxW;
    var dh = boxH;
    if (iw > 0 && ih > 0) {
      var scale = Math.min(boxW / iw, boxH / ih);
      dw = iw * scale;
      dh = ih * scale;
    }
    ctx.drawImage(image, cx - dw / 2, cy - dh / 2, dw, dh);
  }

  function easeName(level) {
    var n = Math.max(1, Math.min(5, Number(level) || 1));
    return t("distros.easeNames." + n);
  }

  function easeMeter(level) {
    var n = Math.max(1, Math.min(5, Number(level) || 1));
    var dots = "";
    for (var i = 1; i <= 5; i++) {
      dots += '<span class="ease-dot' + (i <= n ? " is-on" : "") + '"></span>';
    }
    return (
      '<span class="ease-meter" role="img" aria-label="' +
      esc(t("distros.easeLabel") + ": " + easeName(n)) +
      '">' +
      dots +
      "</span>"
    );
  }

  function listLabels(keys, group) {
    return (keys || [])
      .map(function (key) {
        return t("distros." + group + "." + key);
      })
      .filter(function (label) {
        return label && label.indexOf("distros.") !== 0;
      });
  }

  function emptyState(options) {
    return (
      '<div class="empty">' +
      '<span class="empty-icon">' +
      LP.icon(options.icon || "search") +
      "</span>" +
      '<h2 class="empty-title">' +
      esc(options.title) +
      "</h2>" +
      '<p class="empty-text">' +
      esc(options.text) +
      "</p>" +
      (options.action || "") +
      "</div>"
    );
  }

  var ARTICLE_CATEGORY_KEYS = {
    "install-hardware": "articles.categoryInstall",
    "terminal-containers": "articles.categoryTerminal",
    "network-server": "articles.categoryNetwork",
    "privacy-security": "articles.categoryPrivacy",
    "ai": "articles.categoryAi",
    "office-public": "articles.categoryOffice",
    "gaming": "articles.categoryGaming"
  };

  function articleCategoryLabel(id) {
    if (id === "all") return t("articles.categoryAll");
    var key = ARTICLE_CATEGORY_KEYS[id];
    return key ? t(key) : String(id || "");
  }

  function articleCategories() {
    return [
      { id: "all", label: articleCategoryLabel("all") },
      { id: "install-hardware", label: articleCategoryLabel("install-hardware") },
      { id: "terminal-containers", label: articleCategoryLabel("terminal-containers") },
      { id: "network-server", label: articleCategoryLabel("network-server") },
      { id: "privacy-security", label: articleCategoryLabel("privacy-security") },
      { id: "ai", label: articleCategoryLabel("ai") },
      { id: "office-public", label: articleCategoryLabel("office-public") },
      { id: "gaming", label: articleCategoryLabel("gaming") }
    ];
  }

  function articleSectionCount(article) {
    var sections = article && Array.isArray(article.sections) ? article.sections : [];
    return sections.filter(function (section) {
      var id = section && section.id;
      return id !== "video-resources" && id !== "additional-resources";
    }).length;
  }

  function articleCard(article, options) {
    options = options || {};
    var featured = Boolean(options.featured);
    var title = pick(article.title);
    var summary = pick(article.summary);
    var level = pick(article.level);
    var highlights = pick(article.highlights);
    var tags = pick(article.tags);
    if (!Array.isArray(highlights)) highlights = [];
    if (!Array.isArray(tags)) tags = [];

    var badges = "";
    if (level) {
      badges += '<span class="badge">' + esc(level) + "</span>";
    }
    if (article.readingTime) {
      badges +=
        '<span class="badge">' +
        LP.icon("book-open") +
        esc(t("articles.readingTime", { n: article.readingTime })) +
        "</span>";
    }

    var highlightHtml =
      featured && highlights.length
        ? '<ul class="article-card-highlights">' +
          highlights
            .map(function (item) {
              return (
                "<li>" + LP.icon("check") + "<span>" + esc(item) + "</span></li>"
              );
            })
            .join("") +
          "</ul>"
        : "";

    var tagHtml = tags.length
      ? '<div class="tag-row article-card-tags">' +
        tags
          .slice(0, featured ? 5 : 3)
          .map(function (tag) {
            return '<span class="tag">' + esc(tag) + "</span>";
          })
          .join("") +
        "</div>"
      : "";

    var categoryHtml = article.category
      ? '<span class="badge badge-muted article-card-category">' +
        esc(articleCategoryLabel(article.category)) +
        "</span>"
      : "";
    var pinHtml = article.pinned
      ? '<span class="badge badge-accent article-pin">' +
        LP.icon("pin") +
        '<span class="visually-hidden">' +
        esc(t("articles.pinnedLabel")) +
        "</span>" +
        "</span>"
      : "";

    var sectionCount = articleSectionCount(article);
    var cta =
      options.cta ||
      (featured ? t("articles.readPinned") : t("articles.readGuide"));

    return (
      '<a class="article-card' +
      (featured ? " article-card-featured" : "") +
      '" href="' +
      LP.routes.href("article", article.id, LP.i18n.lang) +
      '" data-article-id="' +
      esc(article.id) +
      '" data-category="' +
      esc(article.category || "") +
      '"' +
      (options.hidden ? " hidden" : "") +
      ">" +
      '<div class="article-card-top">' +
      '<div class="article-card-id">' +
      '<span class="article-icon" data-tone="' +
      esc(article.tone || "teal") +
      '" aria-hidden="true">' +
      LP.icon(article.icon || "book-open") +
      "</span>" +
      pinHtml +
      categoryHtml +
      "</div>" +
      '<div class="article-card-badges">' +
      badges +
      "</div>" +
      "</div>" +
      '<h3 class="article-card-title">' +
      esc(title) +
      "</h3>" +
      '<p class="article-card-summary">' +
      esc(summary) +
      "</p>" +
      highlightHtml +
      '<div class="article-card-bottom">' +
      tagHtml +
      '<div class="article-card-foot">' +
      (sectionCount
        ? '<span class="article-card-meta">' +
          LP.icon("list") +
          esc(t("articles.sectionCount", { n: sectionCount })) +
          "</span>"
        : "<span></span>") +
      '<span class="article-card-cta">' +
      esc(cta) +
      LP.icon("arrow-right") +
      "</span>" +
      "</div>" +
      "</div>" +
      "</a>"
    );
  }

  return {
    esc: esc,
    t: t,
    pick: pick,
    initials: initials,
    appMark: appMark,
    categoryCard: categoryCard,
    appRow: appRow,
    breadcrumb: breadcrumb,
    pageHead: pageHead,
    badges: badges,
    installNote: installNote,
    installPanel: installPanel,
    metaList: metaList,
    copyText: copyText,
    copyFeedback: copyFeedback,
    distroLogoSrc: distroLogoSrc,
    distroMark: distroMark,
    drawImageContained: drawImageContained,
    easeName: easeName,
    easeMeter: easeMeter,
    listLabels: listLabels,
    emptyState: emptyState,
    articleSectionCount: articleSectionCount,
    articleCard: articleCard,
    articleCategoryLabel: articleCategoryLabel,
    articleCategories: articleCategories
  };
})();
