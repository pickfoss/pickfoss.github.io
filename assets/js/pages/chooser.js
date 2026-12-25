window.LP = window.LP || {};
LP.pages = LP.pages || {};

LP.pages.chooser = (function () {
  "use strict";

  var state = {
    stage: "intro",
    index: 0,
    answers: {},
    error: false,
    errorMessage: "",
    results: null,
    focusPending: false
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
    apk: /\bapk\b/i
  };

  var DESK_MAP = {
    gnome: ["gnome"],
    kde: ["kde"],
    xfce: ["xfce"],
    cinnamon: ["cinnamon", "mate"]
  };

  function questions() {
    var list = LP.i18n.t("chooser.questions");
    return Array.isArray(list) ? list : [];
  }

  function optionLabel(qid, value) {
    var list = questions();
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

  function add(row, points, reason, weight) {
    row.score += points;
    if (reason) {
      row.reasons.push({
        text: reason,
        weight: weight == null ? points : weight
      });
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
    var wantsCyber = purposes.indexOf("cybersecurity") !== -1;

    var possible = 15;
    purposes.forEach(function (p) {
      possible += PURPOSE_WEIGHTS[p] || 5;
    });
    if (hw === "low") possible += 7;
    else if (hw === "mid" || hw === "high") possible += 4;
    if (DESK_MAP[desk]) possible += 8;
    if (rel === "stable") possible += 5;
    else if (rel === "rolling") possible += 6;
    if (pkg && pkg !== "none") possible += 6;
    if (priv === "high") possible += 9;
    else if (priv === "normal") possible += 3;
    if (tink === "high") possible += 2;
    if (support === "essential") possible += 8;
    else if (support === "nice") possible += 4;
    else if (support === "no") possible += 5;
    if (atomic === "yes") possible += 7;
    else if (atomic === "no") possible += 4;
    else if (atomic === "either") possible += 2;
    if (freedom === "strict") possible += 9;
    else if (freedom === "important") possible += 7;
    else if (freedom === "standard") possible += 2;
    if (modern === "yes") possible += 7;
    else if (modern === "no") possible += 4;
    else if (modern === "either") possible += 2;
    if (!possible || !isFinite(possible)) possible = 1;

    var rows = distros
      .filter(function (distro) {
        return wantsCyber || CYBER_DISTROS.indexOf(distro.id) === -1;
      })
      .map(function (distro, order) {
      var row = { distro: distro, score: 0, reasons: [], order: order };
      var isCyberDistro = CYBER_DISTROS.indexOf(distro.id) !== -1;
      var ease = Math.max(1, Math.min(5, Number(distro.ease) || 1));
      var distroDesktops = list(distro.desktops);
      var distroHardware = list(distro.hardware);
      var has = function (purpose) {
        return list(distro.purposes).indexOf(purpose) !== -1;
      };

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

      purposes.forEach(function (purpose) {
        var weight = PURPOSE_WEIGHTS[purpose] || 5;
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

      if (wantsCyber && isCyberDistro) {
        add(row, 12);
      }

      if (hw === "low") {
        if (distroHardware.indexOf("low") !== -1) {
          add(row, 7, t("chooser.reasonLowHardware"), 7);
        } else if (distroHardware.indexOf("mid") === -1) {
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
      }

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

      if (pkg && pkg !== "none") {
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

      if (priv === "high") {
        if (has("privacy")) add(row, 9, t("chooser.reasonPrivacy"), 9);
        else add(row, -3);
      } else if (priv === "normal") {
        if (has("privacy")) add(row, 3, t("chooser.reasonPrivacy"), 4);
      }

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

      if (atomic === "yes") {
        if (distro.atomic) add(row, 7, t("chooser.reasonAtomic"), 7);
        else add(row, -3);
      } else if (atomic === "no") {
        if (distro.atomic) add(row, -4);
        else add(row, 4, t("chooser.reasonClassic"), 4);
      } else if (atomic === "either") {
        add(row, 2);
      }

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

  function renderIntro() {
    var t = LP.ui.t;
    var esc = LP.ui.esc;
    var distroCount = (LP.data.distros || []).length;

    return (
      head() +
      '<div class="container page-body">' +
      '<div class="chooser-intro">' +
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
      '<div class="hero-actions">' +
      '<button type="button" class="btn btn-primary" id="chooser-start">' +
      LP.icon("sparkles") +
      esc(t("chooser.start")) +
      LP.icon("arrow-right") +
      "</button>" +
      "</div>" +
      "</section>" +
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
      "</aside>" +
      "</div>" +
      "</div>"
    );
  }

  function optionHtml(question, option) {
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

    return (
      '<label class="quiz-option' +
      (checked ? " is-checked" : "") +
      (disabled ? " is-disabled" : "") +
      '">' +
      '<input type="' +
      (multi ? "checkbox" : "radio") +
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
      "</label>"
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
      '<div class="quiz-options' +
      (multi ? " is-multi" : "") +
      '">' +
      (question.options || [])
        .map(function (option) {
          return optionHtml(question, option);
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
          '<button type="button" class="btn btn-primary" id="chooser-start">' +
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
      "</div>" +
      "</article>"
    );
  }

  function renderResults() {
    var t = LP.ui.t;
    var esc = LP.ui.esc;
    var results = Array.isArray(state.results) ? state.results : [];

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
      '<div class="results-head">' +
      "<div>" +
      '<h2 class="results-title" id="results-title" tabindex="-1">' +
      esc(t("chooser.resultsTitle")) +
      "</h2>" +
      '<p class="results-lead">' +
      esc(t("chooser.resultsLead", { n: answered })) +
      "</p>" +
      "</div>" +
      '<button type="button" class="btn btn-secondary" id="chooser-reset">' +
      LP.icon("arrow-left") +
      esc(t("chooser.reset")) +
      "</button>" +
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
      esc(t("chooser.resultNote")) +
      "</span></p>" +
      '<p class="results-note">' +
      LP.icon("info") +
      "<span>" +
      esc(t("chooser.preferenceNote")) +
      "</span></p>" +
      "</div>" +
      "</div>"
    );
  }

  function render() {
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
      state.answers[question.id] = checked.map(function (input) {
        return input.value;
      });
    } else {
      state.answers[question.id] = checked.length ? checked[0].value : "";
    }

    inputs.forEach(function (input) {
      var label = input.closest(".quiz-option");
      if (label) label.classList.toggle("is-checked", input.checked);
    });

    if (multi && question.max) {
      inputs.forEach(function (input) {
        var shouldDisable = !input.checked && checked.length >= question.max;
        input.disabled = shouldDisable;
        var label = input.closest(".quiz-option");
        if (label) label.classList.toggle("is-disabled", shouldDisable);
      });
    }

    state.error = false;
    state.errorMessage = "";
    var errorEl = document.getElementById("quiz-error");
    if (errorEl) errorEl.hidden = true;
  }

  function consumeFocus() {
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

  function resetAll() {
    state.stage = "intro";
    state.index = 0;
    state.answers = {};
    state.error = false;
    state.errorMessage = "";
    state.results = null;
    state.focusPending = true;
    LP.boot.render("chooser");
  }

  function wire() {
    var t = LP.ui.t;
    var startBtn = document.getElementById("chooser-start");
    if (startBtn) {
      startBtn.addEventListener("click", function () {
        state.stage = "quiz";
        state.index = 0;
        state.answers = {};
        state.error = false;
        state.errorMessage = "";
        state.results = null;
        state.focusPending = true;
        LP.boot.render("chooser");
      });
    }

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
          } else {
            state.index += 1;
          }
          state.focusPending = true;
          LP.boot.render("chooser");
        });
      }

      if (backBtn) {
        backBtn.addEventListener("click", function () {
          if (state.index > 0) state.index -= 1;
          state.error = false;
          state.errorMessage = "";
          state.focusPending = true;
          LP.boot.render("chooser");
        });
      }
    }

    consumeFocus();
  }

  return {
    render: render,
    wire: wire,
    computeResults: computeResults
  };
})();
