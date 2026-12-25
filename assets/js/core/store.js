window.LP = window.LP || {};

LP.data = (function () {
  "use strict";

  var categories = [];
  var apps = [];
  var developers = [];
  var distros = [];
  var articles = [];
  var flatpak = { popular: [], apps: [], alternatives: [] };
  var ui = {};
  var categoryIndex = {};
  var appIndex = {};
  var distroIndex = {};
  var articleIndex = {};
  var ready = false;

  function addCategories(list) {
    categories = categories.concat(list);
  }

  function addApps(list) {
    apps = apps.concat(list);
  }

  function addDevelopers(list) {
    developers = developers.concat(list);
  }

  function addDistros(list) {
    distros = distros.concat(list);
  }

  function addArticles(list) {
    articles = articles.concat(list || []);
  }

  function setFlatpak(data) {
    flatpak = data || { popular: [], apps: [], alternatives: [] };
    if (!flatpak.popular) flatpak.popular = [];
    if (!flatpak.apps) flatpak.apps = [];
    if (!flatpak.alternatives) flatpak.alternatives = [];
  }

  function setUi(dictionary) {
    ui = dictionary;
  }

  function init() {
    categoryIndex = {};
    appIndex = {};
    distroIndex = {};
    articleIndex = {};

    categories.forEach(function (category) {
      categoryIndex[category.id] = category;
    });

    apps.forEach(function (app) {
      appIndex[app.id] = app;
    });

    distros.forEach(function (distro) {
      distroIndex[distro.id] = distro;
    });

    articles.forEach(function (article) {
      articleIndex[article.id] = article;
    });

    categories.forEach(function (category) {
      category.appCount = apps.filter(function (app) {
        return app.categoryId === category.id;
      }).length;

      category.subcategories.forEach(function (sub) {
        sub.appCount = apps.filter(function (app) {
          return app.categoryId === category.id && app.subcategoryId === sub.id;
        }).length;
      });
    });

    ready = true;
  }

  function category(id) {
    return categoryIndex[id] || null;
  }

  function app(id) {
    return appIndex[id] || null;
  }

  function distro(id) {
    return distroIndex[id] || null;
  }

  function article(id) {
    return articleIndex[id] || null;
  }

  function sortedArticles() {
    return articles.slice().sort(function (a, b) {
      var pinnedA = a.pinned ? 1 : 0;
      var pinnedB = b.pinned ? 1 : 0;
      if (pinnedA !== pinnedB) return pinnedB - pinnedA;
      var orderA = typeof a.order === "number" ? a.order : 999;
      var orderB = typeof b.order === "number" ? b.order : 999;
      if (orderA !== orderB) return orderA - orderB;
      return String(b.published || "").localeCompare(String(a.published || ""));
    });
  }

  function pinnedArticles() {
    return sortedArticles().filter(function (article) {
      return Boolean(article.pinned);
    });
  }

  function appsInCategory(categoryId) {
    return apps.filter(function (item) {
      return item.categoryId === categoryId;
    });
  }

  function appsInSubcategory(categoryId, subcategoryId) {
    return apps.filter(function (item) {
      return (
        item.categoryId === categoryId &&
        item.subcategoryId === subcategoryId
      );
    });
  }

  function featured() {
    return LP.config.featured
      .map(function (id) {
        return app(id);
      })
      .filter(Boolean);
  }

  function related(target, limit) {
    return apps
      .filter(function (item) {
        return (
          item.categoryId === target.categoryId &&
          item.id !== target.id
        );
      })
      .slice(0, limit || 3);
  }

  function subcategory(categoryId, subcategoryId) {
    var parent = category(categoryId);
    if (!parent) return null;
    return (
      parent.subcategories.find(function (sub) {
        return sub.id === subcategoryId;
      }) || null
    );
  }

  return {
    addCategories: addCategories,
    addApps: addApps,
    addDevelopers: addDevelopers,
    addDistros: addDistros,
    addArticles: addArticles,
    setFlatpak: setFlatpak,
    setUi: setUi,
    init: init,
    get categories() {
      return categories;
    },
    get apps() {
      return apps;
    },
    get developers() {
      return developers;
    },
    get distros() {
      return distros;
    },
    get articles() {
      return articles;
    },
    get flatpak() {
      return flatpak;
    },
    get ui() {
      return ui;
    },
    get isReady() {
      return ready;
    },
    category: category,
    app: app,
    distro: distro,
    article: article,
    sortedArticles: sortedArticles,
    pinnedArticles: pinnedArticles,
    appsInCategory: appsInCategory,
    appsInSubcategory: appsInSubcategory,
    subcategory: subcategory,
    featured: featured,
    related: related,
    totalApps: function () {
      return apps.length;
    }
  };
})();
