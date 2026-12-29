window.LP.data.addApps([
  {
    "id": "firefox",
    "categoryId": "internet",
    "subcategoryId": "browsers",
    "name": "Firefox",
    "icon": "firefox",
    "license": "MPL-2.0",
    "url": "https://www.firefox.com/",
    "tags": [
      "Web tarayıcısı",
      "Gecko",
      "Gizlilik"
    ],
    "summary": {
      "tr": "Bağımsız bir vakıf tarafından geliştirilen, gizlilik odaklı ve açık kaynak web tarayıcısı.",
      "en": "The independent, privacy-focused, open-source web browser developed by a non-profit foundation."
    },
    "description": {
      "tr": "Mozilla Firefox; açık kaynak Gecko motoru üzerine kurulu, gizlilik korumaları ve geniş eklenti ekosistemiyle gelen bir web tarayıcısıdır. Pardus ve birçok Linux dağıtımında resmî depolarda bulunur. İzleyici engelleme ve çerez koruması varsayılan olarak açıktır.",
      "en": "Mozilla Firefox is a web browser built on the open-source Gecko engine, with privacy protections and a broad extension ecosystem. It is available in the official repositories of Pardus and many Linux distributions, with tracker blocking and cookie protection enabled by default."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install firefox-esr",
        "hint": "apt"
      },
      {
        "label": "Ubuntu",
        "cmd": "sudo snap install firefox",
        "hint": "snap"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install firefox",
        "hint": "dnf"
      },
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.mozilla.firefox",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://support.mozilla.org/tr/",
    "usage": {
      "tr": {
        "steps": [
          "Tarayıcıyı kurun ve ilk açılışta varsayılan tarayıcı yapmayı kabul edin.",
          "Adres çubuğuna site adresini yazıp Enter ile açın.",
          "Ayarlar > Gizlilik ve Güvenlik bölümünden koruma düzeyini gözden geçirin.",
          "Hesap açarak yer imlerini ve parolaları cihazlar arasında eşitleyin."
        ],
        "tips": [
          {
            "cmd": "Ctrl + L",
            "desc": "Adres çubuğuna odaklanır"
          },
          {
            "cmd": "Ctrl + Shift + P",
            "desc": "Yeni gizli pencere açar"
          }
        ]
      },
      "en": {
        "steps": [
          "Install the browser and accept making it the default on first launch.",
          "Type a site address in the address bar and press Enter.",
          "Review the protection level in Settings > Privacy & Security.",
          "Sign in to sync bookmarks and passwords across devices."
        ],
        "tips": [
          {
            "cmd": "Ctrl + L",
            "desc": "Focus the address bar"
          },
          {
            "cmd": "Ctrl + Shift + P",
            "desc": "Open a new private window"
          }
        ]
      }
    }
  },
  {
    "id": "librewolf",
    "categoryId": "internet",
    "subcategoryId": "browsers",
    "name": "LibreWolf",
    "icon": "librewolf",
    "license": "MPL-2.0",
    "url": "https://librewolf.net/",
    "tags": [
      "Web tarayıcısı",
      "Gizlilik",
      "Firefox tabanlı"
    ],
    "summary": {
      "tr": "Firefox'tan türetilen, telemetriyi kaldıran ve gizlilik ayarlarını sıkılaştıran bağımsız tarayıcı.",
      "en": "An independent Firefox derivative that removes telemetry and tightens privacy defaults."
    },
    "description": {
      "tr": "LibreWolf, Firefox kaynak kodundan türetilmiş bir tarayıcıdır. Telemetri ve sponsorlu içerikleri çıkarır, arama ve gizlilik ayarlarını varsayılan olarak sıkılaştırır. Bağımsız topluluk tarafından sürdürülür ve Firefox eklentileriyle uyumludur.",
      "en": "LibreWolf is a browser derived from Firefox source code. It strips out telemetry and sponsored content and tightens search and privacy defaults. Maintained independently by a community, it remains compatible with Firefox extensions."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub io.gitlab.librewolf-community",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://librewolf.net/docs/faq/",
    "usage": {
      "tr": {
        "steps": [
          "Flatpak paketini kurun ve uygulamayı açın.",
          "İlk açılışta gizlilik ayarlarının sıkılaştırılmış geldiğini görün.",
          "Gerekirse Ayarlar bölümünden gizlilik düzeyini kendi ihtiyacınıza göre yumuşatın.",
          "Eklenti eklemek için addons.mozilla.org adresini kullanın."
        ],
        "tips": [
          {
            "cmd": "Ctrl + Shift + Delete",
            "desc": "Tarama verilerini temizleme penceresini açar"
          },
          {
            "cmd": "Gizlilik duvarı",
            "desc": "Varsayılan olarak sıkı gelir; site uyumluluğu için ayarlardan gevşetilebilir"
          }
        ]
      },
      "en": {
        "steps": [
          "Install the Flatpak package and open the app.",
          "Notice the hardened privacy defaults on first launch.",
          "Relax the privacy level in Settings if a site needs it.",
          "Install add-ons from addons.mozilla.org."
        ],
        "tips": [
          {
            "cmd": "Ctrl + Shift + Delete",
            "desc": "Open the clear browsing data dialog"
          },
          {
            "cmd": "Privacy wall",
            "desc": "Defaults are strict; relax them in settings for site compatibility"
          }
        ]
      }
    }
  },
  {
    "id": "chromium",
    "categoryId": "internet",
    "subcategoryId": "browsers",
    "name": "Chromium",
    "license": "BSD-3-Clause",
    "url": "https://www.chromium.org/",
    "tags": [
      "Web tarayıcısı",
      "Blink",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Chrome'un açık kaynak temeli; birçok tarayıcının ortak motoru.",
      "en": "The open-source foundation of Chrome and the shared engine behind many browsers."
    },
    "description": {
      "tr": "Chromium, Blink motoru üzerine kurulu açık kaynak bir tarayıcı projesidir. Google Chrome ve birçok diğer tarayıcının temelini oluşturur; açık kaynak bileşenlerle gelir ve dağıtım depolarında güncel sürümlerle sunulur. Google hesabı veya senkronizasyon servisleri içermez.",
      "en": "Chromium is an open-source browser project built on the Blink engine. It is the base for Google Chrome and many other browsers, ships only open-source components, and is updated through distribution repositories. It does not include Google account or sync services."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install chromium",
        "hint": "apt"
      },
      {
        "label": "Ubuntu",
        "cmd": "sudo snap install chromium",
        "hint": "snap"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install chromium",
        "hint": "dnf"
      },
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.chromium.Chromium",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://www.chromium.org/developers/",
    "usage": {
      "tr": {
        "steps": [
          "Paketi kurup tarayıcıyı başlatın.",
          "İlk açılışta varsayılan tarayıcı ve arama motoru tercihini belirleyin.",
          "Adres çubuğundan siteleri açın veya chromium://settings ile ayarlara ulaşın.",
          "Eklentileri Chrome Web Mağazası üzerinden kurabilirsiniz."
        ],
        "tips": [
          {
            "cmd": "Ctrl + Shift + N",
            "desc": "Gizli pencere açar"
          },
          {
            "cmd": "Ctrl + L",
            "desc": "Adres çubuğuna odaklanır"
          }
        ]
      },
      "en": {
        "steps": [
          "Install the package and launch the browser.",
          "Pick your default browser and search engine on first run.",
          "Navigate from the address bar or open chromium://settings.",
          "Extensions can be installed from the Chrome Web Store."
        ],
        "tips": [
          {
            "cmd": "Ctrl + Shift + N",
            "desc": "Open an incognito window"
          },
          {
            "cmd": "Ctrl + L",
            "desc": "Focus the address bar"
          }
        ]
      }
    }
  },
  {
    "id": "thunderbird",
    "categoryId": "internet",
    "subcategoryId": "email",
    "name": "Thunderbird",
    "icon": "thunderbird",
    "license": "MPL-2.0",
    "url": "https://www.thunderbird.net/tr/",
    "tags": [
      "E-posta",
      "Takvim",
      "OpenPGP"
    ],
    "summary": {
      "tr": "E-posta, takvim ve kişileri tek yerde toplayan açık kaynak masaüstü istemcisi.",
      "en": "An open-source desktop client that brings email, calendar, and contacts together."
    },
    "description": {
      "tr": "Mozilla Thunderbird; çoklu hesap, e-posta, takvim, görev ve adres defteri desteği sunar. OpenPGP şifreleme, akıllı klasörler ve geniş eklenti desteğiyle gelir; Pardus'un da tercih edilen e-posta istemcilerindendir.",
      "en": "Mozilla Thunderbird supports multiple accounts along with email, calendar, tasks, and an address book. It includes OpenPGP encryption, smart folders, and broad extension support, and is a common default email client on Pardus."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install thunderbird",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install thunderbird",
        "hint": "dnf"
      },
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.mozilla.Thunderbird",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://support.mozilla.org/tr/kb/thunderbird",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı açın ve e-posta adresinizle hesap ekleme sihirbazını başlatın.",
          "Gelen kutusu ve gönderilen klasörlerinin bağlantısını doğrulayın.",
          "Takvim için sol paneldeki Takvim sekmesinden bir hesap bağlayın.",
          "Ayarlar > Gizlilik ve Güvenlik bölümünden OpenPGP anahtarınızı yönetin."
        ],
        "tips": [
          {
            "cmd": "Ctrl + N",
            "desc": "Yeni ileti penceresi açar"
          },
          {
            "cmd": "F5",
            "desc": "Yeni iletileri denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Open the app and start the account wizard with your email address.",
          "Confirm the incoming and outgoing server settings.",
          "Connect a calendar account from the Calendar tab in the left panel.",
          "Manage your OpenPGP key under Settings > Privacy & Security."
        ],
        "tips": [
          {
            "cmd": "Ctrl + N",
            "desc": "Open a new message window"
          },
          {
            "cmd": "F5",
            "desc": "Check for new messages"
          }
        ]
      }
    }
  },
  {
    "id": "element",
    "categoryId": "internet",
    "subcategoryId": "messaging",
    "name": "Element",
    "icon": "element",
    "license": "AGPL-3.0",
    "url": "https://element.io/",
    "tags": [
      "Matrix",
      "Mesajlaşma",
      "Uçtan uca şifreleme"
    ],
    "summary": {
      "tr": "Matrix protokolü üzerinde çalışan, uçtan uca şifreli mesajlaşma istemcisi.",
      "en": "An end-to-end encrypted messaging client built on the Matrix protocol."
    },
    "description": {
      "tr": "Element, açık Matrix protokolünü kullanan bir mesajlaşma ve iş birliği istemcisidir. Oda sohbetleri, sesli ve görüntülü görüşme, dosya paylaşımı ve uçtan uca şifreleme sunar; kendi Matrix sunucunuzla birlikte kullanılabilir. matrix.org hesabıyla hemen başlayabilirsiniz.",
      "en": "Element is a messaging and collaboration client built on the open Matrix protocol. It offers room chats, voice and video calls, file sharing, and end-to-end encryption, and works with your own Matrix homeserver. You can start right away with a matrix.org account."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub im.riot.Riot",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://element.io/help",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı açın ve hesap oluşturun ya da mevcut oturumunuzla giriş yapın.",
          "Yeni bir oda kurup konuşmak istediğiniz kişileri davet edin.",
          "Güvenlik ayarlarından oturum doğrulamasını tamamlayın.",
          "Şifreli yedeklemeyi açarak sohbet geçmişinizi koruyun."
        ],
        "tips": [
          {
            "cmd": "Güvenlik anahtarı",
            "desc": "Yeni cihaz doğrulaması için kurtarma anahtarınızı saklayın"
          },
          {
            "cmd": "Şifreli yedekleme",
            "desc": "Eski mesajlara yeni cihazdan erişmeyi sağlar"
          }
        ]
      },
      "en": {
        "steps": [
          "Open the app and create an account or sign in to an existing one.",
          "Create a room and invite the people you want to talk to.",
          "Complete session verification in the security settings.",
          "Enable encrypted backups to protect your chat history."
        ],
        "tips": [
          {
            "cmd": "Security key",
            "desc": "Store your recovery key for verifying new devices"
          },
          {
            "cmd": "Encrypted backup",
            "desc": "Lets new devices read older messages"
          }
        ]
      }
    }
  },
  {
    "id": "signal-desktop",
    "categoryId": "internet",
    "subcategoryId": "messaging",
    "name": "Signal Desktop",
    "icon": "signal",
    "license": "GPL-3.0",
    "url": "https://signal.org/",
    "tags": [
      "Mesajlaşma",
      "Uçtan uca şifreleme",
      "Gizlilik"
    ],
    "summary": {
      "tr": "Signal uygulamasının masaüstü istemcisi; uçtan uca şifreli mesaj ve aramalar.",
      "en": "The desktop client for Signal, with end-to-end encrypted messages and calls."
    },
    "description": {
      "tr": "Signal Desktop, telefonunuzdaki Signal hesabına bağlanan bir masaüstü istemcisidir. Birebir ve grup sohbetleri, dosya paylaşımı ve görüntülü görüşmeler uçtan uca şifrelidir. Kurulum için telefonda Signal uygulamasının etkin olması gerekir.",
      "en": "Signal Desktop connects to the Signal account on your phone. One-to-one and group chats, file sharing, and video calls are end-to-end encrypted. The Signal app must be active on your phone to link the desktop client."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.signal.Signal",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://support.signal.org/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı açın ve telefondaki Signal uygulamasından QR kodu okutun.",
          "Sohbet listesinden bir kişiyi seçip mesaj göndermeye başlayın.",
          "Ayarlardan kaybolan mesajların süresini belirleyin.",
          "Uygulama kilidi için ekran kilidi seçeneğini etkinleştirin."
        ],
        "tips": [
          {
            "cmd": "QR eşleştirme",
            "desc": "Telefon > Ayarlar > Bağlı cihazlar menüsünden tarayın"
          },
          {
            "cmd": "Kaybolan mesajlar",
            "desc": "Sohbet bazında süre sınırı koyar"
          }
        ]
      },
      "en": {
        "steps": [
          "Open the app and scan the QR code from Signal on your phone.",
          "Pick a contact in the chat list and start messaging.",
          "Set the disappearing message timer in settings.",
          "Turn on screen lock for the desktop app."
        ],
        "tips": [
          {
            "cmd": "QR linking",
            "desc": "Scan from Phone > Settings > Linked devices"
          },
          {
            "cmd": "Disappearing messages",
            "desc": "Sets an expiry timer per chat"
          }
        ]
      }
    }
  },
  {
    "id": "qbittorrent",
    "categoryId": "internet",
    "subcategoryId": "torrent-rss",
    "name": "qBittorrent",
    "icon": "qbittorrent",
    "license": "GPL-2.0",
    "url": "https://www.qbittorrent.org/",
    "tags": [
      "BitTorrent",
      "RSS",
      "Web arayüzü"
    ],
    "summary": {
      "tr": "Reklamsız, hafif ve açık kaynak BitTorrent indirme istemcisi.",
      "en": "A clean, lightweight, and open-source BitTorrent client."
    },
    "description": {
      "tr": "qBittorrent, BitTorrent dosya indirme ve paylaşma için Qt tabanlı bir istemcidir. Magnet bağlantıları, RSS beslemeleri, IP filtreleri ve uzak web arayüzü sunar; reklam ve gereksiz bileşen içermez. Yalnızca yasal olarak paylaşılabilen içerikler için kullanılmalıdır.",
      "en": "qBittorrent is a Qt-based client for downloading and sharing files over BitTorrent. It offers magnet links, RSS feeds, IP filters, and a remote web interface without ads or bundled extras. Use it only for content that may legally be shared."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install qbittorrent",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install qbittorrent",
        "hint": "dnf"
      },
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.qbittorrent.qBittorrent",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://github.com/qbittorrent/qBittorrent/wiki",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı açın ve Ayarlar > İndirilenler bölümünden hedef klasörü seçin.",
          "Dosya menüsünden magnet bağlantısı ekleyin veya .torrent dosyası açın.",
          "İndirme tamamlandıktan sonra dosyaları paylaşımda (seed) bırakabilirsiniz.",
          "RSS sekmesinden beslemeleri ekleyip otomatik indirme kuralları tanımlayın."
        ],
        "tips": [
          {
            "cmd": "Ctrl + O",
            "desc": "Torrent dosyası veya magnet bağlantısı ekler"
          },
          {
            "cmd": "Web arayüzü",
            "desc": "Araçlar > Seçenekler > Web Arayüzü'nden uzaktan erişim açılabilir"
          }
        ]
      },
      "en": {
        "steps": [
          "Open the app and choose a destination folder in Settings > Downloads.",
          "Add a magnet link from the File menu or open a .torrent file.",
          "Leave completed downloads seeding if you wish to share them.",
          "Add feeds on the RSS tab and define automatic download rules."
        ],
        "tips": [
          {
            "cmd": "Ctrl + O",
            "desc": "Add a torrent file or magnet link"
          },
          {
            "cmd": "Web interface",
            "desc": "Enable remote access in Tools > Options > Web UI"
          }
        ]
      }
    }
  },
  {
    "id": "rssguard",
    "categoryId": "internet",
    "subcategoryId": "torrent-rss",
    "name": "RSS Guard",
    "license": "GPL-3.0",
    "url": "https://github.com/martinrotter/rssguard",
    "tags": [
      "RSS",
      "Atom",
      "Haber okuyucu"
    ],
    "summary": {
      "tr": "RSS ve Atom beslemelerini takip etmek için hafif ve özellikli açık kaynak haber okuyucu.",
      "en": "A lightweight, capable open-source feed reader for RSS and Atom feeds."
    },
    "description": {
      "tr": "RSS Guard, RSS, Atom ve JSON beslemelerini izlemek için Qt tabanlı bir masaüstü uygulamasıdır. Klasörler, etiketler, bildirimler ve isteğe bağlı çevrimdışı içerik sayesinde haber akışını düzenli tutar; Feedly ve Tiny Tiny RSS gibi çevrimiçi servislerle de eşitlenebilir.",
      "en": "RSS Guard is a Qt desktop application for following RSS, Atom, and JSON feeds. Folders, labels, notifications, and optional offline content keep the news flow organised, and it can synchronise with online services such as Feedly and Tiny Tiny RSS."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install rssguard",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install rssguard",
        "hint": "dnf"
      },
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub io.github.martinrotter.rssguard",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://github.com/martinrotter/rssguard",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı açın ve Feeds > Add new feed seçeneğiyle bir besleme ekleyin.",
          "Besleme adresini yapıştırıp hedef klasörü belirleyin.",
          "Bildirimleri ve otomatik güncelleme sıklığını ayarlardan düzenleyin.",
          "Okunmamışları temizlemek için araç çubuğundaki işaretleme düğmelerini kullanın."
        ],
        "tips": [
          {
            "cmd": "İçe/Dışa aktarma",
            "desc": "Beslemelerinizi OPML dosyasıyla taşıyabilirsiniz"
          },
          {
            "cmd": "Çevrimdışı okuma",
            "desc": "Tam makale içeriğini önbelleğe almak için ayarları kullanın"
          }
        ]
      },
      "en": {
        "steps": [
          "Open the app and add a feed with Feeds > Add new feed.",
          "Paste the feed address and choose a destination folder.",
          "Adjust notifications and update frequency in settings.",
          "Use the marking buttons on the toolbar to clear unread items."
        ],
        "tips": [
          {
            "cmd": "Import/Export",
            "desc": "Move your subscriptions as an OPML file"
          },
          {
            "cmd": "Offline reading",
            "desc": "Enable full-article caching in settings"
          }
        ]
      }
    }
  },
  {
    "id": "brave-browser",
    "categoryId": "internet",
    "subcategoryId": "browsers",
    "name": "Brave",
    "license": "MPL-2.0",
    "url": "https://brave.com/",
    "tags": [
      "Tarayıcı",
      "Gizlilik",
      "Chromium"
    ],
    "summary": {
      "tr": "Reklam ve izleyicileri varsayılan olarak engelleyen Chromium tabanlı gizlilik odaklı tarayıcı.",
      "en": "A Chromium-based browser that blocks ads and trackers by default with a privacy-first approach."
    },
    "description": {
      "tr": "Brave, yerleşik reklam engelleyici, parmak izi koruması ve HTTPS yükseltmesiyle gelir. Chromium eklentileriyle uyumludur ve Tor penceresiyle ek anonimlik sunar.",
      "en": "Brave ships with a built-in ad blocker, fingerprinting protection, and HTTPS upgrades. It remains compatible with Chromium extensions and adds a Tor window for extra anonymity."
    },
    "install": [
      {
        "label": "Brave deposu",
        "cmd": "curl -fsS https://dl.brave.com/install.sh | sh",
        "hint": "script"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://brave.com/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı uygulama menüsünden veya `brave-browser` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin; güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "brave-browser --incognito",
            "desc": "Gizli pencerede açar"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app from your application menu or with the `brave-browser` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "brave-browser --incognito",
            "desc": "Open a private window"
          }
        ]
      }
    }
  },
  {
    "id": "floorp",
    "categoryId": "internet",
    "subcategoryId": "browsers",
    "name": "Floorp",
    "license": "MPL-2.0",
    "url": "https://floorp.app/",
    "tags": [
      "Tarayıcı",
      "Firefox",
      "Özelleştirme"
    ],
    "summary": {
      "tr": "Firefox tabanlı, sekmeler ve çalışma alanları konusunda agresif özelleştirme sunan tarayıcı.",
      "en": "A Firefox-based browser focused on extreme customisation with workspaces and vertical tabs."
    },
    "description": {
      "tr": "Floorp, Firefox ESR üzerine inşa edilmiş olup dikey sekmeler, çalışma alanları, kenar çubuğu panelleri ve ayrıntılı gizlilik ayarları sunar. Mozilla eklenti mağazasıyla tam uyumludur.",
      "en": "Built on Firefox ESR, Floorp offers vertical tabs, workspaces, sidebar panels, and granular privacy settings while staying fully compatible with Mozilla add-ons."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub one.ablaze.floorp",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://floorp.app/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı uygulama menüsünden veya `floorp` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin; güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "floorp",
            "desc": "Floorp uygulamasını komut satırından başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app from your application menu or with the `floorp` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "floorp",
            "desc": "Launch Floorp from the command line"
          }
        ]
      }
    }
  },
  {
    "id": "falkon",
    "categoryId": "internet",
    "subcategoryId": "browsers",
    "name": "Falkon",
    "license": "GPL-3.0",
    "url": "https://www.falkon.org/",
    "tags": [
      "Tarayıcı",
      "Qt",
      "Hafif"
    ],
    "summary": {
      "tr": "Qt WebEngine kullanan hafif ve hızlı masaüstü web tarayıcısı.",
      "en": "A lightweight and fast desktop web browser powered by Qt WebEngine."
    },
    "description": {
      "tr": "Falkon, Qt teknolojileriyle geliştirilmiş sade bir tarayıcıdır; yerleşik reklam engelleme, oturum yönetimi ve güçlü bir yer imi arayüzü sunar. Eski bilgisayarlarda akıcı çalışır.",
      "en": "Falkon is a clean browser built with Qt technologies, offering built-in ad blocking, session management, and a strong bookmark interface. It runs smoothly on modest machines."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install falkon",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install falkon",
        "hint": "dnf"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://www.falkon.org/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı uygulama menüsünden veya `falkon` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin; güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "falkon",
            "desc": "Falkon uygulamasını komut satırından başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app from your application menu or with the `falkon` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "falkon",
            "desc": "Launch Falkon from the command line"
          }
        ]
      }
    }
  },
  {
    "id": "epiphany",
    "categoryId": "internet",
    "subcategoryId": "browsers",
    "name": "Web (Epiphany)",
    "license": "GPL-2.0",
    "url": "https://apps.gnome.org/Epiphany/",
    "tags": [
      "Tarayıcı",
      "GNOME",
      "WebKit"
    ],
    "summary": {
      "tr": "GNOME masaüstünün WebKit tabanlı, sade ve gizlilik dostu tarayıcısı.",
      "en": "The GNOME desktop's clean, WebKit-based browser with a privacy-friendly design."
    },
    "description": {
      "tr": "Web (Epiphany), GNOME arayüz yönergelerine uygun sade bir tarayıcı deneyimi sunar; reklam engelleme, gizli mod ve yer imi senkronizasyonu gibi temel özellikleri içerir. Sistem temalarıyla uyumludur.",
      "en": "Web (Epiphany) offers a simple browsing experience that follows GNOME design guidelines, including ad blocking, private mode, and bookmark sync. It blends in with system themes."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install epiphany-browser",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install epiphany",
        "hint": "dnf"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://apps.gnome.org/Epiphany/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı uygulama menüsünden veya `epiphany` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin; güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "epiphany",
            "desc": "Web (Epiphany) uygulamasını komut satırından başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app from your application menu or with the `epiphany` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "epiphany",
            "desc": "Launch Web (Epiphany) from the command line"
          }
        ]
      }
    }
  },
  {
    "id": "evolution",
    "categoryId": "internet",
    "subcategoryId": "email",
    "name": "Evolution",
    "license": "GPL-2.0",
    "url": "https://wiki.gnome.org/Apps/Evolution",
    "tags": [
      "E-posta",
      "Takvim",
      "GNOME"
    ],
    "summary": {
      "tr": "E-posta, takvim, görevler ve kişileri tek yerde toplayan GNOME grup yazılımı.",
      "en": "A GNOME personal information manager that brings email, calendar, tasks, and contacts together."
    },
    "description": {
      "tr": "Evolution; IMAP, Exchange ve EWS hesaplarını destekleyen tam donanımlı bir e-posta istemcisidir. Takvim ve kişiler GNOME masaüstüyle paylaşılır ve CalDAV/CardDAV hesaplarıyla senkronize edilir.",
      "en": "Evolution is a full-featured email client supporting IMAP, Exchange, and EWS accounts. Its calendar and contacts integrate with the GNOME desktop and sync via CalDAV/CardDAV."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install evolution",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install evolution",
        "hint": "dnf"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://wiki.gnome.org/Apps/Evolution",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı uygulama menüsünden veya `evolution` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin; güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "evolution",
            "desc": "Evolution uygulamasını komut satırından başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app from your application menu or with the `evolution` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "evolution",
            "desc": "Launch Evolution from the command line"
          }
        ]
      }
    }
  },
  {
    "id": "betterbird",
    "categoryId": "internet",
    "subcategoryId": "email",
    "name": "Betterbird",
    "license": "MPL-2.0",
    "url": "https://www.betterbird.eu/",
    "tags": [
      "E-posta",
      "Thunderbird",
      "Gelişmiş"
    ],
    "summary": {
      "tr": "Thunderbird'ün daha sık güncellenen, hata düzeltmeleri ve ek özellikler içeren çatalı.",
      "en": "A fine-tuned fork of Thunderbird with faster fixes and extra features."
    },
    "description": {
      "tr": "Betterbird, Thunderbird kod tabanını daha sık bakımla ve topluluk isteklerini gözeten iyileştirmelerle sunar. Bildirim, başlık görünümü ve arama konusunda ek seçenekler içerir.",
      "en": "Betterbird delivers the Thunderbird codebase with more frequent maintenance and community-requested improvements, including extra notification, header, and search options."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub eu.betterbird.Betterbird",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://www.betterbird.eu/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı uygulama menüsünden veya `betterbird` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin; güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "betterbird",
            "desc": "Betterbird uygulamasını komut satırından başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app from your application menu or with the `betterbird` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "betterbird",
            "desc": "Launch Betterbird from the command line"
          }
        ]
      }
    }
  },
  {
    "id": "mailspring",
    "categoryId": "internet",
    "subcategoryId": "email",
    "name": "Mailspring",
    "license": "GPL-3.0",
    "url": "https://www.getmailspring.com/",
    "tags": [
      "E-posta",
      "Modern",
      "Arayüz"
    ],
    "summary": {
      "tr": "Modern arayüzü, hızlı araması ve birleşik gelen kutusuyla öne çıkan açık kaynak e-posta istemcisi.",
      "en": "An open-source email client with a modern interface, fast search, and a unified inbox."
    },
    "description": {
      "tr": "Mailspring; birden fazla e-posta hesabını tek gelen kutusunda toplar, takip ve okundu bilgisi gibi üretkenlik özellikleri sunar. IMAP ve Office 365 hesaplarıyla uyumludur.",
      "en": "Mailspring gathers multiple accounts into a unified inbox and includes productivity features such as tracking and read receipts. It works with IMAP and Office 365 accounts."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub com.getmailspring.Mailspring",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://www.getmailspring.com/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı uygulama menüsünden veya `mailspring` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin; güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "mailspring",
            "desc": "Mailspring uygulamasını komut satırından başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app from your application menu or with the `mailspring` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "mailspring",
            "desc": "Launch Mailspring from the command line"
          }
        ]
      }
    }
  },
  {
    "id": "telegram-desktop",
    "categoryId": "internet",
    "subcategoryId": "messaging",
    "name": "Telegram Desktop",
    "license": "GPL-3.0",
    "url": "https://desktop.telegram.org/",
    "tags": [
      "Mesajlaşma",
      "Sohbet",
      "Bulut"
    ],
    "summary": {
      "tr": "Telegram'ın masaüstü için resmi, hızlı ve çoklu platform istemcisi.",
      "en": "The official fast desktop client for Telegram with multi-account support and cloud sync."
    },
    "description": {
      "tr": "Telegram Desktop; gruplar, kanallar, dosya paylaşımı ve gizli sohbetleri masaüstünde akıcı biçimde kullanmanızı sağlar. Sohbetler bulutta senkronize kalır ve yerel bildirimler desteklenir.",
      "en": "Telegram Desktop lets you use groups, channels, file sharing, and secret chats smoothly on the desktop. Chats stay synced in the cloud and native notifications are supported."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.telegram.desktop",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://desktop.telegram.org/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı uygulama menüsünden veya `telegram-desktop` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin; güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "telegram-desktop",
            "desc": "Telegram Desktop uygulamasını komut satırından başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app from your application menu or with the `telegram-desktop` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "telegram-desktop",
            "desc": "Launch Telegram Desktop from the command line"
          }
        ]
      }
    }
  },
  {
    "id": "session",
    "categoryId": "internet",
    "subcategoryId": "messaging",
    "name": "Session",
    "license": "GPL-3.0",
    "url": "https://getsession.org/",
    "tags": [
      "Mesajlaşma",
      "Gizlilik",
      "Onion"
    ],
    "summary": {
      "tr": "Merkezi kimlik ve telefon numarası gerektirmeyen, onion yönlendirmeli gizlilik odaklı mesajlaşma uygulaması.",
      "en": "A privacy-focused messenger with no phone number or central identity, routed over an onion network."
    },
    "description": {
      "tr": "Session, hesap oluşturmak için telefon numarası veya e-posta istemez; mesajlar dağıtık düğümler üzerinden onion yönlendirmeyle iletilir. Uçtan uca şifreli gruplar, sesli mesajlar ve dosya paylaşımı desteklenir.",
      "en": "Session requires no phone number or email to create an account, and routes messages through onion routing across decentralised nodes. It supports encrypted groups, voice messages, and file sharing."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub network.loki.Session",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://getsession.org/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı uygulama menüsünden veya `session` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin; güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "session",
            "desc": "Session uygulamasını komut satırından başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app from your application menu or with the `session` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "session",
            "desc": "Launch Session from the command line"
          }
        ]
      }
    }
  },
  {
    "id": "jami",
    "categoryId": "internet",
    "subcategoryId": "messaging",
    "name": "Jami",
    "license": "GPL-3.0",
    "url": "https://jami.net/",
    "tags": [
      "Mesajlaşma",
      "Eşten eşe",
      "Arama"
    ],
    "summary": {
      "tr": "Sunucu gerektirmeden eşten eşe şifreli mesajlaşma, sesli ve görüntülü arama sunan uygulama.",
      "en": "A peer-to-peer messaging and calling app with encrypted voice and video and no central server dependency."
    },
    "description": {
      "tr": "Jami, GNU projesi olarak geliştirilen dağıtık bir iletişim platformudur; sesli/görüntülü aramalar ve dosya paylaşımı doğrudan cihazlar arasında şifreli olarak gerçekleşir. Kendi sunucunuzu barındırma seçeneği de vardır.",
      "en": "Jami is a GNU Project distributed communication platform where encrypted calls and file transfers happen directly between devices. It also offers the option to host your own server."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install jami",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install jami",
        "hint": "dnf"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://jami.net/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı uygulama menüsünden veya `jami` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin; güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "jami",
            "desc": "Jami uygulamasını komut satırından başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app from your application menu or with the `jami` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "jami",
            "desc": "Launch Jami from the command line"
          }
        ]
      }
    }
  },
  {
    "id": "transmission",
    "categoryId": "internet",
    "subcategoryId": "torrent-rss",
    "name": "Transmission",
    "license": "GPL-2.0",
    "url": "https://transmissionbt.com/",
    "tags": [
      "Torrent",
      "İndirme",
      "Hafif"
    ],
    "summary": {
      "tr": "Sade arayüzü ve düşük kaynak kullanımıyla bilinen klasik BitTorrent istemcisi.",
      "en": "A classic BitTorrent client known for its clean interface and low resource usage."
    },
    "description": {
      "tr": "Transmission torrent indirme ve tohumlamayı kolaylaştırır; hız sınırları, uzak erişim ve zamanlama gibi işlevleri sade bir arayüzde sunar. Daemon sürümüyle başsız sunucularda da çalışır.",
      "en": "Transmission simplifies torrent downloads and seeding with speed limits, remote access, and scheduling in a clean interface. Its daemon variant runs on headless servers too."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install transmission-gtk",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install transmission-gtk",
        "hint": "dnf"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://transmissionbt.com/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı uygulama menüsünden veya `transmission-gtk` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin; güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "transmission-gtk",
            "desc": "Transmission uygulamasını komut satırından başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app from your application menu or with the `transmission-gtk` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "transmission-gtk",
            "desc": "Launch Transmission from the command line"
          }
        ]
      }
    }
  },
  {
    "id": "deluge",
    "categoryId": "internet",
    "subcategoryId": "torrent-rss",
    "name": "Deluge",
    "license": "GPL-3.0",
    "url": "https://deluge-torrent.org/",
    "tags": [
      "Torrent",
      "Eklenti",
      "İstemci/sunucu"
    ],
    "summary": {
      "tr": "Eklenti sistemi ve istemci/sunucu mimarisiyle genişletilebilir BitTorrent istemcisi.",
      "en": "An extensible BitTorrent client with a plugin system and client/server architecture."
    },
    "description": {
      "tr": "Deluge, hafif bir çekirdek üzerine eklentilerle zamanlama, RSS ve web arayüzü gibi yetenekler ekler. Uzak bir sunucuda çalışan daemon'a masaüstünden bağlanarak indirme yönetimi yapabilirsiniz.",
      "en": "Deluge adds scheduling, RSS, and a web UI through plugins on top of a lightweight core. You can manage downloads from a desktop client connected to a remote daemon."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install deluge",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install deluge",
        "hint": "dnf"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://deluge-torrent.org/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı uygulama menüsünden veya `deluge` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin; güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "deluge",
            "desc": "Deluge uygulamasını komut satırından başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app from your application menu or with the `deluge` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "deluge",
            "desc": "Launch Deluge from the command line"
          }
        ]
      }
    }
  },
  {
    "id": "newsboat",
    "categoryId": "internet",
    "subcategoryId": "torrent-rss",
    "name": "Newsboat",
    "license": "MIT",
    "url": "https://newsboat.org/",
    "tags": [
      "RSS",
      "Haber",
      "CLI"
    ],
    "summary": {
      "tr": "Uçbirimde RSS ve Atom akışlarını okumak için hızlı, klavye odaklı akış okuyucu.",
      "en": "A fast, keyboard-driven RSS and Atom feed reader for the terminal."
    },
    "description": {
      "tr": "Newsboat, aboneliklerinizi opml veya yapılandırma dosyasıyla yönetir; akışları önbelleğe alarak çevrimdışı okumaya izin verir. Açılabilir bağlantılar ve podcast kayıtlarıyla uçbirimde eksiksiz bir haber deneyimi sunar.",
      "en": "Newsboat manages subscriptions via OPML or a config file and caches feeds for offline reading. It supports opening links and podcast downloads for a complete terminal news workflow."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install newsboat",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install newsboat",
        "hint": "dnf"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://newsboat.org/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı uygulama menüsünden veya `newsboat` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin; güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "newsboat -r",
            "desc": "Tüm akışları yeniler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app from your application menu or with the `newsboat` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "newsboat -r",
            "desc": "Reload all feeds"
          }
        ]
      }
    }
  }
]);

