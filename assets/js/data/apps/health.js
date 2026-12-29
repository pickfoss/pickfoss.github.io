window.LP.data.addApps([
  {
    "id": "wger",
    "categoryId": "health",
    "subcategoryId": "fitness",
    "name": "wger",
    "license": "AGPL-3.0",
    "url": "https://wger.de/",
    "tags": [
      "Antrenman",
      "Beslenme",
      "Günlük"
    ],
    "summary": {
      "tr": "Antrenman planları, ölçümler ve beslenmeyi takip etmek için kendi sunucunda çalışan spor günlüğü.",
      "en": "A self-hosted workout diary for tracking training plans, measurements, and nutrition."
    },
    "description": {
      "tr": "wger; egzersiz kütüphanesi, kişisel antrenman planları, vücut ölçüleri ve beslenme kayıtlarını tek yerde toplar. Docker ile kendi sunucunuza kurup verilerinizi kendiniz yönetebilirsiniz.",
      "en": "wger brings an exercise library, personal training plans, body measurements, and nutrition logs together. You can install it with Docker on your own server and keep control of your data."
    },
    "install": [
      {
        "label": "Docker",
        "cmd": "docker run -d --name wger -p 8000:8000 wger/server:latest",
        "hint": "docker"
      }
    ],
    "type": "Web",
    "docsUrl": "https://wger.de/",
    "usage": {
      "tr": {
        "steps": [
          "wger servisini kurduktan sonra tarayıcınızdan ilgili adresi ve portu açın.",
          "İlk kurulum sihirbazını izleyip yönetici hesabınızı oluşturun, ardından ayarları kendi ortamınıza göre düzenleyin."
        ],
        "tips": [
          {
            "cmd": "wger",
            "desc": "wger servisini başlatmak için kullanılan komut"
          }
        ]
      },
      "en": {
        "steps": [
          "After installing wger, open the relevant address and port in your browser.",
          "Follow the first-run wizard, create the administrator account, and adjust the settings for your environment."
        ],
        "tips": [
          {
            "cmd": "wger",
            "desc": "Command used to start the wger service"
          }
        ]
      }
    }
  },
  {
    "id": "fittrackee",
    "categoryId": "health",
    "subcategoryId": "fitness",
    "name": "FitTrackee",
    "license": "AGPL-3.0",
    "url": "https://github.com/SamR1/FitTrackee",
    "tags": [
      "Spor",
      "Koşu",
      "Kendi sunucun"
    ],
    "summary": {
      "tr": "Koşu, bisiklet ve yüzme gibi aktiviteleri kendi sunucunuzda kaydeden spor takip uygulaması.",
      "en": "A self-hosted activity tracker for running, cycling, swimming, and more."
    },
    "description": {
      "tr": "FitTrackee; GPX dosyalarını içe aktarır, aktivite istatistiklerini ve haftalık ilerlemeyi grafiklerle gösterir. Strava'ya alternatif, gizlilik dostu bir günlük sunar.",
      "en": "FitTrackee imports GPX files and charts activity statistics and weekly progress. It is a privacy-friendly diary alternative to Strava."
    },
    "install": [
      {
        "label": "Docker",
        "cmd": "docker run -d --name fittrackee -p 5000:5000 fittrackee/fittrackee:latest",
        "hint": "docker"
      }
    ],
    "type": "Web",
    "docsUrl": "https://github.com/SamR1/FitTrackee",
    "usage": {
      "tr": {
        "steps": [
          "FitTrackee servisini kurduktan sonra tarayıcınızdan ilgili adresi ve portu açın.",
          "İlk kurulum sihirbazını izleyip yönetici hesabınızı oluşturun, ardından ayarları kendi ortamınıza göre düzenleyin."
        ],
        "tips": [
          {
            "cmd": "fittrackee",
            "desc": "FitTrackee servisini başlatmak için kullanılan komut"
          }
        ]
      },
      "en": {
        "steps": [
          "After installing FitTrackee, open the relevant address and port in your browser.",
          "Follow the first-run wizard, create the administrator account, and adjust the settings for your environment."
        ],
        "tips": [
          {
            "cmd": "fittrackee",
            "desc": "Command used to start the FitTrackee service"
          }
        ]
      }
    }
  },
  {
    "id": "endurain",
    "categoryId": "health",
    "subcategoryId": "fitness",
    "name": "Endurain",
    "license": "AGPL-3.0",
    "url": "https://github.com/endurain-project/endurain",
    "tags": [
      "Aktivite",
      "Dayanıklılık",
      "Kendi sunucun"
    ],
    "summary": {
      "tr": "Bisiklet, koşu ve yüzme aktivitelerini izleyen kendi sunucunda barındırılan platform.",
      "en": "A self-hosted platform for tracking cycling, running, and swimming activities."
    },
    "description": {
      "tr": "Endurain; GPS kayıtlarını içe aktarır, antrenman yükünü ve aktivite geçmişini görselleştirir. Garmin ve benzeri cihazların verilerini kendi sunucunuzda tutmanızı sağlar.",
      "en": "Endurain imports GPS recordings and visualises training load and activity history. It lets you keep data from Garmin and similar devices on your own server."
    },
    "install": [
      {
        "label": "Docker",
        "cmd": "docker run -d --name endurain -p 8080:8080 ghcr.io/endurain-project/endurain:latest",
        "hint": "docker"
      }
    ],
    "type": "Web",
    "docsUrl": "https://github.com/endurain-project/endurain",
    "usage": {
      "tr": {
        "steps": [
          "Endurain servisini kurduktan sonra tarayıcınızdan ilgili adresi ve portu açın.",
          "İlk kurulum sihirbazını izleyip yönetici hesabınızı oluşturun, ardından ayarları kendi ortamınıza göre düzenleyin."
        ],
        "tips": [
          {
            "cmd": "endurain",
            "desc": "Endurain servisini başlatmak için kullanılan komut"
          }
        ]
      },
      "en": {
        "steps": [
          "After installing Endurain, open the relevant address and port in your browser.",
          "Follow the first-run wizard, create the administrator account, and adjust the settings for your environment."
        ],
        "tips": [
          {
            "cmd": "endurain",
            "desc": "Command used to start the Endurain service"
          }
        ]
      }
    }
  },
  {
    "id": "goldencheetah",
    "categoryId": "health",
    "subcategoryId": "fitness",
    "name": "GoldenCheetah",
    "license": "GPL-2.0",
    "url": "https://www.goldencheetah.org/",
    "tags": [
      "Bisiklet",
      "Analiz",
      "Antrenman"
    ],
    "summary": {
      "tr": "Bisiklet ve dayanıklılık antrenmanlarını ayrıntılı analiz eden masaüstü yazılımı.",
      "en": "Desktop software for detailed analysis of cycling and endurance training."
    },
    "description": {
      "tr": "GoldenCheetah; güç, kalp atışı ve kadans verilerini işler, antrenman yükünü hesaplar ve performans grafikleri çizer. Bisikletçiler ve triatletler için kapsamlı bir analiz ortamıdır.",
      "en": "GoldenCheetah processes power, heart-rate, and cadence data, calculates training load, and draws performance charts. It is a comprehensive analysis environment for cyclists and triathletes."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install goldencheetah",
        "hint": "apt"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://www.goldencheetah.org/",
    "usage": {
      "tr": {
        "steps": [
          "GoldenCheetah uygulamasını uygulama menüsünden veya `goldencheetah` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin ve güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "goldencheetah",
            "desc": "GoldenCheetah uygulamasını komut satırından başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch GoldenCheetah from your application menu or with the `goldencheetah` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "goldencheetah",
            "desc": "Launch GoldenCheetah from the command line"
          }
        ]
      }
    }
  },
  {
    "id": "activitywatch",
    "categoryId": "health",
    "subcategoryId": "fitness",
    "name": "ActivityWatch",
    "license": "MPL-2.0",
    "url": "https://activitywatch.net/",
    "tags": [
      "Zaman takibi",
      "Üretkenlik",
      "Gizlilik"
    ],
    "summary": {
      "tr": "Bilgisayarda geçirdiğiniz zamanı otomatik olarak kaydeden gizlilik odaklı takip aracı.",
      "en": "A privacy-focused tracker that automatically records how you spend time on your computer."
    },
    "description": {
      "tr": "ActivityWatch; açık pencereleri ve etkinlikleri yerel olarak kaydeder, uygulama ve proje bazında zaman raporları üretir. Veriler cihazda kalır ve kendi sunucunuza da gönderilebilir.",
      "en": "ActivityWatch records active windows and events locally and produces time reports by app and project. Data stays on the device and can also be sent to your own server."
    },
    "install": [
      {
        "label": "Flatpak (Flathub)",
        "cmd": "flatpak install flathub net.activitywatch.ActivityWatch",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://activitywatch.net/",
    "usage": {
      "tr": {
        "steps": [
          "ActivityWatch uygulamasını uygulama menüsünden veya `activitywatch` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin ve güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "activitywatch",
            "desc": "ActivityWatch uygulamasını komut satırından başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch ActivityWatch from your application menu or with the `activitywatch` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "activitywatch",
            "desc": "Launch ActivityWatch from the command line"
          }
        ]
      }
    }
  },
  {
    "id": "chrona",
    "categoryId": "health",
    "subcategoryId": "fitness",
    "name": "Chrona",
    "license": "MIT",
    "url": "https://github.com/CodeAbhi826/chrona",
    "tags": [
      "Ekran süresi",
      "Üretkenlik",
      "Linux"
    ],
    "summary": {
      "tr": "Linux masaüstünde ekran süresini ve uygulama kullanımını yerelde takip eden gizlilik odaklı araç.",
      "en": "A privacy-focused tool that tracks screen time and app usage locally on the Linux desktop."
    },
    "description": {
      "tr": "Chrona; ekran süresini, uygulama bazlı kullanımı ve günlük hedefleri tek bir yerel SQLite dosyasında izler. Ağ bağlantısı ve hesap gerektirmez; GNOME ve KDE dahil birçok masaüstünde çalışır.",
      "en": "Chrona tracks screen time, per-app usage, and daily goals in a single local SQLite file. It needs no network connection or account and works on many desktops including GNOME and KDE."
    },
    "install": [
      {
        "label": "Kaynak koddan",
        "cmd": "git clone https://github.com/CodeAbhi826/chrona.git",
        "hint": "source"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://github.com/CodeAbhi826/chrona",
    "usage": {
      "tr": {
        "steps": [
          "Chrona daemon ve arayüzünü kaynak koddaki derleme adımlarını izleyerek kurun.",
          "Uygulamayı başlatıp günlük hedefinizi belirleyin; tüm veriler cihazınızda kalır."
        ],
        "tips": [
          {
            "cmd": "chrona",
            "desc": "Chrona arayüzünü başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Build the Chrona daemon and interface by following the build steps in the source repository.",
          "Launch the app and set a daily goal; all data stays on your device."
        ],
        "tips": [
          {
            "cmd": "chrona",
            "desc": "Launch the Chrona interface"
          }
        ]
      }
    }
  },
  {
    "id": "openfoodfacts",
    "categoryId": "health",
    "subcategoryId": "fitness",
    "name": "Open Food Facts",
    "license": "AGPL-3.0",
    "url": "https://world.openfoodfacts.org/",
    "tags": [
      "Beslenme",
      "Gıda",
      "Veri"
    ],
    "summary": {
      "tr": "Ürünlerin besin değerlerini topluluk katkısıyla belgeleyen açık gıda veritabanı.",
      "en": "An open food database that documents product nutrition through community contributions."
    },
    "description": {
      "tr": "Open Food Facts; barkod, besin değeri, alerjen ve içerik bilgilerini açık lisansla yayınlar. Kendi sunucunuza kurabilir veya mobil uygulamasıyla ürünleri tarayıp sağlıklı seçimler yapabilirsiniz.",
      "en": "Open Food Facts publishes barcode, nutrition, allergen, and ingredient data under an open licence. You can self-host it or use its mobile app to scan products and make healthier choices."
    },
    "install": [
      {
        "label": "Kaynak koddan",
        "cmd": "git clone https://github.com/openfoodfacts/openfoodfacts-server.git",
        "hint": "source"
      }
    ],
    "type": "Web",
    "docsUrl": "https://world.openfoodfacts.org/",
    "usage": {
      "tr": {
        "steps": [
          "Open Food Facts servisini kurduktan sonra tarayıcınızdan ilgili adresi ve portu açın.",
          "İlk kurulum sihirbazını izleyip yönetici hesabınızı oluşturun, ardından ayarları kendi ortamınıza göre düzenleyin."
        ],
        "tips": [
          {
            "cmd": "docker",
            "desc": "Open Food Facts servisini başlatmak için kullanılan komut"
          }
        ]
      },
      "en": {
        "steps": [
          "After installing Open Food Facts, open the relevant address and port in your browser.",
          "Follow the first-run wizard, create the administrator account, and adjust the settings for your environment."
        ],
        "tips": [
          {
            "cmd": "docker",
            "desc": "Command used to start the Open Food Facts service"
          }
        ]
      }
    }
  },
  {
    "id": "opentracks",
    "categoryId": "health",
    "subcategoryId": "fitness",
    "name": "OpenTracks",
    "license": "Apache-2.0",
    "url": "https://opentracksapp.com/",
    "tags": [
      "Android",
      "GPS",
      "Spor"
    ],
    "summary": {
      "tr": "Android cihazlarda spor aktivitelerini GPS ile kaydeden gizlilik dostu uygulama.",
      "en": "A privacy-friendly Android app that records sports activities with GPS."
    },
    "description": {
      "tr": "OpenTracks; koşu, bisiklet ve yürüyüş rotalarını kaydeder, hız ve yükseklik grafikleri çıkarır. Reklam ve izleme içermez, kayıtları GPX olarak dışa aktarır.",
      "en": "OpenTracks records running, cycling, and walking routes and charts speed and elevation. It contains no ads or tracking and exports recordings as GPX."
    },
    "install": [
      {
        "label": "Android (F-Droid)",
        "cmd": "adb install -r OpenTracks.apk",
        "hint": "script",
        "note": {
          "tr": "APK dosyasını F-Droid uygulamasından veya f-droid.org üzerindeki uygulama sayfasından indirin.",
          "en": "Download the APK from the F-Droid app or the app's page on f-droid.org."
        }
      }
    ],
    "type": "GUI",
    "docsUrl": "https://opentracksapp.com/",
    "usage": {
      "tr": {
        "steps": [
          "OpenTracks uygulamasını uygulama menüsünden veya `adb` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin ve güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "adb",
            "desc": "OpenTracks uygulamasını komut satırından başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch OpenTracks from your application menu or with the `adb` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "adb",
            "desc": "Launch OpenTracks from the command line"
          }
        ]
      }
    }
  },
  {
    "id": "fitotrack",
    "categoryId": "health",
    "subcategoryId": "fitness",
    "name": "FitoTrack",
    "license": "GPL-3.0",
    "url": "https://codeberg.org/jannis/FitoTrack",
    "tags": [
      "Android",
      "Koşu",
      "Bisiklet"
    ],
    "summary": {
      "tr": "Reklamsız Android spor günlüğü; koşu, yürüyüş ve bisiklet kayıtları tutar.",
      "en": "An ad-free Android fitness diary for running, walking, and cycling."
    },
    "description": {
      "tr": "FitoTrack; GPS ile antrenman kaydeder, tempo ve mesafe istatistiklerini gösterir ve verileri yalnızca cihazda saklar. Sade arayüzü ve düşük pil tüketimiyle öne çıkar.",
      "en": "FitoTrack records workouts with GPS, shows pace and distance statistics, and keeps data on the device only. It stands out for its simple interface and low battery use."
    },
    "install": [
      {
        "label": "Android (F-Droid)",
        "cmd": "adb install -r FitoTrack.apk",
        "hint": "script",
        "note": {
          "tr": "APK dosyasını F-Droid uygulamasından veya f-droid.org üzerindeki uygulama sayfasından indirin.",
          "en": "Download the APK from the F-Droid app or the app's page on f-droid.org."
        }
      }
    ],
    "type": "GUI",
    "docsUrl": "https://codeberg.org/jannis/FitoTrack",
    "usage": {
      "tr": {
        "steps": [
          "FitoTrack uygulamasını uygulama menüsünden veya `adb` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin ve güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "adb",
            "desc": "FitoTrack uygulamasını komut satırından başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch FitoTrack from your application menu or with the `adb` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "adb",
            "desc": "Launch FitoTrack from the command line"
          }
        ]
      }
    }
  },
  {
    "id": "runnerup",
    "categoryId": "health",
    "subcategoryId": "fitness",
    "name": "RunnerUp",
    "license": "GPL-3.0",
    "url": "https://github.com/jonasoreland/runnerup",
    "tags": [
      "Android",
      "Koşu",
      "Antrenman"
    ],
    "summary": {
      "tr": "Koşu ve yürüyüş antrenmanlarını planlayıp kaydeden açık kaynak Android uygulaması.",
      "en": "An open-source Android app for planning and recording running and walking workouts."
    },
    "description": {
      "tr": "RunnerUp; aralıklı antrenman planları oluşturmanızı, GPS ile rotanızı kaydetmenizi ve ilerlemenizi takip etmenizi sağlar. Sesli bildirimlerle antrenman sırasında geri bildirim verir.",
      "en": "RunnerUp lets you build interval training plans, record routes with GPS, and track progress. It gives audio feedback during workouts."
    },
    "install": [
      {
        "label": "Android (F-Droid)",
        "cmd": "adb install -r RunnerUp.apk",
        "hint": "script",
        "note": {
          "tr": "APK dosyasını F-Droid uygulamasından veya f-droid.org üzerindeki uygulama sayfasından indirin.",
          "en": "Download the APK from the F-Droid app or the app's page on f-droid.org."
        }
      }
    ],
    "type": "GUI",
    "docsUrl": "https://github.com/jonasoreland/runnerup",
    "usage": {
      "tr": {
        "steps": [
          "RunnerUp uygulamasını uygulama menüsünden veya `adb` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin ve güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "adb",
            "desc": "RunnerUp uygulamasını komut satırından başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch RunnerUp from your application menu or with the `adb` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "adb",
            "desc": "Launch RunnerUp from the command line"
          }
        ]
      }
    }
  },
  {
    "id": "fastnfitness",
    "categoryId": "health",
    "subcategoryId": "fitness",
    "name": "FastnFitness",
    "license": "GPL-3.0",
    "url": "https://f-droid.org/packages/com.easyfitness/",
    "tags": [
      "Android",
      "Ağırlık",
      "Antrenman"
    ],
    "summary": {
      "tr": "Ağırlık ve fitness antrenmanlarını kaydetmek için hızlı Android günlüğü.",
      "en": "A fast Android log for recording weight and fitness workouts."
    },
    "description": {
      "tr": "FastnFitness; egzersiz setlerini, tekrarları ve ağırlıkları kolayca kaydetmenizi, ilerleme grafiklerini görmenizi sağlar. Salonda hızlı giriş yapmak için tasarlanmış sade bir arayüze sahiptir.",
      "en": "FastnFitness makes it easy to log exercise sets, reps, and weights and view progress charts. Its simple interface is designed for quick entry at the gym."
    },
    "install": [
      {
        "label": "Android (F-Droid)",
        "cmd": "adb install -r FastnFitness.apk",
        "hint": "script",
        "note": {
          "tr": "APK dosyasını F-Droid uygulamasından veya f-droid.org üzerindeki uygulama sayfasından indirin.",
          "en": "Download the APK from the F-Droid app or the app's page on f-droid.org."
        }
      }
    ],
    "type": "GUI",
    "docsUrl": "https://f-droid.org/packages/com.easyfitness/",
    "usage": {
      "tr": {
        "steps": [
          "FastnFitness uygulamasını uygulama menüsünden veya `adb` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin ve güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "adb",
            "desc": "FastnFitness uygulamasını komut satırından başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch FastnFitness from your application menu or with the `adb` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "adb",
            "desc": "Launch FastnFitness from the command line"
          }
        ]
      }
    }
  },
  {
    "id": "waistline",
    "categoryId": "health",
    "subcategoryId": "fitness",
    "name": "Waistline",
    "license": "GPL-3.0",
    "url": "https://github.com/davidhealey/waistline",
    "tags": [
      "Android",
      "Kalori",
      "Beslenme"
    ],
    "summary": {
      "tr": "Kalori ve kilo takibi yapan, reklamsız Android beslenme günlüğü.",
      "en": "An ad-free Android nutrition diary for tracking calories and weight."
    },
    "description": {
      "tr": "Waistline; öğünlerinizi kaydetmenizi, kalori ve makro besin hedefleri belirlemenizi ve kilo değişiminizi izlemenizi sağlar. Open Food Facts veritabanıyla ürün aramasını destekler.",
      "en": "Waistline lets you log meals, set calorie and macronutrient targets, and track weight changes. It supports product search through the Open Food Facts database."
    },
    "install": [
      {
        "label": "Android (F-Droid)",
        "cmd": "adb install -r Waistline.apk",
        "hint": "script",
        "note": {
          "tr": "APK dosyasını F-Droid uygulamasından veya f-droid.org üzerindeki uygulama sayfasından indirin.",
          "en": "Download the APK from the F-Droid app or the app's page on f-droid.org."
        }
      }
    ],
    "type": "GUI",
    "docsUrl": "https://github.com/davidhealey/waistline",
    "usage": {
      "tr": {
        "steps": [
          "Waistline uygulamasını uygulama menüsünden veya `adb` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin ve güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "adb",
            "desc": "Waistline uygulamasını komut satırından başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Waistline from your application menu or with the `adb` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "adb",
            "desc": "Launch Waistline from the command line"
          }
        ]
      }
    }
  },
  {
    "id": "gadgetbridge",
    "categoryId": "health",
    "subcategoryId": "tracking",
    "name": "Gadgetbridge",
    "license": "GPL-3.0",
    "url": "https://gadgetbridge.org/",
    "tags": [
      "Android",
      "Giyilebilir",
      "Bileklik"
    ],
    "summary": {
      "tr": "Akıllı saat ve bileklikleri bulut hesabı olmadan kullanmanızı sağlayan Android uygulaması.",
      "en": "An Android app that lets you use smartwatches and fitness bands without a cloud account."
    },
    "description": {
      "tr": "Gadgetbridge; Xiaomi, Amazfit, Garmin ve benzeri birçok giyilebilir cihazı doğrudan Bluetooth üzerinden yönetir. Adım, uyku ve kalp atışı verileri telefonda kalır ve dışa aktarılabilir.",
      "en": "Gadgetbridge manages many wearables from Xiaomi, Amazfit, Garmin, and others directly over Bluetooth. Step, sleep, and heart-rate data stays on the phone and can be exported."
    },
    "install": [
      {
        "label": "Android (F-Droid)",
        "cmd": "adb install -r Gadgetbridge.apk",
        "hint": "script",
        "note": {
          "tr": "APK dosyasını F-Droid uygulamasından veya f-droid.org üzerindeki uygulama sayfasından indirin.",
          "en": "Download the APK from the F-Droid app or the app's page on f-droid.org."
        }
      }
    ],
    "type": "GUI",
    "docsUrl": "https://gadgetbridge.org/",
    "usage": {
      "tr": {
        "steps": [
          "Gadgetbridge uygulamasını uygulama menüsünden veya `adb` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin ve güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "adb",
            "desc": "Gadgetbridge uygulamasını komut satırından başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Gadgetbridge from your application menu or with the `adb` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "adb",
            "desc": "Launch Gadgetbridge from the command line"
          }
        ]
      }
    }
  },
  {
    "id": "openscale",
    "categoryId": "health",
    "subcategoryId": "tracking",
    "name": "openScale",
    "license": "GPL-3.0",
    "url": "https://github.com/oliexdev/openScale",
    "tags": [
      "Android",
      "Kilo",
      "Vücut analizi"
    ],
    "summary": {
      "tr": "Bluetooth akıllı terazilerin verilerini kaydeden açık kaynak Android uygulaması.",
      "en": "An open-source Android app that records data from Bluetooth smart scales."
    },
    "description": {
      "tr": "openScale; birçok akıllı terazi modelini destekler, kilo ve vücut yağı ölçümlerini grafiklerle izler. Verileri cihazda tutar ve CSV veya dış servislere aktarabilir.",
      "en": "openScale supports many smart scale models and tracks weight and body fat readings with charts. Data stays on the device and can be exported as CSV or to external services."
    },
    "install": [
      {
        "label": "Android (F-Droid)",
        "cmd": "adb install -r openScale.apk",
        "hint": "script",
        "note": {
          "tr": "APK dosyasını F-Droid uygulamasından veya f-droid.org üzerindeki uygulama sayfasından indirin.",
          "en": "Download the APK from the F-Droid app or the app's page on f-droid.org."
        }
      }
    ],
    "type": "GUI",
    "docsUrl": "https://github.com/oliexdev/openScale",
    "usage": {
      "tr": {
        "steps": [
          "openScale uygulamasını uygulama menüsünden veya `adb` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin ve güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "adb",
            "desc": "openScale uygulamasını komut satırından başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch openScale from your application menu or with the `adb` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "adb",
            "desc": "Launch openScale from the command line"
          }
        ]
      }
    }
  },
  {
    "id": "loop-habit-tracker",
    "categoryId": "health",
    "subcategoryId": "tracking",
    "name": "Loop Habit Tracker",
    "license": "GPL-3.0",
    "url": "https://github.com/iSoron/uhabits",
    "tags": [
      "Android",
      "Alışkanlık",
      "Takip"
    ],
    "summary": {
      "tr": "Günlük alışkanlıkları takip etmek için sade ve çevrimdışı Android uygulaması.",
      "en": "A simple offline Android app for tracking daily habits."
    },
    "description": {
      "tr": "Loop Habit Tracker; su içmek, egzersiz veya okuma gibi alışkanlıkları takip etmenizi, serileri ve uzun vadeli eğilimleri grafiklerle görmenizi sağlar. Hesap gerektirmez.",
      "en": "Loop Habit Tracker helps you follow habits such as drinking water, exercise, or reading and shows streaks and long-term trends in charts. It needs no account."
    },
    "install": [
      {
        "label": "Android (F-Droid)",
        "cmd": "adb install -r LoopHabitTracker.apk",
        "hint": "script",
        "note": {
          "tr": "APK dosyasını F-Droid uygulamasından veya f-droid.org üzerindeki uygulama sayfasından indirin.",
          "en": "Download the APK from the F-Droid app or the app's page on f-droid.org."
        }
      }
    ],
    "type": "GUI",
    "docsUrl": "https://github.com/iSoron/uhabits",
    "usage": {
      "tr": {
        "steps": [
          "Loop Habit Tracker uygulamasını uygulama menüsünden veya `adb` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin ve güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "adb",
            "desc": "Loop Habit Tracker uygulamasını komut satırından başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Loop Habit Tracker from your application menu or with the `adb` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "adb",
            "desc": "Launch Loop Habit Tracker from the command line"
          }
        ]
      }
    }
  },
  {
    "id": "medtimer",
    "categoryId": "health",
    "subcategoryId": "tracking",
    "name": "MedTimer",
    "license": "GPL-3.0",
    "url": "https://github.com/Futsch1/medTimer",
    "tags": [
      "Android",
      "İlaç",
      "Hatırlatıcı"
    ],
    "summary": {
      "tr": "İlaç ve takviye hatırlatıcılarını planlayan açık kaynak Android uygulaması.",
      "en": "An open-source Android app that schedules medication and supplement reminders."
    },
    "description": {
      "tr": "MedTimer; ilaç dozlarını ve tekrar sıklıklarını tanımlamanızı, zamanında bildirim almanızı ve alınan dozları kaydetmenizi sağlar. Veriler cihazda saklanır.",
      "en": "MedTimer lets you define medication doses and repeating schedules, receive timely notifications, and log taken doses. Data is stored on the device."
    },
    "install": [
      {
        "label": "Android (F-Droid)",
        "cmd": "adb install -r MedTimer.apk",
        "hint": "script",
        "note": {
          "tr": "APK dosyasını F-Droid uygulamasından veya f-droid.org üzerindeki uygulama sayfasından indirin.",
          "en": "Download the APK from the F-Droid app or the app's page on f-droid.org."
        }
      }
    ],
    "type": "GUI",
    "docsUrl": "https://github.com/Futsch1/medTimer",
    "usage": {
      "tr": {
        "steps": [
          "MedTimer uygulamasını uygulama menüsünden veya `adb` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin ve güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "adb",
            "desc": "MedTimer uygulamasını komut satırından başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch MedTimer from your application menu or with the `adb` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "adb",
            "desc": "Launch MedTimer from the command line"
          }
        ]
      }
    }
  },
  {
    "id": "xdrip",
    "categoryId": "health",
    "subcategoryId": "tracking",
    "name": "xDrip+",
    "license": "GPL-3.0",
    "url": "https://github.com/NightscoutFoundation/xDrip",
    "tags": [
      "Android",
      "Diyabet",
      "CGM"
    ],
    "summary": {
      "tr": "Sürekli glikoz ölçer verilerini toplayıp gösteren Android uygulaması.",
      "en": "An Android app that collects and displays continuous glucose monitor data."
    },
    "description": {
      "tr": "xDrip+; Abbott, Dexcom ve diğer CGM sensörlerinden gelen glikoz verilerini okur, grafikler ve uyarılar üretir. Nightscout ile birlikte uzaktan takibi mümkün kılar.",
      "en": "xDrip+ reads glucose data from Abbott, Dexcom, and other CGM sensors and draws charts and alerts. Together with Nightscout it enables remote monitoring."
    },
    "install": [
      {
        "label": "Android (APK)",
        "cmd": "adb install -r xDrip.apk",
        "hint": "script",
        "note": {
          "tr": "APK dosyasını xDrip GitHub sürüm sayfasından indirin.",
          "en": "Download the APK from the xDrip GitHub releases page."
        }
      }
    ],
    "type": "GUI",
    "docsUrl": "https://github.com/NightscoutFoundation/xDrip",
    "usage": {
      "tr": {
        "steps": [
          "xDrip+ uygulamasını uygulama menüsünden veya `adb` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin ve güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "adb",
            "desc": "xDrip+ uygulamasını komut satırından başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch xDrip+ from your application menu or with the `adb` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "adb",
            "desc": "Launch xDrip+ from the command line"
          }
        ]
      }
    }
  },
  {
    "id": "nightscout",
    "categoryId": "health",
    "subcategoryId": "tracking",
    "name": "Nightscout",
    "license": "AGPL-3.0",
    "url": "https://nightscout.github.io/",
    "tags": [
      "Diyabet",
      "CGM",
      "Kendi sunucun"
    ],
    "summary": {
      "tr": "Diyabet verilerini tarayıcıdan uzaktan izlemeye açan açık kaynak CGM panosu.",
      "en": "An open-source CGM dashboard that makes diabetes data available remotely in a browser."
    },
    "description": {
      "tr": "Nightscout; sürekli glikoz ölçer verilerini toplar, web ve telefon üzerinden canlı takip imkânı verir. Aile ve hekimlerin glikoz eğilimlerini görmesini kolaylaştırır.",
      "en": "Nightscout collects continuous glucose monitor data and enables live monitoring from the web and phone. It helps families and clinicians see glucose trends."
    },
    "install": [
      {
        "label": "Docker",
        "cmd": "docker run -d --name nightscout -p 1337:1337 nightscout/cgm-remote-monitor:latest",
        "hint": "docker"
      }
    ],
    "type": "Web",
    "docsUrl": "https://nightscout.github.io/",
    "usage": {
      "tr": {
        "steps": [
          "Nightscout servisini kurduktan sonra tarayıcınızdan ilgili adresi ve portu açın.",
          "İlk kurulum sihirbazını izleyip yönetici hesabınızı oluşturun, ardından ayarları kendi ortamınıza göre düzenleyin."
        ],
        "tips": [
          {
            "cmd": "nightscout",
            "desc": "Nightscout servisini başlatmak için kullanılan komut"
          }
        ]
      },
      "en": {
        "steps": [
          "After installing Nightscout, open the relevant address and port in your browser.",
          "Follow the first-run wizard, create the administrator account, and adjust the settings for your environment."
        ],
        "tips": [
          {
            "cmd": "nightscout",
            "desc": "Command used to start the Nightscout service"
          }
        ]
      }
    }
  },
  {
    "id": "androidaps",
    "categoryId": "health",
    "subcategoryId": "tracking",
    "name": "AndroidAPS",
    "license": "GPL-3.0",
    "url": "https://androidaps.readthedocs.io/",
    "tags": [
      "Android",
      "Diyabet",
      "Pompa"
    ],
    "summary": {
      "tr": "Diyabet yönetimini otomatikleştirmeye yardımcı olan açık kaynak AndroidAPS uygulaması.",
      "en": "The open-source AndroidAPS app that helps automate diabetes management."
    },
    "description": {
      "tr": "AndroidAPS; CGM ve insülin pompası verilerini birleştirerek kapalı döngü denemeleri yapmanızı sağlar. Klinik gözetim ve dikkatli yapılandırma gerektiren ileri düzey bir araçtır.",
      "en": "AndroidAPS combines CGM and insulin pump data to support closed-loop experiments. It is an advanced tool that requires clinical supervision and careful configuration."
    },
    "install": [
      {
        "label": "Android (APK)",
        "cmd": "adb install -r AndroidAPS.apk",
        "hint": "script",
        "note": {
          "tr": "APK dosyasını AndroidAPS belgelerindeki resmî sürüm bağlantısından indirin.",
          "en": "Download the APK from the official release link in the AndroidAPS documentation."
        }
      }
    ],
    "type": "GUI",
    "docsUrl": "https://androidaps.readthedocs.io/",
    "usage": {
      "tr": {
        "steps": [
          "AndroidAPS uygulamasını uygulama menüsünden veya `adb` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin ve güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "adb",
            "desc": "AndroidAPS uygulamasını komut satırından başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch AndroidAPS from your application menu or with the `adb` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "adb",
            "desc": "Launch AndroidAPS from the command line"
          }
        ]
      }
    }
  },
  {
    "id": "oscar",
    "categoryId": "health",
    "subcategoryId": "tracking",
    "name": "OSCAR",
    "license": "GPL-3.0",
    "url": "https://www.sleepfiles.com/OSCAR/",
    "tags": [
      "Uyku",
      "CPAP",
      "Analiz"
    ],
    "summary": {
      "tr": "CPAP ve BiPAP cihazlarının uyku verilerini ayrıntılı incelemek için açık kaynak yazılım.",
      "en": "Open-source software for detailed analysis of CPAP and BiPAP sleep data."
    },
    "description": {
      "tr": "OSCAR; uyku apnesi cihazlarının kayıtlarını okuyup olay, basınç ve oksijen grafiklerini gösterir. Tedavinizin işe yarayıp yaramadığını anlamak için hekiminizle paylaşabileceğiniz raporlar üretir.",
      "en": "OSCAR reads sleep apnea device records and shows event, pressure, and oxygen graphs. It generates reports you can share with your clinician to see whether treatment is working."
    },
    "install": [
      {
        "label": "Kaynak koddan",
        "cmd": "git clone https://gitlab.com/pholy/OSCAR-code.git",
        "hint": "source"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://www.sleepfiles.com/OSCAR/",
    "usage": {
      "tr": {
        "steps": [
          "OSCAR uygulamasını uygulama menüsünden veya `oscar` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin ve güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "oscar",
            "desc": "OSCAR uygulamasını komut satırından başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch OSCAR from your application menu or with the `oscar` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "oscar",
            "desc": "Launch OSCAR from the command line"
          }
        ]
      }
    }
  },
  {
    "id": "periodical",
    "categoryId": "health",
    "subcategoryId": "tracking",
    "name": "Periodical",
    "license": "GPL-3.0",
    "url": "https://codeberg.org/askaaron/periodical",
    "tags": [
      "Android",
      "Adet",
      "Takvim",
      "Gizlilik"
    ],
    "summary": {
      "tr": "Adet döngüsünü ve doğurganlık günlerini takip eden, verileri cihazda tutan açık kaynak Android takvimi.",
      "en": "An open-source Android calendar that tracks the menstrual cycle and fertile days while keeping data on the device."
    },
    "description": {
      "tr": "Periodical; adet günlerini, belirtileri ve notları kaydetmenizi, Knaus-Ogino yöntemine göre doğurganlık günlerini hesaplamanızı sağlar. Verileri cihazda tutar ve yedekleme dosyasına aktarılabilir.",
      "en": "Periodical records period days, symptoms, and notes and calculates fertile days using the Knaus-Ogino method. Data stays on the device and can be exported to a backup file."
    },
    "install": [
      {
        "label": "Android (F-Droid)",
        "cmd": "adb install -r Periodical.apk",
        "hint": "script",
        "note": {
          "tr": "APK dosyasını F-Droid uygulamasından veya f-droid.org üzerindeki Periodical sayfasından indirin.",
          "en": "Download the APK from the F-Droid app or the Periodical page on f-droid.org."
        }
      }
    ],
    "type": "GUI",
    "docsUrl": "https://f-droid.org/packages/de.arnowelzel.android.periodical/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı Android cihazınıza F-Droid üzerinden kurun.",
          "Döngü başlangıcını ve belirtileri kaydedin; verilerinizi düzenli olarak yedekleyin."
        ],
        "tips": [
          {
            "cmd": "adb install -r Periodical.apk",
            "desc": "İndirdiğiniz APK dosyasını bağlı cihaza kurar"
          }
        ]
      },
      "en": {
        "steps": [
          "Install the app on your Android device through F-Droid.",
          "Log your cycle start and symptoms, and back up your data regularly."
        ],
        "tips": [
          {
            "cmd": "adb install -r Periodical.apk",
            "desc": "Install the downloaded APK on a connected device"
          }
        ]
      }
    }
  },
  {
    "id": "drip",
    "categoryId": "health",
    "subcategoryId": "tracking",
    "name": "Drip",
    "license": "GPL-3.0",
    "url": "https://gitlab.com/bloody01/drip",
    "tags": [
      "Adet",
      "Döngü",
      "Gizlilik"
    ],
    "summary": {
      "tr": "Gizlilik odaklı, açık kaynak adet döngüsü takip uygulaması.",
      "en": "A privacy-focused, open-source menstrual cycle tracker."
    },
    "description": {
      "tr": "Drip; döngü günlerini ve belirtileri kaydetmenizi, kişisel verilerinizi cihazınızda tutmanızı sağlar. Sade bir GTK arayüzüyle gelir ve dışarıya veri göndermez.",
      "en": "Drip lets you record cycle days and symptoms while keeping personal data on your device. It ships with a simple GTK interface and sends no data outside."
    },
    "install": [
      {
        "label": "Kaynak koddan",
        "cmd": "git clone https://gitlab.com/bloody01/drip.git",
        "hint": "source"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://gitlab.com/bloody01/drip",
    "usage": {
      "tr": {
        "steps": [
          "Drip uygulamasını uygulama menüsünden veya `drip` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin ve güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "drip",
            "desc": "Drip uygulamasını komut satırından başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Drip from your application menu or with the `drip` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "drip",
            "desc": "Launch Drip from the command line"
          }
        ]
      }
    }
  },
  {
    "id": "moodist",
    "categoryId": "health",
    "subcategoryId": "tracking",
    "name": "Moodist",
    "license": "MIT",
    "url": "https://github.com/remvze/moodist",
    "tags": [
      "Ruh hâli",
      "Odak",
      "Ses"
    ],
    "summary": {
      "tr": "Rahatlama ve odaklanma için ortam sesleri sunan açık kaynak web uygulaması.",
      "en": "An open-source web app that offers ambient sounds for relaxation and focus."
    },
    "description": {
      "tr": "Moodist; yağmur, orman, dalga ve beyaz gürültü gibi sesleri karıştırmanıza, zamanlayıcı kurmanıza olanak tanır. Kendi sunucunuza kurarak çevrimdışı ortam sesi deneyimi elde edebilirsiniz.",
      "en": "Moodist lets you mix sounds such as rain, forest, waves, and white noise and set a timer. You can self-host it for an offline ambient-sound experience."
    },
    "install": [
      {
        "label": "Kaynak koddan",
        "cmd": "git clone https://github.com/remvze/moodist.git",
        "hint": "source"
      }
    ],
    "type": "Web",
    "docsUrl": "https://github.com/remvze/moodist",
    "usage": {
      "tr": {
        "steps": [
          "Moodist servisini kurduktan sonra tarayıcınızdan ilgili adresi ve portu açın.",
          "İlk kurulum sihirbazını izleyip yönetici hesabınızı oluşturun, ardından ayarları kendi ortamınıza göre düzenleyin."
        ],
        "tips": [
          {
            "cmd": "npm",
            "desc": "Moodist servisini başlatmak için kullanılan komut"
          }
        ]
      },
      "en": {
        "steps": [
          "After installing Moodist, open the relevant address and port in your browser.",
          "Follow the first-run wizard, create the administrator account, and adjust the settings for your environment."
        ],
        "tips": [
          {
            "cmd": "npm",
            "desc": "Command used to start the Moodist service"
          }
        ]
      }
    }
  },
  {
    "id": "mindfulness-at-the-computer",
    "categoryId": "health",
    "subcategoryId": "tracking",
    "name": "Mindfulness at the Computer",
    "license": "GPL-3.0",
    "url": "https://gitlab.com/mindfulness-at-the-computer/mindfulness-at-the-computer",
    "tags": [
      "Farkındalık",
      "Mola",
      "Stres"
    ],
    "summary": {
      "tr": "Bilgisayar başında düzenli nefes molaları vermenizi hatırlatan masaüstü aracı.",
      "en": "A desktop tool that reminds you to take regular breathing breaks at the computer."
    },
    "description": {
      "tr": "Mindfulness at the Computer; uzun süre oturmayı önlemek için nazik hatırlatıcılar gösterir ve kısa nefes egzersizleri yönlendirir. Stres ve gerginliği azaltmaya yardımcı olur.",
      "en": "Mindfulness at the Computer shows gentle reminders to avoid long sitting sessions and guides short breathing exercises. It helps reduce stress and tension."
    },
    "install": [
      {
        "label": "Kaynak koddan",
        "cmd": "git clone https://gitlab.com/mindfulness-at-the-computer/mindfulness-at-the-computer.git",
        "hint": "source"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://gitlab.com/mindfulness-at-the-computer/mindfulness-at-the-computer",
    "usage": {
      "tr": {
        "steps": [
          "Mindfulness at the Computer uygulamasını uygulama menüsünden veya `mindfulness-at-the-computer` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin ve güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "mindfulness-at-the-computer",
            "desc": "Mindfulness at the Computer uygulamasını komut satırından başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Mindfulness at the Computer from your application menu or with the `mindfulness-at-the-computer` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "mindfulness-at-the-computer",
            "desc": "Launch Mindfulness at the Computer from the command line"
          }
        ]
      }
    }
  },
  {
    "id": "gnu-health",
    "categoryId": "health",
    "subcategoryId": "records",
    "name": "GNU Health",
    "license": "GPL-3.0",
    "url": "https://www.gnuhealth.org/",
    "tags": [
      "Hastane",
      "Sağlık kaydı",
      "GNU"
    ],
    "summary": {
      "tr": "Hastane yönetimi ve elektronik sağlık kaydı için özgür yazılım sistemi.",
      "en": "A free software system for hospital management and electronic health records."
    },
    "description": {
      "tr": "GNU Health; hasta kayıtları, poliklinik, eczane, laboratuvar ve epidemiyoloji modüllerini kapsar. Kamu sağlığı kurumları ve gelişmekte olan bölgeler için açık lisanslı, genişletilebilir bir çözümdür.",
      "en": "GNU Health covers patient records, outpatient care, pharmacy, laboratory, and epidemiology modules. It is an extensible, openly licensed solution for public health institutions and developing regions."
    },
    "install": [
      {
        "label": "pip",
        "cmd": "pip install --user trytond gnuhealth",
        "hint": "pip"
      }
    ],
    "type": "Web",
    "docsUrl": "https://www.gnuhealth.org/",
    "usage": {
      "tr": {
        "steps": [
          "GNU Health servisini kurduktan sonra tarayıcınızdan ilgili adresi ve portu açın.",
          "İlk kurulum sihirbazını izleyip yönetici hesabınızı oluşturun, ardından ayarları kendi ortamınıza göre düzenleyin."
        ],
        "tips": [
          {
            "cmd": "trytond",
            "desc": "GNU Health servisini başlatmak için kullanılan komut"
          }
        ]
      },
      "en": {
        "steps": [
          "After installing GNU Health, open the relevant address and port in your browser.",
          "Follow the first-run wizard, create the administrator account, and adjust the settings for your environment."
        ],
        "tips": [
          {
            "cmd": "trytond",
            "desc": "Command used to start the GNU Health service"
          }
        ]
      }
    }
  },
  {
    "id": "openemr",
    "categoryId": "health",
    "subcategoryId": "records",
    "name": "OpenEMR",
    "license": "GPL-3.0",
    "url": "https://www.open-emr.org/",
    "tags": [
      "EHR",
      "Klinik",
      "Randevu"
    ],
    "summary": {
      "tr": "Doktor muayenehaneleri için elektronik sağlık kaydı ve uygulama yönetim sistemi.",
      "en": "An electronic health record and practice management system for medical offices."
    },
    "description": {
      "tr": "OpenEMR; hasta kayıtları, randevu planlama, reçete, faturalama ve hasta portalı gibi modüller içerir. ONC sertifikalı, yaygın kullanılan bir açık kaynak klinik yazılımıdır.",
      "en": "OpenEMR includes patient records, scheduling, prescribing, billing, and a patient portal. It is a widely used, ONC-certified open-source clinical application."
    },
    "install": [
      {
        "label": "Docker",
        "cmd": "docker run -d --name openemr -p 8080:80 openemr/openemr:latest",
        "hint": "docker"
      }
    ],
    "type": "Web",
    "docsUrl": "https://www.open-emr.org/",
    "usage": {
      "tr": {
        "steps": [
          "OpenEMR servisini kurduktan sonra tarayıcınızdan ilgili adresi ve portu açın.",
          "İlk kurulum sihirbazını izleyip yönetici hesabınızı oluşturun, ardından ayarları kendi ortamınıza göre düzenleyin."
        ],
        "tips": [
          {
            "cmd": "openemr",
            "desc": "OpenEMR servisini başlatmak için kullanılan komut"
          }
        ]
      },
      "en": {
        "steps": [
          "After installing OpenEMR, open the relevant address and port in your browser.",
          "Follow the first-run wizard, create the administrator account, and adjust the settings for your environment."
        ],
        "tips": [
          {
            "cmd": "openemr",
            "desc": "Command used to start the OpenEMR service"
          }
        ]
      }
    }
  },
  {
    "id": "openmrs",
    "categoryId": "health",
    "subcategoryId": "records",
    "name": "OpenMRS",
    "license": "MPL-2.0",
    "url": "https://openmrs.org/",
    "tags": [
      "EHR",
      "Topluluk",
      "Klinik"
    ],
    "summary": {
      "tr": "Gelişmekte olan ülkelerde yaygın kullanılan, topluluk tabanlı tıbbi kayıt platformu.",
      "en": "A community-driven medical record platform widely used in developing countries."
    },
    "description": {
      "tr": "OpenMRS; modüler bir veri modeliyle hasta kayıtları, klinik formlar ve raporlama sunar. Hastaneler ve sağlık programları için yerelleştirilmiş, sürdürülebilir sistemler kurmayı amaçlar.",
      "en": "OpenMRS provides patient records, clinical forms, and reporting with a modular data model. It aims to support localised, sustainable systems for hospitals and health programmes."
    },
    "install": [
      {
        "label": "Docker",
        "cmd": "docker run -d --name openmrs -p 8080:8080 openmrs/openmrs-reference-application-distro:latest",
        "hint": "docker"
      }
    ],
    "type": "Web",
    "docsUrl": "https://openmrs.org/",
    "usage": {
      "tr": {
        "steps": [
          "OpenMRS servisini kurduktan sonra tarayıcınızdan ilgili adresi ve portu açın.",
          "İlk kurulum sihirbazını izleyip yönetici hesabınızı oluşturun, ardından ayarları kendi ortamınıza göre düzenleyin."
        ],
        "tips": [
          {
            "cmd": "openmrs",
            "desc": "OpenMRS servisini başlatmak için kullanılan komut"
          }
        ]
      },
      "en": {
        "steps": [
          "After installing OpenMRS, open the relevant address and port in your browser.",
          "Follow the first-run wizard, create the administrator account, and adjust the settings for your environment."
        ],
        "tips": [
          {
            "cmd": "openmrs",
            "desc": "Command used to start the OpenMRS service"
          }
        ]
      }
    }
  },
  {
    "id": "bahmni",
    "categoryId": "health",
    "subcategoryId": "records",
    "name": "Bahmni",
    "license": "MPL-2.0",
    "url": "https://www.bahmni.org/",
    "tags": [
      "Hastane",
      "EHR",
      "LIS"
    ],
    "summary": {
      "tr": "Hastaneler için hasta kaydı, laboratuvar ve faturalamayı birleştiren açık kaynak platform.",
      "en": "An open-source hospital platform that combines records, laboratory, and billing."
    },
    "description": {
      "tr": "Bahmni; OpenMRS tabanlı klinik kayıtları, laboratuvar yönetimi, eczane ve muhasebe modüllerini tek hastane bilgi sisteminde toplar. Düşük kaynaklı kurumlarda sahada yaygın kullanılır.",
      "en": "Bahmni combines OpenMRS-based clinical records, laboratory management, pharmacy, and accounting in one hospital information system. It is widely used in low-resource settings."
    },
    "install": [
      {
        "label": "Docker",
        "cmd": "docker run -d --name bahmni -p 8080:80 bahmni/bahmni-standard:latest",
        "hint": "docker"
      }
    ],
    "type": "Web",
    "docsUrl": "https://www.bahmni.org/",
    "usage": {
      "tr": {
        "steps": [
          "Bahmni servisini kurduktan sonra tarayıcınızdan ilgili adresi ve portu açın.",
          "İlk kurulum sihirbazını izleyip yönetici hesabınızı oluşturun, ardından ayarları kendi ortamınıza göre düzenleyin."
        ],
        "tips": [
          {
            "cmd": "bahmni",
            "desc": "Bahmni servisini başlatmak için kullanılan komut"
          }
        ]
      },
      "en": {
        "steps": [
          "After installing Bahmni, open the relevant address and port in your browser.",
          "Follow the first-run wizard, create the administrator account, and adjust the settings for your environment."
        ],
        "tips": [
          {
            "cmd": "bahmni",
            "desc": "Command used to start the Bahmni service"
          }
        ]
      }
    }
  },
  {
    "id": "librehealth",
    "categoryId": "health",
    "subcategoryId": "records",
    "name": "LibreHealth",
    "license": "MPL-2.0",
    "url": "https://librehealth.io/",
    "tags": [
      "EHR",
      "Radioloji",
      "Topluluk"
    ],
    "summary": {
      "tr": "Sağlık kurumları için elektronik sağlık kaydı ve radyoloji araçları sunan topluluk projesi.",
      "en": "A community project offering electronic health records and radiology tools for health institutions."
    },
    "description": {
      "tr": "LibreHealth; klinik kayıt, laboratuvar ve görüntüleme iş akışlarını kapsayan modüler bileşenler geliştirir. Sağlık yazılımlarında açıklık ve veri sahipliğini savunur.",
      "en": "LibreHealth develops modular components covering clinical records, laboratory, and imaging workflows. It champions openness and data ownership in healthcare software."
    },
    "install": [
      {
        "label": "Kaynak koddan",
        "cmd": "git clone https://github.com/LibreHealthIO/lh-toolkit.git",
        "hint": "source"
      }
    ],
    "type": "Web",
    "docsUrl": "https://librehealth.io/",
    "usage": {
      "tr": {
        "steps": [
          "LibreHealth servisini kurduktan sonra tarayıcınızdan ilgili adresi ve portu açın.",
          "İlk kurulum sihirbazını izleyip yönetici hesabınızı oluşturun, ardından ayarları kendi ortamınıza göre düzenleyin."
        ],
        "tips": [
          {
            "cmd": "docker",
            "desc": "LibreHealth servisini başlatmak için kullanılan komut"
          }
        ]
      },
      "en": {
        "steps": [
          "After installing LibreHealth, open the relevant address and port in your browser.",
          "Follow the first-run wizard, create the administrator account, and adjust the settings for your environment."
        ],
        "tips": [
          {
            "cmd": "docker",
            "desc": "Command used to start the LibreHealth service"
          }
        ]
      }
    }
  },
  {
    "id": "hospitalrun",
    "categoryId": "health",
    "subcategoryId": "records",
    "name": "HospitalRun",
    "license": "MIT",
    "url": "https://hospitalrun.io/",
    "tags": [
      "Hastane",
      "Kayıt",
      "Seyyar"
    ],
    "summary": {
      "tr": "Hastaneler için çevrimdışı öncelikli hasta kaydı ve yönetim sistemi.",
      "en": "An offline-first patient record and management system for hospitals."
    },
    "description": {
      "tr": "HospitalRun; hasta kabulü, reçete, laboratuvar ve yatış işlemlerini kapsar ve bağlantı kesildiğinde de çalışabilecek şekilde tasarlanmıştır. Kaynak sınırlı sağlık merkezlerini hedefler.",
      "en": "HospitalRun covers patient intake, prescriptions, laboratory, and inpatient workflows and is designed to keep working when the connection drops. It targets resource-limited health centres."
    },
    "install": [
      {
        "label": "Kaynak koddan",
        "cmd": "git clone https://github.com/HospitalRun/hospitalrun.git",
        "hint": "source"
      }
    ],
    "type": "Web",
    "docsUrl": "https://hospitalrun.io/",
    "usage": {
      "tr": {
        "steps": [
          "HospitalRun servisini kurduktan sonra tarayıcınızdan ilgili adresi ve portu açın.",
          "İlk kurulum sihirbazını izleyip yönetici hesabınızı oluşturun, ardından ayarları kendi ortamınıza göre düzenleyin."
        ],
        "tips": [
          {
            "cmd": "npm",
            "desc": "HospitalRun servisini başlatmak için kullanılan komut"
          }
        ]
      },
      "en": {
        "steps": [
          "After installing HospitalRun, open the relevant address and port in your browser.",
          "Follow the first-run wizard, create the administrator account, and adjust the settings for your environment."
        ],
        "tips": [
          {
            "cmd": "npm",
            "desc": "Command used to start the HospitalRun service"
          }
        ]
      }
    }
  },
  {
    "id": "gnumed",
    "categoryId": "health",
    "subcategoryId": "records",
    "name": "GNUmed",
    "license": "GPL-2.0",
    "url": "https://www.gnumed.de/",
    "tags": [
      "Muayenehane",
      "EHR",
      "GNU"
    ],
    "summary": {
      "tr": "Hevesli hekimler için geliştirilmiş, özgür yazılım elektronik muayenehane kaydı.",
      "en": "A free software electronic practice record developed for physicians."
    },
    "description": {
      "tr": "GNUmed; hasta geçmişi, reçete, laboratuvar sonuçları ve klinik notlarını bir arada tutar. Klinik iş akışlarını özgür ve denetlenebilir bir yazılımla yürütmek isteyen hekimlere yöneliktir.",
      "en": "GNUmed keeps patient history, prescriptions, lab results, and clinical notes together. It is aimed at physicians who want to run clinical workflows with free, auditable software."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install gnumed-client",
        "hint": "apt"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://www.gnumed.de/",
    "usage": {
      "tr": {
        "steps": [
          "GNUmed uygulamasını uygulama menüsünden veya `gnumed` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin ve güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "gnumed",
            "desc": "GNUmed uygulamasını komut satırından başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch GNUmed from your application menu or with the `gnumed` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "gnumed",
            "desc": "Launch GNUmed from the command line"
          }
        ]
      }
    }
  },
  {
    "id": "orthanc",
    "categoryId": "health",
    "subcategoryId": "records",
    "name": "Orthanc",
    "license": "GPL-3.0",
    "url": "https://www.orthanc-server.com/",
    "tags": [
      "DICOM",
      "Görüntüleme",
      "Sunucu"
    ],
    "summary": {
      "tr": "Tıbbi görüntüleri depolamak ve yayınlamak için açık kaynak DICOM sunucusu.",
      "en": "An open-source DICOM server for storing and sharing medical images."
    },
    "description": {
      "tr": "Orthanc; DICOM görüntülerini arşivler, web arayüzünden görüntülemeye açar ve eklentilerle DICOMweb, WADO-RS gibi standartları destekler. BT ve MR verilerini yönetmek için hafiftir.",
      "en": "Orthanc archives DICOM images, exposes viewing through a web interface, and supports standards such as DICOMweb and WADO-RS through plugins. It is lightweight for managing CT and MR data."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install orthanc",
        "hint": "apt"
      }
    ],
    "type": "Web",
    "docsUrl": "https://www.orthanc-server.com/",
    "usage": {
      "tr": {
        "steps": [
          "Orthanc servisini kurduktan sonra tarayıcınızdan ilgili adresi ve portu açın.",
          "İlk kurulum sihirbazını izleyip yönetici hesabınızı oluşturun, ardından ayarları kendi ortamınıza göre düzenleyin."
        ],
        "tips": [
          {
            "cmd": "Orthanc",
            "desc": "Orthanc servisini başlatmak için kullanılan komut"
          }
        ]
      },
      "en": {
        "steps": [
          "After installing Orthanc, open the relevant address and port in your browser.",
          "Follow the first-run wizard, create the administrator account, and adjust the settings for your environment."
        ],
        "tips": [
          {
            "cmd": "Orthanc",
            "desc": "Command used to start the Orthanc service"
          }
        ]
      }
    }
  },
  {
    "id": "ohif-viewer",
    "categoryId": "health",
    "subcategoryId": "records",
    "name": "OHIF Viewer",
    "license": "MIT",
    "url": "https://ohif.org/",
    "tags": [
      "DICOM",
      "Görüntüleyici",
      "Web"
    ],
    "summary": {
      "tr": "Tarayıcıda DICOM tıbbi görüntüleri görüntülemek için açık kaynak platform.",
      "en": "An open-source platform for viewing DICOM medical images in the browser."
    },
    "description": {
      "tr": "OHIF Viewer; BT, MR ve diğer DICOM serilerini çok düzlemli görüntüleme, ölçüm ve pencere ayarlarıyla sunar. Kurumların kendi görüntüleme çözümünü geliştirmesi için modern bir temeldir.",
      "en": "OHIF Viewer presents CT, MR, and other DICOM series with multiplanar views, measurements, and window controls. It is a modern base for institutions building their own imaging solution."
    },
    "install": [
      {
        "label": "Docker",
        "cmd": "docker run -d --name ohif -p 3000:80 ohif/app",
        "hint": "docker"
      }
    ],
    "type": "Web",
    "docsUrl": "https://ohif.org/",
    "usage": {
      "tr": {
        "steps": [
          "OHIF Viewer servisini kurduktan sonra tarayıcınızdan ilgili adresi ve portu açın.",
          "İlk kurulum sihirbazını izleyip yönetici hesabınızı oluşturun, ardından ayarları kendi ortamınıza göre düzenleyin."
        ],
        "tips": [
          {
            "cmd": "ohif",
            "desc": "OHIF Viewer servisini başlatmak için kullanılan komut"
          }
        ]
      },
      "en": {
        "steps": [
          "After installing OHIF Viewer, open the relevant address and port in your browser.",
          "Follow the first-run wizard, create the administrator account, and adjust the settings for your environment."
        ],
        "tips": [
          {
            "cmd": "ohif",
            "desc": "Command used to start the OHIF Viewer service"
          }
        ]
      }
    }
  },
  {
    "id": "weasis",
    "categoryId": "health",
    "subcategoryId": "records",
    "name": "Weasis",
    "license": "Apache-2.0",
    "url": "https://weasis.org/",
    "tags": [
      "DICOM",
      "Görüntüleyici",
      "Java"
    ],
    "summary": {
      "tr": "DICOM görüntülerini görüntülemek ve paylaşmak için çok platformlu açık kaynak araç.",
      "en": "A cross-platform open-source tool for viewing and sharing DICOM images."
    },
    "description": {
      "tr": "Weasis; tıbbi görüntüleri açar, ölçüm ve işaretleme yapar ve DICOM ağlarından seri indirebilir. Hastanelerin ve kliniklerin görüntüleme iş akışları için ücretsiz bir istemcidir.",
      "en": "Weasis opens medical images, performs measurements and annotations, and can retrieve series from DICOM networks. It is a free viewer client for hospital and clinic imaging workflows."
    },
    "install": [
      {
        "label": "Kaynak koddan",
        "cmd": "git clone https://github.com/nroduit/Weasis.git",
        "hint": "source"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://weasis.org/",
    "usage": {
      "tr": {
        "steps": [
          "Weasis uygulamasını uygulama menüsünden veya `weasis` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin ve güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "weasis",
            "desc": "Weasis uygulamasını komut satırından başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Weasis from your application menu or with the `weasis` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "weasis",
            "desc": "Launch Weasis from the command line"
          }
        ]
      }
    }
  },
  {
    "id": "slicer",
    "categoryId": "health",
    "subcategoryId": "records",
    "name": "3D Slicer",
    "license": "BSD-3-Clause",
    "url": "https://www.slicer.org/",
    "tags": [
      "Görüntüleme",
      "3B",
      "Araştırma"
    ],
    "summary": {
      "tr": "Tıbbi görüntü analizi ve 3B görselleştirme için araştırma platformu.",
      "en": "A research platform for medical image analysis and 3D visualisation."
    },
    "description": {
      "tr": "3D Slicer; MR, BT ve ultrasondan elde edilen verileri bölütleme, kayıt, ölçüm ve 3B modelleme için işler. Görüntü kılavuzlu cerrahi ve tıbbi araştırmalarda yaygın bir açık kaynak araçtır.",
      "en": "3D Slicer processes MR, CT, and ultrasound data for segmentation, registration, measurement, and 3D modelling. It is a common open-source tool in image-guided surgery and medical research."
    },
    "install": [
      {
        "label": "Kaynak koddan",
        "cmd": "git clone https://github.com/Slicer/Slicer.git",
        "hint": "source"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://www.slicer.org/",
    "usage": {
      "tr": {
        "steps": [
          "3D Slicer uygulamasını uygulama menüsünden veya `Slicer` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin ve güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "Slicer",
            "desc": "3D Slicer uygulamasını komut satırından başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch 3D Slicer from your application menu or with the `Slicer` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "Slicer",
            "desc": "Launch 3D Slicer from the command line"
          }
        ]
      }
    }
  },
  {
    "id": "hapi-fhir",
    "categoryId": "health",
    "subcategoryId": "records",
    "name": "HAPI FHIR",
    "license": "Apache-2.0",
    "url": "https://hapifhir.io/",
    "tags": [
      "FHIR",
      "Sağlık verisi",
      "API"
    ],
    "summary": {
      "tr": "FHIR standardında sağlık verisi sunucuları ve istemcileri geliştirmek için Java kütüphanesi.",
      "en": "A Java library for building FHIR-compliant health data servers and clients."
    },
    "description": {
      "tr": "HAPI FHIR; sağlık bilişiminde birlikte çalışabilirliği sağlayan FHIR standardının açık kaynak uygulamasıdır. Kendi sağlık API'nizi kurmak ve test etmek için hazır bir FHIR sunucusu içerir.",
      "en": "HAPI FHIR is an open-source implementation of the FHIR standard for healthcare interoperability. It includes a ready-made FHIR server for building and testing your own health APIs."
    },
    "install": [
      {
        "label": "Docker",
        "cmd": "docker run -d --name hapi-fhir -p 8080:8080 hapiproject/hapi:latest",
        "hint": "docker"
      }
    ],
    "type": "Web",
    "docsUrl": "https://hapifhir.io/",
    "usage": {
      "tr": {
        "steps": [
          "HAPI FHIR servisini kurduktan sonra tarayıcınızdan ilgili adresi ve portu açın.",
          "İlk kurulum sihirbazını izleyip yönetici hesabınızı oluşturun, ardından ayarları kendi ortamınıza göre düzenleyin."
        ],
        "tips": [
          {
            "cmd": "hapi-fhir",
            "desc": "HAPI FHIR servisini başlatmak için kullanılan komut"
          }
        ]
      },
      "en": {
        "steps": [
          "After installing HAPI FHIR, open the relevant address and port in your browser.",
          "Follow the first-run wizard, create the administrator account, and adjust the settings for your environment."
        ],
        "tips": [
          {
            "cmd": "hapi-fhir",
            "desc": "Command used to start the HAPI FHIR service"
          }
        ]
      }
    }
  },
  {
    "id": "redshift",
    "categoryId": "health",
    "subcategoryId": "tracking",
    "name": "Redshift",
    "license": "GPL-3.0-or-later",
    "url": "https://github.com/jonls/redshift",
    "tags": [
      "Ekran ışığı",
      "Gece modu",
      "Uyku"
    ],
    "summary": {
      "tr": "Günün saatine göre ekran renk sıcaklığını ayarlayan göz yorgunluğu aracı.",
      "en": "An eye-strain tool that adjusts screen colour temperature according to the time of day."
    },
    "description": {
      "tr": "Redshift, konum ve güneşin konumuna göre ekranın mavi ışığını azaltır. Akşam saatlerinde ekranı daha sıcak tonlara kaydırarak uyku düzenini destekler.",
      "en": "Redshift reduces blue light according to your location and the sun's position. It shifts the screen to warmer tones in the evening to support sleep patterns."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install redshift",
        "hint": "apt"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://github.com/jonls/redshift/blob/master/README.md",
    "usage": {
      "tr": {
        "steps": [
          "`redshift -l 41.0:29.0 -t 6500:4000` komutuyla konum ve renk sıcaklığı belirleyin.",
          "Masaüstü oturumunda otomatik başlaması için başlangıç uygulamalarına ekleyin."
        ],
        "tips": [
          {
            "cmd": "redshift -O 6500",
            "desc": "Ekran rengini geçici olarak sıfırlar"
          }
        ]
      },
      "en": {
        "steps": [
          "Set your location and colour temperature with `redshift -l 41.0:29.0 -t 6500:4000`.",
          "Add it to startup applications to run automatically in your desktop session."
        ],
        "tips": [
          {
            "cmd": "redshift -O 6500",
            "desc": "Temporarily reset the screen colour"
          }
        ]
      }
    }
  },
  {
    "id": "workrave",
    "categoryId": "health",
    "subcategoryId": "tracking",
    "name": "Workrave",
    "license": "GPL-3.0-or-later",
    "url": "https://workrave.org/",
    "tags": [
      "Mola hatırlatıcı",
      "RSI",
      "Ergonomi"
    ],
    "summary": {
      "tr": "Bilgisayar başında düzenli mola vermenizi hatırlatan ergonomi yardımcısı.",
      "en": "An ergonomics assistant that reminds you to take regular breaks at the computer."
    },
    "description": {
      "tr": "Workrave; mikromolalar ve uzun molalar için zamanlayıcılar sunarak tekrarlayan zorlanma yaralanmalarını önlemeye yardımcı olur. Mola sırasında egzersiz önerileri gösterir.",
      "en": "Workrave helps prevent repetitive strain injuries with timers for micro-breaks and long breaks. It displays exercise suggestions during breaks."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install workrave",
        "hint": "apt"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://workrave.org/documentation/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı açın ve tercihlerden çalışma ile mola sürelerini ayarlayın.",
          "Mola zamanı geldiğinde ekranda beliren sayacı takip edin."
        ],
        "tips": [
          {
            "cmd": "workrave",
            "desc": "Uygulamayı terminalden başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Open the app and set your work and break durations in Preferences.",
          "Follow the on-screen timer when it is time for a break."
        ],
        "tips": [
          {
            "cmd": "workrave",
            "desc": "Launch the app from a terminal"
          }
        ]
      }
    }
  },
  {
    "id": "rsibreak",
    "categoryId": "health",
    "subcategoryId": "tracking",
    "name": "RSIBreak",
    "license": "GPL-2.0-or-later",
    "url": "https://apps.kde.org/rsibreak/",
    "tags": [
      "Mola hatırlatıcı",
      "KDE",
      "RSI"
    ],
    "summary": {
      "tr": "KDE masaüstünde düzenli kısa ve uzun molalar planlayan hatırlatıcı.",
      "en": "A reminder for KDE that schedules regular short and long breaks."
    },
    "description": {
      "tr": "RSIBreak, klavye ve fare kullanımını izleyerek belirlenen aralıklarla mola vermenizi hatırlatır. Mola sırasında ekranı karartabilir ve sayaç gösterebilir.",
      "en": "RSIBreak monitors keyboard and mouse activity and reminds you to rest at set intervals. It can dim the screen and show a countdown during breaks."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install rsibreak",
        "hint": "apt"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://docs.kde.org/stable5/en/rsibreak/rsibreak/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı açın ve kısa ile uzun mola sürelerini ayarlayın.",
          "Mola uyarısı geldiğinde ekrandaki sayacın bitmesini bekleyin."
        ],
        "tips": [
          {
            "cmd": "rsibreak",
            "desc": "Uygulamayı terminalden başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Open the app and configure short and long break intervals.",
          "When the break prompt appears, wait for the on-screen timer to finish."
        ],
        "tips": [
          {
            "cmd": "rsibreak",
            "desc": "Launch the app from a terminal"
          }
        ]
      }
    }
  },
  {
    "id": "safeeyes",
    "categoryId": "health",
    "subcategoryId": "tracking",
    "name": "Safe Eyes",
    "license": "GPL-3.0-only",
    "url": "https://slgobinath.github.io/SafeEyes/",
    "tags": [
      "Mola",
      "Göz sağlığı",
      "Hatırlatıcı"
    ],
    "summary": {
      "tr": "Göz yorgunluğunu azaltmak için akıllı molalar planlayan açık kaynak uygulama.",
      "en": "An open-source app that schedules smart breaks to reduce eye strain."
    },
    "description": {
      "tr": "Safe Eyes; kısa ve uzun molaları otomatik planlar, mola sırasında ekranı kilitler ve göz egzersizleri önerir. Oturum süresine göre molaları uzatabilir.",
      "en": "Safe Eyes automatically schedules short and long breaks, locks the screen during breaks and suggests eye exercises. It can extend breaks based on session length."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub io.github.slgobinath.SafeEyes",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://slgobinath.github.io/SafeEyes/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı açın ve mola aralıkları ile sürelerini tercihlerden ayarlayın.",
          "Arka planda çalışırken mola zamanı geldiğinde ekranda gösterilen egzersizleri uygulayın."
        ],
        "tips": [
          {
            "cmd": "flatpak run io.github.slgobinath.SafeEyes",
            "desc": "Uygulamayı başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Open the app and set break intervals and durations in Preferences.",
          "While it runs in the background, follow the exercises shown when a break starts."
        ],
        "tips": [
          {
            "cmd": "flatpak run io.github.slgobinath.SafeEyes",
            "desc": "Launch the app"
          }
        ]
      }
    }
  },
  {
    "id": "xwrits",
    "categoryId": "health",
    "subcategoryId": "tracking",
    "name": "xwrits",
    "license": "GPL-2.0",
    "url": "https://www.cs.princeton.edu/~edward/xwrits/",
    "tags": [
      "Mola hatırlatıcı",
      "Klavye",
      "X11"
    ],
    "summary": {
      "tr": "Klavye kullanımını izleyerek el ve bilek molası hatırlatan hafif X11 aracı.",
      "en": "A lightweight X11 tool that reminds you to rest your hands and wrists while typing."
    },
    "description": {
      "tr": "xwrits, X11 üzerinde çalışan klasik bir mola hatırlatıcısıdır. Belirlenen süre boyunca yazma etkinliğini izler ve mola sırasında ekranda görsel uyarı gösterir.",
      "en": "xwrits is a classic break reminder for X11. It monitors typing activity for a set period and displays a visual prompt during the break."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install xwrits",
        "hint": "apt"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://www.cs.princeton.edu/~edward/xwrits/",
    "usage": {
      "tr": {
        "steps": [
          "`xwrits` komutunu çalıştırarak varsayılan ayarlarla başlatın.",
          "`xwrits typetime=50 breaktime=5` gibi parametrelerle süreleri özelleştirin."
        ],
        "tips": []
      },
      "en": {
        "steps": [
          "Start it with default settings by running `xwrits`.",
          "Customise durations with parameters such as `xwrits typetime=50 breaktime=5`."
        ],
        "tips": []
      }
    }
  },
  {
    "id": "health",
    "categoryId": "health",
    "subcategoryId": "tracking",
    "name": "Health",
    "icon": "dev.Cogitri.Health",
    "license": "GPL-3.0-or-later",
    "url": "https://gitlab.gnome.org/World/Health",
    "tags": [
      "Kişisel Sağlık ve Takip",
      "Sağlık ve Alışkanlık Takibi",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Spor hedeflerini takip et",
      "en": "Track your fitness goals"
    },
    "description": {
      "tr": "Sağlık, günlük kaç adım attığınızı, kilo gelişiminizi ve günlük etkinliklerinizi görselleştirebilir. Veriler Google Fit ile eşzamanlanabilir veya Sağlık’a elle girilebilir. Daha sonra Sağlık’ta görüntülenebilir ve düzenlenebilir.",
      "en": "Health can visualize how many steps you’ve made daily, your weight development over time and your daily activities. Data can be synched from Google Fit or manually entered into Health. Afterwards, it can be viewed and edited in Health."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub dev.Cogitri.Health",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://gitlab.gnome.org/World/Health",
    "usage": {
      "tr": {
        "steps": [
          "Health uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run dev.Cogitri.Health",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update dev.Cogitri.Health",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Health from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run dev.Cogitri.Health",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update dev.Cogitri.Health",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "dosage",
    "categoryId": "health",
    "subcategoryId": "tracking",
    "name": "Dosage",
    "icon": "io.github.diegopvlk.Dosage.desktop",
    "license": "GPL-3.0-only",
    "url": "https://github.com/diegopvlk/Dosage",
    "tags": [
      "Kişisel Sağlık ve Takip",
      "Sağlık ve Alışkanlık Takibi",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "İlaçlarınızı takip edin",
      "en": "Keep track of your treatments"
    },
    "description": {
      "tr": "Dozaj ile ilaç takibini kolayca yönetin: Bildirimler, Geçmiş, Çoklu Dozlar, Esnek Sıklık, Özelleştirme, Stok İzleme ve Süre Kontrolü Özellikler: Bildirimler - Doğru zamanda hatırlatıcılar Geçmiş - Hangi ilaçları aldığınızı, atladığınızı ya da unuttuğunuzu görün Dozaj yönetimi - Farklı zamanlarda çoklu doz Sıklık kipleri - Her gün, belirli günler, döngü ya da yalnızca ihtiyaç olduğunda Renk ve simge - İlacınızı şekillerle belirtin Envanter takibi - İlaç stoğunuzu izleyin ve azaldığında hatırlatılsın Süre - Başlangıç ve bitiş tarihlerini tanımlayın",
      "en": "Easily manage and track treatments with Dosage: notifications, history, multiple doses, flexible frequency, customization, stock monitoring, and duration control Features: Notifications — Get reminders at the right time History — See which medications you took, skipped or missed Dosage management — Multiple doses with different times Frequency modes — Every day, specific days, cycle or just when necessary Color and icon — Give a shape for your treatment Inventory tracking — Monitor your stock and get reminded when it's low Duration — Define the start and end dates"
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub io.github.diegopvlk.Dosage.desktop",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://github.com/diegopvlk/Dosage",
    "usage": {
      "tr": {
        "steps": [
          "Dosage uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run io.github.diegopvlk.Dosage.desktop",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update io.github.diegopvlk.Dosage.desktop",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Dosage from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run io.github.diegopvlk.Dosage.desktop",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update io.github.diegopvlk.Dosage.desktop",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  }
]);
