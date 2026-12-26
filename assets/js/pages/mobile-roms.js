window.LP = window.LP || {};
LP.pages = LP.pages || {};

LP.pages.mobileroms = (function () {
  "use strict";

  var FILTERS = [
    { id: "all", key: "mobile.roms.filterAll" },
    { id: "privacy", key: "mobile.roms.filterPrivacy" },
    { id: "security", key: "mobile.roms.filterSecurity" },
    { id: "custom", key: "mobile.roms.filterCustom" },
    { id: "googlefree", key: "mobile.roms.filterGoogleFree" },
    { id: "pixel", key: "mobile.roms.filterPixel" },
    { id: "gaming", key: "mobile.roms.filterGaming" },
    { id: "active", key: "mobile.roms.filterActive" }
  ];

  var state = { query: "", filter: "all" };

  function normalize(value) {
    return String(value == null ? "" : value)
      .toLocaleLowerCase("tr")
      .replace(/ı/g, "i")
      .replace(/i̇/g, "i")
      .replace(/ç/g, "c")
      .replace(/ğ/g, "g")
      .replace(/ö/g, "o")
      .replace(/ş/g, "s")
      .replace(/ü/g, "u")
      .replace(/[âîû]/g, function (ch) {
        return { "â": "a", "î": "i", "û": "u" }[ch];
      })
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
  }

  function esc(value) {
    return LP.ui.esc(value);
  }

  function t(key, vars) {
    return LP.i18n.t(key, vars);
  }

  function pick(value) {
    return LP.ui.pick(value);
  }

  function gmsLabel(rom) {
    var names = {
      none: "gmsNone",
      sandboxed: "gmsSandboxed",
      microg: "gmsMicrog",
      gapps: "gmsGapps",
      optional: "gmsOptional",
      vanilla: "gmsVanilla"
    };
    return t("mobile.common." + (names[rom.gms] || "gmsVanilla"));
  }

  function romLogo(rom, extraClass) {
    return (
      '<span class="m-rom-logo m-logo-' +
      (rom.logoBg === "dark" ? "dark" : "light") +
      (extraClass ? " " + extraClass : "") +
      '">' +
      '<img src="' +
      esc(rom.logo) +
      '" alt="" loading="eager" width="56" height="56">' +
      "</span>"
    );
  }

  function haystack(rom) {
    var parts = [
      rom.id,
      rom.name,
      pick(rom.tagline),
      pick(rom.description),
      pick(rom.base),
      gmsLabel(rom),
      rom.android,
      (rom.features || []).join(" ")
    ];
    return normalize(parts.join(" "));
  }

  function matchesFilter(rom, filter) {
    if (filter === "privacy") return (rom.ratings && rom.ratings.privacy) >= 4;
    if (filter === "security") return (rom.ratings && rom.ratings.security) >= 4;
    if (filter === "custom") return (rom.ratings && rom.ratings.customization) >= 4;
    if (filter === "googlefree") {
      return (
        rom.gms === "none" ||
        rom.gms === "microg" ||
        rom.gms === "sandboxed" ||
        (rom.features || []).indexOf("degoogled") !== -1
      );
    }
    if (filter === "pixel") return Boolean(rom.pixelLike);
    if (filter === "gaming") return (rom.features || []).indexOf("gaming") !== -1;
    if (filter === "active") return rom.status === "active";
    return true;
  }

  function filteredRoms() {
    var tokens = normalize(state.query).split(/\s+/).filter(Boolean);
    return (LP.data.mobileRoms || []).filter(function (rom) {
      if (!matchesFilter(rom, state.filter)) return false;
      if (!tokens.length) return true;
      var hay = haystack(rom);
      return tokens.every(function (token) {
        return hay.indexOf(token) !== -1;
      });
    });
  }

  function card(rom) {
    var shot = rom.screenshots && rom.screenshots[0];
    var ratings = rom.ratings || {};
    function meter(label, value) {
      var bars = "";
      for (var i = 1; i <= 5; i++) {
        bars += '<i class="' + (i <= value ? "on" : "") + '"></i>';
      }
      return (
        '<span class="m-meter" title="' +
        esc(label + " " + value + "/5") +
        '">' +
        '<span class="m-meter-label">' +
        esc(label) +
        "</span>" +
        '<span class="m-meter-bars">' +
        bars +
        "</span></span>"
      );
    }
    return (
      '<a class="m-rom-card" href="' +
      LP.routes.href("mobilerom", rom.id, LP.i18n.lang) +
      '">' +
      '<span class="m-rom-card-media">' +
      (shot
        ? '<img src="' + esc(shot.src) + '" alt="' + esc(pick(shot.caption)) + '" loading="lazy" width="' + (shot.width || 450) + '" height="' + (shot.height || 1000) + '">'
        : "") +
      romLogo(rom, "m-rom-card-logo") +
      "</span>" +
      '<span class="m-rom-card-body">' +
      '<span class="m-rom-card-head">' +
      '<span class="m-rom-card-name">' +
      esc(rom.name) +
      "</span>" +
      (rom.status === "discontinued"
        ? '<span class="badge badge-muted">' + esc(t("mobile.roms.discontinuedBadge")) + "</span>"
        : rom.featured
        ? '<span class="badge badge-accent">' + LP.icon("star") + esc(t("mobile.roms.featuredBadge")) + "</span>"
        : "") +
      "</span>" +
      '<span class="m-rom-card-tag">' +
      esc(pick(rom.tagline)) +
      "</span>" +
      '<span class="m-rom-card-badges">' +
      '<span class="badge badge-muted">' + esc(t("mobile.roms.androidShort", { v: rom.android })) + "</span>" +
      '<span class="badge">' + esc(gmsLabel(rom)) + "</span>" +
      '<span class="badge badge-muted">' + esc(t("mobile.roms.devicesCount", { n: rom.officialCount || 0 })) + "</span>" +
      "</span>" +
      '<span class="m-rom-card-meters">' +
      meter(t("mobile.rom.ratingPrivacy"), ratings.privacy || 0) +
      meter(t("mobile.rom.ratingSecurity"), ratings.security || 0) +
      meter(t("mobile.rom.ratingCustomization"), ratings.customization || 0) +
      "</span>" +
      '<span class="m-rom-card-foot">' +
      '<span class="m-rom-card-base">' + esc(pick(rom.base)) + "</span>" +
      '<span class="m-rom-card-cta">' + esc(t("mobile.roms.detailCta")) + LP.icon("arrow-right") + "</span>" +
      "</span>" +
      "</span>" +
      "</a>"
    );
  }

  function listHtml() {
    var list = filteredRoms();
    if (!list.length) {
      return LP.ui.emptyState({
        icon: "filter",
        title: t("mobile.roms.emptyTitle"),
        text: t("mobile.roms.emptyText"),
        action:
          '<button type="button" class="btn btn-secondary" id="m-roms-clear">' +
          LP.icon("x") +
          esc(t("mobile.roms.clearFilters")) +
          "</button>"
      });
    }
    return list.map(card).join("");
  }

  function countText(shown, total) {
    return t("mobile.roms.count", { shown: shown, total: total });
  }

  function render() {
    var total = (LP.data.mobileRoms || []).length;
    var shown = filteredRoms().length;
    var head = LP.ui.pageHead({
      breadcrumb: LP.ui.breadcrumb([
        { label: t("common.homeLabel"), href: LP.routes.href("home", null, LP.i18n.lang) },
        { label: t("nav.mobile"), href: LP.routes.href("mobile", null, LP.i18n.lang) },
        { label: t("mobile.roms.title") }
      ]),
      icon: "layers",
      title: t("mobile.roms.title"),
      lead: t("mobile.roms.lead"),
      meta: [t("mobile.common.devices", { n: shown })]
    });
    var chips = FILTERS.map(function (item) {
      var active = state.filter === item.id;
      return (
        '<button type="button" class="chip' +
        (active ? " is-active" : "") +
        '" data-m-rom-filter="' +
        item.id +
        '" aria-pressed="' +
        active +
        '">' +
        esc(t(item.key)) +
        "</button>"
      );
    }).join("");
    var controls =
      '<div class="m-controls" id="m-roms-controls">' +
      '<div class="field search-field">' +
      '<label class="visually-hidden" for="m-roms-search">' +
      esc(t("mobile.roms.filterLabel")) +
      "</label>" +
      '<span class="field-icon">' +
      LP.icon("search") +
      "</span>" +
      '<input type="search" id="m-roms-search" class="input" autocomplete="off" placeholder="' +
      esc(t("mobile.roms.searchPlaceholder")) +
      '" value="' +
      esc(state.query) +
      '">' +
      '<button type="button" class="field-clear"' +
      (state.query ? "" : " hidden") +
      ' id="m-roms-search-clear" aria-label="' +
      esc(t("search.clear")) +
      '">' +
      LP.icon("x") +
      "</button></div>" +
      '<div class="chip-row" role="group" aria-label="' +
      esc(t("mobile.roms.filterLabel")) +
      '">' +
      chips +
      "</div>" +
      '<p class="result-count" id="m-roms-count" aria-live="polite">' +
      esc(countText(shown, total)) +
      "</p>" +
      "</div>";
    return (
      '<div class="container">' +
      head +
      "</div>" +
      '<div class="container page-body">' +
      controls +
      '<div class="m-rom-grid" id="m-roms-list">' +
      listHtml() +
      "</div>" +
      "</div>"
    );
  }

  function sync() {
    var total = (LP.data.mobileRoms || []).length;
    var listEl = document.getElementById("m-roms-list");
    var countEl = document.getElementById("m-roms-count");
    var clearInput = document.getElementById("m-roms-search-clear");
    if (listEl) listEl.innerHTML = listHtml();
    if (countEl) countEl.textContent = countText(filteredRoms().length, total);
    if (clearInput) clearInput.hidden = !state.query;
    Array.prototype.slice
      .call(document.querySelectorAll("[data-m-rom-filter]"))
      .forEach(function (button) {
        var active = button.getAttribute("data-m-rom-filter") === state.filter;
        button.classList.toggle("is-active", active);
        button.setAttribute("aria-pressed", String(active));
      });
    bindClear();
  }

  function bindClear() {
    var emptyClear = document.getElementById("m-roms-clear");
    if (emptyClear) {
      emptyClear.addEventListener("click", function () {
        state.query = "";
        state.filter = "all";
        var input = document.getElementById("m-roms-search");
        if (input) input.value = "";
        sync();
      });
    }
  }

  function wire() {
    var input = document.getElementById("m-roms-search");
    var clear = document.getElementById("m-roms-search-clear");
    if (input) {
      input.addEventListener("input", function () {
        state.query = input.value.slice(0, 80);
        sync();
      });
    }
    if (clear) {
      clear.addEventListener("click", function () {
        state.query = "";
        if (input) {
          input.value = "";
          input.focus();
        }
        sync();
      });
    }
    Array.prototype.slice
      .call(document.querySelectorAll("[data-m-rom-filter]"))
      .forEach(function (button) {
        button.addEventListener("click", function () {
          state.filter = button.getAttribute("data-m-rom-filter") || "all";
          sync();
        });
      });
    bindClear();
  }

  return { render: render, wire: wire };
})();
