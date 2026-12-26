window.LP = window.LP || {};

LP.param = function (name) {
  if (window.LP.routes) {
    var context = window.LP.routes.resolve();
    if (
      name === "id" &&
      (context.page === "app" ||
        context.page === "distro" ||
        context.page === "article" ||
        context.page === "mobilerom" ||
        context.page === "mobiledevice" ||
        context.page === "mobileapp" ||
        context.page === "distroinstall")
    ) {
      return context.id || "";
    }
    if (name === "k" && context.page === "category") {
      return context.id || "";
    }
    if (name === "lang" && window.LP.routes.isClean()) {
      return context.lang;
    }
  }
  var match = new RegExp("[?&]" + name.replace(/[^\w-]/g, "") + "=([^&#]*)").exec(
    window.location.search
  );
  if (!match) return "";
  try {
    return decodeURIComponent(match[1].replace(/\+/g, " "));
  } catch (_) {
    return match[1];
  }
};











LP.prefs = (function () {
  "use strict";

  var NAME_PREFIX = "LP_PREFS:";
  var TS_SUFFIX = "::ts";
  var COOKIE_TS_PREFIX = "lp-ts-";
  var lastTs = 0;

  function nextTimestamp() {
    var now = new Date().getTime();
    if (!(now > lastTs)) now = lastTs + 1;
    lastTs = now;
    return now;
  }

  function parseTimestamp(value) {
    var n = parseInt(value, 10);
    return n > 0 ? n : 0;
  }

  function readCookie(name) {
    try {
      var parts = document.cookie ? document.cookie.split("; ") : [];
      for (var i = 0; i < parts.length; i++) {
        var pair = parts[i].split("=");
        if (pair[0] === name && pair.length > 1) {
          return decodeURIComponent(pair.slice(1).join("="));
        }
      }
    } catch (_) {}
    return null;
  }

  function writeCookie(name, value) {
    try {
      document.cookie =
        name +
        "=" +
        encodeURIComponent(value) +
        "; path=/; max-age=31536000; SameSite=Lax";
    } catch (_) {}
  }

  function readNameStore() {
    try {
      var raw = window.name;
      if (typeof raw !== "string" || raw.indexOf(NAME_PREFIX) !== 0) return {};
      var parsed = JSON.parse(raw.slice(NAME_PREFIX.length));
      return parsed && typeof parsed === "object" ? parsed : {};
    } catch (_) {
      return {};
    }
  }

  function writeNameStore(store) {
    try {
      window.name = NAME_PREFIX + JSON.stringify(store || {});
    } catch (_) {}
  }

  function fromName(key) {
    var store = readNameStore();
    if (Object.prototype.hasOwnProperty.call(store, key)) {
      var named = store[key];
      if (named !== null && named !== undefined && named !== "") {
        return {
          value: String(named),
          ts: parseTimestamp(store[key + TS_SUFFIX])
        };
      }
    }
    return null;
  }

  function fromLocal(key) {
    try {
      var value = window.localStorage.getItem(key);
      if (value === null || value === undefined || value === "") return null;
      return {
        value: value,
        ts: parseTimestamp(window.localStorage.getItem(key + TS_SUFFIX))
      };
    } catch (_) {
      return null;
    }
  }

  function fromCookie(key) {
    var value = readCookie(key);
    if (value === null || value === undefined || value === "") return null;
    return {
      value: value,
      ts: parseTimestamp(readCookie(COOKIE_TS_PREFIX + key))
    };
  }

  function isFileProtocol() {
    try {
      return window.location.protocol === "file:";
    } catch (_) {
      return false;
    }
  }

  function get(key) {
    var named = fromName(key);
    var local = fromLocal(key);
    var cookie = fromCookie(key);



    var priority = isFileProtocol()
      ? [named, local, cookie]
      : [local, cookie, named];
    var sources = [named, local, cookie];
    var newest = 0;
    for (var i = 0; i < sources.length; i++) {
      if (sources[i] && sources[i].ts > newest) newest = sources[i].ts;
    }

    if (newest > 0) {
      for (var j = 0; j < priority.length; j++) {
        if (priority[j] && priority[j].ts === newest) return priority[j].value;
      }
    }

    for (var k = 0; k < priority.length; k++) {
      if (priority[k]) return priority[k].value;
    }
    return null;
  }

  function set(key, value) {
    var ts = nextTimestamp();
    var stamp = String(ts);

    try {
      window.localStorage.setItem(key, value);
      window.localStorage.setItem(key + TS_SUFFIX, stamp);
    } catch (_) {}

    writeCookie(key, value);
    writeCookie(COOKIE_TS_PREFIX + key, stamp);

    var store = readNameStore();
    store[key] = value;
    store[key + TS_SUFFIX] = stamp;
    writeNameStore(store);
  }

  return {
    get: get,
    set: set
  };
})();

LP.config = {
  name: "PickFOSS",
  siteUrl: "https://pickfoss.github.io",
  siteDescription: {
    tr: "PickFOSS — bağımsız, iki dilli (İngilizce/Türkçe) bir özgür ve açık kaynak yazılım ve Linux dağıtımları rehberi. 550+ seçilmiş uygulama, 60 dağıtım, yazılım kategorileri, ayrıntılı rehberler ve etkileşimli bir Linux seçiciyi doğrulanmış kurulum komutları ve güvenle açık kaynağa geçmeniz için pratik ipuçlarıyla keşfedin.",
    en: "PickFOSS — an independent, bilingual (English/Turkish) guide to free and open-source software and Linux distributions. Discover 550+ curated apps, 60 distros, software categories, in-depth guides and an interactive Linux chooser, with verified install commands and practical tips to switch to open source with confidence."
  },

  featured: [
    "firefox",
    "libreoffice",
    "gimp",
    "ollama",
    "docker",
    "blender",
    "bazaar",
    "heroic",
    "obs-studio",
    "vscodium"
  ],


  preferredDistros: ["linux-mint", "cachyos", "mx-linux"],


  demotedDistros: ["ubuntu"],

  links: {
    pardus: "https://www.pardus.org.tr/",
    gnu: "https://www.gnu.org/philosophy/free-sw.tr.html",
    fsf: "https://www.fsf.org/",
    osi: "https://opensource.org/",
    linuxFoundation: "https://www.linuxfoundation.org/",
    flathub: "https://flathub.org/",
    dpg: "https://digitalpublicgoods.net/",
    lucide: "https://lucide.dev/",
    simpleicons: "https://simpleicons.org/"
  }
};
