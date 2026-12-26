window.LP = window.LP || {};

(function () {
  "use strict";

  var dg = {};
  var L = function (tr, en) {
    return { tr: tr, en: en };
  };

  dg.L = L;

  dg.p = function (tr, en) {
    return { type: "p", text: L(tr, en) };
  };

  dg.list = function (items) {
    return {
      type: "list",
      items: (items || []).map(function (item) {
        return Array.isArray(item) ? L(item[0], item[1]) : item;
      })
    };
  };

  dg.checklist = function (items) {
    return {
      type: "checklist",
      items: (items || []).map(function (item) {
        return Array.isArray(item) ? L(item[0], item[1]) : item;
      })
    };
  };

  dg.steps = function (items) {
    return {
      type: "steps",
      items: (items || []).map(function (item) {
        return Array.isArray(item) ? L(item[0], item[1]) : item;
      })
    };
  };

  dg.code = function (labelTr, labelEn, text, noteTr, noteEn) {
    var block = { type: "code", label: L(labelTr, labelEn), text: text };
    if (noteTr || noteEn) block.note = L(noteTr || "", noteEn || "");
    return block;
  };

  dg.callout = function (tone, titleTr, titleEn, textTr, textEn) {
    var block = { type: "callout", tone: tone };
    if (titleTr || titleEn) block.title = L(titleTr || "", titleEn || "");
    if (textTr || textEn) block.text = L(textTr || "", textEn || "");
    return block;
  };

  dg.table = function (headersTr, headersEn, rowsTr, rowsEn) {
    return {
      type: "table",
      headers: L(headersTr, headersEn),
      rows: L(rowsTr, rowsEn)
    };
  };

  dg.link = function (labelTr, labelEn, href, textTr, textEn, external) {
    var item = { label: L(labelTr, labelEn), href: href };
    if (textTr || textEn) item.text = L(textTr || "", textEn || "");
    if (external) item.external = true;
    return item;
  };

  dg.links = function (titleTr, titleEn, items) {
    var block = { type: "links", items: items || [] };
    if (titleTr || titleEn) block.title = L(titleTr || "", titleEn || "");
    return block;
  };

  dg.cta = function (titleTr, titleEn, textTr, textEn, actions) {
    return {
      type: "cta",
      title: L(titleTr, titleEn),
      text: L(textTr, textEn),
      actions: actions || []
    };
  };

  dg.section = function (id, icon, titleTr, titleEn, blocks) {
    return {
      id: id,
      icon: icon,
      title: L(titleTr, titleEn),
      blocks: blocks || []
    };
  };

  LP.data.dg = dg;

  LP.data.extendUi({
    tr: {
      distro: {
        installCta: "Hemen Başlayın | {name} için detaylı kurulum rehberi"
      },
      installGuide: {
        eyebrow: "Adım adım kurulum rehberi",
        breadcrumb: "Kurulum rehberi",
        tocTitle: "Bu rehberde",
        highlightsTitle: "Bu kurulum rehberinde neler var?",
        backToDistro: "Dağıtım sayfasına dön",
        asideTitle: "Hızlı bağlantılar",
        asideText: "Kurulum sonrası uygulamalar, dağıtım sayfası ve doğru dağıtımı seçme aracı burada.",
        asideDistro: "Dağıtım sayfası",
        asideSearch: "Uygulama ara",
        asideChooser: "Linuxunu Seç",
        notFoundTitle: "Kurulum rehberi bulunamadı",
        notFoundText: "Bu dağıtım için kurulum rehberi bulunamadı. Dağıtım listesine dönüp tekrar deneyin."
      }
    },
    en: {
      distro: {
        installCta: "Get Started | Detailed installation guide for {name}"
      },
      installGuide: {
        eyebrow: "Step-by-step installation guide",
        breadcrumb: "Installation guide",
        tocTitle: "On this page",
        highlightsTitle: "What's in this installation guide?",
        backToDistro: "Back to distribution page",
        asideTitle: "Quick links",
        asideText: "Jump to app search, the distribution page, or the tool that helps you choose a distribution.",
        asideDistro: "Distribution page",
        asideSearch: "Search apps",
        asideChooser: "Choose Your Linux",
        notFoundTitle: "Installation guide not found",
        notFoundText: "No installation guide was found for this distribution. Go back to the distribution list and try again."
      }
    }
  });
})();