window.LP.data.addApps([
  {
    "id": "vivaldi",
    "categoryId": "internet",
    "subcategoryId": "browsers",
    "name": "Vivaldi",
    "license": "BSD-3-Clause",
    "url": "https://vivaldi.com/",
    "tags": [
      "Tarayıcı",
      "Sekme",
      "Özelleştirme"
    ],
    "summary": {
      "tr": "Gelişmiş sekme yönetimi, paneller ve güçlü özelleştirme seçenekleri sunan Chromium tabanlı tarayıcı.",
      "en": "A Chromium-based browser with advanced tab management, panels, and deep customisation options."
    },
    "description": {
      "tr": "Vivaldi; dikey sekmeler, sekme yığınları, yerleşik reklam engelleme, notlar ve e-posta istemcisi gibi araçlarla yoğun tarayıcı kullanıcılarına hitap eder. Arayüz neredeyse tamamen kısayollar ve görünüm seçenekleriyle kişiselleştirilebilir.",
      "en": "Vivaldi targets heavy browser users with vertical tabs, tab stacks, built-in ad blocking, notes, and a mail client. Its interface can be customised almost entirely through shortcuts and appearance options."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub com.vivaldi.Vivaldi",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://vivaldi.com/",
    "usage": {
      "tr": {
        "steps": [
          "Vivaldi uygulamasını uygulama menüsünden veya `vivaldi` komutuyla başlatın.",
          "Ayarları kullanımınıza göre özelleştirin; güncellemeleri paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "vivaldi",
            "desc": "Vivaldi uygulamasını başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Vivaldi from your application menu or with the `vivaldi` command.",
          "Adjust the settings to match your workflow and keep updates coming through your package manager or the in-app updater."
        ],
        "tips": [
          {
            "cmd": "vivaldi",
            "desc": "Starts Vivaldi"
          }
        ]
      }
    }
  },
  {
    "id": "ungoogled-chromium",
    "categoryId": "internet",
    "subcategoryId": "browsers",
    "name": "Ungoogled Chromium",
    "license": "BSD-3-Clause",
    "url": "https://github.com/ungoogled-software/ungoogled-chromium",
    "tags": [
      "Chromium",
      "Gizlilik",
      "Tarayıcı"
    ],
    "summary": {
      "tr": "Google servis bağımlılıklarını kaldırarak gizliliğe odaklanan Chromium türevi tarayıcı.",
      "en": "A Chromium derivative focused on privacy by removing Google service dependencies."
    },
    "description": {
      "tr": "Ungoogled Chromium; arka plan bağlantılarını ve Google entegrasyonlarını çıkarır, güvenlik yamalarını takip eder. Eklenti desteği korunur; varsayılan davranışı sıkılaştırmak için ayarların gözden geçirilmesi önerilir.",
      "en": "Ungoogled Chromium strips background connections and Google integrations while tracking security patches. Extension support remains, though reviewing settings is recommended to tighten defaults."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub io.github.ungoogled_software.ungoogled_chromium",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://github.com/ungoogled-software/ungoogled-chromium",
    "usage": {
      "tr": {
        "steps": [
          "Ungoogled Chromium uygulamasını uygulama menüsünden veya `ungoogled-chromium` komutuyla başlatın.",
          "Ayarları kullanımınıza göre özelleştirin; güncellemeleri paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "ungoogled-chromium",
            "desc": "Ungoogled Chromium uygulamasını başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Ungoogled Chromium from your application menu or with the `ungoogled-chromium` command.",
          "Adjust the settings to match your workflow and keep updates coming through your package manager or the in-app updater."
        ],
        "tips": [
          {
            "cmd": "ungoogled-chromium",
            "desc": "Starts Ungoogled Chromium"
          }
        ]
      }
    }
  },
  {
    "id": "zen-browser",
    "categoryId": "internet",
    "subcategoryId": "browsers",
    "name": "Zen Browser",
    "license": "MPL-2.0",
    "url": "https://zen-browser.app/",
    "tags": [
      "Firefox",
      "Dikey sekme",
      "Gizlilik"
    ],
    "summary": {
      "tr": "Firefox tabanlı, dikey sekmeler ve sade çalışma alanlarıyla modern bir gezinme deneyimi sunan tarayıcı.",
      "en": "A Firefox-based browser offering a modern browsing experience with vertical tabs and focused workspaces."
    },
    "description": {
      "tr": "Zen Browser; Firefox motorunu dikey sekme çubuğu, bölünmüş görünüm, komut paleti ve çalışma alanlarıyla birleştirir. Gizlilik odaklı varsayılanlar ve tema desteğiyle özelleştirilebilir bir arayüz sunar.",
      "en": "Zen Browser combines the Firefox engine with a vertical tab bar, split view, command palette, and workspaces. It offers privacy-focused defaults and a customisable interface with theme support."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub app.zen_browser.zen",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://zen-browser.app/",
    "usage": {
      "tr": {
        "steps": [
          "Zen Browser uygulamasını uygulama menüsünden veya `zen` komutuyla başlatın.",
          "Ayarları kullanımınıza göre özelleştirin; güncellemeleri paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "zen",
            "desc": "Zen Browser uygulamasını başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Zen Browser from your application menu or with the `zen` command.",
          "Adjust the settings to match your workflow and keep updates coming through your package manager or the in-app updater."
        ],
        "tips": [
          {
            "cmd": "zen",
            "desc": "Starts Zen Browser"
          }
        ]
      }
    }
  },
  {
    "id": "qutebrowser",
    "categoryId": "internet",
    "subcategoryId": "browsers",
    "name": "qutebrowser",
    "license": "GPL-3.0",
    "url": "https://qutebrowser.org/",
    "tags": [
      "Klavye",
      "Vim",
      "Qt"
    ],
    "summary": {
      "tr": "Vim tarzı klavye kısayollarıyla tamamen klavyeden kullanılabilen hafif Qt tabanlı tarayıcı.",
      "en": "A lightweight Qt-based browser designed to be used entirely from the keyboard with Vim-style shortcuts."
    },
    "description": {
      "tr": "qutebrowser; komut modu, sekme yönetimi, yer imleri ve indirme yöneticisiyle klavye odaklı bir gezinme sunar. Python yapılandırması ve kullanıcı betikleriyle davranışı ayrıntılı biçimde özelleştirilebilir.",
      "en": "qutebrowser offers keyboard-driven browsing with a command mode, tab management, bookmarks, and downloads. Python configuration and user scripts allow detailed customisation."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install qutebrowser",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install qutebrowser",
        "hint": "dnf"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://qutebrowser.org/",
    "usage": {
      "tr": {
        "steps": [
          "qutebrowser uygulamasını uygulama menüsünden veya `qutebrowser` komutuyla başlatın.",
          "Ayarları kullanımınıza göre özelleştirin; güncellemeleri paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "qutebrowser",
            "desc": "qutebrowser uygulamasını başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch qutebrowser from your application menu or with the `qutebrowser` command.",
          "Adjust the settings to match your workflow and keep updates coming through your package manager or the in-app updater."
        ],
        "tips": [
          {
            "cmd": "qutebrowser",
            "desc": "Starts qutebrowser"
          }
        ]
      }
    }
  },
  {
    "id": "kmail",
    "categoryId": "internet",
    "subcategoryId": "email",
    "name": "KMail",
    "license": "GPL-2.0",
    "url": "https://apps.kde.org/kmail/",
    "tags": [
      "E-posta",
      "KDE",
      "IMAP"
    ],
    "summary": {
      "tr": "KDE masaüstüyle bütünleşik, IMAP ve POP3 hesaplarını yöneten olgun e-posta istemcisi.",
      "en": "A mature email client integrated with the KDE desktop that manages IMAP and POP3 accounts."
    },
    "description": {
      "tr": "KMail; birden fazla hesap, klasör kuralları, PGP/S/MIME şifreleme ve takvim entegrasyonu sunar. Akonadi altyapısıyla yerel arşivleme ve gelişmiş arama yapabilir.",
      "en": "KMail offers multiple accounts, folder filters, PGP/S/MIME encryption, and calendar integration. Through Akonadi it supports local archiving and advanced search."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install kmail",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install kmail",
        "hint": "dnf"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://apps.kde.org/kmail/",
    "usage": {
      "tr": {
        "steps": [
          "KMail uygulamasını uygulama menüsünden veya `kmail` komutuyla başlatın.",
          "Ayarları kullanımınıza göre özelleştirin; güncellemeleri paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "kmail",
            "desc": "KMail uygulamasını başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch KMail from your application menu or with the `kmail` command.",
          "Adjust the settings to match your workflow and keep updates coming through your package manager or the in-app updater."
        ],
        "tips": [
          {
            "cmd": "kmail",
            "desc": "Starts KMail"
          }
        ]
      }
    }
  },
  {
    "id": "geary",
    "categoryId": "internet",
    "subcategoryId": "email",
    "name": "Geary",
    "license": "LGPL-2.1",
    "url": "https://wiki.gnome.org/Apps/Geary",
    "tags": [
      "E-posta",
      "GNOME",
      "IMAP"
    ],
    "summary": {
      "tr": "GNOME için sade ve hızlı bir e-posta istemcisi; çoklu hesap ve bildirimleri kolayca yönetir.",
      "en": "A simple, fast email client for GNOME that makes multiple accounts and notifications easy to manage."
    },
    "description": {
      "tr": "Geary; IMAP, SMTP ve Gmail gibi sağlayıcılarla çalışır; konuşma görünümü, hızlı yanıtlama ve bildirim desteği sunar. Arayüzü sade tutarak e-posta okuma deneyimini öne çıkarır.",
      "en": "Geary works with IMAP, SMTP, and providers such as Gmail, offering conversation view, quick reply, and notifications. Its uncluttered interface focuses on the email reading experience."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install geary",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install geary",
        "hint": "dnf"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://wiki.gnome.org/Apps/Geary",
    "usage": {
      "tr": {
        "steps": [
          "Geary uygulamasını uygulama menüsünden veya `geary` komutuyla başlatın.",
          "Ayarları kullanımınıza göre özelleştirin; güncellemeleri paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "geary",
            "desc": "Geary uygulamasını başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Geary from your application menu or with the `geary` command.",
          "Adjust the settings to match your workflow and keep updates coming through your package manager or the in-app updater."
        ],
        "tips": [
          {
            "cmd": "geary",
            "desc": "Starts Geary"
          }
        ]
      }
    }
  },
  {
    "id": "claws-mail",
    "categoryId": "internet",
    "subcategoryId": "email",
    "name": "Claws Mail",
    "license": "GPL-3.0",
    "url": "https://www.claws-mail.org/",
    "tags": [
      "E-posta",
      "Hafif",
      "Eklenti"
    ],
    "summary": {
      "tr": "Düşük kaynak kullanımı ve zengin eklenti desteğiyle öne çıkan GTK tabanlı e-posta istemcisi.",
      "en": "A GTK-based email client noted for low resource use and rich plugin support."
    },
    "description": {
      "tr": "Claws Mail; hızlı arayüzü, güçlü filtreleme kuralları, RSS okuyucu ve takvim gibi eklentileriyle masaüstü e-posta yönetimi sunar. Yerel mbox ve Maildir klasörleriyle rahatça çalışır.",
      "en": "Claws Mail offers desktop email management with a fast interface, powerful filtering rules, and plugins such as RSS and calendar. It works comfortably with local mbox and Maildir folders."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install claws-mail",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install claws-mail",
        "hint": "dnf"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://www.claws-mail.org/",
    "usage": {
      "tr": {
        "steps": [
          "Claws Mail uygulamasını uygulama menüsünden veya `claws-mail` komutuyla başlatın.",
          "Ayarları kullanımınıza göre özelleştirin; güncellemeleri paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "claws-mail",
            "desc": "Claws Mail uygulamasını başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Claws Mail from your application menu or with the `claws-mail` command.",
          "Adjust the settings to match your workflow and keep updates coming through your package manager or the in-app updater."
        ],
        "tips": [
          {
            "cmd": "claws-mail",
            "desc": "Starts Claws Mail"
          }
        ]
      }
    }
  },
  {
    "id": "neomutt",
    "categoryId": "internet",
    "subcategoryId": "email",
    "name": "Neomutt",
    "license": "GPL-2.0",
    "url": "https://neomutt.org/",
    "tags": [
      "E-posta",
      "Terminal",
      "Mutt"
    ],
    "summary": {
      "tr": "Mutt tabanlı, uçbirimde güçlü klavye kısayolları ve IMAP desteği sunan e-posta istemcisi.",
      "en": "A Mutt-based terminal email client with powerful keyboard shortcuts and IMAP support."
    },
    "description": {
      "tr": "Neomutt; IMAP ve yerel posta kutularını yönetir, MIME eklerini açar, PGP imzalama ve şifreleme desteği sunar. Yapılandırma dosyası ve kabuk komutlarıyla tamamen kişiselleştirilebilir.",
      "en": "Neomutt manages IMAP and local mailboxes, handles MIME attachments, and supports PGP signing and encryption. It is fully customisable through configuration files and shell commands."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install neomutt",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install neomutt",
        "hint": "dnf"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://neomutt.org/",
    "usage": {
      "tr": {
        "steps": [
          "Neomutt aracını uçbirimde `neomutt -h` komutuyla başlatın.",
          "Komut seçeneklerini `--help` çıktısından inceleyip gereken parametreleri kendi ortamınıza göre uyarlayın."
        ],
        "tips": [
          {
            "cmd": "neomutt -h",
            "desc": "Neomutt uygulamasını başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Run the Neomutt tool in a terminal with the `neomutt -h` command.",
          "Review the available options with `--help` and adapt the parameters to your own environment."
        ],
        "tips": [
          {
            "cmd": "neomutt -h",
            "desc": "Starts Neomutt"
          }
        ]
      }
    }
  },
  {
    "id": "nheko",
    "categoryId": "internet",
    "subcategoryId": "messaging",
    "name": "Nheko",
    "license": "GPL-3.0",
    "url": "https://nheko-reborn.github.io/",
    "tags": [
      "Matrix",
      "Sohbet",
      "Qt"
    ],
    "summary": {
      "tr": "Matrix protokolü üzerinde çalışan, yerel ve hafif Qt tabanlı masaüstü sohbet istemcisi.",
      "en": "A native, lightweight Qt desktop chat client for the Matrix protocol."
    },
    "description": {
      "tr": "Nheko; uçtan uca şifreli odalar, dosya paylaşımı, sesli mesajlar, bildirimler ve çoklu hesap desteği sunar. Matrix sunucusu adresiniz ve hesabınızla hızlıca giriş yapabilirsiniz.",
      "en": "Nheko supports end-to-end encrypted rooms, file sharing, voice messages, notifications, and multiple accounts. Sign in quickly with your Matrix homeserver and account."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install nheko",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install nheko",
        "hint": "dnf"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://nheko-reborn.github.io/",
    "usage": {
      "tr": {
        "steps": [
          "Nheko uygulamasını uygulama menüsünden veya `nheko` komutuyla başlatın.",
          "Ayarları kullanımınıza göre özelleştirin; güncellemeleri paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "nheko",
            "desc": "Nheko uygulamasını başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Nheko from your application menu or with the `nheko` command.",
          "Adjust the settings to match your workflow and keep updates coming through your package manager or the in-app updater."
        ],
        "tips": [
          {
            "cmd": "nheko",
            "desc": "Starts Nheko"
          }
        ]
      }
    }
  },
  {
    "id": "delta-chat",
    "categoryId": "internet",
    "subcategoryId": "messaging",
    "name": "Delta Chat",
    "license": "GPL-3.0",
    "url": "https://delta.chat/",
    "tags": [
      "E-posta",
      "Sohbet",
      "Şifreli"
    ],
    "summary": {
      "tr": "E-posta altyapısını kullanan, hesap gerektirmeyen ve uçtan uca şifrelemeyi destekleyen sohbet uygulaması.",
      "en": "A chat application that uses email infrastructure, needs no extra account, and supports end-to-end encryption."
    },
    "description": {
      "tr": "Delta Chat, mevcut e-posta adresinizle sohbet etmenizi sağlar; mesajlar otomatik olarak OpenPGP ile şifrelenebilir. Çoklu cihaz senkronizasyonu, grup sohbetleri ve dosya paylaşımı sunar.",
      "en": "Delta Chat lets you chat with your existing email address, with messages optionally encrypted via OpenPGP. It offers multi-device sync, group chats, and file sharing."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub chat.delta.desktop",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://delta.chat/",
    "usage": {
      "tr": {
        "steps": [
          "Delta Chat uygulamasını uygulama menüsünden veya `deltachat-desktop` komutuyla başlatın.",
          "Ayarları kullanımınıza göre özelleştirin; güncellemeleri paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "deltachat-desktop",
            "desc": "Delta Chat uygulamasını başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Delta Chat from your application menu or with the `deltachat-desktop` command.",
          "Adjust the settings to match your workflow and keep updates coming through your package manager or the in-app updater."
        ],
        "tips": [
          {
            "cmd": "deltachat-desktop",
            "desc": "Starts Delta Chat"
          }
        ]
      }
    }
  },
  {
    "id": "simplex-chat",
    "categoryId": "internet",
    "subcategoryId": "messaging",
    "name": "SimpleX Chat",
    "license": "AGPL-3.0",
    "url": "https://simplex.chat/",
    "tags": [
      "Gizlilik",
      "Sohbet",
      "Merkeziyetsiz"
    ],
    "summary": {
      "tr": "Telefon numarası veya kalıcı kullanıcı kimliği gerektirmeyen, gizlilik odaklı merkeziyetsiz sohbet uygulaması.",
      "en": "A privacy-focused decentralised messenger that requires no phone number or permanent user identity."
    },
    "description": {
      "tr": "SimpleX Chat; kullanıcı kimliklerini sunucuya kaydetmeden bağlantılar kurar, uçtan uca şifreleme ve kendini imha eden mesajlar sunar. Dosya, sesli mesaj ve grup özelliklerini destekler.",
      "en": "SimpleX Chat establishes connections without registering user identities on a server and offers end-to-end encryption and disappearing messages. It supports files, voice messages, and groups."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub chat.simplex.simplex",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://simplex.chat/",
    "usage": {
      "tr": {
        "steps": [
          "SimpleX Chat uygulamasını uygulama menüsünden veya `simplex-desktop` komutuyla başlatın.",
          "Ayarları kullanımınıza göre özelleştirin; güncellemeleri paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "simplex-desktop",
            "desc": "SimpleX Chat uygulamasını başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch SimpleX Chat from your application menu or with the `simplex-desktop` command.",
          "Adjust the settings to match your workflow and keep updates coming through your package manager or the in-app updater."
        ],
        "tips": [
          {
            "cmd": "simplex-desktop",
            "desc": "Starts SimpleX Chat"
          }
        ]
      }
    }
  },
  {
    "id": "weechat",
    "categoryId": "internet",
    "subcategoryId": "messaging",
    "name": "WeeChat",
    "license": "GPL-3.0",
    "url": "https://weechat.org/",
    "tags": [
      "IRC",
      "Terminal",
      "Eklenti"
    ],
    "summary": {
      "tr": "IRC ve birçok protokolü destekleyen, uçbirimde çalışan modüler sohbet istemcisi.",
      "en": "A modular terminal chat client supporting IRC and many other protocols."
    },
    "description": {
      "tr": "WeeChat; sekmeli tamponlar, renkli temalar ve Python, Perl, Lua gibi dillerde eklentilerle genişletilebilir. Düşük kaynak kullanımıyla sunucu üzerinde veya tmux içinde sürekli açık tutulabilir.",
      "en": "WeeChat offers tabbed buffers, colour themes, and extensibility through Python, Perl, Lua, and other scripting languages. Its low resource use makes it easy to keep running in tmux or on a server."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install weechat",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install weechat",
        "hint": "dnf"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://weechat.org/",
    "usage": {
      "tr": {
        "steps": [
          "WeeChat aracını uçbirimde `weechat` komutuyla başlatın.",
          "Komut seçeneklerini `--help` çıktısından inceleyip gereken parametreleri kendi ortamınıza göre uyarlayın."
        ],
        "tips": [
          {
            "cmd": "weechat",
            "desc": "WeeChat uygulamasını başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Run the WeeChat tool in a terminal with the `weechat` command.",
          "Review the available options with `--help` and adapt the parameters to your own environment."
        ],
        "tips": [
          {
            "cmd": "weechat",
            "desc": "Starts WeeChat"
          }
        ]
      }
    }
  },
  {
    "id": "fragments",
    "categoryId": "internet",
    "subcategoryId": "torrent-rss",
    "name": "Fragments",
    "license": "GPL-3.0",
    "url": "https://gitlab.gnome.org/World/Fragments",
    "tags": [
      "BitTorrent",
      "GNOME",
      "İndirme"
    ],
    "summary": {
      "tr": "GNOME için sade arayüze sahip, Transmission tabanlı masaüstü BitTorrent istemcisi.",
      "en": "A simple GNOME desktop BitTorrent client built on Transmission."
    },
    "description": {
      "tr": "Fragments; torrent ekleme, indirme sırası ve bağlantı limitlerini kolayca yönetir; Transmission arka plan servisini kullanır. Manyet bağlantıları ve .torrent dosyalarını destekler.",
      "en": "Fragments makes adding torrents and managing queue order and connection limits easy using the Transmission background service. It supports magnet links and .torrent files."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub de.haeckerfelix.Fragments",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://gitlab.gnome.org/World/Fragments",
    "usage": {
      "tr": {
        "steps": [
          "Fragments uygulamasını uygulama menüsünden veya `fragments` komutuyla başlatın.",
          "Ayarları kullanımınıza göre özelleştirin; güncellemeleri paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "fragments",
            "desc": "Fragments uygulamasını başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Fragments from your application menu or with the `fragments` command.",
          "Adjust the settings to match your workflow and keep updates coming through your package manager or the in-app updater."
        ],
        "tips": [
          {
            "cmd": "fragments",
            "desc": "Starts Fragments"
          }
        ]
      }
    }
  },
  {
    "id": "ktorrent",
    "categoryId": "internet",
    "subcategoryId": "torrent-rss",
    "name": "KTorrent",
    "license": "GPL-2.0",
    "url": "https://apps.kde.org/ktorrent/",
    "tags": [
      "BitTorrent",
      "KDE",
      "RSS"
    ],
    "summary": {
      "tr": "Gelişmiş filtreleme, RSS ve eklentilerle gelen KDE masaüstü BitTorrent istemcisi.",
      "en": "A KDE desktop BitTorrent client with advanced filtering, RSS, and plugins."
    },
    "description": {
      "tr": "KTorrent; indirme zamanlayıcısı, bant genişliği sınırları, IP filtresi ve RSS besleme indirmeleri gibi özellikler sunar. Eklentilerle web arayüzü ve grup yönetimi eklenebilir.",
      "en": "KTorrent offers scheduling, bandwidth limits, IP filtering, and RSS feed downloads. Plugins can add a web interface and group management."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install ktorrent",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install ktorrent",
        "hint": "dnf"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://apps.kde.org/ktorrent/",
    "usage": {
      "tr": {
        "steps": [
          "KTorrent uygulamasını uygulama menüsünden veya `ktorrent` komutuyla başlatın.",
          "Ayarları kullanımınıza göre özelleştirin; güncellemeleri paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "ktorrent",
            "desc": "KTorrent uygulamasını başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch KTorrent from your application menu or with the `ktorrent` command.",
          "Adjust the settings to match your workflow and keep updates coming through your package manager or the in-app updater."
        ],
        "tips": [
          {
            "cmd": "ktorrent",
            "desc": "Starts KTorrent"
          }
        ]
      }
    }
  },
  {
    "id": "aria2",
    "categoryId": "internet",
    "subcategoryId": "torrent-rss",
    "name": "aria2",
    "license": "GPL-2.0",
    "url": "https://aria2.github.io/",
    "tags": [
      "İndirme",
      "BitTorrent",
      "Metalink"
    ],
    "summary": {
      "tr": "HTTP, FTP, BitTorrent ve Metalink destekli, çok bağlantılı hızlı komut satırı indirme yöneticisi.",
      "en": "A fast multi-connection command-line downloader supporting HTTP, FTP, BitTorrent, and Metalink."
    },
    "description": {
      "tr": "aria2; aynı dosyayı birden fazla bağlantıyla parçalı indirebilir, duraklatıp devam ettirebilir ve RPC arayüzüyle uzaktan yönetilebilir. Hafif yapısı sayesinde sunucularda ve betiklerde yaygın kullanılır.",
      "en": "aria2 downloads a file in parallel over multiple connections, can pause and resume, and is remotely manageable through its RPC interface. Its lightweight design is popular on servers and in scripts."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install aria2",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install aria2",
        "hint": "dnf"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://aria2.github.io/",
    "usage": {
      "tr": {
        "steps": [
          "aria2 aracını uçbirimde `aria2c --help` komutuyla başlatın.",
          "Komut seçeneklerini `--help` çıktısından inceleyip gereken parametreleri kendi ortamınıza göre uyarlayın."
        ],
        "tips": [
          {
            "cmd": "aria2c --help",
            "desc": "aria2 uygulamasını başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Run the aria2 tool in a terminal with the `aria2c --help` command.",
          "Review the available options with `--help` and adapt the parameters to your own environment."
        ],
        "tips": [
          {
            "cmd": "aria2c --help",
            "desc": "Starts aria2"
          }
        ]
      }
    }
  }
]);

window.LP.data.addApps([
  {
    "id": "mullvad-browser",
    "categoryId": "internet",
    "subcategoryId": "browsers",
    "name": "Mullvad Browser",
    "license": "MPL-2.0",
    "url": "https://mullvad.net/en/browser",
    "tags": [
      "Tarayıcı",
      "Gizlilik",
      "Tor"
    ],
    "summary": {
      "tr": "Mullvad ve Tor Project işbirliğiyle geliştirilen, parmak izi izlemeyi en aza indirmeye odaklanmış gizlilik tarayıcısı.",
      "en": "A privacy-focused browser made with Mullvad and the Tor Project that minimises fingerprinting and tracking."
    },
    "description": {
      "tr": "Mullvad Browser, Firefox tabanlı Tor Browser sertleştirmelerini Tor ağı olmadan kullanılabilir hale getirir. Varsayılan olarak izleyicileri, reklamları ve parmak izi toplamayı engeller; Mullvad VPN ile birlikte kullanıldığında IP adresinizi de gizler.",
      "en": "Mullvad Browser brings Firefox-based Tor Browser hardening to a regular browser without requiring the Tor network. It blocks trackers, ads and fingerprinting by default, and hides your IP address when paired with Mullvad VPN."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub net.mullvad.MullvadBrowser",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://mullvad.net/en/help/",
    "usage": {
      "tr": {
        "steps": [
          "Tarayıcıyı uygulama menüsünden veya `mullvad-browser` komutuyla başlatın.",
          "Gizlilik korumalarının güncel kalması için tarayıcıyı düzenli olarak güncelleyin."
        ],
        "tips": [
          {
            "cmd": "mullvad-browser",
            "desc": "Mullvad Browser'ı başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the browser from your application menu or with the `mullvad-browser` command.",
          "Keep the browser updated so its privacy protections stay current."
        ],
        "tips": [
          {
            "cmd": "mullvad-browser",
            "desc": "Starts Mullvad Browser"
          }
        ]
      }
    }
  },
  {
    "id": "waterfox",
    "categoryId": "internet",
    "subcategoryId": "browsers",
    "name": "Waterfox",
    "license": "MPL-2.0",
    "url": "https://www.waterfox.net/",
    "tags": [
      "Tarayıcı",
      "Firefox",
      "Özelleştirme"
    ],
    "summary": {
      "tr": "Firefox tabanlı, özelleştirmeye ve klasik eklenti desteğine önem veren açık kaynak tarayıcı.",
      "en": "A Firefox-based open-source browser focused on customisation and classic extension support."
    },
    "description": {
      "tr": "Waterfox, Firefox kod tabanından türetilen bağımsız bir tarayıcıdır. Menü, araç çubuğu ve gizlilik ayarlarında geniş özelleştirme seçenekleri sunar; Mozilla hesabı gerektirmeden kullanılabilir.",
      "en": "Waterfox is an independent browser derived from the Firefox codebase. It offers deep customisation of menus, toolbars and privacy settings and can be used without a Mozilla account."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub net.waterfox.waterfox",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://www.waterfox.net/docs/",
    "usage": {
      "tr": {
        "steps": [
          "Tarayıcıyı uygulama menüsünden veya `waterfox` komutuyla başlatın.",
          "Eklentileri ve gizlilik ayarlarını ihtiyacınıza göre özelleştirin."
        ],
        "tips": [
          {
            "cmd": "waterfox",
            "desc": "Waterfox'u başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the browser from your application menu or with the `waterfox` command.",
          "Customise extensions and privacy settings to match your needs."
        ],
        "tips": [
          {
            "cmd": "waterfox",
            "desc": "Starts Waterfox"
          }
        ]
      }
    }
  },
  {
    "id": "vesktop",
    "categoryId": "internet",
    "subcategoryId": "messaging",
    "name": "Vesktop",
    "license": "GPL-3.0",
    "url": "https://vesktop.vencord.dev/",
    "tags": [
      "Sohbet",
      "Discord",
      "Vencord"
    ],
    "summary": {
      "tr": "Vencord eklentileriyle gelen, hafif ve Linux'ta ekran paylaşımını iyileştiren açık kaynak Discord istemcisi.",
      "en": "A lightweight open-source Discord client with Vencord plugins and improved screen sharing on Linux."
    },
    "description": {
      "tr": "Vesktop, Discord web istemcisini Vencord ile birleştirerek düşük kaynak kullanımı, eklenti desteği ve PipeWire üzerinden daha iyi ekran paylaşımı sunar. Discord hesabınızla giriş yapabilirsiniz.",
      "en": "Vesktop pairs the Discord web client with Vencord for low resource use, plugin support and better screen sharing through PipeWire. You can sign in with your existing Discord account."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub dev.vencord.Vesktop",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://github.com/Vencord/Vesktop",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı başlatın ve Discord hesabınızla giriş yapın.",
          "Ekran paylaşımı için sisteminizde PipeWire'ın kurulu olduğundan emin olun."
        ],
        "tips": [
          {
            "cmd": "flatpak run dev.vencord.Vesktop",
            "desc": "Vesktop'u başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app and sign in with your Discord account.",
          "For screen sharing, make sure PipeWire is installed on your system."
        ],
        "tips": [
          {
            "cmd": "flatpak run dev.vencord.Vesktop",
            "desc": "Starts Vesktop"
          }
        ]
      }
    }
  }
]);

window.LP.data.addApps([
  {
    "id": "mattermost-desktop",
    "categoryId": "internet",
    "subcategoryId": "messaging",
    "name": "Mattermost",
    "license": "Apache-2.0",
    "url": "https://mattermost.com/",
    "tags": [
      "Ekip iletişimi",
      "Sohbet",
      "Kendi sunucun"
    ],
    "summary": {
      "tr": "Kendi sunucunuzda barındırabileceğiniz açık kaynak ekip mesajlaşma ve iş birliği platformunun masaüstü istemcisi.",
      "en": "Desktop client for the open-source team messaging and collaboration platform you can self-host."
    },
    "description": {
      "tr": "Mattermost; kanallar, doğrudan mesajlar, dosya paylaşımı ve video görüşmeleri sunan Slack benzeri bir ekip iletişim aracıdır. Şirket içi ağda veya bulutta kendi sunucunuza kurulabilir; masaüstü istemcisi bildirimleri ve birden fazla hesabı destekler.",
      "en": "Mattermost is a Slack-style team communication tool with channels, direct messages, file sharing and video calls. It can be self-hosted on-premises or in the cloud, and the desktop client supports notifications and multiple accounts."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub com.mattermost.Desktop",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://docs.mattermost.com/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı açıp sunucu adresinizi girin ve hesabınızla giriş yapın.",
          "Birden fazla ekip için hesap ekleyebilir, bildirim tercihlerini ayarlardan yönetebilirsiniz."
        ],
        "tips": [
          {
            "cmd": "flatpak run com.mattermost.Desktop",
            "desc": "Mattermost masaüstü istemcisini başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Open the app, enter your server address and sign in with your account.",
          "You can add accounts for multiple teams and manage notification preferences in the settings."
        ],
        "tips": [
          {
            "cmd": "flatpak run com.mattermost.Desktop",
            "desc": "Starts the Mattermost desktop client"
          }
        ]
      }
    }
  },
  {
    "id": "rocketchat-desktop",
    "categoryId": "internet",
    "subcategoryId": "messaging",
    "name": "Rocket.Chat",
    "license": "MIT",
    "url": "https://rocket.chat/",
    "tags": [
      "Ekip iletişimi",
      "Sohbet",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Kendi sunucunuza kurulabilen açık kaynak sohbet ve iş birliği platformunun resmî masaüstü istemcisi.",
      "en": "Official desktop client for the open-source, self-hostable chat and collaboration platform."
    },
    "description": {
      "tr": "Rocket.Chat; kanallar, özel gruplar, dosya paylaşımı, sesli ve görüntülü görüşme ile uygulama entegrasyonları sunar. Masaüstü istemcisi birden çok sunucuya bağlanabilir ve bildirimleri destekler.",
      "en": "Rocket.Chat offers channels, private groups, file sharing, voice and video calls and app integrations. The desktop client can connect to multiple servers and supports notifications."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub chat.rocket.RocketChat",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://docs.rocket.chat/",
    "usage": {
      "tr": {
        "steps": [
          "Sunucu adresinizi girip hesabınızla giriş yapın.",
          "Birden fazla çalışma alanını tek uygulamadan yönetebilirsiniz."
        ],
        "tips": [
          {
            "cmd": "flatpak run chat.rocket.RocketChat",
            "desc": "Rocket.Chat masaüstü istemcisini başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Enter your server address and sign in with your account.",
          "You can manage multiple workspaces from a single app."
        ],
        "tips": [
          {
            "cmd": "flatpak run chat.rocket.RocketChat",
            "desc": "Starts the Rocket.Chat desktop client"
          }
        ]
      }
    }
  },
  {
    "id": "jitsi-meet",
    "categoryId": "internet",
    "subcategoryId": "messaging",
    "name": "Jitsi Meet",
    "license": "Apache-2.0",
    "url": "https://jitsi.org/",
    "tags": [
      "Görüntülü görüşme",
      "Toplantı",
      "Uçtan uca şifreleme"
    ],
    "summary": {
      "tr": "Hesap gerektirmeden görüntülü toplantı yapabileceğiniz açık kaynak Jitsi Meet için masaüstü istemcisi.",
      "en": "Desktop client for Jitsi Meet, the open-source video conferencing service you can join without an account."
    },
    "description": {
      "tr": "Jitsi Meet; tarayıcıdan veya masaüstü uygulamasından hızlıca görüntülü görüşme başlatmanızı sağlar. Kendi Jitsi sunucunuza bağlanabilir, toplantı bağlantılarını paylaşabilir ve ekran paylaşımı yapabilirsiniz.",
      "en": "Jitsi Meet lets you start video meetings quickly from a browser or desktop app. You can connect to your own Jitsi server, share meeting links and present your screen."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.jitsi.jitsi-meet",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://jitsi.github.io/handbook/",
    "usage": {
      "tr": {
        "steps": [
          "Yeni bir toplantı başlatın veya toplantı bağlantısını açın.",
          "Katılımcılara bağlantıyı paylaşın; görüşme öncesi kamera ve mikrofon izinlerini kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.jitsi.jitsi-meet",
            "desc": "Jitsi Meet masaüstü uygulamasını başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Start a new meeting or open a meeting link.",
          "Share the link with participants and check camera and microphone permissions before joining."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.jitsi.jitsi-meet",
            "desc": "Starts the Jitsi Meet desktop app"
          }
        ]
      }
    }
  },
  {
    "id": "zulip",
    "categoryId": "internet",
    "subcategoryId": "messaging",
    "name": "Zulip",
    "license": "Apache-2.0",
    "url": "https://zulip.com/apps/",
    "tags": [
      "Ekip iletişimi",
      "Sohbet",
      "Konu bazlı"
    ],
    "summary": {
      "tr": "Konu başlıklarına göre düzenlenen kanallarıyla öne çıkan açık kaynak ekip sohbeti uygulamasının masaüstü istemcisi.",
      "en": "Desktop client for the open-source team chat app known for topic-based threading in every channel."
    },
    "description": {
      "tr": "Zulip, mesajları konu başlıkları altında gruplayarak kalabalık ekiplerde takibi kolaylaştırır. Kendi sunucunuza kurabilir veya barındırılan hizmeti kullanabilirsiniz; masaüstü istemcisi bildirimleri ve çoklu hesapları destekler.",
      "en": "Zulip groups messages under topics to make large teams easier to follow. You can self-host it or use the hosted service, and the desktop client supports notifications and multiple accounts."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.zulip.Zulip",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://zulip.com/help/",
    "usage": {
      "tr": {
        "steps": [
          "Kuruluşunuzun Zulip adresini girip giriş yapın.",
          "Bildirimleri ve hesap tercihlerini ayarlardan düzenleyebilirsiniz."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.zulip.Zulip",
            "desc": "Zulip masaüstü istemcisini başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Enter your organization's Zulip URL and sign in.",
          "You can adjust notifications and account preferences in the settings."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.zulip.Zulip",
            "desc": "Starts the Zulip desktop client"
          }
        ]
      }
    }
  },
  {
    "id": "gajim",
    "categoryId": "internet",
    "subcategoryId": "messaging",
    "name": "Gajim",
    "license": "GPL-3.0-only",
    "url": "https://gajim.org/",
    "tags": [
      "XMPP",
      "Mesajlaşma",
      "Şifreleme"
    ],
    "summary": {
      "tr": "XMPP/Jabber ağı üzerinden şifreli anlık mesajlaşma ve dosya paylaşımı sunan açık kaynak istemci.",
      "en": "Open-source XMPP/Jabber client offering encrypted instant messaging and file sharing."
    },
    "description": {
      "tr": "Gajim, XMPP protokolüyle çalışan hafif bir masaüstü mesajlaşma istemcisidir. OMEMO ve OpenPGP ile uçtan uca şifreleme, grup sohbetleri, dosya aktarımı ve eklenti desteği sunar.",
      "en": "Gajim is a lightweight desktop messaging client for the XMPP protocol. It offers end-to-end encryption with OMEMO and OpenPGP, group chats, file transfer and plugins."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install gajim",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install gajim",
        "hint": "dnf"
      },
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.gajim.Gajim",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://gajim.org/docs/",
    "usage": {
      "tr": {
        "steps": [
          "Hesap ekleyip XMPP sunucu adresinizi ve kullanıcı bilgilerinizi girin.",
          "Uçtan uca şifreleme için OMEMO eklentisini etkinleştirin."
        ],
        "tips": [
          {
            "cmd": "gajim",
            "desc": "Gajim'i başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Add an account with your XMPP server address and credentials.",
          "Enable the OMEMO plugin for end-to-end encryption."
        ],
        "tips": [
          {
            "cmd": "gajim",
            "desc": "Starts Gajim"
          }
        ]
      }
    }
  },
  {
    "id": "proton-mail",
    "categoryId": "internet",
    "subcategoryId": "email",
    "name": "Proton Mail",
    "license": "GPL-3.0",
    "url": "https://proton.me/mail",
    "tags": [
      "E-posta",
      "Gizlilik",
      "Şifreleme"
    ],
    "summary": {
      "tr": "Proton'un uçtan uca şifreli e-posta hizmetine masaüstünden erişim sağlayan resmî istemci.",
      "en": "Official desktop client for Proton's end-to-end encrypted email service."
    },
    "description": {
      "tr": "Proton Mail masaüstü uygulaması, Proton hesabınızdaki e-postaları şifreli olarak yönetmenizi sağlar. Takvim ve kişilerle birlikte çalışır; Linux, Windows ve macOS için resmî olarak sunulur.",
      "en": "The Proton Mail desktop app lets you manage your Proton emails with end-to-end encryption. It works alongside calendar and contacts and is officially available for Linux, Windows and macOS."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub me.proton.Mail",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://proton.me/support/mail",
    "usage": {
      "tr": {
        "steps": [
          "Proton hesabınızla giriş yapın.",
          "Ek güvenlik için iki adımlı doğrulamayı ve kurtarma yöntemlerinizi etkinleştirin."
        ],
        "tips": [
          {
            "cmd": "flatpak run me.proton.Mail",
            "desc": "Proton Mail masaüstü uygulamasını başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Sign in with your Proton account.",
          "Enable two-factor authentication and recovery methods for extra security."
        ],
        "tips": [
          {
            "cmd": "flatpak run me.proton.Mail",
            "desc": "Starts the Proton Mail desktop app"
          }
        ]
      }
    }
  },
  {
    "id": "mumble",
    "categoryId": "internet",
    "subcategoryId": "messaging",
    "name": "Mumble",
    "license": "BSD-3-Clause",
    "url": "https://www.mumble.info/",
    "tags": [
      "Sesli sohbet",
      "VoIP",
      "Düşük gecikme"
    ],
    "summary": {
      "tr": "Oyunlar ve topluluklar için düşük gecikmeli açık kaynak sesli sohbet istemcisi.",
      "en": "A low-latency open-source voice chat client for gaming and communities."
    },
    "description": {
      "tr": "Mumble, Opus ses kodlaması üzerine kurulu düşük gecikmeli bir VoIP istemcisidir. Sunucu tabanlı kanal yapısı, konum tabanlı ses ve gelişmiş gürültü önleme sunar.",
      "en": "Mumble is a low-latency VoIP client built on Opus audio coding. It offers server-based channels, positional audio and advanced noise suppression."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install mumble",
        "hint": "apt"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://www.mumble.info/documentation/",
    "usage": {
      "tr": {
        "steps": [
          "Sunucu adresini ve takma adınızı girip bağlanın.",
          "Ses sihirbazını tamamlayıp bir kanala katılın."
        ],
        "tips": [
          {
            "cmd": "mumble",
            "desc": "Uygulamayı terminalden başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Enter the server address and your nickname, then connect.",
          "Complete the audio wizard and join a channel."
        ],
        "tips": [
          {
            "cmd": "mumble",
            "desc": "Launch the app from a terminal"
          }
        ]
      }
    }
  },
  {
    "id": "fluffychat",
    "categoryId": "internet",
    "subcategoryId": "messaging",
    "name": "FluffyChat",
    "license": "AGPL-3.0-only",
    "url": "https://fluffychat.im/",
    "tags": [
      "Matrix",
      "Mesajlaşma",
      "E2EE"
    ],
    "summary": {
      "tr": "Modern ve renkli arayüzlü, açık kaynak Matrix mesajlaşma istemcisi.",
      "en": "An open-source Matrix messaging client with a modern and colourful interface."
    },
    "description": {
      "tr": "FluffyChat; Matrix ağı üzerinden uçtan uca şifreli mesajlaşma, sesli ve görüntülü görüşme ve dosya paylaşımı sunar. Kendi barındırdığınız sunuculara da bağlanabilir.",
      "en": "FluffyChat offers end-to-end encrypted messaging, voice and video calls and file sharing over the Matrix network. It can connect to self-hosted servers as well."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub im.fluffychat.Fluffychat",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://fluffychat.im/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı açın ve Matrix sunucusu adresini, kullanıcı adı ile parolayı girin.",
          "Odalara katılın veya yeni bir sohbet başlatın."
        ],
        "tips": [
          {
            "cmd": "flatpak run im.fluffychat.Fluffychat",
            "desc": "Uygulamayı başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Open the app and enter your Matrix server address, username and password.",
          "Join rooms or start a new chat."
        ],
        "tips": [
          {
            "cmd": "flatpak run im.fluffychat.Fluffychat",
            "desc": "Launch the app"
          }
        ]
      }
    }
  },
  {
    "id": "cinny",
    "categoryId": "internet",
    "subcategoryId": "messaging",
    "name": "Cinny",
    "license": "AGPL-3.0-only",
    "url": "https://cinny.in/",
    "tags": [
      "Matrix",
      "Sohbet",
      "Sade arayüz"
    ],
    "summary": {
      "tr": "Sade ve modern tasarıma sahip açık kaynak Matrix sohbet istemcisi.",
      "en": "An open-source Matrix chat client with a clean and modern design."
    },
    "description": {
      "tr": "Cinny; Matrix odaları, doğrudan mesajlar ve topluluklar için düzenli bir arayüz sunar. Uçtan uca şifreleme ve dosya paylaşımını destekler.",
      "en": "Cinny offers an organised interface for Matrix rooms, direct messages and communities. It supports end-to-end encryption and file sharing."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub in.cinny.Cinny",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://cinny.in/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı açıp Matrix sunucu adresinizle oturum açın.",
          "Odaları keşfedin veya doğrudan mesaj başlatın."
        ],
        "tips": [
          {
            "cmd": "flatpak run in.cinny.Cinny",
            "desc": "Uygulamayı başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Open the app and sign in with your Matrix server address.",
          "Explore rooms or start a direct message."
        ],
        "tips": [
          {
            "cmd": "flatpak run in.cinny.Cinny",
            "desc": "Launch the app"
          }
        ]
      }
    }
  },
  {
    "id": "webcord",
    "categoryId": "internet",
    "subcategoryId": "messaging",
    "name": "WebCord",
    "license": "MIT",
    "url": "https://github.com/SpacingBat3/WebCord",
    "tags": [
      "Discord",
      "Electron",
      "Gizlilik"
    ],
    "summary": {
      "tr": "Discord web arayüzünü masaüstü uygulaması deneyimi ve ek gizlilik ayarlarıyla saran istemci.",
      "en": "A client that wraps the Discord web interface in a desktop experience with extra privacy options."
    },
    "description": {
      "tr": "WebCord, Discord'un web sürümünü masaüstü bildirimleri, tepsi simgesi ve özelleştirilebilir gizlilik korumalarıyla çalıştırır. Açık kaynak ve hafif bir alternatiftir.",
      "en": "WebCord runs the Discord web version with desktop notifications, a tray icon and customisable privacy protections. It is a lightweight open-source alternative."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub io.github.spacingbat3.webcord",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://github.com/SpacingBat3/WebCord",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı açın ve Discord hesabınızla giriş yapın.",
          "Sunucu ve doğrudan mesajlarınızı masaüstü uygulaması gibi kullanın."
        ],
        "tips": [
          {
            "cmd": "flatpak run io.github.spacingbat3.webcord",
            "desc": "Uygulamayı başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Open the app and sign in with your Discord account.",
          "Use your servers and direct messages as in a desktop app."
        ],
        "tips": [
          {
            "cmd": "flatpak run io.github.spacingbat3.webcord",
            "desc": "Launch the app"
          }
        ]
      }
    }
  },
  {
    "id": "fractal",
    "categoryId": "internet",
    "subcategoryId": "messaging",
    "name": "Fractal",
    "license": "GPL-3.0-or-later",
    "url": "https://gitlab.gnome.org/World/fractal",
    "tags": [
      "Matrix",
      "GNOME",
      "GTK"
    ],
    "summary": {
      "tr": "GNOME masaüstü için tasarlanmış Matrix grup sohbeti istemcisi.",
      "en": "A Matrix group messaging client designed for the GNOME desktop."
    },
    "description": {
      "tr": "Fractal, Matrix protokolü üzerinden şifreli oda sohbetleri, dosya paylaşımı ve bildirimler sunar. GTK arayüzüyle GNOME masaüstüne uyumludur.",
      "en": "Fractal provides encrypted room chats, file sharing and notifications over the Matrix protocol. Its GTK interface fits the GNOME desktop."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.gnome.Fractal",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://gitlab.gnome.org/World/fractal",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı açın ve Matrix hesabınızla giriş yapın.",
          "Odalarınızı ve doğrudan mesajlarınızı listeleyip sohbet edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.gnome.Fractal",
            "desc": "Uygulamayı başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Open the app and sign in with your Matrix account.",
          "Browse your rooms and direct messages and start chatting."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.gnome.Fractal",
            "desc": "Launch the app"
          }
        ]
      }
    }
  },
  {
    "id": "liferea",
    "categoryId": "internet",
    "subcategoryId": "torrent-rss",
    "name": "Liferea",
    "license": "GPL-2.0-or-later",
    "url": "https://liferea.sourceforge.io/",
    "tags": [
      "RSS",
      "Atom",
      "Haber"
    ],
    "summary": {
      "tr": "GTK tabanlı, çevrimdışı okuma destekli masaüstü RSS/Atom besleme okuyucusu.",
      "en": "A GTK-based desktop RSS/Atom feed reader with offline reading support."
    },
    "description": {
      "tr": "Liferea; haber beslemelerini klasörlerde düzenlemenizi, okunmamışları takip etmenizi ve çevrimdışı okumanızı sağlar. Eklentilerle ek hizmetlere bağlanabilir.",
      "en": "Liferea lets you organise news feeds in folders, track unread items and read offline. Plugins connect it to additional services."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install liferea",
        "hint": "apt"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://liferea.sourceforge.io/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı açın ve Feed > New Feed ile bir RSS adresi ekleyin.",
          "Akışları klasörlerde düzenleyip okunmamışları takip edin."
        ],
        "tips": [
          {
            "cmd": "liferea",
            "desc": "Uygulamayı terminalden başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Open the app and add an RSS address with Feed > New Feed.",
          "Organise feeds in folders and follow unread items."
        ],
        "tips": [
          {
            "cmd": "liferea",
            "desc": "Launch the app from a terminal"
          }
        ]
      }
    }
  },
  {
    "id": "akregator",
    "categoryId": "internet",
    "subcategoryId": "torrent-rss",
    "name": "Akregator",
    "license": "GPL-2.0-or-later",
    "url": "https://apps.kde.org/akregator/",
    "tags": [
      "RSS",
      "KDE",
      "Haber akışı"
    ],
    "summary": {
      "tr": "KDE için sekmeli ve bildirim destekli RSS besleme okuyucusu.",
      "en": "The KDE RSS feed reader with tabs and notification support."
    },
    "description": {
      "tr": "Akregator; RSS ve Atom akışlarını klasörlerde toplar, sekmelerde açar ve yeni içerikler için bildirim gösterebilir. KDE PIM ekosistemiyle entegre çalışır.",
      "en": "Akregator collects RSS and Atom feeds in folders, opens them in tabs and can notify about new content. It integrates with the KDE PIM ecosystem."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install akregator",
        "hint": "apt"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://docs.kde.org/stable5/en/kdepim/akregator/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı açın ve Feed > Add Feed ile akış adresi ekleyin.",
          "Klasörler oluşturup makaleleri okundu olarak işaretleyin."
        ],
        "tips": [
          {
            "cmd": "akregator",
            "desc": "Uygulamayı terminalden başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Open the app and add a feed address with Feed > Add Feed.",
          "Create folders and mark articles as read."
        ],
        "tips": [
          {
            "cmd": "akregator",
            "desc": "Launch the app from a terminal"
          }
        ]
      }
    }
  },
  {
    "id": "nicotine-plus",
    "categoryId": "internet",
    "subcategoryId": "torrent-rss",
    "name": "Nicotine+",
    "license": "GPL-3.0-or-later",
    "url": "https://nicotine-plus.org/",
    "tags": [
      "Soulseek",
      "P2P",
      "Müzik"
    ],
    "summary": {
      "tr": "Soulseek ağına bağlanan açık kaynak masaüstü P2P dosya paylaşım istemcisi.",
      "en": "An open-source desktop P2P file-sharing client that connects to the Soulseek network."
    },
    "description": {
      "tr": "Nicotine+, Soulseek ağı üzerinde müzik ve dosya aramayı, indirme kuyruklarını ve arkadaş listelerini yönetir. Sohbet odaları ve paylaşım kuralları sunar.",
      "en": "Nicotine+ searches for music and files on the Soulseek network and manages download queues and buddy lists. It includes chat rooms and sharing rules."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install nicotine",
        "hint": "apt"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://nicotine-plus.org/doc/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı açın, kullanıcı adı ve parola belirleyerek giriş yapın.",
          "Arama sekmesinden paylaşılan dosyaları arayıp indirme kuyruğuna ekleyin."
        ],
        "tips": [
          {
            "cmd": "nicotine",
            "desc": "Uygulamayı terminalden başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Open the app and sign in by choosing a username and password.",
          "Search shared files from the Search tab and add them to the download queue."
        ],
        "tips": [
          {
            "cmd": "nicotine",
            "desc": "Launch the app from a terminal"
          }
        ]
      }
    }
  },
  {
    "id": "dialect",
    "categoryId": "internet",
    "subcategoryId": "messaging",
    "name": "Dialect",
    "icon": "app.drey.Dialect",
    "license": "GPL-3.0-or-later",
    "url": "https://dialectapp.org/",
    "tags": [
      "İnternet ve İletişim",
      "Mesajlaşma",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Diller arasında çevir",
      "en": "Translate between languages"
    },
    "description": {
      "tr": "GNOME için çeviri uygulaması. Özellikler: Google Translate tabanlı çeviri LibreTranslate API tabanlı çeviri, herhangi bir çevrim içi örneği kullanmanıza izin verir Lingva Translate API tabanlı çeviri Bing tabanlı çeviri Yandex tabanlı çeviri DeepL tabanlı çeviri Metinden sese Çeviri geçmişi Otomatik dil algılama Pano düğmeleri",
      "en": "A translation app for GNOME. Features: Translation based on Google Translate Translation based on the LibreTranslate API, allowing you to use any public instance Translation based on Lingva Translate API Translation based on Bing Translation based on Yandex Translation based on DeepL Text to speech Translation history Automatic language detection Clipboard buttons"
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub app.drey.Dialect",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://github.com/dialect-app/dialect/discussions/",
    "usage": {
      "tr": {
        "steps": [
          "Dialect uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run app.drey.Dialect",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update app.drey.Dialect",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Dialect from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run app.drey.Dialect",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update app.drey.Dialect",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "wike",
    "categoryId": "internet",
    "subcategoryId": "messaging",
    "name": "Wike",
    "icon": "com.github.hugolabe.Wike",
    "license": "GPL-3.0-or-later",
    "url": "https://hugolabe.github.io/Wike/",
    "tags": [
      "İnternet ve İletişim",
      "Mesajlaşma",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Wikipedia makalelerini arayın ve okuyun",
      "en": "Search and read Wikipedia articles"
    },
    "description": {
      "tr": "Wike, GNOME Masaüstü için Wikipedia okuyucusudur. Çevrimiçi ansiklopedinin tüm içeriğine, makalelerin daha basit ve dikkat dağıtıcı olmayan görünümü ile yerel uygulama ile erişimeyi sağlar. 300ʼden fazla dili destekler ve masaüstü aramalarıyla tümleşik olarak herhangi bir içeriği bulmayı kolaylaştıran öneriler sunar. Diğer özellikler şunlardır: birden fazla liste içeren yer imleri, makale içindekiler tablosu, tarih, metin aramaları ve çok daha fazlası...",
      "en": "Wike is a Wikipedia reader for the GNOME Desktop. Provides access to all the content of this online encyclopedia in a native application, with a simpler and distraction-free view of articles. It supports more than 300 languages and integrates with desktop searches, providing suggestions that make it easier to find any content. Other features are: bookmarks with multiple lists, article table of contents, history, text searches and much more…"
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub com.github.hugolabe.Wike",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://github.com/hugolabe/Wike",
    "usage": {
      "tr": {
        "steps": [
          "Wike uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run com.github.hugolabe.Wike",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update com.github.hugolabe.Wike",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Wike from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run com.github.hugolabe.Wike",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update com.github.hugolabe.Wike",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "comic-sticks",
    "categoryId": "internet",
    "subcategoryId": "messaging",
    "name": "Comic Sticks",
    "icon": "com.github.rkoesters.xkcd-gtk",
    "license": "GPL-3.0+",
    "url": "https://github.com/rkoesters/xkcd-gtk",
    "tags": [
      "İnternet ve İletişim",
      "Mesajlaşma",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "xkcd'yi okuyun: aşk, iğneleme, matematik ve dil ile ilgi bir web çizgi romanı",
      "en": "Read xkcd: a webcomic of romance, sarcasm, math, and language"
    },
    "description": {
      "tr": "Karikatürler, hızlı çizgi roman arama, çevrimdışı çalışma ve sezgisel klavye kısayollarıyla xkcd karikatürlerini masaüstünüze getirir. Özellikler: Karikatür ara Yer imleriyle karikatürleri takip edin Karikatürleri daha sonra çevrimdışı görüntülemek için önbelleğe al Gece geç saatlerde okumak için koyu kip Karikatür üst verisini görüntüle",
      "en": "Comic Sticks brings xkcd comics to your desktop with quick comic searching, offline browsing, and intuitive keyboard shortcuts. Features: Search for comics Keep track of comics with bookmarks Cache comics for later offline viewing Dark mode for late night reading View comic metadata Quickly access comic explainations via explainxkcd.com"
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub com.github.rkoesters.xkcd-gtk",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://github.com/rkoesters/xkcd-gtk",
    "usage": {
      "tr": {
        "steps": [
          "Comic Sticks uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run com.github.rkoesters.xkcd-gtk",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update com.github.rkoesters.xkcd-gtk",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Comic Sticks from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run com.github.rkoesters.xkcd-gtk",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update com.github.rkoesters.xkcd-gtk",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "video-downloader",
    "categoryId": "internet",
    "subcategoryId": "messaging",
    "name": "Video Downloader",
    "icon": "com.github.unrud.VideoDownloader",
    "license": "GPL-3.0-or-later",
    "url": "https://github.com/Unrud/video-downloader",
    "tags": [
      "İnternet ve İletişim",
      "Mesajlaşma",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "İnternet sitelerinden video indirin",
      "en": "Download web videos"
    },
    "description": {
      "tr": "Kullanımı kolay bir arayüz ile web sitelerinden video indirin. Aşağıdaki özellikleri sağlar: Videoları MP3'e dönüştür Parola korumalı ve özel videoları destekler Tek videoları veya tüm çalma listelerini indirin Kalite taleplerinize göre kendiliğinden video biçimi seçer yt-dlp temelli.",
      "en": "Download videos from websites with an easy-to-use interface. Provides the following features: Convert videos to MP3 Supports password-protected and private videos Download single videos or whole playlists Automatically selects a video format based on your quality demands Based on yt-dlp."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub com.github.unrud.VideoDownloader",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://github.com/Unrud/video-downloader",
    "usage": {
      "tr": {
        "steps": [
          "Video Downloader uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run com.github.unrud.VideoDownloader",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update com.github.unrud.VideoDownloader",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Video Downloader from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run com.github.unrud.VideoDownloader",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update com.github.unrud.VideoDownloader",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "flare",
    "categoryId": "internet",
    "subcategoryId": "messaging",
    "name": "Flare",
    "icon": "de.schmidhuberj.Flare",
    "license": "AGPL-3.0",
    "url": "https://mobile.schmidhuberj.de/flare",
    "tags": [
      "İnternet ve İletişim",
      "Mesajlaşma",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Signal üstünden arkadaşlarınla sohbet et",
      "en": "Chat with your friends on Signal"
    },
    "description": {
      "tr": "Flare, Signal için resmi olmayan bir uygulamadır. Geliştirme aşamasındadır ve resmi Signal uygulamalarının sahip olduğu tüm özellikleri içermemektedir. Daha çok bilgiyi özellik yol haritasında bulabilirsiniz. Lütfen bu uygulamayı kullanmanın, resmi Signal uygulamalarını kullanmaya kıyasla güvenliğinizi muhtemelen daha da kötüleştireceğini unutmayın. Hassas verileri işlerken dikkatli kullanın. Güvenlik hakkında daha fazla bilgi için projenin README dosyasına bakın.",
      "en": "Flare is an unofficial app for Signal. It is still in development and doesn't include all the features that the official Signal apps do. More information can be found on its feature roadmap. Please note that using this application will probably worsen your security compared to using official Signal applications. Use with care when handling sensitive data. Look at the projects README for more information about security."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub de.schmidhuberj.Flare",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://gitlab.com/schmiddi-on-mobile/flare",
    "usage": {
      "tr": {
        "steps": [
          "Flare uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run de.schmidhuberj.Flare",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update de.schmidhuberj.Flare",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Flare from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run de.schmidhuberj.Flare",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update de.schmidhuberj.Flare",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "tuba",
    "categoryId": "internet",
    "subcategoryId": "messaging",
    "name": "Tuba",
    "icon": "dev.geopjr.Tuba",
    "license": "GPL-3.0-only",
    "url": "https://tuba.geopjr.dev/",
    "tags": [
      "İnternet ve İletişim",
      "Mesajlaşma",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Fediverseʼe Göz Atın",
      "en": "Browse the Fediverse"
    },
    "description": {
      "tr": "GNOME için Tuba ile federe sosyal ağı keşfedin. Mastodon, GoToSocial, Akkoma ve benzeri popüler Fediverse platformlarını destekleyerek en sevdiğiniz topluluklara, ailenize ve arkadaşlarınıza bağlı kalın! Fediverse, kullanıcıların farklı ağlar ve sunucular arasında iletişim kurmasına ve içerik paylaşmasını sağlayan, birbirine bağlı birden fazla platform ve topluluktan oluşan merkezi olmayan bir sosyal ağdır. Kullanıcı gizliliğini ve veri sahipliğini teşvik eder ve merkezi sosyal medya platformlarına bir alternatif sunar.",
      "en": "Explore the federated social web with Tuba for GNOME. Stay connected to your favorite communities, family and friends with support for popular Fediverse platforms like Mastodon, GoToSocial, Akkoma & more! The Fediverse is a decentralized social network that consists of multiple interconnected platforms and communities, allowing users to communicate and share content across different networks and servers. It promotes user privacy and data ownership, and offers an alternative to centralized social media platforms."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub dev.geopjr.Tuba",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://matrix.to/#/#tuba:gnome.org",
    "usage": {
      "tr": {
        "steps": [
          "Tuba uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run dev.geopjr.Tuba",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update dev.geopjr.Tuba",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Tuba from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run dev.geopjr.Tuba",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update dev.geopjr.Tuba",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "mimick",
    "categoryId": "internet",
    "subcategoryId": "messaging",
    "name": "Mimick",
    "icon": "dev.nicx.mimick",
    "license": "GPL-3.0-or-later",
    "url": "https://mimick.nicx.dev",
    "tags": [
      "İnternet ve İletişim",
      "Mesajlaşma",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Fotoğraflarınızı yedekleyin ve göz atın",
      "en": "Back up and browse your photos"
    },
    "description": {
      "tr": "Mimick, kendi sunucunuzda barındırılan Immich sunucuları için yerel bir Linux masaüstü istemcisidir. Arka planda klasörlerinizi izler ve fotoğraf ile videoları sunucunuzla otomatik olarak eşzamanlar. Klasör başına eşzamanlama yöntemleri: yalnızca yükleme, yalnızca indirme veya isteğe bağlı silme yansıtmalı tam çift yönlü eşzamanlama. Zaman tünelinize göz atmak, albümleri yönetmek ve Akıllı Arama, OCR ve üst veri süzgeçleriyle arama yapmak için yerleşik Kitaplık Görünümü. Güvenilir aktarımlar için SHA-1 tekilleştirme, paralel yükleme iş parçacıkları ve çevrim dışı yeniden deneme kuyruğu.",
      "en": "Mimick is a native Linux desktop client for self-hosted Immich servers. It monitors your folders in the background and automatically syncs photos and videos to your server. Per-folder sync methods: upload only, download only, or full bidirectional sync with optional deletion mirroring. Built-in Library View for browsing your timeline, managing albums, and searching with Smart Search, OCR, and metadata filters. SHA-1 deduplication, parallel upload workers, and offline retry queue for reliable transfers. Environment-aware: automatically pauses on battery or metered connections."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub dev.nicx.mimick",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://github.com/nicx17/mimick/wiki",
    "usage": {
      "tr": {
        "steps": [
          "Mimick uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run dev.nicx.mimick",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update dev.nicx.mimick",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Mimick from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run dev.nicx.mimick",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update dev.nicx.mimick",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "dino",
    "categoryId": "internet",
    "subcategoryId": "messaging",
    "name": "Dino",
    "icon": "im.dino.Dino",
    "license": "GPL-3.0+",
    "url": "https://dino.im",
    "tags": [
      "İnternet ve İletişim",
      "Mesajlaşma",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Modern XMPP Sohbet İstemcisi",
      "en": "Modern XMPP chat client"
    },
    "description": {
      "tr": "Dino masaüstü bilgisayarlar için modern, açık kaynaklı bir sohbet uygulamasıdır. Gizlilik hassasiyetinizi göz önünde bulundurarak temiz ve güvenilir bir Jabber/XMPP deneyimi sunmaya odaklanır. OMEMO ve OpenPGP ile baştan sona şifreleme destekler ve \"okundu\" bilgisi, \"yazıyor...\" bildirimi gibi gizlilikle alakalı özelliklerin ayarlanabilmesini sağlar. Dino sunucudan konuşma geçmişini sunucudan çeker ve diğer cihazlara senkronize eder.",
      "en": "Dino is a modern open-source chat client for the desktop. It focuses on providing a clean and reliable Jabber/XMPP experience while having your privacy in mind. It supports end-to-end encryption with OMEMO and OpenPGP and allows configuring privacy-related features such as read receipts and typing notifications. Dino fetches history from the server and synchronizes messages with other devices."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub im.dino.Dino",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://github.com/dino/dino",
    "usage": {
      "tr": {
        "steps": [
          "Dino uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run im.dino.Dino",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update im.dino.Dino",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Dino from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run im.dino.Dino",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update im.dino.Dino",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "kaidan",
    "categoryId": "internet",
    "subcategoryId": "messaging",
    "name": "Kaidan",
    "icon": "im.kaidan.kaidan",
    "license": "GPL-3.0+",
    "url": "https://kaidan.im",
    "tags": [
      "İnternet ve İletişim",
      "Mesajlaşma",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Her aygıt için çağdaş sohbet uygulaması",
      "en": "Modern chat app for every device"
    },
    "description": {
      "tr": "Kaidan, her tür aygıt için kullanıcı dostu ve çağdaş teknolojilerle yaratılmış bir sohbet uygulamasıdır. Açık bir sohbet protokolü olan XMPP’yi (Jabber) kullanır. Diğer sohbet uygulamalarının aksine, belirli bir hizmet sağlayıcıya bağlı kalmazsınız. Kaidan henüz kimi temel özellikleri desteklemez ve kararlılık sorunları olabilir. Ancak onu iyileştirmek için elimizden gelenin en iyisini yapıyoruz!",
      "en": "Kaidan is a user-friendly and modern chat app for every device. It uses the open communication protocol XMPP (Jabber). Unlike other chat apps, you are not dependent on one specific service provider. Kaidan does not have all basic features yet and has still some stability issues. But we do our best to improve it!"
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub im.kaidan.kaidan",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://invent.kde.org/network/kaidan/-/wikis/home",
    "usage": {
      "tr": {
        "steps": [
          "Kaidan uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run im.kaidan.kaidan",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update im.kaidan.kaidan",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Kaidan from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run im.kaidan.kaidan",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update im.kaidan.kaidan",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "komikku",
    "categoryId": "internet",
    "subcategoryId": "messaging",
    "name": "Komikku",
    "icon": "info.febvre.Komikku",
    "license": "GPL-3.0-or-later",
    "url": "https://apps.gnome.org/Komikku/",
    "tags": [
      "İnternet ve İletişim",
      "Mesajlaşma",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Manga & çizgi romanları keşfet ve oku",
      "en": "Discover and read manga & comics"
    },
    "description": {
      "tr": "Basit, zarif ve uyarlanabilir arayüzü ile bu okuyucu, serilerinizi kolaylıkla aramanızı, sıralamanızı ve okumanızı sağlar. Komikkuʼyu neden seveceksiniz? Düzinelerce sunucudan çevrim içi ve çevrim dışı okuma Yerel olarak depolanan seriler için destek (CBZ/CBR/CBT, EPUB ve PDF formatlarında) Sağdan Sola, Soldan Sağa, Dikey ve Webtoon okuma kipleri Çeşitli gezinti türlerini destekler: klavye ok tuşları, fare tıklaması veya dokunma yoluyla sağ ve sol gezinme düzeni (dokunmatik yüzey/dokunmatik ekran), fare tekerleği, 2 parmakla kaydırma hareketi (dokunmatik yüzey), kaydırma hareketi (dokunmatik ekran) Kitaplığınızı...",
      "en": "With its simple, elegant and adaptive interface, this reader lets you search, sort and read your series with ease. Why you will love Komikku? Online and offline reading from dozens of servers Support for locally stored series (in CBZ/CBR/CBT, EPUB and PDF formats) RTL, LTR, Vertical and Webtoon reading modes Double page view Support several types of navigation: keyboard arrow keys, right and left navigation layout via mouse click or tapping (touchpad/touch screen), mouse wheel, 2-fingers swipe gesture (touchpad), swipe gesture (touch screen) Categories to organize your library OCR Translator Automatic tracking..."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub info.febvre.Komikku",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://codeberg.org/valos/Komikku",
    "usage": {
      "tr": {
        "steps": [
          "Komikku uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run info.febvre.Komikku",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update info.febvre.Komikku",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Komikku from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run info.febvre.Komikku",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update info.febvre.Komikku",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "aerion",
    "categoryId": "internet",
    "subcategoryId": "email",
    "name": "Aerion",
    "icon": "io.github.hkdb.Aerion",
    "license": "Apache-2.0",
    "url": "https://aerion.3df.io",
    "tags": [
      "İnternet ve İletişim",
      "E-posta",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Linux için hafif, açık kaynaklı e-posta istemcisi",
      "en": "Lightweight open-source email client for Linux"
    },
    "description": {
      "tr": "Aerion, Geary'den esinlenen; kaynak verimliliğine ve temiz bir kullanıcı deneyimine odaklanan modern ve hafif bir e-posta istemcisidir. Özellikler: Birleşik gelen kutusuyla birden çok e-posta hesabı Gmail, Outlook ve genel IMAP/SMTP desteği Konu dizisi (thread) görünümü TipTap düzenleyicili zengin metin (WYSIWYG) ileti oluşturucu Otomatik tamamlama için kişi senkronizasyonu (CardDAV, Google, Microsoft) Koyu tema, birden çok renk teması ve kendi özel temalarınız Özelleştirilebilir Vim tarzı kısayollarla klavyeye uygun gezinme Komut başlatıcı: tek bir kutudan hesaplara ve klasörlere geçin, Ayarlar'ı açın veya tüm...",
      "en": "Aerion is a modern, lightweight email client inspired by Geary, focused on resource efficiency and a clean user experience. Features: Multiple email accounts with unified inbox Support for Gmail, Outlook, and generic IMAP/SMTP Conversation threading Rich text WYSIWYG composer with TipTap editor Contact sync (CardDAV, Google, Microsoft) for auto-completion Dark mode, multiple color themes, and your own custom themes Keyboard-friendly navigation with customizable, vim-style shortcuts Command launcher: jump to accounts and folders, open Settings, or search mail across all accounts from one box Local and IMAP server..."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub io.github.hkdb.Aerion",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://aerion.3df.io/docs/intro",
    "usage": {
      "tr": {
        "steps": [
          "Aerion uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run io.github.hkdb.Aerion",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update io.github.hkdb.Aerion",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Aerion from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run io.github.hkdb.Aerion",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update io.github.hkdb.Aerion",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "karere",
    "categoryId": "internet",
    "subcategoryId": "messaging",
    "name": "Karere",
    "icon": "io.github.tobagin.karere",
    "license": "GPL-3.0-or-later",
    "url": "https://github.com/tobagin/karere",
    "tags": [
      "İnternet ve İletişim",
      "Mesajlaşma",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "WhatsApp'ta Sohbet Et",
      "en": "Chat on WhatsApp"
    },
    "description": {
      "tr": "Karere, WhatsApp'ı yerel bir görünüm ve hisle Linux masaüstünüze getirir. Ortamınızla sorunsuz biçimde bütünleşir; sisteminizin temasına ve iş akışına saygı duyan temiz, modern bir arayüz sunar. WhatsApp Web'i sararak en güncel tüm özelliklere erişebilmenizi sağlarken güçlü masaüstüne özgü yetenekler de ekler. Temel özellikler şunlardır: Yerel sistem bildirimleri ve tepsi simgesi desteği Her seferinde QR kodu taramanıza gerek kalmaması için kalıcı oturum açma oturumları Gizlilik denetimleri ve kapsamlı yazım denetimi ayarları Donanım hızlandırması ile akıcı başarım Metin ve görseller için düzgün pano bütünleşmesi",
      "en": "Karere brings WhatsApp to your Linux desktop with a native look and feel. It integrates seamlessly with your environment, offering a clean, modern interface that respects your system's theme and workflow. By wrapping WhatsApp Web, it ensures you have access to all the latest features while adding powerful desktop-specific capabilities."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub io.github.tobagin.karere",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://github.com/tobagin/karere/discussions",
    "usage": {
      "tr": {
        "steps": [
          "Karere uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run io.github.tobagin.karere",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update io.github.tobagin.karere",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Karere from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run io.github.tobagin.karere",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update io.github.tobagin.karere",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "meron",
    "categoryId": "internet",
    "subcategoryId": "email",
    "name": "Meron",
    "icon": "jp.nonbili.meron",
    "license": "AGPL-3.0-or-later",
    "url": "https://meron.im",
    "tags": [
      "İnternet ve İletişim",
      "E-posta",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Panolu, sohbet tarzı e-posta",
      "en": "Chat-style email with boards"
    },
    "description": {
      "tr": "Fark yaratan e-posta istemcisi: birleşik gelen kutusu, kanban panoları ve sohbet görünümü, her platformda açık kaynaklı. Birleşik gelen kutusu, kanban panoları ve sohbet tarzı e-posta E-postalarınızın yanında Telegram, Signal ve Matrix sohbetleri IMAP anahtar sözcükleri olarak eşitlenen etiketler ve otomatik düzenleme için posta kuralları Birden fazla hesaptaki klasörleri birleştiren akıllı klasörler ve kayıtlı aramalar IMAP/SMTP e-posta ve RSS/Atom beslemeleri Zengin metin düzenleyici ve medya galerileriyle zincirleme konuşmalar Yerleşik takvim, görevler ve kişiler Daha sonra gönderme, hatırlatıcılar ve sessize...",
      "en": "The one-in-a-melon email client: unified inbox, kanban boards and chat view, open source on every platform. Unified inbox, kanban boards and chat-style mail Telegram, Signal and Matrix chats next to your mail Tags synced as IMAP keywords and mail rules for automatic organization Smart folders that merge folders across accounts, including saved searches IMAP/SMTP email and RSS/Atom feeds Threaded conversations with rich-text composing and media galleries Built-in calendar, tasks, and contacts Send later, reminders and muted conversations Easy setup with OAuth or automatic mailbox discovery End-to-end OpenPGP..."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub jp.nonbili.meron",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://github.com/nonbili/meron",
    "usage": {
      "tr": {
        "steps": [
          "Meron uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run jp.nonbili.meron",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update jp.nonbili.meron",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Meron from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run jp.nonbili.meron",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update jp.nonbili.meron",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "convey",
    "categoryId": "internet",
    "subcategoryId": "email",
    "name": "Convey",
    "icon": "net.donnybeelo.Convey",
    "license": "LGPL-2.1-or-later",
    "url": "https://gitlab.gnome.org/donnybeelo/convey",
    "tags": [
      "İnternet ve İletişim",
      "E-posta",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "E-posta gönder ve al",
      "en": "Send and receive email"
    },
    "description": {
      "tr": "Convey, GNOME masaüstü için konuşmalar etrafında inşa edilmiş bir e-posta uygulamasıdır. Dolambaçsız çağdaş bir arayüzle e-posta okumanızı, bulmanızı ve göndermenizi sağlar. Konuşmalar, arayıp bulmanızı ve iletiden iletiye tıklamanızı gerektirmeden tüm tartışmayı okumanızı sağlar. Convey’nin özellikleri şunlardır: Hızlı e-posta hesabı kurulumu İlişkili iletileri konuşmalarda bir arada gösterir Hızlı, tam metin ve anahtar sözcük arama Tam donanımlı HTML ve düz metin ileti oluşturucu Yeni postanın masaüstü bildirimi GMail, Yahoo! Mail, Outlook.com ve diğer IMAP sunucularıyla uyumludur",
      "en": "Convey is an email application built around conversations, for the GNOME desktop. It allows you to read, find and send email with a straightforward, modern interface. Conversations allow you to read a complete discussion without having to find and click from message to message. Convey is a fork of Geary, originally developed by the Geary Development Team and the Software Freedom Conservancy."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub net.donnybeelo.Convey",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://gitlab.gnome.org/donnybeelo/convey",
    "usage": {
      "tr": {
        "steps": [
          "Convey uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run net.donnybeelo.Convey",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update net.donnybeelo.Convey",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Convey from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run net.donnybeelo.Convey",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update net.donnybeelo.Convey",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "tremotesf",
    "categoryId": "internet",
    "subcategoryId": "torrent-rss",
    "name": "Tremotesf",
    "icon": "org.equeim.Tremotesf",
    "license": "GPL-3.0+",
    "url": "https://github.com/equeim/tremotesf2",
    "tags": [
      "İnternet ve İletişim",
      "Torrent ve RSS",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Transmission BitTorrent istemcisi için uzaktan uygulama",
      "en": "Remote GUI for Transmission BitTorrent client"
    },
    "description": {
      "tr": "Tremotesf, Transmission BitTorrent istemcisi için uzaktan bir GUI'dir. Transmission-daemon örneğinizi tamamen kontrol edebilir, torrentleri yönetebilir, transmission ayarlarını yapabilir, sunucu istatistiklerini görüntüleyebilirsiniz. Birkaç sunucu profili ekleyebilir ve bunlar arasında geçiş yapabilirsiniz (aynı anda yalnızca bir tanesi bağlanabilir). Tremotesf, kendinden imzalı sertifikalar ve istemci sertifikası kimlik doğrulaması dahil olmak üzere HTTPS desteğine sahiptir.",
      "en": "Tremotesf is a remote GUI for Transmission BitTorrent client. You can fully control your transmission-daemon instance, manage torrents, set Transmission settings, view server statistics. You can add several servers profiles and switch between them (only one can be connected at a time). Tremotesf has support of HTTPS, including self-signed certificates and client certificate authentication. You can set mounted directories for servers and quickly open torrents' files and choose download directory from file dialog."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.equeim.Tremotesf",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://github.com/equeim/tremotesf2",
    "usage": {
      "tr": {
        "steps": [
          "Tremotesf uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.equeim.Tremotesf",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update org.equeim.Tremotesf",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Tremotesf from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.equeim.Tremotesf",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update org.equeim.Tremotesf",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "gnome-calls",
    "categoryId": "internet",
    "subcategoryId": "messaging",
    "name": "GNOME Calls",
    "icon": "org.gnome.Calls",
    "license": "GPL-3.0-or-later",
    "url": "https://gitlab.gnome.org/GNOME/calls",
    "tags": [
      "İnternet ve İletişim",
      "Mesajlaşma",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Telefon ve SIP aramaları yap",
      "en": "Make phone and SIP calls"
    },
    "description": {
      "tr": "Calls; GNOME için basit, şık telefon çevirici ve arama işleyicidir. Geleneksel telefon aramaları için hücresel modemle de, VoIP aramaları için SIP iletişim kuralıyla da kullanılabilir.",
      "en": "Calls is a simple, elegant phone dialer and call handler for GNOME. It can be used with a cellular modem for plain old telephone calls as well as VoIP calls using the SIP protocol."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.gnome.Calls",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://gitlab.gnome.org/GNOME/calls",
    "usage": {
      "tr": {
        "steps": [
          "GNOME Calls uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.gnome.Calls",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update org.gnome.Calls",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch GNOME Calls from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.gnome.Calls",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update org.gnome.Calls",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "gnome-connections",
    "categoryId": "internet",
    "subcategoryId": "messaging",
    "name": "GNOME Connections",
    "icon": "org.gnome.Connections",
    "license": "GPL-3.0-or-later",
    "url": "https://apps.gnome.org/Connections",
    "tags": [
      "İnternet ve İletişim",
      "Mesajlaşma",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Diğer masaüstlerini görüntüle ve kullan",
      "en": "View and use other desktops"
    },
    "description": {
      "tr": "Bağlantılar, diğer masaüstlerine bağlanmanızı ve kullanmanızı sağlar. Bu, başka masaüstü işletim sistemindeki içeriğe veya yazılama erişmenin harika yoludur. Yardım isteyen kullanıcılara destek vermek için de kullanılabilir. Linux ve Windows masaüstüleri gibi birçok başka işletim sistemine bağlanabilirsiniz. Sanal makinelere de bağlanabilirsiniz. Bağlantılar; geniş çapta desteklenen VNC ve RDP iletişim kurallarını kullanır, bu iletişim kurallarından biri bağlanmak istediğiniz bilgisayarda etkinleştirilmelidir.",
      "en": "Connections allows you to connect to and use other desktops. This can be a great way to access content or software on a different desktop operating system. It can also be used as a way to provide support to users who might need help. A range of different operating systems can be connected to, including Linux and Windows desktops. You can also connect to virtual machines. Connections uses the widely supported VNC and RDP protocols, and one of these must be enabled on the desktop that you want to connect to."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.gnome.Connections",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://gitlab.gnome.org/GNOME/gnome-connections",
    "usage": {
      "tr": {
        "steps": [
          "GNOME Connections uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.gnome.Connections",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update org.gnome.Connections",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch GNOME Connections from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.gnome.Connections",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update org.gnome.Connections",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "gnome-polari",
    "categoryId": "internet",
    "subcategoryId": "messaging",
    "name": "GNOME Polari",
    "icon": "org.gnome.Polari.desktop",
    "license": "GPL-2.0-or-later",
    "url": "https://apps.gnome.org/Polari",
    "tags": [
      "İnternet ve İletişim",
      "Mesajlaşma",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "IRC’deki insanlarla konuş",
      "en": "Talk to people on IRC"
    },
    "description": {
      "tr": "GNOME ile sorunsuzca tümleşecek biçimde tasarlanmış, basit, İnternet Aktarımlı Sohbet (IRC) istemcisi; konuşmalarınıza odaklanmanıza sağlayan basit ve güzel arayüzü vardır. Polari’yi insanlarla kanalda genele açık ve özel birebir konuşmalarda kullanabilirsiniz. Bildirimler, önemli iletiyi asla kaçırmayacağınızdan emin olmanızı sağlar.",
      "en": "A simple Internet Relay Chat (IRC) client that is designed to integrate seamlessly with GNOME; it features a simple and beautiful interface which allows you to focus on your conversations. You can use Polari to publicly chat with people in a channel, and to have private one-to-one conversations. Notifications make sure that you never miss an important message."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.gnome.Polari.desktop",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://help.gnome.org/users/polari/stable/",
    "usage": {
      "tr": {
        "steps": [
          "GNOME Polari uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.gnome.Polari.desktop",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update org.gnome.Polari.desktop",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch GNOME Polari from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.gnome.Polari.desktop",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update org.gnome.Polari.desktop",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "alligator",
    "categoryId": "internet",
    "subcategoryId": "torrent-rss",
    "name": "Alligator",
    "icon": "org.kde.alligator",
    "license": "GPL-2.0-or-later",
    "url": "https://apps.kde.org/alligator",
    "tags": [
      "İnternet ve İletişim",
      "Torrent ve RSS",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "RSS Beslemesi Okuyucusu",
      "en": "RSS feed reader"
    },
    "description": {
      "tr": "Aligatör, standart RSS/Atom beslemelerini destekleyen; yakınsak, çapraz platform bir besleme okuyucusudur.",
      "en": "Alligator is a convergent, cross-platform feed reader, supporting standard RSS/Atom feeds"
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.kde.alligator",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://invent.kde.org/network/alligator",
    "usage": {
      "tr": {
        "steps": [
          "Alligator uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.kde.alligator",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update org.kde.alligator",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Alligator from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.kde.alligator",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update org.kde.alligator",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "angelfish",
    "categoryId": "internet",
    "subcategoryId": "browsers",
    "name": "Angelfish",
    "icon": "org.kde.angelfish",
    "license": "GPL-2.0-or-later",
    "url": "https://apps.kde.org/angelfish",
    "tags": [
      "İnternet ve İletişim",
      "Tarayıcılar",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Taşınabilir aygıtlar için web tarayıcısı",
      "en": "Webbrowser for mobile devices"
    },
    "description": {
      "tr": "Angelfish, çağdaş ve taşınabilir bir web tarayıcısıdır Aşağıda bir listesini görebileceğiniz standart web tarayıcısı özelliklerine sahiptir: yer imleri geçmiş sekmeler",
      "en": "Angelfish is a modern mobile webbrowser It supports typical browser features, such as bookmarks history tabs"
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.kde.angelfish",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://invent.kde.org/network/angelfish",
    "usage": {
      "tr": {
        "steps": [
          "Angelfish uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.kde.angelfish",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update org.kde.angelfish",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Angelfish from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.kde.angelfish",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update org.kde.angelfish",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "arianna",
    "categoryId": "internet",
    "subcategoryId": "messaging",
    "name": "Arianna",
    "icon": "org.kde.arianna",
    "license": "GPL-3.0",
    "url": "https://apps.kde.org/arianna/",
    "tags": [
      "İnternet ve İletişim",
      "Mesajlaşma",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "E-kitap Okuyucusu",
      "en": "EBook reader"
    },
    "description": {
      "tr": "“.epub” dosyalarını destekleyen bir e-kitap okuyucusu ve kitaplık yönetim uygulaması. Arianna kitaplarınızı kendiliğinden bulur ve onları kategoriye, türe ve yazarlara göre sıralar.",
      "en": "An ebook reader and library management app supporting \".epub\" files. Arianna discovers your books automatically, and sorts them by categories, genres and authors."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.kde.arianna",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://invent.kde.org/graphics/arianna",
    "usage": {
      "tr": {
        "steps": [
          "Arianna uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.kde.arianna",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update org.kde.arianna",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Arianna from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.kde.arianna",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update org.kde.arianna",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "kget",
    "categoryId": "internet",
    "subcategoryId": "messaging",
    "name": "KGet",
    "icon": "org.kde.kget",
    "license": "GPL-2.0+",
    "url": "https://www.kde.org/applications/internet/kget/",
    "tags": [
      "İnternet ve İletişim",
      "Mesajlaşma",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "İndirme Yöneticisi",
      "en": "Download manager"
    },
    "description": {
      "tr": "K İndir, geniş kapsamlı ve kullanıcı dostu bir indirme yöneticisidir. Özellikler: FTP ve HTTP(S) kaynaklarından dosya indirme. İndirilen dosyaların duraklatılması ve sürdürülmesi ve aynı zamanda yeniden başlatılması. Geçerli ve bekleyen indirmeler hakkında ek bilgiler. Sistem tepsisinde çalışabilme. Konqueror web tarayıcısı ile tümleşme. İndirmeler için birden çok bağlantı ve/veya sağlama toplamları ve başka bilgiler içeren Metalink desteği.",
      "en": "KGet is a versatile and user-friendly download manager. Features: Downloading files from FTP and HTTP(S) sources. Pausing and resuming of downloading files, as well as the ability to restart a download. Tells lots of information about current and pending downloads. Embedding into system tray. Integration with the Konqueror web browser. Metalink support which contain multiple URLs for downloads, along with checksums and other information."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.kde.kget",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://docs.kde.org/?application=kget",
    "usage": {
      "tr": {
        "steps": [
          "KGet uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.kde.kget",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update org.kde.kget",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch KGet from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.kde.kget",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update org.kde.kget",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "konversation",
    "categoryId": "internet",
    "subcategoryId": "messaging",
    "name": "Konversation",
    "icon": "org.kde.konversation.desktop",
    "license": "GPL-2.0+",
    "url": "https://konversation.kde.org/",
    "tags": [
      "İnternet ve İletişim",
      "Mesajlaşma",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "IRC istemcisi",
      "en": "IRC client"
    },
    "description": {
      "tr": "Konversation, KDE tarafından yapılan, kullanıcı dostu bir IRC istemcisidir. KDE IRC kanallarının bulunduğu Libera gibi standart IRC ağlarına kolay erişim sağlar. Özellikler: Standart IRC özellikleri SSL sunucu desteği Yer imi desteği Kullanımı kolay grafik kullanıcı arayüzü Tek bir pencerede birden çok sunucu ve kanal DCC dosya aktarımı Farklı sunucular için birden fazla kimlik Metin süslemeleri ve renkleri Bildirimler için Ekran Üzeri Görüntü Otomatik UTF-8 algılaması Kanal başına şifreleme desteği Takma ad simgeleri için tema desteği Son derece yapılandırılabilir",
      "en": "Konversation is a user-friendly Internet Relay Chat (IRC) client by KDE. It provides easy access to standard IRC networks such as Libera, where the KDE IRC channels can be found. Features: Standard IRC features SSL server support Bookmarking support Easy to use graphical user interface Multiple servers and channels in one single window DCC file transfer Multiple identities for different servers Text decorations and colors OnScreen Display for notifications Automatic UTF-8 detection Per channel encoding support Theme support for nick icons Highly configurable"
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.kde.konversation.desktop",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://docs.kde.org/?application=konversation",
    "usage": {
      "tr": {
        "steps": [
          "Konversation uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.kde.konversation.desktop",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update org.kde.konversation.desktop",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Konversation from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.kde.konversation.desktop",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update org.kde.konversation.desktop",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "neochat",
    "categoryId": "internet",
    "subcategoryId": "messaging",
    "name": "NeoChat",
    "icon": "org.kde.neochat",
    "license": "GPL-3.0",
    "url": "https://apps.kde.org/neochat",
    "tags": [
      "İnternet ve İletişim",
      "Mesajlaşma",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Matrix Üzerinde sohbet edin",
      "en": "Chat on Matrix"
    },
    "description": {
      "tr": "NeoChat, Matrix ağının tüm özelliklerini kullanan bir sohbet uygulamasıdır. Ailenize, arkadaşlarınıza ve iş arkadaşlarınıza metin iletileri, ses ve video dosyaları göndermenin kolay ve güvenli bir yolunu sunar. NeoChat, Matrix belirtimi için tam özellikli bir uygulama olmayı hedefler. Bu nedenle; VoIP, ileti zincirleri ve Uçtan Uca Şifreleme’nin bazı yönleri gibi dikkate değer istisnalar dışında var olan kararlı belirtimdeki her şey desteklenir. Matrix belirtiminin sürekli gelişmesi nedeniyle birkaç küçük eksiklik daha var; ancak amaç tüm belirtim için nihâî destek sağlamak olmayı sürdürüyor.",
      "en": "NeoChat is a chat app that lets you take full advantage of the Matrix network. It provides you with a secure way to send text messages, videos and audio files to your family, colleagues and friends. NeoChat aims to be a fully featured application for the Matrix specification. As such everything in the current stable specification with the notable exceptions of VoIP, threads and some aspects of End-to-End Encryption are supported. There are a few other smaller omissions due to the fact that the Matrix spec is constantly evolving but the aim remains to provide eventual support for the entire spec."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.kde.neochat",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://invent.kde.org/network/neochat",
    "usage": {
      "tr": {
        "steps": [
          "NeoChat uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.kde.neochat",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update org.kde.neochat",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch NeoChat from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.kde.neochat",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update org.kde.neochat",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "ruqola",
    "categoryId": "internet",
    "subcategoryId": "messaging",
    "name": "Ruqola",
    "icon": "org.kde.ruqola",
    "license": "GPL-2.0+",
    "url": "https://apps.kde.org/ruqola",
    "tags": [
      "İnternet ve İletişim",
      "Mesajlaşma",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Rocket.Chat İstemcisi",
      "en": "Rocket Chat Client"
    },
    "description": {
      "tr": "Roka, Rocket.Chat için bir istemcidir. Şu RC özelliklerini destekler: Doğrudan İleti grup kanalı kanal Kendiliğinden çeviri desteği (RC’de varsa) Oda bildirimini yapılandırma Odayı yapılandırma İlmekli ileti desteği Tartışma odası Takım odası desteği Hesabınızı yapılandırma Yeni hesap kaydı Çoklu hesap desteği Odada ileti ara Söz etme/ek/iğneli ileti/başlangıç iletisi gösterme Emoji desteği Video desteği Yönetici olarak yapılandırma desteği (rol ekle/kaldır, kullanıcı ekle/kaldır, izin ekle/kaldır, odaları yapılandır vb.) Kayıt Dışı (OTR) desteği (yapım aşamasında) gif görseli desteği İlişik dosyaları karşıya...",
      "en": "Ruqola is a client for Rocket.Chat. It supports RC features: Direct Message group channel channel Support autotranslate (when RC has it) Configuring room notification Configuring room Thread message support Discussion room Teams room support Configuring own account Registering new account Support multi account Search message in room Show mention/attachment/Pinned message/start message Support emoji Video support Configure administrator support (add/remove roles, add/remove users, add/remove permissions, configure rooms etc.) Support OTR (in progress) support gif image Add support for uploading attachment files..."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.kde.ruqola",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://invent.kde.org/network/ruqola",
    "usage": {
      "tr": {
        "steps": [
          "Ruqola uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.kde.ruqola",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update org.kde.ruqola",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Ruqola from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.kde.ruqola",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update org.kde.ruqola",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "tokodon",
    "categoryId": "internet",
    "subcategoryId": "messaging",
    "name": "Tokodon",
    "icon": "org.kde.tokodon",
    "license": "GPL-3.0",
    "url": "https://apps.kde.org/tokodon/",
    "tags": [
      "İnternet ve İletişim",
      "Mesajlaşma",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Fediverse’i Tarayın",
      "en": "Browse the Fediverse"
    },
    "description": {
      "tr": "Tokodon, bir Mastodon istemcisidir. Fediverse topluluğu ile etkileşmenize izin verir.",
      "en": "Tokodon is a Mastodon client. It allows you to interact with the Fediverse community."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.kde.tokodon",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://invent.kde.org/network/tokodon/",
    "usage": {
      "tr": {
        "steps": [
          "Tokodon uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.kde.tokodon",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update org.kde.tokodon",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Tokodon from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.kde.tokodon",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update org.kde.tokodon",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "sabnzbd",
    "categoryId": "internet",
    "subcategoryId": "messaging",
    "name": "SABnzbd",
    "icon": "org.sabnzbd.sabnzbd",
    "license": "GPL-2.0-or-later",
    "url": "https://sabnzbd.org",
    "tags": [
      "İnternet ve İletişim",
      "Mesajlaşma",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Özgür ve kullanımı kolay Usenet ikili okuyucu",
      "en": "Free and easy binary newsreader"
    },
    "description": {
      "tr": "SABnzbd, popüler nzb biçimini destekleyen özgür ve ücretsiz bir ikili haber grupları okuyucusudur. Kullanıcı dostu Web tabanlı arayüzü ve indirilen mesajları otomatik olarak doğrulama, tamir etme, çıkarma ve temizleme kabiliyetine sahip gelişmiş yerleşik son işlem seçenekleri sayesinde Usenet ağından indirmeyi büyük ölçüde kolaylaştırır. Her yerde çalışabilir, bir düzineden fazla dil desteği sunar ve indirme sürecini otomatik hâle getirmeye yardımcı olan birçok araç, uygulama ve hizmet ile birlikte çalışabilir.",
      "en": "SABnzbd is a free and Open Source web-based binary newsreader, with support for the popular nzb file format. It greatly simplifies the process of downloading from Usenet, thanks to a friendly web-based user interface and advanced built-in post-processing options including the ability to automatically verify, repair, extract and clean up downloaded posts. It runs anywhere, comes in over a dozen languages, and integrates with a host of tools, apps and services that help automate the download process."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.sabnzbd.sabnzbd",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://sabnzbd.org/wiki/",
    "usage": {
      "tr": {
        "steps": [
          "SABnzbd uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.sabnzbd.sabnzbd",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update org.sabnzbd.sabnzbd",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch SABnzbd from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.sabnzbd.sabnzbd",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update org.sabnzbd.sabnzbd",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "tangram",
    "categoryId": "internet",
    "subcategoryId": "browsers",
    "name": "Tangram",
    "icon": "re.sonny.Tangram",
    "license": "GPL-3.0",
    "url": "https://tangram.sonny.re",
    "tags": [
      "İnternet ve İletişim",
      "Tarayıcılar",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Sabitlenmiş sekmeleriniz için tarayıcı",
      "en": "Browser for your pinned tabs"
    },
    "description": {
      "tr": "Tangram yeni bir tarayıcı türüdür. Web uygulamalarınızı organize etmek ve çalıştırmak için tasarlanmıştır. Her sekme kalıcı ve bağımsızdır. Aynı uygulama için farklı hesaplara sahip birden fazla sekme ayarlayabilirsiniz. Yaygın kullanım durumları: Birden fazla belge veya bilgi kaynağı için tek durak",
      "en": "Tangram is a new kind of browser. It is designed to organize and run your Web applications. Each tab is persistent and independent. You can set multiple tabs with different accounts for the same application. Common use cases: Stay up to date with your favorite communities Merge all these chat applications into one Group your organization tools under one application One-stop for multiple sources of documentation or information"
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub re.sonny.Tangram",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://tangram.sonny.re/source",
    "usage": {
      "tr": {
        "steps": [
          "Tangram uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run re.sonny.Tangram",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update re.sonny.Tangram",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Tangram from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run re.sonny.Tangram",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update re.sonny.Tangram",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "chats",
    "categoryId": "internet",
    "subcategoryId": "messaging",
    "name": "Chats",
    "icon": "sm.puri.Chatty",
    "license": "GPL-3.0-or-later",
    "url": "https://gitlab.gnome.org/World/Chatty",
    "tags": [
      "İnternet ve İletişim",
      "Mesajlaşma",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Mobil ve masaüstü için mesajlaşma uygulaması",
      "en": "Messaging application for mobile and desktop"
    },
    "description": {
      "tr": "Konuşmalar, birebir ve küçük grupların iletişimi için SMS, MMS, XMPP ve Matrix’i destekleyen kullanımı basit mesajlaşma uygulamasıdır.",
      "en": "Chats is a simple to use to messaging app for 1:1 communication and small groups supporting SMS, MMS, XMPP and Matrix."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub sm.puri.Chatty",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://gitlab.gnome.org/World/Chatty",
    "usage": {
      "tr": {
        "steps": [
          "Chats uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run sm.puri.Chatty",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update sm.puri.Chatty",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Chats from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run sm.puri.Chatty",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update sm.puri.Chatty",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "proton-meet",
    "categoryId": "internet",
    "subcategoryId": "messaging",
    "name": "Proton Meet",
    "icon": "me.proton.Meet",
    "license": "GPL-3.0",
    "url": "https://proton.me/meet",
    "tags": [
      "İnternet ve İletişim",
      "Mesajlaşma",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Proton'un uçtan uca şifreli görüntülü toplantı uygulaması.",
      "en": "End-to-end encrypted video meetings"
    },
    "description": {
      "tr": "Proton'un uçtan uca şifreli görüntülü toplantı uygulaması. Bu açık kaynak uygulama Linux masaüstünde Flatpak üzerinden kolayca kurulabilir.",
      "en": "Proton Meet is end-to-end encrypted video conferencing from Proton. Only the people in a meeting can see or hear what is said and shared. Start or join encrypted video and audio calls Share your screen Open proton-meet:// meeting links directly in the app"
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub me.proton.Meet",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://proton.me/support",
    "usage": {
      "tr": {
        "steps": [
          "Proton Meet uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run me.proton.Meet",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update me.proton.Meet",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Proton Meet from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run me.proton.Meet",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update me.proton.Meet",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "briar",
    "categoryId": "internet",
    "subcategoryId": "messaging",
    "name": "Briar",
    "icon": "org.briarproject.Briar",
    "license": "AGPL-3.0-only",
    "url": "https://code.briarproject.org/briar/briar-desktop",
    "tags": [
      "İnternet ve İletişim",
      "Mesajlaşma",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Tor ve çevrimdışı eşler arası ağ üzerinden güvenli mesajlaşma.",
      "en": "Secure messaging, anywhere"
    },
    "description": {
      "tr": "Tor ve çevrimdışı eşler arası ağ üzerinden güvenli mesajlaşma. Bu açık kaynak uygulama Linux masaüstünde Flatpak üzerinden kolayca kurulabilir.",
      "en": "Briar is a messaging app designed for activists, journalists, and anyone else who needs a safe, easy and robust way to communicate. Unlike traditional messaging apps, Briar doesn't rely on a central server - messages are synchronized directly between the users' devices. If the internet's down, Briar can sync via Bluetooth or Wi-Fi, keeping the information flowing in a crisis. If the internet's up, Briar can sync via the Tor network, protecting users and their relationships from surveillance."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.briarproject.Briar",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://briarproject.org/manual/",
    "usage": {
      "tr": {
        "steps": [
          "Briar uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.briarproject.Briar",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update org.briarproject.Briar",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Briar from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.briarproject.Briar",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update org.briarproject.Briar",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "proton-mail-bridge",
    "categoryId": "internet",
    "subcategoryId": "email",
    "name": "Proton Mail Bridge",
    "icon": "ch.protonmail.protonmail-bridge",
    "license": "GPL-3.0",
    "url": "https://proton.me/mail/bridge",
    "tags": [
      "İnternet ve İletişim",
      "E-posta",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Proton Mail'i masaüstü e-posta istemcilerine bağlayan köprü.",
      "en": "Seamlessly encrypts and decrypts your mail as it enters and leaves your computer"
    },
    "description": {
      "tr": "Proton Mail'i masaüstü e-posta istemcilerine bağlayan köprü. Bu açık kaynak uygulama Linux masaüstünde Flatpak üzerinden kolayca kurulabilir.",
      "en": "The Proton Mail Bridge is an application for paid users that runs on your computer in the background and seamlessly encrypts and decrypts your mail as it enters and leaves your computer. It allows for full integration of your Proton Mail account with any program that supports IMAP and SMTP such as Microsoft Outlook, Mozilla Thunderbird and Apple Mail."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub ch.protonmail.protonmail-bridge",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://proton.me/support/mail",
    "usage": {
      "tr": {
        "steps": [
          "Proton Mail Bridge uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run ch.protonmail.protonmail-bridge",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update ch.protonmail.protonmail-bridge",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Proton Mail Bridge from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run ch.protonmail.protonmail-bridge",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update ch.protonmail.protonmail-bridge",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  }
]);
