window.LP = window.LP || {};

LP.i18n = (function () {
  "use strict";

  var STORAGE_KEY = "lp-lang";
  var listeners = [];
  var lang = "en";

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

  function resolve(dictionary, key) {
    return key.split(".").reduce(function (acc, part) {
      return acc && typeof acc === "object" ? acc[part] : undefined;
    }, dictionary);
  }

  function t(key, vars) {
    var dictionaries = LP.data.ui || {};
    var value = resolve(dictionaries[lang], key);
    if (value === undefined) value = resolve(dictionaries.en, key);
    if (value === undefined) value = resolve(dictionaries.tr, key);
    if (value === undefined) value = key;

    if (vars && typeof value === "string") {
      Object.keys(vars).forEach(function (name) {
        value = value.replace(
          new RegExp("\\{" + name + "\\}", "g"),
          String(vars[name])
        );
      });
    }

    return value;
  }

  function pick(value) {
    if (!value) return "";
    if (typeof value === "string") return value;
    return value[lang] || value.en || value.tr || "";
  }

  function isCleanRoute() {
    try {
      return !!(LP.routes && LP.routes.isClean());
    } catch (_) {
      return false;
    }
  }

  function init() {
    if (isCleanRoute()) {
      lang = LP.routes.lang === "tr" ? "tr" : "en";
      document.documentElement.lang = lang;
      return;
    }
    var requested = "";
    try {
      requested = LP.param("lang");
    } catch (_) {}
    if (requested === "tr" || requested === "en") {
      lang = requested;
    } else {
      var stored = readPreference();
      if (stored === "tr" || stored === "en") {
        lang = stored;
      } else {
        lang = "en";
      }
    }
    document.documentElement.lang = lang;
  }






  function sync() {
    // Clean URLs carry the language in the path (/tr/...), so the path always
    // wins over a previously stored preference. Stored preference is still used
    // for the root redirect (/ -> /tr/) and for legacy .html?query URLs.
    if (isCleanRoute()) return false;
    var requested = "";
    try {
      requested = LP.param("lang");
    } catch (_) {}
    if (requested === "tr" || requested === "en") {
      if (requested === lang) return false;
      lang = requested;
      document.documentElement.lang = lang;
      listeners.forEach(function (callback) {
        callback(lang);
      });
      return true;
    }
    var stored = readPreference();
    if (stored !== "tr" && stored !== "en") return false;
    if (stored === lang) return false;
    lang = stored;
    document.documentElement.lang = lang;

    savePreference(lang);
    listeners.forEach(function (callback) {
      callback(lang);
    });
    return true;
  }

  function setLang(next) {
    if (next !== "tr" && next !== "en") return;
    if (next === lang) return;
    lang = next;
    savePreference(lang);
    document.documentElement.lang = lang;
    listeners.forEach(function (callback) {
      callback(lang);
    });
  }

  function onChange(callback) {
    listeners.push(callback);
  }

  return {
    init: init,
    sync: sync,
    t: t,
    pick: pick,
    setLang: setLang,
    onChange: onChange,
    get lang() {
      return lang;
    }
  };
})();
