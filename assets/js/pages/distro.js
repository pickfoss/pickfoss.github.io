window.LP = window.LP || {};
LP.pages = LP.pages || {};

LP.pages.distro = (function () {
  "use strict";

  function current() {
    return LP.data.distro(LP.param("id"));
  }

  function notFound() {
    var t = LP.ui.t;
    return (
      '<div class="container page-body">' +
      LP.ui.emptyState({
        icon: "layers",
        title: t("distro.notFoundTitle"),
        text: t("distro.notFoundText"),
        action:
          '<a class="btn btn-primary" href="' + LP.routes.href("distros", null, LP.i18n.lang) + '">' +
          LP.icon("arrow-left") +
          LP.ui.esc(t("distro.backToDistros")) +
          "</a>"
      }) +
      "</div>"
    );
  }

  function related(distro) {
    var list = LP.data.distros || [];
    var cfg = LP.config || {};
    var preferred = cfg.preferredDistros || [];
    var demoted = cfg.demotedDistros || [];
    var scored = list
      .filter(function (item) {
        return item.id !== distro.id;
      })
      .map(function (item) {
        var score = 0;
        if (item.base === distro.base) score += 4;
        if (item.releaseStyle === distro.releaseStyle) score += 1;
        if (Math.abs(item.ease - distro.ease) <= 1) score += 1;
        item.purposes.forEach(function (purpose) {
          if (distro.purposes.indexOf(purpose) !== -1) score += 1;
        });
        if (preferred.indexOf(item.id) !== -1) score += 3;
        if (demoted.indexOf(item.id) !== -1) score -= 5;
        return { distro: item, score: score };
      })
      .sort(function (a, b) {
        return b.score - a.score;
      });

    return scored.slice(0, 3).map(function (entry) {
      return entry.distro;
    });
  }

  function relatedCard(distro) {
    var t = LP.ui.t;
    return (
      '<a class="distro-mini" href="' +
      LP.routes.href("distro", distro.id, LP.i18n.lang) +
      '">' +
      LP.ui.distroMark(distro) +
      "<div>" +
      '<h3 class="distro-mini-name">' +
      LP.ui.esc(distro.name) +
      "</h3>" +
      '<p class="distro-mini-tag">' +
      LP.ui.esc(LP.ui.pick(distro.tagline)) +
      "</p>" +
      '<span class="distro-cta">' +
      LP.ui.esc(t("distros.detailCta")) +
      LP.icon("arrow-right") +
      "</span>" +
      "</div>" +
      "</a>"
    );
  }

  function otherLinuxes(distro) {
    var t = LP.ui.t;
    var esc = LP.ui.esc;
    var picks = [
      { id: "linux-mint", text: t("why.pickMintText") },
      { id: "cachyos", text: t("why.pickCachyosText") },
      { id: "mx-linux", text: t("why.pickMxText") }
    ]
      .map(function (pick) {
        if (pick.id === distro.id) return "";
        var item = LP.data.distro(pick.id);
        if (!item) return "";
        return (
          '<a class="other-linux-card" href="' +
          LP.routes.href("distro", item.id, LP.i18n.lang) +
          '">' +
          '<div class="other-linux-head">' +
          LP.ui.distroMark(item) +
          "<div>" +
          '<h3 class="other-linux-name">' +
          esc(item.name) +
          "</h3>" +
          '<span class="badge badge-accent">' +
          esc(t("distro.recommendedBadge")) +
          "</span>" +
          "</div>" +
          "</div>" +
          '<p class="other-linux-text">' +
          esc(pick.text) +
          "</p>" +
          '<span class="other-linux-cta">' +
          esc(t("distros.detailCta")) +
          LP.icon("arrow-right") +
          "</span>" +
          "</a>"
        );
      })
      .join("");

    if (!picks) return "";

    return (
      '<section class="content-block other-linux" id="diger-linuxlar">' +
      '<h2 class="content-title">' +
      LP.icon("layers") +
      esc(t("distro.otherLinuxTitle")) +
      "</h2>" +
      '<p class="other-linux-lead">' +
      esc(t("distro.otherLinuxLead")) +
      "</p>" +
      '<div class="other-linux-grid">' +
      picks +
      "</div>" +
      '<p class="other-linux-note">' +
      LP.icon("info") +
      "<span>" +
      esc(t("distro.secondaryLinuxNote")) +
      ' <a href="' + LP.routes.href("distro", "ubuntu", LP.i18n.lang) + '">Ubuntu</a>' +
      "</span></p>" +
      "</section>"
    );
  }

  function fact(label, valueHtml) {
    return (
      '<div class="spec-row"><dt>' +
      LP.ui.esc(label) +
      "</dt><dd>" +
      valueHtml +
      "</dd></div>"
    );
  }

  function render() {
    var t = LP.ui.t;
    var esc = LP.ui.esc;
    var distro = current();

    if (!distro) return notFound();

    var desktops = LP.ui.listLabels(distro.desktops, "desktops");
    var purposes = LP.ui.listLabels(distro.purposes, "purposes");
    var hardware = LP.ui.listLabels(distro.hardware, "hardware");
    var releaseText = t("distros.releaseStyles." + distro.releaseStyle);

    var hero =
      '<section class="distro-hero">' +
      '<div class="container">' +
      LP.ui.breadcrumb([
        { label: t("common.homeLabel"), href: LP.routes.href("home", null, LP.i18n.lang) },
        { label: t("nav.distros"), href: LP.routes.href("distros", null, LP.i18n.lang) },
        { label: distro.name }
      ]) +
      '<div class="distro-hero-main">' +
      '<div class="distro-identity">' +
      LP.ui.distroMark(distro, "distro-mark-xl") +
      "<div>" +
      '<h1 class="distro-title">' +
      esc(distro.name) +
      "</h1>" +
      '<p class="distro-hero-tagline">' +
      esc(LP.ui.pick(distro.tagline)) +
      "</p>" +
      '<div class="distro-hero-badges">' +
      '<span class="badge">' +
      esc(t("distros.basedOnLabel") + ": " + LP.ui.pick(distro.basedOn)) +
      "</span>" +
      '<span class="badge">' +
      esc(releaseText) +
      "</span>" +
      '<span class="badge badge-muted">' +
      LP.ui.easeMeter(distro.ease) +
      esc(LP.ui.easeName(distro.ease)) +
      "</span>" +
      "</div>" +
      "</div>" +
      "</div>" +
      '<div class="distro-hero-actions">' +
      '<a class="btn btn-primary" href="' +
      esc(distro.website) +
      '" target="_blank" rel="noopener noreferrer">' +
      LP.icon("external-link") +
      esc(t("distro.website")) +
      "</a>" +
      '<a class="btn btn-secondary" href="' + LP.routes.href("chooser", null, LP.i18n.lang) + '">' +
      LP.icon("sparkles") +
      esc(t("nav.chooser")) +
      "</a>" +
      '<a class="btn btn-install-cta" href="' +
      LP.routes.href("distroinstall", distro.id, LP.i18n.lang) +
      '">' +
      LP.icon("download") +
      esc(t("distro.installCta", { name: distro.name })) +
      "</a>" +
      "</div>" +
      "</div>" +
      "</div>" +
      "</section>";

    var overview =
      '<section class="content-block">' +
      '<h2 class="content-title">' +
      LP.icon("file-text") +
      esc(t("distro.overviewTitle")) +
      "</h2>" +
      '<div class="prose"><p>' +
      esc(LP.ui.pick(distro.description)) +
      "</p></div>" +
      "</section>";

    var who =
      '<section class="content-block">' +
      '<h2 class="content-title">' +
      LP.icon("users") +
      esc(t("distro.forWhoTitle")) +
      "</h2>" +
      '<div class="distro-callout">' +
      LP.icon("info") +
      "<p>" +
      esc(LP.ui.pick(distro.forWho)) +
      "</p>" +
      "</div>" +
      "</section>";

    var highlights =
      '<section class="content-block">' +
      '<h2 class="content-title">' +
      LP.icon("star") +
      esc(t("distro.highlightsTitle")) +
      "</h2>" +
      '<ul class="check-list">' +
      (distro.highlights || [])
        .map(function (item) {
          return (
            "<li>" +
            LP.icon("check") +
            "<span>" +
            esc(LP.ui.pick(item)) +
            "</span></li>"
          );
        })
        .join("") +
      "</ul>" +
      "</section>";

    var firstStep =
      '<section class="content-block">' +
      '<h2 class="content-title">' +
      LP.icon("terminal") +
      esc(t("distro.firstStepTitle")) +
      "</h2>" +
      '<div class="distro-callout">' +
      LP.icon("sparkles") +
      "<p>" +
      esc(LP.ui.pick(distro.firstStep)) +
      "</p>" +
      "</div>" +
      "</section>";

    var specs =
      '<section class="panel" aria-label="' +
      esc(t("distro.specsTitle")) +
      '">' +
      '<div class="panel-head">' +
      '<h2 class="panel-title">' +
      LP.icon("list") +
      esc(t("distro.specsTitle")) +
      "</h2>" +
      "</div>" +
      '<dl class="spec-list">' +
      fact(t("distros.basedOnLabel"), esc(LP.ui.pick(distro.basedOn))) +
      fact(t("distros.packageLabel"), esc(distro.packageManager)) +
      fact(t("distros.desktopLabel"), esc(desktops.join(", "))) +
      fact(t("distros.releaseLabel"), esc(releaseText)) +
      fact(
        t("distros.easeLabel"),
        LP.ui.easeMeter(distro.ease) + " " + esc(LP.ui.easeName(distro.ease))
      ) +
      fact(
        t("distros.purposesLabel"),
        '<span class="tag-row">' +
          purposes
            .map(function (purpose) {
              return '<span class="tag">' + esc(purpose) + "</span>";
            })
            .join("") +
          "</span>"
      ) +
      fact(
        t("distros.hardwareLabel"),
        esc(hardware.join(", "))
      ) +
      fact(
        t("distro.website"),
        '<a href="' +
          esc(distro.website) +
          '" target="_blank" rel="noopener noreferrer">' +
          esc(distro.website.replace(/^https?:\/\//, "").replace(/\/$/, "")) +
          "</a>"
      ) +
      "</dl>" +
      '<p class="panel-note">' +
      LP.icon("info") +
      "<span>" +
      esc(t("distro.officialNote")) +
      "</span></p>" +
      "</section>";

    var relatedList = related(distro);

    return (
      hero +
      '<div class="container">' +
      '<div class="distro-layout">' +
      '<div class="distro-main">' +
      overview +
      who +
      highlights +
      otherLinuxes(distro) +
      firstStep +
      (relatedList.length
        ? '<section class="content-block">' +
          '<h2 class="content-title">' +
          LP.icon("layers") +
          esc(t("distro.relatedTitle")) +
          "</h2>" +
          '<div class="distro-mini-grid">' +
          relatedList.map(relatedCard).join("") +
          "</div>" +
          "</section>"
        : "") +
      "</div>" +
      '<aside class="distro-aside">' +
      specs +
      "</aside>" +
      "</div>" +
      "</div>"
    );
  }

  return {
    render: render,
    meta: function () {
      var distro = current();
      if (!distro) {
        return {
          title: LP.i18n.t("distro.notFoundTitle") + " — " + (LP.config.name || "PickFOSS")
        };
      }
      return {
        title: distro.name + " — " + (LP.config.name || "PickFOSS"),
        description: LP.ui.pick(distro.tagline)
      };
    }
  };
})();
