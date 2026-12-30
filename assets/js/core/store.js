window.LP = window.LP || {};

LP.data = (function () {
  "use strict";

  var categories = [];
  var apps = [];
  var developers = [];
  var distros = [];
  var articles = [];
  var flatpak = { popular: [], apps: [], alternatives: [] };
  var mobileRoms = [];
  var mobileDevices = [];
  var mobileBrands = [];
  var mobileApps = [];
  var mobileAppCategories = [];
  var distroGuides = [];
  var romGuides = [];
  var useCases = [];
  var ui = {};
  var categoryIndex = {};
  var appIndex = {};
  var distroIndex = {};
  var articleIndex = {};
  var mobileRomIndex = {};
  var mobileDeviceIndex = {};
  var mobileBrandIndex = {};
  var mobileAppIndex = {};
  var mobileAppCategoryIndex = {};
  var distroGuideIndex = {};
  var romGuideIndex = {};
  var useCaseIndex = {};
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

  function extendUi(dictionary) {
    function merge(target, source) {
      if (!source || typeof source !== "object") return target;
      Object.keys(source).forEach(function (key) {
        var value = source[key];
        if (
          value &&
          typeof value === "object" &&
          !Array.isArray(value) &&
          target[key] &&
          typeof target[key] === "object" &&
          !Array.isArray(target[key])
        ) {
          merge(target[key], value);
        } else {
          target[key] = value;
        }
      });
      return target;
    }
    merge(ui, dictionary || {});
  }

  function addMobileRoms(list) {
    mobileRoms = mobileRoms.concat(list || []);
  }

  function addMobileDevices(list) {
    mobileDevices = mobileDevices.concat(list || []);
  }

  function addMobileBrands(list) {
    mobileBrands = mobileBrands.concat(list || []);
  }

  function addDistroGuides(list) {
    distroGuides = distroGuides.concat(list || []);
  }

  function addRomGuides(list) {
    romGuides = romGuides.concat(list || []);
  }

  function addUseCases(list) {
    useCases = useCases.concat(list || []);
  }

  function addMobileApps(list) {
    mobileApps = mobileApps.concat(list || []);
  }

  function addMobileAppCategories(list) {
    mobileAppCategories = mobileAppCategories.concat(list || []);
  }

  function init() {
    categoryIndex = {};
    appIndex = {};
    distroIndex = {};
    articleIndex = {};
    mobileRomIndex = {};
    mobileDeviceIndex = {};
    mobileBrandIndex = {};
    mobileAppIndex = {};
    mobileAppCategoryIndex = {};
    distroGuideIndex = {};
    romGuideIndex = {};
    useCaseIndex = {};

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

    distroGuides.forEach(function (guide) {
      distroGuideIndex[guide.id] = guide;
    });

    romGuides.forEach(function (guide) {
      romGuideIndex[guide.id] = guide;
    });

    useCases.forEach(function (item) {
      useCaseIndex[item.id] = item;
    });

    mobileRoms.forEach(function (rom) {
      rom.supportedDevices = [];
      mobileRomIndex[rom.id] = rom;
    });

    mobileBrands.forEach(function (brand) {
      brand.deviceCount = 0;
      mobileBrandIndex[brand.id] = brand;
    });

    mobileAppCategories.forEach(function (category) {
      category.appCount = 0;
      mobileAppCategoryIndex[category.id] = category;
    });

    mobileApps.forEach(function (app) {
      mobileAppIndex[app.id] = app;
      var category = mobileAppCategoryIndex[app.categoryId];
      if (category) category.appCount++;
    });

    mobileDevices.forEach(function (device) {
      mobileDeviceIndex[device.id] = device;
      device.support = Array.isArray(device.support) ? device.support : [];
      device.support = device.support
        .map(function (entry) {
          if (!entry || !entry.rom) return null;
          var rom = mobileRomIndex[entry.rom];
          if (!rom) return null;
          rom.supportedDevices.push({
            deviceId: device.id,
            status: entry.status || "unofficial"
          });
          return {
            rom: entry.rom,
            status: entry.status || "unofficial",
            note: entry.note || null
          };
        })
        .filter(Boolean);
      var brand = mobileBrandIndex[device.brandId];
      if (brand) {
        brand.deviceCount++;
        device.brandColor = brand.color || null;
        device.brandIcon = brand.icon || null;
      }
    });

    mobileRoms.forEach(function (rom) {
      var official = 0;
      var unofficial = 0;
      rom.supportedDevices.forEach(function (entry) {
        if (entry.status === "official") official++;
        else unofficial++;
      });
      rom.officialCount = official;
      rom.unofficialCount = unofficial;
      rom.deviceCount = rom.supportedDevices.length;
    });

    mobileBrands.sort(function (a, b) {
      if (b.deviceCount !== a.deviceCount) return b.deviceCount - a.deviceCount;
      return String(a.name).localeCompare(String(b.name));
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

  function mobileRom(id) {
    return mobileRomIndex[id] || null;
  }

  function distroGuide(id) {
    return distroGuideIndex[id] || null;
  }

  function romGuide(id) {
    return romGuideIndex[id] || null;
  }

  function useCase(id) {
    return useCaseIndex[id] || null;
  }

  function mobileDevice(id) {
    return mobileDeviceIndex[id] || null;
  }

  function mobileBrand(id) {
    return mobileBrandIndex[id] || null;
  }

  function mobileApp(id) {
    return mobileAppIndex[id] || null;
  }

  function mobileAppCategory(id) {
    return mobileAppCategoryIndex[id] || null;
  }

  function mobileAppsInCategory(categoryId) {
    return mobileApps.filter(function (app) {
      return app.categoryId === categoryId;
    });
  }

  function featuredMobileApps() {
    var list = mobileApps.filter(function (app) {
      return app.featured;
    });
    if (list.length >= 6) return list;
    var extra = mobileApps.filter(function (app) {
      return !app.featured;
    });
    return list.concat(extra.slice(0, 6 - list.length));
  }

  function mobileDevicesForRom(romId, status) {
    var rom = mobileRomIndex[romId];
    if (!rom) return [];
    return rom.supportedDevices
      .map(function (entry) {
        var device = mobileDeviceIndex[entry.deviceId];
        if (!device) return null;
        if (status && status !== "all" && entry.status !== status) return null;
        return device;
      })
      .filter(Boolean);
  }

  function mobileDevicesByBrand(brandId) {
    return mobileDevices.filter(function (device) {
      return device.brandId === brandId;
    });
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
    extendUi: extendUi,
    addMobileRoms: addMobileRoms,
    addMobileDevices: addMobileDevices,
    addMobileBrands: addMobileBrands,
    addMobileApps: addMobileApps,
    addMobileAppCategories: addMobileAppCategories,
    addDistroGuides: addDistroGuides,
    addRomGuides: addRomGuides,
    addUseCases: addUseCases,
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
    get mobileRoms() {
      return mobileRoms;
    },
    get mobileDevices() {
      return mobileDevices;
    },
    get mobileBrands() {
      return mobileBrands;
    },
    get mobileApps() {
      return mobileApps;
    },
    get mobileAppCategories() {
      return mobileAppCategories;
    },
    get distroGuides() {
      return distroGuides;
    },
    get romGuides() {
      return romGuides;
    },
    get useCases() {
      return useCases;
    },
    get isReady() {
      return ready;
    },
    category: category,
    app: app,
    distro: distro,
    article: article,
    mobileRom: mobileRom,
    mobileDevice: mobileDevice,
    mobileBrand: mobileBrand,
    mobileApp: mobileApp,
    mobileAppCategory: mobileAppCategory,
    mobileAppsInCategory: mobileAppsInCategory,
    featuredMobileApps: featuredMobileApps,
    distroGuide: distroGuide,
    romGuide: romGuide,
    useCase: useCase,
    mobileDevicesForRom: mobileDevicesForRom,
    mobileDevicesByBrand: mobileDevicesByBrand,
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
