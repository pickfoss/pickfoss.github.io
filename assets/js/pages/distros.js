window.LP = window.LP || {};
LP.pages = LP.pages || {};

LP.pages.distros = (function () {
  "use strict";

  var FILTERS = [
    { id: "all", key: "distros.filterAll" },
    { id: "beginner", key: "distros.filterBeginner" },
    { id: "rolling", key: "distros.filterRolling" },
    { id: "enterprise", key: "distros.filterEnterprise" },
    { id: "privacy", key: "distros.filterPrivacy" },
    { id: "gaming", key: "distros.filterGaming" }
  ];

  var RECOMMENDED = [
    {
      id: "cachyos",
      label: {
        tr: "Oyunlar ve günlük kullanım için; performans odaklı",
        en: "For gaming and daily use; performance-focused"
      }
    },
    {
      id: "linux-mint",
      label: {
        tr: "Günlük kullanım ve ofis işleri için; kutudan hazır",
        en: "For daily use and office work; ready out of the box"
      }
    },
    {
      id: "fedora",
      label: {
        tr: "Oyun, günlük kullanım ve şirket kullanımı için",
        en: "For gaming, daily use, and business use"
      }
    },
    {
      id: "arch",
      label: {
        tr: "Özelleştirilebilir; tam kontrol isteyenler için",
        en: "Customisable; for those who want full control"
      }
    },
    {
      id: "void",
      label: {
        tr: "Tamamen özgür; sıfırdan kurulum, deneyimli kullanıcılar için",
        en: "Completely free; from-scratch install, for experienced users"
      }
    },
    {
      id: "bazzite",
      label: {
        tr: "Oyun odaklı; konsol gibi kutudan hazır",
        en: "Gaming-focused; console-like out of the box"
      }
    },
    {
      id: "debian",
      label: {
        tr: "Kararlılık ve sunucu için; sağlam taban",
        en: "For stability and servers; a solid base"
      }
    },
    {
      id: "pardus",
      label: {
        tr: "Ofis ve kamu için; yönetimi kolay",
        en: "For office and public sector; easy to manage"
      }
    }
  ];

  var state = { query: "", filter: "all", recIndex: 0 };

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

  function haystack(distro) {
    var parts = [
      distro.id,
      distro.name,
      distro.packageManager,
      LP.ui.pick(distro.basedOn),
      LP.ui.pick(distro.tagline),
      LP.ui.pick(distro.description),
      LP.ui.pick(distro.forWho),
      LP.ui.pick(distro.releaseModel)
    ];
    parts = parts.concat(LP.ui.listLabels(distro.desktops, "desktops"));
    parts = parts.concat(LP.ui.listLabels(distro.purposes, "purposes"));
    parts = parts.concat(LP.ui.listLabels(distro.hardware, "hardware"));
    parts.push(LP.i18n.t("distros.bases." + distro.base));
    return normalize(parts.join(" "));
  }

  function matchesFilter(distro, filter) {
    if (filter === "beginner") return distro.ease >= 4;
    if (filter === "rolling") return distro.releaseStyle === "rolling";
    if (filter === "enterprise") {
      return (
        distro.purposes.indexOf("server") !== -1 ||
        distro.purposes.indexOf("public") !== -1
      );
    }
    if (filter === "privacy") return distro.purposes.indexOf("privacy") !== -1;
    if (filter === "gaming") return distro.purposes.indexOf("gaming") !== -1;
    return true;
  }

  function preferredIds() {
    return (LP.config && LP.config.preferredDistros) || [];
  }

  function demotedIds() {
    return (LP.config && LP.config.demotedDistros) || [];
  }

  function rankDistro(distro) {
    if (preferredIds().indexOf(distro.id) !== -1) return 1;
    if (demotedIds().indexOf(distro.id) !== -1) return 3;
    return 2;
  }

  function filteredDistros() {
    var tokens = normalize(state.query).split(/\s+/).filter(Boolean);
    var rows = [];
    (LP.data.distros || []).forEach(function (distro, index) {
      if (!matchesFilter(distro, state.filter)) return;
      if (tokens.length) {
        var hay = haystack(distro);
        var ok = tokens.every(function (token) {
          return hay.indexOf(token) !== -1;
        });
        if (!ok) return;
      }
      rows.push({ distro: distro, index: index });
    });
    rows.sort(function (a, b) {
      var diff = rankDistro(a.distro) - rankDistro(b.distro);
      return diff !== 0 ? diff : a.index - b.index;
    });
    return rows.map(function (row) {
      return row.distro;
    });
  }

  function card(distro) {
    var t = LP.ui.t;
    var esc = LP.ui.esc;
    var base = t("distros.bases." + distro.base);
    var desktops = LP.ui.listLabels(distro.desktops, "desktops").join(", ");
    var purposes = LP.ui.listLabels(distro.purposes, "purposes").slice(0, 4);
    var recommended = preferredIds().indexOf(distro.id) !== -1;

    return (
      '<a class="distro-card" href="' +
      LP.routes.href("distro", distro.id, LP.i18n.lang) +
      '">' +
      '<div class="distro-card-head">' +
      LP.ui.distroMark(distro) +
      "<div>" +
      '<div class="distro-name-row">' +
      '<h3 class="distro-name">' +
      esc(distro.name) +
      "</h3>" +
      (recommended
        ? '<span class="badge badge-accent">' +
          esc(t("distro.recommendedBadge")) +
          "</span>"
        : "") +
      "</div>" +
      '<span class="distro-base">' +
      esc(t("distros.basedOnLabel") + ": " + base) +
      "</span>" +
      "</div>" +
      "</div>" +
      '<p class="distro-tagline">' +
      esc(LP.ui.pick(distro.tagline)) +
      "</p>" +
      '<dl class="distro-facts">' +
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
      esc(t("distros.easeLabel")) +
      "</dt><dd>" +
      LP.ui.easeMeter(distro.ease) +
      "<span>" +
      esc(LP.ui.easeName(distro.ease)) +
      "</span></dd></div>" +
      "</dl>" +
      '<div class="distro-card-foot">' +
      '<div class="tag-row">' +
      purposes
        .map(function (purpose) {
          return '<span class="tag">' + esc(purpose) + "</span>";
        })
        .join("") +
      "</div>" +
      '<span class="distro-cta">' +
      esc(t("distros.detailCta")) +
      LP.icon("arrow-right") +
      "</span>" +
      "</div>" +
      "</a>"
    );
  }

  function listHtml() {
    var t = LP.ui.t;
    var list = filteredDistros();

    if (!list.length) {
      return LP.ui.emptyState({
        icon: "filter",
        title: t("distros.emptyTitle"),
        text: t("distros.emptyText"),
        action:
          '<button type="button" class="btn btn-secondary" id="distro-clear">' +
          LP.icon("x") +
          LP.ui.esc(t("distros.clearFilters")) +
          "</button>"
      });
    }

    return list.map(card).join("");
  }

  function countText(shown, total) {
    return LP.i18n.t("distros.filterCount", { shown: shown, total: total });
  }

  function recommendedEntries() {
    var rows = [];
    RECOMMENDED.forEach(function (item) {
      var distro = LP.data.distro(item.id);
      if (distro) rows.push({ distro: distro, label: item.label });
    });
    return rows;
  }

  function recSlide(entry, index, total) {
    var t = LP.ui.t;
    var esc = LP.ui.esc;
    var distro = entry.distro;
    var facts = [
      { label: t("distros.basedOnLabel"), value: LP.ui.pick(distro.basedOn) },
      { label: t("distros.packageLabel"), value: distro.packageManager },
      {
        label: t("distros.desktopLabel"),
        value: LP.ui.listLabels(distro.desktops, "desktops").join(", ")
      },
      {
        label: t("distros.releaseLabel"),
        value: t("distros.releaseStyles." + distro.releaseStyle)
      }
    ]
      .map(function (fact) {
        return (
          '<div class="distro-feature-fact"><dt>' +
          esc(fact.label) +
          "</dt><dd>" +
          esc(fact.value) +
          "</dd></div>"
        );
      })
      .join("");

    return (
      '<article class="rec-slide' +
      (index === state.recIndex ? " is-active" : "") +
      '" aria-hidden="' +
      (index === state.recIndex ? "false" : "true") +
      '" aria-label="' +
      esc(distro.name) +
      '">' +
      '<div class="rec-slide-head">' +
      '<div class="distro-feature-title">' +
      LP.ui.distroMark(distro, "distro-mark-lg") +
      "<div>" +
      '<h2 class="distro-feature-name">' +
      esc(distro.name) +
      "</h2>" +
      '<p class="distro-feature-tagline">' +
      esc(LP.ui.pick(distro.tagline)) +
      "</p>" +
      "</div>" +
      "</div>" +
      '<span class="badge badge-accent rec-count">' +
      LP.icon("star") +
      esc(index + 1 + " / " + total) +
      "</span>" +
      "</div>" +
      '<div class="rec-bestfor">' +
      '<span class="rec-bestfor-icon">' +
      LP.icon("sparkles") +
      "</span>" +
      "<div>" +
      '<span class="rec-bestfor-label">' +
      esc(t("distros.recBestFor")) +
      "</span>" +
      '<p class="rec-bestfor-text">' +
      esc(LP.ui.pick(entry.label)) +
      "</p>" +
      "</div>" +
      "</div>" +
      '<p class="distro-feature-desc">' +
      esc(LP.ui.pick(distro.description)) +
      "</p>" +
      '<dl class="distro-feature-facts">' +
      facts +
      "</dl>" +
      '<div class="hero-actions">' +
      '<a class="btn btn-primary" href="' +
      LP.routes.href("distro", distro.id, LP.i18n.lang) +
      '">' +
      esc(t("distros.detailCta")) +
      LP.icon("arrow-right") +
      "</a>" +
      '<a class="btn btn-secondary" href="' + LP.routes.href("chooser", null, LP.i18n.lang) + '">' +
      LP.icon("sparkles") +
      esc(t("nav.chooser")) +
      "</a>" +
      "</div>" +
      "</article>"
    );
  }

  function recommendedSection() {
    var t = LP.ui.t;
    var esc = LP.ui.esc;
    var entries = recommendedEntries();
    if (!entries.length) return "";
    var total = entries.length;
    state.recIndex = ((state.recIndex % total) + total) % total;

    var slides = entries
      .map(function (entry, index) {
        return recSlide(entry, index, total);
      })
      .join("");

    var dots = entries
      .map(function (entry, index) {
        var active = index === state.recIndex;
        return (
          '<button type="button" class="rec-dot' +
          (active ? " is-active" : "") +
          '" data-rec-dot="' +
          index +
          '" aria-label="' +
          esc(entry.distro.name) +
          '" aria-current="' +
          (active ? "true" : "false") +
          '"></button>'
        );
      })
      .join("");

    return (
      '<section class="distro-feature distro-rec" aria-roledescription="carousel" aria-label="' +
      esc(t("distros.recTitle")) +
      '">' +
      '<div class="distro-rec-head">' +
      "<div>" +
      '<span class="eyebrow">' +
      esc(t("distros.recTitle")) +
      "</span>" +
      '<p class="distro-rec-lead">' +
      esc(t("distros.recLead")) +
      "</p>" +
      "</div>" +
      '<a class="pardus-badge distros-pardus-badge" href="' + LP.routes.href("distro", "pardus", LP.i18n.lang) + '">' +
      '<span class="pardus-badge-logo">' +
      '<img src="/assets/img/distros/pardus.svg" alt="" loading="lazy">' +
      "</span>" +
      '<span class="pardus-badge-copy">' +
      "<strong>" +
      esc(t("distros.pardusBadgeTitle")) +
      "</strong>" +
      "<span>" +
      esc(t("distros.pardusBadgeText")) +
      "</span>" +
      "</span>" +
      LP.icon("arrow-right") +
      "</a>" +
      "</div>" +
      '<div class="distro-rec-viewport" id="distro-rec-viewport">' +
      '<div class="distro-rec-track" id="distro-rec-track">' +
      slides +
      "</div>" +
      "</div>" +
      '<div class="distro-rec-controls">' +
      '<button type="button" class="rec-arrow" id="distro-rec-prev" aria-label="' +
      esc(t("distros.recPrev")) +
      '" aria-controls="distro-rec-track">' +
      LP.icon("arrow-left") +
      "</button>" +
      '<div class="rec-dots">' +
      dots +
      "</div>" +
      '<button type="button" class="rec-arrow" id="distro-rec-next" aria-label="' +
      esc(t("distros.recNext")) +
      '" aria-controls="distro-rec-track">' +
      LP.icon("arrow-right") +
      "</button>" +
      "</div>" +
      '<p class="rec-hint">' +
      esc(t("distros.recHint")) +
      "</p>" +
      '<a class="distro-scroll-cue" href="#distro-controls">' +
      '<span class="distro-scroll-cue-text">' +
      esc(t("distros.allBelow", { n: (LP.data.distros || []).length })) +
      "</span>" +
      '<span class="distro-scroll-cue-icon" aria-hidden="true">' +
      LP.icon("chevron-down") +
      "</span>" +
      '<span class="distro-scroll-cue-label">' +
      esc(t("distros.scrollCue")) +
      "</span>" +
      "</a>" +
      "</section>"
    );
  }

  function setRec(index) {
    var entries = recommendedEntries();
    if (!entries.length) return;
    var total = entries.length;
    state.recIndex = ((index % total) + total) % total;
    var track = document.getElementById("distro-rec-track");
    if (track) {
      track.style.transform = "translateX(-" + state.recIndex * 100 + "%)";
    }
    Array.prototype.slice
      .call(document.querySelectorAll(".rec-slide"))
      .forEach(function (slide, i) {
        var active = i === state.recIndex;
        slide.classList.toggle("is-active", active);
        slide.setAttribute("aria-hidden", String(!active));
      });
    Array.prototype.slice
      .call(document.querySelectorAll("[data-rec-dot]"))
      .forEach(function (dot, i) {
        var active = i === state.recIndex;
        dot.classList.toggle("is-active", active);
        dot.setAttribute("aria-current", active ? "true" : "false");
      });
  }

  function render() {
    var t = LP.ui.t;
    var esc = LP.ui.esc;
    var distros = LP.data.distros || [];
    var total = distros.length;
    var shown = filteredDistros().length;

    var head = LP.ui.pageHead({
      breadcrumb: LP.ui.breadcrumb([
        { label: t("common.homeLabel"), href: LP.routes.href("home", null, LP.i18n.lang) },
        { label: t("nav.distros") }
      ]),
      icon: "layers",
      title: t("distros.title"),
      lead: t("distros.lead"),
      meta: [t("distros.countLabel", { n: total })]
    });

    var chips = FILTERS.map(function (item) {
      var active = state.filter === item.id;
      return (
        '<button type="button" class="chip' +
        (active ? " is-active" : "") +
        '" data-filter="' +
        item.id +
        '" aria-pressed="' +
        active +
        '">' +
        esc(t(item.key)) +
        "</button>"
      );
    }).join("");

    var controls =
      '<div class="distro-controls" id="distro-controls">' +
      '<div class="field search-field">' +
      '<label class="visually-hidden" for="distro-search">' +
      esc(t("distros.filterLabel")) +
      "</label>" +
      '<span class="field-icon">' +
      LP.icon("search") +
      "</span>" +
      '<input type="search" id="distro-search" class="input" autocomplete="off" ' +
      'placeholder="' +
      esc(t("distros.filterPlaceholder")) +
      '" value="' +
      esc(state.query) +
      '">' +
      '<button type="button" class="field-clear"' +
      (state.query ? "" : " hidden") +
      ' id="distro-search-clear" aria-label="' +
      esc(t("search.clear")) +
      '">' +
      LP.icon("x") +
      "</button>" +
      "</div>" +
      '<div class="chip-row" role="group" aria-label="' +
      esc(t("distros.filterLabel")) +
      '">' +
      chips +
      "</div>" +
      '<p class="result-count" id="distro-count" aria-live="polite">' +
      esc(countText(shown, total)) +
      "</p>" +
      "</div>";

    return (
      '<div class="container">' +
      head +
      "</div>" +
      '<div class="container page-body">' +
      recommendedSection() +
      controls +
      '<div class="distro-grid" id="distro-list">' +
      listHtml() +
      "</div>" +
      "</div>"
    );
  }

  function sync() {
    var t = LP.ui.t;
    var total = (LP.data.distros || []).length;
    var listEl = document.getElementById("distro-list");
    var countEl = document.getElementById("distro-count");
    var clearInput = document.getElementById("distro-search-clear");

    if (listEl) listEl.innerHTML = listHtml();
    if (countEl) countEl.textContent = countText(filteredDistros().length, total);
    if (clearInput) clearInput.hidden = !state.query;

    var emptyClear = document.getElementById("distro-clear");
    if (emptyClear) {
      emptyClear.addEventListener("click", function () {
        state.query = "";
        state.filter = "all";
        LP.boot.render("distros");
      });
    }

    Array.prototype.slice
      .call(document.querySelectorAll("[data-filter]"))
      .forEach(function (button) {
        var active = button.getAttribute("data-filter") === state.filter;
        button.classList.toggle("is-active", active);
        button.setAttribute("aria-pressed", String(active));
      });
  }

  function wire() {
    var input = document.getElementById("distro-search");
    var clear = document.getElementById("distro-search-clear");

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
      .call(document.querySelectorAll("[data-filter]"))
      .forEach(function (button) {
        button.addEventListener("click", function () {
          state.filter = button.getAttribute("data-filter") || "all";
          sync();
        });
      });

    var emptyClear = document.getElementById("distro-clear");
    if (emptyClear) {
      emptyClear.addEventListener("click", function () {
        state.query = "";
        state.filter = "all";
        LP.boot.render("distros");
      });
    }

    var recPrev = document.getElementById("distro-rec-prev");
    var recNext = document.getElementById("distro-rec-next");
    if (recPrev) {
      recPrev.addEventListener("click", function () {
        setRec(state.recIndex - 1);
      });
    }
    if (recNext) {
      recNext.addEventListener("click", function () {
        setRec(state.recIndex + 1);
      });
    }
    Array.prototype.slice
      .call(document.querySelectorAll("[data-rec-dot]"))
      .forEach(function (dot) {
        dot.addEventListener("click", function () {
          setRec(parseInt(dot.getAttribute("data-rec-dot"), 10) || 0);
        });
      });

    var recViewport = document.getElementById("distro-rec-viewport");
    if (recViewport) {
      var touchStartX = null;
      var touchStartY = null;
      recViewport.addEventListener(
        "touchstart",
        function (event) {
          if (event.touches.length !== 1) return;
          touchStartX = event.touches[0].clientX;
          touchStartY = event.touches[0].clientY;
        },
        { passive: true }
      );
      recViewport.addEventListener(
        "touchend",
        function (event) {
          if (touchStartX === null) return;
          var dx = event.changedTouches[0].clientX - touchStartX;
          var dy = event.changedTouches[0].clientY - touchStartY;
          touchStartX = null;
          touchStartY = null;
          if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) {
            setRec(state.recIndex + (dx < 0 ? 1 : -1));
          }
        },
        { passive: true }
      );
    }

    var recSection = document.querySelector(".distro-rec");
    if (recSection) {
      recSection.addEventListener("keydown", function (event) {
        if (event.key === "ArrowLeft") {
          setRec(state.recIndex - 1);
        } else if (event.key === "ArrowRight") {
          setRec(state.recIndex + 1);
        }
      });
    }
    setRec(state.recIndex);
  }

  return {
    render: render,
    wire: wire
  };
})();
