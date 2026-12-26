window.LP = window.LP || {};
LP.pages = LP.pages || {};

LP.pages.mobilechooser = (function () {
  "use strict";

  var STORAGE_KEY = "lp-mobile-chooser-state";
  var PRIORITY_FACTOR = 1.7;
  var DEPRIORITY_FACTOR = 0.35;

  var state = {
    stage: "intro",
    index: 0,
    answers: {},
    marks: {},
    error: false,
    errorMessage: "",
    results: null,
    sharedLoaded: false,
    initialized: false,
    copied: false,
    copyError: false,
    shareOpen: false,
    shareFocus: null,
    shareImage: "",
    shareObjectUrl: null,
    shareBusy: false
  };

  var REASONS = {
    privacy: { tr: "Gizlilik ve güvenlik odaklı yapı", en: "Privacy- and security-focused design" },
    security: { tr: "Güncel güvenlik yamalarına önem veriyor", en: "Values current security patches" },
    nogoogle: { tr: "Google servislerinden bağımsız çalışır", en: "Works independently of Google services" },
    gapps: { tr: "Google uygulamaları ve Play Store dahil", en: "Google apps and Play Store included" },
    microg: { tr: "microG ile bildirim uyumluluğu", en: "Notification compatibility with microG" },
    sandboxed: { tr: "Sandboxed Google Play desteği", en: "Sandboxed Google Play support" },
    vanilla: { tr: "Varsayılan olarak Google servisi içermez", en: "No Google services by default" },
    custom: { tr: "Zengin özelleştirme seçenekleri", en: "Rich customisation options" },
    pixel: { tr: "Pixel benzeri temiz arayüz", en: "Clean Pixel-like interface" },
    performance: { tr: "Performans odaklı ayarlar", en: "Performance-oriented tuning" },
    gaming: { tr: "Oyun araçları ve performans modları", en: "Gaming tools and performance modes" },
    stability: { tr: "Stabil günlük kullanım", en: "Stable daily use" },
    easy: { tr: "Yeni başlayanlar için kolay kurulum", en: "Easy setup for beginners" },
    wideSupport: { tr: "Çok geniş resmi cihaz desteği", en: "Very broad official device support" },
    longSupport: { tr: "Eski cihazlara uzun destek", en: "Long support for older devices" },
    blocker: { tr: "Reklam ve izleyici engelleme", en: "Ad and tracker blocking" },
    fastUpdates: { tr: "Hızlı güncelleme temposu", en: "Fast update cadence" },
    regularUpdates: { tr: "Düzenli güncellemeler", en: "Regular updates" },
    relock: { tr: "Bootloader yeniden kilitlenebilir", en: "Bootloader can be re-locked" },
    material: { tr: "Material You ve dinamik renkler", en: "Material You and dynamic colours" },
    aosp: { tr: "Sade ve klasik AOSP deneyimi", en: "Simple, classic AOSP experience" },
    archived: { tr: "Arşiv ROM — yeni güncelleme almıyor", en: "Archived ROM — no new updates" },
    hardened: { tr: "Güçlendirilmiş güvenlik ve gizlilik", en: "Hardened security and privacy" },
    root: { tr: "Root ve gelişmiş sistem kontrolü destekler", en: "Supports root and advanced system control" },
    activeCommunity: { tr: "Aktif geliştirme ve güncel derlemeler", en: "Active development and current builds" },
    brandSupport: { tr: "Cihaz markan için resmi destek var", en: "Official support for your device brand" },
    balanced: { tr: "Dengeli ve olgun bir ROM", en: "A balanced, mature ROM" }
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

  function answerMark(questionId, value) {
    if (!questionId || typeof value !== "string") return "";
    var marks = state.marks;
    if (!marks || typeof marks !== "object") return "";
    var bucket = marks[questionId];
    if (!bucket || typeof bucket !== "object") return "";
    if (!Object.prototype.hasOwnProperty.call(bucket, value)) return "";
    var mark = bucket[value];
    return mark === "priority" || mark === "depriority" ? mark : "";
  }

  function markFactor(marks, questionId, value) {
    if (!marks || typeof marks !== "object") return 1;
    var bucket = marks[questionId];
    if (!bucket || typeof bucket !== "object") return 1;
    if (!Object.prototype.hasOwnProperty.call(bucket, value)) return 1;
    var mark = bucket[value];
    if (mark === "priority") return PRIORITY_FACTOR;
    if (mark === "depriority") return DEPRIORITY_FACTOR;
    return 1;
  }

  function setAnswerMark(questionId, value, mark) {
    if (!questionId || typeof value !== "string") return;
    if (!state.marks || typeof state.marks !== "object") state.marks = {};
    if (mark === "priority" || mark === "depriority") {
      if (!state.marks[questionId] || typeof state.marks[questionId] !== "object") {
        state.marks[questionId] = {};
      }
      state.marks[questionId][value] = mark;
    } else {
      var bucket = state.marks[questionId];
      if (!bucket || typeof bucket !== "object") return;
      delete bucket[value];
      if (!Object.keys(bucket).length) delete state.marks[questionId];
    }
  }

  function questionList() {
    var list = t("mobile.chooser.questions");
    return Array.isArray(list) ? list : [];
  }

  function questionIndex(id) {
    var list = questionList();
    for (var i = 0; i < list.length; i++) {
      if (list[i].id === id) return i;
    }
    return -1;
  }

  function sanitizeAnswers(raw) {
    var out = {};
    if (!raw || typeof raw !== "object") return out;
    questionList().forEach(function (q) {
      var value = raw[q.id];
      var allowed = (q.options || []).map(function (option) {
        return option.value;
      });
      if (q.type === "multi") {
        var source = Array.isArray(value) ? value : typeof value === "string" ? [value] : [];
        var picked = source.filter(function (item, index) {
          return (
            typeof item === "string" &&
            allowed.indexOf(item) !== -1 &&
            source.indexOf(item) === index
          );
        });
        if (q.max) picked = picked.slice(0, q.max);
        if (picked.length) out[q.id] = picked;
      } else if (typeof value === "string" && allowed.indexOf(value) !== -1) {
        out[q.id] = value;
      } else if (Array.isArray(value) && typeof value[0] === "string" && allowed.indexOf(value[0]) !== -1) {
        out[q.id] = value[0];
      }
    });
    return out;
  }

  function sanitizeMarks(answers, raw) {
    var out = {};
    if (!raw || typeof raw !== "object") return out;
    var answersMap = answers || {};
    questionList().forEach(function (q) {
      var bucket = raw[q.id];
      if (!bucket || typeof bucket !== "object") return;
      var selected = answersMap[q.id];
      var values = Array.isArray(selected) ? selected : selected ? [selected] : [];
      values.forEach(function (value) {
        if (!Object.prototype.hasOwnProperty.call(bucket, value)) return;
        var mark = bucket[value];
        if (mark !== "priority" && mark !== "depriority") return;
        if (!out[q.id]) out[q.id] = {};
        out[q.id][value] = mark;
      });
    });
    return out;
  }

  function encodeAnswers(answers, marks) {
    try {
      var cleanAnswers = sanitizeAnswers(answers);
      var payload = JSON.stringify({ a: cleanAnswers, p: sanitizeMarks(cleanAnswers, marks) });
      var binary = unescape(encodeURIComponent(payload));
      return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
    } catch (_) {
      return "";
    }
  }

  function decodeAnswers(value) {
    try {
      var base64 = String(value).replace(/-/g, "+").replace(/_/g, "/");
      while (base64.length % 4) base64 += "=";
      var json = decodeURIComponent(escape(atob(base64)));
      var data = JSON.parse(json);
      if (!data || typeof data !== "object") return null;
      var answers = sanitizeAnswers(data.a);
      var marks = sanitizeMarks(answers, data.p);
      return { answers: answers, marks: marks };
    } catch (_) {
      return null;
    }
  }

  function persist() {
    try {
      if (typeof sessionStorage === "undefined") return;
      sessionStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          stage: state.stage,
          index: state.index,
          answers: state.answers || {},
          marks: state.marks || {}
        })
      );
    } catch (_) {}
  }

  function clearPersisted() {
    try {
      if (typeof sessionStorage !== "undefined") sessionStorage.removeItem(STORAGE_KEY);
    } catch (_) {}
  }

  function clearUrl() {
    try {
      if (window.history && typeof window.history.replaceState === "function") {
        window.history.replaceState(
          window.history.state,
          "",
          window.location.pathname
        );
      }
    } catch (_) {}
  }

  function writeUrl(answers, marks) {
    try {
      if (!window.history || typeof window.history.replaceState !== "function") return;
      var code = encodeAnswers(answers, marks);
      if (!code) return;
      var next = window.location.pathname + "?a=" + encodeURIComponent(code);
      window.history.replaceState(window.history.state, "", next);
    } catch (_) {}
  }

  function shareUrl() {
    var code = encodeAnswers(state.answers, state.marks);
    var origin = "https://pickfoss.github.io";
    try {
      if (LP.config && LP.config.siteUrl) {
        origin = String(LP.config.siteUrl).replace(/\/+$/g, "");
      }
    } catch (_) {}
    var path = LP.routes.href("mobilechooser", null, LP.i18n.lang);
    return origin + path + "?a=" + encodeURIComponent(code);
  }

  function initState() {
    if (state.initialized) return;
    state.initialized = true;
    var params = null;
    try {
      params = new URLSearchParams(window.location.search || "");
    } catch (_) {}
    var code = params ? params.get("a") : null;
    if (code) {
      var decoded = decodeAnswers(code);
      if (decoded && Object.keys(decoded.answers).length) {
        var results = computeResults(decoded.answers, decoded.marks);
        if (results.length) {
          state.answers = decoded.answers;
          state.marks = decoded.marks;
          state.results = results;
          state.stage = "results";
          state.sharedLoaded = true;
          state.error = false;
          return;
        }
      }
    }
    try {
      if (typeof sessionStorage === "undefined") return;
      var raw = sessionStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      var data = JSON.parse(raw);
      if (!data || (data.stage !== "quiz" && data.stage !== "results")) return;
      var list = questionList();
      var restored = sanitizeAnswers(data.answers || {});
      var restoredMarks = sanitizeMarks(restored, data.marks);
      if (data.stage === "results") {
        var resultsStored = computeResults(restored, restoredMarks);
        if (resultsStored.length) {
          state.answers = restored;
          state.marks = restoredMarks;
          state.results = resultsStored;
          state.stage = "results";
          state.error = false;
          return;
        }
      }
      var index = parseInt(data.index, 10);
      if (!(index >= 0)) index = 0;
      if (index >= list.length) index = list.length - 1;
      state.answers = restored;
      state.marks = restoredMarks;
      state.index = index;
      state.stage = "quiz";
      state.error = false;
    } catch (_) {}
  }

  function brandCountsFor(rom) {
    var counts = {};
    if (!rom) return counts;
    (rom.supportedDevices || []).forEach(function (entry) {
      if (!entry || entry.status !== "official") return;
      var device = LP.data.mobileDevice(entry.deviceId);
      if (!device) return;
      counts[device.brandId] = (counts[device.brandId] || 0) + 1;
    });
    return counts;
  }

  function answerMulti(answers, key) {
    return Array.isArray(answers[key]) ? answers[key] : [];
  }

  var ROM_EXTRA_WEIGHTS = {
    ota: 0.8,
    root: 0.8,
    theming: 1,
    gaming: 1.2,
    blocker: 2,
    "long-support": 1.2
  };

  var PRIORITY_MAX = {
    privacy: 20.2,
    freedom: 10,
    custom: 13.5,
    pixel: 9.5,
    performance: 15,
    stability: 14.3
  };

  var GMS_FIT = {
    none: { none: 4, sandboxed: 2.8, microg: 1.2, optional: 1, gapps: -2.2 },
    sandboxed: { sandboxed: 4.5, none: 2, microg: 1.8, optional: 2, gapps: 0.5 },
    microg: { microg: 4.5, sandboxed: 1.8, none: 1.8, optional: 1.5, gapps: 0 },
    gapps: { gapps: 4.5, optional: 3, microg: 0.5, sandboxed: 0, none: -2.5 },
    any: { none: 0, sandboxed: 0, microg: 0, optional: 0, gapps: 0 }
  };

  function weightedAverage(items) {
    if (!items.length) return { value: 0, max: 0 };
    var value = 0;
    var max = 0;
    items.forEach(function (item) {
      var weight = item.weight;
      value += item.value * weight;
      max += item.max * weight;
    });
    return { value: value / items.length, max: max / items.length };
  }

  function priorityValue(rom, key, r, features) {
    var value = 0;
    if (key === "privacy") {
      value += (r.privacy || 0) * 2.2 + (r.security || 0) * 1.2;
      if (features.indexOf("blocker") !== -1) value += 1.2;
      if (rom.gms === "none") value += 1.5;
      else if (rom.gms === "sandboxed") value += 1.4;
      else if (rom.gms === "microg") value += 0.8;
      else if (rom.gms === "gapps") value -= 2;
    } else if (key === "freedom") {
      if (rom.gms === "none") value += 5;
      else if (rom.gms === "microg") value += 3.6;
      else if (rom.gms === "sandboxed") value += 3;
      else if (rom.gms === "optional") value += 2;
      value += (r.privacy || 0) * 0.8;
      if (features.indexOf("degoogled") !== -1) value += 1;
    } else if (key === "custom") {
      value += (r.customization || 0) * 2 + (r.performance || 0) * 0.5;
      if (features.indexOf("theming") !== -1) value += 1;
    } else if (key === "pixel") {
      if (rom.pixelLike) value += 4;
      if (rom.materialYou) value += 1;
      value += (r.stability || 0) * 0.7;
      if (rom.gms === "gapps") value += 1;
    } else if (key === "performance") {
      value += (r.performance || 0) * 2.4 + (r.battery || 0) * 0.3;
      if (features.indexOf("gaming") !== -1) value += 1.5;
    } else if (key === "stability") {
      value += (r.stability || 0) * 2.2 + (r.battery || 0) * 0.5;
      if (features.indexOf("long-support") !== -1 || features.indexOf("ota") !== -1) value += 0.8;
    }
    return value;
  }

  function uiValue(rom, r, key) {
    if (key === "pixel") return { value: rom.pixelLike ? 2.5 : 0, max: 2.5 };
    if (key === "material") return { value: rom.materialYou ? 2 : 0, max: 2 };
    if (key === "custom") return { value: (r.customization || 0) >= 4 ? 2.5 : 0, max: 2.5 };
    if (key === "aosp") return { value: !rom.pixelLike ? 1.6 : 0, max: 1.6 };
    return { value: 0, max: 0 };
  }

  function scoreRom(rom, answers, brandCounts, marks) {
    var r = rom.ratings || {};
    var features = rom.features || [];
    var score = 0;
    var possible = 0;
    if (rom.status === "discontinued") score -= 5;
    else {
      score += 0.6;
      possible += rom.featured ? 0.75 : 0.6;
    }
    if (rom.featured) score += 0.15;

    function add(questionId, value, points, max) {
      var factor = markFactor(marks, questionId, value);
      score += points * factor;
      possible += (max || 0) * factor;
    }

    var priorities = answerMulti(answers, "priority");
    if (priorities.length) {
      var priorityItems = priorities.map(function (key) {
        return {
          value: priorityValue(rom, key, r, features),
          max: PRIORITY_MAX[key] || 12,
          weight: markFactor(marks, "priority", key)
        };
      });
      var priorityPair = weightedAverage(priorityItems);
      score += priorityPair.value;
      possible += priorityPair.max;
    }

    var gmsPrefs = answerMulti(answers, "gms");
    if (gmsPrefs.length) {
      var gmsBest = -Infinity;
      var gmsMax = 0;
      var gmsMaxTable = { none: 4, sandboxed: 4.5, microg: 4.5, gapps: 4.5, any: 0 };
      gmsPrefs.forEach(function (pref) {
        var factor = markFactor(marks, "gms", pref);
        var row = GMS_FIT[pref] || GMS_FIT.any;
        var candidate = (row[rom.gms] || 0) * factor;
        if (candidate > gmsBest) gmsBest = candidate;
        var maxCandidate = (gmsMaxTable[pref] || 0) * factor;
        if (maxCandidate > gmsMax) gmsMax = maxCandidate;
      });
      score += gmsBest;
      possible += gmsMax;
    }

    if (answers.experience === "beginner") {
      var ease = r.ease || 0;
      add("experience", answers.experience, ease * 1.2 - (ease <= 2 ? 2 : 0), 6);
    } else if (answers.experience === "intermediate") {
      add("experience", answers.experience, (r.ease || 0) * 0.5, 2.5);
    } else if (answers.experience === "advanced") {
      add(
        "experience",
        answers.experience,
        (r.ease || 0) * 0.2 + (r.customization || 0) * 0.3,
        2.5
      );
    }

    if (answers.bootloader === "no") add("bootloader", answers.bootloader, -6, 0);
    else if (answers.bootloader === "unknown") add("bootloader", answers.bootloader, -1, 0);

    var brand = answers.brand;
    if (brand && brand !== "other" && brand !== "unknown") {
      add("brand", brand, (brandCounts[rom.id] || {})[brand] > 0 ? 3 : 0, 3);
    }

    if (answers.deviceAge) {
      var agePoints = 0;
      var ageMax = 0;
      if (answers.deviceAge === "newPixel") {
        if (rom.pixelLike) agePoints += 1.2;
        if (rom.relock) agePoints += 1;
        if (rom.id === "grapheneos" || rom.id === "calyxos") agePoints += 1;
        ageMax = 3.2;
      } else if (answers.deviceAge === "old") {
        if (features.indexOf("long-support") !== -1) agePoints += 1.5;
        if ((rom.officialCount || 0) >= 100) agePoints += 1.2;
        if (rom.id === "lineageos") agePoints += 0.8;
        ageMax = 3.5;
      }
      add("deviceAge", answers.deviceAge, agePoints, ageMax);
    }

    var uiPrefs = answerMulti(answers, "ui");
    if (uiPrefs.length) {
      var uiItems = uiPrefs.map(function (key) {
        var entry = uiValue(rom, r, key);
        return {
          value: entry.value,
          max: entry.max,
          weight: markFactor(marks, "ui", key)
        };
      });
      var uiPair = weightedAverage(uiItems);
      score += uiPair.value;
      possible += uiPair.max;
    }

    if (answers.updates) {
      var updatePoints = 0;
      var updateMax = 0;
      if (answers.updates === "fast") {
        updateMax = 2.4;
        if (rom.updateCadence === "fast") updatePoints = 2.4;
        else if (rom.updateCadence === "regular") updatePoints = 1;
        else updatePoints = -0.8;
      } else if (answers.updates === "regular") {
        updateMax = 2;
        if (rom.updateCadence === "regular") updatePoints = 2;
        else if (rom.updateCadence === "fast") updatePoints = 1.2;
        else updatePoints = 0.5;
      } else if (answers.updates === "slow") {
        updateMax = 1;
        if (rom.updateCadence === "slow") updatePoints = 1;
        else if (rom.updateCadence === "regular") updatePoints = 0.6;
        else updatePoints = 0.3;
      }
      add("updates", answers.updates, updatePoints, updateMax);
    }

    var extras = answerMulti(answers, "extras");
    extras.forEach(function (extra) {
      var weight = ROM_EXTRA_WEIGHTS[extra] || 0.6;
      var points = features.indexOf(extra) !== -1 ? weight : 0;
      add("extras", extra, points, weight);
    });

    if (answers.gaming) {
      var gamingPoints = 0;
      var gamingMax = 0;
      if (answers.gaming === "high") {
        gamingMax = 10.5;
        gamingPoints = (r.performance || 0) * 1.8;
        if (features.indexOf("gaming") !== -1) gamingPoints += 1.5;
      } else if (answers.gaming === "medium") {
        gamingMax = 4;
        gamingPoints = (r.performance || 0) * 0.7;
        if (features.indexOf("gaming") !== -1) gamingPoints += 0.5;
      }
      add("gaming", answers.gaming, gamingPoints, gamingMax);
    }

    if (answers.balance) {
      var balancePoints = 0;
      var balanceMax = 0;
      if (answers.balance === "battery") {
        balanceMax = 11;
        balancePoints = (r.battery || 0) * 1.8 + (r.stability || 0) * 0.4;
      } else if (answers.balance === "performance") {
        balanceMax = 8;
        balancePoints = (r.performance || 0) * 1.6;
      } else {
        balanceMax = 7;
        balancePoints = (r.battery || 0) * 0.6 + (r.performance || 0) * 0.8;
      }
      add("balance", answers.balance, balancePoints, balanceMax);
    }

    if (answers.risk) {
      var riskPoints = 0;
      var riskMax = 0;
      if (answers.risk === "officialOnly") {
        riskMax = 6.4;
        riskPoints = (r.ease || 0) * 0.4 + (r.stability || 0) * 0.8;
        if (rom.status !== "active") riskPoints -= 3;
        if (rom.relock) riskPoints += 0.4;
      } else if (answers.risk === "officialOk") {
        riskMax = 2.8;
        riskPoints = (r.stability || 0) * 0.4;
        if (rom.status === "active") riskPoints += 0.8;
      }
      add("risk", answers.risk, riskPoints, riskMax);
    }

    if (answers.security) {
      var securityPoints = 0;
      var securityMax = 0;
      if (answers.security === "high") {
        securityMax = 13.3;
        securityPoints = (r.security || 0) * 1.6 + (r.privacy || 0) * 0.5;
        if (rom.relock) securityPoints += 1.6;
        if (features.indexOf("security") !== -1) securityPoints += 1.2;
      } else if (answers.security === "medium") {
        securityMax = 2.5;
        securityPoints = (r.security || 0) * 0.5;
      } else if (answers.security === "low") {
        securityMax = 2.5;
        securityPoints = (r.customization || 0) * 0.5;
      }
      add("security", answers.security, securityPoints, securityMax);
    }

    if (answers.root) {
      var rootPoints = 0;
      var rootMax = 0;
      if (answers.root === "yes") {
        rootMax = 4.2;
        rootPoints = features.indexOf("root") !== -1 ? 2.2 : -1.2;
        rootPoints += (r.customization || 0) * 0.4;
      } else if (answers.root === "maybe" && features.indexOf("root") !== -1) {
        rootMax = 0.8;
        rootPoints = 0.8;
      }
      add("root", answers.root, rootPoints, rootMax);
    }

    if (answers.support) {
      var supportPoints = 0;
      var supportMax = 0;
      if (answers.support === "wide") {
        supportMax = 2.4;
        if ((rom.officialCount || 0) >= 100) supportPoints += 1.6;
        else if ((rom.officialCount || 0) >= 30) supportPoints += 0.6;
        if (features.indexOf("long-support") !== -1) supportPoints += 0.8;
      } else if (answers.support === "active") {
        supportMax = 2.2;
        if (rom.featured) supportPoints += 0.6;
        if (rom.updateCadence === "fast" || rom.updateCadence === "regular") supportPoints += 1.2;
        if ((rom.officialCount || 0) >= 20) supportPoints += 0.4;
      }
      add("support", answers.support, supportPoints, supportMax);
    }

    return { score: score, possible: possible };
  }

  function reasonsFor(rom, answers, brandCounts) {
    var r = rom.ratings || {};
    var features = rom.features || [];
    var list = [];
    var extras = answerMulti(answers, "extras");
    var priorities = answerMulti(answers, "priority");
    var gmsPrefs = answerMulti(answers, "gms");
    var uiPrefs = answerMulti(answers, "ui");
    function add(key) {
      if (list.indexOf(key) === -1) list.push(key);
    }
    if ((priorities.indexOf("privacy") !== -1 && (r.privacy || 0) >= 4) || (r.privacy || 0) >= 5) add("privacy");
    if ((r.security || 0) >= 4 && (priorities.indexOf("privacy") !== -1 || priorities.indexOf("freedom") !== -1 || priorities.indexOf("stability") !== -1)) add("security");
    if (priorities.indexOf("freedom") !== -1 && (rom.gms === "none" || rom.gms === "microg" || rom.gms === "sandboxed")) add("nogoogle");
    if (gmsPrefs.indexOf("gapps") !== -1 && (rom.gms === "gapps" || rom.gms === "optional")) add("gapps");
    if (gmsPrefs.indexOf("microg") !== -1 && rom.gms === "microg") add("microg");
    if (gmsPrefs.indexOf("sandboxed") !== -1 && rom.gms === "sandboxed") add("sandboxed");
    if (gmsPrefs.indexOf("none") !== -1 && rom.gms === "none") add("vanilla");
    if ((priorities.indexOf("custom") !== -1 || uiPrefs.indexOf("custom") !== -1) && (r.customization || 0) >= 4) add("custom");
    if ((priorities.indexOf("pixel") !== -1 || uiPrefs.indexOf("pixel") !== -1) && rom.pixelLike) add("pixel");
    if ((r.performance || 0) >= 4 && (priorities.indexOf("performance") !== -1 || answers.gaming === "high")) add("performance");
    if (features.indexOf("gaming") !== -1 && (answers.gaming === "high" || answers.gaming === "medium")) add("gaming");
    if ((r.stability || 0) >= 4 && (priorities.indexOf("stability") !== -1 || answers.risk === "officialOnly")) add("stability");
    if ((r.ease || 0) >= 4 && answers.experience === "beginner") add("easy");
    if ((rom.officialCount || 0) >= 100 && (answers.deviceAge === "old" || priorities.indexOf("stability") !== -1)) add("wideSupport");
    if (features.indexOf("long-support") !== -1 && answers.deviceAge === "old") add("longSupport");
    if (features.indexOf("blocker") !== -1 && extras.indexOf("blocker") !== -1) add("blocker");
    if (answers.updates === "fast" && rom.updateCadence === "fast") add("fastUpdates");
    if (answers.updates === "regular" && rom.updateCadence !== "slow") add("regularUpdates");
    if (rom.relock && answers.bootloader === "yes" && rom.pixelLike) add("relock");
    if (uiPrefs.indexOf("material") !== -1 && rom.materialYou) add("material");
    if (uiPrefs.indexOf("aosp") !== -1 && !rom.pixelLike) add("aosp");
    if (rom.status === "discontinued") add("archived");
    if (answers.security === "high" && ((r.security || 0) >= 4 || rom.relock)) add("hardened");
    if (answers.root === "yes" && features.indexOf("root") !== -1) add("root");
    if (answers.support === "wide" && (rom.officialCount || 0) >= 100) add("wideSupport");
    if (answers.support === "active" && rom.status === "active" && rom.updateCadence !== "slow") add("activeCommunity");
    var brand = answers.brand;
    if (brand && brand !== "other" && brand !== "unknown" && (brandCounts[rom.id] || {})[brand] > 0) add("brandSupport");
    if (!list.length) add("balanced");
    return list.slice(0, 4).map(function (key) {
      return pick(REASONS[key] || REASONS.balanced);
    });
  }

  function computeResults(answers, marks) {
    answers = sanitizeAnswers(answers || state.answers);
    marks = sanitizeMarks(answers, marks === undefined ? state.marks : marks);
    var roms = LP.data.mobileRoms || [];
    if (!roms.length) return [];
    var brandCounts = {};
    roms.forEach(function (rom) {
      brandCounts[rom.id] = brandCountsFor(rom);
    });
    var scored = roms
      .map(function (rom, index) {
        var result = scoreRom(rom, answers, brandCounts, marks);
        return {
          rom: rom,
          score: result.score,
          possible: result.possible,
          index: index
        };
      })
      .filter(function (entry) {
        return entry.score > 0 || entry.rom.status === "active";
      })
      .sort(function (a, b) {
        if (b.score !== a.score) return b.score - a.score;
        if (a.index !== b.index) return a.index - b.index;
        return String(a.rom.name).localeCompare(String(b.rom.name));
      })
      .slice(0, 5);
    if (!scored.length) return [];
    var top = scored[0].score || 1;
    return scored.map(function (entry) {
      var raw = Math.max(0, Math.min(1, entry.score / Math.max(entry.possible, 1)));
      var relative = Math.max(0, Math.min(1, entry.score / top));
      var match = Math.round(100 * (0.45 * raw + 0.55 * relative));
      if (match > 97) match = 97;
      if (match < 38) match = 38;
      return {
        rom: entry.rom,
        score: entry.score,
        match: match,
        reasons: reasonsFor(entry.rom, answers, brandCounts)
      };
    });
  }

  function romLogo(rom, extraClass) {
    return (
      '<span class="m-rom-logo m-logo-' +
      (rom.logoBg === "dark" ? "dark" : "light") +
      (extraClass ? " " + extraClass : "") +
      '">' +
      '<img src="' +
      esc(rom.logo) +
      '" alt="" loading="eager" width="52" height="52">' +
      "</span>"
    );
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

  function head() {
    return (
      '<div class="container">' +
      LP.ui.pageHead({
        breadcrumb: LP.ui.breadcrumb([
          { label: t("common.homeLabel"), href: LP.routes.href("home", null, LP.i18n.lang) },
          { label: t("nav.mobile"), href: LP.routes.href("mobile", null, LP.i18n.lang) },
          { label: t("mobile.chooser.title") }
        ]),
        icon: "sparkles",
        title: t("mobile.chooser.title"),
        lead: t("mobile.chooser.lead"),
        meta: [t("mobile.chooser.stepsMeta")]
      }) +
      "</div>"
    );
  }

  function renderIntro() {
    var romCount = (LP.data.mobileRoms || []).length;
    return (
      head() +
      '<div class="container page-body">' +
      '<div class="m-chooser-intro">' +
      '<div class="m-chooser-main">' +
      '<section class="chooser-card">' +
      '<h2 class="chooser-card-title">' +
      LP.icon("list") +
      esc(t("mobile.chooser.introTitle")) +
      "</h2>" +
      '<ul class="check-list">' +
      [t("mobile.chooser.introPoint1"), t("mobile.chooser.introPoint2"), t("mobile.chooser.introPoint3")]
        .map(function (line) {
          return "<li>" + LP.icon("check") + "<span>" + esc(line) + "</span></li>";
        })
        .join("") +
      "</ul>" +
      '<div class="hero-actions">' +
      '<button type="button" class="btn btn-primary btn-lg" id="m-chooser-start">' +
      LP.icon("sparkles") +
      esc(t("mobile.chooser.start")) +
      LP.icon("arrow-right") +
      "</button>" +
      "</div>" +
      "</section>" +
      "</div>" +
      '<aside class="chooser-side">' +
      '<div class="chooser-side-card">' +
      '<span class="eyebrow">' +
      esc(t("mobile.roms.title")) +
      "</span>" +
      '<div class="chooser-side-number">' +
      esc(String(romCount)) +
      "</div>" +
      '<p class="chooser-side-text">' +
      esc(t("mobile.chooser.questionCount", { n: romCount })) +
      "</p>" +
      '<a class="section-link" href="' + LP.routes.href("mobileroms", null, LP.i18n.lang) + '">' +
      esc(t("mobile.chooser.sideRoms")) +
      LP.icon("arrow-right") +
      "</a>" +
      "</div>" +
      '<div class="chooser-side-card">' +
      '<span class="eyebrow">' +
      esc(t("mobile.devices.title")) +
      "</span>" +
      '<div class="chooser-side-number">' +
      esc(String((LP.data.mobileDevices || []).length)) +
      "</div>" +
      '<p class="chooser-side-text">' +
      esc(t("mobile.devices.lead")) +
      "</p>" +
      '<a class="section-link" href="' + LP.routes.href("mobiledevices", null, LP.i18n.lang) + '">' +
      esc(t("mobile.chooser.sideDevices")) +
      LP.icon("arrow-right") +
      "</a>" +
      "</div>" +
      "</aside>" +
      "</div>" +
      "</div>"
    );
  }

  function optionInputId(question, index) {
    return (
      "mq-" +
      String(question && question.id ? question.id : "q").replace(/[^a-zA-Z0-9_-]/g, "-") +
      "-" +
      index
    );
  }

  function flagButtonHtml(option, flag, mark) {
    var active = mark === flag;
    var label = t(flag === "priority" ? "mobile.chooser.priorityLabel" : "mobile.chooser.depriorityLabel");
    var hint = t(flag === "priority" ? "mobile.chooser.priorityAria" : "mobile.chooser.depriorityAria");
    return (
      '<button type="button" class="quiz-flag quiz-flag-' +
      flag +
      '" data-answer-flag="' +
      flag +
      '" data-answer-value="' +
      esc(option.value) +
      '" aria-pressed="' +
      (active ? "true" : "false") +
      '" aria-label="' +
      esc(hint) +
      '" title="' +
      esc(hint) +
      '">' +
      LP.icon(flag === "priority" ? "star" : "minus") +
      "<span>" +
      esc(label) +
      "</span>" +
      "</button>"
    );
  }

  function optionHtml(question, option, selected, index) {
    var multi = question.type === "multi";
    var picked = multi
      ? Array.isArray(selected) && selected.indexOf(option.value) !== -1
      : selected === option.value;
    var disabled =
      multi &&
      question.max &&
      Array.isArray(selected) &&
      selected.length >= question.max &&
      !picked;
    var mark = picked ? answerMark(question.id, option.value) : "";
    var inputId = optionInputId(question, index);
    return (
      '<div class="quiz-option' +
      (picked ? " is-checked" : "") +
      (disabled ? " is-disabled" : "") +
      (mark === "priority" ? " is-priority" : "") +
      (mark === "depriority" ? " is-depriority" : "") +
      '">' +
      '<label class="quiz-option-select" for="' +
      esc(inputId) +
      '">' +
      '<input type="' +
      (multi ? "checkbox" : "radio") +
      '" id="' +
      esc(inputId) +
      '" name="mq-' +
      esc(question.id) +
      '" value="' +
      esc(option.value) +
      '"' +
      (picked ? " checked" : "") +
      (disabled ? " disabled" : "") +
      ">" +
      '<span class="quiz-option-mark" aria-hidden="true">' +
      (multi ? LP.icon("check") : '<span class="quiz-dot"></span>') +
      "</span>" +
      '<span class="quiz-option-body">' +
      '<span class="quiz-option-label">' +
      esc(option.label) +
      "</span>" +
      (option.desc
        ? '<span class="quiz-option-desc">' + esc(option.desc) + "</span>"
        : "") +
      "</span>" +
      "</label>" +
      '<div class="quiz-option-flags"' +
      (picked ? "" : " hidden") +
      ' role="group" aria-label="' +
      esc(t("mobile.chooser.priorityGroupLabel", { option: option.label })) +
      '">' +
      flagButtonHtml(option, "priority", mark) +
      flagButtonHtml(option, "depriority", mark) +
      "</div>" +
      "</div>"
    );
  }

  function renderQuiz() {
    var list = questionList();
    if (!list.length) return renderError();
    if (state.index < 0) state.index = 0;
    if (state.index >= list.length) state.index = list.length - 1;
    var question = list[state.index];
    if (!question || !Array.isArray(question.options)) return renderError();
    var total = list.length;
    var multi = question.type === "multi";
    var progress = Math.round(((state.index + 1) / total) * 100);
    var last = state.index === total - 1;
    var selected = state.answers[question.id];
    return (
      head() +
      '<div class="container page-body">' +
      '<section class="quiz-panel" id="quiz-panel" aria-labelledby="quiz-title">' +
      '<div class="quiz-progress-head">' +
      '<span class="quiz-step" id="quiz-step">' +
      '<span class="quiz-mode-badge">' +
      esc(t("mobile.chooser.title")) +
      "</span>" +
      esc(t("mobile.chooser.step", { n: state.index + 1, total: total })) +
      "</span>" +
      '<button type="button" class="text-btn" id="m-chooser-reset">' +
      LP.icon("x") +
      esc(t("mobile.chooser.reset")) +
      "</button>" +
      "</div>" +
      '<div class="quiz-progress" role="progressbar" aria-label="' +
      esc(t("mobile.chooser.progressLabel")) +
      '" aria-valuemin="0" aria-valuemax="' +
      total +
      '" aria-valuenow="' +
      (state.index + 1) +
      '"><span class="quiz-progress-bar" style="width:' +
      progress +
      '%"></span></div>' +
      '<h2 class="quiz-question" id="quiz-title" tabindex="-1">' +
      esc(question.title) +
      "</h2>" +
      (multi && question.max
        ? '<p class="quiz-hint">' +
          LP.icon("info") +
          "<span>" +
          esc(t("mobile.chooser.multiHint", { n: question.max })) +
          "</span></p>"
        : "") +
      '<p class="quiz-hint quiz-priority-note">' +
      LP.icon("info") +
      "<span>" +
      esc(t("mobile.chooser.priorityNote")) +
      "</span></p>" +
      '<div class="quiz-options' +
      (multi ? " is-multi" : "") +
      '" id="m-quiz-options">' +
      question.options
        .map(function (option, index) {
          return optionHtml(question, option, selected, index);
        })
        .join("") +
      "</div>" +
      '<p class="quiz-error" id="quiz-error"' +
      (state.error ? "" : " hidden") +
      ' role="alert">' +
      LP.icon("alert-circle") +
      "<span>" +
      esc(state.errorMessage || t("mobile.chooser.selectError")) +
      "</span></p>" +
      '<div class="quiz-nav">' +
      '<button type="button" class="btn btn-secondary" id="m-quiz-back"' +
      (state.index === 0 ? " disabled" : "") +
      ">" +
      LP.icon("arrow-left") +
      esc(t("mobile.chooser.back")) +
      "</button>" +
      '<button type="button" class="btn btn-primary" id="m-quiz-next">' +
      esc(last ? t("mobile.chooser.seeResults") : t("mobile.chooser.next")) +
      LP.icon(last ? "check" : "arrow-right") +
      "</button>" +
      "</div>" +
      "</section>" +
      "</div>"
    );
  }

  function renderError() {
    return (
      head() +
      '<div class="container page-body">' +
      LP.ui.emptyState({
        icon: "alert-circle",
        title: t("mobile.chooser.emptyError"),
        text: t("mobile.chooser.resultNote"),
        action:
          '<button type="button" class="btn btn-primary" id="m-chooser-reset">' +
          LP.icon("arrow-left") +
          esc(t("mobile.chooser.reset")) +
          "</button>"
      }) +
      "</div>"
    );
  }

  function renderResult(result, index) {
    var rom = result.rom;
    return (
      '<article class="result-card' +
      (index === 0 ? " is-top" : "") +
      '">' +
      '<div class="result-head">' +
      '<span class="result-rank">' +
      esc("0" + (index + 1)) +
      "</span>" +
      romLogo(rom) +
      '<div class="result-ident">' +
      '<h3 class="result-name">' +
      esc(rom.name) +
      "</h3>" +
      '<p class="result-tagline">' +
      esc(pick(rom.tagline)) +
      "</p>" +
      "</div>" +
      '<span class="result-match">' +
      esc(t("mobile.chooser.matchLabel", { n: result.match })) +
      "</span>" +
      "</div>" +
      '<div class="result-body">' +
      '<div class="result-reasons">' +
      '<h4 class="result-subtitle">' +
      esc(t("mobile.chooser.reasonsTitle")) +
      "</h4>" +
      '<ul class="check-list check-list-sm">' +
      result.reasons
        .map(function (reason) {
          return "<li>" + LP.icon("check") + "<span>" + esc(reason) + "</span></li>";
        })
        .join("") +
      "</ul>" +
      "</div>" +
      '<dl class="result-specs">' +
      "<div><dt>" +
      esc(t("mobile.rom.androidLabel")) +
      "</dt><dd>Android " +
      esc(rom.android) +
      "</dd></div>" +
      "<div><dt>" +
      esc(t("mobile.rom.baseLabel")) +
      "</dt><dd>" +
      esc(pick(rom.base)) +
      "</dd></div>" +
      "<div><dt>" +
      esc(t("mobile.rom.gmsLabel")) +
      "</dt><dd>" +
      esc(gmsLabel(rom)) +
      "</dd></div>" +
      "<div><dt>" +
      esc(t("mobile.rom.supportLabel")) +
      "</dt><dd>" +
      esc(t("mobile.roms.devicesCount", { n: rom.officialCount || 0 })) +
      "</dd></div>" +
      "</dl>" +
      "</div>" +
      '<div class="result-actions">' +
      '<a class="btn btn-sm btn-primary" href="' +
      LP.routes.href("mobilerom", rom.id, LP.i18n.lang) +
      '">' +
      esc(t("mobile.chooser.detailLink")) +
      LP.icon("arrow-right") +
      "</a>" +
      '<button type="button" class="btn btn-sm btn-secondary result-share-btn" data-share-rom="' +
      esc(rom.id) +
      '" aria-label="' +
      esc(t("mobile.chooser.shareFor", { name: rom.name })) +
      '">' +
      LP.icon("share-2") +
      "<span>" +
      esc(t("mobile.chooser.shareButton")) +
      "</span>" +
      "</button>" +
      "</div>" +
      "</article>"
    );
  }

  function markSummary() {
    var marks = sanitizeMarks(state.answers, state.marks);
    var counts = { priority: 0, depriority: 0 };
    Object.keys(marks).forEach(function (questionId) {
      var bucket = marks[questionId];
      Object.keys(bucket).forEach(function (value) {
        if (bucket[value] === "priority") counts.priority += 1;
        else if (bucket[value] === "depriority") counts.depriority += 1;
      });
    });
    return counts;
  }

  function renderResults() {
    var results = Array.isArray(state.results) ? state.results : [];
    if (!results.length) return renderError();
    var marksSummary = markSummary();
    var answered = Object.keys(state.answers || {}).filter(function (key) {
      var value = state.answers[key];
      return Array.isArray(value) ? value.length > 0 : Boolean(value);
    }).length;
    return (
      head() +
      '<div class="container page-body">' +
      (state.sharedLoaded
        ? '<div class="shared-banner" role="status">' +
          LP.icon("share-2") +
          "<span>" +
          esc(t("mobile.chooser.sharedBanner")) +
          "</span></div>"
        : "") +
      '<div class="results-head">' +
      "<div>" +
      '<h2 class="results-title" id="results-title" tabindex="-1">' +
      esc(t("mobile.chooser.resultsTitle")) +
      "</h2>" +
      '<p class="results-lead">' +
      esc(t("mobile.chooser.resultsLead", { n: answered })) +
      "</p>" +
      '<div class="results-badges">' +
      '<span class="badge badge-accent">' +
      LP.icon("sparkles") +
      esc(t("mobile.chooser.title")) +
      "</span>" +
      (marksSummary.priority > 0
        ? '<span class="badge badge-priority">' +
          LP.icon("star") +
          esc(t("mobile.chooser.priorityApplied", { n: marksSummary.priority })) +
          "</span>"
        : "") +
      (marksSummary.depriority > 0
        ? '<span class="badge badge-depriority">' +
          LP.icon("minus") +
          esc(t("mobile.chooser.depriorityApplied", { n: marksSummary.depriority })) +
          "</span>"
        : "") +
      "</div>" +
      "</div>" +
      '<div class="results-actions">' +
      '<button type="button" class="btn btn-primary" id="m-chooser-share-all">' +
      LP.icon("share-2") +
      esc(t("mobile.chooser.shareAll")) +
      "</button>" +
      '<button type="button" class="btn btn-secondary" id="m-chooser-reset">' +
      LP.icon("arrow-left") +
      esc(t("mobile.chooser.reset")) +
      "</button>" +
      "</div>" +
      "</div>" +
      '<div class="result-list">' +
      results
        .map(function (result, index) {
          return renderResult(result, index);
        })
        .join("") +
      "</div>" +
      '<div class="results-foot">' +
      '<p class="results-note">' +
      LP.icon("info") +
      "<span>" +
      esc(t("mobile.chooser.resultNote")) +
      "</span></p>" +
      '<p class="results-note">' +
      LP.icon("info") +
      "<span>" +
      esc(t("mobile.chooser.priorityResultNote")) +
      "</span></p>" +
      '<p class="results-note">' +
      LP.icon("info") +
      "<span>" +
      esc(t("mobile.chooser.preferenceNote")) +
      "</span></p>" +
      "</div>" +
      "</div>" +
      (state.shareOpen ? renderShareModal() : "")
    );
  }

  function render() {
    initState();
    if (state.stage === "quiz") return renderQuiz();
    if (state.stage === "results") return renderResults();
    return renderIntro();
  }

  function rerender() {
    LP.boot.render("mobilechooser");
  }

  function canNativeShare() {
    return typeof navigator !== "undefined" && typeof navigator.share === "function";
  }

  function renderShareModal() {
    var url = shareUrl();
    var preview = state.shareImage
      ? '<img class="share-preview-img" src="' +
        esc(state.shareImage) +
        '" alt="' +
        esc(t("mobile.chooser.shareCardAlt")) +
        '">'
      : '<div class="share-preview-loading">' +
        LP.icon("sparkles") +
        "<span>" +
        esc(t("mobile.chooser.sharePreparing")) +
        "</span></div>";
    return (
      '<div class="share-backdrop" data-share-backdrop="1">' +
      '<div class="share-modal" role="dialog" aria-modal="true" aria-labelledby="share-title">' +
      '<div class="share-modal-head">' +
      "<div>" +
      '<p class="share-eyebrow">PickFOSS</p>' +
      '<h2 id="share-title" class="share-title">' +
      esc(t("mobile.chooser.shareTitle")) +
      "</h2>" +
      '<p class="share-lead">' +
      esc(t("mobile.chooser.shareLead")) +
      "</p>" +
      "</div>" +
      '<button type="button" class="icon-btn share-close" data-share-close="1" aria-label="' +
      esc(t("mobile.chooser.shareClose")) +
      '" title="' +
      esc(t("mobile.chooser.shareClose")) +
      '">' +
      LP.icon("x") +
      "</button>" +
      "</div>" +
      '<div class="share-body">' +
      '<div class="share-preview" id="share-preview">' +
      preview +
      "</div>" +
      '<div class="share-panel">' +
      '<label class="share-link-label" for="share-link-input">' +
      esc(t("mobile.chooser.shareLinkLabel")) +
      "</label>" +
      '<div class="share-link-row">' +
      '<input id="share-link-input" class="share-link-input" type="text" readonly value="' +
      esc(url) +
      '">' +
      '<button type="button" class="btn btn-sm btn-primary" id="share-copy-link">' +
      LP.icon("copy") +
      "<span>" +
      esc(t("mobile.chooser.shareCopyLink")) +
      "</span>" +
      "</button>" +
      "</div>" +
      '<div class="share-actions">' +
      (state.shareImage
        ? '<a class="btn btn-secondary" id="share-download" href="' +
          esc(state.shareImage) +
          '" download="' +
          esc(t("mobile.chooser.shareImageName")) +
          '">' +
          LP.icon("download") +
          esc(t("mobile.chooser.shareDownload")) +
          "</a>"
        : "") +
      (canNativeShare()
        ? '<button type="button" class="btn btn-secondary" id="share-native">' +
          LP.icon("share-2") +
          esc(t("mobile.chooser.shareNative")) +
          "</button>"
        : "") +
      "</div>" +
      '<p class="share-note">' +
      LP.icon("info") +
      "<span>" +
      esc(t("mobile.chooser.shareNote")) +
      "</span></p>" +
      '<p class="share-feedback" id="share-feedback" role="status" hidden></p>' +
      "</div>" +
      "</div>" +
      "</div>" +
      "</div>"
    );
  }

  function roundRect(ctx, x, y, width, height, radius) {
    var r = Math.min(radius, width / 2, height / 2);
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + width, y, x + width, y + height, r);
    ctx.arcTo(x + width, y + height, x, y + height, r);
    ctx.arcTo(x, y + height, x, y, r);
    ctx.arcTo(x, y, x + width, y, r);
    ctx.closePath();
  }

  function fitText(ctx, value, maxWidth) {
    var text = String(value == null ? "" : value);
    if (ctx.measureText(text).width <= maxWidth) return text;
    var cut = text;
    while (cut.length > 1 && ctx.measureText(cut + "…").width > maxWidth) {
      cut = cut.slice(0, -1);
    }
    return cut + "…";
  }

  function loadShareImages(results) {
    if (typeof Image !== "function" || !results.length) return Promise.resolve({});
    var seen = {};
    var jobs = [];
    results.forEach(function (result) {
      var rom = result && result.rom;
      var id = rom && rom.id ? String(rom.id) : "";
      if (!id || seen[id] || !rom.logo) return;
      seen[id] = true;
      jobs.push(
        new Promise(function (resolve) {
          var img = new Image();
          var done = false;
          var timer = setTimeout(function () {
            finish(false);
          }, 3000);
          function finish(ok) {
            if (done) return;
            done = true;
            clearTimeout(timer);
            resolve(ok ? [id, img] : null);
          }
          img.onload = function () {
            finish(Boolean(img.naturalWidth || img.width));
          };
          img.onerror = function () {
            finish(false);
          };
          img.src = rom.logo;
        })
      );
    });
    return Promise.all(jobs).then(function (entries) {
      var map = {};
      entries.forEach(function (entry) {
        if (entry) map[entry[0]] = entry[1];
      });
      return map;
    });
  }

  function drawShareCard(shareImages) {
    var canvas = document.createElement("canvas");
    canvas.width = 1080;
    canvas.height = 1350;
    var ctx = canvas.getContext("2d");
    if (!ctx) return null;
    var results = Array.isArray(state.results) ? state.results.slice(0, 5) : [];
    var W = 1080;
    var H = 1350;
    function shareColor(hex, alpha) {
      var value = String(hex || "").replace("#", "");
      if (value.length === 3) {
        value = value[0] + value[0] + value[1] + value[1] + value[2] + value[2];
      }
      if (value.length !== 6) return "rgba(95,201,189," + alpha + ")";
      var r = parseInt(value.slice(0, 2), 16);
      var g = parseInt(value.slice(2, 4), 16);
      var b = parseInt(value.slice(4, 6), 16);
      return "rgba(" + r + "," + g + "," + b + "," + alpha + ")";
    }
    var rootStyle = getComputedStyle(document.documentElement);
    var accent = rootStyle.getPropertyValue("--accent-vivid").trim() || "#5fc9bd";
    var accent2 = rootStyle.getPropertyValue("--accent-2-vivid").trim() || "#e2a35a";

    var bg = ctx.createLinearGradient(0, 0, W, H);
    bg.addColorStop(0, "#07110f");
    bg.addColorStop(0.55, "#0b1917");
    bg.addColorStop(1, "#102622");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    var glow1 = ctx.createRadialGradient(880, 120, 20, 880, 120, 540);
    glow1.addColorStop(0, shareColor(accent, 0.3));
    glow1.addColorStop(1, shareColor(accent, 0));
    ctx.fillStyle = glow1;
    ctx.fillRect(0, 0, W, H);

    var glow2 = ctx.createRadialGradient(120, 1260, 20, 120, 1260, 540);
    glow2.addColorStop(0, shareColor(accent2, 0.2));
    glow2.addColorStop(1, shareColor(accent2, 0));
    ctx.fillStyle = glow2;
    ctx.fillRect(0, 0, W, H);

    ctx.strokeStyle = "rgba(255,255,255,0.035)";
    ctx.lineWidth = 1;
    for (var gx = 60; gx < W; gx += 60) {
      ctx.beginPath();
      ctx.moveTo(gx, 0);
      ctx.lineTo(gx, H);
      ctx.stroke();
    }
    for (var gy = 60; gy < H; gy += 60) {
      ctx.beginPath();
      ctx.moveTo(0, gy);
      ctx.lineTo(W, gy);
      ctx.stroke();
    }

    roundRect(ctx, 64, 54, 66, 66, 17);
    ctx.fillStyle = "#f3ecdc";
    ctx.fill();
    ctx.fillStyle = "#0b1917";
    ctx.font = "700 30px 'JetBrains Mono', monospace";
    ctx.textBaseline = "middle";
    ctx.fillText(">_", 78, 89);
    ctx.textBaseline = "alphabetic";

    ctx.fillStyle = "#f6eedc";
    ctx.font = "800 38px Inter, sans-serif";
    ctx.fillText("Pick", 150, 98);
    var pickWidth = ctx.measureText("Pick").width;
    ctx.fillStyle = accent;
    ctx.fillText("FOSS", 150 + pickWidth, 98);

    var badge = t("mobile.chooser.title");
    ctx.font = "600 22px Inter, sans-serif";
    var badgeWidth = ctx.measureText(badge).width + 44;
    roundRect(ctx, W - 64 - badgeWidth, 62, badgeWidth, 50, 25);
    ctx.fillStyle = shareColor(accent, 0.14);
    ctx.fill();
    ctx.strokeStyle = shareColor(accent, 0.55);
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = accent;
    ctx.fillText(badge, W - 64 - badgeWidth + 22, 94);

    ctx.fillStyle = "#f6eedc";
    ctx.font = "800 58px Inter, sans-serif";
    ctx.fillText(fitText(ctx, t("mobile.chooser.shareCardHeadline"), W - 128), 64, 216);
    ctx.fillStyle = "#9fb0ab";
    ctx.font = "500 26px Inter, sans-serif";
    ctx.fillText(fitText(ctx, t("mobile.chooser.shareCardSub"), W - 128), 64, 264);

    var startY = 320;
    var rowH = 162;
    var gap = 16;
    results.forEach(function (result, index) {
      var rom = result.rom;
      var y = startY + index * (rowH + gap);
      var focused = state.shareFocus === rom.id;
      roundRect(ctx, 56, y, W - 112, rowH, 26);
      ctx.fillStyle = focused ? shareColor(accent2, 0.14) : "rgba(255,255,255,0.055)";
      ctx.fill();
      ctx.lineWidth = focused ? 3 : 2;
      ctx.strokeStyle = focused
        ? shareColor(accent2, 0.9)
        : index === 0
          ? shareColor(accent, 0.65)
          : "rgba(255,255,255,0.08)";
      ctx.stroke();

      ctx.fillStyle = index === 0 ? accent2 : "#7f938f";
      ctx.font = "700 24px 'JetBrains Mono', monospace";
      ctx.fillText("0" + (index + 1), 88, y + 64);

      var logo = shareImages ? shareImages[rom.id] : null;
      roundRect(ctx, 122, y + 43, 76, 76, 20);
      ctx.fillStyle = rom.logoBg === "dark" ? "#11181b" : "#faf5e7";
      ctx.fill();
      ctx.lineWidth = 2;
      ctx.strokeStyle = "rgba(80,76,40,0.2)";
      ctx.stroke();
      if (logo) {
        try {
          ctx.drawImage(logo, 134, y + 55, 52, 52);
        } catch (_) {
          logo = null;
        }
      }
      if (!logo) {
        ctx.fillStyle = rom.color || "#2a5c55";
        ctx.fillRect(134, y + 55, 52, 52);
        ctx.fillStyle = "#ffffff";
        ctx.font = "800 28px Inter, sans-serif";
        ctx.textAlign = "center";
        ctx.fillText(String(rom.name || "?").charAt(0).toUpperCase(), 160, y + 90);
        ctx.textAlign = "left";
      }

      ctx.fillStyle = "#f6eedc";
      ctx.font = "700 32px Inter, sans-serif";
      ctx.fillText(fitText(ctx, rom.name, 440), 222, y + 68);
      ctx.fillStyle = "#9fb0ab";
      ctx.font = "500 20px Inter, sans-serif";
      var tagline = rom.tagline ? pick(rom.tagline) : "";
      ctx.fillText(fitText(ctx, tagline, 500), 222, y + 106);

      ctx.textAlign = "right";
      ctx.fillStyle = index === 0 ? accent2 : accent;
      ctx.font = "800 44px Inter, sans-serif";
      ctx.fillText(result.match + "%", W - 84, y + 74);
      ctx.fillStyle = "#9fb0ab";
      ctx.font = "600 18px Inter, sans-serif";
      ctx.fillText(t("mobile.chooser.shareCardMatch"), W - 84, y + 104);
      ctx.textAlign = "left";

      var bx = 760;
      var by = y + 126;
      var barWidth = W - 84 - bx;
      roundRect(ctx, bx, by, barWidth, 8, 4);
      ctx.fillStyle = "rgba(255,255,255,0.1)";
      ctx.fill();
      roundRect(ctx, bx, by, Math.max(8, (barWidth * result.match) / 100), 8, 4);
      ctx.fillStyle = index === 0 ? accent2 : accent;
      ctx.fill();
    });

    ctx.strokeStyle = "rgba(255,255,255,0.1)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(64, 1234);
    ctx.lineTo(W - 64, 1234);
    ctx.stroke();

    ctx.fillStyle = accent;
    ctx.font = "700 24px 'JetBrains Mono', monospace";
    ctx.fillText(fitText(ctx, t("mobile.chooser.shareCardFooter"), W - 300), 64, 1284);
    ctx.fillStyle = "#9fb0ab";
    ctx.font = "500 20px Inter, sans-serif";
    ctx.fillText(fitText(ctx, t("mobile.chooser.shareCardBrand"), 720), 64, 1322);

    ctx.textAlign = "right";
    ctx.fillStyle = "#f6eedc";
    ctx.font = "800 30px Inter, sans-serif";
    ctx.fillText("PickFOSS", W - 64, 1286);
    ctx.textAlign = "left";

    return canvas;
  }

  function releaseShareImage() {
    if (state.shareObjectUrl && typeof URL !== "undefined" && URL.revokeObjectURL) {
      try {
        URL.revokeObjectURL(state.shareObjectUrl);
      } catch (_) {}
    }
    state.shareObjectUrl = null;
    state.shareImage = "";
  }

  function prepareShare() {
    state.shareBusy = true;
    var results = Array.isArray(state.results) ? state.results.slice(0, 5) : [];
    var finish = function () {
      loadShareImages(results).then(function (images) {
        try {
          var canvas = drawShareCard(images);
          if (!canvas || typeof canvas.toBlob !== "function") {
            state.shareBusy = false;
            rerender();
            return;
          }
          canvas.toBlob(function (blob) {
            if (blob && typeof URL !== "undefined" && URL.createObjectURL) {
              releaseShareImage();
              state.shareObjectUrl = URL.createObjectURL(blob);
              state.shareImage = state.shareObjectUrl;
            }
            state.shareBusy = false;
            rerender();
          }, "image/png");
        } catch (_) {
          state.shareBusy = false;
          rerender();
        }
      });
    };
    var fonts = typeof document !== "undefined" && document.fonts && document.fonts.ready ? document.fonts.ready : null;
    if (fonts && typeof fonts.then === "function") {
      fonts.then(finish, finish);
    } else {
      finish();
    }
  }

  function openShare(focusId) {
    if (!state.results || !state.results.length) return;
    releaseShareImage();
    state.shareOpen = true;
    state.shareFocus = focusId || null;
    state.shareBusy = true;
    rerender();
    prepareShare();
  }

  function closeShare() {
    state.shareOpen = false;
    state.shareFocus = null;
    rerender();
  }

  function showShareFeedback(text, isError) {
    var el = document.getElementById("share-feedback");
    if (!el) return;
    el.hidden = false;
    el.textContent = text;
    el.classList.toggle("is-error", Boolean(isError));
  }

  function copyShareLink(button) {
    var url = shareUrl();
    var input = document.getElementById("share-link-input");
    if (input) input.value = url;
    LP.ui.copyText(url, function (ok) {
      if (ok) {
        showShareFeedback(t("mobile.chooser.shareCopied"), false);
        if (button) {
          var label = button.querySelector("span");
          if (label) {
            var original = label.textContent;
            label.textContent = t("mobile.chooser.shareCopied");
            setTimeout(function () {
              if (label) label.textContent = original;
            }, 1800);
          }
        }
      } else {
        showShareFeedback(t("mobile.chooser.shareCopyError"), true);
        if (input) {
          input.focus();
          try {
            input.select();
          } catch (_) {}
        }
      }
    });
  }

  function nativeShare() {
    if (!canNativeShare()) return;
    var url = shareUrl();
    var title = t("mobile.chooser.shareCardHeadline");
    var text = t("mobile.chooser.shareCardBrand") + " — " + title;
    var send = function (file) {
      var data = { title: title, text: text, url: url };
      if (file) data.files = [file];
      try {
        navigator.share(data).catch(function () {});
      } catch (_) {}
    };
    if (typeof File === "function" && state.shareImage && typeof fetch === "function") {
      fetch(state.shareImage)
        .then(function (response) {
          return response.blob();
        })
        .then(function (blob) {
          var file = new File([blob], t("mobile.chooser.shareImageName"), { type: "image/png" });
          if (navigator.canShare && !navigator.canShare({ files: [file] })) {
            send(null);
          } else {
            send(file);
          }
        })
        .catch(function () {
          send(null);
        });
    } else {
      send(null);
    }
  }

  function trapFocus(event) {
    if (!state.shareOpen || event.key !== "Tab") return;
    var modal = document.querySelector(".share-modal");
    if (!modal) return;
    var focusable = Array.prototype.slice
      .call(
        modal.querySelectorAll(
          'button:not([disabled]), a[href], input:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )
      )
      .filter(function (el) {
        return el.offsetParent !== null;
      });
    if (!focusable.length) return;
    var first = focusable[0];
    var last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  if (typeof document !== "undefined" && document.addEventListener) {
    document.addEventListener("keydown", function (event) {
      if (!state.shareOpen) return;
      if (event.key === "Escape") {
        event.preventDefault();
        closeShare();
        return;
      }
      trapFocus(event);
    });
  }

  function reset() {
    state.stage = "intro";
    state.index = 0;
    state.answers = {};
    state.marks = {};
    state.error = false;
    state.errorMessage = "";
    state.results = null;
    state.sharedLoaded = false;
    state.copied = false;
    state.copyError = false;
    state.shareOpen = false;
    state.shareFocus = null;
    releaseShareImage();
    clearPersisted();
    clearUrl();
    rerender();
  }

  function showError(message) {
    state.error = true;
    state.errorMessage = message || t("mobile.chooser.selectError");
    var el = document.getElementById("quiz-error");
    if (el) {
      el.hidden = false;
      var textEl = el.querySelector("span");
      if (textEl) textEl.textContent = state.errorMessage;
    }
  }

  function clearError() {
    state.error = false;
    state.errorMessage = "";
    var el = document.getElementById("quiz-error");
    if (el) el.hidden = true;
  }

  function syncOptionFlags(optionEl, questionId, value) {
    if (!optionEl) return;
    var mark = answerMark(questionId, value);
    optionEl.classList.toggle("is-priority", mark === "priority");
    optionEl.classList.toggle("is-depriority", mark === "depriority");
    var flags = optionEl.querySelector(".quiz-option-flags");
    if (flags) flags.hidden = !optionEl.classList.contains("is-checked");
    Array.prototype.slice
      .call(optionEl.querySelectorAll("[data-answer-flag]"))
      .forEach(function (button) {
        var flag = button.getAttribute("data-answer-flag");
        button.setAttribute("aria-pressed", mark === flag ? "true" : "false");
      });
  }

  function toggleOptionFlag(button, question) {
    if (!question || !button) return;
    var value = button.getAttribute("data-answer-value");
    var flag = button.getAttribute("data-answer-flag");
    if (!value || (flag !== "priority" && flag !== "depriority")) return;
    var selected = state.answers[question.id];
    var isSelected = Array.isArray(selected)
      ? selected.indexOf(value) !== -1
      : selected === value;
    if (!isSelected) return;
    var current = answerMark(question.id, value);
    setAnswerMark(question.id, value, current === flag ? "" : flag);
    var optionEl = button.closest(".quiz-option");
    if (optionEl) syncOptionFlags(optionEl, question.id, value);
    persist();
  }

  function updateOptionsUi(question) {
    var selected = state.answers[question.id];
    var wrap = document.getElementById("m-quiz-options");
    if (!wrap) return;
    Array.prototype.slice.call(wrap.querySelectorAll(".quiz-option")).forEach(function (optionEl) {
      var input = optionEl.querySelector("input");
      if (!input) return;
      var value = input.value;
      var checked =
        question.type === "multi"
          ? Array.isArray(selected) && selected.indexOf(value) !== -1
          : selected === value;
      input.checked = checked;
      optionEl.classList.toggle("is-checked", checked);
      if (!checked) setAnswerMark(question.id, value, "");
      var disabled =
        question.type === "multi" &&
        question.max &&
        Array.isArray(selected) &&
        selected.length >= question.max &&
        !checked;
      input.disabled = Boolean(disabled);
      optionEl.classList.toggle("is-disabled", Boolean(disabled));
      syncOptionFlags(optionEl, question.id, value);
    });
  }

  function wire() {
    initState();
    var start = document.getElementById("m-chooser-start");
    if (start) {
      start.addEventListener("click", function () {
        state.stage = "quiz";
        state.index = 0;
        state.answers = {};
        state.marks = {};
        state.error = false;
        state.errorMessage = "";
        state.results = null;
        persist();
        rerender();
      });
    }

    var resetBtn = document.getElementById("m-chooser-reset");
    if (resetBtn) {
      resetBtn.addEventListener("click", reset);
    }

    var list = questionList();
    var question = state.stage === "quiz" ? list[state.index] : null;
    var optionsWrap = document.getElementById("m-quiz-options");
    if (question && optionsWrap) {
      optionsWrap.addEventListener("change", function (event) {
        var input = event.target;
        if (!input || input.name !== "mq-" + question.id) return;
        if (question.type === "multi") {
          var current = Array.isArray(state.answers[question.id])
            ? state.answers[question.id].slice()
            : [];
          var value = input.value;
          if (input.checked) {
            if (current.indexOf(value) === -1) current.push(value);
          } else {
            current = current.filter(function (item) {
              return item !== value;
            });
          }
          if (question.max) current = current.slice(0, question.max);
          if (current.length) state.answers[question.id] = current;
          else delete state.answers[question.id];
        } else {
          state.answers[question.id] = input.value;
        }
        clearError();
        updateOptionsUi(question);
        persist();
      });
      optionsWrap.addEventListener("click", function (event) {
        var target = event.target;
        var button =
          target && typeof target.closest === "function"
            ? target.closest("[data-answer-flag]")
            : null;
        if (!button) return;
        event.preventDefault();
        event.stopPropagation();
        toggleOptionFlag(button, question);
      });
    }

    var back = document.getElementById("m-quiz-back");
    if (back) {
      back.addEventListener("click", function () {
        if (state.index <= 0) return;
        state.index--;
        clearError();
        persist();
        rerender();
      });
    }

    var next = document.getElementById("m-quiz-next");
    if (next) {
      next.addEventListener("click", function () {
        if (!question) return;
        var value = state.answers[question.id];
        var valid = Array.isArray(value) ? value.length > 0 : Boolean(value);
        if (!valid) {
          showError();
          return;
        }
        if (state.index >= list.length - 1) {
          var results = computeResults(state.answers, state.marks);
          if (!results.length) {
            showError(t("mobile.chooser.emptyError"));
            return;
          }
          state.results = results;
          state.stage = "results";
          clearError();
          state.copied = false;
          state.copyError = false;
          state.shareOpen = false;
          state.shareFocus = null;
          writeUrl(state.answers, state.marks);
          persist();
          rerender();
        } else {
          state.index++;
          clearError();
          persist();
          rerender();
        }
      });
    }

    var shareAll = document.getElementById("m-chooser-share-all");
    if (shareAll) {
      shareAll.addEventListener("click", function () {
        openShare(null);
      });
    }

    Array.prototype.slice
      .call(document.querySelectorAll("[data-share-rom]"))
      .forEach(function (button) {
        button.addEventListener("click", function () {
          openShare(button.getAttribute("data-share-rom"));
        });
      });

    Array.prototype.slice
      .call(document.querySelectorAll("[data-share-close]"))
      .forEach(function (button) {
        button.addEventListener("click", function (event) {
          event.preventDefault();
          closeShare();
        });
      });

    var backdrop = document.querySelector("[data-share-backdrop]");
    if (backdrop) {
      backdrop.addEventListener("click", function (event) {
        if (event.target === backdrop) closeShare();
      });
    }

    var copyBtn = document.getElementById("share-copy-link");
    if (copyBtn) {
      copyBtn.addEventListener("click", function () {
        copyShareLink(copyBtn);
      });
    }

    var nativeBtn = document.getElementById("share-native");
    if (nativeBtn) {
      nativeBtn.addEventListener("click", nativeShare);
    }

    var linkInput = document.getElementById("share-link-input");
    if (linkInput) {
      linkInput.addEventListener("focus", function () {
        try {
          linkInput.select();
        } catch (_) {}
      });
    }
  }

  return { render: render, wire: wire };
})();
