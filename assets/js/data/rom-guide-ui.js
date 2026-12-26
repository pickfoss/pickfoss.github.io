window.LP = window.LP || {};

(function () {
  "use strict";

  var rg = {};
  var L = function (tr, en) {
    return { tr: tr, en: en };
  };

  rg.L = L;

  rg.p = function (tr, en) {
    return { type: "p", text: L(tr, en) };
  };

  rg.list = function (items) {
    return {
      type: "list",
      items: (items || []).map(function (item) {
        return Array.isArray(item) ? L(item[0], item[1]) : item;
      })
    };
  };

  rg.checklist = function (items) {
    return {
      type: "checklist",
      items: (items || []).map(function (item) {
        return Array.isArray(item) ? L(item[0], item[1]) : item;
      })
    };
  };

  rg.steps = function (items) {
    return {
      type: "steps",
      items: (items || []).map(function (item) {
        return Array.isArray(item) ? L(item[0], item[1]) : item;
      })
    };
  };

  rg.code = function (labelTr, labelEn, text, noteTr, noteEn) {
    var block = { type: "code", label: L(labelTr, labelEn), text: text };
    if (noteTr || noteEn) block.note = L(noteTr || "", noteEn || "");
    return block;
  };

  rg.callout = function (tone, titleTr, titleEn, textTr, textEn) {
    var block = { type: "callout", tone: tone };
    if (titleTr || titleEn) block.title = L(titleTr || "", titleEn || "");
    if (textTr || textEn) block.text = L(textTr || "", textEn || "");
    return block;
  };

  rg.table = function (headersTr, headersEn, rowsTr, rowsEn) {
    return {
      type: "table",
      headers: L(headersTr, headersEn),
      rows: L(rowsTr, rowsEn)
    };
  };

  rg.link = function (labelTr, labelEn, href, textTr, textEn, external) {
    var item = { label: L(labelTr, labelEn), href: href };
    if (textTr || textEn) item.text = L(textTr || "", textEn || "");
    if (external) item.external = true;
    return item;
  };

  rg.pageLink = function (labelTr, labelEn, page, id, textTr, textEn) {
    var item = { label: L(labelTr, labelEn), page: page };
    if (id) item.id = id;
    if (textTr || textEn) item.text = L(textTr || "", textEn || "");
    return item;
  };

  rg.links = function (titleTr, titleEn, items) {
    var block = { type: "links", items: items || [] };
    if (titleTr || titleEn) block.title = L(titleTr || "", titleEn || "");
    return block;
  };

  rg.cta = function (titleTr, titleEn, textTr, textEn, actions) {
    return {
      type: "cta",
      title: L(titleTr, titleEn),
      text: L(textTr, textEn),
      actions: actions || []
    };
  };

  rg.section = function (id, icon, titleTr, titleEn, blocks) {
    return {
      id: id,
      icon: icon,
      title: L(titleTr, titleEn),
      blocks: blocks || []
    };
  };

  LP.data.rg = rg;

  LP.data.extendUi({
    tr: {
      mobile: {
        rom: {
          installCta: "Hemen Başlayın | {name} için detaylı kurulum rehberi"
        }
      },
      romInstall: {
        eyebrow: "Adım adım kurulum rehberi",
        breadcrumb: "Kurulum rehberi",
        tocTitle: "Bu rehberde",
        highlightsTitle: "Bu kurulum rehberinde neler var?",
        backToRom: "ROM sayfasına dön",
        asideTitle: "Hızlı bağlantılar",
        asideText: "ROM sayfası, desteklenen telefonlar, ROM seçici ve kurulum sonrası rehberler burada.",
        asideRom: "ROM sayfası",
        asideDevices: "Desteklenen telefonlar",
        asideChooser: "ROM Seçici",
        asideApps: "Mobil uygulamalar",
        notFoundTitle: "Kurulum rehberi bulunamadı",
        notFoundText: "Bu ROM için kurulum rehberi bulunamadı. ROM listesine dönüp tekrar deneyin."
      }
    },
    en: {
      mobile: {
        rom: {
          installCta: "Get Started | Detailed installation guide for {name}"
        }
      },
      romInstall: {
        eyebrow: "Step-by-step installation guide",
        breadcrumb: "Installation guide",
        tocTitle: "On this page",
        highlightsTitle: "What's in this installation guide?",
        backToRom: "Back to ROM page",
        asideTitle: "Quick links",
        asideText: "Jump to the ROM page, supported phones, the ROM chooser and post-install guides.",
        asideRom: "ROM page",
        asideDevices: "Supported phones",
        asideChooser: "ROM Chooser",
        asideApps: "Mobile apps",
        notFoundTitle: "Installation guide not found",
        notFoundText: "No installation guide was found for this ROM. Go back to the ROM list and try again."
      }
    }
  });
})();
