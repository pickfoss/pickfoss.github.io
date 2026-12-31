window.LP = window.LP || {};

LP.seo = (function () {
  "use strict";

  var ROBOTS_INDEX =
    "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1";
  var ROBOTS_NOINDEX = "noindex, follow";

  function configuredBase() {
    var url = (LP.config && LP.config.siteUrl) || "";
    return url.replace(/\/+$/, "") + "/";
  }

  function runtimeBase() {
    return configuredBase();
  }

  function pick(value) {
    if (!value) return "";
    if (typeof value === "string") return value;
    if (LP.ui && typeof LP.ui.pick === "function") return LP.ui.pick(value);
    return value.en || value.tr || "";
  }

  function safeT(key, fallback) {
    try {
      var value = LP.i18n.t(key);
      if (value && value !== key) return value;
    } catch (_) {}
    return fallback;
  }

  function lang() {
    return (LP.i18n && LP.i18n.lang) || "en";
  }

  function shareImage(base) {
    return (
      base +
      (lang() === "tr"
        ? "assets/img/og-image-tr.png"
        : "assets/img/og-image-en.png")
    );
  }

  function shareImageAlt() {
    return lang() === "tr"
      ? "PickFOSS — Açık Kaynak ve Özgür Yazılım Rehberi"
      : "PickFOSS — Open Source & Free Software Guide";
  }

  function siteName() {
    return (LP.config && LP.config.name) || "PickFOSS";
  }

  function siteDescription() {
    return pick(LP.config && LP.config.siteDescription) ||
      safeT("meta.home.description", "");
  }

  function entityIdFor(page) {
    if (
      page === "app" ||
      page === "distro" ||
      page === "article" ||
      page === "mobilerom" ||
      page === "mobiledevice" ||
      page === "mobileapp" ||
      page === "distroinstall" ||
      page === "rominstall" ||
      page === "usecase"
    ) {
      return LP.param("id") || null;
    }
    if (page === "category") {
      return LP.param("k") || null;
    }
    return null;
  }

  function routePath(page, code) {
    if (page === "notfound") return "/404.html";
    var id = entityIdFor(page);
    if (LP.routes) return LP.routes.href(page, id, code || lang());
    if (page === "home") return "/";
    return "/" + (page || "home") + "/";
  }

  function cleanPath(page) {
    return routePath(page, lang());
  }

  function absUrl(base, path) {
    return base + String(path || "/").replace(/^\/+/, "");
  }

  function entity(page) {
    if (page === "app") return LP.data.app(LP.param("id"));
    if (page === "distro") return LP.data.distro(LP.param("id"));
    if (page === "category") return LP.data.category(LP.param("k"));
    if (page === "article") return LP.data.article(LP.param("id"));
    if (page === "mobilerom") return LP.data.mobileRom(LP.param("id"));
    if (page === "mobiledevice") return LP.data.mobileDevice(LP.param("id"));
    if (page === "mobileapp") return LP.data.mobileApp(LP.param("id"));
    if (page === "usecase") return LP.data.useCase(LP.param("id"));
    if (page === "distroinstall") {
      return LP.data.distroGuide(LP.param("id"))
        ? LP.data.distro(LP.param("id"))
        : null;
    }
    if (page === "rominstall") {
      return LP.data.romGuide(LP.param("id"))
        ? LP.data.mobileRom(LP.param("id"))
        : null;
    }
    return null;
  }

  function isIndexable(page) {
    if (page === "notfound") return false;
    if (page === "search" && LP.param("q")) return false;
    if (
      page === "app" ||
      page === "distro" ||
      page === "category" ||
      page === "article" ||
      page === "mobilerom" ||
      page === "mobiledevice" ||
      page === "mobileapp" ||
      page === "distroinstall" ||
      page === "rominstall" ||
      page === "usecase"
    ) {
      return !!entity(page);
    }
    return true;
  }

  function setMeta(selector, value) {
    if (!value) return;
    var el = document.querySelector(selector);
    if (!el) {
      el = document.createElement("meta");
      var match = /^meta\[(name|property)="([^"]+)"\]$/.exec(selector);
      if (!match) return;
      el.setAttribute(match[1], match[2]);
      document.head.appendChild(el);
    }
    el.setAttribute("content", value);
  }

  function setLink(selector, rel, href, hreflang) {
    var el = document.querySelector(selector);
    if (!el) {
      el = document.createElement("link");
      el.setAttribute("rel", rel);
      if (hreflang) el.setAttribute("hreflang", hreflang);
      document.head.appendChild(el);
    }
    el.setAttribute("href", href);
  }

  function applyLanguageToUrl() {
    if (LP.routes && LP.routes.isClean()) return;
    try {
      var protocol = window.location.protocol;
      if (protocol !== "http:" && protocol !== "https:") return;
      var url = new URL(window.location.href);
      var code = lang();
      if (code === "en") {
        url.searchParams.delete("lang");
      } else {
        url.searchParams.set("lang", code);
      }
      var next =
        url.pathname +
        (url.search ? url.search : "") +
        (url.hash ? url.hash : "");
      var current =
        window.location.pathname +
        window.location.search +
        window.location.hash;
      if (next !== current && window.history && history.replaceState) {
        history.replaceState(window.history.state, "", next);
      }
    } catch (_) {}
  }

  function breadcrumb(items, base) {
    return {
      "@type": "BreadcrumbList",
      "@id": base + "#breadcrumb",
      itemListElement: items.map(function (item, index) {
        var node = {
          "@type": "ListItem",
          position: index + 1,
          name: item.name
        };
        if (item.path) node.item = absUrl(base, item.path);
        return node;
      })
    };
  }

  function organizationNode(base) {
    return {
      "@type": "Organization",
      "@id": base + "#organization",
      name: siteName(),
      url: base,
      logo: {
        "@type": "ImageObject",
        url: base + "assets/img/icon-512.png",
        width: 512,
        height: 512
      }
    };
  }

  function websiteNode(base) {
    return {
      "@type": "WebSite",
      "@id": base + "#website",
      name: siteName(),
      url: base,
      description: siteDescription(),
      inLanguage: ["tr", "en"],
      publisher: { "@id": base + "#organization" },
      potentialAction: {
        "@type": "SearchAction",
        target: {
          "@type": "EntryPoint",
          urlTemplate: absUrl(base, routePath("search", lang())) + "?q={search_term_string}"
        },
        "query-input": "required name=search_term_string"
      }
    };
  }

  function imageNode(base) {
    return {
      "@type": "ImageObject",
      url: shareImage(base),
      width: 1200,
      height: 630
    };
  }

  function webPageNode(type, meta, url, base, extra) {
    var node = {
      "@type": type,
      "@id": url + "#webpage",
      url: url,
      name: (meta && meta.title) || siteName(),
      description: (meta && meta.description) || siteDescription(),
      inLanguage: lang(),
      isPartOf: { "@id": base + "#website" },
      primaryImageOfPage: imageNode(base),
      publisher: { "@id": base + "#organization" }
    };
    if (extra) {
      Object.keys(extra).forEach(function (key) {
        node[key] = extra[key];
      });
    }
    return node;
  }

  function appNode(app, url, base) {
    var category = LP.data.category(app.categoryId);
    var node = {
      "@type": "SoftwareApplication",
      "@id": url + "#software",
      name: app.name,
      description: pick(app.summary),
      applicationCategory: category
        ? pick(category.title)
        : app.categoryId,
      operatingSystem: "Linux",
      url: url,
      isAccessibleForFree: true,
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD"
      }
    };
    if (app.license) node.license = app.license;
    if (app.url) node.sameAs = app.url;
    if (app.docsUrl) node.softwareHelp = app.docsUrl;
    if (app.tags && app.tags.length) node.keywords = app.tags.join(", ");
    return node;
  }

  function distroNode(distro, url, base) {
    var node = {
      "@type": "SoftwareApplication",
      "@id": url + "#software",
      name: distro.name,
      description: pick(distro.description),
      applicationCategory: "OperatingSystem",
      operatingSystem: "Linux",
      url: url,
      isAccessibleForFree: true,
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD"
      }
    };
    if (distro.website) node.sameAs = distro.website;
    if (distro.packageManager) node.softwareRequirements = distro.packageManager;
    if (distro.license) node.license = distro.license;
    return node;
  }

  function articleNode(article, url, base) {
    var tags = pick(article.tags);
    var node = {
      "@type": "Article",
      "@id": url + "#article",
      headline: pick(article.title),
      description: pick(article.summary),
      inLanguage: lang(),
      datePublished: article.published,
      dateModified: article.updated || article.published,
      author: { "@id": base + "#organization" },
      publisher: { "@id": base + "#organization" },
      mainEntityOfPage: { "@id": url + "#webpage" },
      isPartOf: { "@id": base + "#website" },
      image: {
        "@type": "ImageObject",
        url: shareImage(base),
        width: 1200,
        height: 630
      }
    };
    if (Array.isArray(tags) && tags.length) node.keywords = tags.join(", ");
    var level = pick(article.level);
    if (level) node.articleSection = level;
    return node;
  }

  function mobileRomNode(rom, url, base) {
    var node = {
      "@type": "SoftwareApplication",
      "@id": url + "#software",
      name: rom.name,
      description: pick(rom.description),
      applicationCategory: "OperatingSystem",
      operatingSystem: "Android",
      url: url,
      isAccessibleForFree: true,
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD"
      }
    };
    if (rom.website) node.sameAs = rom.website;
    if (rom.license) node.license = rom.license;
    if (rom.android) node.softwareVersion = String(rom.android);
    if (rom.screenshots && rom.screenshots.length) {
      var shot = rom.screenshots[0];
      if (shot && shot.src) {
        node.screenshot = {
          "@type": "ImageObject",
          url: absUrl(base, shot.src),
          width: shot.width || undefined,
          height: shot.height || undefined
        };
      }
    }
    if (rom.features && rom.features.length) {
      node.keywords = rom.features.join(", ");
    }
    return node;
  }

  function mobileDeviceNode(device, url, base) {
    var node = {
      "@type": "Product",
      "@id": url + "#product",
      name: device.name,
      description: pick(device.description),
      url: url,
      category: "Smartphone",
      brand: {
        "@type": "Brand",
        name: device.brandName || device.vendor || ""
      }
    };
    if (device.image) {
      node.image = absUrl(base, device.image);
    }
    var specs = device.specs || {};
    var props = [];
    [
      ["SoC", specs.soc],
      ["RAM", specs.ram],
      ["Storage", specs.storage],
      ["Screen", specs.screen],
      ["Battery", specs.battery],
      ["OS", specs.os]
    ].forEach(function (entry) {
      if (entry[1]) {
        props.push({
          "@type": "PropertyValue",
          name: entry[0],
          value: String(entry[1])
        });
      }
    });
    if (props.length) node.additionalProperty = props;
    if (device.codename) node.model = device.codename;
    return node;
  }

  function mobileAppNode(app, url, base) {
    var category = LP.data.mobileAppCategory(app.categoryId);
    var node = {
      "@type": "SoftwareApplication",
      "@id": url + "#software",
      name: (lang() === "tr" && app.nameTr) || app.name,
      description: pick(app.summary),
      applicationCategory: category ? pick(category.name) : app.categoryId,
      operatingSystem: "Android",
      url: url,
      isAccessibleForFree: true,
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD"
      }
    };
    if (app.website) node.sameAs = app.website;
    if (app.source) node.softwareHelp = app.source;
    if (app.license) node.license = app.license;
    return node;
  }

  function listNode(items, base) {
    return {
      "@type": "ItemList",
      "@id": base + "#itemlist",
      numberOfItems: items.length,
      itemListElement: items.map(function (item, index) {
        return {
          "@type": "ListItem",
          position: index + 1,
          name: item.name,
          url: item.url
        };
      })
    };
  }

  function buildSchema(meta, page, url, base) {
    var code = lang();
    var graph = [websiteNode(base), organizationNode(base)];
    var title = (meta && meta.title) || siteName();
    var home = { name: siteName(), path: routePath("home", code) };

    if (page === "home") {
      graph.push(webPageNode("WebPage", meta, url, base));
      return { "@context": "https://schema.org", "@graph": graph };
    }

    if (page === "articles") {
      var articleItems = LP.data.sortedArticles().map(function (item) {
        return {
          name: pick(item.title),
          url: absUrl(base, LP.routes.href("article", item.id, code))
        };
      });
      graph.push(
        webPageNode("CollectionPage", meta, url, base, {
          breadcrumb: { "@id": base + "#breadcrumb" }
        }),
        listNode(articleItems, base),
        breadcrumb(
          [
            home,
            { name: safeT("nav.articles", "Article & Guides") }
          ],
          base
        )
      );
      return { "@context": "https://schema.org", "@graph": graph };
    }

    if (page === "article") {
      var article = LP.data.article(LP.param("id"));
      if (!article) {
        graph.push(webPageNode("WebPage", meta, url, base));
        return { "@context": "https://schema.org", "@graph": graph };
      }
      graph.push(
        webPageNode("WebPage", meta, url, base, {
          mainEntity: { "@id": url + "#article" },
          breadcrumb: { "@id": base + "#breadcrumb" }
        }),
        articleNode(article, url, base),
        breadcrumb(
          [
            home,
            {
              name: safeT("nav.articles", "Article & Guides"),
              path: routePath("articles", code)
            },
            { name: pick(article.title) }
          ],
          base
        )
      );
      return { "@context": "https://schema.org", "@graph": graph };
    }

    if (page === "about") {
      graph.push(
        webPageNode("AboutPage", meta, url, base),
        breadcrumb([home, { name: title }], base)
      );
      return { "@context": "https://schema.org", "@graph": graph };
    }

    if (page === "app") {
      var app = LP.data.app(LP.param("id"));
      if (!app) {
        graph.push(webPageNode("WebPage", meta, url, base));
        return { "@context": "https://schema.org", "@graph": graph };
      }
      var appCategory = LP.data.category(app.categoryId);
      graph.push(
        webPageNode("WebPage", meta, url, base, {
          mainEntity: { "@id": url + "#software" },
          breadcrumb: { "@id": base + "#breadcrumb" }
        }),
        appNode(app, url, base),
        breadcrumb(
          [
            home,
            { name: safeT("nav.categories", "Categories"), path: routePath("categories", code) },
            appCategory
              ? {
                  name: pick(appCategory.title),
                  path: LP.routes.href("category", appCategory.id, code)
                }
              : null,
            { name: app.name }
          ].filter(Boolean),
          base
        )
      );
      return { "@context": "https://schema.org", "@graph": graph };
    }

    if (page === "distro") {
      var distro = LP.data.distro(LP.param("id"));
      if (!distro) {
        graph.push(webPageNode("WebPage", meta, url, base));
        return { "@context": "https://schema.org", "@graph": graph };
      }
      graph.push(
        webPageNode("WebPage", meta, url, base, {
          mainEntity: { "@id": url + "#software" },
          breadcrumb: { "@id": base + "#breadcrumb" }
        }),
        distroNode(distro, url, base),
        breadcrumb(
          [
            home,
            { name: safeT("nav.distros", "Distributions"), path: routePath("distros", code) },
            { name: distro.name }
          ],
          base
        )
      );
      return { "@context": "https://schema.org", "@graph": graph };
    }

    if (page === "distroinstall") {
      var installDistro = LP.data.distro(LP.param("id"));
      var installGuide = LP.data.distroGuide(LP.param("id"));
      if (!installDistro || !installGuide) {
        graph.push(webPageNode("WebPage", meta, url, base));
        return { "@context": "https://schema.org", "@graph": graph };
      }
      var installTitle =
        code === "tr"
          ? installDistro.name + " Kurulum Rehberi"
          : installDistro.name + " Installation Guide";
      graph.push(
        webPageNode("WebPage", meta, url, base, {
          mainEntity: { "@id": url + "#article" },
          breadcrumb: { "@id": base + "#breadcrumb" }
        }),
        {
          "@type": "Article",
          "@id": url + "#article",
          headline: installTitle,
          description: pick(installGuide.summary),
          inLanguage: code,
          author: { "@id": base + "#organization" },
          publisher: { "@id": base + "#organization" },
          mainEntityOfPage: { "@id": url + "#webpage" },
          isPartOf: { "@id": base + "#website" },
          about: {
            "@type": "SoftwareApplication",
            name: installDistro.name,
            applicationCategory: "OperatingSystem",
            operatingSystem: "Linux"
          },
          image: {
            "@type": "ImageObject",
            url: shareImage(base),
            width: 1200,
            height: 630
          }
        },
        breadcrumb(
          [
            home,
            { name: safeT("nav.distros", "Distributions"), path: routePath("distros", code) },
            {
              name: installDistro.name,
              path: LP.routes.href("distro", installDistro.id, code)
            },
            { name: code === "tr" ? "Kurulum rehberi" : "Installation guide" }
          ],
          base
        )
      );
      return { "@context": "https://schema.org", "@graph": graph };
    }

    if (page === "distros") {
      var distroItems = (LP.data.distros || []).map(function (item) {
        return {
          name: item.name,
          url: absUrl(base, LP.routes.href("distro", item.id, code))
        };
      });
      graph.push(
        webPageNode("CollectionPage", meta, url, base, {
          breadcrumb: { "@id": base + "#breadcrumb" }
        }),
        listNode(distroItems, base),
        breadcrumb(
          [
            home,
            { name: safeT("nav.distros", "Distributions") }
          ],
          base
        )
      );
      return { "@context": "https://schema.org", "@graph": graph };
    }

    if (page === "apps") {
      var appItems = (LP.data.apps || []).map(function (item) {
        return {
          name: item.name,
          url: absUrl(base, LP.routes.href("app", item.id, code))
        };
      });
      graph.push(
        webPageNode("CollectionPage", meta, url, base, {
          breadcrumb: { "@id": base + "#breadcrumb" }
        }),
        listNode(appItems, base),
        breadcrumb(
          [
            home,
            { name: safeT("apps.title", "Apps") }
          ],
          base
        )
      );
      return { "@context": "https://schema.org", "@graph": graph };
    }

    if (page === "categories") {
      var categoryItems = (LP.data.categories || []).map(function (item) {
        return {
          name: pick(item.title),
          url: absUrl(base, LP.routes.href("category", item.id, code))
        };
      });
      graph.push(
        webPageNode("CollectionPage", meta, url, base, {
          breadcrumb: { "@id": base + "#breadcrumb" }
        }),
        listNode(categoryItems, base),
        breadcrumb(
          [
            home,
            { name: safeT("nav.categories", "Categories") }
          ],
          base
        )
      );
      return { "@context": "https://schema.org", "@graph": graph };
    }

    if (page === "category") {
      var category = LP.data.category(LP.param("k"));
      if (!category) {
        graph.push(webPageNode("WebPage", meta, url, base));
        return { "@context": "https://schema.org", "@graph": graph };
      }
      var categoryApps = LP.data.appsInCategory(category.id).map(function (item) {
        return {
          name: item.name,
          url: absUrl(base, LP.routes.href("app", item.id, code))
        };
      });
      graph.push(
        webPageNode("CollectionPage", meta, url, base, {
          breadcrumb: { "@id": base + "#breadcrumb" }
        }),
        listNode(categoryApps, base),
        breadcrumb(
          [
            home,
            { name: safeT("nav.categories", "Categories"), path: routePath("categories", code) },
            { name: pick(category.title) }
          ],
          base
        )
      );
      return { "@context": "https://schema.org", "@graph": graph };
    }

    if (page === "developers") {
      var people = (LP.data.developers || []).map(function (person) {
        return {
          "@type": "Person",
          name: person.name,
          jobTitle: pick(person.role) || safeT("developers.role", "")
        };
      });
      graph.push(
        webPageNode("CollectionPage", meta, url, base, {
          breadcrumb: { "@id": base + "#breadcrumb" },
          about: people
        }),
        breadcrumb(
          [
            home,
            { name: safeT("nav.developers", "Developers") }
          ],
          base
        )
      );
      return { "@context": "https://schema.org", "@graph": graph };
    }

    if (page === "search") {
      var searchPath = routePath("search", code);
      graph.push(
        webPageNode("SearchResultsPage", meta, url, base, {
          breadcrumb: { "@id": base + "#breadcrumb" },
          potentialAction: {
            "@type": "SearchAction",
            target: {
              "@type": "EntryPoint",
              urlTemplate: absUrl(base, searchPath) + "?q={search_term_string}"
            },
            "query-input": "required name=search_term_string"
          }
        }),
        breadcrumb(
          [
            home,
            { name: safeT("nav.search", "Find an App"), path: searchPath }
          ],
          base
        )
      );
      return { "@context": "https://schema.org", "@graph": graph };
    }

    if (page === "chooser") {
      graph.push(
        webPageNode("WebPage", meta, url, base, {
          breadcrumb: { "@id": base + "#breadcrumb" }
        }),
        breadcrumb(
          [
            home,
            { name: safeT("nav.chooser", "Choose Your Linux"), path: routePath("chooser", code) }
          ],
          base
        )
      );
      return { "@context": "https://schema.org", "@graph": graph };
    }

    if (page === "why") {
      var whyFaqItems = [];
      for (var whyFaqIndex = 1; whyFaqIndex <= 6; whyFaqIndex++) {
        var whyFaqQuestion = safeT("why.faq" + whyFaqIndex + "Q", "");
        var whyFaqAnswer = safeT("why.faq" + whyFaqIndex + "A", "");
        if (whyFaqQuestion && whyFaqAnswer) {
          whyFaqItems.push({
            "@type": "Question",
            name: whyFaqQuestion,
            acceptedAnswer: {
              "@type": "Answer",
              text: whyFaqAnswer
            }
          });
        }
      }
      graph.push(
        webPageNode("WebPage", meta, url, base, {
          breadcrumb: { "@id": base + "#breadcrumb" }
        }),
        breadcrumb(
          [
            home,
            { name: safeT("nav.why", "Why FOSS?"), path: routePath("why", code) }
          ],
          base
        )
      );
      if (whyFaqItems.length) {
        graph.push({
          "@type": "FAQPage",
          "@id": url + "#faq",
          mainEntity: whyFaqItems
        });
      }
      return { "@context": "https://schema.org", "@graph": graph };
    }

    if (page === "usecases") {
      var useCaseList = LP.data.useCases || [];
      graph.push(
        webPageNode("CollectionPage", meta, url, base, {
          breadcrumb: { "@id": base + "#breadcrumb" }
        }),
        listNode(
          useCaseList.map(function (item) {
            return {
              name: pick(item.title),
              url: absUrl(base, LP.routes.href("usecase", item.id, code))
            };
          }),
          base
        ),
        breadcrumb(
          [
            home,
            { name: safeT("nav.usecases", "Use Cases"), path: routePath("usecases", code) }
          ],
          base
        )
      );
      return { "@context": "https://schema.org", "@graph": graph };
    }

    if (page === "usecase") {
      var useCase = LP.data.useCase(LP.param("id"));
      if (!useCase) {
        graph.push(webPageNode("WebPage", meta, url, base));
        return { "@context": "https://schema.org", "@graph": graph };
      }
      var useCaseKeywords = [pick(useCase.title), pick(useCase.subtitle)];
      (useCase.distros || []).forEach(function (entry) {
        var distro = LP.data.distro(entry.id);
        if (distro && distro.name) useCaseKeywords.push(distro.name);
      });
      (useCase.apps || []).forEach(function (entry) {
        var app = LP.data.app(entry.id);
        if (app && app.name) useCaseKeywords.push(app.name);
      });
      graph.push(
        webPageNode("WebPage", meta, url, base, {
          mainEntity: { "@id": url + "#article" },
          breadcrumb: { "@id": base + "#breadcrumb" }
        }),
        {
          "@type": "Article",
          "@id": url + "#article",
          headline: pick(useCase.title),
          description: pick(useCase.summary),
          inLanguage: code,
          author: { "@id": base + "#organization" },
          publisher: { "@id": base + "#organization" },
          mainEntityOfPage: { "@id": url + "#webpage" },
          isPartOf: { "@id": base + "#website" },
          articleSection: safeT("uc.groups." + useCase.group, useCase.group),
          keywords: useCaseKeywords.join(", "),
          image: {
            "@type": "ImageObject",
            url: shareImage(base),
            width: 1200,
            height: 630
          }
        },
        breadcrumb(
          [
            home,
            {
              name: safeT("nav.usecases", "Use Cases"),
              path: routePath("usecases", code)
            },
            { name: pick(useCase.title) }
          ],
          base
        )
      );
      return { "@context": "https://schema.org", "@graph": graph };
    }

    if (page === "mobile") {
      graph.push(
        webPageNode("CollectionPage", meta, url, base, {
          breadcrumb: { "@id": base + "#breadcrumb" }
        }),
        listNode(
          (LP.data.mobileRoms || []).map(function (rom) {
            return {
              name: rom.name,
              url: absUrl(base, LP.routes.href("mobilerom", rom.id, code))
            };
          }),
          base
        ),
        breadcrumb(
          [home, { name: safeT("nav.mobile", "Mobile") }],
          base
        )
      );
      return { "@context": "https://schema.org", "@graph": graph };
    }

    if (page === "rominstall") {
      var installRom = LP.data.mobileRom(LP.param("id"));
      var installRomGuide = LP.data.romGuide(LP.param("id"));
      if (!installRom || !installRomGuide) {
        graph.push(webPageNode("WebPage", meta, url, base));
        return { "@context": "https://schema.org", "@graph": graph };
      }
      var romGuideTitle =
        code === "tr"
          ? installRom.name + " Kurulum Rehberi"
          : installRom.name + " Installation Guide";
      graph.push(
        webPageNode("WebPage", meta, url, base, {
          mainEntity: { "@id": url + "#article" },
          breadcrumb: { "@id": base + "#breadcrumb" }
        }),
        {
          "@type": "Article",
          "@id": url + "#article",
          headline: romGuideTitle,
          description: pick(installRomGuide.summary),
          inLanguage: code,
          author: { "@id": base + "#organization" },
          publisher: { "@id": base + "#organization" },
          mainEntityOfPage: { "@id": url + "#webpage" },
          isPartOf: { "@id": base + "#website" },
          about: {
            "@type": "SoftwareApplication",
            name: installRom.name,
            applicationCategory: "OperatingSystem",
            operatingSystem: "Android"
          },
          image: {
            "@type": "ImageObject",
            url: shareImage(base),
            width: 1200,
            height: 630
          }
        },
        breadcrumb(
          [
            home,
            { name: safeT("nav.mobile", "Mobile"), path: routePath("mobile", code) },
            {
              name: safeT("mobile.navRoms", "Custom ROMs"),
              path: routePath("mobileroms", code)
            },
            {
              name: installRom.name,
              path: LP.routes.href("mobilerom", installRom.id, code)
            },
            { name: code === "tr" ? "Kurulum rehberi" : "Installation guide" }
          ],
          base
        )
      );
      return { "@context": "https://schema.org", "@graph": graph };
    }

    if (page === "mobileroms") {
      graph.push(
        webPageNode("CollectionPage", meta, url, base, {
          breadcrumb: { "@id": base + "#breadcrumb" }
        }),
        listNode(
          (LP.data.mobileRoms || []).map(function (rom) {
            return {
              name: rom.name,
              url: absUrl(base, LP.routes.href("mobilerom", rom.id, code))
            };
          }),
          base
        ),
        breadcrumb(
          [
            home,
            { name: safeT("nav.mobile", "Mobile"), path: routePath("mobile", code) },
            { name: safeT("mobile.navRoms", "Custom ROMs") }
          ],
          base
        )
      );
      return { "@context": "https://schema.org", "@graph": graph };
    }

    if (page === "mobilerom") {
      var rom = LP.data.mobileRom(LP.param("id"));
      if (!rom) {
        graph.push(webPageNode("WebPage", meta, url, base));
        return { "@context": "https://schema.org", "@graph": graph };
      }
      graph.push(
        webPageNode("WebPage", meta, url, base, {
          mainEntity: { "@id": url + "#software" },
          breadcrumb: { "@id": base + "#breadcrumb" }
        }),
        mobileRomNode(rom, url, base),
        breadcrumb(
          [
            home,
            { name: safeT("nav.mobile", "Mobile"), path: routePath("mobile", code) },
            {
              name: safeT("mobile.navRoms", "Custom ROMs"),
              path: routePath("mobileroms", code)
            },
            { name: rom.name }
          ],
          base
        )
      );
      return { "@context": "https://schema.org", "@graph": graph };
    }

    if (page === "mobiledevices") {
      graph.push(
        webPageNode("CollectionPage", meta, url, base, {
          breadcrumb: { "@id": base + "#breadcrumb" }
        }),
        listNode(
          (LP.data.mobileDevices || []).map(function (device) {
            return {
              name: device.name,
              url: absUrl(base, LP.routes.href("mobiledevice", device.id, code))
            };
          }),
          base
        ),
        breadcrumb(
          [
            home,
            { name: safeT("nav.mobile", "Mobile"), path: routePath("mobile", code) },
            { name: safeT("mobile.navDevices", "Phones") }
          ],
          base
        )
      );
      return { "@context": "https://schema.org", "@graph": graph };
    }

    if (page === "mobiledevice") {
      var device = LP.data.mobileDevice(LP.param("id"));
      if (!device) {
        graph.push(webPageNode("WebPage", meta, url, base));
        return { "@context": "https://schema.org", "@graph": graph };
      }
      graph.push(
        webPageNode("WebPage", meta, url, base, {
          mainEntity: { "@id": url + "#product" },
          breadcrumb: { "@id": base + "#breadcrumb" }
        }),
        mobileDeviceNode(device, url, base),
        breadcrumb(
          [
            home,
            { name: safeT("nav.mobile", "Mobile"), path: routePath("mobile", code) },
            {
              name: safeT("mobile.navDevices", "Phones"),
              path: routePath("mobiledevices", code)
            },
            { name: device.name }
          ],
          base
        )
      );
      return { "@context": "https://schema.org", "@graph": graph };
    }

    if (page === "mobilechooser") {
      graph.push(
        webPageNode("WebPage", meta, url, base, {
          breadcrumb: { "@id": base + "#breadcrumb" }
        }),
        breadcrumb(
          [
            home,
            { name: safeT("nav.mobile", "Mobile"), path: routePath("mobile", code) },
            {
              name: safeT("nav.mobileChooser", "ROM Chooser"),
              path: routePath("mobilechooser", code)
            }
          ],
          base
        )
      );
      return { "@context": "https://schema.org", "@graph": graph };
    }

    if (page === "mobilecredits") {
      graph.push(
        webPageNode("WebPage", meta, url, base, {
          breadcrumb: { "@id": base + "#breadcrumb" }
        }),
        breadcrumb(
          [
            home,
            { name: safeT("nav.mobile", "Mobile"), path: routePath("mobile", code) },
            { name: safeT("mobile.creditsTitle", "Image credits") }
          ],
          base
        )
      );
      return { "@context": "https://schema.org", "@graph": graph };
    }

    if (page === "mobileapps") {
      graph.push(
        webPageNode("CollectionPage", meta, url, base, {
          breadcrumb: { "@id": base + "#breadcrumb" }
        }),
        listNode(
          (LP.data.mobileApps || []).map(function (app) {
            return {
              name: (code === "tr" && app.nameTr) || app.name,
              url: absUrl(base, LP.routes.href("mobileapp", app.id, code))
            };
          }),
          base
        ),
        breadcrumb(
          [
            home,
            { name: safeT("nav.mobile", "Mobile"), path: routePath("mobile", code) },
            { name: safeT("mobile.apps.title", "Mobile Apps") }
          ],
          base
        )
      );
      return { "@context": "https://schema.org", "@graph": graph };
    }

    if (page === "mobileapp") {
      var mobileApp = LP.data.mobileApp(LP.param("id"));
      if (!mobileApp) {
        graph.push(webPageNode("WebPage", meta, url, base));
        return { "@context": "https://schema.org", "@graph": graph };
      }
      graph.push(
        webPageNode("WebPage", meta, url, base, {
          mainEntity: { "@id": url + "#software" },
          breadcrumb: { "@id": base + "#breadcrumb" }
        }),
        mobileAppNode(mobileApp, url, base),
        breadcrumb(
          [
            home,
            { name: safeT("nav.mobile", "Mobile"), path: routePath("mobile", code) },
            {
              name: safeT("mobile.apps.title", "Mobile Apps"),
              path: routePath("mobileapps", code)
            },
            { name: (code === "tr" && mobileApp.nameTr) || mobileApp.name }
          ],
          base
        )
      );
      return { "@context": "https://schema.org", "@graph": graph };
    }

    graph.push(webPageNode("WebPage", meta, url, base));
    return { "@context": "https://schema.org", "@graph": graph };
  }

  function writeSchema(data) {
    try {
      var script =
        document.querySelector("script[data-page-schema]") ||
        document.getElementById("lp-dynamic-schema");
      if (!script) {
        script = document.createElement("script");
        script.type = "application/ld+json";
        script.id = "lp-dynamic-schema";
        document.head.appendChild(script);
      }
      script.textContent = JSON.stringify(data);
    } catch (_) {}
  }

  function apply(meta, page) {
    var base = runtimeBase();
    var code = lang();
    var indexable = isIndexable(page);
    var canonical = absUrl(base, routePath(page, code));
    var enCanonical = absUrl(base, routePath(page, "en"));
    var trCanonical = absUrl(base, routePath(page, "tr"));
    var image = shareImage(base);

    applyLanguageToUrl();

    var robots = document.querySelector('meta[name="robots"]');
    if (!robots) {
      robots = document.createElement("meta");
      robots.setAttribute("name", "robots");
      document.head.appendChild(robots);
    }
    robots.setAttribute("content", indexable ? ROBOTS_INDEX : ROBOTS_NOINDEX);

    setLink('link[rel="canonical"]', "canonical", canonical);
    setMeta('meta[property="og:url"]', canonical);
    setMeta(
      'meta[property="og:type"]',
      page === "app" ||
        page === "distro" ||
        page === "article" ||
        page === "mobilerom" ||
        page === "distroinstall" ||
        page === "rominstall" ||
        page === "usecase"
        ? "article"
        : "website"
    );
    setMeta('meta[property="og:locale"]', code === "en" ? "en_US" : "tr_TR");
    setMeta('meta[property="og:locale:alternate"]', code === "en" ? "tr_TR" : "en_US");
    setMeta('meta[property="og:image"]', image);
    setMeta('meta[property="og:image:width"]', "1200");
    setMeta('meta[property="og:image:height"]', "630");
    setMeta('meta[property="og:image:alt"]', shareImageAlt());
    setMeta('meta[name="twitter:image"]', image);
    setMeta('meta[name="twitter:image:alt"]', shareImageAlt());

    setLink('link[rel="alternate"][hreflang="tr"]', "alternate", trCanonical, "tr");
    setLink('link[rel="alternate"][hreflang="en"]', "alternate", enCanonical, "en");
    setLink(
      'link[rel="alternate"][hreflang="x-default"]',
      "alternate",
      enCanonical,
      "x-default"
    );

    if (page === "article") {
      var article = LP.data.article(LP.param("id"));
      if (article) {
        setMeta('meta[property="article:published_time"]', article.published);
        setMeta(
          'meta[property="article:modified_time"]',
          article.updated || article.published
        );
        setMeta('meta[property="article:section"]', pick(article.level));
        var articleTags = pick(article.tags);
        if (Array.isArray(articleTags) && articleTags.length) {
          setMeta('meta[property="article:tag"]', articleTags.join(", "));
        }
      }
    }

    writeSchema(buildSchema(meta, page, canonical, base));
  }

  return {
    apply: apply,
    base: runtimeBase,
    canonicalPath: cleanPath
  };
})();
