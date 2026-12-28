window.LP = window.LP || {};
LP.pages = LP.pages || {};

LP.pages.article = (function () {
  "use strict";

  var observer = null;

  function current() {
    return LP.data.article(LP.param("id"));
  }

  function cleanup() {
    if (observer) {
      observer.disconnect();
      observer = null;
    }
  }

  function notFound() {
    var t = LP.ui.t;
    return (
      '<div class="container page-body">' +
      LP.ui.emptyState({
        icon: "book-open",
        title: t("article.notFoundTitle"),
        text: t("article.notFoundText"),
        action:
          '<a class="btn btn-primary" href="' + LP.routes.href("articles", null, LP.i18n.lang) + '">' +
          LP.icon("arrow-left") +
          LP.ui.esc(t("article.backToArticles")) +
          "</a>"
      }) +
      "</div>"
    );
  }

  function renderTable(block, t, esc, pick) {
    var headers = pick(block.headers);
    var rows = pick(block.rows);
    if (!Array.isArray(headers)) headers = [];
    if (!Array.isArray(rows)) rows = [];

    var head =
      "<thead><tr>" +
      headers
        .map(function (cell) {
          return '<th scope="col">' + esc(cell) + "</th>";
        })
        .join("") +
      "</tr></thead>";

    var body = rows
      .map(function (row) {
        if (!Array.isArray(row)) return "";
        return (
          "<tr>" +
          row
            .map(function (cell, index) {
              return index === 0
                ? '<th scope="row">' + esc(cell) + "</th>"
                : "<td>" + esc(cell) + "</td>";
            })
            .join("") +
          "</tr>"
        );
      })
      .join("");

    return (
      '<div class="article-table-wrap" role="region" aria-label="' +
      esc(t("article.tableLabel")) +
      '" tabindex="0">' +
      '<table class="article-table">' +
      head +
      "<tbody>" +
      body +
      "</tbody>" +
      "</table>" +
      "</div>"
    );
  }

  function renderBlocks(blocks, t, esc, pick) {
    return (blocks || [])
      .map(function (block) {
        if (!block || !block.type) return "";

        if (block.type === "p") {
          return '<p class="article-p">' + esc(pick(block.text)) + "</p>";
        }

        if (block.type === "checklist") {
          var checks = (block.items || [])
            .map(function (item) {
              return (
                "<li>" +
                LP.icon("check") +
                "<span>" +
                esc(pick(item)) +
                "</span></li>"
              );
            })
            .join("");
          return '<ul class="article-checklist">' + checks + "</ul>";
        }

        if (block.type === "list") {
          var items = (block.items || [])
            .map(function (item) {
              return "<li>" + esc(pick(item)) + "</li>";
            })
            .join("");
          return '<ul class="article-list">' + items + "</ul>";
        }

        if (block.type === "steps") {
          var steps = (block.items || [])
            .map(function (item) {
              return "<li>" + esc(pick(item)) + "</li>";
            })
            .join("");
          return '<ol class="article-steps">' + steps + "</ol>";
        }

        if (block.type === "callout") {
          var tone =
            block.tone === "warn" || block.tone === "tip" ? block.tone : "info";
          var calloutIcon =
            tone === "warn"
              ? "alert-circle"
              : tone === "tip"
              ? "sparkles"
              : "info";
          return (
            '<aside class="article-callout" data-tone="' +
            esc(tone) +
            '" role="note">' +
            '<span class="article-callout-icon" aria-hidden="true">' +
            LP.icon(calloutIcon) +
            "</span>" +
            '<div class="article-callout-body">' +
            (block.title
              ? '<p class="article-callout-title">' +
                esc(pick(block.title)) +
                "</p>"
              : "") +
            (block.text
              ? '<p class="article-callout-text">' +
                esc(pick(block.text)) +
                "</p>"
              : "") +
            "</div>" +
            "</aside>"
          );
        }

        if (block.type === "table") {
          return renderTable(block, t, esc, pick);
        }

        if (block.type === "videos") {
          var videos = (block.items || [])
            .map(function (item) {
              var videoId = String(item.id || "").replace(/[^A-Za-z0-9_-]/g, "");
              if (!videoId) return "";
              var start = parseInt(item.start, 10);
              if (!(start > 0)) start = 0;
              var watchUrl =
                item.url ||
                "https://www.youtube.com/watch?v=" +
                  encodeURIComponent(videoId) +
                  (start ? "&t=" + start + "s" : "");
              var title = pick(item.title);
              var canEmbed = /^https?:$/.test(window.location.protocol);
              var playLabel = t(
                canEmbed ? "article.videoPlay" : "article.videoOpen",
                { title: title }
              );
              var thumb =
                "https://i.ytimg.com/vi/" +
                encodeURIComponent(videoId) +
                "/maxresdefault.jpg";
              var thumbFallback =
                "https://i.ytimg.com/vi/" +
                encodeURIComponent(videoId) +
                "/hqdefault.jpg";
              return (
                '<article class="article-video">' +
                '<div class="article-video-frame">' +
                '<a class="article-video-play" href="' +
                esc(watchUrl) +
                '" target="_blank" rel="noopener noreferrer" data-video-id="' +
                esc(videoId) +
                '" data-video-start="' +
                esc(start) +
                '" data-video-title="' +
                esc(title) +
                '" aria-label="' +
                esc(playLabel) +
                '">' +
                '<img class="article-video-thumb" src="' +
                esc(thumb) +
                '" alt="" decoding="async" onerror="this.onerror=null;this.src=\'' +
                esc(thumbFallback) +
                "'\">" +
                '<span class="article-video-play-icon" aria-hidden="true">' +
                '<svg viewBox="0 0 24 24" focusable="false"><path d="M8 5.5v13l11-6.5z"></path></svg>' +
                "</span>" +
                '<span class="article-video-chip" aria-hidden="true">YouTube</span>' +
                "</a>" +
                "</div>" +
                '<div class="article-video-body">' +
                '<h4 class="article-video-title">' +
                '<a href="' +
                esc(watchUrl) +
                '" target="_blank" rel="noopener noreferrer">' +
                esc(title) +
                LP.icon("external-link") +
                "</a>" +
                "</h4>" +
                (item.source
                  ? '<p class="article-video-source">' +
                    esc(pick(item.source)) +
                    "</p>"
                  : "") +
                (item.description
                  ? '<p class="article-video-desc">' +
                    esc(pick(item.description)) +
                    "</p>"
                  : "") +
                "</div>" +
                "</article>"
              );
            })
            .join("");
          return (
            '<div class="article-videos">' +
            (block.title || block.text
              ? '<div class="article-videos-head">' +
                (block.title
                  ? '<h3 class="article-subhead">' +
                    esc(pick(block.title)) +
                    "</h3>"
                  : "") +
                (block.text
                  ? '<p class="article-p">' + esc(pick(block.text)) + "</p>"
                  : "") +
                "</div>"
              : "") +
            '<div class="article-video-list">' +
            videos +
            "</div>" +
            "</div>"
          );
        }

        if (block.type === "links") {
          var links = (block.items || [])
            .map(function (item) {
              var external = Boolean(item.external);
              var linkHref = item.page
                ? LP.routes.href(item.page, item.id || null, LP.i18n.lang)
                : LP.routes.legacyToClean(item.href);
              return (
                '<a class="article-link-item" href="' +
                esc(linkHref) +
                '"' +
                (external
                  ? ' target="_blank" rel="noopener noreferrer"'
                  : "") +
                ">" +
                '<span class="article-link-icon" aria-hidden="true">' +
                LP.icon(external ? "external-link" : "arrow-right") +
                "</span>" +
                '<span class="article-link-body">' +
                "<strong>" +
                esc(pick(item.label)) +
                "</strong>" +
                (item.text
                  ? "<span>" + esc(pick(item.text)) + "</span>"
                  : "") +
                (external
                  ? '<span class="visually-hidden">(' +
                    esc(t("article.externalHint")) +
                    ")</span>"
                  : "") +
                "</span>" +
                LP.icon("chevron-right") +
                "</a>"
              );
            })
            .join("");
          return (
            '<div class="article-links">' +
            (block.title
              ? '<h3 class="article-subhead">' +
                esc(pick(block.title)) +
                "</h3>"
              : "") +
            '<div class="article-link-list">' +
            links +
            "</div>" +
            "</div>"
          );
        }

        if (block.type === "code") {
          var code = String(block.text || "");
          return (
            '<div class="article-code">' +
            '<div class="command-head">' +
            '<span class="command-label">' +
            esc(pick(block.label)) +
            "</span>" +
            '<button type="button" class="copy-btn article-copy" data-copy="' +
            esc(code) +
            '">' +
            LP.icon("copy") +
            "<span>" +
            esc(t("common.copy")) +
            "</span>" +
            "</button>" +
            "</div>" +
            '<pre class="command-code"><code>' +
            esc(code) +
            "</code></pre>" +
            (block.note
              ? '<p class="article-code-note">' +
                esc(pick(block.note)) +
                "</p>"
              : "") +
            "</div>"
          );
        }

        if (block.type === "cta") {
          var actions = (block.actions || [])
            .map(function (action) {
              var kind =
                action.kind === "secondary" ? "btn-secondary" : "btn-primary";
              var actionHref = action.page
                ? LP.routes.href(action.page, action.id || null, LP.i18n.lang)
                : LP.routes.legacyToClean(action.href);
              return (
                '<a class="btn ' +
                kind +
                '" href="' +
                esc(actionHref) +
                '">' +
                (action.icon ? LP.icon(action.icon) : "") +
                esc(pick(action.label)) +
                "</a>"
              );
            })
            .join("");
          return (
            '<div class="article-cta">' +
            '<div class="article-cta-body">' +
            '<h3 class="article-cta-title">' +
            esc(pick(block.title)) +
            "</h3>" +
            '<p class="article-cta-text">' +
            esc(pick(block.text)) +
            "</p>" +
            "</div>" +
            (actions
              ? '<div class="article-cta-actions">' + actions + "</div>"
              : "") +
            "</div>"
          );
        }

        return "";
      })
      .join("");
  }

  function render() {
    var t = LP.ui.t;
    var esc = LP.ui.esc;
    var pick = LP.ui.pick;
    var article = current();

    if (!article) return notFound();

    var title = pick(article.title);
    var summary = pick(article.summary);
    var level = pick(article.level);
    var sections = article.sections || [];
    var highlights = pick(article.highlights);
    if (!Array.isArray(highlights)) highlights = [];
    var tags = pick(article.tags);
    if (!Array.isArray(tags)) tags = [];


    var badgeHtml = "";
    if (article.pinned) {
      badgeHtml +=
        '<span class="badge badge-accent article-pin">' +
        LP.icon("pin") +
        '<span class="visually-hidden">' +
        esc(t("articles.pinnedLabel")) +
        "</span>" +
        "</span>";
    }
    var categoryBadge = article.category
      ? '<a class="badge badge-link article-category-link" href="' +
        LP.routes.href("articles", null, LP.i18n.lang) +
        "?category=" +
        encodeURIComponent(article.category) +
        '">' +
        esc(LP.ui.articleCategoryLabel(article.category)) +
        "</a>"
      : "";
    var pinBadge = article.pinned
      ? '<span class="badge badge-accent article-pin">' +
        LP.icon("pin") +
        '<span class="visually-hidden">' +
        esc(t("articles.pinnedLabel")) +
        "</span>" +
        "</span>"
      : "";
    if (level) {
      badgeHtml += '<span class="badge">' + esc(level) + "</span>";
    }
    if (article.readingTime) {
      badgeHtml +=
        '<span class="badge">' +
        LP.icon("book-open") +
        esc(t("article.readingTime", { n: article.readingTime })) +
        "</span>";
    }
    var sectionCount = LP.ui.articleSectionCount(article);
    if (sectionCount) {
      badgeHtml +=
        '<span class="badge">' +
        LP.icon("list") +
        esc(t("article.sectionCount", { n: sectionCount })) +
        "</span>";
    }

    var tagHtml = tags.length
      ? '<div class="tag-row article-tags">' +
        tags
          .map(function (tag) {
            return '<span class="tag">' + esc(tag) + "</span>";
          })
          .join("") +
        "</div>"
      : "";

    var highlightsHtml = highlights.length
      ? '<div class="article-highlights">' +
        '<p class="article-highlights-title">' +
        LP.icon("sparkles") +
        esc(t("article.highlightsTitle")) +
        "</p>" +
        "<ul>" +
        highlights
          .map(function (item) {
            return (
              "<li>" + LP.icon("check") + "<span>" + esc(item) + "</span></li>"
            );
          })
          .join("") +
        "</ul>" +
        "</div>"
      : "";

    var hero =
      '<div class="container article-top">' +
      LP.ui.breadcrumb([
        { label: t("common.homeLabel"), href: LP.routes.href("home", null, LP.i18n.lang) },
        { label: t("nav.articles"), href: LP.routes.href("articles", null, LP.i18n.lang) },
        { label: title }
      ]) +
      '<header class="article-hero">' +
      '<div class="article-hero-top">' +
      '<div class="article-hero-id">' +
      '<span class="article-icon article-icon-lg" data-tone="' +
      esc(article.tone || "teal") +
      '" aria-hidden="true">' +
      LP.icon(article.icon || "book-open") +
      "</span>" +
      pinBadge +
      categoryBadge +
      "</div>" +
      '<div class="article-hero-badges">' +
      badgeHtml +
      "</div>" +
      "</div>" +
      '<h1 class="article-title">' +
      esc(title) +
      "</h1>" +
      '<p class="article-summary">' +
      esc(summary) +
      "</p>" +
      tagHtml +
      highlightsHtml +
      "</header>" +
      "</div>";

    var sectionHtml = sections
      .map(function (section, index) {
        var id = section.id || "section-" + (index + 1);
        var headingId = "article-section-" + id;
        return (
          '<section class="article-section" id="' +
          esc(id) +
          '" aria-labelledby="' +
          esc(headingId) +
          '">' +
          '<header class="article-section-head">' +
          '<span class="article-section-icon" aria-hidden="true">' +
          LP.icon(section.icon || "file-text") +
          "</span>" +
          '<h2 class="article-section-title" id="' +
          esc(headingId) +
          '">' +
          esc(pick(section.title)) +
          "</h2>" +
          "</header>" +
          renderBlocks(section.blocks, t, esc, pick) +
          "</section>"
        );
      })
      .join("");

    var tocLinks = sections
      .map(function (section, index) {
        var id = section.id || "section-" + (index + 1);
        return (
          '<li><a class="article-toc-link' +
          (index === 0 ? " is-active" : "") +
          '" data-section="' +
          esc(id) +
          '" href="#' +
          esc(id) +
          '"' +
          (index === 0 ? ' aria-current="location"' : "") +
          ">" +
          esc(pick(section.title)) +
          "</a></li>"
        );
      })
      .join("");

    var aside =
      '<aside class="article-aside">' +
      (tocLinks
        ? '<nav class="article-toc" aria-label="' +
          esc(t("article.tocTitle")) +
          '">' +
          '<p class="article-aside-title">' +
          esc(t("article.tocTitle")) +
          "</p>" +
          '<ol class="article-toc-list">' +
          tocLinks +
          "</ol>" +
          "</nav>"
        : "") +
      '<div class="article-aside-card">' +
      '<p class="article-aside-title">' +
      esc(t("article.asideTitle")) +
      "</p>" +
      '<p class="article-aside-text">' +
      esc(t("article.asideText")) +
      "</p>" +
      '<a class="article-aside-link" href="' + LP.routes.href("articles", null, LP.i18n.lang) + '">' +
      LP.icon("book-open") +
      "<span>" +
      esc(t("article.asideAll")) +
      "</span>" +
      LP.icon("arrow-right") +
      "</a>" +
      '<a class="article-aside-link" href="' + LP.routes.href("distros", null, LP.i18n.lang) + '">' +
      LP.icon("layers") +
      "<span>" +
      esc(t("article.asideDistros")) +
      "</span>" +
      LP.icon("arrow-right") +
      "</a>" +
      '<a class="article-aside-link" href="' + LP.routes.href("chooser", null, LP.i18n.lang) + '">' +
      LP.icon("sparkles") +
      "<span>" +
      esc(t("article.asideChooser")) +
      "</span>" +
      LP.icon("arrow-right") +
      "</a>" +
      "</div>" +
      "</aside>";

    return (
      hero +
      '<div class="container page-body">' +
      '<div class="article-layout">' +
      '<article class="article-main">' +
      sectionHtml +
      "</article>" +
      aside +
      "</div>" +
      "</div>"
    );
  }

  function wire() {
    cleanup();

    var copyButtons = document.querySelectorAll(".article-copy[data-copy]");
    Array.prototype.forEach.call(copyButtons, function (button) {
      button.addEventListener("click", function () {
        var text = button.getAttribute("data-copy") || "";
        LP.ui.copyText(text, function (ok) {
          LP.ui.copyFeedback(button, ok);
        });
      });
    });

    var playButtons = document.querySelectorAll(
      ".article-video-play[data-video-id]"
    );
    Array.prototype.forEach.call(playButtons, function (button) {
      button.addEventListener("click", function (event) {
        if (!/^https?:$/.test(window.location.protocol)) return;
        if (
          event.metaKey ||
          event.ctrlKey ||
          event.shiftKey ||
          event.altKey ||
          event.button !== 0
        ) {
          return;
        }
        var videoId = button.getAttribute("data-video-id") || "";
        var frame = button.parentNode;
        if (!videoId || !frame) return;
        event.preventDefault();
        var start = parseInt(button.getAttribute("data-video-start"), 10);
        if (!(start > 0)) start = 0;
        var iframe = document.createElement("iframe");
        iframe.src =
          "https://www.youtube-nocookie.com/embed/" +
          encodeURIComponent(videoId) +
          "?autoplay=1" +
          (start ? "&start=" + start : "");
        iframe.title =
          button.getAttribute("data-video-title") || "YouTube video";
        iframe.setAttribute(
          "allow",
          "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        );
        iframe.setAttribute("referrerpolicy", "strict-origin-when-cross-origin");
        iframe.setAttribute("allowfullscreen", "");
        iframe.className = "article-video-iframe";
        frame.innerHTML = "";
        frame.appendChild(iframe);
      });
    });

    var links = Array.prototype.slice.call(
      document.querySelectorAll(".article-toc-link[data-section]")
    );
    var sections = Array.prototype.slice.call(
      document.querySelectorAll(".article-section[id]")
    );
    if (!links.length || !sections.length) return;

    function setActive(id) {
      links.forEach(function (link) {
        var active = link.getAttribute("data-section") === id;
        link.classList.toggle("is-active", active);
        if (active) {
          link.setAttribute("aria-current", "location");
        } else {
          link.removeAttribute("aria-current");
        }
      });
    }

    links.forEach(function (link) {
      link.addEventListener("click", function () {
        setActive(link.getAttribute("data-section"));
      });
    });

    if ("IntersectionObserver" in window) {
      observer = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) setActive(entry.target.id);
          });
        },
        { rootMargin: "-140px 0px -65% 0px", threshold: 0 }
      );
      sections.forEach(function (section) {
        observer.observe(section);
      });
    }
  }

  return {
    render: render,
    renderBlocks: renderBlocks,
    wire: wire,
    meta: function () {
      var article = current();
      if (!article) {
        return {
          title:
            LP.i18n.t("article.notFoundTitle") +
            " — " +
            (LP.config.name || "PickFOSS")
        };
      }
      return {
        title: LP.ui.pick(article.title) + " — " + (LP.config.name || "PickFOSS"),
        description: LP.ui.pick(article.summary)
      };
    }
  };
})();
