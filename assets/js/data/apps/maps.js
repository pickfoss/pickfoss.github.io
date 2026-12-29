window.LP.data.addApps([
  {
    "id": "qgis",
    "categoryId": "maps",
    "subcategoryId": "gis",
    "name": "QGIS",
    "license": "GPL-2.0",
    "url": "https://qgis.org/",
    "tags": [
      "Coğrafi",
      "Harita",
      "GIS"
    ],
    "summary": {
      "tr": "Harita oluşturmak ve mekânsal verileri analiz etmek için kapsamlı coğrafi bilgi sistemi.",
      "en": "A comprehensive geographic information system for creating maps and analysing spatial data."
    },
    "description": {
      "tr": "QGIS; vektör ve raster verileri görüntüleyip düzenlemenize, katmanları sembolize etmenize ve mekânsal sorgular çalıştırmanıza olanak tanır. Eklentilerle hidroloji, ulaşım ve şehir planlama iş akışlarına genişletilebilir.",
      "en": "QGIS views and edits vector and raster data, styles layers, and runs spatial queries. Plugins extend it to hydrology, transport, and urban planning workflows."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install qgis",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install qgis",
        "hint": "dnf"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://qgis.org/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı uygulama menüsünden veya `qgis` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin; güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "qgis",
            "desc": "QGIS uygulamasını komut satırından başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app from your application menu or with the `qgis` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "qgis",
            "desc": "Launch QGIS from the command line"
          }
        ]
      }
    }
  },
  {
    "id": "gnome-maps",
    "categoryId": "maps",
    "subcategoryId": "navigation",
    "name": "GNOME Maps",
    "license": "GPL-3.0",
    "url": "https://apps.gnome.org/Maps/",
    "tags": [
      "Harita",
      "Navigasyon",
      "GNOME"
    ],
    "summary": {
      "tr": "GNOME masaüstü için sade harita ve yol tarifi uygulaması.",
      "en": "A simple map and directions app for the GNOME desktop."
    },
    "description": {
      "tr": "GNOME Maps, OpenStreetMap verilerini kullanan hafif bir harita uygulamasıdır. Adres arama, konum bulma, toplu taşıma ve yol tarifi sunar; çevrimdışı kullanım için bölge haritalarını indirebilirsiniz.",
      "en": "GNOME Maps is a lightweight map app powered by OpenStreetMap data. It offers address search, location lookup, public transport, and directions, and you can download regional maps for offline use."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install gnome-maps",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install gnome-maps",
        "hint": "dnf"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://apps.gnome.org/Maps/",
    "usage": {
      "tr": {
        "steps": [
          "GNOME Maps uygulamasını uygulama menüsünden veya `gnome-maps` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin ve güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "gnome-maps",
            "desc": "GNOME Maps uygulamasını komut satırından başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch GNOME Maps from your application menu or with the `gnome-maps` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "gnome-maps",
            "desc": "Launch GNOME Maps from the command line"
          }
        ]
      }
    }
  },
  {
    "id": "marble",
    "categoryId": "maps",
    "subcategoryId": "navigation",
    "name": "Marble",
    "license": "LGPL-2.1",
    "url": "https://apps.kde.org/marble/",
    "tags": [
      "Harita",
      "KDE",
      "Coğrafya"
    ],
    "summary": {
      "tr": "KDE'nin sanal dünya atlası ve harita görüntüleyicisi.",
      "en": "KDE's virtual globe and map viewer."
    },
    "description": {
      "tr": "Marble; harita, uydu görüntüsü, topografya ve gece gökyüzü katmanlarını tek pencerede gösterir. Rota hesaplama, yer işaretleri ve eklentilerle gezegen bilimi görselleri de sunar.",
      "en": "Marble displays map, satellite, topographic, and night-sky layers in one window. It includes route planning, bookmarks, and plugins for planetary science visualisation."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install marble",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install marble",
        "hint": "dnf"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://apps.kde.org/marble/",
    "usage": {
      "tr": {
        "steps": [
          "Marble uygulamasını uygulama menüsünden veya `marble` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin ve güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "marble",
            "desc": "Marble uygulamasını komut satırından başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Marble from your application menu or with the `marble` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "marble",
            "desc": "Launch Marble from the command line"
          }
        ]
      }
    }
  },
  {
    "id": "organic-maps",
    "categoryId": "maps",
    "subcategoryId": "navigation",
    "name": "Organic Maps",
    "license": "Apache-2.0",
    "url": "https://organicmaps.app/",
    "tags": [
      "Harita",
      "Çevrimdışı",
      "Gizlilik"
    ],
    "summary": {
      "tr": "İnternet bağlantısı olmadan çalışan, reklamsız ve gizlilik odaklı harita uygulaması.",
      "en": "A privacy-focused, ad-free map app that works without an internet connection."
    },
    "description": {
      "tr": "Organic Maps, OpenStreetMap tabanlı çevrimdışı haritalar, yürüyüş ve bisiklet rotaları ve yer işaretleri sunar. Takip veya reklam yapmaz; harita verilerini cihazda tutar.",
      "en": "Organic Maps offers offline OpenStreetMap-based maps, walking and cycling routes, and bookmarks. It has no tracking or ads and keeps map data on the device."
    },
    "install": [
      {
        "label": "Flatpak (Flathub)",
        "cmd": "flatpak install flathub app.organicmaps.desktop",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://organicmaps.app/",
    "usage": {
      "tr": {
        "steps": [
          "Organic Maps uygulamasını uygulama menüsünden veya `organic-maps` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin ve güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "organic-maps",
            "desc": "Organic Maps uygulamasını komut satırından başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Organic Maps from your application menu or with the `organic-maps` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "organic-maps",
            "desc": "Launch Organic Maps from the command line"
          }
        ]
      }
    }
  },
  {
    "id": "qmapshack",
    "categoryId": "maps",
    "subcategoryId": "navigation",
    "name": "QMapShack",
    "license": "GPL-3.0",
    "url": "https://github.com/Maproom/qmapshack",
    "tags": [
      "GPS",
      "Rota",
      "Harita"
    ],
    "summary": {
      "tr": "GPS kayıtlarını, rotaları ve haritaları yönetmek için güçlü masaüstü aracı.",
      "en": "A powerful desktop tool for managing GPS tracks, routes, and maps."
    },
    "description": {
      "tr": "QMapShack; Garmin ve diğer GPS cihazlarıyla çalışır, rotalar çizer, izleri düzenler ve çevrimdışı harita katmanlarını gösterir. Dağ yürüyüşü ve bisiklet planlaması için ayrıntılı bir araçtır.",
      "en": "QMapShack works with Garmin and other GPS devices, draws routes, edits tracks, and displays offline map layers. It is a detailed tool for hiking and cycling planning."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install qmapshack",
        "hint": "apt"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://github.com/Maproom/qmapshack",
    "usage": {
      "tr": {
        "steps": [
          "QMapShack uygulamasını uygulama menüsünden veya `qmapshack` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin ve güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "qmapshack",
            "desc": "QMapShack uygulamasını komut satırından başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch QMapShack from your application menu or with the `qmapshack` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "qmapshack",
            "desc": "Launch QMapShack from the command line"
          }
        ]
      }
    }
  },
  {
    "id": "viking",
    "categoryId": "maps",
    "subcategoryId": "navigation",
    "name": "Viking",
    "license": "GPL-2.0",
    "url": "https://viking.sf.net/",
    "tags": [
      "GPS",
      "İz",
      "Harita"
    ],
    "summary": {
      "tr": "GPS verilerini toplayan, düzenleyen ve harita üzerinde gösteren hafif uygulama.",
      "en": "A lightweight app for collecting, editing, and displaying GPS data on maps."
    },
    "description": {
      "tr": "Viking; GPS izlerini ve yer işaretlerini kaydeder, düzenler ve çevrimdışı harita katmanlarıyla birlikte gösterir. Yürüyüş ve gezi kayıtlarını görselleştirmek için sadedir.",
      "en": "Viking records and edits GPS tracks and waypoints and shows them alongside offline map layers. It is simple for visualising walks and trip logs."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install viking",
        "hint": "apt"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://viking.sf.net/",
    "usage": {
      "tr": {
        "steps": [
          "Viking uygulamasını uygulama menüsünden veya `viking` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin ve güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "viking",
            "desc": "Viking uygulamasını komut satırından başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Viking from your application menu or with the `viking` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "viking",
            "desc": "Launch Viking from the command line"
          }
        ]
      }
    }
  },
  {
    "id": "gpsprune",
    "categoryId": "maps",
    "subcategoryId": "navigation",
    "name": "GpsPrune",
    "license": "GPL-2.0",
    "url": "https://activityworkshop.net/software/gpsprune/",
    "tags": [
      "GPS",
      "İz",
      "Düzenleme"
    ],
    "summary": {
      "tr": "GPS izlerini görüntüleyip düzenlemek için Java tabanlı hafif araç.",
      "en": "A lightweight Java-based tool for viewing and editing GPS tracks."
    },
    "description": {
      "tr": "GpsPrune; GPX dosyalarını açar, iz noktalarını kırpar, birleştirir ve harita üzerinde gösterir. Fotoğraf konumlarını izlerle eşleştirme gibi pratik özellikleri vardır.",
      "en": "GpsPrune opens GPX files, trims and merges track points, and shows them on a map. It also has handy features such as matching photo locations to tracks."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install gpsprune",
        "hint": "apt"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://activityworkshop.net/software/gpsprune/",
    "usage": {
      "tr": {
        "steps": [
          "GpsPrune uygulamasını uygulama menüsünden veya `gpsprune` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin ve güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "gpsprune",
            "desc": "GpsPrune uygulamasını komut satırından başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch GpsPrune from your application menu or with the `gpsprune` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "gpsprune",
            "desc": "Launch GpsPrune from the command line"
          }
        ]
      }
    }
  },
  {
    "id": "gpxsee",
    "categoryId": "maps",
    "subcategoryId": "navigation",
    "name": "GPXSee",
    "license": "GPL-3.0",
    "url": "https://www.gpxsee.org/",
    "tags": [
      "GPX",
      "Harita",
      "Analiz"
    ],
    "summary": {
      "tr": "GPX ve diğer GPS kayıtlarını harita üzerinde incelemek için sade görüntüleyici.",
      "en": "A clean viewer for inspecting GPX and other GPS logs on a map."
    },
    "description": {
      "tr": "GPXSee; GPX, TCX ve KML dosyalarını açar, yükseklik profili ve hız grafikleri çıkarır. Çevrimdışı harita dosyalarıyla birlikte çalışır ve izleri karşılaştırmayı kolaylaştırır.",
      "en": "GPXSee opens GPX, TCX, and KML files and draws elevation profiles and speed graphs. It works with offline map files and makes comparing tracks easy."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install gpxsee",
        "hint": "apt"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://www.gpxsee.org/",
    "usage": {
      "tr": {
        "steps": [
          "GPXSee uygulamasını uygulama menüsünden veya `gpxsee` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin ve güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "gpxsee",
            "desc": "GPXSee uygulamasını komut satırından başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch GPXSee from your application menu or with the `gpxsee` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "gpxsee",
            "desc": "Launch GPXSee from the command line"
          }
        ]
      }
    }
  },
  {
    "id": "navit",
    "categoryId": "maps",
    "subcategoryId": "navigation",
    "name": "Navit",
    "license": "GPL-2.0",
    "url": "https://navit.sourceforge.net/",
    "tags": [
      "Navigasyon",
      "Araç",
      "Harita"
    ],
    "summary": {
      "tr": "Araç içi kullanım için çevrimdışı navigasyon yazılımı.",
      "en": "Offline navigation software designed for in-car use."
    },
    "description": {
      "tr": "Navit; OpenStreetMap tabanlı haritalarla sesli yol tarifi, hız bilgisi ve rota yeniden hesaplama sunar. Dokunmatik ekran ve düşük kaynaklı sistemler için hafif bir arayüze sahiptir.",
      "en": "Navit provides voice directions, speed information, and route recalculation with OpenStreetMap-based maps. Its interface stays lightweight for touchscreens and low-resource systems."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install navit",
        "hint": "apt"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://navit.sourceforge.net/",
    "usage": {
      "tr": {
        "steps": [
          "Navit uygulamasını uygulama menüsünden veya `navit` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin ve güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "navit",
            "desc": "Navit uygulamasını komut satırından başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Navit from your application menu or with the `navit` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "navit",
            "desc": "Launch Navit from the command line"
          }
        ]
      }
    }
  },
  {
    "id": "foxtrotgps",
    "categoryId": "maps",
    "subcategoryId": "navigation",
    "name": "FoxtrotGPS",
    "license": "GPL-2.0",
    "url": "https://www.foxtrotgps.org/",
    "tags": [
      "GPS",
      "Harita",
      "Saha"
    ],
    "summary": {
      "tr": "Dokunmatik ekran dostu, hafif GPS harita uygulaması.",
      "en": "A touch-friendly, lightweight GPS mapping app."
    },
    "description": {
      "tr": "FoxtrotGPS; GPS konumunu canlı olarak haritada gösterir, yer işaretleri ekler ve çevrimdışı harita dosyalarıyla çalışır. Küçük ekranlı cihazlarda saha kullanımı için tasarlanmıştır.",
      "en": "FoxtrotGPS shows live GPS position on a map, adds waypoints, and works with offline map files. It is designed for field use on small screens."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install foxtrotgps",
        "hint": "apt"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://www.foxtrotgps.org/",
    "usage": {
      "tr": {
        "steps": [
          "FoxtrotGPS uygulamasını uygulama menüsünden veya `foxtrotgps` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin ve güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "foxtrotgps",
            "desc": "FoxtrotGPS uygulamasını komut satırından başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch FoxtrotGPS from your application menu or with the `foxtrotgps` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "foxtrotgps",
            "desc": "Launch FoxtrotGPS from the command line"
          }
        ]
      }
    }
  },
  {
    "id": "pure-maps",
    "categoryId": "maps",
    "subcategoryId": "navigation",
    "name": "Pure Maps",
    "license": "GPL-3.0",
    "url": "https://github.com/rinigus/pure-maps",
    "tags": [
      "Harita",
      "Navigasyon",
      "Mobil"
    ],
    "summary": {
      "tr": "Linux telefonlar ve masaüstü için çoklu sağlayıcılı harita uygulaması.",
      "en": "A multi-provider map app for Linux phones and desktops."
    },
    "description": {
      "tr": "Pure Maps; OpenStreetMap ve diğer harita servislerini kullanarak arama, rota planlama ve navigasyon sunar. Çevrimdışı harita ve farklı sağlayıcılar arasında geçiş destekler.",
      "en": "Pure Maps uses OpenStreetMap and other map services to offer search, route planning, and navigation. It supports offline maps and switching between providers."
    },
    "install": [
      {
        "label": "Kaynak koddan",
        "cmd": "git clone https://github.com/rinigus/pure-maps.git",
        "hint": "source"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://github.com/rinigus/pure-maps",
    "usage": {
      "tr": {
        "steps": [
          "Pure Maps uygulamasını uygulama menüsünden veya `pure-maps` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin ve güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "pure-maps",
            "desc": "Pure Maps uygulamasını komut satırından başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Pure Maps from your application menu or with the `pure-maps` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "pure-maps",
            "desc": "Launch Pure Maps from the command line"
          }
        ]
      }
    }
  },
  {
    "id": "osmscout",
    "categoryId": "maps",
    "subcategoryId": "navigation",
    "name": "OSMScout",
    "license": "GPL-3.0",
    "url": "https://github.com/Framstag/libosmscout",
    "tags": [
      "Harita",
      "Çevrimdışı",
      "Geliştirici"
    ],
    "summary": {
      "tr": "Çevrimdışı OpenStreetMap verilerini göstermek için geliştirici kütüphanesi ve örnek uygulama.",
      "en": "A developer library and sample app for displaying offline OpenStreetMap data."
    },
    "description": {
      "tr": "OSMScout; OSM verilerini kendi biçimine dönüştürüp çevrimdışı harita oluşturmak için C++ kütüphaneleri ve örnek bir arayüz içerir. Kendi harita uygulamanızı geliştirmek için sağlam bir temeldir.",
      "en": "OSMScout includes C++ libraries and a sample interface for converting OSM data into offline maps. It is a solid base for building your own map application."
    },
    "install": [
      {
        "label": "Kaynak koddan",
        "cmd": "git clone https://github.com/Framstag/libosmscout.git",
        "hint": "source"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://github.com/Framstag/libosmscout",
    "usage": {
      "tr": {
        "steps": [
          "OSMScout uygulamasını uygulama menüsünden veya `osmscout` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin ve güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "osmscout",
            "desc": "OSMScout uygulamasını komut satırından başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch OSMScout from your application menu or with the `osmscout` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "osmscout",
            "desc": "Launch OSMScout from the command line"
          }
        ]
      }
    }
  },
  {
    "id": "gpsbabel",
    "categoryId": "maps",
    "subcategoryId": "navigation",
    "name": "GPSBabel",
    "license": "GPL-2.0",
    "url": "https://www.gpsbabel.org/",
    "tags": [
      "GPS",
      "Dönüştürme",
      "Komut satırı"
    ],
    "summary": {
      "tr": "GPS veri biçimleri arasında dönüşüm yapan klasik komut satırı aracı.",
      "en": "The classic command-line tool for converting between GPS data formats."
    },
    "description": {
      "tr": "GPSBabel; GPX, KML, TCX ve yüzlerce cihaz biçimi arasında iz ve yer işareti dönüştürür. Betiklerde toplu dönüştürme yapmak ve verileri başka araçlara hazırlamak için kullanılır.",
      "en": "GPSBabel converts tracks and waypoints between GPX, KML, TCX, and hundreds of device formats. It is used in scripts for batch conversion and for preparing data for other tools."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install gpsbabel",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install gpsbabel",
        "hint": "dnf"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://www.gpsbabel.org/",
    "usage": {
      "tr": {
        "steps": [
          "GPSBabel aracını kurulumdan sonra uçbirimde `gpsbabel` komutuyla çalıştırın.",
          "Seçenekleri görmek için `--help` çıktısını inceleyin ve gereken parametreleri kendi verinize göre uyarlayın."
        ],
        "tips": [
          {
            "cmd": "gpsbabel",
            "desc": "GPSBabel aracını komut satırından başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "After installation, run GPSBabel in a terminal with `gpsbabel`.",
          "Check `--help` for the available options and adapt the parameters to your own data."
        ],
        "tips": [
          {
            "cmd": "gpsbabel",
            "desc": "Launch GPSBabel from the command line"
          }
        ]
      }
    }
  },
  {
    "id": "grass-gis",
    "categoryId": "maps",
    "subcategoryId": "gis",
    "name": "GRASS GIS",
    "license": "GPL-2.0",
    "url": "https://grass.osgeo.org/",
    "tags": [
      "CBS",
      "Raster",
      "Analiz"
    ],
    "summary": {
      "tr": "Mekânsal modelleme ve raster analizde güçlü, köklü coğrafi bilgi sistemi.",
      "en": "A long-established GIS with strong spatial modelling and raster analysis."
    },
    "description": {
      "tr": "GRASS GIS; raster, vektör ve zaman serisi mekânsal verileri işlemek için yüzlerce modül sunar. Araştırmacılar ve haritacılar için topografya, hidroloji ve uzaktan algılama analizlerinde yaygındır.",
      "en": "GRASS GIS offers hundreds of modules for raster, vector, and time-series spatial data. It is widely used by researchers and cartographers for terrain, hydrology, and remote sensing analysis."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install grass",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install grass",
        "hint": "dnf"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://grass.osgeo.org/",
    "usage": {
      "tr": {
        "steps": [
          "GRASS GIS uygulamasını uygulama menüsünden veya `grass` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin ve güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "grass",
            "desc": "GRASS GIS uygulamasını komut satırından başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch GRASS GIS from your application menu or with the `grass` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "grass",
            "desc": "Launch GRASS GIS from the command line"
          }
        ]
      }
    }
  },
  {
    "id": "saga-gis",
    "categoryId": "maps",
    "subcategoryId": "gis",
    "name": "SAGA GIS",
    "license": "GPL-3.0",
    "url": "https://saga-gis.sourceforge.io/",
    "tags": [
      "CBS",
      "Topografya",
      "Analiz"
    ],
    "summary": {
      "tr": "Topografya ve yüzey analizlerine odaklanan açık kaynak CBS.",
      "en": "An open-source GIS focused on terrain and surface analysis."
    },
    "description": {
      "tr": "SAGA GIS; yükseklik modelleri, hidrolojik analiz, raster hesaplama ve görselleştirme araçları sunar. Jeomorfoloji ve çevre bilimleri çalışmalarında pratik bir masaüstü çözümdür.",
      "en": "SAGA GIS provides elevation models, hydrological analysis, raster calculation, and visualisation tools. It is a practical desktop option for geomorphology and environmental studies."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install saga",
        "hint": "apt"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://saga-gis.sourceforge.io/",
    "usage": {
      "tr": {
        "steps": [
          "SAGA GIS uygulamasını uygulama menüsünden veya `saga_gui` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin ve güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "saga_gui",
            "desc": "SAGA GIS uygulamasını komut satırından başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch SAGA GIS from your application menu or with the `saga_gui` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "saga_gui",
            "desc": "Launch SAGA GIS from the command line"
          }
        ]
      }
    }
  },
  {
    "id": "gdal",
    "categoryId": "maps",
    "subcategoryId": "gis",
    "name": "GDAL",
    "license": "MIT",
    "url": "https://gdal.org/",
    "tags": [
      "CBS",
      "Raster",
      "Kütüphane"
    ],
    "summary": {
      "tr": "Raster ve vektör coğrafi veri biçimlerini dönüştürmek için temel kütüphane ve komut seti.",
      "en": "The foundational library and command set for translating raster and vector geospatial formats."
    },
    "description": {
      "tr": "GDAL; 200'den fazla raster ve vektör biçimini okur, yazar ve dönüştürür. QGIS, MapServer ve birçok CBS aracı arka planda GDAL kullanır; komut satırı araçları toplu işler için idealdir.",
      "en": "GDAL reads, writes, and converts more than 200 raster and vector formats. QGIS, MapServer, and many GIS tools rely on it, and its command-line utilities are ideal for batch jobs."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install gdal-bin",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install gdal",
        "hint": "dnf"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://gdal.org/",
    "usage": {
      "tr": {
        "steps": [
          "GDAL aracını kurulumdan sonra uçbirimde `gdalinfo --version` komutuyla çalıştırın.",
          "Seçenekleri görmek için `--help` çıktısını inceleyin ve gereken parametreleri kendi verinize göre uyarlayın."
        ],
        "tips": [
          {
            "cmd": "gdalinfo --version",
            "desc": "GDAL aracını komut satırından başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "After installation, run GDAL in a terminal with `gdalinfo --version`.",
          "Check `--help` for the available options and adapt the parameters to your own data."
        ],
        "tips": [
          {
            "cmd": "gdalinfo --version",
            "desc": "Launch GDAL from the command line"
          }
        ]
      }
    }
  },
  {
    "id": "proj",
    "categoryId": "maps",
    "subcategoryId": "gis",
    "name": "PROJ",
    "license": "MIT",
    "url": "https://proj.org/",
    "tags": [
      "Koordinat",
      "Dönüşüm",
      "Kütüphane"
    ],
    "summary": {
      "tr": "Koordinat sistemleri ve harita projeksiyonları arasında dönüşüm yapan kütüphane.",
      "en": "A library for transforming coordinates between reference systems and map projections."
    },
    "description": {
      "tr": "PROJ; yüzlerce koordinat referans sistemi arasında dönüşüm yapar ve harita projeksiyonlarını hesaplar. CBS yazılımlarının doğru konumlandırma yapmasını sağlayan temel bileşendir.",
      "en": "PROJ transforms coordinates between hundreds of reference systems and computes map projections. It is the core component that lets GIS software place data accurately."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install proj-bin",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install proj",
        "hint": "dnf"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://proj.org/",
    "usage": {
      "tr": {
        "steps": [
          "PROJ aracını kurulumdan sonra uçbirimde `projinfo --version` komutuyla çalıştırın.",
          "Seçenekleri görmek için `--help` çıktısını inceleyin ve gereken parametreleri kendi verinize göre uyarlayın."
        ],
        "tips": [
          {
            "cmd": "projinfo --version",
            "desc": "PROJ aracını komut satırından başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "After installation, run PROJ in a terminal with `projinfo --version`.",
          "Check `--help` for the available options and adapt the parameters to your own data."
        ],
        "tips": [
          {
            "cmd": "projinfo --version",
            "desc": "Launch PROJ from the command line"
          }
        ]
      }
    }
  },
  {
    "id": "geos",
    "categoryId": "maps",
    "subcategoryId": "gis",
    "name": "GEOS",
    "license": "LGPL-2.1",
    "url": "https://libgeos.org/",
    "tags": [
      "Geometri",
      "Kütüphane",
      "Analiz"
    ],
    "summary": {
      "tr": "Düzlemsel geometri işlemleri ve mekânsal analiz için C++ kütüphanesi.",
      "en": "A C++ library for planar geometry operations and spatial analysis."
    },
    "description": {
      "tr": "GEOS; kesişim, birleşim, tampon ve basitleştirme gibi geometri işlemlerini hızlı ve doğru biçimde yapar. PostGIS ve birçok CBS aracı mekânsal hesaplamalar için GEOS'u kullanır.",
      "en": "GEOS performs geometry operations such as intersection, union, buffer, and simplification quickly and accurately. PostGIS and many GIS tools use GEOS for spatial calculations."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install geos-bin",
        "hint": "apt"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://libgeos.org/",
    "usage": {
      "tr": {
        "steps": [
          "GEOS aracını kurulumdan sonra uçbirimde `geosop --version` komutuyla çalıştırın.",
          "Seçenekleri görmek için `--help` çıktısını inceleyin ve gereken parametreleri kendi verinize göre uyarlayın."
        ],
        "tips": [
          {
            "cmd": "geosop --version",
            "desc": "GEOS aracını komut satırından başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "After installation, run GEOS in a terminal with `geosop --version`.",
          "Check `--help` for the available options and adapt the parameters to your own data."
        ],
        "tips": [
          {
            "cmd": "geosop --version",
            "desc": "Launch GEOS from the command line"
          }
        ]
      }
    }
  },
  {
    "id": "postgis",
    "categoryId": "maps",
    "subcategoryId": "gis",
    "name": "PostGIS",
    "license": "GPL-2.0",
    "url": "https://postgis.net/",
    "tags": [
      "Veritabanı",
      "PostgreSQL",
      "Mekânsal"
    ],
    "summary": {
      "tr": "PostgreSQL'e mekânsal veri türleri ve coğrafi sorgular ekleyen eklenti.",
      "en": "An extension that adds spatial data types and geographic queries to PostgreSQL."
    },
    "description": {
      "tr": "PostGIS; PostgreSQL veritabanına nokta, çizgi ve poligon verileri ekleyip indeksli mekânsal sorgular çalıştırmanızı sağlar. Web harita servisleri ve büyük CBS projelerinin arka ucudur.",
      "en": "PostGIS adds point, line, and polygon data to PostgreSQL and lets you run indexed spatial queries. It is the backend of web map services and large GIS projects."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install postgresql-postgis",
        "hint": "apt"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://postgis.net/",
    "usage": {
      "tr": {
        "steps": [
          "PostGIS aracını kurulumdan sonra uçbirimde `psql` komutuyla çalıştırın.",
          "Seçenekleri görmek için `--help` çıktısını inceleyin ve gereken parametreleri kendi verinize göre uyarlayın."
        ],
        "tips": [
          {
            "cmd": "psql",
            "desc": "PostGIS aracını komut satırından başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "After installation, run PostGIS in a terminal with `psql`.",
          "Check `--help` for the available options and adapt the parameters to your own data."
        ],
        "tips": [
          {
            "cmd": "psql",
            "desc": "Launch PostGIS from the command line"
          }
        ]
      }
    }
  },
  {
    "id": "mapserver",
    "categoryId": "maps",
    "subcategoryId": "gis",
    "name": "MapServer",
    "license": "MIT",
    "url": "https://mapserver.org/",
    "tags": [
      "Web harita",
      "WMS",
      "Sunucu"
    ],
    "summary": {
      "tr": "Harita verilerini standart protokollerle yayınlayan classik web harita sunucusu.",
      "en": "A classic web map server that publishes map data over standard protocols."
    },
    "description": {
      "tr": "MapServer; WMS, WFS ve Tile servisleri olarak vektör ve raster verileri yayınlar. CGI veya FastCGI olarak çalışır ve düşük kaynakla güvenilir harita servisleri kurmayı sağlar.",
      "en": "MapServer publishes vector and raster data as WMS, WFS, and tile services. It runs via CGI or FastCGI and makes reliable map services possible with modest resources."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install cgi-mapserver",
        "hint": "apt"
      }
    ],
    "type": "Web",
    "docsUrl": "https://mapserver.org/",
    "usage": {
      "tr": {
        "steps": [
          "MapServer servisini kurduktan sonra tarayıcınızdan ilgili adresi ve portu açın.",
          "İlk kurulum sihirbazını izleyip yönetici hesabınızı oluşturun, ardından ayarları kendi ortamınıza göre düzenleyin."
        ],
        "tips": [
          {
            "cmd": "mapserv -v",
            "desc": "MapServer servisini başlatmak için kullanılan komut"
          }
        ]
      },
      "en": {
        "steps": [
          "After installing MapServer, open the relevant address and port in your browser.",
          "Follow the first-run wizard, create the administrator account, and adjust the settings for your environment."
        ],
        "tips": [
          {
            "cmd": "mapserv -v",
            "desc": "Command used to start the MapServer service"
          }
        ]
      }
    }
  },
  {
    "id": "geoserver",
    "categoryId": "maps",
    "subcategoryId": "gis",
    "name": "GeoServer",
    "license": "GPL-2.0",
    "url": "https://geoserver.org/",
    "tags": [
      "Web harita",
      "WMS",
      "Yönetim"
    ],
    "summary": {
      "tr": "OGC standartlarında harita ve veri paylaşımı için Java tabanlı sunucu.",
      "en": "A Java-based server for sharing maps and data through OGC standards."
    },
    "description": {
      "tr": "GeoServer; QGIS veya PostGIS'teki katmanları web servisine dönüştürmek için görsel bir yönetim arayüzü sunar. WMS, WFS, WCS ve REST API desteğiyle kurumsal harita servislerinde kullanılır.",
      "en": "GeoServer provides a graphical admin interface for turning QGIS or PostGIS layers into web services. It supports WMS, WFS, WCS, and a REST API for institutional map services."
    },
    "install": [
      {
        "label": "Docker",
        "cmd": "docker run -d -p 8080:8080 --name geoserver docker.osgeo.org/geoserver:stable",
        "hint": "docker"
      }
    ],
    "type": "Web",
    "docsUrl": "https://geoserver.org/",
    "usage": {
      "tr": {
        "steps": [
          "GeoServer servisini kurduktan sonra tarayıcınızdan ilgili adresi ve portu açın.",
          "İlk kurulum sihirbazını izleyip yönetici hesabınızı oluşturun, ardından ayarları kendi ortamınıza göre düzenleyin."
        ],
        "tips": [
          {
            "cmd": "geoserver",
            "desc": "GeoServer servisini başlatmak için kullanılan komut"
          }
        ]
      },
      "en": {
        "steps": [
          "After installing GeoServer, open the relevant address and port in your browser.",
          "Follow the first-run wizard, create the administrator account, and adjust the settings for your environment."
        ],
        "tips": [
          {
            "cmd": "geoserver",
            "desc": "Command used to start the GeoServer service"
          }
        ]
      }
    }
  },
  {
    "id": "maplibre-gl-js",
    "categoryId": "maps",
    "subcategoryId": "gis",
    "name": "MapLibre GL JS",
    "license": "BSD-3-Clause",
    "url": "https://maplibre.org/",
    "tags": [
      "Web harita",
      "JavaScript",
      "Vektör"
    ],
    "summary": {
      "tr": "Vektör haritaları donanım hızlandırmalı olarak çizen açık kaynak JavaScript kütüphanesi.",
      "en": "An open-source JavaScript library that renders vector maps with hardware acceleration."
    },
    "description": {
      "tr": "MapLibre GL JS, Mapbox GL JS'nin topluluk çatısı altında devam eden çatalıdır. Vektör döşemeleri, 3B görünüm ve özel stilleri tarayıcıda akıcı biçimde gösterir.",
      "en": "MapLibre GL JS is the community fork of Mapbox GL JS. It displays vector tiles, 3D views, and custom styles smoothly in the browser."
    },
    "install": [
      {
        "label": "npm",
        "cmd": "npm install maplibre-gl",
        "hint": "script",
        "note": {
          "tr": "Web projenize bağımlılık olarak ekler.",
          "en": "Adds it as a dependency to your web project."
        }
      }
    ],
    "type": "Web",
    "docsUrl": "https://maplibre.org/",
    "usage": {
      "tr": {
        "steps": [
          "MapLibre GL JS servisini kurduktan sonra tarayıcınızdan ilgili adresi ve portu açın.",
          "İlk kurulum sihirbazını izleyip yönetici hesabınızı oluşturun, ardından ayarları kendi ortamınıza göre düzenleyin."
        ],
        "tips": [
          {
            "cmd": "npm",
            "desc": "MapLibre GL JS servisini başlatmak için kullanılan komut"
          }
        ]
      },
      "en": {
        "steps": [
          "After installing MapLibre GL JS, open the relevant address and port in your browser.",
          "Follow the first-run wizard, create the administrator account, and adjust the settings for your environment."
        ],
        "tips": [
          {
            "cmd": "npm",
            "desc": "Command used to start the MapLibre GL JS service"
          }
        ]
      }
    }
  },
  {
    "id": "leaflet",
    "categoryId": "maps",
    "subcategoryId": "gis",
    "name": "Leaflet",
    "license": "BSD-2-Clause",
    "url": "https://leafletjs.com/",
    "tags": [
      "Web harita",
      "JavaScript",
      "Hafif"
    ],
    "summary": {
      "tr": "Hafif ve mobil uyumlu etkileşimli haritalar için açık kaynak JavaScript kütüphanesi.",
      "en": "An open-source JavaScript library for lightweight, mobile-friendly interactive maps."
    },
    "description": {
      "tr": "Leaflet; küçük boyutuna rağmen işaretçi, katman, çokgen ve popup gibi zengin harita bileşenleri sunar. Eklenti ekosistemiyle basit web haritalarından karmaşık panolara kadar geniş kullanım alanı vardır.",
      "en": "Despite its small size, Leaflet offers rich map components such as markers, layers, polygons, and popups. Its plugin ecosystem covers everything from simple web maps to complex dashboards."
    },
    "install": [
      {
        "label": "npm",
        "cmd": "npm install leaflet",
        "hint": "script",
        "note": {
          "tr": "Web projenize bağımlılık olarak ekler.",
          "en": "Adds it as a dependency to your web project."
        }
      }
    ],
    "type": "Web",
    "docsUrl": "https://leafletjs.com/",
    "usage": {
      "tr": {
        "steps": [
          "Leaflet servisini kurduktan sonra tarayıcınızdan ilgili adresi ve portu açın.",
          "İlk kurulum sihirbazını izleyip yönetici hesabınızı oluşturun, ardından ayarları kendi ortamınıza göre düzenleyin."
        ],
        "tips": [
          {
            "cmd": "npm",
            "desc": "Leaflet servisini başlatmak için kullanılan komut"
          }
        ]
      },
      "en": {
        "steps": [
          "After installing Leaflet, open the relevant address and port in your browser.",
          "Follow the first-run wizard, create the administrator account, and adjust the settings for your environment."
        ],
        "tips": [
          {
            "cmd": "npm",
            "desc": "Command used to start the Leaflet service"
          }
        ]
      }
    }
  },
  {
    "id": "openlayers",
    "categoryId": "maps",
    "subcategoryId": "gis",
    "name": "OpenLayers",
    "license": "BSD-2-Clause",
    "url": "https://openlayers.org/",
    "tags": [
      "Web harita",
      "JavaScript",
      "Gelişmiş"
    ],
    "summary": {
      "tr": "Karmaşık web harita uygulamaları için kapsamlı JavaScript kütüphanesi.",
      "en": "A comprehensive JavaScript library for complex web mapping applications."
    },
    "description": {
      "tr": "OpenLayers; vektör, raster ve döşeme katmanlarını, projeksiyon dönüşümlerini ve çizim araçlarını güçlü bir API ile birleştirir. Kurumsal CBS portallarında yaygın olarak kullanılır.",
      "en": "OpenLayers combines vector, raster, and tile layers, projection transforms, and drawing tools behind a powerful API. It is widely used in institutional GIS portals."
    },
    "install": [
      {
        "label": "npm",
        "cmd": "npm install ol",
        "hint": "script",
        "note": {
          "tr": "Web projenize bağımlılık olarak ekler.",
          "en": "Adds it as a dependency to your web project."
        }
      }
    ],
    "type": "Web",
    "docsUrl": "https://openlayers.org/",
    "usage": {
      "tr": {
        "steps": [
          "OpenLayers servisini kurduktan sonra tarayıcınızdan ilgili adresi ve portu açın.",
          "İlk kurulum sihirbazını izleyip yönetici hesabınızı oluşturun, ardından ayarları kendi ortamınıza göre düzenleyin."
        ],
        "tips": [
          {
            "cmd": "npm",
            "desc": "OpenLayers servisini başlatmak için kullanılan komut"
          }
        ]
      },
      "en": {
        "steps": [
          "After installing OpenLayers, open the relevant address and port in your browser.",
          "Follow the first-run wizard, create the administrator account, and adjust the settings for your environment."
        ],
        "tips": [
          {
            "cmd": "npm",
            "desc": "Command used to start the OpenLayers service"
          }
        ]
      }
    }
  },
  {
    "id": "osrm",
    "categoryId": "maps",
    "subcategoryId": "gis",
    "name": "OSRM",
    "license": "BSD-2-Clause",
    "url": "https://project-osrm.org/",
    "tags": [
      "Rota",
      "OpenStreetMap",
      "API"
    ],
    "summary": {
      "tr": "OpenStreetMap verileriyle hızlı rota hesaplayan yüksek performanslı motor.",
      "en": "A high-performance routing engine that calculates routes from OpenStreetMap data."
    },
    "description": {
      "tr": "OSRM; araç, bisiklet ve yürüyüş profilleri için saniyeler içinde rota, mesafe ve süre hesaplar. HTTP API'si sayesinde kendi navigasyon veya lojistik uygulamanıza bağlanabilir.",
      "en": "OSRM calculates routes, distances, and durations in seconds for car, bicycle, and foot profiles. Its HTTP API can plug into your own navigation or logistics application."
    },
    "install": [
      {
        "label": "Docker",
        "cmd": "docker run --rm -t -v \"$PWD\":/data osrm/osrm-backend osrm-extract -p /opt/car.lua /data/map.osm.pbf",
        "hint": "docker",
        "note": {
          "tr": "Önce indirdiğiniz map.osm.pbf dosyasını bulunduğunuz klasöre koyun; ardından osrm-partition ve osrm-customize adımlarını çalıştırın.",
          "en": "Put the map.osm.pbf file you downloaded in the current folder, then run the osrm-partition and osrm-customize steps."
        }
      }
    ],
    "type": "CLI",
    "docsUrl": "https://project-osrm.org/",
    "usage": {
      "tr": {
        "steps": [
          "OSRM aracını kurulumdan sonra uçbirimde `osrm-routed` komutuyla çalıştırın.",
          "Seçenekleri görmek için `--help` çıktısını inceleyin ve gereken parametreleri kendi verinize göre uyarlayın."
        ],
        "tips": [
          {
            "cmd": "osrm-routed",
            "desc": "OSRM aracını komut satırından başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "After installation, run OSRM in a terminal with `osrm-routed`.",
          "Check `--help` for the available options and adapt the parameters to your own data."
        ],
        "tips": [
          {
            "cmd": "osrm-routed",
            "desc": "Launch OSRM from the command line"
          }
        ]
      }
    }
  },
  {
    "id": "nominatim",
    "categoryId": "maps",
    "subcategoryId": "gis",
    "name": "Nominatim",
    "license": "GPL-2.0",
    "url": "https://nominatim.org/",
    "tags": [
      "Geocoding",
      "Adres",
      "OpenStreetMap"
    ],
    "summary": {
      "tr": "OpenStreetMap verileriyle adres ve yer adı arayan geocoding servisi.",
      "en": "A geocoding service that searches addresses and place names using OpenStreetMap data."
    },
    "description": {
      "tr": "Nominatim; özgür bir harita üzerinde adres arama ve ters geocoding yapar. Kendi sunucunuzda barındırarak API kullanım sınırı ve gizlilik sorunu olmadan konum çözümlemesi yapabilirsiniz.",
      "en": "Nominatim provides forward and reverse geocoding on an open map. Self-hosting lets you resolve locations without API limits or privacy concerns."
    },
    "install": [
      {
        "label": "Docker",
        "cmd": "docker run -d -p 8080:8080 --name nominatim mediagis/nominatim:4.4",
        "hint": "docker",
        "note": {
          "tr": "İlk çalıştırmada bölge verisi indirilir; büyük veri kümeleri için zaman ve disk alanı gerekir.",
          "en": "The first run downloads regional data; large datasets need time and disk space."
        }
      }
    ],
    "type": "Web",
    "docsUrl": "https://nominatim.org/",
    "usage": {
      "tr": {
        "steps": [
          "Nominatim servisini kurduktan sonra tarayıcınızdan ilgili adresi ve portu açın.",
          "İlk kurulum sihirbazını izleyip yönetici hesabınızı oluşturun, ardından ayarları kendi ortamınıza göre düzenleyin."
        ],
        "tips": [
          {
            "cmd": "nominatim",
            "desc": "Nominatim servisini başlatmak için kullanılan komut"
          }
        ]
      },
      "en": {
        "steps": [
          "After installing Nominatim, open the relevant address and port in your browser.",
          "Follow the first-run wizard, create the administrator account, and adjust the settings for your environment."
        ],
        "tips": [
          {
            "cmd": "nominatim",
            "desc": "Command used to start the Nominatim service"
          }
        ]
      }
    }
  },
  {
    "id": "josm",
    "categoryId": "maps",
    "subcategoryId": "osm",
    "name": "JOSM",
    "license": "GPL-2.0",
    "url": "https://josm.openstreetmap.de/",
    "tags": [
      "OpenStreetMap",
      "Editör",
      "Java"
    ],
    "summary": {
      "tr": "OpenStreetMap düzenleme için güçlü masaüstü editörü.",
      "en": "A powerful desktop editor for OpenStreetMap."
    },
    "description": {
      "tr": "JOSM; harita verilerini katmanlar, eklentiler ve zengin çizim araçlarıyla düzenlemenizi sağlar. Toplu veri yükleme, ilişki düzenleme ve derinlemesine doğrulama gerektiren OSM çalışmaları için standarttır.",
      "en": "JOSM lets you edit map data with layers, plugins, and rich drawing tools. It is the standard for OSM work that needs bulk uploads, relation editing, and deep validation."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install josm",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install josm",
        "hint": "dnf"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://josm.openstreetmap.de/",
    "usage": {
      "tr": {
        "steps": [
          "JOSM uygulamasını uygulama menüsünden veya `josm` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin ve güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "josm",
            "desc": "JOSM uygulamasını komut satırından başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch JOSM from your application menu or with the `josm` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "josm",
            "desc": "Launch JOSM from the command line"
          }
        ]
      }
    }
  },
  {
    "id": "merkaartor",
    "categoryId": "maps",
    "subcategoryId": "osm",
    "name": "Merkaartor",
    "license": "GPL-2.0",
    "url": "https://merkaartor.be/",
    "tags": [
      "OpenStreetMap",
      "Editör",
      "Qt"
    ],
    "summary": {
      "tr": "Qt tabanlı, sade bir OpenStreetMap masaüstü editörü.",
      "en": "A clean Qt-based OpenStreetMap desktop editor."
    },
    "description": {
      "tr": "Merkaartor; OSM verilerini harita üzerinde düzenlemek için anlaşılır araçlar sunar. Küçük ve orta ölçekli harita düzeltmelerinde hızlı, görsel bir akış sağlar.",
      "en": "Merkaartor offers approachable tools for editing OSM data on a map. It provides a fast, visual workflow for small and medium mapping fixes."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install merkaartor",
        "hint": "apt"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://merkaartor.be/",
    "usage": {
      "tr": {
        "steps": [
          "Merkaartor uygulamasını uygulama menüsünden veya `merkaartor` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin ve güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "merkaartor",
            "desc": "Merkaartor uygulamasını komut satırından başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Merkaartor from your application menu or with the `merkaartor` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "merkaartor",
            "desc": "Launch Merkaartor from the command line"
          }
        ]
      }
    }
  },
  {
    "id": "id-editor",
    "categoryId": "maps",
    "subcategoryId": "osm",
    "name": "iD Editor",
    "license": "ISC",
    "url": "https://github.com/openstreetmap/iD",
    "tags": [
      "OpenStreetMap",
      "Editör",
      "Tarayıcı"
    ],
    "summary": {
      "tr": "Tarayıcıda çalışan, OpenStreetMap'in resmi sadeliğindeki harita editörü.",
      "en": "The browser-based map editor behind OpenStreetMap's default editing experience."
    },
    "description": {
      "tr": "iD; tarayıcıda açılan, öğrenmesi kolay bir OSM editörüdür. Yeni başlayanlar için rehber niteliğindeki arayüzü ve OpenStreetMap.org üzerindeki doğrudan entegrasyonuyla öne çıkar.",
      "en": "iD is an easy-to-learn OSM editor that runs in the browser. Its guided interface and direct integration with OpenStreetMap.org make it especially friendly for newcomers."
    },
    "install": [
      {
        "label": "Kaynak koddan",
        "cmd": "git clone https://github.com/openstreetmap/iD.git",
        "hint": "source"
      }
    ],
    "type": "Web",
    "docsUrl": "https://github.com/openstreetmap/iD",
    "usage": {
      "tr": {
        "steps": [
          "iD Editor servisini kurduktan sonra tarayıcınızdan ilgili adresi ve portu açın.",
          "İlk kurulum sihirbazını izleyip yönetici hesabınızı oluşturun, ardından ayarları kendi ortamınıza göre düzenleyin."
        ],
        "tips": [
          {
            "cmd": "npm",
            "desc": "iD Editor servisini başlatmak için kullanılan komut"
          }
        ]
      },
      "en": {
        "steps": [
          "After installing iD Editor, open the relevant address and port in your browser.",
          "Follow the first-run wizard, create the administrator account, and adjust the settings for your environment."
        ],
        "tips": [
          {
            "cmd": "npm",
            "desc": "Command used to start the iD Editor service"
          }
        ]
      }
    }
  },
  {
    "id": "osmium-tool",
    "categoryId": "maps",
    "subcategoryId": "osm",
    "name": "Osmium Tool",
    "license": "GPL-2.0",
    "url": "https://osmcode.org/osmium-tool/",
    "tags": [
      "OpenStreetMap",
      "Veri",
      "Komut satırı"
    ],
    "summary": {
      "tr": "OSM veri dosyalarını işlemek için hızlı komut satırı araç seti.",
      "en": "A fast command-line toolset for processing OSM data files."
    },
    "description": {
      "tr": "Osmium; .osm.pbf ve .osm dosyalarını filtreler, keser, birleştirir ve biçim dönüştürür. Büyük OSM veri kümelerinde bölge çıkarmak veya özel etiketleri ayıklamak için yüksek performans sunar.",
      "en": "Osmium filters, crops, merges, and converts .osm.pbf and .osm files. It offers high performance for extracting regions or specific tags from large OSM datasets."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install osmium-tool",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install osmium-tool",
        "hint": "dnf"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://osmcode.org/osmium-tool/",
    "usage": {
      "tr": {
        "steps": [
          "Osmium Tool aracını kurulumdan sonra uçbirimde `osmium --version` komutuyla çalıştırın.",
          "Seçenekleri görmek için `--help` çıktısını inceleyin ve gereken parametreleri kendi verinize göre uyarlayın."
        ],
        "tips": [
          {
            "cmd": "osmium --version",
            "desc": "Osmium Tool aracını komut satırından başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "After installation, run Osmium Tool in a terminal with `osmium --version`.",
          "Check `--help` for the available options and adapt the parameters to your own data."
        ],
        "tips": [
          {
            "cmd": "osmium --version",
            "desc": "Launch Osmium Tool from the command line"
          }
        ]
      }
    }
  },
  {
    "id": "osm2pgsql",
    "categoryId": "maps",
    "subcategoryId": "osm",
    "name": "osm2pgsql",
    "license": "GPL-2.0",
    "url": "https://osm2pgsql.org/",
    "tags": [
      "OpenStreetMap",
      "PostGIS",
      "Veri"
    ],
    "summary": {
      "tr": "OpenStreetMap verilerini PostGIS veritabanına aktaran klasik araç.",
      "en": "The classic tool for importing OpenStreetMap data into a PostGIS database."
    },
    "description": {
      "tr": "osm2pgsql; OSM verilerini PostgreSQL/PostGIS tablolarına yükler ve web harita servisleri için hazır hale getirir. Farklı şema seçenekleriyle küçük projelerden ülke ölçeğine kadar kullanılır.",
      "en": "osm2pgsql imports OSM data into PostgreSQL/PostGIS tables and prepares it for web map services. Its schema options scale from small projects to country-level datasets."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install osm2pgsql",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install osm2pgsql",
        "hint": "dnf"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://osm2pgsql.org/",
    "usage": {
      "tr": {
        "steps": [
          "osm2pgsql aracını kurulumdan sonra uçbirimde `osm2pgsql --version` komutuyla çalıştırın.",
          "Seçenekleri görmek için `--help` çıktısını inceleyin ve gereken parametreleri kendi verinize göre uyarlayın."
        ],
        "tips": [
          {
            "cmd": "osm2pgsql --version",
            "desc": "osm2pgsql aracını komut satırından başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "After installation, run osm2pgsql in a terminal with `osm2pgsql --version`.",
          "Check `--help` for the available options and adapt the parameters to your own data."
        ],
        "tips": [
          {
            "cmd": "osm2pgsql --version",
            "desc": "Launch osm2pgsql from the command line"
          }
        ]
      }
    }
  },
  {
    "id": "overpass-turbo",
    "categoryId": "maps",
    "subcategoryId": "osm",
    "name": "Overpass Turbo",
    "license": "MIT",
    "url": "https://overpass-turbo.eu/",
    "tags": [
      "Overpass",
      "Sorgu",
      "Harita"
    ],
    "summary": {
      "tr": "OpenStreetMap verilerini sorgulamak ve haritada görmek için web aracı.",
      "en": "A web tool for querying OpenStreetMap data and viewing the results on a map."
    },
    "description": {
      "tr": "Overpass Turbo; Overpass API sorgularını yazarak belirli etiketlere sahip yolları, binaları veya yerleri bulmanızı sağlar. Sonuçları haritada gösterir ve verileri dışa aktarabilirsiniz.",
      "en": "Overpass Turbo lets you write Overpass API queries to find roads, buildings, or places with specific tags. It shows results on a map and lets you export the data."
    },
    "install": [
      {
        "label": "Kaynak koddan",
        "cmd": "git clone https://github.com/tyrasd/overpass-turbo.git",
        "hint": "source"
      }
    ],
    "type": "Web",
    "docsUrl": "https://overpass-turbo.eu/",
    "usage": {
      "tr": {
        "steps": [
          "Overpass Turbo servisini kurduktan sonra tarayıcınızdan ilgili adresi ve portu açın.",
          "İlk kurulum sihirbazını izleyip yönetici hesabınızı oluşturun, ardından ayarları kendi ortamınıza göre düzenleyin."
        ],
        "tips": [
          {
            "cmd": "npm",
            "desc": "Overpass Turbo servisini başlatmak için kullanılan komut"
          }
        ]
      },
      "en": {
        "steps": [
          "After installing Overpass Turbo, open the relevant address and port in your browser.",
          "Follow the first-run wizard, create the administrator account, and adjust the settings for your environment."
        ],
        "tips": [
          {
            "cmd": "npm",
            "desc": "Command used to start the Overpass Turbo service"
          }
        ]
      }
    }
  },
  {
    "id": "maputnik",
    "categoryId": "maps",
    "subcategoryId": "osm",
    "name": "Maputnik",
    "license": "MIT",
    "url": "https://maputnik.github.io/",
    "tags": [
      "Harita stili",
      "Editör",
      "MapLibre"
    ],
    "summary": {
      "tr": "MapLibre ve Mapbox stillerini görsel olarak düzenlemek için açık kaynak editör.",
      "en": "An open-source visual editor for MapLibre and Mapbox styles."
    },
    "description": {
      "tr": "Maputnik; harita stillerini katmanlar, renkler ve yazı tipleri düzeyinde düzenlemenizi sağlar. Özellikle kendi vektör harita görünümünüzü tasarlarken hızlı geri bildirim verir.",
      "en": "Maputnik lets you edit map styles at the layer, colour, and typography level. It gives quick feedback when designing your own vector map look."
    },
    "install": [
      {
        "label": "Kaynak koddan",
        "cmd": "git clone https://github.com/maplibre/maputnik.git",
        "hint": "source"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://maputnik.github.io/",
    "usage": {
      "tr": {
        "steps": [
          "Maputnik uygulamasını uygulama menüsünden veya `npm` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin ve güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "npm",
            "desc": "Maputnik uygulamasını komut satırından başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Maputnik from your application menu or with the `npm` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "npm",
            "desc": "Launch Maputnik from the command line"
          }
        ]
      }
    }
  },
  {
    "id": "openstreetmap-website",
    "categoryId": "maps",
    "subcategoryId": "osm",
    "name": "OpenStreetMap Website",
    "license": "GPL-2.0",
    "url": "https://github.com/openstreetmap/openstreetmap-website",
    "tags": [
      "OpenStreetMap",
      "Sunucu",
      "Topluluk"
    ],
    "summary": {
      "tr": "OpenStreetMap'in web sitesi ve API'sinin açık kaynak kodu.",
      "en": "The open-source code behind the OpenStreetMap website and API."
    },
    "description": {
      "tr": "OpenStreetMap Website; harita görüntüleme, kullanıcı hesapları ve düzenleme akışını içeren tam yığındır. Kendi topluluk harita platformunuzu kurmak veya OSM altyapısını incelemek için kullanılır.",
      "en": "OpenStreetMap Website is the full stack that includes map viewing, user accounts, and the editing flow. It is used to build community mapping platforms or study the OSM infrastructure."
    },
    "install": [
      {
        "label": "Kaynak koddan",
        "cmd": "git clone https://github.com/openstreetmap/openstreetmap-website.git",
        "hint": "source"
      }
    ],
    "type": "Web",
    "docsUrl": "https://github.com/openstreetmap/openstreetmap-website",
    "usage": {
      "tr": {
        "steps": [
          "OpenStreetMap Website servisini kurduktan sonra tarayıcınızdan ilgili adresi ve portu açın.",
          "İlk kurulum sihirbazını izleyip yönetici hesabınızı oluşturun, ardından ayarları kendi ortamınıza göre düzenleyin."
        ],
        "tips": [
          {
            "cmd": "rails server",
            "desc": "OpenStreetMap Website servisini başlatmak için kullanılan komut"
          }
        ]
      },
      "en": {
        "steps": [
          "After installing OpenStreetMap Website, open the relevant address and port in your browser.",
          "Follow the first-run wizard, create the administrator account, and adjust the settings for your environment."
        ],
        "tips": [
          {
            "cmd": "rails server",
            "desc": "Command used to start the OpenStreetMap Website service"
          }
        ]
      }
    }
  },
  {
    "id": "vespucci",
    "categoryId": "maps",
    "subcategoryId": "osm",
    "name": "Vespucci",
    "license": "Apache-2.0",
    "url": "https://vespucci.io/",
    "tags": [
      "OpenStreetMap",
      "Android",
      "Saha"
    ],
    "summary": {
      "tr": "Android cihazlarda OpenStreetMap düzenlemek için kapsamlı editör.",
      "en": "A comprehensive OpenStreetMap editor for Android devices."
    },
    "description": {
      "tr": "Vespucci; sahada harita verisi eklemek ve düzeltmek için dokunmatik ekran dostu araçlar sunar. Çevrimdışı veri desteği, uyarı kontrolleri ve JOSM tarzı gelişmiş düzenleme seçenekleri vardır.",
      "en": "Vespucci offers touch-friendly tools for adding and fixing map data in the field. It includes offline data support, validation checks, and advanced JOSM-style editing."
    },
    "install": [
      {
        "label": "Android (F-Droid)",
        "cmd": "adb install -r Vespucci.apk",
        "hint": "script",
        "note": {
          "tr": "APK dosyasını F-Droid uygulamasından veya f-droid.org üzerindeki Vespucci sayfasından indirin.",
          "en": "Download the APK from the F-Droid app or the Vespucci page on f-droid.org."
        }
      }
    ],
    "type": "GUI",
    "docsUrl": "https://vespucci.io/",
    "usage": {
      "tr": {
        "steps": [
          "Vespucci uygulamasını uygulama menüsünden veya `adb` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin ve güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "adb",
            "desc": "Vespucci uygulamasını komut satırından başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Vespucci from your application menu or with the `adb` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "adb",
            "desc": "Launch Vespucci from the command line"
          }
        ]
      }
    }
  },
  {
    "id": "streetcomplete",
    "categoryId": "maps",
    "subcategoryId": "osm",
    "name": "StreetComplete",
    "license": "GPL-3.0",
    "url": "https://streetcomplete.app/",
    "tags": [
      "OpenStreetMap",
      "Android",
      "Saha"
    ],
    "summary": {
      "tr": "Haritadaki eksik bilgileri basit sorularla tamamlamanızı sağlayan Android uygulaması.",
      "en": "An Android app that fills missing map details through simple questions."
    },
    "description": {
      "tr": "StreetComplete; yakınınızdaki dükkanlar, yollar ve erişilebilirlik bilgileri için tek dokunuşla yanıtlanan görevler sunar. OSM'ye katkı vermeyi oyunlaştırılmış, öğrenmesi kolay bir deneyime dönüştürür.",
      "en": "StreetComplete presents nearby shops, roads, and accessibility details as one-tap quests. It turns contributing to OSM into a gamified, easy-to-learn experience."
    },
    "install": [
      {
        "label": "Android (F-Droid)",
        "cmd": "adb install -r StreetComplete.apk",
        "hint": "script",
        "note": {
          "tr": "APK dosyasını F-Droid uygulamasından veya f-droid.org üzerindeki StreetComplete sayfasından indirin.",
          "en": "Download the APK from the F-Droid app or the StreetComplete page on f-droid.org."
        }
      }
    ],
    "type": "GUI",
    "docsUrl": "https://streetcomplete.app/",
    "usage": {
      "tr": {
        "steps": [
          "StreetComplete uygulamasını uygulama menüsünden veya `adb` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin ve güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "adb",
            "desc": "StreetComplete uygulamasını komut satırından başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch StreetComplete from your application menu or with the `adb` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "adb",
            "desc": "Launch StreetComplete from the command line"
          }
        ]
      }
    }
  },
  {
    "id": "gpsd",
    "categoryId": "maps",
    "subcategoryId": "navigation",
    "name": "gpsd",
    "license": "BSD-2-Clause",
    "url": "https://gpsd.gitlab.io/gpsd/",
    "tags": [
      "GPS",
      "Alıcı",
      "Servis"
    ],
    "summary": {
      "tr": "GPS alıcılarından gelen konum verilerini diğer uygulamalara sunan arka plan servisi.",
      "en": "A background service that shares location data from GPS receivers with other applications."
    },
    "description": {
      "tr": "gpsd, seri veya USB GPS alıcılarını okuyup tek bir TCP portu üzerinden NMEA verisi sunar. Harita, navigasyon ve zaman senkronizasyonu uygulamaları bu servisten yararlanır.",
      "en": "gpsd reads serial or USB GPS receivers and serves NMEA data on a single TCP port. Mapping, navigation and time-sync applications can use the service."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install gpsd gpsd-clients",
        "hint": "apt"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://gpsd.gitlab.io/gpsd/gpsd.html",
    "usage": {
      "tr": {
        "steps": [
          "`sudo systemctl enable --now gpsd` komutuyla servisi başlatın.",
          "`cgps` komutuyla alınan konum ve uydu bilgisini terminalde izleyin."
        ],
        "tips": [
          {
            "cmd": "cgps",
            "desc": "GPS verisini görüntüler"
          }
        ]
      },
      "en": {
        "steps": [
          "Start the service with `sudo systemctl enable --now gpsd`.",
          "Use `cgps` to watch the received location and satellite data in the terminal."
        ],
        "tips": [
          {
            "cmd": "cgps",
            "desc": "Display GPS data"
          }
        ]
      }
    }
  },
  {
    "id": "gpscorrelate",
    "categoryId": "maps",
    "subcategoryId": "osm",
    "name": "GPSCorrelate",
    "license": "GPL-2.0-or-later",
    "url": "https://github.com/freefoote/gpscorrelate",
    "tags": [
      "Geotag",
      "EXIF",
      "GPS"
    ],
    "summary": {
      "tr": "GPX iz kayıtlarını kullanarak fotoğraflara konum bilgisi ekleyen araç.",
      "en": "A tool that adds location information to photos using GPX track logs."
    },
    "description": {
      "tr": "GPSCorrelate, fotoğrafların çekim zamanını GPX izindeki noktalarla eşleştirerek EXIF konum verisi yazar. Saat farkını düzeltme ve toplu işlem desteği sunar.",
      "en": "GPSCorrelate matches photo timestamps with points in a GPX track and writes EXIF location data. It supports clock offset correction and batch processing."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install gpscorrelate",
        "hint": "apt"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://github.com/freefoote/gpscorrelate",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı açın ve fotoğrafları içe aktarın.",
          "GPX iz dosyasını seçip saat farkını ayarladıktan sonra eşleştirmeyi çalıştırın."
        ],
        "tips": [
          {
            "cmd": "gpscorrelate --help",
            "desc": "Komut satırı seçeneklerini gösterir"
          }
        ]
      },
      "en": {
        "steps": [
          "Open the app and import the photos.",
          "Choose the GPX track file, set any clock offset and run the correlation."
        ],
        "tips": [
          {
            "cmd": "gpscorrelate --help",
            "desc": "Show command-line options"
          }
        ]
      }
    }
  },
  {
    "id": "geographiclib-tools",
    "categoryId": "maps",
    "subcategoryId": "gis",
    "name": "GeographicLib",
    "license": "MIT",
    "url": "https://geographiclib.sourceforge.io/",
    "tags": [
      "Jeodezi",
      "Koordine",
      "CLI"
    ],
    "summary": {
      "tr": "Jeodezik hesaplamalar ve koordinat dönüşümleri için komut satırı araçları.",
      "en": "Command-line tools for geodesic calculations and coordinate transformations."
    },
    "description": {
      "tr": "GeographicLib araçları; mesafe ve azimut hesaplama, jeodezik koordinat dönüşümü, alan ölçümü ve manyetik alan hesaplamaları sunar. Haritacılık ve coğrafi veri işleme için kullanılır.",
      "en": "GeographicLib tools compute distances and azimuths, transform geodesic coordinates, measure areas and calculate magnetic fields. They are used in surveying and geospatial processing."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install geographiclib-tools",
        "hint": "apt"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://geographiclib.sourceforge.io/C++/doc/utilities.html",
    "usage": {
      "tr": {
        "steps": [
          "`GeodSolve` komutuyla iki nokta arasındaki jeodezik mesafeyi hesaplayın.",
          "Diğer araçlar için `ls /usr/bin/GeographicLib*` yerine komut listesine bakın."
        ],
        "tips": [
          {
            "cmd": "GeodSolve --help",
            "desc": "Jeodezik çözüm aracının seçeneklerini gösterir"
          }
        ]
      },
      "en": {
        "steps": [
          "Use `GeodSolve` to calculate the geodesic distance between two points.",
          "Check the utility list for other tools in the package."
        ],
        "tips": [
          {
            "cmd": "GeodSolve --help",
            "desc": "Show options for the geodesic solver"
          }
        ]
      }
    }
  },
  {
    "id": "kgeotag",
    "categoryId": "maps",
    "subcategoryId": "osm",
    "name": "KGeoTag",
    "license": "GPL-2.0-or-later",
    "url": "https://apps.kde.org/kgeotag/",
    "tags": [
      "Geotag",
      "Fotoğraf",
      "KDE"
    ],
    "summary": {
      "tr": "Fotoğrafları GPS kayıtları ve harita üzerinden konumlandıran KDE uygulaması.",
      "en": "A KDE application for geotagging photos using GPS tracks and a map view."
    },
    "description": {
      "tr": "KGeoTag; GPX izlerini fotoğraflarla eşleştirerek konum etiketleri ekler. Harita üzerinde konumları görsel olarak doğrulama ve toplu düzenleme sunar.",
      "en": "KGeoTag pairs GPX tracks with photos and writes location tags. It lets you verify positions visually on a map and edit them in bulk."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install kgeotag",
        "hint": "apt"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://docs.kde.org/stable5/en/kgeotag/kgeotag/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı açın ve fotoğraflarınızla GPX iz dosyasını yükleyin.",
          "Harita üzerinde eşleşmeleri kontrol edip konum etiketlerini uygulayın."
        ],
        "tips": [
          {
            "cmd": "kgeotag",
            "desc": "Uygulamayı terminalden başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Open the app and load your photos with the GPX track file.",
          "Review matches on the map and apply the location tags."
        ],
        "tips": [
          {
            "cmd": "kgeotag",
            "desc": "Launch the app from a terminal"
          }
        ]
      }
    }
  },
  {
    "id": "openrouteservice",
    "categoryId": "maps",
    "subcategoryId": "gis",
    "name": "openrouteservice",
    "license": "GPL-3.0-only",
    "url": "https://openrouteservice.org/",
    "tags": [
      "Rota",
      "API",
      "Navigasyon"
    ],
    "summary": {
      "tr": "Yürüyüş, bisiklet ve araç rotaları hesaplayan açık kaynak rota servisi.",
      "en": "An open-source routing service that calculates walking, cycling and driving routes."
    },
    "description": {
      "tr": "openrouteservice; OpenStreetMap tabanlı rota hesaplama, izokron analizi ve çok modlu ulaşım için REST API sunar. Docker ile kendi sunucunuzda çalıştırılabilir.",
      "en": "openrouteservice provides a REST API for OpenStreetMap-based routing, isochrone analysis and multi-modal transport. It can run on your own server with Docker."
    },
    "install": [
      {
        "label": "Docker",
        "cmd": "docker run -d --name ors -p 8080:8080 -p 8082:8082 openrouteservice/openrouteservice:latest",
        "hint": "docker"
      }
    ],
    "type": "Web",
    "docsUrl": "https://openrouteservice.org/dev/#/api-docs",
    "usage": {
      "tr": {
        "steps": [
          "Docker komutuyla servisi başlatın.",
          "Tarayıcıdan http://localhost:8082/ors/v2/health adresini açarak servisi kontrol edin."
        ],
        "tips": [
          {
            "cmd": "curl http://localhost:8082/ors/v2/health",
            "desc": "Servis sağlık durumunu sorgular"
          }
        ]
      },
      "en": {
        "steps": [
          "Start the service with the Docker command.",
          "Check the service by opening http://localhost:8082/ors/v2/health in a browser."
        ],
        "tips": [
          {
            "cmd": "curl http://localhost:8082/ors/v2/health",
            "desc": "Query service health"
          }
        ]
      }
    }
  },
  {
    "id": "valhalla",
    "categoryId": "maps",
    "subcategoryId": "gis",
    "name": "Valhalla",
    "license": "MIT",
    "url": "https://valhalla.github.io/valhalla/",
    "tags": [
      "Rota",
      "Navigasyon",
      "Yüksek performans"
    ],
    "summary": {
      "tr": "Çok modlu rota hesaplama ve navigasyon talimatları üreten yüksek performanslı motor.",
      "en": "A high-performance engine for multi-modal routing and navigation instructions."
    },
    "description": {
      "tr": "Valhalla; araç, bisiklet, yaya ve toplu taşıma profilleriyle rota hesaplar ve adım adım yönlendirme talimatları üretir. Açık kaynak ve yüksek performanslıdır.",
      "en": "Valhalla calculates routes for driving, cycling, walking and public transport, producing turn-by-turn guidance. It is open source and high performance."
    },
    "install": [
      {
        "label": "Docker",
        "cmd": "docker run -d --name valhalla -p 8002:8002 valhalla/valhalla:latest",
        "hint": "docker"
      }
    ],
    "type": "Web",
    "docsUrl": "https://valhalla.github.io/valhalla/api/",
    "usage": {
      "tr": {
        "steps": [
          "Docker komutuyla Valhalla servisini başlatın.",
          "8002 portundaki HTTP API'sine rota istekleri gönderin."
        ],
        "tips": [
          {
            "cmd": "docker logs valhalla",
            "desc": "Servis günlüklerini gösterir"
          }
        ]
      },
      "en": {
        "steps": [
          "Start the Valhalla service with the Docker command.",
          "Send routing requests to the HTTP API on port 8002."
        ],
        "tips": [
          {
            "cmd": "docker logs valhalla",
            "desc": "Show service logs"
          }
        ]
      }
    }
  },
  {
    "id": "meteo",
    "categoryId": "maps",
    "subcategoryId": "navigation",
    "name": "Meteo",
    "icon": "com.gitlab.bitseater.meteo.desktop",
    "license": "GPL-3.0-or-later",
    "url": "https://gitlab.com/bitseater/meteo",
    "tags": [
      "Haritalar ve Coğrafi Veri",
      "Navigasyon ve Harita Görüntüleyiciler",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Veriler ve haritalarla sonraki saatlerin ve günlerin hava durumu tahminlerini öğrenin",
      "en": "Know the forecast of the next hours and days with data and maps"
    },
    "description": {
      "tr": "Diğer özellikler: Metrik, imparatorluk veya İngiliz ölçü birimleri desteği Hava durumu bilgilerini harika haritalarda görün",
      "en": "Other features: Choose your units from metric, imperial or british systems Watch awesome maps with weather information"
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub com.gitlab.bitseater.meteo.desktop",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://gitlab.com/bitseater/meteo",
    "usage": {
      "tr": {
        "steps": [
          "Meteo uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run com.gitlab.bitseater.meteo.desktop",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update com.gitlab.bitseater.meteo.desktop",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Meteo from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run com.gitlab.bitseater.meteo.desktop",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update com.gitlab.bitseater.meteo.desktop",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "railway",
    "categoryId": "maps",
    "subcategoryId": "navigation",
    "name": "Railway",
    "icon": "de.schmidhuberj.DieBahn",
    "license": "GPL-3.0-or-later",
    "url": "https://mobile.schmidhuberj.de/railway",
    "tags": [
      "Haritalar ve Coğrafi Veri",
      "Navigasyon ve Harita Görüntüleyiciler",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Tüm seyahat bilgilerinizi bulun",
      "en": "Find all your travel information"
    },
    "description": {
      "tr": "Railway, farklı ağlar ve sınırlar arasında seyahat bilgilerini, farklı web sitelerinde gezinmek zorunda kalmadan bakmanızı sağlar. Uyum sağlayabilen tasarımı sayesinde, yolculuğunuzu önceden planlamak veya mobil olarak yolda kullanmak için uygundur: Peronlar ve gecikmeler dahil yolculuğunuza ait tüm ayrıntıları görün Şu anki ve gelecekteki yolculuklarınızı ve sık yapılan aramaları yer işaretlerine ekleyin Ulaşım türüne göre filtreleme gibi gelişmiş arama seçeneklerinden yararlanın Ve tüm bunlar dünyanın dört bir yanından, ama çoğunlukla Avrupa'dan gelen ağlar için.",
      "en": "Railway lets you look up travel information across networks and borders without having to navigate through different websites. Due to the adaptive design, it is suitable to plan your trip in advance or mobile on the go: View your tripsʼ details including platforms and delays Bookmark current and future trips as well as frequent search Make use of advance search options like filtering by mode of transport And all that for networks from all around the world, but mostly from Europe."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub de.schmidhuberj.DieBahn",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://gitlab.com/schmiddi-on-mobile/railway",
    "usage": {
      "tr": {
        "steps": [
          "Railway uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run de.schmidhuberj.DieBahn",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update de.schmidhuberj.DieBahn",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Railway from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run de.schmidhuberj.DieBahn",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update de.schmidhuberj.DieBahn",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "mousam",
    "categoryId": "maps",
    "subcategoryId": "navigation",
    "name": "Mousam",
    "icon": "io.github.amit9838.mousam.desktop",
    "license": "GPL-3.0-or-later",
    "url": "https://amit9838.github.io/mousam/",
    "tags": [
      "Haritalar ve Coğrafi Veri",
      "Navigasyon ve Harita Görüntüleyiciler",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Bir bakışta hava durumu",
      "en": "Weather at a glance"
    },
    "description": {
      "tr": "Mousam, önem verdiğiniz yerlerin güncel hava durumunu ve tahminlerini saatlik ve 7 günlük grafikler, hava kalitesi ve önümüzdeki saatlere dair kısa bir özetle gösterir. Tüm veriler Open-Meteo'dan gelir, hesap gerekmez.",
      "en": "Mousam shows the current weather and forecasts for the places you care about, with hourly and 7-day graphs, air quality and a short overview of the hours ahead. All data comes from Open-Meteo, with no account needed."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub io.github.amit9838.mousam.desktop",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://github.com/amit9838/mousam",
    "usage": {
      "tr": {
        "steps": [
          "Mousam uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run io.github.amit9838.mousam.desktop",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update io.github.amit9838.mousam.desktop",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Mousam from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run io.github.amit9838.mousam.desktop",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update io.github.amit9838.mousam.desktop",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "gnome-weather",
    "categoryId": "maps",
    "subcategoryId": "navigation",
    "name": "GNOME Weather",
    "icon": "org.gnome.Weather",
    "license": "GPL-2.0-or-later",
    "url": "https://apps.gnome.org/Weather/",
    "tags": [
      "Haritalar ve Coğrafi Veri",
      "Navigasyon ve Harita Görüntüleyiciler",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Hava durumunu ve tahminleri göster",
      "en": "Show weather conditions and forecast"
    },
    "description": {
      "tr": "Şehrinizin ya da dünyadaki herhangi bir yerin anlık hava durumunu gözleyebileceğiniz ufak bir uygulama. Türlü internet hizmetleri kullanarak 7 güne dek ayrıntılı tahminlerle birlikte şimdiki ve sonraki gün için saatlik ayrıntılara erişmeyi sağlar. İsteğe bağlı olarak GNOME Kabuğu ile tümleşir, Etkinlikler Genel Görünümüne son aranan şehirlerin yalnızca adını girerek geçerli hava durumlarını görmenizi sağlar.",
      "en": "A small application that allows you to monitor the current weather conditions for your city, or anywhere in the world. It provides access to detailed forecasts, up to 7 days, with hourly details for the current and next day, using various internet services. It also optionally integrates with the GNOME Shell, allowing you to see the current conditions of the most recently searched cities by just typing the name in the Activities Overview."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.gnome.Weather",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://gitlab.gnome.org/GNOME/gnome-weather",
    "usage": {
      "tr": {
        "steps": [
          "GNOME Weather uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.gnome.Weather",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update org.gnome.Weather",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch GNOME Weather from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.gnome.Weather",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update org.gnome.Weather",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "kde-itinerary",
    "categoryId": "maps",
    "subcategoryId": "navigation",
    "name": "KDE Itinerary",
    "icon": "org.kde.itinerary",
    "license": "LGPL-2.0-or-later",
    "url": "https://apps.kde.org/itinerary",
    "tags": [
      "Haritalar ve Coğrafi Veri",
      "Navigasyon ve Harita Görüntüleyiciler",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Sayısal yolculuk asistanı",
      "en": "Digital travel assistant"
    },
    "description": {
      "tr": "KDE Itinerary, gizliliğinize öncelik veren bir sayısal yolculuk asistanıdır. Özellikler: Otomatik yolculuk gruplandırması ile birleşik yolcu belgelerinin zaman akışı görünümü Tren, otobüs ve uçak rezervasyonlarının yanı sıra otel, restoran ve kiralık araç rezervasyonlarını da destekler.",
      "en": "KDE Itinerary is a digital travel assistant with a priority on protecting your privacy. Features: Timeline view of a unified travel itinerary with automatic trip grouping. Supports train, bus and flight bookings as well as hotel, restaurant, event and rental car reservations. Boarding pass management. Supports ticket management for multi-traveler and multi-ticket bookings. Automatic booking data extraction from various input formats, performed locally on your device. Real-time delay and platform change information for trains. Weather forecast for destination along your trip. Full control over all online access."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.kde.itinerary",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://invent.kde.org/pim/itinerary",
    "usage": {
      "tr": {
        "steps": [
          "KDE Itinerary uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.kde.itinerary",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update org.kde.itinerary",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch KDE Itinerary from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.kde.itinerary",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update org.kde.itinerary",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "ktrip",
    "categoryId": "maps",
    "subcategoryId": "navigation",
    "name": "KTrip",
    "icon": "org.kde.ktrip",
    "license": "GPL-2.0-or-later",
    "url": "https://apps.kde.org/ktrip",
    "tags": [
      "Haritalar ve Coğrafi Veri",
      "Navigasyon ve Harita Görüntüleyiciler",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Toplu Taşıma için Yol Bulucu",
      "en": "Public transport navigator"
    },
    "description": {
      "tr": "K Gezi, toplu taşımada yolunuzu bulmanıza yardımcı olur. Belirli konumlar arasındaki yolları, istasyon kalkışlarını, anlık gecikme ve iptal bilgilerini bulmanıza izin verir.",
      "en": "KTrip helps you navigate in public transport. It allows you to find journeys between specified locations, departures for a specific station and shows real-time delay and disruption information."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.kde.ktrip",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://invent.kde.org/utilities/ktrip",
    "usage": {
      "tr": {
        "steps": [
          "KTrip uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.kde.ktrip",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update org.kde.ktrip",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch KTrip from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.kde.ktrip",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update org.kde.ktrip",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "kweather",
    "categoryId": "maps",
    "subcategoryId": "navigation",
    "name": "KWeather",
    "icon": "org.kde.kweather",
    "license": "GPL-2.0-or-later",
    "url": "https://invent.kde.org/utilities/kweather",
    "tags": [
      "Haritalar ve Coğrafi Veri",
      "Navigasyon ve Harita Görüntüleyiciler",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Gerçek Zamanlı Hava Durumu Tahminleri",
      "en": "View real-time weather forecasts"
    },
    "description": {
      "tr": "Plasma için yakınsak bir hava durumu uygulaması. Tahminleri ve diğer bilgileri göstermek için düz ve devingen/canlandırılmış görünümlere sahiptir.",
      "en": "A convergent weather application for Plasma. Has flat and dynamic/animated views for showing forecasts and other information."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.kde.kweather",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://invent.kde.org/utilities/kweather",
    "usage": {
      "tr": {
        "steps": [
          "KWeather uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.kde.kweather",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update org.kde.kweather",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch KWeather from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.kde.kweather",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update org.kde.kweather",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "comaps",
    "categoryId": "maps",
    "subcategoryId": "navigation",
    "name": "CoMaps",
    "icon": "app.comaps.comaps",
    "license": "Apache-2.0",
    "url": "https://comaps.app",
    "tags": [
      "Haritalar ve Coğrafi Veri",
      "Navigasyon ve Harita Görüntüleyiciler",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Çevrimdışı kullanılabilen, gizlilik odaklı açık kaynak harita uygulaması.",
      "en": "Free offline maps for everyone"
    },
    "description": {
      "tr": "Çevrimdışı kullanılabilen, gizlilik odaklı açık kaynak harita uygulaması. Bu açık kaynak uygulama Linux masaüstünde Flatpak üzerinden kolayca kurulabilir.",
      "en": "CoMaps is a free Android, iOS & Linux offline maps app for travellers, tourists, hikers, drivers and cyclists. It uses crowd-sourced OpenStreetMap data and is developed as a non-profit project by the community. Forever no ads, tracking or data collection! The Linux version of CoMaps does not yet have feature parity with the Android and iOS versions, and has not yet been optimised for mobile devices. We welcome contributions over on our Codeberg!"
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub app.comaps.comaps",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://www.comaps.app/community/",
    "usage": {
      "tr": {
        "steps": [
          "CoMaps uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run app.comaps.comaps",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update app.comaps.comaps",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch CoMaps from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run app.comaps.comaps",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update app.comaps.comaps",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  }
]);
