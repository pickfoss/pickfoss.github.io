window.LP = window.LP || {};
LP.pages = LP.pages || {};

LP.pages.mobilechooser = (function () {
  "use strict";

  var STORAGE_KEY = "lp-mobile-chooser-state";

  var state = {
    stage: "intro",
    index: 0,
    answers: {},
    error: false,
    results: null,
    sharedLoaded: false,
    initialized: false,
    copied: false,
    copyError: false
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
    questionList().forEach(function (q) {
      var value = raw && raw[q.id];
      var allowed = (q.options || []).map(function (option) {
        return option.value;
      });
      if (q.type === "multi") {
        if (!Array.isArray(value)) return;
        var picked = value.filter(function (item, index) {
          return allowed.indexOf(item) !== -1 && value.indexOf(item) === index;
        });
        if (q.max) picked = picked.slice(0, q.max);
        if (picked.length) out[q.id] = picked;
      } else if (allowed.indexOf(value) !== -1) {
        out[q.id] = value;
      }
    });
    return out;
  }

  function encodeAnswers(answers) {
    try {
      var payload = JSON.stringify({ a: sanitizeAnswers(answers) });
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
      return data && typeof data === "object" ? data.a : null;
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
          answers: state.answers || {}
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

  function writeUrl(answers) {
    try {
      if (!window.history || typeof window.history.replaceState !== "function") return;
      var code = encodeAnswers(answers);
      if (!code) return;
      var next = window.location.pathname + "?a=" + encodeURIComponent(code);
      window.history.replaceState(window.history.state, "", next);
    } catch (_) {}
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
      var answers = sanitizeAnswers(decodeAnswers(code));
      if (Object.keys(answers).length) {
        state.answers = answers;
        state.results = computeResults(answers);
        if (state.results.length) {
          state.stage = "results";
          state.sharedLoaded = true;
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
      if (data.stage === "results") {
        var results = computeResults(restored);
        if (results.length) {
          state.answers = restored;
          state.results = results;
          state.stage = "results";
          return;
        }
      }
      var index = parseInt(data.index, 10);
      if (!(index >= 0)) index = 0;
      if (index >= list.length) index = list.length - 1;
      state.answers = restored;
      state.index = index;
      state.stage = "quiz";
    } catch (_) {}
  }

  function brandCountsFor(rom) {
    var counts = {};
    (rom.supportedDevices || []).forEach(function (entry) {
      if (entry.status !== "official") return;
      var device = LP.data.mobileDevice(entry.deviceId);
      if (!device) return;
      counts[device.brandId] = (counts[device.brandId] || 0) + 1;
    });
    return counts;
  }

  function answerMulti(answers, key) {
    return Array.isArray(answers[key]) ? answers[key] : [];
  }

  function scoreRom(rom, answers, brandCounts) {
    var r = rom.ratings || {};
    var features = rom.features || [];
    var score = 0;
    if (rom.status === "discontinued") score -= 5;
    else score += 0.6;
    if (rom.featured) score += 0.15;

    var priority = answers.priority;
    if (priority === "privacy") {
      score += (r.privacy || 0) * 2.2 + (r.security || 0) * 1.2;
      if (features.indexOf("blocker") !== -1) score += 1.2;
      if (rom.gms === "none") score += 1.5;
      else if (rom.gms === "sandboxed") score += 1.4;
      else if (rom.gms === "microg") score += 0.8;
      else if (rom.gms === "gapps") score -= 2;
    } else if (priority === "freedom") {
      if (rom.gms === "none") score += 5;
      else if (rom.gms === "microg") score += 3.6;
      else if (rom.gms === "sandboxed") score += 3;
      else if (rom.gms === "optional") score += 2;
      else score += 0;
      score += (r.privacy || 0) * 0.8;
      if (features.indexOf("degoogled") !== -1) score += 1;
    } else if (priority === "custom") {
      score += (r.customization || 0) * 2 + (r.performance || 0) * 0.5;
      if (features.indexOf("theming") !== -1) score += 1;
    } else if (priority === "pixel") {
      if (rom.pixelLike) score += 4;
      if (rom.materialYou) score += 1;
      score += (r.stability || 0) * 0.7;
      if (rom.gms === "gapps") score += 1;
    } else if (priority === "performance") {
      score += (r.performance || 0) * 2.4 + (r.battery || 0) * 0.3;
      if (features.indexOf("gaming") !== -1) score += 1.5;
    } else if (priority === "stability") {
      score += (r.stability || 0) * 2.2 + (r.battery || 0) * 0.5;
      if (features.indexOf("long-support") !== -1 || features.indexOf("ota") !== -1) score += 0.8;
    }

    if (answers.gms === "none") {
      if (rom.gms === "none") score += 4;
      else if (rom.gms === "sandboxed") score += 2.8;
      else if (rom.gms === "microg") score += 1.2;
      else if (rom.gms === "optional") score += 1;
      else score -= 2.2;
    } else if (answers.gms === "sandboxed") {
      if (rom.gms === "sandboxed") score += 4.5;
      else if (rom.gms === "none") score += 2;
      else if (rom.gms === "microg") score += 1.8;
      else if (rom.gms === "optional") score += 2;
      else score += 0.5;
    } else if (answers.gms === "microg") {
      if (rom.gms === "microg") score += 4.5;
      else if (rom.gms === "sandboxed" || rom.gms === "none") score += 1.8;
      else if (rom.gms === "optional") score += 1.5;
      else score += 0;
    } else if (answers.gms === "gapps") {
      if (rom.gms === "gapps") score += 4.5;
      else if (rom.gms === "optional") score += 3;
      else if (rom.gms === "microg") score += 0.5;
      else if (rom.gms === "none") score -= 2.5;
    }

    if (answers.experience === "beginner") {
      score += (r.ease || 0) * 1.2;
      if ((r.ease || 0) <= 2) score -= 2;
    } else if (answers.experience === "intermediate") {
      score += (r.ease || 0) * 0.5;
    } else if (answers.experience === "advanced") {
      score += (r.ease || 0) * 0.2 + (r.customization || 0) * 0.3;
    }

    if (answers.bootloader === "no") score -= 6;
    else if (answers.bootloader === "unknown") score -= 1;

    var brand = answers.brand;
    if (brand && brand !== "other" && brand !== "unknown") {
      if ((brandCounts[rom.id] || {})[brand] > 0) score += 3;
    }

    if (answers.deviceAge === "newPixel") {
      if (rom.pixelLike) score += 1.2;
      if (rom.relock) score += 1;
      if (rom.id === "grapheneos" || rom.id === "calyxos") score += 1;
    } else if (answers.deviceAge === "old") {
      if (features.indexOf("long-support") !== -1) score += 1.5;
      if ((rom.officialCount || 0) >= 100) score += 1.2;
      if (rom.id === "lineageos") score += 0.8;
    }

    if (answers.ui === "pixel" && rom.pixelLike) score += 2.5;
    else if (answers.ui === "material" && rom.materialYou) score += 2;
    else if (answers.ui === "custom" && (r.customization || 0) >= 4) score += 2.5;
    else if (answers.ui === "aosp" && !rom.pixelLike) score += 1.6;

    if (answers.updates === "fast") {
      if (rom.updateCadence === "fast") score += 2.4;
      else if (rom.updateCadence === "regular") score += 1;
      else score -= 0.8;
    } else if (answers.updates === "regular") {
      if (rom.updateCadence === "regular") score += 2;
      else if (rom.updateCadence === "fast") score += 1.2;
      else score += 0.5;
    } else if (answers.updates === "slow") {
      if (rom.updateCadence === "slow") score += 1;
      else if (rom.updateCadence === "regular") score += 0.6;
      else score += 0.3;
    }

    var extras = answerMulti(answers, "extras");
    var extraWeights = {
      ota: 0.8,
      root: 0.8,
      theming: 1,
      gaming: 1.2,
      blocker: 2,
      "long-support": 1.2
    };
    extras.forEach(function (extra) {
      if (features.indexOf(extra) !== -1) score += extraWeights[extra] || 0.6;
    });

    if (answers.gaming === "high") {
      score += (r.performance || 0) * 1.8;
      if (features.indexOf("gaming") !== -1) score += 1.5;
    } else if (answers.gaming === "medium") {
      score += (r.performance || 0) * 0.7;
      if (features.indexOf("gaming") !== -1) score += 0.5;
    }

    if (answers.balance === "battery") {
      score += (r.battery || 0) * 1.8 + (r.stability || 0) * 0.4;
    } else if (answers.balance === "performance") {
      score += (r.performance || 0) * 1.6;
    } else {
      score += (r.battery || 0) * 0.6 + (r.performance || 0) * 0.8;
    }

    if (answers.risk === "officialOnly") {
      score += (r.ease || 0) * 0.4 + (r.stability || 0) * 0.8;
      if (rom.status !== "active") score -= 3;
      if (rom.relock) score += 0.4;
    } else if (answers.risk === "officialOk") {
      score += (r.stability || 0) * 0.4;
      if (rom.status === "active") score += 0.8;
    }

    return score;
  }

  function reasonsFor(rom, answers, brandCounts) {
    var r = rom.ratings || {};
    var features = rom.features || [];
    var list = [];
    var extras = answerMulti(answers, "extras");
    function add(key) {
      if (list.indexOf(key) === -1) list.push(key);
    }
    if ((answers.priority === "privacy" && (r.privacy || 0) >= 4) || (r.privacy || 0) >= 5) add("privacy");
    if ((r.security || 0) >= 4 && (answers.priority === "privacy" || answers.priority === "freedom" || answers.priority === "stability")) add("security");
    if (answers.priority === "freedom" && (rom.gms === "none" || rom.gms === "microg" || rom.gms === "sandboxed")) add("nogoogle");
    if (answers.gms === "gapps" && (rom.gms === "gapps" || rom.gms === "optional")) add("gapps");
    if (answers.gms === "microg" && rom.gms === "microg") add("microg");
    if (answers.gms === "sandboxed" && rom.gms === "sandboxed") add("sandboxed");
    if (answers.gms === "none" && rom.gms === "none") add("vanilla");
    if ((answers.priority === "custom" || answers.ui === "custom") && (r.customization || 0) >= 4) add("custom");
    if ((answers.priority === "pixel" || answers.ui === "pixel") && rom.pixelLike) add("pixel");
    if ((r.performance || 0) >= 4 && (answers.priority === "performance" || answers.gaming === "high")) add("performance");
    if (features.indexOf("gaming") !== -1 && answers.gaming !== "low") add("gaming");
    if ((r.stability || 0) >= 4 && (answers.priority === "stability" || answers.risk === "officialOnly")) add("stability");
    if ((r.ease || 0) >= 4 && answers.experience === "beginner") add("easy");
    if ((rom.officialCount || 0) >= 100 && (answers.deviceAge === "old" || answers.priority === "stability")) add("wideSupport");
    if (features.indexOf("long-support") !== -1 && answers.deviceAge === "old") add("longSupport");
    if (features.indexOf("blocker") !== -1 && extras.indexOf("blocker") !== -1) add("blocker");
    if (answers.updates === "fast" && rom.updateCadence === "fast") add("fastUpdates");
    if (answers.updates === "regular" && rom.updateCadence !== "slow") add("regularUpdates");
    if (rom.relock && answers.bootloader === "yes" && rom.pixelLike) add("relock");
    if (answers.ui === "material" && rom.materialYou) add("material");
    if (answers.ui === "aosp" && !rom.pixelLike) add("aosp");
    if (rom.status === "discontinued") add("archived");
    var brand = answers.brand;
    if (brand && brand !== "other" && brand !== "unknown" && (brandCounts[rom.id] || {})[brand] > 0) add("brandSupport");
    if (!list.length) add("balanced");
    return list.slice(0, 4).map(function (key) {
      return pick(REASONS[key] || REASONS.balanced);
    });
  }

  function computeResults(answers) {
    answers = sanitizeAnswers(answers || state.answers);
    var roms = LP.data.mobileRoms || [];
    var brandCounts = {};
    roms.forEach(function (rom) {
      brandCounts[rom.id] = brandCountsFor(rom);
    });
    var scored = roms
      .map(function (rom, index) {
        return {
          rom: rom,
          score: scoreRom(rom, answers, brandCounts),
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
      var match = Math.round((entry.score / top) * 96);
      if (match > 98) match = 98;
      if (match < 40) match = 40;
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

  function optionHtml(question, option, selected) {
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
    return (
      '<label class="quiz-option' +
      (picked ? " is-checked" : "") +
      (disabled ? " is-disabled" : "") +
      '">' +
      '<input type="' +
      (multi ? "checkbox" : "radio") +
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
      "</label>"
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
      '<div class="quiz-options' +
      (multi ? " is-multi" : "") +
      '" id="m-quiz-options">' +
      question.options
        .map(function (option) {
          return optionHtml(question, option, selected);
        })
        .join("") +
      "</div>" +
      '<p class="quiz-error" id="quiz-error"' +
      (state.error ? "" : " hidden") +
      ' role="alert">' +
      LP.icon("alert-circle") +
      "<span>" +
      esc(t("mobile.chooser.selectError")) +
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
      '<button type="button" class="btn btn-sm btn-secondary" id="m-chooser-share">' +
      LP.icon("share-2") +
      "<span>" +
      esc(t("mobile.chooser.shareButton")) +
      "</span>" +
      "</button>" +
      "</div>" +
      "</article>"
    );
  }

  function renderResults() {
    var results = Array.isArray(state.results) ? state.results : [];
    if (!results.length) return renderError();
    var answered = Object.keys(state.answers || {}).filter(function (key) {
      var value = state.answers[key];
      return Array.isArray(value) ? value.length > 0 : Boolean(value);
    }).length;
    var feedback = "";
    if (state.copied) {
      feedback = '<p class="m-copy-feedback" role="status">' + esc(t("mobile.chooser.shareCopied")) + "</p>";
    } else if (state.copyError) {
      feedback = '<p class="m-copy-feedback is-error" role="alert">' + esc(t("mobile.chooser.shareError")) + "</p>";
    }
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
      "</div>" +
      "</div>" +
      '<div class="results-actions">' +
      '<button type="button" class="btn btn-primary" id="m-chooser-share">' +
      LP.icon("share-2") +
      esc(t("mobile.chooser.shareButton")) +
      "</button>" +
      '<button type="button" class="btn btn-secondary" id="m-chooser-reset">' +
      LP.icon("arrow-left") +
      esc(t("mobile.chooser.reset")) +
      "</button>" +
      "</div>" +
      "</div>" +
      feedback +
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
      esc(t("mobile.chooser.preferenceNote")) +
      "</span></p>" +
      "</div>" +
      "</div>"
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

  function copyShare() {
    var text = "";
    try {
      text = window.location.href;
    } catch (_) {}
    state.copied = false;
    state.copyError = false;
    function done(ok) {
      state.copied = ok;
      state.copyError = !ok;
      rerender();
    }
    if (typeof navigator !== "undefined" && navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(
        function () {
          done(true);
        },
        function () {
          fallbackCopy(text, done);
        }
      );
    } else {
      fallbackCopy(text, done);
    }
  }

  function fallbackCopy(text, done) {
    try {
      var area = document.createElement("textarea");
      area.value = text;
      area.setAttribute("readonly", "readonly");
      area.style.position = "absolute";
      area.style.left = "-9999px";
      document.body.appendChild(area);
      area.select();
      var ok = document.execCommand && document.execCommand("copy");
      document.body.removeChild(area);
      done(Boolean(ok));
    } catch (_) {
      done(false);
    }
  }

  function reset() {
    state.stage = "intro";
    state.index = 0;
    state.answers = {};
    state.error = false;
    state.results = null;
    state.sharedLoaded = false;
    state.copied = false;
    state.copyError = false;
    clearPersisted();
    clearUrl();
    rerender();
  }

  function showError() {
    state.error = true;
    var el = document.getElementById("quiz-error");
    if (el) el.hidden = false;
  }

  function updateOptionsUi(question) {
    var selected = state.answers[question.id];
    var wrap = document.getElementById("m-quiz-options");
    if (!wrap) return;
    Array.prototype.slice.call(wrap.querySelectorAll(".quiz-option")).forEach(function (label) {
      var input = label.querySelector("input");
      if (!input) return;
      var value = input.value;
      var checked =
        question.type === "multi"
          ? Array.isArray(selected) && selected.indexOf(value) !== -1
          : selected === value;
      input.checked = checked;
      label.classList.toggle("is-checked", checked);
      var disabled =
        question.type === "multi" &&
        question.max &&
        Array.isArray(selected) &&
        selected.length >= question.max &&
        !checked;
      input.disabled = Boolean(disabled);
      label.classList.toggle("is-disabled", Boolean(disabled));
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
        state.error = false;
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
        state.error = false;
        var err = document.getElementById("quiz-error");
        if (err) err.hidden = true;
        updateOptionsUi(question);
        persist();
      });
    }

    var back = document.getElementById("m-quiz-back");
    if (back) {
      back.addEventListener("click", function () {
        if (state.index <= 0) return;
        state.index--;
        state.error = false;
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
          var results = computeResults(state.answers);
          if (!results.length) {
            state.stage = "intro";
            rerender();
            return;
          }
          state.results = results;
          state.stage = "results";
          state.error = false;
          state.copied = false;
          state.copyError = false;
          writeUrl(state.answers);
          persist();
          rerender();
        } else {
          state.index++;
          state.error = false;
          persist();
          rerender();
        }
      });
    }

    var share = document.getElementById("m-chooser-share");
    if (share) {
      share.addEventListener("click", copyShare);
    }
  }

  return { render: render, wire: wire };
})();
