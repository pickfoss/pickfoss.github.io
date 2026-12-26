window.LP = window.LP || {};
LP.pages = LP.pages || {};

LP.pages.mobiledevices = (function () {
  "use strict";

  var state = {
    query: "",
    brand: "all",
    rom: "all",
    year: "all",
    initialized: false
  };

  function esc(value) {
    return LP.ui.esc(value);
  }

  function t(key, vars) {
    return LP.i18n.t(key, vars);
  }

  function pick(value) {
    return LP.ui.pick(value);
  }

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

  function initState() {
    if (state.initialized) return;
    state.initialized = true;
    try {
      var params = new URLSearchParams(window.location.search || "");
      var q = params.get("q");
      var brand = params.get("brand");
      var rom = params.get("rom");
      var year = params.get("year");
      if (q) state.query = q.slice(0, 80);
      if (brand && LP.data.mobileBrand(brand)) state.brand = brand;
      if (rom && LP.data.mobileRom(rom)) state.rom = rom;
      if (year && ["all", "2024", "2022", "2020", "old"].indexOf(year) !== -1) {
        state.year = year;
      }
    } catch (_) {}
  }

  function romName(id) {
    var rom = LP.data.mobileRom(id);
    return rom ? rom.name : id;
  }

  function matchesYear(device, year) {
    if (year === "all") return true;
    var y = device.releaseYear || 0;
    if (year === "2024") return y >= 2024;
    if (year === "2022") return y >= 2022;
    if (year === "2020") return y >= 2020;
    if (year === "old") return y > 0 && y <= 2019;
    return true;
  }

  function haystack(device) {
    var specs = device.specs || {};
    var roms = (device.support || []).map(function (entry) {
      return romName(entry.rom);
    });
    return normalize(
      [
        device.name,
        device.codename,
        (device.aliases || []).join(" "),
        device.vendor,
        device.brandName,
        device.releaseYear || "",
        specs.soc || "",
        specs.ram || "",
        specs.currentVersion || "",
        roms.join(" ")
      ].join(" ")
    );
  }

  function filteredDevices() {
    var tokens = normalize(state.query).split(/\s+/).filter(Boolean);
    return (LP.data.mobileDevices || []).filter(function (device) {
      if (state.brand !== "all" && device.brandId !== state.brand) return false;
      if (state.rom !== "all") {
        var supported = (device.support || []).some(function (entry) {
          return entry.rom === state.rom;
        });
        if (!supported) return false;
      }
      if (!matchesYear(device, state.year)) return false;
      if (!tokens.length) return true;
      var hay = haystack(device);
      return tokens.every(function (token) {
        return hay.indexOf(token) !== -1;
      });
    });
  }

  function deviceCard(device) {
    var romEntries = device.support || [];
    var pills = romEntries.slice(0, 3).map(function (entry) {
      var rom = LP.data.mobileRom(entry.rom);
      return (
        '<span class="m-rom-pill" title="' +
        esc(rom ? rom.name : entry.rom) +
        '">' +
        esc(rom ? rom.short || rom.name : entry.rom) +
        "</span>"
      );
    });
    if (romEntries.length > 3) {
      pills.push('<span class="m-rom-pill m-rom-pill-more">+' + (romEntries.length - 3) + "</span>");
    }
    var specs = device.specs || {};
    return (
      '<a class="m-device-card" href="' +
      LP.routes.href("mobiledevice", device.id, LP.i18n.lang) +
      '" data-brand="' +
      esc(device.brandId) +
      '">' +
      '<span class="m-device-card-img">' +
      '<img src="' +
      esc(device.image) +
      '" alt="' +
      esc(device.name) +
      '" loading="lazy" width="' +
      (device.imageWidth || 300) +
      '" height="' +
      (device.imageHeight || 300) +
      '">' +
      "</span>" +
      '<span class="m-device-card-body">' +
      '<span class="m-device-card-vendor">' +
      esc(device.vendor) +
      (device.releaseYear ? " · " + esc(String(device.releaseYear)) : "") +
      "</span>" +
      '<span class="m-device-card-name">' +
      esc(device.name) +
      "</span>" +
      '<span class="m-device-card-code">' +
      esc(device.codename) +
      (specs.soc ? " · " + esc(specs.soc) : "") +
      "</span>" +
      '<span class="m-device-card-roms">' +
      pills.join("") +
      "</span>" +
      "</span>" +
      "</a>"
    );
  }

  function listHtml() {
    var list = filteredDevices();
    if (!list.length) {
      return LP.ui.emptyState({
        icon: "filter",
        title: t("mobile.devices.emptyTitle"),
        text: t("mobile.devices.emptyText"),
        action:
          '<button type="button" class="btn btn-secondary" id="m-devices-clear">' +
          LP.icon("x") +
          esc(t("mobile.devices.clearFilters")) +
          "</button>"
      });
    }
    return list.map(deviceCard).join("");
  }

  function countText(shown, total) {
    return t("mobile.devices.count", { shown: shown, total: total });
  }

  function brandButton(brand, active) {
    var inner = brand.icon
      ? '<img src="' +
        esc(brand.icon) +
        '" alt="" loading="lazy" width="22" height="22">'
      : '<span class="m-brand-mono" style="background:' +
        esc(brand.color || "#607d8b") +
        '">' +
        esc(brand.name.slice(0, 2).toUpperCase()) +
        "</span>";
    return (
      '<button type="button" class="m-brand-btn' +
      (active ? " is-active" : "") +
      '" data-m-brand="' +
      esc(brand.id) +
      '" aria-pressed="' +
      active +
      '">' +
      '<span class="m-brand-btn-icon">' +
      inner +
      "</span>" +
      '<span class="m-brand-btn-name">' +
      esc(brand.name) +
      "</span>" +
      '<span class="m-brand-btn-count">' +
      esc(String(brand.deviceCount || 0)) +
      "</span>" +
      "</button>"
    );
  }

  function brandButtonsHtml() {
    var brands = LP.data.mobileBrands || [];
    var allActive = state.brand === "all";
    return (
      '<button type="button" class="m-brand-btn m-brand-btn-all' +
      (allActive ? " is-active" : "") +
      '" data-m-brand="all" aria-pressed="' +
      allActive +
      '">' +
      '<span class="m-brand-btn-icon">' +
      LP.icon("grid-2x2") +
      "</span>" +
      '<span class="m-brand-btn-name">' +
      esc(t("mobile.devices.allBrands")) +
      "</span>" +
      '<span class="m-brand-btn-count">' +
      esc(String((LP.data.mobileDevices || []).length)) +
      "</span>" +
      "</button>" +
      brands.map(function (brand) {
        return brandButton(brand, state.brand === brand.id);
      }).join("")
    );
  }

  function romOptionsHtml() {
    return (
      '<option value="all">' +
      esc(t("mobile.devices.allRoms")) +
      "</option>" +
      (LP.data.mobileRoms || [])
        .map(function (rom) {
          return (
            '<option value="' +
            esc(rom.id) +
            '"' +
            (state.rom === rom.id ? " selected" : "") +
            ">" +
            esc(rom.name) +
            "</option>"
          );
        })
        .join("")
    );
  }

  function yearOptionsHtml() {
    var options = [
      ["all", "yearAll"],
      ["2024", "year2024"],
      ["2022", "year2022"],
      ["2020", "year2020"],
      ["old", "yearOld"]
    ];
    return options
      .map(function (item) {
        return (
          '<option value="' +
          item[0] +
          '"' +
          (state.year === item[0] ? " selected" : "") +
          ">" +
          esc(t("mobile.devices." + item[1])) +
          "</option>"
        );
      })
      .join("");
  }

  function render() {
    initState();
    var total = (LP.data.mobileDevices || []).length;
    var shown = filteredDevices().length;
    var head = LP.ui.pageHead({
      breadcrumb: LP.ui.breadcrumb([
        { label: t("common.homeLabel"), href: LP.routes.href("home", null, LP.i18n.lang) },
        { label: t("nav.mobile"), href: LP.routes.href("mobile", null, LP.i18n.lang) },
        { label: t("mobile.devices.title") }
      ]),
      icon: "smartphone",
      title: t("mobile.devices.title"),
      lead: t("mobile.devices.lead"),
      meta: [t("mobile.common.devices", { n: total })]
    });
    var controls =
      '<div class="m-device-controls" id="m-device-controls">' +
      '<div class="m-device-search-row">' +
      '<div class="field search-field">' +
      '<label class="visually-hidden" for="m-device-search">' +
      esc(t("mobile.devices.searchLabel")) +
      "</label>" +
      '<span class="field-icon">' +
      LP.icon("search") +
      "</span>" +
      '<input type="search" id="m-device-search" class="input" autocomplete="off" placeholder="' +
      esc(t("mobile.devices.searchPlaceholder")) +
      '" value="' +
      esc(state.query) +
      '">' +
      '<button type="button" class="field-clear"' +
      (state.query ? "" : " hidden") +
      ' id="m-device-search-clear" aria-label="' +
      esc(t("search.clear")) +
      '">' +
      LP.icon("x") +
      "</button></div>" +
      '<div class="m-select-group">' +
      '<label class="m-select-field"><span class="visually-hidden">' +
      esc(t("mobile.devices.romFilterLabel")) +
      '</span><select id="m-device-rom" class="input m-select">' +
      romOptionsHtml() +
      "</select></label>" +
      '<label class="m-select-field"><span class="visually-hidden">' +
      esc(t("mobile.devices.yearFilterLabel")) +
      '</span><select id="m-device-year" class="input m-select">' +
      yearOptionsHtml() +
      "</select></label>" +
      "</div>" +
      "</div>" +
      '<div class="m-brand-grid" id="m-brand-buttons" role="group" aria-label="' +
      esc(t("mobile.devices.brandsLabel")) +
      '">' +
      brandButtonsHtml() +
      "</div>" +
      '<p class="result-count" id="m-device-count" aria-live="polite">' +
      esc(countText(shown, total)) +
      "</p>" +
      "</div>";
    return (
      '<div class="container">' +
      head +
      "</div>" +
      '<div class="container page-body">' +
      controls +
      '<div class="m-device-grid" id="m-device-list">' +
      listHtml() +
      "</div>" +
      "</div>"
    );
  }

  function writeUrl() {
    try {
      if (!window.history || typeof window.history.replaceState !== "function") return;
      var params = new URLSearchParams();
      if (state.query) params.set("q", state.query);
      if (state.brand !== "all") params.set("brand", state.brand);
      if (state.rom !== "all") params.set("rom", state.rom);
      if (state.year !== "all") params.set("year", state.year);
      var qs = params.toString();
      var next = window.location.pathname + (qs ? "?" + qs : "") + (window.location.hash || "");
      window.history.replaceState(window.history.state, "", next);
    } catch (_) {}
  }

  function bindClear() {
    var emptyClear = document.getElementById("m-devices-clear");
    if (emptyClear) {
      emptyClear.addEventListener("click", function () {
        state.query = "";
        state.brand = "all";
        state.rom = "all";
        state.year = "all";
        var input = document.getElementById("m-device-search");
        if (input) input.value = "";
        sync();
        writeUrl();
      });
    }
  }

  function sync() {
    var total = (LP.data.mobileDevices || []).length;
    var listEl = document.getElementById("m-device-list");
    var countEl = document.getElementById("m-device-count");
    var clearInput = document.getElementById("m-device-search-clear");
    if (listEl) listEl.innerHTML = listHtml();
    if (countEl) countEl.textContent = countText(filteredDevices().length, total);
    if (clearInput) clearInput.hidden = !state.query;
    var brandWrap = document.getElementById("m-brand-buttons");
    if (brandWrap) {
      brandWrap.innerHTML = brandButtonsHtml();
      bindBrandButtons();
    }
    var romSelect = document.getElementById("m-device-rom");
    var yearSelect = document.getElementById("m-device-year");
    if (romSelect) romSelect.value = state.rom;
    if (yearSelect) yearSelect.value = state.year;
    bindClear();
  }

  function bindBrandButtons() {
    Array.prototype.slice
      .call(document.querySelectorAll("[data-m-brand]"))
      .forEach(function (button) {
        button.addEventListener("click", function () {
          state.brand = button.getAttribute("data-m-brand") || "all";
          sync();
          writeUrl();
        });
      });
  }

  function wire() {
    initState();
    var input = document.getElementById("m-device-search");
    var clear = document.getElementById("m-device-search-clear");
    var romSelect = document.getElementById("m-device-rom");
    var yearSelect = document.getElementById("m-device-year");
    if (input) {
      input.addEventListener("input", function () {
        state.query = input.value.slice(0, 80);
        sync();
        writeUrl();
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
        writeUrl();
      });
    }
    if (romSelect) {
      romSelect.addEventListener("change", function () {
        state.rom = romSelect.value || "all";
        sync();
        writeUrl();
      });
    }
    if (yearSelect) {
      yearSelect.addEventListener("change", function () {
        state.year = yearSelect.value || "all";
        sync();
        writeUrl();
      });
    }
    bindBrandButtons();
    bindClear();
  }

  return { render: render, wire: wire };
})();
