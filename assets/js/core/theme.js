window.LP = window.LP || {};

LP.theme = (function () {
  "use strict";

  var STORAGE_KEY = "lp-theme";
  var current = "dark";

  function readPreference() {
    try {
      return LP.prefs.get(STORAGE_KEY);
    } catch (_) {
      return null;
    }
  }

  function savePreference(value) {
    try {
      LP.prefs.set(STORAGE_KEY, value);
    } catch (_) {}
  }

  function apply(theme) {
    current = theme === "dark" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", current);

    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute("content", current === "dark" ? "#0b1012" : "#d2c19b");
    }

    document.dispatchEvent(
      new CustomEvent("lp:themechange", { detail: { theme: current } })
    );
  }

  function currentPreference() {
    var stored = readPreference();
    if (stored === "dark" || stored === "light") return stored;
    return "dark";
  }

  function init() {
    apply(currentPreference());
  }






  function sync() {
    var stored = readPreference();
    if (stored === "dark" || stored === "light") {
      if (stored === current) return false;
      apply(stored);


      savePreference(stored);
      return true;
    }
    if (current === "dark") return false;
    apply("dark");
    return true;
  }

  function toggle() {
    apply(current === "dark" ? "light" : "dark");
    savePreference(current);
    return current;
  }

  return {
    init: init,
    sync: sync,
    apply: apply,
    toggle: toggle,
    get current() {
      return current;
    }
  };
})();
