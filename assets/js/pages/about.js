window.LP = window.LP || {};
LP.pages = LP.pages || {};

LP.pages.about = (function () {
  "use strict";

  function featureCard(item) {
    var esc = LP.ui.esc;
    return (
      '<a class="about-feature" href="' +
      item.href +
      '">' +
      '<span class="about-feature-icon" aria-hidden="true">' +
      LP.icon(item.icon) +
      "</span>" +
      "<h3>" +
      esc(item.title) +
      "</h3>" +
      "<p>" +
      esc(item.text) +
      "</p>" +
      '<span class="about-feature-link">' +
      esc(item.cta) +
      LP.icon("arrow-right") +
      "</span>" +
      "</a>"
    );
  }

  function referenceItem(ref) {
    var esc = LP.ui.esc;
    if (!ref.href) return "";
    return (
      '<li><a class="about-ref" href="' +
      esc(ref.href) +
      '" target="_blank" rel="noopener noreferrer">' +
      "<strong>" +
      esc(ref.label) +
      "</strong>" +
      "<span>" +
      esc(ref.text) +
      "</span>" +
      "</a></li>"
    );
  }

  function render() {
    var t = LP.ui.t;
    var esc = LP.ui.esc;
    var links = (LP.config && LP.config.links) || {};

    var head = LP.ui.pageHead({
      breadcrumb: LP.ui.breadcrumb([
        { label: t("common.homeLabel"), href: LP.routes.href("home", null, LP.i18n.lang) },
        { label: t("nav.about") }
      ]),
      icon: "book-open",
      title: t("about.title"),
      lead: t("about.lead"),
      meta: [
        t("categories.countLabel", {
          c: LP.data.categories.length,
          a: LP.data.totalApps()
        }),
        t("about.mobileMeta")
      ]
    });

    var features = [
      {
        icon: "grid-2x2",
        title: t("about.feature1Title"),
        text: t("about.feature1Text"),
        cta: t("about.featureAppsLink"),
        href: LP.routes.href("categories", null, LP.i18n.lang)
      },
      {
        icon: "layers",
        title: t("about.feature2Title"),
        text: t("about.feature2Text"),
        cta: t("about.featureDistrosLink"),
        href: LP.routes.href("distros", null, LP.i18n.lang)
      },
      {
        icon: "sparkles",
        title: t("about.feature3Title"),
        text: t("about.feature3Text"),
        cta: t("about.featureChooserLink"),
        href: LP.routes.href("chooser", null, LP.i18n.lang)
      },
      {
        icon: "search",
        title: t("about.feature4Title"),
        text: t("about.feature4Text"),
        cta: t("about.featureSearchLink"),
        href: LP.routes.href("search", null, LP.i18n.lang)
      },
      {
        icon: "smartphone",
        title: t("about.feature5Title"),
        text: t("about.feature5Text"),
        cta: t("about.featureMobileLink"),
        href: LP.routes.href("mobile", null, LP.i18n.lang)
      },
      {
        icon: "grid-2x2",
        title: t("about.feature6Title"),
        text: t("about.feature6Text"),
        cta: t("about.featureMobileAppsLink"),
        href: LP.routes.href("mobileapps", null, LP.i18n.lang)
      },
      {
        icon: "briefcase",
        title: t("about.feature7Title"),
        text: t("about.feature7Text"),
        cta: t("about.featureUseCasesLink"),
        href: LP.routes.href("usecases", null, LP.i18n.lang)
      },
      {
        icon: "users",
        title: t("about.feature8Title"),
        text: t("about.feature8Text"),
        cta: t("about.featureDevelopersLink"),
        href: LP.routes.href("developers", null, LP.i18n.lang)
      }
    ]
      .map(featureCard)
      .join("");

    var freedoms = [1, 2, 3, 4]
      .map(function (n) {
        return (
          '<article class="freedom">' +
          '<div class="freedom-num">' +
          esc("0" + n) +
          "</div>" +
          '<h3 class="freedom-title">' +
          esc(t("about.freedom" + n + "Title")) +
          "</h3>" +
          '<p class="freedom-text">' +
          esc(t("about.freedom" + n + "Text")) +
          "</p>" +
          "</article>"
        );
      })
      .join("");

    var references = [
      {
        href: links.fsf,
        label: t("about.refFsf"),
        text: t("about.refFsfText")
      },
      {
        href: links.gnu,
        label: t("about.refGnu"),
        text: t("about.refGnuText")
      },
      {
        href: links.osi,
        label: t("about.refOsi"),
        text: t("about.refOsiText")
      },
      {
        href: links.linuxFoundation,
        label: t("about.refLinux"),
        text: t("about.refLinuxText")
      },
      {
        href: links.pardus,
        label: t("about.refPardus"),
        text: t("about.refPardusText")
      },
      {
        href: links.flathub,
        label: t("about.refFlathub"),
        text: t("about.refFlathubText")
      },
      {
        href: links.dpg,
        label: t("about.refDpg"),
        text: t("about.refDpgText")
      },
      {
        href: links.lucide,
        label: t("about.refLucide"),
        text: t("about.refLucideText")
      },
      {
        href: links.simpleicons,
        label: t("about.refSimpleIcons"),
        text: t("about.refSimpleIconsText")
      }
    ]
      .map(referenceItem)
      .join("");

    var body =
      '<div class="about-body">' +
      '<h2 id="intro">' +
      esc(t("about.introTitle")) +
      "</h2>" +
      "<p>" +
      esc(t("about.introP1")) +
      "</p>" +
      "<p>" +
      esc(t("about.introP2")) +
      "</p>" +
      '<div class="about-features">' +
      features +
      "</div>" +
      '<h2 id="foss">' +
      esc(t("about.fossTitle")) +
      "</h2>" +
      "<p>" +
      esc(t("about.fossP1")) +
      "</p>" +
      '<div class="freedom-grid">' +
      freedoms +
      "</div>" +
      '<div class="about-card">' +
      "<h3>" +
      esc(t("about.whyMoreTitle")) +
      "</h3>" +
      "<p>" +
      esc(t("about.whyMoreText")) +
      "</p>" +
      '<a class="section-link" href="' + LP.routes.href("why", null, LP.i18n.lang) + '">' +
      esc(t("about.whyMoreCta")) +
      LP.icon("arrow-right") +
      "</a>" +
      "</div>" +
      '<h2 id="pardus">' +
      esc(t("about.pardusTitle")) +
      "</h2>" +
      "<p>" +
      esc(t("about.pardusP1")) +
      "</p>" +
      "<p>" +
      esc(t("about.pardusP2")) +
      "</p>" +
      '<div class="about-actions">' +
      '<a class="btn btn-sm btn-primary" href="' + LP.routes.href("distro", "pardus", LP.i18n.lang) + '">' +
      esc(t("about.pardusDetail")) +
      LP.icon("arrow-right") +
      "</a>" +
      (links.pardus
        ? '<a class="btn btn-sm btn-secondary" href="' +
          esc(links.pardus) +
          '" target="_blank" rel="noopener noreferrer">' +
          LP.icon("external-link") +
          esc(t("about.pardusSite")) +
          "</a>"
        : "") +
      "</div>" +
      '<h2 id="distros">' +
      esc(t("about.distrosTitle")) +
      "</h2>" +
      "<p>" +
      esc(t("about.distrosP1")) +
      "</p>" +
      "<p>" +
      esc(t("about.distrosP2")) +
      "</p>" +
      '<div class="about-actions">' +
      '<a class="btn btn-sm btn-secondary" href="' + LP.routes.href("distros", null, LP.i18n.lang) + '">' +
      LP.icon("layers") +
      esc(t("about.distrosCta")) +
      "</a>" +
      '<a class="btn btn-sm btn-secondary" href="' + LP.routes.href("chooser", null, LP.i18n.lang) + '">' +
      LP.icon("sparkles") +
      esc(t("about.chooserCta")) +
      "</a>" +
      "</div>" +
      '<h2 id="mobile">' +
      esc(t("about.mobileTitle")) +
      "</h2>" +
      "<p>" +
      esc(t("about.mobileP1")) +
      "</p>" +
      "<p>" +
      esc(t("about.mobileP2")) +
      "</p>" +
      '<div class="about-actions">' +
      '<a class="btn btn-sm btn-primary" href="' + LP.routes.href("mobilechooser", null, LP.i18n.lang) + '">' +
      LP.icon("sparkles") +
      esc(t("about.mobileChooserCta")) +
      "</a>" +
      '<a class="btn btn-sm btn-secondary" href="' + LP.routes.href("mobileroms", null, LP.i18n.lang) + '">' +
      LP.icon("layers") +
      esc(t("about.mobileRomsCta")) +
      "</a>" +
      '<a class="btn btn-sm btn-secondary" href="' + LP.routes.href("mobileapps", null, LP.i18n.lang) + '">' +
      LP.icon("grid-2x2") +
      esc(t("about.mobileAppsCta")) +
      "</a>" +
      '<a class="btn btn-sm btn-secondary" href="' + LP.routes.href("mobilecredits", null, LP.i18n.lang) + '">' +
      LP.icon("image") +
      esc(t("about.mobileCreditsCta")) +
      "</a>" +
      "</div>" +
      '<h2 id="methodology">' +
      esc(t("about.methodologyTitle")) +
      "</h2>" +
      "<p>" +
      esc(t("about.methodologyP1")) +
      "</p>" +
      "<p>" +
      esc(t("about.methodologyP2")) +
      "</p>" +
      '<h2 id="references">' +
      esc(t("about.referencesTitle")) +
      "</h2>" +
      "<p>" +
      esc(t("about.referencesLead")) +
      "</p>" +
      '<ul class="about-refs">' +
      references +
      "</ul>" +
      '<h2 id="credits">' +
      esc(t("about.creditsTitle")) +
      "</h2>" +
      "<p>" +
      esc(t("about.creditsP1")) +
      "</p>" +
      "<p>" +
      esc(t("about.creditsP2")) +
      "</p>" +
      '<h2 id="contribute">' +
      esc(t("about.contributeTitle")) +
      "</h2>" +
      "<p>" +
      esc(t("about.contributeP1")) +
      "</p>" +
      "</div>";

    var tocItems = [
      { href: "#intro", label: t("about.tocIntro") },
      { href: "#foss", label: t("about.tocFreedoms") },
      { href: "#pardus", label: t("about.tocPardus") },
      { href: "#distros", label: t("about.tocDistros") },
      { href: "#mobile", label: t("about.tocMobile") },
      { href: "#methodology", label: t("about.tocMethod") },
      { href: "#references", label: t("about.tocReferences") },
      { href: "#credits", label: t("about.tocCredits") },
      { href: "#contribute", label: t("about.tocContribute") }
    ]
      .map(function (item) {
        return (
          '<a href="' +
          item.href +
          '">' +
          esc(item.label) +
          "</a>"
        );
      })
      .join("");

    var aside =
      '<aside class="about-aside">' +
      '<div class="note-card toc-card">' +
      "<strong>" +
      esc(t("about.asideTitle")) +
      "</strong>" +
      '<nav class="toc" aria-label="' +
      esc(t("about.asideTitle")) +
      '">' +
      tocItems +
      "</nav>" +
      "</div>" +
      '<div class="note-card">' +
      "<strong>" +
      esc(t("about.noteTitle")) +
      "</strong>" +
      esc(t("about.noteText")) +
      "</div>" +
      "</aside>";

    return (
      '<div class="container">' +
      head +
      "</div>" +
      '<div class="container">' +
      '<div class="about-layout">' +
      body +
      aside +
      "</div>" +
      "</div>"
    );
  }

  return { render: render };
})();
