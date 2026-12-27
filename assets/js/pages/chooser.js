window.LP = window.LP || {};
LP.pages = LP.pages || {};

LP.pages.chooser = (function () {
  "use strict";

  var state = {
    stage: "intro",
    mode: "simple",
    index: 0,
    answers: {},
    marks: {},
    error: false,
    errorMessage: "",
    results: null,
    focusPending: false,
    shareOpen: false,
    shareFocus: null,
    shareImage: "",
    shareObjectUrl: null,
    shareBusy: false,
    sharedLoaded: false,
    initialized: false
  };

  var PURPOSE_WEIGHTS = {
    everyday: 5,
    office: 5,
    gaming: 6,
    development: 6,
    design: 5,
    server: 7,
    public: 5,
    privacy: 7,
    cybersecurity: 8,
    learning: 4,
    oldPc: 6
  };

  var CYBER_DISTROS = ["kali", "blackarch", "athena-os"];
  var REQUIRED_CYBER_DISTROS = ["kali", "blackarch"];
  var MIXED_CORE_PURPOSES = ["everyday", "office", "gaming", "development", "public"];
  var GAMING_STRONG = ["bazzite", "cachyos", "nobara", "steamos", "garuda", "pop-os"];
  var PRIVACY_EXTREME = ["tails", "qubes", "whonix"];
  var NICHE_DISTROS = ["kali", "blackarch", "athena-os", "tails", "qubes", "whonix", "steamos"];

  var BASE_MAP = {
    apt: ["debian", "ubuntu"],
    dnf: ["fedora", "rhel"],
    pacman: ["arch"],
    zypper: ["suse"],
    nix: ["independent"],
    guix: ["independent"],
    apk: ["independent"]
  };

  var PKG_PATTERNS = {
    apt: /\bapt\b|\bdeb\b/i,
    dnf: /\bdnf\b|rpm-ostree|\brpm\b/i,
    pacman: /pacman/i,
    zypper: /zypper/i,
    nix: /\bnix\b/i,
    guix: /\bguix\b/i,
    apk: /\bapk\b/i,
    xbps: /\bxbps\b/i
  };

  var UNKNOWN_ANSWER = "unknown";
  var UNKNOWN_EASE_BONUS = 2;

  var DESK_MAP = {
    gnome: ["gnome"],
    kde: ["kde"],
    xfce: ["xfce"],
    cinnamon: ["cinnamon", "mate"]
  };

  var A11Y_MAP = {
    gnome: 7,
    cinnamon: 5,
    mate: 5,
    kde: 4,
    pantheon: 4,
    budgie: 4,
    dde: 4,
    cosmic: 4,
    xfce: 2,
    lxqt: 1,
    lxde: 1
  };

  var TOUCH_MAP = {
    gnome: 6,
    kde: 5,
    dde: 4,
    cosmic: 4,
    pantheon: 4,
    budgie: 3,
    cinnamon: 2,
    mate: 2,
    xfce: 1
  };

  var CHOOSER_STATE_KEY = "lp-chooser-state";
  var CHOOSER_KEEP_KEY = "lp-chooser-keep";
  var PRIORITY_FACTOR = 1.7;
  var DEPRIORITY_FACTOR = 0.35;

  function saveChooserState() {
    try {
      if (typeof sessionStorage === "undefined") return;
      sessionStorage.setItem(
        CHOOSER_STATE_KEY,
        JSON.stringify({
          v: 3,
          mode: state.mode,
          stage: state.stage,
          index: state.index,
          answers: state.answers || {},
          marks: state.marks || {}
        })
      );
    } catch (_) {}
  }

  function clearChooserState() {
    try {
      if (typeof sessionStorage === "undefined") return;
      sessionStorage.removeItem(CHOOSER_STATE_KEY);
      sessionStorage.removeItem(CHOOSER_KEEP_KEY);
    } catch (_) {}
  }

  function restoreChooserState() {
    try {
      if (typeof sessionStorage === "undefined") return false;
      if (sessionStorage.getItem(CHOOSER_KEEP_KEY) !== "1") return false;
      sessionStorage.removeItem(CHOOSER_KEEP_KEY);
      if (window.location && window.location.search && window.location.search.length > 1) {
        return false;
      }
      var raw = sessionStorage.getItem(CHOOSER_STATE_KEY);
      if (!raw) return false;
      var data = JSON.parse(raw);
      if (!data || (data.v !== 2 && data.v !== 3)) return false;
      if (data.mode !== "simple" && data.mode !== "detailed") return false;
      if (data.stage !== "quiz" && data.stage !== "results") return false;
      var mode = data.mode;
      var total = questionsForMode(mode).length;
      if (!total) return false;
      var answers = sanitizeAnswers(mode, data.answers);
      var marks = sanitizeMarks(mode, answers, data.marks);
      var index = parseInt(data.index, 10);
      if (!(index >= 0)) index = 0;
      if (index >= total) index = total - 1;
      state.mode = mode;
      state.answers = answers;
      state.marks = marks;
      state.index = index;
      if (data.stage === "results") {
        var results = computeResults();
        if (results.length) {
          state.results = results;
          state.stage = "results";
          state.sharedLoaded = false;
          state.focusPending = true;
          return true;
        }
      }
      state.stage = "quiz";
      state.results = null;
      state.focusPending = true;
      return true;
    } catch (_) {
      return false;
    }
  }

  function allQuestions() {
    var list = LP.i18n.t("chooser.questions");
    return Array.isArray(list) ? list : [];
  }

  function questionsForMode(mode) {
    var all = allQuestions();
    if (mode !== "simple") return all;
    var ids = LP.i18n.t("chooser.simpleQuestionIds");
    if (!Array.isArray(ids)) return all;
    var out = [];
    ids.forEach(function (id) {
      for (var i = 0; i < all.length; i++) {
        if (all[i] && all[i].id === id) {
          out.push(all[i]);
          return;
        }
      }
    });
    return out;
  }

  function questions() {
    return questionsForMode(state.mode);
  }

  function optionLabel(qid, value) {
    var list = allQuestions();
    for (var i = 0; i < list.length; i++) {
      if (!list[i] || list[i].id !== qid) continue;
      var options = Array.isArray(list[i].options) ? list[i].options : [];
      for (var j = 0; j < options.length; j++) {
        if (options[j] && options[j].value === value) return options[j].label;
      }
    }
    return value;
  }

  function list(value) {
    return Array.isArray(value) ? value : [];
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

  function markFactor(questionId, value) {
    var mark = answerMark(questionId, value);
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

  function add(row, points, reason, weight) {
    var factor = typeof row.factor === "number" && isFinite(row.factor) ? row.factor : 1;
    row.score += points * factor;
    if (reason) {
      row.reasons.push({
        text: reason,
        weight: (weight == null ? points : weight) * factor
      });
    }
  }

  function unknownEaseGain(ease) {
    if (ease >= 5) return UNKNOWN_EASE_BONUS;
    if (ease === 4) return 1;
    return 0;
  }

  function addUnknownEase(row, ease, t) {
    var gain = unknownEaseGain(ease);
    if (gain > 0) add(row, gain, t("chooser.reasonUnknownEase"), gain);
  }

  function desktopBest(desktops, table) {
    var best = 0;
    list(desktops).forEach(function (item) {
      if (table[item] && table[item] > best) best = table[item];
    });
    return best;
  }

  function baseMatches(distro, wanted) {
    if (!distro || !wanted) return false;
    if (wanted === "debian") return distro.base === "debian" || distro.id === "debian";
    if (wanted === "ubuntu") return distro.base === "ubuntu" || distro.id === "ubuntu";
    if (wanted === "arch") return distro.base === "arch" || distro.id === "arch";
    if (wanted === "scratch") return distro.base === "independent";
    return false;
  }

  function initSystems(distro) {
    return list(distro && distro.init).filter(function (item) {
      return typeof item === "string" && item;
    });
  }

  function labelOrFallback(key, fallback) {
    var label = LP.ui.t(key);
    return label && label !== key ? label : fallback;
  }

  function sanitizeAnswers(mode, raw) {
    var out = {};
    if (!raw || typeof raw !== "object") return out;
    questionsForMode(mode).forEach(function (q) {
      var value = raw[q.id];
      var allowed = list(q.options).map(function (option) {
        return option.value;
      });
      if (q.type === "multi") {
        var seen = {};
        var source = Array.isArray(value) ? value : typeof value === "string" ? [value] : [];
        var picked = source.filter(function (item) {
          if (typeof item !== "string" || allowed.indexOf(item) === -1) return false;
          if (seen[item]) return false;
          seen[item] = true;
          return true;
        });
        if (q.max && picked.length > q.max) picked = picked.slice(0, q.max);
        if (picked.length) out[q.id] = picked;
      } else if (typeof value === "string" && allowed.indexOf(value) !== -1) {
        out[q.id] = value;
      } else if (Array.isArray(value) && typeof value[0] === "string" && allowed.indexOf(value[0]) !== -1) {
        out[q.id] = value[0];
      }
    });
    return out;
  }

  function sanitizeMarks(mode, answers, raw) {
    var out = {};
    if (!raw || typeof raw !== "object") return out;
    questionsForMode(mode).forEach(function (q) {
      var bucket = raw[q.id];
      if (!bucket || typeof bucket !== "object") return;
      var selected = answers[q.id];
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

  function encodeState(mode, answers, marks) {
    try {
      var payload = JSON.stringify({ m: mode, a: answers || {}, p: marks || {} });
      var binary = unescape(encodeURIComponent(payload));
      if (typeof btoa === "function") {
        return btoa(binary)
          .replace(/\+/g, "-")
          .replace(/\//g, "_")
          .replace(/=+$/g, "");
      }
      return "";
    } catch (_) {
      return "";
    }
  }

  function decodeState(value) {
    try {
      if (!value || typeof atob !== "function") return null;
      var base64 = String(value).replace(/-/g, "+").replace(/_/g, "/");
      while (base64.length % 4) base64 += "=";
      var json = decodeURIComponent(escape(atob(base64)));
      var data = JSON.parse(json);
      if (!data || typeof data !== "object") return null;
      if (data.m !== "simple" && data.m !== "detailed") return null;
      if (!data.a || typeof data.a !== "object") return null;
      return data;
    } catch (_) {
      return null;
    }
  }

  function shareUrl() {
    var answers = sanitizeAnswers(state.mode, state.answers);
    var marks = sanitizeMarks(state.mode, answers, state.marks);
    var code = encodeState(state.mode, answers, marks);
    var origin = "https://pickfoss.github.io";
    try {
      if (LP.config && LP.config.siteUrl) origin = String(LP.config.siteUrl).replace(/\/+$/g, "");
    } catch (_) {}
    var path = LP.routes.href("chooser", null, LP.i18n.lang);
    return origin + path + "?m=" + (state.mode === "simple" ? "s" : "d") + "&a=" + encodeURIComponent(code);
  }

  function syncUrl() {
    try {
      if (!window.history || !window.history.replaceState) return;
      var answers = sanitizeAnswers(state.mode, state.answers);
      var marks = sanitizeMarks(state.mode, answers, state.marks);
      var code = encodeState(state.mode, answers, marks);
      var query =
        "?m=" + (state.mode === "simple" ? "s" : "d") + "&a=" + encodeURIComponent(code);
      window.history.replaceState(null, "", window.location.pathname + query + window.location.hash);
    } catch (_) {}
  }

  function clearUrl() {
    try {
      if (!window.history || !window.history.replaceState) return;
      window.history.replaceState(null, "", window.location.pathname + window.location.hash);
    } catch (_) {}
  }

  function loadFromUrl() {
    try {
      if (typeof window === "undefined" || !window.location) return false;
      var params = new URLSearchParams(window.location.search || "");
      var marker = params.get("m");
      var code = params.get("a");
      if (!marker || !code) return false;
      var data = decodeState(code);
      if (!data) return false;
      var mode = data.m === "simple" ? "simple" : "detailed";
      var answers = sanitizeAnswers(mode, data.a);
      if (!Object.keys(answers).length) return false;
      var marks = sanitizeMarks(mode, answers, data.p);
      state.mode = mode;
      state.answers = answers;
      state.marks = marks;
      var results = computeResults();
      if (!results.length) {
        state.answers = {};
        state.marks = {};
        state.results = null;
        return false;
      }
      state.results = results;
      state.stage = "results";
      state.sharedLoaded = true;
      state.focusPending = true;
      return true;
    } catch (_) {
      return false;
    }
  }

  function computeResults() {
    try {
      var t = LP.ui.t;
      var distros = LP.data.distros || [];
      if (!distros.length) return [];
      var cfg = LP.config || {};
      var preferred = cfg.preferredDistros || [];
      var demoted = cfg.demotedDistros || [];
      var a = state.answers || {};
      var purposes = (Array.isArray(a.purpose)
        ? a.purpose.slice()
        : a.purpose
          ? [a.purpose]
          : []
      ).filter(function (purpose) {
        return typeof purpose === "string" && purpose;
      });
      var hasMixed = purposes.indexOf("mixed") !== -1;
      var explicitPurposes = purposes.filter(function (purpose) {
        return purpose !== "mixed";
      });
      var exp = a.experience;
      var hw = a.hardware;
      var desk = a.desktop;
      var rel = a.release;
      var pkg = a.packages;
      var tink = a.tinker;
      var priv = a.privacy;
      var support = a.support;
      var atomic = a.atomic;
      var freedom = a.freedom;
      var modern = a.modernHardware;
      var accessibility = a.accessibility;
      var windowsApps = a.windowsApps;
      var localSupport = a.localSupport;
      var diskSpace = a.diskSpace;
      var touchDevice = a.touchDevice;
      var paidSupport = a.paidSupport;
      var gaming = a.gaming;
      var maintenance = a.maintenance;
      var base = typeof a.base === "string" ? a.base : "";
      var init = typeof a.init === "string" ? a.init : "";
      var wantsCyber = explicitPurposes.indexOf("cybersecurity") !== -1;
      var wantsWM = desk === "wm";

      var possible = 15;
      if (exp === "beginner") possible += 8 * markFactor("experience", exp);
      else if (exp === "intermediate") possible += 6 * markFactor("experience", exp);
      else if (exp === "advanced") possible += 7 * markFactor("experience", exp);
      if (tink === "low") possible += 7 * markFactor("tinker", tink);
      else if (tink === "mid") possible += 5 * markFactor("tinker", tink);
      else if (tink === "high") possible += 9 * markFactor("tinker", tink);
      explicitPurposes.forEach(function (p) {
        possible += (PURPOSE_WEIGHTS[p] || 5) * markFactor("purpose", p);
      });
      if (hasMixed) possible += (MIXED_CORE_PURPOSES.length * 3 + 6) * markFactor("purpose", "mixed");
      if (wantsCyber) possible += 20 * markFactor("purpose", "cybersecurity");
      if (hw === "low") possible += 7 * markFactor("hardware", hw);
      else if (hw === "mid" || hw === "high") possible += 4 * markFactor("hardware", hw);
      if (DESK_MAP[desk]) possible += 8 * markFactor("desktop", desk);
      else if (wantsWM) possible += 10 * markFactor("desktop", desk);
      if (rel === "stable") possible += 5 * markFactor("release", rel);
      else if (rel === "rolling") possible += 6 * markFactor("release", rel);
      if (pkg === UNKNOWN_ANSWER) possible += UNKNOWN_EASE_BONUS * markFactor("packages", pkg);
      else if (pkg && pkg !== "none") possible += 6 * markFactor("packages", pkg);
      if (priv === "high") possible += 20 * markFactor("privacy", priv);
      else if (priv === "normal") possible += 3 * markFactor("privacy", priv);
      if (gaming === "competitive") possible += 10 * markFactor("gaming", gaming);
      else if (gaming === "casual") possible += 4 * markFactor("gaming", gaming);
      if (maintenance === "low") possible += 11 * markFactor("maintenance", maintenance);
      else if (maintenance === "medium") possible += 2 * markFactor("maintenance", maintenance);
      else if (maintenance === "high") possible += 8 * markFactor("maintenance", maintenance);
      if (support === "essential") possible += 8 * markFactor("support", support);
      else if (support === "nice") possible += 4 * markFactor("support", support);
      else if (support === "no") possible += 5 * markFactor("support", support);
      if (atomic === "yes") possible += 7 * markFactor("atomic", atomic);
      else if (atomic === "no") possible += 4 * markFactor("atomic", atomic);
      else if (atomic === "either") possible += 2 * markFactor("atomic", atomic);
      if (freedom === "strict") possible += 9 * markFactor("freedom", freedom);
      else if (freedom === "important") possible += 7 * markFactor("freedom", freedom);
      else if (freedom === "standard") possible += 2 * markFactor("freedom", freedom);
      if (modern === "yes") possible += 7 * markFactor("modernHardware", modern);
      else if (modern === "no") possible += 4 * markFactor("modernHardware", modern);
      else if (modern === "either") possible += 2 * markFactor("modernHardware", modern);
      if (accessibility === "screenreader") possible += 9 * markFactor("accessibility", accessibility);
      else if (accessibility === "lowvision") possible += 9 * markFactor("accessibility", accessibility);
      if (windowsApps === "essential") possible += 6 * markFactor("windowsApps", windowsApps);
      else if (windowsApps === "some") possible += 3 * markFactor("windowsApps", windowsApps);
      if (localSupport === "essential") possible += 9 * markFactor("localSupport", localSupport);
      else if (localSupport === "nice") possible += 4 * markFactor("localSupport", localSupport);
      if (diskSpace === "tight") possible += 7 * markFactor("diskSpace", diskSpace);
      if (touchDevice === "yes") possible += 6 * markFactor("touchDevice", touchDevice);
      else if (touchDevice === "unsure") possible += 1 * markFactor("touchDevice", touchDevice);
      if (paidSupport === "essential") possible += 10 * markFactor("paidSupport", paidSupport);
      else if (paidSupport === "nice") possible += 3 * markFactor("paidSupport", paidSupport);
      if (base === "debian" || base === "ubuntu" || base === "arch" || base === "scratch") {
        possible += 8 * markFactor("base", base);
      } else if (base === "any") {
        possible += 1 * markFactor("base", base);
      } else if (base === UNKNOWN_ANSWER) {
        possible += UNKNOWN_EASE_BONUS * markFactor("base", base);
      }
      if (init === "systemd" || init === "nonsystemd" || init === "choice") {
        possible += 8 * markFactor("init", init);
      } else if (init === "any") {
        possible += 1 * markFactor("init", init);
      } else if (init === UNKNOWN_ANSWER) {
        possible += UNKNOWN_EASE_BONUS * markFactor("init", init);
      }
      if (!possible || !isFinite(possible) || possible < 1) possible = 1;

      var rows = distros
        .filter(function (distro) {
          return (
            wantsCyber ||
            CYBER_DISTROS.indexOf(distro.id) === -1 ||
            (wantsWM && distro.id === "athena-os")
          );
        })
        .map(function (distro, order) {
          var row = { distro: distro, score: 0, reasons: [], order: order, factor: 1 };
          var isCyberDistro = CYBER_DISTROS.indexOf(distro.id) !== -1;
          var ease = Math.max(1, Math.min(5, Number(distro.ease) || 1));
          var distroDesktops = list(distro.desktops);
          var distroHardware = list(distro.hardware);
          var has = function (purpose) {
            return list(distro.purposes).indexOf(purpose) !== -1;
          };

          row.factor = markFactor("experience", exp);
          if (exp === "beginner") {
            if (ease >= 5) add(row, 8, t("chooser.reasonEaseEasy"), 8);
            else if (ease === 4) add(row, 5, t("chooser.reasonEaseEasy"), 5);
            else if (ease <= 2) add(row, -6);
          } else if (exp === "intermediate") {
            if (ease === 4) add(row, 6, t("chooser.reasonEaseMid"), 6);
            else if (ease === 3 || ease === 5) add(row, 5, t("chooser.reasonEaseMid"), 5);
            else add(row, -1);
          } else if (exp === "advanced") {
            if (ease <= 2) add(row, 7, t("chooser.reasonEaseAdvanced"), 7);
            else if (ease === 3) add(row, 3, t("chooser.reasonEaseMid"), 3);
            else add(row, 1);
          }

          row.factor = markFactor("tinker", tink);
          if (tink === "low") {
            if (ease >= 5) add(row, 7, t("chooser.reasonEaseEasy"), 7);
            else if (ease === 4) add(row, 4, t("chooser.reasonEaseEasy"), 4);
            else if (ease <= 2) add(row, -6);
            else add(row, -1);
          } else if (tink === "mid") {
            if (ease === 3 || ease === 4) add(row, 5, t("chooser.reasonEaseMid"), 5);
            else if (ease === 5) add(row, 2);
            else add(row, -1);
          } else if (tink === "high") {
            if (ease <= 2) add(row, 7, t("chooser.reasonEaseAdvanced"), 7);
            else if (ease === 3) add(row, 3);
            else add(row, -3);
            if (distro.releaseStyle === "rolling") {
              add(row, 2, t("chooser.reasonRolling"), 4);
            }
          }

          explicitPurposes.forEach(function (purpose) {
            var weight = PURPOSE_WEIGHTS[purpose] || 5;
            row.factor = markFactor("purpose", purpose);
            if (has(purpose)) {
              add(
                row,
                weight,
                t("chooser.reasonPurpose", {
                  purpose: t("distros.purposes." + purpose)
                }),
                weight
              );
            }
          });

          row.factor = markFactor("purpose", "mixed");
          if (hasMixed) {
            var mixedHits = 0;
            MIXED_CORE_PURPOSES.forEach(function (purpose) {
              if (has(purpose)) {
                mixedHits += 1;
                add(row, 3);
              }
            });
            if (mixedHits >= 4) {
              add(row, 6, t("chooser.reasonMixed"), 9);
            } else if (mixedHits === 3) {
              add(row, 3, t("chooser.reasonMixed"), 6);
            } else {
              add(row, -3);
              if (NICHE_DISTROS.indexOf(distro.id) !== -1) add(row, -3);
            }
          }

          row.factor = markFactor("purpose", "cybersecurity");
          if (wantsCyber) {
            if (isCyberDistro || has("cybersecurity")) {
              add(row, 20);
            } else {
              add(row, -12);
            }
          }

          row.factor = markFactor("gaming", gaming);
          if (gaming === "competitive") {
            if (has("gaming")) {
              add(row, 5, t("chooser.reasonGamingCompetitive"), 7);
              if (GAMING_STRONG.indexOf(distro.id) !== -1) {
                add(row, 5, t("chooser.reasonGamingCompetitive"), 9);
              }
            } else {
              add(row, -3);
            }
          } else if (gaming === "casual") {
            if (has("gaming")) {
              add(row, 3, t("chooser.reasonGamingCasual"), 4);
            } else if (has("everyday") && ease >= 4) {
              add(row, 1);
            }
          } else if (gaming === "none") {
            if (distro.id === "steamos") add(row, -2);
          }

          row.factor = markFactor("maintenance", maintenance);
          if (maintenance === "low") {
            if (ease >= 5) add(row, 6, t("chooser.reasonLowMaintenance"), 6);
            else if (ease === 4) add(row, 3, t("chooser.reasonLowMaintenance"), 3);
            else if (ease <= 2) add(row, -6);
            if (distro.atomic) add(row, 3, t("chooser.reasonAtomic"), 3);
            if (distro.lts) add(row, 2, t("chooser.reasonSupport"), 2);
          } else if (maintenance === "medium") {
            if (ease === 3 || ease === 4) add(row, 2);
            else if (ease <= 1) add(row, -2);
          } else if (maintenance === "high") {
            if (ease <= 2) add(row, 4, t("chooser.reasonMaintenanceHigh"), 4);
            else if (ease === 3) add(row, 2);
            if (distro.releaseStyle === "rolling") {
              add(row, 3, t("chooser.reasonRolling"), 3);
            }
            if (distro.atomic) add(row, 1);
          }

          row.factor = markFactor("hardware", hw);
          if (hw === "low") {
            if (distroHardware.indexOf("low") !== -1) {
              add(row, 7, t("chooser.reasonLowHardware"), 7);
            } else {
              add(row, -4);
            }
          } else if (hw === "mid") {
            if (distroHardware.indexOf("mid") !== -1) add(row, 4);
            else add(row, -1);
          } else if (hw === "high") {
            if (distroHardware.indexOf("high") !== -1) {
              add(row, 4, t("chooser.reasonHighHardware"), 3);
            } else {
              add(row, -1);
            }
          }

          row.factor = markFactor("desktop", desk);
          if (DESK_MAP[desk]) {
            var wanted = DESK_MAP[desk];
            var hit = distroDesktops.filter(function (item) {
              return wanted.indexOf(item) !== -1;
            })[0];
            if (hit) {
              add(
                row,
                8,
                t("chooser.reasonDesktop", {
                  desktop: t("distros.desktops." + hit)
                }),
                8
              );
            } else {
              add(row, -2);
            }
          } else if (wantsWM) {
            if (distroDesktops.indexOf("hyprland") !== -1) {
              add(row, 10, t("chooser.reasonWindowManagerHyprland"), 10);
            } else if (distroDesktops.indexOf("other") !== -1) {
              if (distro.releaseStyle === "rolling" || distro.base === "arch" || ease <= 2) {
                add(row, 7, t("chooser.reasonWindowManager"), 7);
              } else {
                add(row, 2, t("chooser.reasonWindowManager"), 2);
              }
            } else if (distro.base === "arch" || (distro.base === "independent" && ease <= 2)) {
              add(row, 6, t("chooser.reasonWindowManager"), 6);
            } else if (ease >= 4) {
              add(row, -2);
            }
          }

          row.factor = markFactor("release", rel);
          if (rel === "stable") {
            if (distro.releaseStyle === "stable") {
              add(row, 5, t("chooser.reasonStable"), 5);
            } else {
              add(row, -2);
            }
          } else if (rel === "rolling") {
            if (distro.releaseStyle === "rolling") {
              add(row, 6, t("chooser.reasonRolling"), 6);
            } else {
              add(row, -2);
            }
          }

          row.factor = markFactor("packages", pkg);
          if (pkg === UNKNOWN_ANSWER) {
            addUnknownEase(row, ease, t);
          } else if (pkg && pkg !== "none") {
            var bases = BASE_MAP[pkg] || [];
            var pmText = String(distro.packageManager || "");
            var pmOk =
              bases.indexOf(distro.base) !== -1 ||
              (PKG_PATTERNS[pkg] && PKG_PATTERNS[pkg].test(pmText));
            if (pmOk) {
              add(
                row,
                6,
                t("chooser.reasonPackage", { pm: optionLabel("packages", pkg) }),
                6
              );
            } else {
              add(row, -1);
            }
          }

          row.factor = markFactor("privacy", priv);
          if (priv === "high") {
            if (has("privacy")) {
              add(row, 8, t("chooser.reasonPrivacy"), 8);
              if (PRIVACY_EXTREME.indexOf(distro.id) !== -1) {
                if (explicitPurposes.indexOf("privacy") !== -1) {
                  add(row, 12, t("chooser.reasonPrivacy"), 12);
                } else if (exp === "advanced" && ease <= 3) {
                  add(row, 6, t("chooser.reasonPrivacy"), 6);
                } else {
                  add(row, -4);
                }
              }
            } else {
              add(row, -3);
            }
          } else if (priv === "normal") {
            if (has("privacy")) add(row, 3, t("chooser.reasonPrivacy"), 4);
          }

          row.factor = markFactor("support", support);
          if (support === "essential") {
            if (distro.lts) add(row, 8, t("chooser.reasonSupport"), 8);
            else add(row, -3);
          } else if (support === "nice") {
            if (distro.lts) add(row, 4, t("chooser.reasonSupport"), 4);
            else if (distro.releaseStyle === "stable") add(row, 1);
          } else if (support === "no") {
            if (distro.releaseStyle === "rolling") {
              add(row, 5, t("chooser.reasonFresh"), 5);
            } else if (distro.lts) {
              add(row, -1);
            }
          }

          row.factor = markFactor("atomic", atomic);
          if (atomic === "yes") {
            if (distro.atomic) add(row, 7, t("chooser.reasonAtomic"), 7);
            else add(row, -3);
          } else if (atomic === "no") {
            if (distro.atomic) add(row, -4);
            else add(row, 4, t("chooser.reasonClassic"), 4);
          } else if (atomic === "either") {
            add(row, 2);
          }

          row.factor = markFactor("freedom", freedom);
          if (freedom === "strict") {
            if (distro.freeSoftware === "strict") {
              add(row, 9, t("chooser.reasonFreedomStrict"), 9);
            } else if (distro.freeSoftware === "important") {
              add(row, 4, t("chooser.reasonFreedomImportant"), 4);
            } else {
              add(row, -4);
            }
          } else if (freedom === "important") {
            if (distro.freeSoftware === "strict") {
              add(row, 5, t("chooser.reasonFreedomStrict"), 5);
            } else if (distro.freeSoftware === "important") {
              add(row, 7, t("chooser.reasonFreedomImportant"), 7);
            } else {
              add(row, 1);
            }
          } else if (freedom === "standard") {
            add(row, 2);
          }

          row.factor = markFactor("modernHardware", modern);
          if (modern === "yes") {
            if (distro.newHardware) add(row, 7, t("chooser.reasonNewHardware"), 7);
            else add(row, -2);
          } else if (modern === "no") {
            if (distroHardware.indexOf("low") !== -1) {
              add(row, 4, t("chooser.reasonMatureHardware"), 4);
            } else if (distro.releaseStyle === "stable") {
              add(row, 2);
            } else {
              add(row, 1);
            }
          } else if (modern === "either") {
            add(row, 2);
          }

          row.factor = markFactor("accessibility", accessibility);
          if (accessibility === "screenreader" || accessibility === "lowvision") {
            var a11yScore = desktopBest(distroDesktops, A11Y_MAP);
            if (a11yScore > 0) {
              var a11yGain = a11yScore + (ease >= 4 ? 2 : 0);
              add(
                row,
                a11yGain,
                t(
                  accessibility === "screenreader"
                    ? "chooser.reasonA11yScreenreader"
                    : "chooser.reasonA11yLowVision"
                ),
                a11yGain
              );
            } else {
              add(row, -3);
            }
          }

          row.factor = markFactor("windowsApps", windowsApps);
          if (windowsApps === "essential") {
            if (has("gaming") || has("office") || has("design")) {
              add(row, 4, t("chooser.reasonWindows"), 4);
              if (ease >= 4) add(row, 2);
              else if (ease <= 2) add(row, -2);
            } else if (ease >= 4) {
              add(row, 3, t("chooser.reasonWindows"), 3);
            } else {
              add(row, -2);
            }
          } else if (windowsApps === "some") {
            if (has("gaming") || has("office") || has("design")) {
              add(row, 3, t("chooser.reasonWindows"), 3);
            } else if (ease >= 4) {
              add(row, 1);
            }
          } else if (windowsApps === "no") {
            if (distro.freeSoftware === "strict") {
              add(row, 2, t("chooser.reasonFreeSoftware"), 2);
            } else if (distro.freeSoftware === "important") {
              add(row, 1);
            }
          }

          row.factor = markFactor("localSupport", localSupport);
          if (localSupport === "essential") {
            if (distro.local) add(row, 9, t("chooser.reasonLocal"), 9);
            else if (ease >= 4) add(row, 2);
          } else if (localSupport === "nice") {
            if (distro.local) add(row, 4, t("chooser.reasonLocal"), 4);
            else if (ease >= 4) add(row, 1);
          }

          row.factor = markFactor("diskSpace", diskSpace);
          if (diskSpace === "tight") {
            if (has("oldPc")) add(row, 5, t("chooser.reasonLight"), 5);
            if (distroHardware.indexOf("low") !== -1) add(row, 2);
            if (ease <= 2 && !has("oldPc")) add(row, -1);
          }

          row.factor = markFactor("touchDevice", touchDevice);
          if (touchDevice === "yes") {
            var touchGain = desktopBest(distroDesktops, TOUCH_MAP);
            if (touchGain > 0) add(row, touchGain, t("chooser.reasonTouch"), touchGain);
            else add(row, -2);
          } else if (touchDevice === "unsure") {
            add(row, 1);
          }

          row.factor = markFactor("paidSupport", paidSupport);
          if (paidSupport === "essential") {
            var supportGain = 0;
            if (distro.base === "rhel") supportGain = 7;
            else if (distro.base === "suse") supportGain = 5;
            else if (distro.base === "ubuntu") supportGain = 4;
            else if (distro.base === "debian") supportGain = 2;
            if (distro.local && supportGain < 4) supportGain = 4;
            if (distro.lts) supportGain += 3;
            if (distro.releaseStyle === "rolling") supportGain -= 3;
            if (supportGain > 0) {
              add(row, supportGain, t("chooser.reasonPaidSupport"), supportGain);
            } else {
              add(row, -1);
            }
          } else if (paidSupport === "nice") {
            var niceGain = 0;
            if (
              distro.base === "rhel" ||
              distro.base === "suse" ||
              distro.base === "ubuntu" ||
              distro.local
            ) {
              niceGain = 3;
            } else if (distro.lts) {
              niceGain = 2;
            }
            if (niceGain > 0) {
              add(row, niceGain, t("chooser.reasonPaidSupport"), niceGain);
            }
          }

          row.factor = markFactor("base", base);
          if (base === "any") {
            add(row, 1);
          } else if (base === UNKNOWN_ANSWER) {
            addUnknownEase(row, ease, t);
          } else if (base) {
            if (baseMatches(distro, base)) {
              if (base === "scratch") {
                add(row, 8, t("chooser.reasonBaseScratch"), 8);
              } else {
                var baseLabel = labelOrFallback("chooser.baseNames." + base, base);
                add(row, 8, t("chooser.reasonBase", { base: baseLabel }), 8);
              }
            } else {
              add(row, -3);
            }
          }

          row.factor = markFactor("init", init);
          if (init === "any") {
            add(row, 1);
          } else if (init === UNKNOWN_ANSWER) {
            addUnknownEase(row, ease, t);
          } else if (init) {
            var systems = initSystems(distro);
            var hasSystemd = systems.indexOf("systemd") !== -1;
            var nonSystemd = systems.filter(function (system) {
              return system !== "systemd";
            });
            if (systems.length) {
              if (init === "systemd") {
                if (hasSystemd) add(row, 8, t("chooser.reasonInitSystemd"), 8);
                else add(row, -5);
              } else if (init === "nonsystemd") {
                if (nonSystemd.length) {
                  var initLabel = labelOrFallback(
                    "chooser.initLabels." + nonSystemd[0],
                    nonSystemd[0]
                  );
                  add(row, 8, t("chooser.reasonInitNoSystemd", { init: initLabel }), 8);
                } else {
                  add(row, -5);
                }
              } else if (init === "choice") {
                if (distro.initChoice === true) {
                  add(row, 8, t("chooser.reasonInitChoice"), 8);
                } else {
                  add(row, -2);
                }
              }
            }
          }

          if (preferred.indexOf(distro.id) !== -1) row.score += 3;
          if (demoted.indexOf(distro.id) !== -1) row.score -= 5;

          return row;
        });

      rows.sort(function (a, b) {
        if (b.score !== a.score) return b.score - a.score;
        return a.order - b.order;
      });

      if (!rows.length) return [];
      var topScore = Math.max(rows[0].score, 1);
      var selected = rows.slice(0, 5);

      if (wantsCyber) {
        REQUIRED_CYBER_DISTROS.forEach(function (id) {
          var already = selected.some(function (row) {
            return row.distro.id === id;
          });
          if (already) return;
          var candidate = rows.filter(function (row) {
            return row.distro.id === id;
          })[0];
          if (!candidate) return;
          for (var i = selected.length - 1; i >= 0; i--) {
            if (REQUIRED_CYBER_DISTROS.indexOf(selected[i].distro.id) === -1) {
              selected[i] = candidate;
              break;
            }
          }
        });
        selected.sort(function (a, b) {
          if (b.score !== a.score) return b.score - a.score;
          return a.order - b.order;
        });
      }

      return selected.map(function (row) {
        var raw = Math.max(0, row.score / possible);
        var relative = Math.max(0, row.score / topScore);
        var match = Math.round(100 * (0.55 * raw + 0.45 * relative));
        match = Math.max(42, Math.min(98, match));

        var collected = row.reasons.slice().sort(function (a, b) {
          return b.weight - a.weight;
        });
        var reasons = [];
        collected.forEach(function (reason) {
          if (reasons.length < 3 && reasons.indexOf(reason.text) === -1) {
            reasons.push(reason.text);
          }
        });
        if (reasons.length < 2) {
          var balanced = t("chooser.reasonBalanced");
          if (reasons.indexOf(balanced) === -1) reasons.push(balanced);
        }
        if (reasons.length < 2) {
          var fallbackPurpose = purposes[0] || "everyday";
          var purposeReason = t("chooser.reasonPurpose", {
            purpose: t("distros.purposes." + fallbackPurpose)
          });
          if (reasons.indexOf(purposeReason) === -1) reasons.push(purposeReason);
        }

        return { distro: row.distro, score: row.score, match: match, reasons: reasons };
      });
    } catch (error) {
      return [];
    }
  }

  function head() {
    var t = LP.ui.t;
    return (
      '<div class="container">' +
      LP.ui.pageHead({
        breadcrumb: LP.ui.breadcrumb([
          { label: t("common.homeLabel"), href: LP.routes.href("home", null, LP.i18n.lang) },
          { label: t("nav.chooser") }
        ]),
        icon: "sparkles",
        title: t("chooser.title"),
        lead: t("chooser.lead"),
        meta: [t("chooser.introPoint1")]
      }) +
      "</div>"
    );
  }

  function renderModeCard(mode, icon, titleKey, descKey, metaKey, buttonKey, primary) {
    var t = LP.ui.t;
    var esc = LP.ui.esc;
    return (
      '<section class="chooser-card chooser-mode-card' +
      (primary ? " is-primary" : " is-secondary") +
      '" data-mode="' +
      esc(mode) +
      '">' +
      '<div class="chooser-mode-head">' +
      '<span class="chooser-mode-icon" aria-hidden="true">' +
      LP.icon(icon) +
      "</span>" +
      '<span class="badge ' +
      (primary ? "badge-accent" : "badge-accent-2") +
      '">' +
      esc(mode === "simple" ? t("chooser.simpleLabel") : t("chooser.detailedLabel")) +
      "</span>" +
      "</div>" +
      '<h2 class="chooser-card-title chooser-mode-title">' +
      esc(t(titleKey)) +
      "</h2>" +
      '<p class="chooser-mode-desc">' +
      esc(t(descKey)) +
      "</p>" +
      '<p class="chooser-mode-meta">' +
      LP.icon("info") +
      "<span>" +
      esc(t(metaKey)) +
      "</span></p>" +
      '<div class="hero-actions">' +
      '<button type="button" class="btn ' +
      (primary ? "btn-primary" : "btn-accent-2") +
      ' chooser-start-btn" data-chooser-start="' +
      esc(mode) +
      '" id="chooser-start-' +
      esc(mode) +
      '">' +
      LP.icon(mode === "detailed" ? "list" : "sparkles") +
      esc(t(buttonKey)) +
      LP.icon("arrow-right") +
      "</button>" +
      "</div>" +
      "</section>"
    );
  }

  function renderIntro() {
    var t = LP.ui.t;
    var esc = LP.ui.esc;
    var distroCount = (LP.data.distros || []).length;

    return (
      head() +
      '<div class="container page-body">' +
      '<div class="chooser-intro">' +
      '<div class="chooser-main">' +
      '<div class="chooser-modes">' +
      renderModeCard(
        "simple",
        "zap",
        "chooser.simpleTitle",
        "chooser.simpleDesc",
        "chooser.startSimpleMeta",
        "chooser.startSimple",
        true
      ) +
      renderModeCard(
        "detailed",
        "list",
        "chooser.detailedTitle",
        "chooser.detailedDesc",
        "chooser.startDetailedMeta",
        "chooser.startDetailed",
        false
      ) +
      "</div>" +
      '<section class="chooser-card">' +
      '<h2 class="chooser-card-title">' +
      LP.icon("list") +
      esc(t("chooser.introTitle")) +
      "</h2>" +
      '<ul class="check-list">' +
      [t("chooser.introPoint1"), t("chooser.introPoint2"), t("chooser.introPoint3")]
        .map(function (line) {
          return "<li>" + LP.icon("check") + "<span>" + esc(line) + "</span></li>";
        })
        .join("") +
      "</ul>" +
      "</section>" +
      "</div>" +
      '<aside class="chooser-side">' +
      '<div class="chooser-side-card">' +
      '<span class="eyebrow">' +
      esc(t("distros.title")) +
      "</span>" +
      '<div class="chooser-side-number">' +
      esc(String(distroCount)) +
      "</div>" +
      '<p class="chooser-side-text">' +
      esc(t("distros.lead")) +
      "</p>" +
      '<a class="section-link" href="' + LP.routes.href("distros", null, LP.i18n.lang) + '">' +
      esc(t("nav.distros")) +
      LP.icon("arrow-right") +
      "</a>" +
      "</div>" +
      '<div class="chooser-side-card chooser-share-mini">' +
      '<span class="eyebrow">PickFOSS</span>' +
      '<p class="chooser-side-text">' +
      esc(t("chooser.promoText")) +
      "</p>" +
      '<a class="section-link" href="' + LP.routes.href("home", null, LP.i18n.lang) + '">' +
      esc(t("chooser.promoLink")) +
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
      "q-" +
      String(question && question.id ? question.id : "q").replace(/[^a-zA-Z0-9_-]/g, "-") +
      "-" +
      index
    );
  }

  function flagButtonHtml(option, flag, mark) {
    var t = LP.ui.t;
    var esc = LP.ui.esc;
    var active = mark === flag;
    var label = t(flag === "priority" ? "chooser.priorityLabel" : "chooser.depriorityLabel");
    var hint = t(flag === "priority" ? "chooser.priorityAria" : "chooser.depriorityAria");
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

  function optionHtml(question, option, index) {
    var t = LP.ui.t;
    var multi = question.type === "multi";
    var saved = state.answers[question.id];
    var checked = multi
      ? Array.isArray(saved) && saved.indexOf(option.value) !== -1
      : saved === option.value;
    var disabled =
      multi &&
      question.max &&
      Array.isArray(saved) &&
      saved.length >= question.max &&
      !checked;
    var mark = checked ? answerMark(question.id, option.value) : "";
    var inputId = optionInputId(question, index);

    return (
      '<div class="quiz-option' +
      (checked ? " is-checked" : "") +
      (disabled ? " is-disabled" : "") +
      (mark === "priority" ? " is-priority" : "") +
      (mark === "depriority" ? " is-depriority" : "") +
      '">' +
      '<label class="quiz-option-select" for="' +
      LP.ui.esc(inputId) +
      '">' +
      '<input type="' +
      (multi ? "checkbox" : "radio") +
      '" id="' +
      LP.ui.esc(inputId) +
      '" name="q-' +
      LP.ui.esc(question.id) +
      '" value="' +
      LP.ui.esc(option.value) +
      '"' +
      (checked ? " checked" : "") +
      (disabled ? " disabled" : "") +
      ">" +
      '<span class="quiz-option-mark" aria-hidden="true">' +
      (multi ? LP.icon("check") : '<span class="quiz-dot"></span>') +
      "</span>" +
      '<span class="quiz-option-body">' +
      '<span class="quiz-option-label">' +
      LP.ui.esc(option.label) +
      "</span>" +
      (option.desc
        ? '<span class="quiz-option-desc">' + LP.ui.esc(option.desc) + "</span>"
        : "") +
      "</span>" +
      "</label>" +
      '<div class="quiz-option-flags"' +
      (checked ? "" : " hidden") +
      ' role="group" aria-label="' +
      LP.ui.esc(t("chooser.priorityGroupLabel", { option: option.label })) +
      '">' +
      flagButtonHtml(option, "priority", mark) +
      flagButtonHtml(option, "depriority", mark) +
      "</div>" +
      "</div>"
    );
  }

  function renderQuiz() {
    var t = LP.ui.t;
    var esc = LP.ui.esc;
    var list = questions();
    if (!list.length) return renderEmpty();

    if (state.index < 0) state.index = 0;
    if (state.index >= list.length) state.index = list.length - 1;

    var question = list[state.index];
    if (!question || !Array.isArray(question.options)) return renderEmpty();
    var total = list.length;
    var multi = question.type === "multi";
    var progress = Math.round(((state.index + 1) / total) * 100);
    var last = state.index === total - 1;

    return (
      head() +
      '<div class="container page-body">' +
      '<section class="quiz-panel" id="quiz-panel" aria-labelledby="quiz-title">' +
      '<div class="quiz-progress-head">' +
      '<span class="quiz-step" id="quiz-step">' +
      '<span class="quiz-mode-badge">' +
      esc(t(state.mode === "detailed" ? "chooser.detailedLabel" : "chooser.simpleLabel")) +
      "</span>" +
      esc(t("chooser.step", { n: state.index + 1, total: total })) +
      "</span>" +
      '<button type="button" class="text-btn" id="chooser-reset">' +
      LP.icon("x") +
      esc(t("chooser.reset")) +
      "</button>" +
      "</div>" +
      '<div class="quiz-progress" role="progressbar" aria-label="' +
      esc(t("chooser.progressLabel")) +
      '" aria-valuemin="0" aria-valuemax="' +
      total +
      '" aria-valuenow="' +
      (state.index + 1) +
      '">' +
      '<span class="quiz-progress-bar" style="width:' +
      progress +
      '%"></span>' +
      "</div>" +
      '<h2 class="quiz-question" id="quiz-title" tabindex="-1">' +
      esc(question.title) +
      "</h2>" +
      (multi && question.max
        ? '<p class="quiz-hint">' +
          LP.icon("info") +
          "<span>" +
          esc(t("chooser.multiHint", { n: question.max })) +
          "</span></p>"
        : "") +
      '<p class="quiz-hint quiz-priority-note">' +
      LP.icon("info") +
      "<span>" +
      esc(t("chooser.priorityNote")) +
      "</span></p>" +
      '<div class="quiz-options' +
      (multi ? " is-multi" : "") +
      '">' +
      (question.options || [])
        .map(function (option, index) {
          return optionHtml(question, option, index);
        })
        .join("") +
      "</div>" +
      '<p class="quiz-error" id="quiz-error"' +
      (state.error ? "" : " hidden") +
      ' role="alert">' +
      LP.icon("alert-circle") +
      "<span>" +
      esc(state.errorMessage || t("chooser.selectError")) +
      "</span></p>" +
      '<div class="quiz-nav">' +
      '<button type="button" class="btn btn-secondary" id="quiz-back"' +
      (state.index === 0 ? " disabled" : "") +
      ">" +
      LP.icon("arrow-left") +
      esc(t("chooser.back")) +
      "</button>" +
      '<button type="button" class="btn btn-primary" id="quiz-next">' +
      esc(last ? t("chooser.seeResults") : t("chooser.next")) +
      LP.icon(last ? "check" : "arrow-right") +
      "</button>" +
      "</div>" +
      "</section>" +
      "</div>"
    );
  }

  function renderEmpty() {
    var t = LP.ui.t;
    return (
      head() +
      '<div class="container page-body">' +
      LP.ui.emptyState({
        icon: "alert-circle",
        title: t("chooser.emptyTitle"),
        text: t("chooser.emptyText"),
        action:
          '<button type="button" class="btn btn-primary" id="chooser-reset">' +
          LP.ui.esc(t("chooser.reset")) +
          "</button>"
      }) +
      "</div>"
    );
  }

  function renderResult(result, index) {
    var t = LP.ui.t;
    var esc = LP.ui.esc;
    var distro = result.distro;
    var desktops = LP.ui.listLabels(distro.desktops, "desktops").join(", ");
    var releaseText = t("distros.releaseStyles." + distro.releaseStyle);

    return (
      '<article class="result-card' +
      (index === 0 ? " is-top" : "") +
      '">' +
      '<div class="result-head">' +
      '<span class="result-rank">' +
      esc("0" + (index + 1)) +
      "</span>" +
      LP.ui.distroMark(distro) +
      '<div class="result-ident">' +
      '<h3 class="result-name">' +
      esc(distro.name) +
      "</h3>" +
      '<p class="result-tagline">' +
      esc(LP.ui.pick(distro.tagline)) +
      "</p>" +
      "</div>" +
      '<span class="result-match">' +
      esc(t("chooser.matchLabel", { n: result.match })) +
      "</span>" +
      "</div>" +
      '<div class="result-body">' +
      '<div class="result-reasons">' +
      '<h4 class="result-subtitle">' +
      esc(t("chooser.reasonsTitle")) +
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
      '<div><dt>' +
      esc(t("distros.basedOnLabel")) +
      "</dt><dd>" +
      esc(LP.ui.pick(distro.basedOn)) +
      "</dd></div>" +
      '<div><dt>' +
      esc(t("distros.packageLabel")) +
      "</dt><dd>" +
      esc(distro.packageManager) +
      "</dd></div>" +
      '<div><dt>' +
      esc(t("distros.desktopLabel")) +
      "</dt><dd>" +
      esc(desktops) +
      "</dd></div>" +
      '<div><dt>' +
      esc(t("distros.releaseLabel")) +
      "</dt><dd>" +
      esc(releaseText) +
      "</dd></div>" +
      "</dl>" +
      "</div>" +
      '<div class="result-first">' +
      LP.icon("terminal") +
      "<p><strong>" +
      esc(t("distro.firstStepTitle")) +
      ":</strong> " +
      esc(LP.ui.pick(distro.firstStep)) +
      "</p>" +
      "</div>" +
      '<div class="result-actions">' +
      '<a class="btn btn-sm btn-install-cta result-install-cta" href="' +
      LP.routes.href("distroinstall", distro.id, LP.i18n.lang) +
      '">' +
      LP.icon("download") +
      esc(t("distro.installCta", { name: distro.name })) +
      "</a>" +
      '<a class="btn btn-sm btn-primary" href="' +
      LP.routes.href("distro", distro.id, LP.i18n.lang) +
      '">' +
      esc(t("chooser.detailLink")) +
      LP.icon("arrow-right") +
      "</a>" +
      '<a class="btn btn-sm btn-secondary" href="' +
      esc(distro.website) +
      '" target="_blank" rel="noopener noreferrer">' +
      LP.icon("external-link") +
      esc(t("chooser.siteLink")) +
      "</a>" +
      '<button type="button" class="btn btn-sm btn-secondary result-share-btn" data-share-distro="' +
      esc(distro.id) +
      '" aria-label="' +
      esc(t("chooser.shareFor", { name: distro.name })) +
      '">' +
      LP.icon("share-2") +
      "<span>" +
      esc(t("chooser.shareButton")) +
      "</span>" +
      "</button>" +
      "</div>" +
      "</article>"
    );
  }

  function markSummary() {
    var marks = sanitizeMarks(state.mode, state.answers, state.marks);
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
    var t = LP.ui.t;
    var esc = LP.ui.esc;
    var results = Array.isArray(state.results) ? state.results : [];
    var marksSummary = markSummary();
    var unknownCount = questions().filter(function (q) {
      return state.answers && state.answers[q.id] === UNKNOWN_ANSWER;
    }).length;

    if (!results.length) {
      return (
        head() +
        '<div class="container page-body">' +
        LP.ui.emptyState({
          icon: "alert-circle",
          title: t("chooser.emptyTitle"),
          text: t("chooser.emptyText"),
          action:
            '<button type="button" class="btn btn-primary" id="chooser-reset">' +
            esc(t("chooser.reset")) +
            "</button>"
        }) +
        "</div>"
      );
    }

    var answered = Object.keys(state.answers).filter(function (key) {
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
          esc(t("chooser.sharedLoaded")) +
          "</span></div>"
        : "") +
      '<div class="results-head">' +
      "<div>" +
      '<h2 class="results-title" id="results-title" tabindex="-1">' +
      esc(t("chooser.resultsTitle")) +
      "</h2>" +
      '<p class="results-lead">' +
      esc(t("chooser.resultsLead", { n: answered })) +
      "</p>" +
      '<div class="results-badges">' +
      '<span class="badge badge-accent">' +
      LP.icon(state.mode === "detailed" ? "list" : "zap") +
      esc(t(state.mode === "detailed" ? "chooser.modeDetailedBadge" : "chooser.modeSimpleBadge")) +
      "</span>" +
      (state.sharedLoaded
        ? '<span class="badge">' +
          LP.icon("share-2") +
          esc(t("chooser.sharedBadge")) +
          "</span>"
        : "") +
      (marksSummary.priority > 0
        ? '<span class="badge badge-priority">' +
          LP.icon("star") +
          esc(t("chooser.priorityApplied", { n: marksSummary.priority })) +
          "</span>"
        : "") +
      (marksSummary.depriority > 0
        ? '<span class="badge badge-depriority">' +
          LP.icon("minus") +
          esc(t("chooser.depriorityApplied", { n: marksSummary.depriority })) +
          "</span>"
        : "") +
      (unknownCount > 0
        ? '<span class="badge">' +
          LP.icon("circle-help") +
          esc(t("chooser.unknownApplied", { n: unknownCount })) +
          "</span>"
        : "") +
      "</div>" +
      "</div>" +
      '<div class="results-actions">' +
      '<button type="button" class="btn btn-primary" id="chooser-share-all">' +
      LP.icon("share-2") +
      esc(t("chooser.shareAll")) +
      "</button>" +
      '<button type="button" class="btn btn-secondary" id="chooser-reset">' +
      LP.icon("arrow-left") +
      esc(t("chooser.reset")) +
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
      '<section class="chooser-promo">' +
      '<div>' +
      '<span class="eyebrow">PickFOSS</span>' +
      '<h3 class="chooser-promo-title">' +
      esc(t("chooser.promoTitle")) +
      "</h3>" +
      '<p class="chooser-promo-text">' +
      esc(t("chooser.promoText")) +
      "</p>" +
      "</div>" +
      '<a class="btn btn-secondary" href="' +
      LP.routes.href("home", null, LP.i18n.lang) +
      '">' +
      esc(t("chooser.promoLink")) +
      LP.icon("arrow-right") +
      "</a>" +
      "</section>" +
      '<div class="results-foot">' +
      '<p class="results-note">' +
      LP.icon("info") +
      "<span>" +
      esc(t("chooser.resultNote")) +
      "</span></p>" +
      '<p class="results-note">' +
      LP.icon("info") +
      "<span>" +
      esc(t("chooser.priorityResultNote")) +
      "</span></p>" +
      (unknownCount > 0
        ? '<p class="results-note">' +
          LP.icon("info") +
          "<span>" +
          esc(t("chooser.unknownNote")) +
          "</span></p>"
        : "") +
      '<p class="results-note">' +
      LP.icon("info") +
      "<span>" +
      esc(t("chooser.preferenceNote")) +
      "</span></p>" +
      "</div>" +
      "</div>" +
      (state.shareOpen ? renderShareModal() : "")
    );
  }

  function canNativeShare() {
    return typeof navigator !== "undefined" && typeof navigator.share === "function";
  }

  function renderShareModal() {
    var t = LP.ui.t;
    var esc = LP.ui.esc;
    var url = shareUrl();
    var preview = state.shareImage
      ? '<img class="share-preview-img" src="' +
        esc(state.shareImage) +
        '" alt="' +
        esc(t("chooser.shareCardAlt")) +
        '">'
      : '<div class="share-preview-loading">' +
        LP.icon("sparkles") +
        "<span>" +
        esc(t("chooser.sharePreparing")) +
        "</span></div>";

    return (
      '<div class="share-backdrop" data-share-backdrop="1">' +
      '<div class="share-modal" role="dialog" aria-modal="true" aria-labelledby="share-title">' +
      '<div class="share-modal-head">' +
      "<div>" +
      '<p class="share-eyebrow">PickFOSS</p>' +
      '<h2 id="share-title" class="share-title">' +
      esc(t("chooser.shareTitle")) +
      "</h2>" +
      '<p class="share-lead">' +
      esc(t("chooser.shareLead")) +
      "</p>" +
      "</div>" +
      '<button type="button" class="icon-btn share-close" data-share-close="1" aria-label="' +
      esc(t("chooser.shareClose")) +
      '" title="' +
      esc(t("chooser.shareClose")) +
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
      esc(t("chooser.shareLinkLabel")) +
      "</label>" +
      '<div class="share-link-row">' +
      '<input id="share-link-input" class="share-link-input" type="text" readonly value="' +
      esc(url) +
      '">' +
      '<button type="button" class="btn btn-sm btn-primary" id="share-copy-link">' +
      LP.icon("copy") +
      "<span>" +
      esc(t("chooser.shareCopyLink")) +
      "</span>" +
      "</button>" +
      "</div>" +
      '<div class="share-actions">' +
      (state.shareImage
        ? '<a class="btn btn-secondary" id="share-download" href="' +
          esc(state.shareImage) +
          '" download="' +
          esc(t("chooser.shareImageName")) +
          '">' +
          LP.icon("download") +
          esc(t("chooser.shareDownload")) +
          "</a>"
        : "") +
      (canNativeShare()
        ? '<button type="button" class="btn btn-secondary" id="share-native">' +
          LP.icon("share-2") +
          esc(t("chooser.shareNative")) +
          "</button>"
        : "") +
      "</div>" +
      '<p class="share-note">' +
      LP.icon("info") +
      "<span>" +
      esc(t("chooser.shareNote")) +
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
      var distro = result && result.distro;
      var id = distro && distro.id ? String(distro.id) : "";
      if (!id || seen[id]) return;
      seen[id] = true;
      var src =
        typeof LP.ui.distroLogoSrc === "function"
          ? LP.ui.distroLogoSrc(distro)
          : "/assets/img/distros/" + encodeURIComponent(id) + ".svg";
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
            finish(true);
          };
          img.onerror = function () {
            finish(false);
          };
          img.src = src;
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
    var t = LP.ui.t;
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

    var badge =
      state.mode === "simple" ? t("chooser.modeSimpleBadge") : t("chooser.modeDetailedBadge");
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
    ctx.fillText(fitText(ctx, t("chooser.shareCardHeadline"), W - 128), 64, 216);
    ctx.fillStyle = "#9fb0ab";
    ctx.font = "500 26px Inter, sans-serif";
    ctx.fillText(
      t(
        state.mode === "simple"
          ? "chooser.shareCardSubSimple"
          : "chooser.shareCardSubDetailed"
      ),
      64,
      264
    );

    var startY = 320;
    var rowH = 162;
    var gap = 16;
    results.forEach(function (result, index) {
      var y = startY + index * (rowH + gap);
      var focused = state.shareFocus === result.distro.id;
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

      var logo = shareImages ? shareImages[result.distro.id] : null;
      if (logo) {
        roundRect(ctx, 122, y + 43, 76, 76, 20);
        ctx.fillStyle = "#faf5e7";
        ctx.fill();
        ctx.lineWidth = 2;
        ctx.strokeStyle = "rgba(80,76,40,0.2)";
        ctx.stroke();
        try {
          LP.ui.drawImageContained(ctx, logo, 160, y + 81, 52, 52);
        } catch (_) {
          logo = null;
        }
      }
      if (!logo) {
        ctx.beginPath();
        ctx.arc(160, y + 81, 38, 0, Math.PI * 2);
        ctx.fillStyle = result.distro.color || "#2a5c55";
        ctx.fill();
        ctx.fillStyle = "#ffffff";
        ctx.font = "800 34px Inter, sans-serif";
        ctx.textAlign = "center";
        ctx.fillText(String(result.distro.name || "?").charAt(0).toUpperCase(), 160, y + 94);
        ctx.textAlign = "left";
      }

      ctx.fillStyle = "#f6eedc";
      ctx.font = "700 32px Inter, sans-serif";
      ctx.fillText(fitText(ctx, result.distro.name, 440), 222, y + 68);
      ctx.fillStyle = "#9fb0ab";
      ctx.font = "500 20px Inter, sans-serif";
      var tagline = result.distro.tagline ? LP.ui.pick(result.distro.tagline) : "";
      ctx.fillText(fitText(ctx, tagline, 500), 222, y + 106);

      ctx.textAlign = "right";
      ctx.fillStyle = index === 0 ? accent2 : accent;
      ctx.font = "800 44px Inter, sans-serif";
      ctx.fillText(result.match + "%", W - 84, y + 74);
      ctx.fillStyle = "#9fb0ab";
      ctx.font = "600 18px Inter, sans-serif";
      ctx.fillText(t("chooser.shareCardMatch"), W - 84, y + 104);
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
    ctx.fillText(t("chooser.shareCardFooter"), 64, 1284);
    ctx.fillStyle = "#9fb0ab";
    ctx.font = "500 20px Inter, sans-serif";
    ctx.fillText(fitText(ctx, t("chooser.shareCardBrand"), 700), 64, 1322);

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
            LP.boot.render("chooser");
            return;
          }
          canvas.toBlob(function (blob) {
            if (blob && typeof URL !== "undefined" && URL.createObjectURL) {
              releaseShareImage();
              state.shareObjectUrl = URL.createObjectURL(blob);
              state.shareImage = state.shareObjectUrl;
            }
            state.shareBusy = false;
            LP.boot.render("chooser");
          }, "image/png");
        } catch (_) {
          state.shareBusy = false;
          LP.boot.render("chooser");
        }
      });
    };
    var fonts = document.fonts && document.fonts.ready ? document.fonts.ready : null;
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
    LP.boot.render("chooser");
    prepareShare();
  }

  function closeShare() {
    state.shareOpen = false;
    state.shareFocus = null;
    state.focusPending = true;
    LP.boot.render("chooser");
  }

  function showShareFeedback(text, isError) {
    var el = document.getElementById("share-feedback");
    if (!el) return;
    el.hidden = false;
    el.textContent = text;
    el.classList.toggle("is-error", Boolean(isError));
  }

  function copyShareLink(button) {
    var t = LP.ui.t;
    var url = shareUrl();
    var input = document.getElementById("share-link-input");
    if (input) input.value = url;
    LP.ui.copyText(url, function (ok) {
      if (ok) {
        showShareFeedback(t("chooser.shareCopied"), false);
        if (button) {
          var label = button.querySelector("span");
          if (label) {
            var original = label.textContent;
            label.textContent = t("chooser.shareCopied");
            setTimeout(function () {
              if (label) label.textContent = original;
            }, 1800);
          }
        }
      } else {
        showShareFeedback(t("chooser.shareCopyError"), true);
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
    var t = LP.ui.t;
    var url = shareUrl();
    var title = t("chooser.shareCardHeadline");
    var text = t("chooser.shareCardBrand") + " — " + title;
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
          var file = new File([blob], t("chooser.shareImageName"), { type: "image/png" });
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

  function render() {
    if (!state.initialized) {
      state.initialized = true;
      if (!loadFromUrl()) restoreChooserState();
    }
    if (state.stage === "results" && state.mode) {
      var fresh = computeResults();
      if (fresh.length) state.results = fresh;
    }
    if (state.stage === "quiz") return renderQuiz();
    if (state.stage === "results") return renderResults();
    return renderIntro();
  }

  function showError() {
    var errorEl = document.getElementById("quiz-error");
    if (errorEl) {
      errorEl.hidden = false;
      var textEl = errorEl.querySelector("span");
      if (textEl) {
        textEl.textContent = state.errorMessage || LP.ui.t("chooser.selectError");
      }
    }
    var firstInput = document.querySelector("#quiz-panel input");
    if (firstInput && firstInput.focus) firstInput.focus();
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
    saveChooserState();
  }

  function syncOptions(panel, question, changedInput) {
    var inputs = Array.prototype.slice.call(
      panel.querySelectorAll('input[name="q-' + question.id + '"]')
    );
    var multi = question.type === "multi";
    var checked = inputs.filter(function (input) {
      return input.checked;
    });

    if (multi && question.max && checked.length > question.max) {
      changedInput.checked = false;
      checked = inputs.filter(function (input) {
        return input.checked;
      });
    }

    if (multi) {
      var picked = checked.map(function (input) {
        return input.value;
      });
      if (picked.length) state.answers[question.id] = picked;
      else delete state.answers[question.id];
    } else if (checked.length) {
      state.answers[question.id] = checked[0].value;
    } else {
      delete state.answers[question.id];
    }

    inputs.forEach(function (input) {
      var optionEl = input.closest(".quiz-option");
      if (!optionEl) return;
      optionEl.classList.toggle("is-checked", input.checked);
      if (!input.checked) setAnswerMark(question.id, input.value, "");
      var shouldDisable =
        multi && question.max && !input.checked && checked.length >= question.max;
      input.disabled = Boolean(shouldDisable);
      optionEl.classList.toggle("is-disabled", Boolean(shouldDisable));
      syncOptionFlags(optionEl, question.id, input.value);
    });

    state.error = false;
    state.errorMessage = "";
    saveChooserState();
    var errorEl = document.getElementById("quiz-error");
    if (errorEl) errorEl.hidden = true;
  }

  function consumeFocus() {
    if (state.shareOpen) {
      var closeBtn = document.querySelector(".share-close");
      if (closeBtn && closeBtn.focus) {
        try {
          closeBtn.focus({ preventScroll: true });
        } catch (_) {
          closeBtn.focus();
        }
      }
      return;
    }
    if (!state.focusPending) return;
    state.focusPending = false;
    var target =
      (state.stage === "results"
        ? document.getElementById("results-title")
        : document.getElementById("quiz-title")) || null;
    if (target && target.focus) {
      try {
        target.focus({ preventScroll: true });
      } catch (_) {
        target.focus();
      }
    }
    var panel =
      document.getElementById("quiz-panel") ||
      document.querySelector(".results-head") ||
      document.querySelector(".chooser-intro");
    if (panel && panel.scrollIntoView) {
      panel.scrollIntoView({ block: "start" });
    }
  }

  function startMode(mode) {
    state.stage = "quiz";
    state.mode = mode === "detailed" ? "detailed" : "simple";
    state.index = 0;
    state.answers = {};
    state.marks = {};
    state.error = false;
    state.errorMessage = "";
    state.results = null;
    state.sharedLoaded = false;
    state.shareOpen = false;
    state.shareFocus = null;
    state.focusPending = true;
    clearUrl();
    saveChooserState();
    LP.boot.render("chooser");
  }

  function resetAll() {
    releaseShareImage();
    state.stage = "intro";
    state.mode = "simple";
    state.index = 0;
    state.answers = {};
    state.marks = {};
    state.error = false;
    state.errorMessage = "";
    state.results = null;
    state.focusPending = true;
    state.shareOpen = false;
    state.shareFocus = null;
    state.shareBusy = false;
    state.sharedLoaded = false;
    clearUrl();
    clearChooserState();
    LP.boot.render("chooser");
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

  document.addEventListener("keydown", function (event) {
    if (!state.shareOpen) return;
    if (event.key === "Escape") {
      event.preventDefault();
      closeShare();
      return;
    }
    trapFocus(event);
  });

  function wire() {
    var t = LP.ui.t;

    Array.prototype.slice
      .call(document.querySelectorAll("[data-chooser-start]"))
      .forEach(function (button) {
        button.addEventListener("click", function () {
          startMode(button.getAttribute("data-chooser-start"));
        });
      });

    Array.prototype.slice
      .call(document.querySelectorAll("#chooser-reset"))
      .forEach(function (button) {
        button.addEventListener("click", resetAll);
      });

    var panel = document.getElementById("quiz-panel");
    if (panel) {
      var list = questions();
      var question = list[state.index];
      var nextBtn = document.getElementById("quiz-next");
      var backBtn = document.getElementById("quiz-back");

      if (question) {
        panel.addEventListener("change", function (event) {
          var input = event.target;
          if (!input || input.type === "hidden") return;
          if (input.name !== "q-" + question.id) return;
          syncOptions(panel, question, input);
        });
        panel.addEventListener("click", function (event) {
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

      if (nextBtn) {
        nextBtn.addEventListener("click", function () {
          if (!question) {
            resetAll();
            return;
          }
          var value = state.answers[question.id];
          var valid = Array.isArray(value) ? value.length > 0 : Boolean(value);
          if (!valid) {
            state.error = true;
            state.errorMessage = t("chooser.selectError");
            showError();
            return;
          }
          state.error = false;
          state.errorMessage = "";
          if (state.index >= list.length - 1) {
            var results = computeResults();
            if (!Array.isArray(results) || !results.length) {
              state.error = true;
              state.errorMessage = t("chooser.computeError");
              showError();
              return;
            }
            state.results = results;
            state.stage = "results";
            state.focusPending = true;
            syncUrl();
          } else {
            state.index += 1;
            state.focusPending = true;
          }
          saveChooserState();
          LP.boot.render("chooser");
        });
      }

      if (backBtn) {
        backBtn.addEventListener("click", function () {
          if (state.index > 0) state.index -= 1;
          state.error = false;
          state.errorMessage = "";
          state.focusPending = true;
          saveChooserState();
          LP.boot.render("chooser");
        });
      }
    }

    var shareAll = document.getElementById("chooser-share-all");
    if (shareAll) {
      shareAll.addEventListener("click", function () {
        openShare(null);
      });
    }

    Array.prototype.slice
      .call(document.querySelectorAll("[data-share-distro]"))
      .forEach(function (button) {
        button.addEventListener("click", function () {
          openShare(button.getAttribute("data-share-distro"));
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

    consumeFocus();
  }

  return {
    render: render,
    wire: wire,
    computeResults: computeResults
  };
})();
