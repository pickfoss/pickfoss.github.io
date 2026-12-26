window.LP = window.LP || {};
LP.pages = LP.pages || {};

LP.pages.mobilecredits = (function () {
  "use strict";

  function esc(value) {
    return LP.ui.esc(value);
  }

  function t(key, vars) {
    return LP.i18n.t(key, vars);
  }

  function pick(value) {
    return LP.ui.pick(value);
  }

  function sourceLink(url, label) {
    if (!url) return esc(label || "—");
    return (
      '<a href="' +
      esc(url) +
      '" target="_blank" rel="noopener noreferrer">' +
      esc(label || url) +
      "</a>"
    );
  }

  function render() {
    var roms = LP.data.mobileRoms || [];
    var devices = LP.data.mobileDevices || [];

    var romRows = roms
      .map(function (rom) {
        var logoCredit =
          '<tr class="m-credit-sub"><td colspan="4"><strong>' +
          esc(rom.name) +
          "</strong> — logo: " +
          sourceLink(rom.logoSrc, rom.logoAuthor || rom.name) +
          " · " +
          esc(rom.logoLicense || "") +
          "</td></tr>";
        var shots = (rom.screenshots || [])
          .map(function (shot) {
            var credit = shot.credit || {};
            return (
              "<tr>" +
              "<td>" +
              esc(rom.name) +
              "</td>" +
              "<td>" +
              "<code>" +
              esc(shot.src.split("/").pop()) +
              "</code><br><span class=\"m-credit-caption\">" +
              esc(pick(shot.caption)) +
              "</span></td>" +
              "<td>" +
              esc(credit.author || "—") +
              "</td>" +
              "<td>" +
              esc(credit.license || "—") +
              "<br>" +
              sourceLink(credit.source, t("mobile.credits.sourceLabel")) +
              "</td>" +
              "</tr>"
            );
          })
          .join("");
        return logoCredit + shots;
      })
      .join("");

    var brandCredits = (LP.data.mobileBrands || [])
      .filter(function (brand) {
        return brand.icon;
      })
      .map(function (brand) {
        return (
          '<li><img src="' +
          esc(brand.icon) +
          '" alt="" width="20" height="20" loading="lazy"> ' +
          esc(brand.name) +
          ' — <code>' +
          esc(brand.icon.split("/").pop()) +
          "</code> · " +
          sourceLink((brand.iconCredit && brand.iconCredit.source) || "", (brand.iconCredit && brand.iconCredit.author) || "Simple Icons") +
          " · " +
          esc((brand.iconCredit && brand.iconCredit.license) || "") +
          "</li>"
        );
      })
      .join("");

    var deviceRows = devices
      .map(function (device) {
        var credit = device.imageCredit || {};
        return (
          "<tr>" +
          "<td>" +
          esc(device.vendor + " " + device.name) +
          "</td>" +
          "<td><code>" +
          esc(device.codename) +
          "</code></td>" +
          "<td>" +
          sourceLink(credit.source, t("mobile.device.wikiSource")) +
          "</td>" +
          "<td>" +
          esc(credit.author || "—") +
          " · " +
          esc(credit.license || "—") +
          "</td>" +
          "</tr>"
        );
      })
      .join("");

    var head = LP.ui.pageHead({
      breadcrumb: LP.ui.breadcrumb([
        { label: t("common.homeLabel"), href: LP.routes.href("home", null, LP.i18n.lang) },
        { label: t("nav.mobile"), href: LP.routes.href("mobile", null, LP.i18n.lang) },
        { label: t("mobile.credits.title") }
      ]),
      icon: "image",
      title: t("mobile.credits.title"),
      lead: t("mobile.credits.lead"),
      meta: [t("mobile.common.screenshots", { n: roms.reduce(function (sum, rom) {
        return sum + (rom.screenshots || []).length;
      }, 0) })]
    });

    return (
      '<div class="container">' +
      head +
      "</div>" +
      '<div class="container page-body m-credits-body">' +
      '<div class="m-callout m-callout-warn">' +
      LP.icon("info") +
      "<div><strong>" +
      esc(t("mobile.credits.noteTitle")) +
      "</strong><p>" +
      esc(t("mobile.credits.note")) +
      "</p></div></div>" +
      '<section class="content-block m-detail-block">' +
      '<h2 class="content-title">' +
      LP.icon("layers") +
      esc(t("mobile.credits.romSection")) +
      "</h2>" +
      '<div class="m-table-wrap"><table class="m-credit-table">' +
      "<thead><tr><th>" +
      esc(t("mobile.credits.romLabel")) +
      "</th><th>" +
      esc(t("mobile.credits.imageLabel")) +
      "</th><th>" +
      esc(t("mobile.credits.authorLabel")) +
      "</th><th>" +
      esc(t("mobile.credits.licenseLabel")) +
      " / " +
      esc(t("mobile.credits.sourceLabel")) +
      "</th></tr></thead><tbody>" +
      romRows +
      "</tbody></table></div>" +
      "</section>" +
      '<section class="content-block m-detail-block">' +
      '<h2 class="content-title">' +
      LP.icon("smartphone") +
      esc(t("mobile.credits.brandSection")) +
      "</h2>" +
      '<p class="m-prose">' +
      esc(t("mobile.credits.brandIcons")) +
      "</p>" +
      '<ul class="m-brand-credit-list">' +
      brandCredits +
      "</ul>" +
      "</section>" +
      '<section class="content-block m-detail-block">' +
      '<h2 class="content-title">' +
      LP.icon("smartphone") +
      esc(t("mobile.credits.appSection")) +
      "</h2>" +
      '<p class="m-prose">' +
      esc(t("mobile.credits.appIcons")) +
      "</p>" +
      '<ul class="m-brand-credit-list">' +
      (LP.data.mobileApps || [])
        .filter(function (app) {
          return app.icon;
        })
        .map(function (app) {
          return (
            '<li><img src="' +
            esc(app.icon) +
            '" alt="" width="18" height="18" loading="lazy"> ' +
            esc(app.name) +
            ' — <code>' +
            esc(app.package) +
            "</code> · " +
            (app.fdroid
              ? sourceLink(app.fdroid, "F-Droid")
              : sourceLink(
                  app.source || app.website,
                  /github\.com/i.test(app.source || "")
                    ? "GitHub"
                    : /gitlab\.com/i.test(app.source || "")
                    ? "GitLab"
                    : /codeberg\.org/i.test(app.source || "")
                    ? "Codeberg"
                    : t("mobile.credits.sourceLabel")
                )) +
            "</li>"
          );
        })
        .join("") +
      "</ul>" +
      "</section>" +
      '<section class="content-block m-detail-block">' +
      '<h2 class="content-title">' +
      LP.icon("image") +
      esc(t("mobile.credits.deviceSection")) +
      "</h2>" +
      '<p class="m-prose">' +
      esc(t("mobile.credits.allDeviceCredit")) +
      " (" +
      esc(String(devices.length)) +
      ")</p>" +
      '<div class="m-table-wrap"><table class="m-credit-table">' +
      "<thead><tr><th>" +
      esc(t("mobile.credits.deviceLabel")) +
      "</th><th>" +
      esc(t("mobile.credits.codenameLabel")) +
      "</th><th>" +
      esc(t("mobile.credits.sourceLabel")) +
      "</th><th>" +
      esc(t("mobile.credits.authorLabel")) +
      " / " +
      esc(t("mobile.credits.licenseLabel")) +
      "</th></tr></thead><tbody>" +
      deviceRows +
      "</tbody></table></div>" +
      "</section>" +
      '<a class="btn btn-secondary" href="' +
      LP.routes.href("mobile", null, LP.i18n.lang) +
      '">' +
      LP.icon("arrow-left") +
      esc(t("mobile.credits.backToMobile")) +
      "</a>" +
      "</div>"
    );
  }

  return { render: render };
})();
