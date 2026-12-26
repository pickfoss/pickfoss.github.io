window.LP = window.LP || {};

LP.theme = (function () {
  "use strict";

  var STORAGE_KEY = "lp-theme";
  var PALETTE_KEY = "lp-palette";
  var DEFAULT_THEME = "dark";
  var DEFAULT_PALETTE = "teal";
  var PALETTES = [
    {
      id: "teal",
      swatch: {
        light: ["#1f6a5b", "#b4562b", "#d2c19b"],
        dark: ["#5fc9bd", "#e2a35a", "#0b1012"]
      }
    },
    {
      id: "violet",
      swatch: {
        light: ["#5b3fa8", "#b23a6a", "#d2c19b"],
        dark: ["#b8a1ff", "#f28bb5", "#0b1012"]
      }
    },
    {
      id: "ocean",
      swatch: {
        light: ["#1f5d8f", "#b9452e", "#d2c19b"],
        dark: ["#6cb8f2", "#ef9a78", "#0b1012"]
      }
    },
    {
      id: "forest",
      swatch: {
        light: ["#2f6b3c", "#8a5d0c", "#d2c19b"],
        dark: ["#7fd39a", "#e8c468", "#0b1012"]
      }
    },
    {
      id: "rose",
      swatch: {
        light: ["#a6315a", "#2a7062", "#d2c19b"],
        dark: ["#f08fb5", "#6fd1c0", "#0b1012"]
      }
    },
    {
      id: "slate",
      swatch: {
        light: ["#3f5b6b", "#b05a2a", "#d2c19b"],
        dark: ["#a9bcc7", "#e39a6b", "#0b1012"]
      }
    }
  ];
  var THEME_COLORS = { dark: "#0b1012", light: "#d2c19b" };
  var current = DEFAULT_THEME;
  var currentPalette = DEFAULT_PALETTE;

  function normalizeTheme(value) {
    return value === "light" ? "light" : "dark";
  }

  function normalizePalette(value) {
    for (var i = 0; i < PALETTES.length; i++) {
      if (PALETTES[i].id === value) return value;
    }
    return DEFAULT_PALETTE;
  }

  function readPreference(key) {
    try {
      return LP.prefs.get(key);
    } catch (_) {
      return null;
    }
  }

  function savePreference(key, value) {
    try {
      LP.prefs.set(key, value);
    } catch (_) {}
  }

  function apply(theme, palette) {
    current = normalizeTheme(theme);
    currentPalette = normalizePalette(
      palette === undefined ? currentPalette : palette
    );
    var root = document.documentElement;
    root.setAttribute("data-theme", current);
    root.setAttribute("data-palette", currentPalette);

    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute("content", THEME_COLORS[current]);
    }

    document.dispatchEvent(
      new CustomEvent("lp:themechange", {
        detail: { theme: current, palette: currentPalette }
      })
    );
  }

  function init() {
    apply(
      normalizeTheme(readPreference(STORAGE_KEY)),
      normalizePalette(readPreference(PALETTE_KEY))
    );
  }

  function sync() {
    var storedTheme = normalizeTheme(readPreference(STORAGE_KEY));
    var storedPalette = normalizePalette(readPreference(PALETTE_KEY));
    if (storedTheme === current && storedPalette === currentPalette) {
      return false;
    }
    apply(storedTheme, storedPalette);
    savePreference(STORAGE_KEY, current);
    savePreference(PALETTE_KEY, currentPalette);
    return true;
  }

  function toggle() {
    apply(current === "dark" ? "light" : "dark", currentPalette);
    savePreference(STORAGE_KEY, current);
    return current;
  }

  function setTheme(theme) {
    var next = normalizeTheme(theme);
    if (next === current) return current;
    apply(next, currentPalette);
    savePreference(STORAGE_KEY, current);
    return current;
  }

  function setPalette(palette) {
    var next = normalizePalette(palette);
    if (next === currentPalette) return currentPalette;
    apply(current, next);
    savePreference(PALETTE_KEY, currentPalette);
    return currentPalette;
  }

  return {
    init: init,
    sync: sync,
    apply: apply,
    toggle: toggle,
    setTheme: setTheme,
    setPalette: setPalette,
    palettes: PALETTES,
    get current() {
      return current;
    },
    get palette() {
      return currentPalette;
    }
  };
})();
