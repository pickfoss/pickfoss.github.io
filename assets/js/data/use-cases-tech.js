window.LP = window.LP || {};

LP.data.addUseCases([
  {
    "id": "home",
    "icon": "home",
    "tone": "teal",
    "group": "tech",
    "readMinutes": 104,
    "title": {
      "tr": "Ev Kullanıcıları",
      "en": "Home Users"
    },
    "subtitle": {
      "tr": "Günlük internet, medya, ofis ve güvenli aile bilgisayarı",
      "en": "Everyday internet, media, office, and a safe family computer"
    },
    "summary": {
      "tr": "İnternet, e-posta, video, fotoğraf ve evrak işleri için güvenli, bakımı kolay ve ücretsiz günlük kullanım paketi.",
      "en": "An easy-to-maintain, free daily-use pack for internet, email, video, photos, and documents at home."
    },
    "overview": {
      "tr": [
        "Ev kullanıcısı için bilgisayarın değeri karmaşık yapılandırmada değil, güvenli ve sorunsuz günlük kullanımdadır: bankacılık, e-posta, video izleme, fotoğraf saklama, ödev ve evrak işleri. Bu nedenle güncellemeleri düzenli gelen, tanıdık bir masaüstüne sahip ve çevre birimlerle uyumlu bir dağıtım seçmek önemlidir.",
        "Bu paket; tarayıcı, ofis, medya oynatıcı, fotoğraf düzenleme, dosya yedekleme ve aile içi güvenli kullanım ayarlarını tek yerde toplar. Kurulumdan sonra ilk güncellemeleri yapmak, otomatik yedek kurmak ve parola yöneticisi kullanmak ev kullanıcısının en önemli üç alışkanlığıdır.",
        "Ev kullanıcısı için bilgisayar çoğu zaman fotoğraf arşivi, okul ödevi, bankacılık, alışveriş ve eğlence merkezidir. Bu nedenle kurulum kadar önemli olan; aile fotoğraflarının kaybolmaması, tarayıcıda reklam ve izleyicilerin azaltılması, akıllı ev cihazlarının güvenli ağda tutulması ve bozulan bir diskin yerine kolayca geçilebilmesidir.",
        "İkinci katmanda bakım kolaylığı ve mahremiyet öne çıkar. Otomatik güncellemeleri açık tutmak, ayda bir yedek ve disk sağlığı kontrolü yapmak, aile üyelerine ayrı hesap açmak ve akıllı TV/telefon gibi cihazlardaki veri paylaşım izinlerini gözden geçirmek uzun vadede sorunları büyümeden önler."
      ],
      "en": [
        "For a home user, a computer's value lies not in complex configuration but in safe, trouble-free daily use: banking, email, watching video, storing photos, homework, and household paperwork. Choosing a distribution with regular updates, a familiar desktop, and good peripheral compatibility therefore matters.",
        "This pack brings together a browser, office suite, media player, photo editing, file backup, and safe family-use settings in one place. After installation, running the first updates, setting up automatic backups, and using a password manager are the three most important home-user habits.",
        "For a home user the computer is often the centre of photo archives, school homework, banking, shopping, and entertainment. What matters as much as installation is that family photos are not lost, ads and trackers are reduced in the browser, smart-home devices stay on a secure network, and a failing disk can be replaced easily.",
        "At the second layer, ease of maintenance and privacy come forward. Keeping automatic updates on, checking backups and disk health once a month, giving each family member a separate account, and reviewing data-sharing permissions on smart TVs and phones prevent small problems from growing."
      ]
    },
    "outcomes": {
      "tr": [
        "Güvenli tarayıcı ve e-posta ile günlük işleri yapmak",
        "Fotoğraf, video ve evrakı düzenli yedeklemek",
        "Tüm aile için bakımı kolay bir bilgisayar kurmak",
        "Aile fotoğraf ve videolarını uzun vadeli, yedekli bir arşivde korumak",
        "Akıllı ev cihazlarını ayrı ve güncel bir ağda tutmak",
        "Disk arızası veya yanlış işlem sonrası hızlıca geri dönebilmek"
      ],
      "en": [
        "Handle daily tasks with a secure browser and email",
        "Back up photos, video, and documents regularly",
        "Set up an easy-to-maintain computer for the whole family",
        "Protect family photos and videos in a long-term, backed-up archive",
        "Keep smart-home devices on a separate, updated network",
        "Recover quickly after a disk failure or accidental change"
      ]
    },
    "distros": [
      {
        "id": "linux-mint",
        "reason": {
          "tr": "Tanıdık masaüstü, hazır codec bileşenleri ve kolay güncelleme yönetimiyle ev kullanıcıları için en rahat seçenek.",
          "en": "The most comfortable choice for home users with a familiar desktop, ready codecs, and easy update management."
        }
      },
      {
        "id": "ubuntu",
        "reason": {
          "tr": "Geniş topluluk desteği, uzun destekli LTS sürümleri ve her soruna hazır çözümler sunar.",
          "en": "Offers a large community, long-supported LTS releases, and ready answers to most problems."
        }
      },
      {
        "id": "zorin-os",
        "reason": {
          "tr": "Windows'tan geçenler için tanıdık düzen menüleri ve şık masaüstüyle hızlı alışma sağlar.",
          "en": "Helps Windows switchers adapt quickly with familiar layout options and a polished desktop."
        }
      },
      {
        "id": "fedora",
        "reason": {
          "tr": "Güncel sürücüler, güçlü güvenlik varsayılanları ve modern donanım desteğiyle yeni ev bilgisayarlarına uygundur.",
          "en": "Suited to new home computers with current drivers, strong security defaults, and modern hardware support."
        }
      },
      {
        "id": "debian",
        "reason": {
          "tr": "Uzun destekli kararlı yapısı ve düşük bakım ihtiyacıyla yıllarca güncelleme derdi olmadan çalışır.",
          "en": "Runs for years with little upgrade hassle thanks to its long-supported stable base and low maintenance needs."
        }
      },
      {
        "id": "pop-os",
        "reason": {
          "tr": "Temiz arayüz, iyi dizüstü güç yönetimi ve hazır sürücülerle günlük ev kullanımını kolaylaştırır.",
          "en": "Makes daily home use easier with a clean interface, good laptop power management, and ready drivers."
        }
      }
    ],
    "apps": [
      {
        "id": "firefox",
        "role": {
          "tr": "Bankacılık, e-posta, alışveriş ve günlük internet için güvenli tarayıcı.",
          "en": "Secure browser for banking, email, shopping, and daily internet use."
        }
      },
      {
        "id": "thunderbird",
        "role": {
          "tr": "E-posta hesaplarını ve adres defterini tek yerde toplamak için.",
          "en": "Consolidate email accounts and contacts in one place."
        }
      },
      {
        "id": "libreoffice",
        "role": {
          "tr": "Evrak, dilekçe, ödev ve tablo işleri için ücretsiz ofis paketi.",
          "en": "Free office suite for paperwork, letters, homework, and spreadsheets."
        }
      },
      {
        "id": "vlc",
        "role": {
          "tr": "Neredeyse tüm video ve ses biçimlerini ek kurulum gerektirmeden oynatmak için.",
          "en": "Play almost any video or audio format without extra codecs."
        }
      },
      {
        "id": "gimp",
        "role": {
          "tr": "Fotoğraf kırpma, rötuş ve basit kolaj işleri için.",
          "en": "Crop, retouch, and make simple photo collages."
        }
      },
      {
        "id": "keepassxc",
        "role": {
          "tr": "Bankacılık, e-devlet ve alışveriş parolalarını güvenli biçimde saklamak için.",
          "en": "Store banking, public-service, and shopping passwords securely."
        }
      },
      {
        "id": "timeshift",
        "role": {
          "tr": "Sistemi bozan bir güncelleme veya yanlış işlem sonrası geri dönmek için.",
          "en": "Roll back after a bad update or mistake."
        }
      },
      {
        "id": "kde-connect",
        "role": {
          "tr": "Telefondan bilgisayara fotoğraf ve dosya göndermeyi kolaylaştırmak için.",
          "en": "Make it easy to send photos and files from phone to computer."
        }
      },
      {
        "id": "librewolf",
        "role": {
          "tr": "Firefox'tan türetilen, telemetriyi kaldıran ve gizlilik ayarlarını sıkılaştıran bağımsız tarayıcı.",
          "en": "An independent Firefox derivative that removes telemetry and tightens privacy defaults."
        }
      },
      {
        "id": "shotwell",
        "role": {
          "tr": "Fotoğrafları içe aktarıp düzenlemenize ve albümlerde düzenlemenize yardımcı olan GNOME uygulaması.",
          "en": "The GNOME application for importing, editing and organising photos into albums."
        }
      },
      {
        "id": "rhythmbox",
        "role": {
          "tr": "GNOME masaüstüyle bütünleşik, müzik kitaplığınızı yönetip çalabilen açık kaynak medya oynatıcı.",
          "en": "Open-source music player integrated with the GNOME desktop for managing and playing your library."
        }
      },
      {
        "id": "handbrake",
        "role": {
          "tr": "Videoları modern kodeklere dönüştürmek ve boyutunu küçültmek için açık kaynak dönüştürücü.",
          "en": "Open-source video transcoder for converting and compressing media into modern codecs."
        }
      },
      {
        "id": "qbittorrent",
        "role": {
          "tr": "Reklamsız, hafif ve açık kaynak BitTorrent indirme istemcisi.",
          "en": "A clean, lightweight, and open-source BitTorrent client."
        }
      },
      {
        "id": "gparted",
        "role": {
          "tr": "Disk bölümlerini veri kaybı olmadan oluşturma, yeniden boyutlandırma ve biçimlendirme aracı.",
          "en": "Graphical partition editor for creating, resizing, moving, and checking disk partitions."
        }
      },
      {
        "id": "bleachbit",
        "role": {
          "tr": "Önbellek ve günlükleri temizlerken hassas dosyaları güvenli biçimde yok eden sistem aracı.",
          "en": "System cleaner that clears caches and logs while securely shredding sensitive files."
        }
      },
      {
        "id": "gnumeric",
        "role": {
          "tr": "Hesaplama hassasiyeti ve işlev zenginliğiyle öne çıkan hafif elektronik tablo uygulaması.",
          "en": "A lightweight spreadsheet application praised for its calculation accuracy and rich function set."
        }
      }
    ],
    "extras": [
      {
        "id": "syncthing",
        "role": {
          "tr": "Telefon ve bilgisayar arasında fotoğraf eşitleme."
        }
      },
      {
        "id": "kodi",
        "role": {
          "tr": "Aile film arşivini televizyonda oynatmak için."
        }
      },
      {
        "id": "pika-backup",
        "role": {
          "tr": "Evrak ve fotoğraflar için zamanlanmış yedekleme."
        }
      },
      {
        "id": "restic",
        "role": {
          "tr": "Şifreli, tekilleştirmeli ve artımlı yedekler oluşturan hızlı yedekleme aracı.",
          "en": "A fast, secure backup program with encryption, deduplication, and incremental snapshots."
        }
      },
      {
        "id": "localsend",
        "role": {
          "tr": "Aynı yerel ağdaki cihazlar arasında internet olmadan dosya ve metin paylaşmayı sağlayan uygulama.",
          "en": "An application for sharing files and text between devices on the same local network without internet."
        }
      },
      {
        "id": "veracrypt",
        "role": {
          "tr": "Şifreli sanal disk kasaları oluşturmak ve USB/disk sürücülerini korumak için şifreleme aracı.",
          "en": "Free disk encryption utility for creating encrypted virtual volumes or securing drives."
        }
      }
    ],
    "steps": [
      {
        "title": {
          "tr": "Kurulum öncesi yedek alın",
          "en": "Back up before installing"
        },
        "text": {
          "tr": "Belge, fotoğraf ve tarayıcı yer imlerinizi harici diske veya başka bir bilgisayara yedekleyin; e-posta ve bulut hesaplarınızın parolalarını doğrulayın.",
          "en": "Back up documents, photos, and browser bookmarks to an external drive or another computer; verify email and cloud account passwords."
        }
      },
      {
        "title": {
          "tr": "Kurulumda dil, klavye ve disk seçin",
          "en": "Choose language, keyboard, and disk during setup"
        },
        "text": {
          "tr": "Türkçe dil ve doğru klavye düzenini seçin; diskte veri varsa bölümleme ekranını dikkatle okuyun, tüm diski silmeden önce emin olun.",
          "en": "Select Turkish language and the right keyboard layout; read the partitioning screen carefully if data exists, and be sure before erasing the whole disk."
        }
      },
      {
        "title": {
          "tr": "İlk güncellemeleri yapın",
          "en": "Run first updates"
        },
        "text": {
          "tr": "Kurulumdan hemen sonra sistem güncellemelerini ve varsa ek sürücüleri yükleyin; yeniden başlatıp Wi-Fi, ses ve yazıcıyı test edin.",
          "en": "Immediately install system updates and any additional drivers; reboot and test Wi-Fi, audio, and printer."
        }
      },
      {
        "title": {
          "tr": "Tarayıcı ve parolaları taşıyın",
          "en": "Migrate browser and passwords"
        },
        "text": {
          "tr": "Yer imlerini ve şifreleri güvenli biçimde aktarın; tarayıcıda iki adımlı doğrulamayı açın ve parola yöneticisi kurun.",
          "en": "Import bookmarks and passwords securely; enable two-factor authentication in the browser and set up a password manager."
        }
      },
      {
        "title": {
          "tr": "Medya ve ofis uygulamalarını kurun",
          "en": "Install media and office apps"
        },
        "text": {
          "tr": "VLC, LibreOffice, GIMP ve e-posta istemcisini kurun; gereken yazı tiplerini ekleyin ve dosya ilişkilendirmelerini kontrol edin.",
          "en": "Install VLC, LibreOffice, GIMP, and the email client; add needed fonts and check file associations."
        }
      },
      {
        "title": {
          "tr": "Otomatik yedek ve aile ayarları",
          "en": "Automatic backup and family settings"
        },
        "text": {
          "tr": "Haftalık yedek planlayın, aile üyeleri için ayrı kullanıcı hesapları açın ve şüpheli e-posta/bağlantılara karşı kısa bir aile eğitimi verin.",
          "en": "Schedule a weekly backup, create separate user accounts for family members, and give a short family briefing on suspicious emails and links."
        }
      },
      {
        "title": {
          "tr": "Fotoğraf ve video arşivini 3-2-1 kuralıyla yedekleyin",
          "en": "Back up the photo and video archive with the 3-2-1 rule"
        },
        "text": {
          "tr": "Telefon, kamera ve eski disklerdeki fotoğrafları tek bir arşiv klasöründe toplayın; iki yerel kopya ve bir farklı konumdaki kopya tutun, yılda bir geri yükleme testi yapın.",
          "en": "Gather photos from phones, cameras, and old disks into one archive folder; keep two local copies and one off-site copy, and test a restore once a year."
        }
      },
      {
        "title": {
          "tr": "Akıllı ev cihazlarını ayrı ağa alın",
          "en": "Move smart-home devices to a separate network"
        },
        "text": {
          "tr": "TV, kamera, priz ve robot süpürge gibi cihazları misafir ağına veya ayrı VLAN'a taşıyın; cihazların varsayılan parolalarını değiştirin ve internet erişimini gerektiği kadar açın.",
          "en": "Move TVs, cameras, plugs, and robot vacuums to a guest network or separate VLAN; change default passwords and allow only the internet access they need."
        }
      },
      {
        "title": {
          "tr": "Tarayıcıda reklam ve izleyici korumasını ayarlayın",
          "en": "Configure ad and tracker protection in the browser"
        },
        "text": {
          "tr": "Firefox veya Librewolf'e güvenilir bir reklam/izleyici engelleyici kurun, üçüncü taraf çerezleri sınırlandırın ve aile üyelerine şüpheli indirmelerden kaçınmayı anlatın.",
          "en": "Install a reputable ad/tracker blocker in Firefox or Librewolf, limit third-party cookies, and explain to family members why to avoid suspicious downloads."
        }
      },
      {
        "title": {
          "tr": "Aile medya sunucusunu ve oynatıcıyı düzenleyin",
          "en": "Set up the family media server and player"
        },
        "text": {
          "tr": "Film ve müzik arşivini tek klasörde toplayın, Kodi veya VLC ile TV'ye aktarın; çocukların erişebileceği içerikleri ayırın ve ebeveyn kilidini etkinleştirin.",
          "en": "Gather films and music in one folder and stream to the TV with Kodi or VLC; separate content suitable for children and enable the parental lock."
        }
      },
      {
        "title": {
          "tr": "Yazıcı, tarayıcı ve telefon bağlantısını test edin",
          "en": "Test printer, scanner, and phone connectivity"
        },
        "text": {
          "tr": "Ağ yazıcısında telefon ve bilgisayardan baskı alın, tarayıcıdan PDF oluşturun; KDE Connect veya LocalSend ile telefon-bilgisayar dosya aktarımını deneyin.",
          "en": "Print from phone and computer to the network printer, scan to PDF, and test phone-to-computer file transfer with KDE Connect or LocalSend."
        }
      },
      {
        "title": {
          "tr": "Disk sağlığı ve yeniden kurulum planı yapın",
          "en": "Plan disk health and reinstall recovery"
        },
        "text": {
          "tr": "Disk SMART değerlerini altı ayda bir kontrol edin, önemli verilerin listesini ve yazılım parolalarını yedekleyin; sistem bozulursa hangi diskten yeniden kurulum yapılacağını yazın.",
          "en": "Check disk SMART values every six months, back up the list of important data and application passwords, and write down which disk a reinstall would use if the system breaks."
        }
      }
    ],
    "commands": [
      {
        "label": {
          "tr": "Linux Mint / Ubuntu",
          "en": "Linux Mint / Ubuntu"
        },
        "cmd": "sudo apt update && sudo apt install firefox thunderbird libreoffice vlc gimp keepassxc",
        "note": {
          "tr": "Günlük kullanım için temel uygulamalar.",
          "en": "Core apps for daily use."
        }
      },
      {
        "label": {
          "tr": "Flatpak",
          "en": "Flatpak"
        },
        "cmd": "flatpak install flathub com.spotify.Client org.kde.kdeconnect",
        "note": {
          "tr": "Ek medya ve telefon bağlantısı.",
          "en": "Extra media and phone connection."
        }
      },
      {
        "label": {
          "tr": "Yedekleme",
          "en": "Backup"
        },
        "cmd": "rsync -a --delete ~/Belgeler/ /media/yedek/Belgeler/",
        "note": {
          "tr": "Belgeleri harici diske kopyalar.",
          "en": "Copies documents to the external drive."
        }
      },
      {
        "label": {
          "tr": "LibreWolf — Flatpak",
          "en": "LibreWolf — Flatpak"
        },
        "cmd": "flatpak install flathub io.gitlab.librewolf-community",
        "note": {
          "tr": "LibreWolf için doğrulanmış kurulum komutu.",
          "en": "Verified install command for LibreWolf."
        }
      },
      {
        "label": {
          "tr": "Shotwell — APT (Debian/Ubuntu)",
          "en": "Shotwell — APT (Debian/Ubuntu)"
        },
        "cmd": "sudo apt install shotwell",
        "note": {
          "tr": "Shotwell için doğrulanmış kurulum komutu.",
          "en": "Verified install command for Shotwell."
        }
      },
      {
        "label": {
          "tr": "Rhythmbox — APT (Debian/Ubuntu)",
          "en": "Rhythmbox — APT (Debian/Ubuntu)"
        },
        "cmd": "sudo apt install rhythmbox",
        "note": {
          "tr": "Rhythmbox için doğrulanmış kurulum komutu.",
          "en": "Verified install command for Rhythmbox."
        }
      }
    ],
    "checklist": {
      "tr": [
        "Kurulum öncesi yedek alındı",
        "Güncellemeler yapıldı",
        "Wi-Fi, ses ve yazıcı test edildi",
        "Parola yöneticisi ve 2FA açıldı",
        "Otomatik yedek planlandı",
        "Fotoğraf/video arşivi 3-2-1 kuralıyla yedeklendi",
        "Akıllı ev cihazları ayrı ağa alındı ve parolaları değiştirildi",
        "Tarayıcı reklam/izleyici koruması etkin",
        "Yazıcı, tarayıcı ve telefon aktarımı test edildi",
        "Disk sağlığı kontrolü ve yeniden kurulum planı hazır"
      ],
      "en": [
        "Pre-install backup taken",
        "Updates installed",
        "Wi-Fi, audio, and printer tested",
        "Password manager and 2FA enabled",
        "Automatic backup scheduled",
        "Photo/video archive backed up with the 3-2-1 rule",
        "Smart-home devices moved to a separate network and passwords changed",
        "Browser ad/tracker protection enabled",
        "Printer, scanner, and phone transfer tested",
        "Disk health check and reinstall plan ready"
      ]
    },
    "pitfalls": {
      "tr": [
        "Kurulumda yanlış diski seçmek tüm veriyi silebilir.",
        "Güncellemeleri aylarca ertelemek güvenlik riskini artırır.",
        "Tüm aile bireylerinin aynı yönetici hesabını kullanması hataları ve veri karışmasını artırır.",
        "Telefon fotoğraflarını yalnızca telefonun kendi depolamasında bırakmak cihaz kaybında tüm anıları siler.",
        "Akıllı ev cihazlarının varsayılan parolasını değiştirmemek ev ağına giriş kapısı açar.",
        "Sistem imajı yedeklemeden disk bölümleme yapmak tüm işletim sistemini ve verileri silebilir."
      ],
      "en": [
        "Selecting the wrong disk during setup can erase all data.",
        "Postponing updates for months increases security risk.",
        "Sharing one admin account across the family multiplies mistakes and data mix-ups.",
        "Leaving phone photos only in the phone's internal storage wipes all memories if the device is lost.",
        "Not changing a smart-home device's default password opens a door into the home network.",
        "Partitioning a disk without a system image backup can erase the operating system and data."
      ]
    },
    "articles": [
      "linux-installation-guide",
      "linux-post-install-first-10-steps",
      "linux-backup-and-data-recovery",
      "privacy-and-security-guide",
      "linux-hardware-drivers-troubleshooting",
      "linux-firewall-and-networking-basics",
      "self-hosted-cloud-photos-nextcloud-immich",
      "build-your-own-home-server",
      "linux-storage-filesystems-disk-management",
      "windows-macos-privacy-hardening-guide"
    ],
    "categories": [
      "internet",
      "multimedia",
      "system",
      "privacy",
      "networking",
      "smarthome"
    ],
    "related": [
      "family",
      "lowspec",
      "office",
      "accessibility",
      "gamer",
      "privacy"
    ]
  },
  {
    "id": "it",
    "icon": "server",
    "tone": "amber",
    "group": "tech",
    "readMinutes": 116,
    "title": {
      "tr": "IT ve Sistem Yönetimi",
      "en": "IT & Systems Administration"
    },
    "subtitle": {
      "tr": "Uç nokta yönetimi, izleme, uzaktan destek ve otomasyon",
      "en": "Endpoint management, monitoring, remote support, and automation"
    },
    "summary": {
      "tr": "Kurum içi BT ekipleri için merkezi yönetim, izleme, uzaktan bağlantı ve otomasyon araçlarıyla güvenilir Linux operasyon paketi.",
      "en": "A reliable Linux operations pack for internal IT teams with central management, monitoring, remote access, and automation tools."
    },
    "overview": {
      "tr": [
        "BT ekipleri için hedef tek tek masaüstü kurmak değil, onlarca veya binlerce uç noktayı güvenli, güncel ve desteklenebilir tutmaktır. Yapılandırma yönetimi, merkezi güncelleme, izleme, uzaktan destek, erişim kontrolü ve olay müdahalesi için kullanılan araçların birbirleriyle uyumlu olması gerekir.",
        "Bu paket; Linux sunucu ve iş istasyonlarını envanterlemek, anjiy komutlarıyla tekrarlanabilir yapılandırma dağıtmak, performans ve günlükleri merkezi izlemek, kullanıcı desteğini uzaktan sağlamak ve yedekleri doğrulamak için açık kaynak araçları bir araya getirir. Üretim ortamında değişiklik yapmadan önce test ortamı ve geri dönüş planı zorunludur.",
        "BT yönetiminde en pahalı hata görünmeyen varlıklardır. Hangi sunucunun, lisansın, sertifikanın ve ağ cihazının kimin sorumluluğunda olduğunu gösteren güncel bir envanter; yama yönetimi, kapasite planlaması ve olay müdahalesi için tek doğruluk kaynağıdır.",
        "İkinci katmanda süreç ve otomasyon öne çıkar. Değişiklik yönetimi, bakım pencereleri, merkezi günlükleme, sertifika yaşam döngüsü ve düzenlifelaket kurtarma tatbikatları; kişilerin ayrılmasıyla bilgi kaybını önler ve denetim gereksinimlerini karşılar."
      ],
      "en": [
        "For IT teams, the goal is not to install desktops one by one but to keep dozens or thousands of endpoints secure, updated, and supportable. Tools for configuration management, central updates, monitoring, remote support, access control, and incident response must work together.",
        "This pack brings together open-source tools for inventorying Linux servers and workstations, rolling out reproducible configuration with automation, centrally monitoring performance and logs, providing remote user support, and verifying backups. A test environment and rollback plan are mandatory before changing production.",
        "The most expensive mistake in IT management is invisible assets. An up-to-date inventory showing which server, licence, certificate, and network device is owned by whom is the single source of truth for patch management, capacity planning, and incident response.",
        "At the second layer, process and automation come forward. Change management, maintenance windows, central logging, certificate lifecycle, and regular disaster-recovery drills prevent knowledge loss when people leave and satisfy audit requirements."
      ]
    },
    "outcomes": {
      "tr": [
        "Uç noktaları merkezi ve tekrarlanabilir biçimde yönetmek",
        "Sunucu ve ağ sağlığını kesintisiz izlemek",
        "Güvenli uzaktan destek ve yedek doğrulaması yapmak",
        "Tüm sunucu, lisans ve sertifikalar için tek doğruluk kaynağı envanter tutmak",
        "Yama ve uyum raporlarını otomatik üretmek",
        "Test edilmiş felaket kurtarma ve olay müdahale runbook'larına sahip olmak"
      ],
      "en": [
        "Manage endpoints centrally and reproducibly",
        "Monitor server and network health continuously",
        "Provide secure remote support and verify backups",
        "Maintain a single source of truth inventory for all servers, licences, and certificates",
        "Generate patch and compliance reports automatically",
        "Have tested disaster-recovery and incident-response runbooks"
      ]
    },
    "distros": [
      {
        "id": "debian",
        "reason": {
          "tr": "Kararlı paketler, uzun destek ve sade yapılandırma ile sunucu ve uç nokta yönetiminde güvenilir taban.",
          "en": "A reliable base for server and endpoint management with stable packages, long support, and simple configuration."
        }
      },
      {
        "id": "rocky",
        "reason": {
          "tr": "Kurumsal ortamlarda RHEL uyumlu paket ve güvenlik güncellemeleriyle standartlaşmayı sağlar.",
          "en": "Standardises enterprise environments with RHEL-compatible packages and security updates."
        }
      },
      {
        "id": "ubuntu",
        "reason": {
          "tr": "LTS sürümleri, geniş donanım desteği ve zengin bulut/otomasyon ekosistemiyle karma ortamlara uygundur.",
          "en": "Suitable for mixed environments with LTS releases, broad hardware support, and a rich cloud/automation ecosystem."
        }
      },
      {
        "id": "almalinux",
        "reason": {
          "tr": "RHEL uyumlu uzun destekli tabanıyla üretim sunucuları ve kurumsal uygulamalarda öngörülebilir bir yaşam döngüsü sunar.",
          "en": "Offers a predictable lifecycle for production servers and enterprise applications with an RHEL-compatible long-support base."
        }
      },
      {
        "id": "fedora",
        "reason": {
          "tr": "Yeni teknolojileri ve geliştirme araçlarını erken sunmasıyla test ortamları ve geliştirici altyapısı için uygundur.",
          "en": "Suited to staging environments and developer infrastructure thanks to early access to new technologies and tooling."
        }
      },
      {
        "id": "opensuse-leap",
        "reason": {
          "tr": "YaST, SUSE uyumlu yönetim araçları ve uzun destek döngüsüyle karışık BT ortamlarında merkezi yönetimi kolaylaştırır.",
          "en": "Eases central management in mixed IT environments with YaST, SUSE-compatible management tools, and a long support cycle."
        }
      }
    ],
    "apps": [
      {
        "id": "ansible",
        "role": {
          "tr": "Yüzlerce istemcide kullanıcı, paket, dosya ve servis yapılandırmasını kod olarak yönetmek için.",
          "en": "Manage users, packages, files, and services across hundreds of clients as code."
        }
      },
      {
        "id": "cockpit",
        "role": {
          "tr": "Sunucuları web tabanlı panelden izlemek, servisleri ve depolamayı yönetmek için.",
          "en": "Monitor servers, manage services, and administer storage from a web panel."
        }
      },
      {
        "id": "netdata",
        "role": {
          "tr": "Gerçek zamanlı CPU, bellek, disk ve ağ metriklerini düşük gecikmeyle izlemek için.",
          "en": "Monitor CPU, memory, disk, and network metrics in real time with low latency."
        }
      },
      {
        "id": "prometheus",
        "role": {
          "tr": "Ölçüm toplamak, uyarı kuralları yazmak ve uzun vadeli metrik saklamak için.",
          "en": "Collect metrics, write alert rules, and store metrics long term."
        }
      },
      {
        "id": "grafana",
        "role": {
          "tr": "Prometheus ve diğer kaynaklardan gelen verileri panolarda görselleştirmek için.",
          "en": "Visualise Prometheus and other data sources on dashboards."
        }
      },
      {
        "id": "rustdesk",
        "role": {
          "tr": "Kullanıcı masaüstlerine güvenli uzaktan destek bağlantısı kurmak için.",
          "en": "Connect securely to user desktops for remote support."
        }
      },
      {
        "id": "remmina",
        "role": {
          "tr": "RDP, VNC ve SSH bağlantılarını tek istemcide yönetmek için.",
          "en": "Manage RDP, VNC, and SSH connections in one client."
        }
      },
      {
        "id": "wireshark",
        "role": {
          "tr": "Ağ sorunlarını ve şüpheli trafiği paket düzeyinde incelemek için.",
          "en": "Investigate network issues and suspicious traffic at packet level."
        }
      },
      {
        "id": "openssh",
        "role": {
          "tr": "Sunuculara şifreli uzaktan oturum, dosya aktarımı ve tünel açmak için standart SSH araç seti.",
          "en": "The standard SSH toolkit for encrypted remote sessions, file transfer, and tunnelling."
        }
      },
      {
        "id": "nginx",
        "role": {
          "tr": "Yüksek performanslı web sunucusu, ters vekil ve yük dengeleyici.",
          "en": "A high-performance web server, reverse proxy, and load balancer."
        }
      },
      {
        "id": "caddy",
        "role": {
          "tr": "TLS sertifikalarını otomatik alıp yenileyen, yapılandırması sade web sunucusu ve ters vekil.",
          "en": "A web server and reverse proxy that provisions and renews TLS certificates automatically."
        }
      },
      {
        "id": "fail2ban",
        "role": {
          "tr": "Günlük dosyalarındaki başarısız giriş denemelerini izleyip zararlı IP adreslerini geçici olarak engelleyen sunucu güvenlik aracı.",
          "en": "Server security tool that watches log files for failed login attempts and temporarily bans abusive IP addresses."
        }
      },
      {
        "id": "zabbix-agent",
        "role": {
          "tr": "Zabbix izleme sunucusuna sistem metriklerini toplayıp ileten hafif yerel ajan.",
          "en": "A lightweight local agent that collects and sends system metrics to a Zabbix monitoring server."
        }
      },
      {
        "id": "icinga2",
        "role": {
          "tr": "Sunucu ve ağ servislerini izleyip uyarı üreten ölçeklenebilir izleme sistemi.",
          "en": "A scalable monitoring system that checks servers and network services and raises alerts."
        }
      },
      {
        "id": "guacamole",
        "role": {
          "tr": "Tarayıcıdan RDP, VNC ve SSH oturumlarına erişim sağlayan istemcisiz uzak masaüstü geçidi.",
          "en": "A clientless remote desktop gateway that provides browser access to RDP, VNC, and SSH sessions."
        }
      },
      {
        "id": "vnstat",
        "role": {
          "tr": "Ağ arayüzlerinin günlük, aylık ve yıllık trafik istatistiklerini arka planda kaydeden araç.",
          "en": "A tool that records daily, monthly, and yearly traffic statistics for network interfaces in the background."
        }
      }
    ],
    "extras": [
      {
        "id": "tailscale",
        "role": {
          "tr": "Farklı ağlardaki sunucu ve istemcilere özel tünelden erişim."
        }
      },
      {
        "id": "kiwix",
        "role": {
          "tr": "İnternetsiz ortamlar için yerel bilgi arşivi."
        }
      },
      {
        "id": "timeshift",
        "role": {
          "tr": "Masaüstü istemcilerde hızlı geri dönüş."
        }
      },
      {
        "id": "restic",
        "role": {
          "tr": "Şifreli, tekilleştirmeli ve artımlı yedekler oluşturan hızlı yedekleme aracı.",
          "en": "A fast, secure backup program with encryption, deduplication, and incremental snapshots."
        }
      },
      {
        "id": "borgbackup",
        "role": {
          "tr": "Veri tekilleştirme ve kimlik doğrulamalı şifreleme sunan yüksek verimli yedekleme programı.",
          "en": "Deduplicating backup program offering strong compression and authenticated encryption."
        }
      },
      {
        "id": "netbird",
        "role": {
          "tr": "Cihaz ve sunucuları tek bir özel ağda birleştiren WireGuard tabanlı mesh VPN platformu.",
          "en": "A WireGuard-based mesh VPN platform that connects devices and servers in one private network."
        }
      }
    ],
    "steps": [
      {
        "title": {
          "tr": "Envanter ve sahiplik haritası",
          "en": "Inventory and ownership map"
        },
        "text": {
          "tr": "Sunucu, istemci, ağ cihazı ve lisans envanterini çıkarın; her sistemin sahibini, kritiklik seviyesini ve bakım penceresini belirleyin.",
          "en": "Build an inventory of servers, clients, network devices, and licences; assign an owner, criticality level, and maintenance window to each system."
        }
      },
      {
        "title": {
          "tr": "Yapılandırmayı koda taşıyın",
          "en": "Move configuration into code"
        },
        "text": {
          "tr": "Tekrarlayan kurulumları Ansible rolleri haline getirin; değişiklikleri git ile sürümleyin ve test ortamında deneyin.",
          "en": "Turn repetitive installs into Ansible roles; version changes with git and test in a lab."
        }
      },
      {
        "title": {
          "tr": "Merkezi izleme ve uyarı kurun",
          "en": "Set up central monitoring and alerts"
        },
        "text": {
          "tr": "Netdata veya Prometheus ile metrik toplayın, Grafana panosu oluşturun; disk doluluğu, servis kesintisi ve sertifika süresi için anlamlı uyarılar tanımlayın.",
          "en": "Collect metrics with Netdata or Prometheus, build a Grafana dashboard, and define meaningful alerts for disk fill, service outages, and certificate expiry."
        }
      },
      {
        "title": {
          "tr": "Uzaktan destek ve erişim politikası",
          "en": "Remote support and access policy"
        },
        "text": {
          "tr": "RustDesk veya VPN üzerinden destek erişimini onay ve günlük kaydıyla sınırlandırın; paylaşılan yönetici hesaplarını kişiselleştirin.",
          "en": "Restrict support access via RustDesk or VPN with approval and audit logging; personalise shared admin accounts."
        }
      },
      {
        "title": {
          "tr": "Yedek ve felaket tatbikatı",
          "en": "Backup and disaster drill"
        },
        "text": {
          "tr": "Yedeklerin geri yüklenebilirliğini test edin; bir sunucu kaybı veya fidye yazılımı senaryosunda kurtarma süresini ölçün.",
          "en": "Test that backups restore; measure recovery time in a server-loss or ransomware scenario."
        }
      },
      {
        "title": {
          "tr": "Belge ve devir prosedürü",
          "en": "Documentation and handover procedure"
        },
        "text": {
          "tr": "Çalışma kitabı, erişim listesi, sorun giderme adımları ve acil durum iletişim planını güncel tutun; izinli personel yokken erişim prosedürünü tanımlayın.",
          "en": "Keep runbooks, access lists, troubleshooting steps, and the emergency contact plan current; define access when authorised staff are unavailable."
        }
      },
      {
        "title": {
          "tr": "Varlık envanteri ve yaşam döngüsü etiketleri oluşturun",
          "en": "Create asset inventory and lifecycle tags"
        },
        "text": {
          "tr": "Her sunucu, ağ cihazı, lisans ve sertifika için sahip, ortam, kritiklik ve destek bitiş tarihi alanlarını doldurun; envanteri otomatik keşifle haftalık karşılaştırın.",
          "en": "Fill in owner, environment, criticality, and support end date for every server, network device, licence, and certificate; compare the inventory weekly with automated discovery."
        }
      },
      {
        "title": {
          "tr": "Merkezi günlükleme ve uyarı kuralları kurun",
          "en": "Set up central logging and alert rules"
        },
        "text": {
          "tr": "Sunucu ve ağ günlüklerini tek bir yerde toplayın, kritik olaylar için eşik ve sessizleştirme kuralları tanımlayın; uyarıların gerçekten birine ulaştığını test edin.",
          "en": "Collect server and network logs in one place, define thresholds and silence rules for critical events, and test that alerts actually reach a person."
        }
      },
      {
        "title": {
          "tr": "TLS sertifikası ve alan adı yaşam döngüsünü yönetin",
          "en": "Manage TLS certificate and domain lifecycle"
        },
        "text": {
          "tr": "Sertifika bitiş tarihlerini envantere ekleyin, otomatik yenilemeyi (ACME/Caddy) test edin ve alan adı kayıt bilgilerini kurumsal kasada tutun.",
          "en": "Add certificate expiry dates to the inventory, test automatic renewal (ACME/Caddy), and keep domain registration details in the organisational vault."
        }
      },
      {
        "title": {
          "tr": "Değişiklik yönetimi ve bakım penceresi tanımlayın",
          "en": "Define change management and maintenance windows"
        },
        "text": {
          "tr": "Üretimde yapılacak her değişiklik için onay, test ortamı, geri dönüş planı ve iletişim adımını içeren kısa bir form kullanın; acil değişikliklerde sonradan kayıt kuralı getirin.",
          "en": "Use a short form for every production change covering approval, staging test, rollback plan, and communication; require after-the-fact recording for emergency changes."
        }
      },
      {
        "title": {
          "tr": "Kimlik yaşam döngüsü ve çıkış sürecini otomatikleştirin",
          "en": "Automate identity lifecycle and offboarding"
        },
        "text": {
          "tr": "İşe alım, rol değişikliği ve ayrılışta hesapların açılması/kapatılması için kontrol listesi ve mümkünse otomasyon kurun; ayrılan kişinin erişimlerinin 24 saat içinde kapatıldığını doğrulayın.",
          "en": "Create a checklist and, where possible, automation for opening and closing accounts on hiring, role change, and departure; verify that a leaver's access is removed within 24 hours."
        }
      },
      {
        "title": {
          "tr": "Felaket kurtarma ve kriz iletişimi tatbikatı yapın",
          "en": "Run a disaster-recovery and crisis-communication drill"
        },
        "text": {
          "tr": "Bir sunucu veya veri merkezi kaybını senaryo olarak çalışın; geri yükleme süresi, iletişim zinciri ve müşteri/çalışan bilgilendirmesini ölçün, eksikleri runbook'a ekleyin.",
          "en": "Walk through the loss of a server or data centre as a scenario; measure recovery time, the communication chain, and customer/staff notification, then add gaps to the runbook."
        }
      }
    ],
    "commands": [
      {
        "label": {
          "tr": "Debian / Ubuntu",
          "en": "Debian / Ubuntu"
        },
        "cmd": "sudo apt install ansible cockpit netdata prometheus grafana",
        "note": {
          "tr": "Otomasyon ve izleme araçlarını kurar.",
          "en": "Installs automation and monitoring tools."
        }
      },
      {
        "label": {
          "tr": "Rocky / AlmaLinux",
          "en": "Rocky / AlmaLinux"
        },
        "cmd": "sudo dnf install ansible cockpit",
        "note": {
          "tr": "Kurumsal sunucularda temel yönetim araçları.",
          "en": "Core management tools on enterprise servers."
        }
      },
      {
        "label": {
          "tr": "Uzaktan destek",
          "en": "Remote support"
        },
        "cmd": "sudo apt install rustdesk remmina",
        "note": {
          "tr": "Uzaktan masaüstü ve bağlantı istemcileri.",
          "en": "Remote desktop and connection clients."
        }
      },
      {
        "label": {
          "tr": "OpenSSH — APT (Debian/Ubuntu)",
          "en": "OpenSSH — APT (Debian/Ubuntu)"
        },
        "cmd": "sudo apt install openssh-server",
        "note": {
          "tr": "OpenSSH için doğrulanmış kurulum komutu.",
          "en": "Verified install command for OpenSSH."
        }
      },
      {
        "label": {
          "tr": "Nginx — APT (Debian/Ubuntu)",
          "en": "Nginx — APT (Debian/Ubuntu)"
        },
        "cmd": "sudo apt install nginx",
        "note": {
          "tr": "Nginx için doğrulanmış kurulum komutu.",
          "en": "Verified install command for Nginx."
        }
      },
      {
        "label": {
          "tr": "Caddy — APT (Debian/Ubuntu)",
          "en": "Caddy — APT (Debian/Ubuntu)"
        },
        "cmd": "sudo apt install caddy",
        "note": {
          "tr": "Caddy için doğrulanmış kurulum komutu.",
          "en": "Verified install command for Caddy."
        }
      }
    ],
    "checklist": {
      "tr": [
        "Envanter ve sahiplik tamamlandı",
        "Yapılandırma git tabanlı role taşındı",
        "İzleme ve uyarılar test edildi",
        "Yedek geri yükleme test edildi",
        "Acil durum ve devir prosedürü yazıldı",
        "Varlık envanteri sahip, kritiklik ve destek tarihleriyle tamamlandı",
        "Merkezi günlükleme ve uyarı iletimi test edildi",
        "Sertifika yenileme ve alan adı kaydı güvenceye alındı",
        "Değişiklik yönetimi formu ve geri dönüş planı uygulanıyor",
        "Felaket kurtarma ve kriz iletişimi tatbikatı yapıldı"
      ],
      "en": [
        "Inventory and ownership completed",
        "Configuration moved to git-based roles",
        "Monitoring and alerts tested",
        "Backup restore tested",
        "Emergency and handover procedure documented",
        "Asset inventory completed with owner, criticality, and support dates",
        "Central logging and alert delivery tested",
        "Certificate renewal and domain registration secured",
        "Change management form and rollback plan in use",
        "Disaster-recovery and crisis-communication drill completed"
      ]
    },
    "pitfalls": {
      "tr": [
        "Test ortamı olmadan üretimde toplu değişiklik yapmak kesintiye yol açar.",
        "Uyarıları çok gürültülü bırakmak ekipte uyarı yorgunluğu yaratır.",
        "Yedek var sanıp geri yüklemeyi test etmemek felaket anında işe yaramaz.",
        "Envanteri yalnızca bir kişinin not defterinde tutmak, o kişi ayrıldığında tüm ortam bilgisini kaybettirir.",
        "Yedeklerin şifreleme anahtarını sunucuyla aynı yerde saklamak fidye yazılımında ikisini birden kaybettirir.",
        "Bakım penceresi dışında habersiz güncelleme yapmak kullanıcıları ve entegrasyonları kesintiye uğratır."
      ],
      "en": [
        "Bulk changes in production without a test environment cause outages.",
        "Leaving alerts too noisy creates alert fatigue in the team.",
        "Assuming backups exist without testing restores fails in a disaster.",
        "Keeping the inventory only in one person's notebook loses all environment knowledge when that person leaves.",
        "Storing backup encryption keys in the same place as the server loses both in a ransomware attack.",
        "Applying updates outside a maintenance window without notice disrupts users and integrations."
      ]
    },
    "articles": [
      "linux-automation-bash-systemd-ansible",
      "k3s-kubernetes-gitops-guide",
      "linux-firewall-and-networking-basics",
      "linux-init-systems-systemd-advanced-guide",
      "linux-backup-and-data-recovery",
      "docker-and-containers-guide",
      "self-hosted-email-server",
      "linux-storage-filesystems-disk-management",
      "software-supply-chain-security-provenance-guide",
      "linux-hardware-drivers-troubleshooting"
    ],
    "categories": [
      "networking",
      "system",
      "virtualization",
      "privacy",
      "development",
      "terminal"
    ],
    "related": [
      "devops",
      "security",
      "server",
      "developers",
      "government",
      "remote"
    ]
  },
  {
    "id": "developers",
    "icon": "code-xml",
    "tone": "teal",
    "group": "tech",
    "readMinutes": 110,
    "title": {
      "tr": "Yazılım Geliştiriciler",
      "en": "Software Developers"
    },
    "subtitle": {
      "tr": "Kod, konteyner, veritabanı ve yerel geliştirme ortamı",
      "en": "Code, containers, databases, and local development environments"
    },
    "summary": {
      "tr": "Editör, sürüm kontrolü, konteyner, API testi ve veritabanı araçlarıyla eksiksiz, gizlilik dostu geliştirme ortamı.",
      "en": "A complete, privacy-friendly development environment with editors, version control, containers, API testing, and database tools."
    },
    "overview": {
      "tr": [
        "Geliştiriciler için işletim sistemi, dil çalışma zamanları, editör, derleyici zinciri ve konteyner altyapısının sorunsuz çalıştığı bir zemin olmalıdır. Linux, sunucu ortamıyla aynı çekirdek araçları ve paket yöneticilerini kullanmayı sağladığı için geliştirme-sonrası ortamlardaki farkları en aza indirir.",
        "Bu paket; VSCodium veya Neovim ile kod yazmayı, git ve yerel Gitea ile sürüm yönetimini, Docker/Podman ile izole geliştirme ortamlarını, Bruno ve DBeaver ile API/veritabanı testini ve yerel yapay zekâ destekli geliştirme araçlarını kapsar. Bağımlılıkları sabitlemek ve gizli anahtarları depoya koymamak temel güvenlik kurallarıdır.",
        "Geliştirici ortamının kalitesi yalnızca editör seçimiyle ölçülmez; kodun tekrarlanabilir biçimde derlenmesi, testlerin CI ile aynı sonucu vermesi, bağımlılıkların ve lisansların izlenebilmesi ve sırların koddan ayrılması gerekir. Bu temel olmadan hızlı prototip üretmek teknik borcu büyütür.",
        "İkinci katmanda tedarik zinciri güvenliği ve iş birliği öne çıkar. İmzalı commit'ler, SBOM, bağımlılık güncelleme politikası, kod incelemesi ve sürüm imzalama; kötü niyetli bir paketin veya ele geçirilmiş bir hesabın üretime sızmasını zorlaştırır. Dotfiles ve depo yedekleri de kayıp cihaz sonrası hızlı toparlanmayı sağlar."
      ],
      "en": [
        "For developers, the operating system must be a solid base where language runtimes, editors, toolchains, and container infrastructure run smoothly. Because Linux shares the same core tools and package managers as server environments, it minimises differences between development and post-development environments.",
        "This pack covers coding with VSCodium or Neovim, versioning with git and local Gitea, isolated development environments with Docker/Podman, API and database testing with Bruno and DBeaver, and local AI-assisted development tools. Pinning dependencies and keeping secret keys out of repositories are core security rules.",
        "Developer environment quality is not measured by editor choice alone: code must build reproducibly, tests must give the same result as CI, dependencies and licences must be traceable, and secrets must be separated from code. Without that base, rapid prototyping grows technical debt.",
        "At the second layer, supply-chain security and collaboration come forward. Signed commits, an SBOM, a dependency-update policy, code review, and release signing make it harder for a malicious package or compromised account to reach production. Dotfiles and repository backups also enable fast recovery after losing a device."
      ]
    },
    "outcomes": {
      "tr": [
        "Tekrarlanabilir ve taşınabilir geliştirme ortamı kurmak",
        "Kod, bağımlılık ve sırları güvenli biçimde yönetmek",
        "API, veritabanı ve konteyner iş akışını yerelde test etmek",
        "Yerel geliştirme ortamı ile CI arasında birebir tekrarlanabilirlik sağlamak",
        "İmzalı commit, SBOM ve bağımlılık taramasıyla tedarik zincirini korumak",
        "Sırları koddan ayırıp sızıntı durumunda hızlı döndürme yapabilmek"
      ],
      "en": [
        "Set up a reproducible, portable development environment",
        "Manage code, dependencies, and secrets securely",
        "Test API, database, and container workflows locally",
        "Ensure exact reproducibility between the local development environment and CI",
        "Protect the supply chain with signed commits, SBOM, and dependency scanning",
        "Separate secrets from code and be able to rotate quickly after a leak"
      ]
    },
    "distros": [
      {
        "id": "fedora",
        "reason": {
          "tr": "Güncel araç zincirleri, Podman ve SELinux ile geliştiricilerin modern Linux deneyimini sunar.",
          "en": "Offers a modern Linux developer experience with current toolchains, Podman, and SELinux."
        }
      },
      {
        "id": "ubuntu",
        "reason": {
          "tr": "Geniş belge, IDE ve bulut uyumluluğuyla ekip ortamlarında en yaygın desteklenen seçenek.",
          "en": "The most widely supported option in team environments with extensive docs, IDE, and cloud compatibility."
        }
      },
      {
        "id": "arch",
        "reason": {
          "tr": "En yeni paketlere ve AUR ekosistemine sabırsız geliştiriciler için; düzenli bakım gerektirir.",
          "en": "For developers who want the newest packages and the AUR ecosystem; requires regular maintenance."
        }
      },
      {
        "id": "debian",
        "reason": {
          "tr": "Kararlı paketleri ve geniş derleyici/kütüphane deposuyla uzun ömürlü geliştirme ve derleme ortamlarına uygundur.",
          "en": "Suited to long-lived development and build environments with stable packages and a broad compiler/library repository."
        }
      },
      {
        "id": "opensuse-tumbleweed",
        "reason": {
          "tr": "Güncel derleyiciler, çekirdek ve geliştirme araçlarını test edilmiş yuvarlanan sürümle sunar.",
          "en": "Provides current compilers, kernels, and development tools in a tested rolling release."
        }
      },
      {
        "id": "nixos",
        "reason": {
          "tr": "Bildirimsel ortam ve geri alınabilir sürümlerle ekipte birebir aynı geliştirme ortamını garanti eder.",
          "en": "Guarantees an identical development environment across the team with declarative configuration and rollbacks."
        }
      }
    ],
    "apps": [
      {
        "id": "vscodium",
        "role": {
          "tr": "Eklentilerle çok dilli geliştirme, hata ayıklama ve uzak bağlantı için telemetrisiz kod düzenleyici.",
          "en": "Telemetry-free editor for multi-language development, debugging, and remote connections with extensions."
        }
      },
      {
        "id": "neovim",
        "role": {
          "tr": "Terminalde hızlı, klavye odaklı ve özelleştirilebilir kod düzenleme için.",
          "en": "Fast, keyboard-driven, customisable editing in the terminal."
        }
      },
      {
        "id": "git",
        "role": {
          "tr": "Kaynak kodu sürümlemek, dal yönetmek ve ekip çalışmasını izlemek için.",
          "en": "Version source code, manage branches, and track team work."
        }
      },
      {
        "id": "gitea",
        "role": {
          "tr": "Kurum içi veya kişisel git deposu, sorun takibi ve CI akışları için kendi barındırılan platform.",
          "en": "Self-hosted git repository, issue tracking, and CI workflows for internal or personal use."
        }
      },
      {
        "id": "docker",
        "role": {
          "tr": "Uygulama ve bağımlılıkları konteynerde çalıştırarak ortam farklarını ortadan kaldırmak için.",
          "en": "Eliminate environment differences by running apps and dependencies in containers."
        }
      },
      {
        "id": "podman",
        "role": {
          "tr": "Root yetkisi gerektirmeyen, daemon'sız konteyner alternatifi için.",
          "en": "Rootless, daemonless container alternative."
        }
      },
      {
        "id": "bruno",
        "role": {
          "tr": "REST ve GraphQL API isteklerini kaydedip ekiple paylaşmak için.",
          "en": "Save and share REST and GraphQL API requests with the team."
        }
      },
      {
        "id": "dbeaver",
        "role": {
          "tr": "PostgreSQL, MySQL, SQLite ve diğer veritabanlarını tek istemciden yönetmek için.",
          "en": "Manage PostgreSQL, MySQL, SQLite, and other databases from one client."
        }
      },
      {
        "id": "zed",
        "role": {
          "tr": "Rust ile yazılmış, GPU hızlandırmalı çok hızlı ve modern açık kaynak kod editörü.",
          "en": "High-performance, GPU-accelerated open-source code editor written in Rust."
        }
      },
      {
        "id": "helix",
        "role": {
          "tr": "Modal tuşlarla çalışan, Rust ile yazılmış ve yerleşik dil sunucusu destekli uçbirim düzenleyicisi.",
          "en": "A Rust-based modal terminal editor with built-in language server support."
        }
      },
      {
        "id": "emacs",
        "role": {
          "tr": "Kendi Lisp ortamıyla genişletilebilen, köklü ve çok yönlü metin düzenleyici.",
          "en": "The long-standing, extensible text editor built around its own Lisp environment."
        }
      },
      {
        "id": "meld",
        "role": {
          "tr": "Dosyaları, klasörleri ve Git çakışmalarını yan yana karşılaştıran görsel fark aracı.",
          "en": "Visual diff and merge tool for comparing files, directories, and version-controlled projects."
        }
      },
      {
        "id": "hoppscotch",
        "role": {
          "tr": "REST, GraphQL ve WebSocket isteklerini tarayıcıdan hızlıca test etmenizi sağlayan açık kaynak API istemcisi.",
          "en": "An open-source API client for quickly testing REST, GraphQL, and WebSocket requests from the browser."
        }
      },
      {
        "id": "pgadmin",
        "role": {
          "tr": "PostgreSQL veritabanlarını yönetmek için kapsamlı web tabanlı yönetim arayüzü.",
          "en": "A comprehensive web-based management interface for PostgreSQL databases."
        }
      },
      {
        "id": "sqlite-browser",
        "role": {
          "tr": "SQLite veritabanı dosyalarını görsel olarak açıp düzenleyen masaüstü istemcisi.",
          "en": "A desktop client for inspecting and editing SQLite database files visually."
        }
      },
      {
        "id": "rustup",
        "role": {
          "tr": "Rust derleyicisi ve araç zincirini kurup yöneten resmi yükleyici.",
          "en": "The official installer and toolchain manager for the Rust programming language."
        }
      }
    ],
    "extras": [
      {
        "id": "kubectl",
        "role": {
          "tr": "Kubernetes kümelerini komut satırından yönetmek için."
        }
      },
      {
        "id": "lazygit",
        "role": {
          "tr": "Terminalde görsel git işlemleri için."
        }
      },
      {
        "id": "aider",
        "role": {
          "tr": "Yerel modellerle terminalde kod üretimi ve düzenlemesi için."
        }
      },
      {
        "id": "git-delta",
        "role": {
          "tr": "Git farklarını sözdizimi renklendirmesiyle okunaklı biçimde gösteren yardımcı.",
          "en": "A syntax-highlighting pager for git diffs that makes code changes much easier to read."
        }
      },
      {
        "id": "direnv",
        "role": {
          "tr": "Dizine girip çıktığınızda ortam değişkenlerini otomatik yükleyip kaldıran kabuk aracı.",
          "en": "A shell tool that automatically loads and unloads environment variables when entering or leaving a directory."
        }
      },
      {
        "id": "k9s",
        "role": {
          "tr": "Kubernetes kümelerini uçbirimden gerçek zamanlı izleyip yönetmek için TUI aracı.",
          "en": "A terminal UI to interact with and observe Kubernetes clusters in real time."
        }
      }
    ],
    "steps": [
      {
        "title": {
          "tr": "Dil ve araç zincirini doğrulayın",
          "en": "Verify language and toolchain"
        },
        "text": {
          "tr": "Projede kullanılan dil sürümlerini, paket yöneticilerini, veritabanı sürümlerini ve derleme araçlarını listeleyin; sürüm yöneticisi veya konteynerle sabitleyin.",
          "en": "List language versions, package managers, database versions, and build tools used by the project; pin them with a version manager or container."
        }
      },
      {
        "title": {
          "tr": "Editör ve eklentileri kurun",
          "en": "Install editor and extensions"
        },
        "text": {
          "tr": "VSCodium veya Neovim tercihinizi yapın; dil sunucuları, biçimlendiriciler ve hata ayıklayıcıları kurun, ayarlarınızı git deposunda saklayın.",
          "en": "Choose VSCodium or Neovim; install language servers, formatters, and debuggers, and keep your settings in a git repository."
        }
      },
      {
        "title": {
          "tr": "Kod ve sır yönetimini ayırın",
          "en": "Separate code and secrets"
        },
        "text": {
          "tr": "SSH ve GPG anahtarları oluşturun, git imzalamayı yapılandırın ve .env dosyalarını depoya eklemeyin; örnek şablon dosyası kullanın.",
          "en": "Create SSH and GPG keys, configure git signing, and never commit .env files; use a sample template file."
        }
      },
      {
        "title": {
          "tr": "Konteyner ve veritabanı ortamını kurun",
          "en": "Set up container and database environment"
        },
        "text": {
          "tr": "Docker Compose veya Podman ile proje bağımlılıklarını ayağa kaldırın; veritabanı hacimlerini yedekleyin ve port çakışmalarını kontrol edin.",
          "en": "Bring up project dependencies with Docker Compose or Podman; back up database volumes and check port conflicts."
        }
      },
      {
        "title": {
          "tr": "API ve test araçlarını bağlayın",
          "en": "Connect API and test tools"
        },
        "text": {
          "tr": "Bruno koleksiyonlarını depoya ekleyin, DBeaver bağlantılarını şifreli parolayla kaydedin ve otomatik testleri CI'da çalıştırın.",
          "en": "Add Bruno collections to the repository, save DBeaver connections with encrypted passwords, and run automated tests in CI."
        }
      },
      {
        "title": {
          "tr": "Güvenlik ve bağımlılık taraması",
          "en": "Security and dependency scanning"
        },
        "text": {
          "tr": "Bağımlılık kilit dosyalarını commit edin, bilinen zafiyetleri tarayın, güncellemeleri düzenli yapın ve yerel yapay zekâ araçlarına kaynak kod göndermeden önce veri politikasını okuyun.",
          "en": "Commit dependency lock files, scan for known vulnerabilities, update regularly, and read the data policy before sending source code to local AI tools."
        }
      },
      {
        "title": {
          "tr": "SSH/GPG anahtarlarını donanım güvenlik anahtarına taşıyın",
          "en": "Move SSH/GPG keys to a hardware security key"
        },
        "text": {
          "tr": "Git imzalama ve sunucu erişimi için donanım anahtarı (YubiKey benzeri) veya ayrı parolalı anahtar kullanın; özel anahtarları dizüstü diskinden çıkarın.",
          "en": "Use a hardware key (such as YubiKey) or a passphrase-protected key for Git signing and server access; remove private keys from the laptop disk."
        }
      },
      {
        "title": {
          "tr": "Pre-commit, lint ve test kapılarını yerelde çalıştırın",
          "en": "Run pre-commit, lint, and test gates locally"
        },
        "text": {
          "tr": "CI'daki biçimlendirme, lint ve test adımlarını pre-commit kancalarıyla yerelde de çalıştırın; böylece hatalı commit'lerin uzak depoya gitmesini engelleyin.",
          "en": "Run the formatting, lint, and test steps from CI locally through pre-commit hooks so broken commits do not reach the remote repository."
        }
      },
      {
        "title": {
          "tr": "Geliştirme ortamını konteynerle eşitleyin",
          "en": "Match the development environment with containers"
        },
        "text": {
          "tr": "Docker Compose veya devcontainer ile veritabanı, önbellek ve servisleri tek komutla ayağa kaldırın; README'deki kurulum adımlarının temiz bir makinede çalıştığını doğrulayın.",
          "en": "Bring up the database, cache, and services with one command using Docker Compose or a devcontainer; verify that the README setup works on a clean machine."
        }
      },
      {
        "title": {
          "tr": "SBOM ve lisans taraması ekleyin",
          "en": "Add SBOM and licence scanning"
        },
        "text": {
          "tr": "Her sürümde bağımlılık listesi (SBOM) üretin, bilinen güvenlik açıklarını ve lisans uyumluluğunu tarayın; kritik açıklarda güncelleme süresi hedefi belirleyin.",
          "en": "Generate a software bill of materials (SBOM) for each release, scan for known vulnerabilities and licence compliance, and set a remediation-time target for critical issues."
        }
      },
      {
        "title": {
          "tr": "Sürüm imzalama ve CI sırlarını yönetin",
          "en": "Manage release signing and CI secrets"
        },
        "text": {
          "tr": "Üretim sırlarını CI gizli değişkenleri veya harici kasadan enjekte edin, sürüm etiketlerini imzalayın ve sızıntı halinde tüm ilgili anahtarları döndürme planını yazın.",
          "en": "Inject production secrets from CI secret variables or an external vault, sign release tags, and document how all affected keys will be rotated after a leak."
        }
      },
      {
        "title": {
          "tr": "Depo ve dotfiles yedeğini otomatikleştirin",
          "en": "Automate repository and dotfiles backup"
        },
        "text": {
          "tr": "Uzak depolara düzenli yedek veya aynalama yapın, kişisel dotfiles'ı şifreli bir depoda sürümleyin ve yeni makinede geliştirme ortamını kaç dakikada geri kuracağınızı ölçün.",
          "en": "Keep regular backups or mirrors of remote repositories, version personal dotfiles in an encrypted repository, and measure how many minutes it takes to rebuild the environment on a new machine."
        }
      }
    ],
    "commands": [
      {
        "label": {
          "tr": "Ubuntu / Debian",
          "en": "Ubuntu / Debian"
        },
        "cmd": "sudo apt install git build-essential docker.io docker-compose podman",
        "note": {
          "tr": "Temel geliştirme ve konteyner araçları.",
          "en": "Core development and container tools."
        }
      },
      {
        "label": {
          "tr": "Flatpak",
          "en": "Flatpak"
        },
        "cmd": "flatpak install flathub com.vscodium.codium io.github.bruno.Bruno",
        "note": {
          "tr": "Editör ve API istemcisi.",
          "en": "Editor and API client."
        }
      },
      {
        "label": {
          "tr": "Fedora",
          "en": "Fedora"
        },
        "cmd": "sudo dnf install git podman podman-compose",
        "note": {
          "tr": "Fedora geliştirme ortamı.",
          "en": "Fedora development environment."
        }
      },
      {
        "label": {
          "tr": "Zed — Pardus (APT)",
          "en": "Zed — Pardus (APT)"
        },
        "cmd": "# Resmi APT deposunda yoktur; resmi kurulum betiği veya Flatpak:\ncurl -f https://zed.dev/install.sh | sh",
        "note": {
          "tr": "Zed için doğrulanmış kurulum komutu.",
          "en": "Verified install command for Zed."
        }
      },
      {
        "label": {
          "tr": "Helix — Fedora",
          "en": "Helix — Fedora"
        },
        "cmd": "sudo dnf install helix",
        "note": {
          "tr": "Helix için doğrulanmış kurulum komutu.",
          "en": "Verified install command for Helix."
        }
      },
      {
        "label": {
          "tr": "GNU Emacs — APT (Debian/Ubuntu)",
          "en": "GNU Emacs — APT (Debian/Ubuntu)"
        },
        "cmd": "sudo apt install emacs",
        "note": {
          "tr": "GNU Emacs için doğrulanmış kurulum komutu.",
          "en": "Verified install command for GNU Emacs."
        }
      }
    ],
    "checklist": {
      "tr": [
        "Dil sürümleri ve bağımlılıklar sabitlendi",
        "SSH/GPG anahtarları ve git imzası ayarlandı",
        "Sırlar depodan ayrıldı",
        "Konteyner ortamı çalışıyor",
        "Testler ve zafiyet taraması yapıldı",
        "SSH/GPG anahtarları donanım anahtarına veya güvenli depoya taşındı",
        "Pre-commit, lint ve testler CI ile aynı şekilde çalışıyor",
        "Docker Compose/devcontainer temiz makinede ayağa kalktı",
        "SBOM ve bağımlılık/lisans taraması CI'ya eklendi",
        "Sürüm imzalama ve sır döndürme planı hazır"
      ],
      "en": [
        "Language versions and dependencies pinned",
        "SSH/GPG keys and git signing configured",
        "Secrets separated from the repo",
        "Container environment running",
        "Tests and vulnerability scan completed",
        "SSH/GPG keys moved to a hardware key or secure store",
        "Pre-commit, lint, and tests run the same way as CI",
        "Docker Compose/devcontainer comes up on a clean machine",
        "SBOM and dependency/licence scanning added to CI",
        "Release signing and secret-rotation plan ready"
      ]
    },
    "pitfalls": {
      "tr": [
        "API anahtarlarını veya .env dosyasını git deposuna eklemek sızıntıya yol açar.",
        "Bağımlılık sürümlerini sabitlememek ekip arkadaşlarında farklı hatalar üretir.",
        "Güvenilmeyen tarayıcı eklentileriyle uzak kod çalıştırmak risklidir.",
        "Üretim sırlarını .env dosyasında depoya commit etmek veya terminal geçmişine yazmak sızıntıya yol açar.",
        "Bağımlılık sürümlerini kilitlememek güncelleme sonrası ekipte farklı hatalara ve kırılmalara neden olur.",
        "İmzasız sürüm yayınlamak tedarik zinciri saldırısında kullanıcıların sahte paket indirmesini kolaylaştırır."
      ],
      "en": [
        "Committing API keys or .env files to git leaks secrets.",
        "Not pinning dependency versions causes different errors for teammates.",
        "Running remote code through untrusted browser extensions is risky.",
        "Committing production secrets in a .env file or writing them into shell history causes leaks.",
        "Not locking dependency versions causes different errors and breakage across the team after updates.",
        "Publishing unsigned releases makes it easier for users to download fake packages in a supply-chain attack."
      ]
    },
    "articles": [
      "docker-and-containers-guide",
      "k3s-kubernetes-gitops-guide",
      "linux-terminal-guide",
      "25-linux-terminal-tools",
      "software-supply-chain-security-provenance-guide",
      "virtual-machines-kvm-qemu-gpu-passthrough",
      "linux-firewall-and-networking-basics",
      "self-hosted-email-server",
      "open-source-licenses-guide",
      "linux-storage-filesystems-disk-management"
    ],
    "categories": [
      "development",
      "terminal",
      "virtualization",
      "system",
      "networking",
      "ai"
    ],
    "related": [
      "devops",
      "data",
      "it",
      "security",
      "workstation",
      "server"
    ]
  },
  {
    "id": "workstation",
    "icon": "cpu",
    "tone": "amber",
    "group": "tech",
    "readMinutes": 114,
    "title": {
      "tr": "CAD ve Mühendislik İş İstasyonu",
      "en": "CAD & Engineering Workstations"
    },
    "subtitle": {
      "tr": "3B modelleme, simülasyon, PCB ve teknik çizim",
      "en": "3D modelling, simulation, PCB, and technical drawing"
    },
    "summary": {
      "tr": "FreeCAD, KiCad, OpenSCAD, Blender ve simülasyon araçlarıyla güçlü GPU ve kararlı iş istasyonu gerektiren mühendislik paketi.",
      "en": "An engineering pack for powerful GPU and stable workstations with FreeCAD, KiCad, OpenSCAD, Blender, and simulation tools."
    },
    "overview": {
      "tr": [
        "Mühendislik iş istasyonlarında ekran kartı sürücüsü kararlılığı, büyük dosyalarda bellek yönetimi ve CAD/CAE yazılımlarının lisans maliyeti belirleyicidir. Açık kaynak araçlar her alanda ticari muadillerinin yerini tutmasa da mekanik tasarım, PCB, 3B baskı, görselleştirme ve sonlu elemanlar analizinde olgun seçenekler sunar.",
        "Bu paket; iş istasyonu donanımını doğru seçmeyi, GPU sürücüsünü ve OpenGL/Vulkan desteğini doğrulamayı, tasarım dosyalarını sürümlemeyi, CAD verilerini değişim formatlarıyla paylaşmayı ve hesaplama işlerini yerel olarak yönetmeyi kapsar. Ticari müşteri dosyalarıyla çalışıyorsanız ihracat/ithalat testlerini önceden yapın.",
        "Mühendislik ve CAD iş istasyonunda kararlılık, ham hızdan daha önemlidir. Uzun süren sonlu elemanlar analizi, büyük montaj dosyaları ve GPU render işleri sırasında sürücü çökmesi veya termal kısılma saatlerce emeği boşa çıkarabilir; bu nedenle sürücü, güç ve soğutma doğrulaması işin parçasıdır.",
        "İkinci katmanda tasarım verisinin izlenebilirliği ve teslim standardı öne çıkar. Her parça ve kart revizyonu sürümlenmeli, müşteriye gönderilen adım/IGES/STEP veya gerber dosyaları geri açılarak kontrol edilmeli ve uzun vadeli arşiv şifreli yedeklerle korunmalıdır. Lisans ve ihracat kısıtları da kullanılan araçlara göre gözden geçirilmelidir."
      ],
      "en": [
        "On engineering workstations, graphics-driver stability, memory handling for large files, and CAD/CAE licence costs are decisive. Open-source tools do not replace commercial counterparts in every domain, but they offer mature options for mechanical design, PCB, 3D printing, visualisation, and finite-element analysis.",
        "This pack covers choosing workstation hardware correctly, verifying the GPU driver and OpenGL/Vulkan support, versioning design files, sharing CAD data in exchange formats, and managing compute jobs locally. If you work with commercial client files, test import/export beforehand.",
        "On an engineering and CAD workstation, stability matters more than raw speed. A driver crash or thermal throttling during a long finite-element analysis, a large assembly file, or a GPU render can waste hours of work; driver, power, and cooling verification are therefore part of the job.",
        "At the second layer, traceability of design data and delivery standards come forward. Every part and board revision must be versioned, step/IGES/STEP or Gerber files sent to a client must be reopened and checked, and long-term archives protected with encrypted backups. Licence and export restrictions should also be reviewed for the tools in use."
      ]
    },
    "outcomes": {
      "tr": [
        "Kararlı GPU ve büyük dosya performansı elde etmek",
        "Tasarım ve PCB dosyalarını güvenli biçimde sürümlemek",
        "Analiz ve simülasyon işlerini yerelde çalıştırmak",
        "Uzun analiz ve render işlerinde çökmeden kararlı GPU/CPU performansı sağlamak",
        "CAD ve PCB revizyonlarını izlenebilir biçimde sürümlemek",
        "Müşteriye teslim edilen dosyaları geri açıp doğrulamak"
      ],
      "en": [
        "Achieve stable GPU performance and large-file handling",
        "Version design and PCB files securely",
        "Run analysis and simulation jobs locally",
        "Maintain stable GPU/CPU performance without crashes during long analysis and renders",
        "Version CAD and PCB revisions traceably",
        "Reopen and verify files delivered to clients"
      ]
    },
    "distros": [
      {
        "id": "ubuntu",
        "reason": {
          "tr": "NVIDIA/AMD sürücüleri, CAD araçları ve üretici destekleriyle en geniş uyumluluğu sunar; LTS tercih edin.",
          "en": "Offers the broadest compatibility with NVIDIA/AMD drivers, CAD tools, and vendor support; prefer LTS."
        }
      },
      {
        "id": "fedora",
        "reason": {
          "tr": "Güncel grafik yığını, Wayland ve geliştirici araçlarıyla yeni donanımda güçlü performans sağlar.",
          "en": "Delivers strong performance on new hardware with a current graphics stack, Wayland, and developer tools."
        }
      },
      {
        "id": "opensuse-tumbleweed",
        "reason": {
          "tr": "Yeni sürüm araç zincirleri ve sağlam KDE masaüstüyle uzun soluklu iş istasyonu kullanımına uygun.",
          "en": "Suitable for long-lived workstation use with new toolchains and a solid KDE desktop."
        }
      },
      {
        "id": "debian",
        "reason": {
          "tr": "Kararlı sürücü ve kütüphane sürümleriyle uzun soluklu mühendislik projelerinde öngörülebilir bir taban sunar.",
          "en": "Provides a predictable base for long-running engineering projects with stable driver and library versions."
        }
      },
      {
        "id": "rocky",
        "reason": {
          "tr": "RHEL uyumlu uzun destekli yapısıyla şirket içi lisanslı CAD/CAE araçlarının sertifikalı ortam gereksinimlerine uyar.",
          "en": "Meets certified-environment requirements of commercially licensed CAD/CAE tools with an RHEL-compatible long-support base."
        }
      },
      {
        "id": "pop-os",
        "reason": {
          "tr": "Hazır NVIDIA sürücüsü seçeneği ve iyi güç yönetimiyle grafik iş istasyonu dizüstü bilgisayarlarında hızlı kurulum sağlar.",
          "en": "Enables quick setup on graphics-workstation laptops with a ready NVIDIA driver option and good power management."
        }
      }
    ],
    "apps": [
      {
        "id": "freecad",
        "role": {
          "tr": "Parametrik 3B mekanik tasarım, montaj ve teknik çizim için.",
          "en": "Parametric 3D mechanical design, assembly, and technical drawing."
        }
      },
      {
        "id": "kicad",
        "role": {
          "tr": "Elektronik devre şeması ve PCB tasarımı için profesyonel açık kaynak paket.",
          "en": "Professional open-source suite for circuit schematics and PCB design."
        }
      },
      {
        "id": "openscad",
        "role": {
          "tr": "Kod tabanlı parametrik 3B model ve 3B baskı parçaları tasarlamak için.",
          "en": "Script-based parametric 3D models and 3D-printing parts."
        }
      },
      {
        "id": "blender",
        "role": {
          "tr": "3B görselleştirme, render, animasyon ve mühendislik sunumları için.",
          "en": "3D visualisation, rendering, animation, and engineering presentations."
        }
      },
      {
        "id": "calculix",
        "role": {
          "tr": "Sonlu elemanlar analizi ve yapısal simülasyonlar için.",
          "en": "Finite-element analysis and structural simulation."
        }
      },
      {
        "id": "gmsh",
        "role": {
          "tr": "Simülasyonlar için sonlu eleman ağı oluşturmak ve modellemek için.",
          "en": "Generate and model finite-element meshes for simulations."
        }
      },
      {
        "id": "paraview",
        "role": {
          "tr": "Büyük simülasyon ve akış verilerini görselleştirip analiz etmek için.",
          "en": "Visualise and analyse large simulation and flow datasets."
        }
      },
      {
        "id": "librecad",
        "role": {
          "tr": "2B teknik çizim ve mimari plan dosyalarını açıp düzenlemek için.",
          "en": "Open and edit 2D technical drawings and architectural plans."
        }
      },
      {
        "id": "solvespace",
        "role": {
          "tr": "Kısıt tabanlı parametrik 2B ve 3B tasarım için hafif CAD uygulaması.",
          "en": "A lightweight parametric 2D and 3D CAD tool driven by geometric constraints."
        }
      },
      {
        "id": "fritzing",
        "role": {
          "tr": "Elektronik devreleri ekmek tahtası görünümünden PCB tasarımına taşıyan kullanıcı dostu araç.",
          "en": "A user-friendly electronics design tool that moves from breadboard layouts to PCB fabrication."
        }
      },
      {
        "id": "qelectrotech",
        "role": {
          "tr": "Elektrik tesisatı ve devre şemaları çizmek için sembol kütüphaneleriyle gelen CAD uygulaması.",
          "en": "A CAD application with symbol libraries for drawing electrical installations and circuit diagrams."
        }
      },
      {
        "id": "librepcb",
        "role": {
          "tr": "Baskı devre kartları ve elektronik şemalar tasarlamak için açık kaynak EDA uygulaması.",
          "en": "An open-source EDA application for designing printed circuit boards and electronic schematics."
        }
      },
      {
        "id": "ngspice",
        "role": {
          "tr": "Analog ve karma sinyal elektronik devrelerini simüle etmek için açık kaynak SPICE motoru.",
          "en": "An open-source SPICE engine for simulating analog and mixed-signal electronic circuits."
        }
      },
      {
        "id": "openfoam",
        "role": {
          "tr": "Akışkanlar mekaniği ve ısı transferi benzetimleri için açık kaynak hesaplamalı akışkanlar dinamiği araç seti.",
          "en": "An open-source computational fluid dynamics toolkit for fluid flow and heat transfer simulations."
        }
      },
      {
        "id": "cura",
        "role": {
          "tr": "Yeni başlayanlardan profesyonellere hitap eden popüler açık kaynak 3B baskı dilimleyicisi.",
          "en": "A popular open-source 3D printing slicer for beginners and professionals alike."
        }
      },
      {
        "id": "orcaslicer",
        "role": {
          "tr": "Bambu Lab ve birçok yazıcı için gelişmiş kalibrasyon ve dilimleme sunan açık kaynak dilimleyici.",
          "en": "An open-source slicer with advanced calibration and slicing for Bambu Lab and many printers."
        }
      }
    ],
    "extras": [
      {
        "id": "prusa-slicer",
        "role": {
          "tr": "3B baskı dilimleme ve destek yapısı oluşturma için."
        }
      },
      {
        "id": "gerbv",
        "role": {
          "tr": "Üretim öncesi Gerber dosyalarını görüntülemek için."
        }
      },
      {
        "id": "cloudcompare",
        "role": {
          "tr": "3B nokta bulutlarını ve üçgen ağları görüntüleyip karşılaştırmak için güçlü araç.",
          "en": "A powerful tool for viewing, editing, and comparing 3D point clouds and triangular meshes."
        }
      },
      {
        "id": "meshlab",
        "role": {
          "tr": "3B tarama ve ağ modellerini temizleyip düzenlemek için açık kaynak işleme stüdyosu.",
          "en": "An open-source processing studio for cleaning and editing 3D scans and meshes."
        }
      },
      {
        "id": "open3d",
        "role": {
          "tr": "3B nokta bulutlarını ve mesh verilerini işlemek, görselleştirmek ve dönüştürmek için Python kütüphanesi.",
          "en": "A Python library for processing, visualising, and converting 3D point clouds and mesh data."
        }
      },
      {
        "id": "veusz",
        "role": {
          "tr": "Yayına hazır bilimsel grafikler oluşturmak için Python tabanlı çizim uygulaması.",
          "en": "A scientific plotting application for producing publication-quality graphs with a Python backend."
        }
      }
    ],
    "steps": [
      {
        "title": {
          "tr": "Donanım ve sürücü gereksinimlerini netleştirin",
          "en": "Clarify hardware and driver requirements"
        },
        "text": {
          "tr": "Kullandığınız CAD/CAE yazılımlarının GPU, RAM ve CPU gereksinimlerini listeleyin; NVIDIA kartlarda sürücü sürümünü ve CUDA ihtiyacını önceden kontrol edin.",
          "en": "List the GPU, RAM, and CPU requirements of your CAD/CAE tools; check the driver version and CUDA needs on NVIDIA cards in advance."
        }
      },
      {
        "title": {
          "tr": "Canlı ortamda GPU testi yapın",
          "en": "Test the GPU in a live environment"
        },
        "text": {
          "tr": "Kurulumdan önce canlı USB'de ekran kartının doğru çözünürlükte ve donanım hızlandırmayla çalıştığını, harici monitörlerin tanındığını doğrulayın.",
          "en": "Before installing, verify on a live USB that the GPU runs at the right resolution with hardware acceleration and that external monitors are detected."
        }
      },
      {
        "title": {
          "tr": "Dosya biçimi ve değişim testleri",
          "en": "File format and exchange tests"
        },
        "text": {
          "tr": "Müşteriden gelen STEP, IGES, DWG, Gerber ve 3B dosyalarını açıp geri dışa aktarın; katman, ölçü ve malzeme kaybını kontrol edin.",
          "en": "Open and re-export client STEP, IGES, DWG, Gerber, and 3D files; check for lost layers, dimensions, and materials."
        }
      },
      {
        "title": {
          "tr": "Tasarım sürümleme ve yedek",
          "en": "Design versioning and backup"
        },
        "text": {
          "tr": "Tasarım dosyalarını git LFS veya tarihli klasör düzeniyle saklayın; büyük dosyalar için 3-2-1 yedek ve farklı disk planı uygulayın.",
          "en": "Store design files with git LFS or dated folders; apply 3-2-1 backup and separate-disk plans for large files."
        }
      },
      {
        "title": {
          "tr": "Hesaplama işlerini izleyin",
          "en": "Monitor compute jobs"
        },
        "text": {
          "tr": "Render ve simülasyon sırasında sıcaklık, bellek ve GPU kullanımını izleyin; uzun işleri gece çalıştıracak şekilde planlayın ve sonuçları sürümleyin.",
          "en": "Monitor temperature, memory, and GPU use during renders and simulations; schedule long jobs overnight and version results."
        }
      },
      {
        "title": {
          "tr": "Teslim ve arşiv standardı",
          "en": "Delivery and archive standard"
        },
        "text": {
          "tr": "Müşteriye teslim edilecek PDF, STEP ve üretim dosyalarını tek standart altında toplayın; arşivi en az iki ortamda saklayın.",
          "en": "Collect client PDF, STEP, and manufacturing deliverables under one standard; keep the archive on at least two media."
        }
      },
      {
        "title": {
          "tr": "Uzun süreli termal ve güç kararlılık testi yapın",
          "en": "Run a long thermal and power stability test"
        },
        "text": {
          "tr": "Bir render veya analiz işini en az bir saat çalıştırıp GPU/CPU sıcaklıklarını, saat hızlarını ve güç tüketimini izleyin; termal kısılma varsa soğutma veya güç limitlerini düzeltin.",
          "en": "Run a render or analysis job for at least an hour while monitoring GPU/CPU temperatures, clock speeds, and power draw; if thermal throttling appears, fix cooling or power limits."
        }
      },
      {
        "title": {
          "tr": "Proje arşivini sürümleyip şifreli yedekleyin",
          "en": "Version and encrypt-backup the project archive"
        },
        "text": {
          "tr": "Her proje için ham veri, ara çıktı ve teslim klasörlerini ayırın; büyük dosyaları sürüm etiketleriyle saklayın ve iki kopya+farklı konum yedeği alın.",
          "en": "Separate raw data, intermediate outputs, and delivery folders per project; keep large files with version tags and maintain two copies plus an off-site backup."
        }
      },
      {
        "title": {
          "tr": "CAD/PCB için PDM benzeri sürüm disiplini kurun",
          "en": "Set a PDM-like versioning discipline for CAD/PCB"
        },
        "text": {
          "tr": "Dosya adlandırmada proje-kod-revizyon-tarih şeması kullanın; onaylı revizyonu salt okunur yapın ve değişiklik gerekçesini kısa bir değişiklik günlüğüne yazın.",
          "en": "Use a project-code-revision-date naming scheme; make approved revisions read-only and record the reason for change in a short change log."
        }
      },
      {
        "title": {
          "tr": "Toplu iş ve render kuyruğunu yönetin",
          "en": "Manage batch jobs and the render queue"
        },
        "text": {
          "tr": "Uzun işleri gece saatlerine planlayın, çıktı klasörlerini otomatik adlandırın ve iş bitiminde bildirim alın; güç kesintisine karşı kesintisiz güç kaynağı kullanın.",
          "en": "Schedule long jobs for overnight hours, name output folders automatically, and get notified when a job finishes; use a UPS against power cuts."
        }
      },
      {
        "title": {
          "tr": "Renk kalibrasyonu ve baskı çıktısını doğrulayın",
          "en": "Verify colour calibration and print output"
        },
        "text": {
          "tr": "Monitör renk profilini ayarlayın, tasarımı CMYK/PDF olarak dışa aktarın ve yazıcı/Matbaa provasında renk kaymasını kontrol edin; gerekli profilleri arşivde saklayın.",
          "en": "Set the monitor colour profile, export the design as CMYK/PDF, and check colour shift on a printer/print-shop proof; keep the required profiles in the archive."
        }
      },
      {
        "title": {
          "tr": "Teslim ve lisans/ihracat uyumluluğunu kontrol edin",
          "en": "Check delivery, licence, and export compliance"
        },
        "text": {
          "tr": "Müşteriye giden STEP/IGES/gerber dosyalarını başka bir araçta geri açıp ölçüleri karşılaştırın; kullanılan yazılımların lisans ve ihracat kısıtlarını belgeleyin.",
          "en": "Reopen STEP/IGES/Gerber files sent to the client in another tool and compare dimensions; document licence and export restrictions of the software used."
        }
      }
    ],
    "commands": [
      {
        "label": {
          "tr": "Ubuntu LTS",
          "en": "Ubuntu LTS"
        },
        "cmd": "sudo apt install freecad kicad openscad blender",
        "note": {
          "tr": "Temel CAD ve 3B araçlarını kurar.",
          "en": "Installs core CAD and 3D tools."
        }
      },
      {
        "label": {
          "tr": "GPU sürücüsü",
          "en": "GPU driver"
        },
        "cmd": "ubuntu-drivers devices && sudo ubuntu-drivers autoinstall",
        "note": {
          "tr": "Uygun NVIDIA sürücüsünü önerir ve kurar; yeniden başlatma gerekir.",
          "en": "Recommends and installs the matching NVIDIA driver; reboot required."
        }
      },
      {
        "label": {
          "tr": "Grafik bilgisi",
          "en": "Graphics info"
        },
        "cmd": "glxinfo -B && vulkaninfo --summary",
        "note": {
          "tr": "OpenGL ve Vulkan desteğini doğrular.",
          "en": "Verifies OpenGL and Vulkan support."
        }
      },
      {
        "label": {
          "tr": "SolveSpace — APT (Debian/Ubuntu)",
          "en": "SolveSpace — APT (Debian/Ubuntu)"
        },
        "cmd": "sudo apt install solvespace",
        "note": {
          "tr": "SolveSpace için doğrulanmış kurulum komutu.",
          "en": "Verified install command for SolveSpace."
        }
      },
      {
        "label": {
          "tr": "Fritzing — APT (Debian/Ubuntu)",
          "en": "Fritzing — APT (Debian/Ubuntu)"
        },
        "cmd": "sudo apt install fritzing",
        "note": {
          "tr": "Fritzing için doğrulanmış kurulum komutu.",
          "en": "Verified install command for Fritzing."
        }
      },
      {
        "label": {
          "tr": "QElectroTech — APT (Debian/Ubuntu)",
          "en": "QElectroTech — APT (Debian/Ubuntu)"
        },
        "cmd": "sudo apt install qelectrotech",
        "note": {
          "tr": "QElectroTech için doğrulanmış kurulum komutu.",
          "en": "Verified install command for QElectroTech."
        }
      }
    ],
    "checklist": {
      "tr": [
        "GPU sürücüsü ve donanım hızlandırma doğrulandı",
        "Harici monitör ve renk profili ayarlandı",
        "Müşteri dosyaları açılıp dışa aktarıldı",
        "Tasarım yedekleme ve sürümleme kuruldu",
        "Uzun simülasyonlar için sıcaklık izlendi",
        "Bir saatlik termal/güç testi kararlı tamamlandı",
        "Proje arşivi sürümlendi ve şifreli yedeklendi",
        "CAD/PCB revizyon adlandırma ve değişiklik günlüğü uygulanıyor",
        "Teslim dosyaları başka araçta geri açılıp ölçüler doğrulandı",
        "Lisans ve ihracat kısıtları belgelendi"
      ],
      "en": [
        "GPU driver and hardware acceleration verified",
        "External monitor and colour profile configured",
        "Client files opened and re-exported",
        "Design backup and versioning set up",
        "Temperature monitored for long simulations",
        "One-hour thermal/power test completed stably",
        "Project archive versioned and backed up encrypted",
        "CAD/PCB revision naming and change log in use",
        "Delivery files reopened in another tool and dimensions verified",
        "Licence and export restrictions documented"
      ]
    },
    "pitfalls": {
      "tr": [
        "Kapalı kaynak sürücüyü güncellemeden çalışmak render ve CAD çökmelerine yol açar.",
        "Büyük tasarım dosyalarını tek diskte tutmak disk arızasında projeyi bitirir.",
        "Değişim formatı testi yapmadan müşteriye dosya göndermek ölçü hatalarına neden olur.",
        "Sertifikalı bir CAD aracını desteklenmeyen çekirdek veya sürücüyle çalıştırmak dosya bozulmasına yol açabilir.",
        "Büyük montaj dosyalarının tek kopyasını tutmak disk arızasında projeyi tamamen bitirir.",
        "GPU render sırasında güç kaynağı yetersizse sistem kapanır ve kaydedilmemiş iş kaybolur."
      ],
      "en": [
        "Working without updating proprietary drivers causes render and CAD crashes.",
        "Keeping large designs on a single disk ends the project on drive failure.",
        "Sending files to a client without exchange-format tests causes dimension errors.",
        "Running a certified CAD tool on an unsupported kernel or driver can corrupt files.",
        "Keeping a single copy of large assembly files ends the project on disk failure.",
        "If the power supply is insufficient during a GPU render, the system shuts down and unsaved work is lost."
      ]
    },
    "articles": [
      "linux-hardware-drivers-troubleshooting",
      "linux-storage-filesystems-disk-management",
      "wayland-vs-x11-guide",
      "virtual-machines-kvm-qemu-gpu-passthrough",
      "linux-backup-and-data-recovery",
      "linux-terminal-guide",
      "linux-automation-bash-systemd-ansible",
      "desktop-customization-personalization-guide",
      "software-supply-chain-security-provenance-guide",
      "linux-init-systems-systemd-advanced-guide"
    ],
    "categories": [
      "graphics3d",
      "development",
      "system",
      "networking",
      "desktop",
      "terminal"
    ],
    "related": [
      "science",
      "designer",
      "data",
      "developers",
      "photographer",
      "security"
    ]
  },
  {
    "id": "server",
    "icon": "server",
    "tone": "teal",
    "group": "tech",
    "readMinutes": 118,
    "title": {
      "tr": "Sunucular ve Kendi Kendine Barındırma",
      "en": "Servers & Self-Hosting"
    },
    "subtitle": {
      "tr": "Web servisleri, dosya, e-posta, konteyner ve yedekli altyapı",
      "en": "Web services, files, email, containers, and backed-up infrastructure"
    },
    "summary": {
      "tr": "Kendi sunucunuzda web, bulut, medya ve servisleri güvenli biçimde barındırmak için kurulum, güvenlik, izleme ve yedek paketi.",
      "en": "An install, security, monitoring, and backup pack for safely self-hosting web, cloud, media, and services on your own server."
    },
    "overview": {
      "tr": [
        "Kendi sunucunu barındırmak veri üzerinde kontrol kazandırır, ancak güvenlik ve bakım sorumluluğunu da beraberinde getirir. Açık portlar, güncellenmeyen servisler, zayıf SSH ayarları ve yedeksiz diskler en sık görülen sorunlardır. Sağlam bir kurulum; en az yetki, otomatik güncelleme, güvenlik duvarı, yedek ve izleme ile başlar.",
        "Bu paket; Debian tabanlı bir sunucu kurulumunu, SSH sertleştirmeyi, Caddy veya Nginx ile HTTPS yayınını, Docker ile servisleri ayırmayı, Nextcloud/Jellyfin gibi uygulamaları konteynerle çalıştırmayı ve düzenli yedekleri test etmeyi kapsar. Ev sunucusu veya küçük ölçekli bir VPS için uygundur; üretim ortamında değişiklik öncesi anlık görüntü alın.",
        "Sunucu işletmek yalnızca servis kurmak değil, onu yıllarca güvenli ve kurtarılabilir tutmaktır. Disk sağlığı, kapasite eğilimleri, sıcaklık, sertifika yenileme, gizli anahtar yönetimi ve acil durum erişimi düzenli olarak izlenmeli; her yeni servis ayrı bir güvenlik sınırı olarak değerlendirilmelidir.",
        "İkinci katmanda saldırı yüzeyini daraltma ve otomasyon öne çıkar. Yönetim panellerini VPN veya yalnızca yerel ağa kapatmak, konteyner imajlarını özet (digest) ile sabitlemek, hız sınırlama ve güvenlik duvarı kurallarını merkezi tutmak ve elektrik kesintisinde güvenli kapanma sağlamak; kesintisiz hizmetin temelidir."
      ],
      "en": [
        "Self-hosting gives control over your data but brings security and maintenance responsibility. Open ports, unpatched services, weak SSH settings, and unbacked disks are the most common problems. A solid setup starts with least privilege, automatic updates, a firewall, backups, and monitoring.",
        "This pack covers a Debian-based server install, SSH hardening, publishing HTTPS with Caddy or Nginx, isolating services with Docker, running apps like Nextcloud/Jellyfin in containers, and testing regular backups. It suits a home server or small VPS; take a snapshot before changes in production.",
        "Running a server is not just deploying services but keeping them secure and recoverable for years. Disk health, capacity trends, temperature, certificate renewal, secret-key management, and emergency access should be monitored regularly, and every new service treated as its own security boundary.",
        "At the second layer, shrinking the attack surface and automation come forward. Closing admin panels behind a VPN or local network, pinning container images by digest, keeping rate limits and firewall rules centralised, and enabling safe shutdown on power loss are the foundation of uninterrupted service."
      ]
    },
    "outcomes": {
      "tr": [
        "Güvenli ve güncel bir Linux sunucu işletmek",
        "Servisleri konteynerle izole edip HTTPS ile yayınlamak",
        "Yedeklerin geri yüklenebilirliğini düzenli doğrulamak",
        "Yönetim panellerini ve SSH erişimini en az yetkiyle sınırlandırmak",
        "Sertifika, imaj ve güvenlik güncellemelerini otomatik ve izlenebilir yapmak",
        "Çevrimdışı yedekten tam geri yüklemeyi düzenli kanıtlamak"
      ],
      "en": [
        "Operate a secure, up-to-date Linux server",
        "Isolate services in containers and publish them over HTTPS",
        "Regularly verify that backups restore",
        "Restrict admin panels and SSH access on a least-privilege basis",
        "Make certificate, image, and security updates automatic and traceable",
        "Regularly prove a full restore from off-site backup"
      ]
    },
    "distros": [
      {
        "id": "debian",
        "reason": {
          "tr": "Kararlı, sade ve uzun destekli yapısıyla sunucu kurulumunda en yaygın güvenilir taban.",
          "en": "The most widely trusted base for server installs with a stable, lean, long-supported design."
        }
      },
      {
        "id": "rocky",
        "reason": {
          "tr": "Kurumsal uyumluluk ve uzun yaşam döngüsü gerektiren üretim sunucuları için.",
          "en": "For production servers requiring enterprise compatibility and a long lifecycle."
        }
      },
      {
        "id": "ubuntu",
        "reason": {
          "tr": "LTS sürümleri ve geniş bulut/IoT ekosistemiyle küçük sunucu ve VPS'lerde kolay destek.",
          "en": "Easy support on small servers and VPS instances with LTS releases and a broad cloud/IoT ecosystem."
        }
      },
      {
        "id": "almalinux",
        "reason": {
          "tr": "RHEL uyumlu uzun destekli güvenlik güncellemeleriyle üretim sunucularında öngörülebilir bir yaşam döngüsü sunar.",
          "en": "Offers a predictable lifecycle on production servers with RHEL-compatible long-term security updates."
        }
      },
      {
        "id": "fedora",
        "reason": {
          "tr": "Güncel konteyner araçları, SELinux ve yeni çekirdek özellikleriyle geliştirme ve test sunucularına uygundur.",
          "en": "Suited to development and staging servers with current container tools, SELinux, and new kernel features."
        }
      },
      {
        "id": "opensuse-leap",
        "reason": {
          "tr": "YaST, SUSE uyumlu yönetim ve uzun destek döngüsüyle karma altyapılarda merkezi yönetimi kolaylaştırır.",
          "en": "Eases central management in mixed infrastructure with YaST, SUSE-compatible management, and a long support cycle."
        }
      }
    ],
    "apps": [
      {
        "id": "caddy",
        "role": {
          "tr": "Otomatik Let's Encrypt HTTPS ve kolay ters vekil yapılandırması için.",
          "en": "Automatic Let's Encrypt HTTPS and simple reverse-proxy configuration."
        }
      },
      {
        "id": "nginx",
        "role": {
          "tr": "Web servisleri, statik içerik ve ters vekil için olgun sunucu.",
          "en": "Mature server for web services, static content, and reverse proxying."
        }
      },
      {
        "id": "docker",
        "role": {
          "tr": "Servisleri bağımlılıklarıyla konteyner içinde izole çalıştırmak için.",
          "en": "Run services isolated in containers with their dependencies."
        }
      },
      {
        "id": "nextcloud",
        "role": {
          "tr": "Dosya, takvim, kişi ve fotoğraf paylaşımını kendi alan adınızda barındırmak için.",
          "en": "Host file, calendar, contact, and photo sharing on your own domain."
        }
      },
      {
        "id": "jellyfin",
        "role": {
          "tr": "Kişisel film ve müzik arşivini tarayıcı ve TV uygulamalarından izlemek için.",
          "en": "Stream a personal movie and music archive to browsers and TV apps."
        }
      },
      {
        "id": "vaultwarden",
        "role": {
          "tr": "Kendi parola yöneticisi sunucunuzu hafif bir Rust uygulamasıyla çalıştırmak için.",
          "en": "Run your own password-manager server with a lightweight Rust app."
        }
      },
      {
        "id": "uptime-kuma",
        "role": {
          "tr": "Servislerin erişilebilirliğini izlemek ve kesintide uyarı almak için.",
          "en": "Monitor service availability and alert on outages."
        }
      },
      {
        "id": "borgbackup",
        "role": {
          "tr": "Şifreli, sürümlü ve artımlı yedeklerle veri kaybına karşı korunmak için.",
          "en": "Protect against data loss with encrypted, versioned, incremental backups."
        }
      },
      {
        "id": "immich",
        "role": {
          "tr": "Telefon ve bilgisayar fotoğraflarını otomatik yedekleyen, yüz tanıma destekli kendi bulut fotoğraf galeriniz.",
          "en": "A self-hosted photo and video backup solution with mobile auto-upload and face recognition."
        }
      },
      {
        "id": "photoprism",
        "role": {
          "tr": "Fotoğraf arşivlerini etiketleyip arayan, kendi sunucunuzda çalışan yapay zekâ destekli galeri.",
          "en": "An AI-powered photo gallery for organising and searching photo archives on your own server."
        }
      },
      {
        "id": "navidrome",
        "role": {
          "tr": "Kendi müzik arşivinizi tarayıp web ve mobil istemcilere yayınlayan açık kaynak sunucu.",
          "en": "An open-source music server that indexes your library and streams it to web and mobile clients."
        }
      },
      {
        "id": "calibre-web",
        "role": {
          "tr": "Calibre kütüphanenizi web üzerinden taramaya ve okumaya açan açık kaynak sunucu.",
          "en": "An open-source server that exposes your Calibre library for browsing and reading on the web."
        }
      },
      {
        "id": "minio",
        "role": {
          "tr": "S3 uyumlu API sunan, kendi sunucunuzda çalıştırabileceğiniz yüksek performanslı nesne depolama sunucusu.",
          "en": "A high-performance S3-compatible object storage server you can self-host."
        }
      },
      {
        "id": "traefik",
        "role": {
          "tr": "Konteyner ortamlarında dinamik yapılandırma ve otomatik TLS ile çalışan modern ters vekil.",
          "en": "A modern reverse proxy that discovers services dynamically and automates TLS in container environments."
        }
      },
      {
        "id": "authelia",
        "role": {
          "tr": "Kendi barındırdığınız uygulamaların önüne tek oturum açma ve iki adımlı doğrulama koyan sunucu.",
          "en": "A server that adds single sign-on and two-factor authentication in front of your self-hosted applications."
        }
      },
      {
        "id": "portainer",
        "role": {
          "tr": "Docker ve Kubernetes ortamlarını web arayüzünden yönetmeyi sağlayan hafif konteyner yönetim aracı.",
          "en": "A lightweight management UI for Docker and Kubernetes environments."
        }
      }
    ],
    "extras": [
      {
        "id": "tailscale",
        "role": {
          "tr": "Sunucu yönetimini internete açmadan özel ağdan erişim."
        }
      },
      {
        "id": "fail2ban",
        "role": {
          "tr": "Başarısız oturum denemelerini engelleyerek SSH ve servisleri korumak için."
        }
      },
      {
        "id": "kopia",
        "role": {
          "tr": "Şifreli yedekleri farklı hedeflere kopyalamak için."
        }
      },
      {
        "id": "restic",
        "role": {
          "tr": "Şifreli, tekilleştirmeli ve artımlı yedekler oluşturan hızlı yedekleme aracı.",
          "en": "A fast, secure backup program with encryption, deduplication, and incremental snapshots."
        }
      },
      {
        "id": "crowdsec",
        "role": {
          "tr": "Davranış tabanlı saldırı tespiti ve topluluk imzalarıyla sunucuları koruyan açık kaynak güvenlik motoru.",
          "en": "Open-source security engine that protects servers with behaviour-based attack detection and community signatures."
        }
      },
      {
        "id": "adguard-home",
        "role": {
          "tr": "Ağ genelinde DNS reklam ve izleyici engelleme sunan açık kaynak, kendi kendine barındırılan DNS sunucusu.",
          "en": "Self-hosted open-source DNS server that provides network-wide ad and tracker blocking."
        }
      }
    ],
    "steps": [
      {
        "title": {
          "tr": "Sunucu kurulumu ve ilk sıkılaştırma",
          "en": "Server install and initial hardening"
        },
        "text": {
          "tr": "Minimal kurulum yapın, root girişini kilitleyin, SSH anahtar tabanlı girişe geçin, güvenlik duvarında yalnızca gerekli portları açın.",
          "en": "Install minimally, disable root login, switch SSH to key-based login, and open only required ports on the firewall."
        }
      },
      {
        "title": {
          "tr": "Alan adı, TLS ve yedekleme temeli",
          "en": "Domain, TLS, and backup foundation"
        },
        "text": {
          "tr": "Alan adının A/AAAA kayıtlarını sunucuya yönlendirin, Caddy ile otomatik HTTPS alın; yedek diski veya uzak depolamayı ilk günden yapılandırın.",
          "en": "Point the domain's A/AAAA records to the server, get automatic HTTPS with Caddy, and configure the backup disk or remote storage from day one."
        }
      },
      {
        "title": {
          "tr": "Servisleri konteynerle ayırın",
          "en": "Isolate services with containers"
        },
        "text": {
          "tr": "Her servisi ayrı Docker Compose projesi ve ayrı kullanıcı/hacimle çalıştırın; veri hacimlerini düzenli yedekleyin ve imajları sürüm etiketiyle sabitleyin.",
          "en": "Run each service as a separate Docker Compose project with its own user/volume; back up data volumes regularly and pin images by version tag."
        }
      },
      {
        "title": {
          "tr": "Erişim ve gizlilik ayarları",
          "en": "Access and privacy settings"
        },
        "text": {
          "tr": "Yönetim panellerini VPN veya özel ağ arkasına alın, gerekirse çok faktörlü doğrulama kullanın; günlüklerde kişisel veri tutmamaya dikkat edin.",
          "en": "Put admin panels behind a VPN or private network, use multi-factor authentication where possible, and avoid storing personal data in logs."
        }
      },
      {
        "title": {
          "tr": "İzleme, güncelleme ve uyarılar",
          "en": "Monitoring, updates, and alerts"
        },
        "text": {
          "tr": "Uptime Kuma ile servis erişimini, disk kullanımını ve sertifika sürelerini izleyin; güvenlik güncellemelerini düzenli uygulayın, haberleşme kanalını test edin.",
          "en": "Monitor service uptime, disk usage, and certificate expiry with Uptime Kuma; apply security updates regularly and test the alert channel."
        }
      },
      {
        "title": {
          "tr": "Yedekten geri yükleme provası",
          "en": "Restore rehearsal from backup"
        },
        "text": {
          "tr": "Borg yedeğinden farklı bir dizine veya makineye geri yükleme yapın; geri dönüş süresini ölçün ve prosedürü belgeleyin.",
          "en": "Restore from the Borg backup to another directory or machine; measure recovery time and document the procedure."
        }
      },
      {
        "title": {
          "tr": "Ters vekil ve otomatik TLS zincirini kurun",
          "en": "Set up the reverse proxy and automatic TLS chain"
        },
        "text": {
          "tr": "Traefik veya Caddy arkasında servisleri yayınlayın, ACME ile sertifika yenilemeyi test edin ve yalnızca gerekli portları dışa açın; yönetim panellerini VPN arkasına alın.",
          "en": "Publish services behind Traefik or Caddy, test ACME certificate renewal, expose only required ports, and place admin panels behind a VPN."
        }
      },
      {
        "title": {
          "tr": "Gizli anahtarları ve ortam dosyalarını kilitleyin",
          "en": "Lock down secrets and environment files"
        },
        "text": {
          "tr": "Servis parolalarını rastgele üretip şifreli kasada saklayın, .env dosyalarının iznini 600 yapın ve depoya commit edilmediğini doğrulayın; sızıntı halinde döndürme adımlarını yazın.",
          "en": "Generate service passwords randomly and keep them in an encrypted vault, set .env file permissions to 600, verify they are not committed, and document rotation steps after a leak."
        }
      },
      {
        "title": {
          "tr": "Depolama sağlığı ve kapasite eğilimini izleyin",
          "en": "Monitor storage health and capacity trends"
        },
        "text": {
          "tr": "SMART değerlerini, RAID/ZFS durumunu ve disk doluluk oranını izleyin; %80 doluluk uyarısı ve ZFS scrub/RAID check takvimi tanımlayın.",
          "en": "Monitor SMART values, RAID/ZFS status, and disk usage; define an 80% capacity alert and a schedule for ZFS scrubs or RAID checks."
        }
      },
      {
        "title": {
          "tr": "Konteyner imajlarını sabitleyin ve güncelleme politikası koyun",
          "en": "Pin container images and set an update policy"
        },
        "text": {
          "tr": "İmajları latest yerine sürüm veya digest ile sabitleyin, haftalık güncelleme kontrolü yapın ve güncelleme öncesi veri hacmi yedeği aldığınızdan emin olun.",
          "en": "Pin images by tag or digest rather than latest, check updates weekly, and make sure data volumes are backed up before updating."
        }
      },
      {
        "title": {
          "tr": "Hız sınırlama ve saldırı tespiti ekleyin",
          "en": "Add rate limiting and intrusion detection"
        },
        "text": {
          "tr": "Ters vekilde hız sınırı uygulayın, fail2ban veya CrowdSec ile tekrarlayan başarısız girişleri engelleyin; güvenlik duvarı günlüklerini merkezi bir yerde tutun.",
          "en": "Apply rate limits at the reverse proxy, block repeated failed logins with fail2ban or CrowdSec, and keep firewall logs in a central place."
        }
      },
      {
        "title": {
          "tr": "Kesintisiz güç ve kurtarma playbook'u hazırlayın",
          "en": "Prepare UPS and a recovery playbook"
        },
        "text": {
          "tr": "Sunucuyu UPS'e bağlayıp düşük pil algılandığında güvenli kapanmayı test edin; elektrik kesintisi sonrası servis açılış sırasını ve yedekten dönüş adımlarını yazın.",
          "en": "Connect the server to a UPS and test safe shutdown on low battery; document service start order and restore steps after a power outage."
        }
      }
    ],
    "commands": [
      {
        "label": {
          "tr": "Debian / Ubuntu",
          "en": "Debian / Ubuntu"
        },
        "cmd": "sudo apt update && sudo apt install caddy nginx docker.io docker-compose borgbackup",
        "note": {
          "tr": "Sunucu servisleri ve yedekleme temeli.",
          "en": "Server services and backup foundation."
        }
      },
      {
        "label": {
          "tr": "SSH sertleştirme",
          "en": "SSH hardening"
        },
        "cmd": "sudo sed -i 's/^#\\?PermitRootLogin.*/PermitRootLogin no/' /etc/ssh/sshd_config && sudo systemctl reload ssh",
        "note": {
          "tr": "Root ile SSH girişini kapatır; önce anahtar girişini test edin.",
          "en": "Disables root SSH login; test key-based login first."
        }
      },
      {
        "label": {
          "tr": "Güvenlik duvarı",
          "en": "Firewall"
        },
        "cmd": "sudo ufw allow OpenSSH && sudo ufw allow 80,443/tcp && sudo ufw enable",
        "note": {
          "tr": "Yalnızca SSH, HTTP ve HTTPS portlarını açar.",
          "en": "Opens only SSH, HTTP, and HTTPS ports."
        }
      },
      {
        "label": {
          "tr": "Immich — Docker",
          "en": "Immich — Docker"
        },
        "cmd": "docker run -d --name immich -p 2283:2283 ghcr.io/immich-app/immich-server:release",
        "note": {
          "tr": "Immich için doğrulanmış kurulum komutu.",
          "en": "Verified install command for Immich."
        }
      },
      {
        "label": {
          "tr": "PhotoPrism — Docker",
          "en": "PhotoPrism — Docker"
        },
        "cmd": "docker run -d --name photoprism -p 2342:2342 -e PHOTOPRISM_ADMIN_PASSWORD=change-me -v ~/Pictures:/photoprism/originals -v photoprism:/photoprism/storage photoprism/photoprism:latest",
        "note": {
          "tr": "PhotoPrism için doğrulanmış kurulum komutu.",
          "en": "Verified install command for PhotoPrism."
        }
      },
      {
        "label": {
          "tr": "Navidrome — Docker",
          "en": "Navidrome — Docker"
        },
        "cmd": "docker run -d --name navidrome -p 4533:4533 -v /path/to/music:/music:ro -v /path/to/data:/data deluan/navidrome:latest",
        "note": {
          "tr": "Navidrome için doğrulanmış kurulum komutu.",
          "en": "Verified install command for Navidrome."
        }
      }
    ],
    "checklist": {
      "tr": [
        "SSH anahtar girişi ve root kilidi açıldı",
        "HTTPS sertifikası otomatik yenileniyor",
        "Veri hacimleri yedekleniyor",
        "İzleme ve uyarılar çalışıyor",
        "Geri yükleme provası yapıldı",
        "Ters vekil, ACME yenileme ve port envanteri doğrulandı",
        "Gizli anahtarlar kasada ve .env izinleri 600",
        "SMART/RAID/ZFS ve kapasite uyarıları etkin",
        "Konteyner imajları sürüm/digest ile sabitlendi",
        "UPS kapanma testi ve kurtarma playbook'u hazır"
      ],
      "en": [
        "SSH key login and root lock enabled",
        "HTTPS certificate renews automatically",
        "Data volumes backed up",
        "Monitoring and alerts working",
        "Restore rehearsal completed",
        "Reverse proxy, ACME renewal, and port inventory verified",
        "Secrets in vault and .env permissions set to 600",
        "SMART/RAID/ZFS and capacity alerts enabled",
        "Container images pinned by version/digest",
        "UPS shutdown test and recovery playbook ready"
      ]
    },
    "pitfalls": {
      "tr": [
        "Yönetim panellerini herkese açık bırakmak otomatik saldırılara davetiye çıkarır.",
        "Yedekleri sunucunun kendi diskinde tutmak disk arızasında işe yaramaz.",
        "İmaj etiketlerini sabitlemeden güncelleme yapmak beklenmedik sürüm kırılmalarına yol açar.",
        "ACME/HTTP-01 sertifika yenilemesini güvenlik duvarı kuralı engellediğinde HTTPS sessizce süresi dolmuş sertifikayla kalır.",
        "Ters vekil arkasındaki gerçek istemci IP'sini iletmemek hız sınırı ve günlükleri işe yaramaz kılar.",
        "Yedekleri yalnızca aynı sunucudaki ikinci diske almak veri merkezi veya elektrik arızasında ikisini birden kaybettirir."
      ],
      "en": [
        "Exposing admin panels to the public invites automated attacks.",
        "Keeping backups on the server's own disk fails when the disk dies.",
        "Updating without pinning image tags causes unexpected version breakage.",
        "When a firewall rule blocks ACME/HTTP-01 renewal, HTTPS silently keeps serving an expired certificate.",
        "Not forwarding the real client IP through the reverse proxy makes rate limits and logs useless.",
        "Keeping backups only on a second disk in the same server loses both in a site or power failure."
      ]
    },
    "articles": [
      "build-your-own-home-server",
      "build-your-own-vpn-server",
      "docker-and-containers-guide",
      "self-hosted-cloud-photos-nextcloud-immich",
      "self-hosted-email-server",
      "linux-backup-and-data-recovery",
      "linux-firewall-and-networking-basics",
      "linux-storage-filesystems-disk-management",
      "linux-hardware-drivers-troubleshooting",
      "linux-terminal-guide",
      "virtual-machines-kvm-qemu-gpu-passthrough",
      "advanced-network-security-lab-guide"
    ],
    "categories": [
      "networking",
      "virtualization",
      "system",
      "privacy",
      "development",
      "terminal"
    ],
    "related": [
      "devops",
      "it",
      "home",
      "security",
      "developers",
      "remote"
    ]
  },
  {
    "id": "devops",
    "icon": "cloud",
    "tone": "amber",
    "group": "tech",
    "readMinutes": 114,
    "title": {
      "tr": "DevOps ve Bulut Mühendisleri",
      "en": "DevOps & Cloud Engineers"
    },
    "subtitle": {
      "tr": "Kubernetes, CI/CD, altyapı kodu ve gözlemlenebilirlik",
      "en": "Kubernetes, CI/CD, infrastructure as code, and observability"
    },
    "summary": {
      "tr": "Konteyner orkestrasyonu, GitOps, altyapı otomasyonu, izleme ve tedarik zinciri güvenliği için ileri düzey DevOps paketi.",
      "en": "An advanced DevOps pack for container orchestration, GitOps, infrastructure automation, monitoring, and supply-chain security."
    },
    "overview": {
      "tr": [
        "DevOps pratiği; tekrarlanabilir altyapı, otomatik test ve dağıtım, gözlemlenebilirlik ve hızlı geri dönüş yeteneğine dayanır. Bulut maliyetleri ve tedarikçi kilitlenmesi arttıkça kurumlar hem bulutta hem kendi veri merkezinde çalışabilen açık standartlara yöneliyor. Kubernetes, konteynerler ve altyapı kodu bu geçişin merkezindedir.",
        "Bu paket; k3s veya Docker ile küçük bir küme kurmayı, manifestoları Git ile yönetmeyi, Helm ve Kustomize ile sürümlemeyi, Prometheus/Grafana ile izlemeyi ve imaj tedarik zincirini imzalamayı kapsar. Üretimde değişiklik yapmadan önce laboratuvarda felaket senaryoları ve geri dönüş testleri yapın.",
        "DevOps'ta hız kadar kontrol de önemlidir. Altyapının tamamı sürüm kontrolünden gelmeli, ortamlar arasındaki farklar açıkça tanımlanmalı ve her dağıtım geri alınabilir olmalıdır. Elle yapılan değişiklikler zamanla sürüklenmeye (drift) ve tekrarlanamayan kesintilere yol açar.",
        "İkinci katmanda tedarik zinciri, maliyet ve olay yönetimi öne çıkar. İmaj imzalama, SBOM ve politika kapıları; maliyet bütçeleri ve günlük saklama süreleri; nöbet (on-call) runbook'ları ve küme yedeği birlikte tasarlanmalıdır. Böylece ekip hem hızlı teslim eder hem de gece yarısı sorununda ne yapacağını bilir."
      ],
      "en": [
        "DevOps relies on reproducible infrastructure, automated testing and delivery, observability, and the ability to roll back quickly. As cloud costs and vendor lock-in grow, organisations are moving to open standards that run both in the cloud and in their own data centres. Kubernetes, containers, and infrastructure as code sit at the centre of this shift.",
        "This pack covers standing up a small cluster with k3s or Docker, managing manifests in Git, versioning with Helm and Kustomize, monitoring with Prometheus/Grafana, and signing the image supply chain. Before changing production, rehearse disaster scenarios and rollback in a lab.",
        "In DevOps, control matters as much as speed. All infrastructure should come from version control, differences between environments should be explicit, and every deployment should be reversible. Manual changes accumulate drift and outages that cannot be reproduced.",
        "At the second layer, supply chain, cost, and incident management come forward. Image signing, SBOM, and policy gates; cost budgets and log-retention periods; on-call runbooks and cluster backups must be designed together. That way the team ships fast and still knows exactly what to do during a midnight incident."
      ]
    },
    "outcomes": {
      "tr": [
        "Git tabanlı tekrarlanabilir dağıtım akışı kurmak",
        "Küme ve servis sağlığını ölçülebilir hale getirmek",
        "Konteyner imajlarını ve tedarik zincirini güvenceye almak",
        "GitOps ile ortam sürüklenmesini algılayıp otomatik düzeltmek",
        "İmzalı imaj, SBOM ve politika kapılarıyla güvenli dağıtım yapmak",
        "Maliyet/uyarı bütçesi ve test edilmiş geri dönüş planına sahip olmak"
      ],
      "en": [
        "Build a Git-based reproducible delivery pipeline",
        "Make cluster and service health measurable",
        "Secure container images and the supply chain",
        "Detect and auto-correct environment drift with GitOps",
        "Deploy safely with signed images, SBOM, and policy gates",
        "Operate with cost/alert budgets and a tested rollback plan"
      ]
    },
    "distros": [
      {
        "id": "ubuntu",
        "reason": {
          "tr": "Bulut imajları, Kubernetes araçları ve CI çalıştırıcılarıyla en geniş uyumluluk.",
          "en": "The broadest compatibility with cloud images, Kubernetes tools, and CI runners."
        }
      },
      {
        "id": "debian",
        "reason": {
          "tr": "Kararlı ve hafif sunucu düğümleri için güvenilir temel.",
          "en": "A reliable base for stable, lean server nodes."
        }
      },
      {
        "id": "fedora",
        "reason": {
          "tr": "Güncel Podman, Buildah ve SELinux araçlarıyla tedarik zinciri ve güvenlik odaklı geliştirme için.",
          "en": "For supply-chain and security-focused development with current Podman, Buildah, and SELinux tools."
        }
      },
      {
        "id": "rocky",
        "reason": {
          "tr": "RHEL uyumlu uzun destekli tabanıyla kurumsal küme düğümleri ve CI runner'larında kararlılık sağlar.",
          "en": "Provides stability on enterprise cluster nodes and CI runners with an RHEL-compatible long-support base."
        }
      },
      {
        "id": "alpine",
        "reason": {
          "tr": "Küçük imajı ve düşük saldırı yüzeyiyle konteyner tabanı ve hafif yardımcı düğümler için uygundur.",
          "en": "Suited to container bases and lightweight helper nodes with its small image and low attack surface."
        }
      },
      {
        "id": "opensuse-tumbleweed",
        "reason": {
          "tr": "Güncel Kubernetes, konteyner ve çekirdek araçlarını test edilmiş yuvarlanan sürümle sunar.",
          "en": "Delivers current Kubernetes, container, and kernel tooling in a tested rolling release."
        }
      }
    ],
    "apps": [
      {
        "id": "k3s",
        "role": {
          "tr": "Düşük kaynaklı Kubernetes kümesini tek komutla kurup yönetmek için.",
          "en": "Install and manage a low-resource Kubernetes cluster with one command."
        }
      },
      {
        "id": "kubectl",
        "role": {
          "tr": "Küme kaynaklarını incelemek, uygulamak ve hata ayıklamak için.",
          "en": "Inspect, apply, and debug cluster resources."
        }
      },
      {
        "id": "helm",
        "role": {
          "tr": "Uygulama manifestolarını paketleyip sürümlemek için.",
          "en": "Package and version application manifests."
        }
      },
      {
        "id": "docker",
        "role": {
          "tr": "Yerel imaj derlemek, çalıştırmak ve kayıt defterine göndermek için.",
          "en": "Build and run local images and push them to a registry."
        }
      },
      {
        "id": "ansible",
        "role": {
          "tr": "Sunucu ve küme düğümlerinin başlangıç yapılandırmasını yönetmek için.",
          "en": "Manage initial configuration of servers and cluster nodes."
        }
      },
      {
        "id": "portainer",
        "role": {
          "tr": "Konteyner ve kümeleri web arayüzünden görselleştirmek için.",
          "en": "Visualise containers and clusters through a web UI."
        }
      },
      {
        "id": "prometheus",
        "role": {
          "tr": "Metrik toplamak, uyarı kuralları tanımlamak için.",
          "en": "Collect metrics and define alert rules."
        }
      },
      {
        "id": "grafana",
        "role": {
          "tr": "Metrik ve günlükleri panolarda birleştirmek için.",
          "en": "Combine metrics and logs on dashboards."
        }
      },
      {
        "id": "podman",
        "role": {
          "tr": "Arka plan servisi gerektirmeyen, root yetkisiz (rootless) ve Docker uyumlu konteyner motoru.",
          "en": "Daemonless, rootless OCI container engine compatible with standard Docker workflows."
        }
      },
      {
        "id": "buildah",
        "role": {
          "tr": "Daemon gerektirmeden OCI ve Docker uyumlu konteyner imajları oluşturmak için komut satırı aracı.",
          "en": "A command-line tool for building OCI and Docker-compatible container images without a daemon."
        }
      },
      {
        "id": "incus",
        "role": {
          "tr": "Sistem konteynerleri ve sanal makineleri tek API ile yönetmeyi sağlayan LXD çatalı.",
          "en": "A manager for system containers and virtual machines with a unified API and CLI."
        }
      },
      {
        "id": "minikube",
        "role": {
          "tr": "Tek düğümlü Kubernetes kümelerini yerelde çalıştırarak öğrenmeyi ve testi kolaylaştıran araç.",
          "en": "A tool that runs single-node Kubernetes clusters locally for learning and testing."
        }
      },
      {
        "id": "kind",
        "role": {
          "tr": "Kubernetes test kümelerini Docker konteynerlerinde çalıştırarak CI ortamlarında kullanmayı sağlayan araç.",
          "en": "A tool for running Kubernetes test clusters in Docker containers, designed for CI environments."
        }
      },
      {
        "id": "k3d",
        "role": {
          "tr": "k3s Kubernetes kümelerini Docker konteynerlerinde hızlıca oluşturup yönetmek için araç.",
          "en": "A tool for quickly creating and managing k3s Kubernetes clusters inside Docker containers."
        }
      },
      {
        "id": "traefik",
        "role": {
          "tr": "Konteyner ortamlarında dinamik yapılandırma ve otomatik TLS ile çalışan modern ters vekil.",
          "en": "A modern reverse proxy that discovers services dynamically and automates TLS in container environments."
        }
      },
      {
        "id": "k9s",
        "role": {
          "tr": "Kubernetes kümelerini uçbirimden gerçek zamanlı izleyip yönetmek için TUI aracı.",
          "en": "A terminal UI to interact with and observe Kubernetes clusters in real time."
        }
      }
    ],
    "extras": [
      {
        "id": "gitea",
        "role": {
          "tr": "Kendi CI/CD depolarınızı barındırmak için."
        }
      },
      {
        "id": "lazydocker",
        "role": {
          "tr": "Terminalden konteyner yönetimi ve günlük takibi."
        }
      },
      {
        "id": "skopeo",
        "role": {
          "tr": "İmaj kopyalama, inceleme ve arşivleme için."
        }
      },
      {
        "id": "tailscale",
        "role": {
          "tr": "WireGuard tabanlı özel ağ kurmayı kolaylaştıran istemci; cihazlarınıza nereden olursa olsun erişin.",
          "en": "A WireGuard-based mesh VPN client that makes reaching your devices simple from anywhere."
        }
      },
      {
        "id": "restic",
        "role": {
          "tr": "Şifreli, tekilleştirmeli ve artımlı yedekler oluşturan hızlı yedekleme aracı.",
          "en": "A fast, secure backup program with encryption, deduplication, and incremental snapshots."
        }
      },
      {
        "id": "direnv",
        "role": {
          "tr": "Dizine girip çıktığınızda ortam değişkenlerini otomatik yükleyip kaldıran kabuk aracı.",
          "en": "A shell tool that automatically loads and unloads environment variables when entering or leaving a directory."
        }
      }
    ],
    "steps": [
      {
        "title": {
          "tr": "Ortam ve maliyet sınırlarını belirleyin",
          "en": "Define environment and cost limits"
        },
        "text": {
          "tr": "Geliştirme, test ve üretim ortamlarını ayırın; bulut harcama limitlerini ve veri ikametgâhı gereksinimlerini yazılı hale getirin.",
          "en": "Separate development, staging, and production; document cloud spending limits and data-residency requirements."
        }
      },
      {
        "title": {
          "tr": "Altyapıyı kodla ve sürümle",
          "en": "Codify and version infrastructure"
        },
        "text": {
          "tr": "Düğüm ve küme kurulumunu Ansible veya benzeri araçlarla kodlayın; tüm manifestoları Git deposunda inceleyin ve değişiklikleri dal üzerinden yapın.",
          "en": "Codify node and cluster setup with Ansible or similar tools; review all manifests in a Git repository and make changes through branches."
        }
      },
      {
        "title": {
          "tr": "Küçük bir k3s kümesi kurun",
          "en": "Stand up a small k3s cluster"
        },
        "text": {
          "tr": "Tek düğümlü test kümesiyle başlayın, kalıcı hacimleri ve giriş denetleyicisini yapılandırın; uygulamayı iki ortamda ayrı namespace'lere dağıtın.",
          "en": "Start with a single-node test cluster, configure persistent volumes and an ingress controller, and deploy the app into separate namespaces in two environments."
        }
      },
      {
        "title": {
          "tr": "Gözlemlenebilirlik ve uyarılar",
          "en": "Observability and alerts"
        },
        "text": {
          "tr": "Prometheus ve Grafana ile düğüm, pod ve uygulama metriklerini toplayın; bellek baskısı, yeniden başlatma döngüsü ve sertifika süresi için uyarı kurun.",
          "en": "Collect node, pod, and application metrics with Prometheus and Grafana; alert on memory pressure, restart loops, and certificate expiry."
        }
      },
      {
        "title": {
          "tr": "Tedarik zinciri güvenliği",
          "en": "Supply-chain security"
        },
        "text": {
          "tr": "İmajları sürüm etiketiyle sabitleyin, SBOM üretin, imzalama ve imza doğrulamasını CI'a ekleyin; gizli anahtarları depodan ve imajdan uzak tutun.",
          "en": "Pin images by version tag, generate SBOMs, and add signing and verification to CI; keep secrets out of repositories and images."
        }
      },
      {
        "title": {
          "tr": "Felaket ve geri dönüş tatbikatı",
          "en": "Disaster and rollback drill"
        },
        "text": {
          "tr": "Bir düğümü kapatıp kümenin toparlanmasını izleyin, yedekten geri yükleyin ve önceki sürüme geri dönüşü test edin; süreyi belgeleyin.",
          "en": "Shut down a node and watch the cluster recover, restore from backup, and test rolling back to the previous version; document the time."
        }
      },
      {
        "title": {
          "tr": "Ortam terfisini ve GitOps sürüklenmesini tanımlayın",
          "en": "Define environment promotion and GitOps drift"
        },
        "text": {
          "tr": "Geliştirme, test ve üretim için ayrı dizinler veya kümeler kullanın; her ortama yalnızca merge ile değişiklik gönderin ve kümede elle yapılan değişikliği algılayan bir sürüklenme kontrolü ekleyin.",
          "en": "Use separate directories or clusters for development, staging, and production; promote only through merges and add a drift check that detects manual changes in the cluster."
        }
      },
      {
        "title": {
          "tr": "Sırları harici kasaya taşıyın",
          "en": "Move secrets to an external vault"
        },
        "text": {
          "tr": "Kubernetes manifestlerinde düz metin parola bırakmayın; Sealed Secrets, SOPS veya harici bir kasa kullanın ve sırların Git geçmişine sızmadığını tarayın.",
          "en": "Leave no plaintext passwords in Kubernetes manifests; use Sealed Secrets, SOPS, or an external vault and scan to ensure secrets have not leaked into Git history."
        }
      },
      {
        "title": {
          "tr": "İmza, SBOM ve politika kapısı ekleyin",
          "en": "Add signing, SBOM, and a policy gate"
        },
        "text": {
          "tr": "CI'da imaj imzalayın (cosign), SBOM üretin ve kümede imzasız veya kritik açıklı imajları reddeden bir kabul politikası test edin.",
          "en": "Sign images in CI (cosign), generate an SBOM, and test an admission policy in the cluster that rejects unsigned images or those with critical vulnerabilities."
        }
      },
      {
        "title": {
          "tr": "Maliyet ve günlük saklama bütçesi koyun",
          "en": "Set cost and log-retention budgets"
        },
        "text": {
          "tr": "Her ortam için kaynak kotası ve aylık maliyet uyarısı tanımlayın; günlük ve metrik saklama sürelerini ihtiyaca göre sınırlandırın, yüksek kardinaliteli etiketlerden kaçının.",
          "en": "Define resource quotas and monthly cost alerts per environment; limit log and metric retention to what is needed and avoid high-cardinality labels."
        }
      },
      {
        "title": {
          "tr": "Nöbet ve olay müdahale runbook'u yazın",
          "en": "Write on-call and incident-response runbooks"
        },
        "text": {
          "tr": "Yüksek öncelikli uyarılar için kimin nöbetçi olduğunu, ilk 10 dakikada hangi komutların çalıştırılacağını ve müşteri bilgilendirmesini kimin yapacağını yazın; ayda bir masa başı tatbikat yapın.",
          "en": "For high-priority alerts, document who is on call, which commands to run in the first ten minutes, and who communicates with customers; run a tabletop drill monthly."
        }
      },
      {
        "title": {
          "tr": "Küme ve kalıcı veri yedeğini test edin",
          "en": "Test cluster and persistent-data backup"
        },
        "text": {
          "tr": "etcd/veritabanı yedeği ile kalıcı disk anlık görüntülerini düzenli alın; yeni bir test kümesine geri yükleyip uygulamanın ayağa kalktığını doğrulayın.",
          "en": "Take regular etcd/database backups and persistent-volume snapshots; restore them into a fresh test cluster and verify the application starts."
        }
      }
    ],
    "commands": [
      {
        "label": {
          "tr": "k3s kurulumu",
          "en": "k3s install"
        },
        "cmd": "curl -sfL https://get.k3s.io | sh -",
        "note": {
          "tr": "Test kümesi için tek düğümlü k3s kurar; üretimde ayarları gözden geçirin.",
          "en": "Installs single-node k3s for testing; review settings for production."
        }
      },
      {
        "label": {
          "tr": "Küme durumu",
          "en": "Cluster status"
        },
        "cmd": "sudo k3s kubectl get nodes,pods --all-namespaces",
        "note": {
          "tr": "Düğüm ve pod durumunu listeler.",
          "en": "Lists node and pod status."
        }
      },
      {
        "label": {
          "tr": "Konteyner derleme",
          "en": "Build container"
        },
        "cmd": "docker build -t registry.example.com/app:1.0.0 . && docker push registry.example.com/app:1.0.0",
        "note": {
          "tr": "İmajı sabit etiketle derleyip gönderir.",
          "en": "Builds and pushes the image with a fixed tag."
        }
      },
      {
        "label": {
          "tr": "Podman — APT (Debian/Ubuntu)",
          "en": "Podman — APT (Debian/Ubuntu)"
        },
        "cmd": "sudo apt install podman",
        "note": {
          "tr": "Podman için doğrulanmış kurulum komutu.",
          "en": "Verified install command for Podman."
        }
      },
      {
        "label": {
          "tr": "Buildah — APT (Debian/Ubuntu)",
          "en": "Buildah — APT (Debian/Ubuntu)"
        },
        "cmd": "sudo apt install buildah",
        "note": {
          "tr": "Buildah için doğrulanmış kurulum komutu.",
          "en": "Verified install command for Buildah."
        }
      },
      {
        "label": {
          "tr": "Incus — APT (Debian/Ubuntu)",
          "en": "Incus — APT (Debian/Ubuntu)"
        },
        "cmd": "sudo apt install incus",
        "note": {
          "tr": "Incus için doğrulanmış kurulum komutu.",
          "en": "Verified install command for Incus."
        }
      }
    ],
    "checklist": {
      "tr": [
        "Ortamlar ve harcama limitleri ayrıldı",
        "Manifestolar git dalından geçti",
        "Test kümesi ve giriş çalışıyor",
        "Metrik ve uyarılar tanımlandı",
        "Geri dönüş ve felaket tatbikatı yapıldı",
        "Ortam terfisi yalnızca merge ile yapılıyor ve drift algılanıyor",
        "Sırlar harici kasada ve Git geçmişi tarandı",
        "İmaj imzalama, SBOM ve kabul politikası test edildi",
        "Kaynak kotası, maliyet uyarısı ve saklama süresi tanımlandı",
        "Nöbet runbook'u ve küme geri yükleme testi tamamlandı"
      ],
      "en": [
        "Environments and spend limits separated",
        "Manifests went through a git branch",
        "Test cluster and ingress working",
        "Metrics and alerts defined",
        "Rollback and disaster drill completed",
        "Environment promotion happens only through merges and drift is detected",
        "Secrets in external vault and Git history scanned",
        "Image signing, SBOM, and admission policy tested",
        "Resource quota, cost alert, and retention period defined",
        "On-call runbook and cluster restore test completed"
      ]
    },
    "pitfalls": {
      "tr": [
        "Gizli anahtarları Kubernetes manifestosuna düz metin koymak depo sızıntısında felakete yol açar.",
        "Etiketsiz latest imajı kullanmak geri dönüşü belirsizleştirir.",
        "Uyarı ve günlük maliyetlerini sınırlamamak gözlemlenebilirliği pahalı hale getirir.",
        "CI runner'larına üretim kümesi için sınırsız yönetici yetkisi vermek tedarik zinciri saldırısında tüm kümeyi ele geçirir.",
        "Konteyner imajlarının digest'ini sabitlememek aynı etiketin sessizce değişmesine ve geri dönüşün bozulmasına yol açar.",
        "Uyarı eşiklerini yük denemesinden önce ayarlamamak ya çok gürültülü ya da kör bir izleme sistemi yaratır."
      ],
      "en": [
        "Putting plaintext secrets in Kubernetes manifests turns a repo leak into a disaster.",
        "Using untagged latest images makes rollback unpredictable.",
        "Not capping alert and log costs makes observability expensive.",
        "Giving CI runners unrestricted admin rights to the production cluster hands over the whole cluster in a supply-chain attack.",
        "Not pinning container image digests lets the same tag change silently and breaks rollback.",
        "Not tuning alert thresholds against load tests creates either a noisy or a blind monitoring system."
      ]
    },
    "articles": [
      "k3s-kubernetes-gitops-guide",
      "docker-and-containers-guide",
      "linux-automation-bash-systemd-ansible",
      "software-supply-chain-security-provenance-guide",
      "advanced-network-security-lab-guide",
      "linux-init-systems-systemd-advanced-guide",
      "self-hosted-email-server",
      "build-your-own-home-server",
      "network-security-and-pentest-basics",
      "linux-storage-filesystems-disk-management"
    ],
    "categories": [
      "virtualization",
      "networking",
      "development",
      "system",
      "privacy",
      "terminal"
    ],
    "related": [
      "developers",
      "security",
      "server",
      "it",
      "data",
      "government"
    ]
  },
  {
    "id": "security",
    "icon": "shield-check",
    "tone": "teal",
    "group": "tech",
    "readMinutes": 120,
    "title": {
      "tr": "Siber Güvenlik Uzmanları",
      "en": "Cybersecurity Professionals"
    },
    "subtitle": {
      "tr": "Sızma testi, adli analiz, ağ izleme ve güvenlik laboratuvarı",
      "en": "Penetration testing, forensics, network monitoring, and security labs"
    },
    "summary": {
      "tr": "Kali, Parrot ve izole laboratuvarlarla sızma testi, ağ analizi, tersine mühendislik ve olay müdahalesi için profesyonel paket.",
      "en": "A professional pack for penetration testing, network analysis, reverse engineering, and incident response with Kali, Parrot, and isolated labs."
    },
    "overview": {
      "tr": [
        "Siber güvenlik çalışması hem teknik araç bilgisi hem de disiplinli süreç gerektirir: kapsam ve yetki belgesi olmadan test yapılmaz, bulgular kanıt zinciriyle kaydedilir ve müşteri sistemleri izole laboratuvarda incelenir. Açık kaynak araçlar, güvenlik uzmanına şeffaf, denetlenebilir ve özelleştirilebilir bir araç seti sunar.",
        "Bu paket; sanal laboratuvar kurmayı, sızma testi araç zincirini, trafik analizi ve günlük incelemeyi, dosya ve bellek adli analizini, parola denetimi ve tersine mühendisliği, ayrıca raporlama ve yetki belgesi süreçlerini kapsar. Üretim ağlarında test yapmadan önce yazılı yetki ve kapsam dokümanı hazırlayın.",
        "Güvenlik testlerinde teknik beceri kadar hukuki çerçeve ve kanıt disiplini belirleyicidir. Yazılı yetkilendirme, kapsam ve kurallar; hangi sistemlere dokunulacağını, hangi verilerin işleneceğini ve olay halinde kimin aranacağını netleştirir. Kapsam dışı bir sisteme dokunmak mesleki ve hukuki sorumluluk doğurur.",
        "İkinci katmanda kanıt bütünlüğü, sorumlu açıklama ve iyileştirme doğrulaması öne çıkar. Bulguların ekran görüntüsü, komut çıktısı ve zaman damgasıyla kaydedilmesi; müşteriye önceliklendirilmiş, tekrarlanabilir bir rapor sunulması ve düzeltmelerin yeniden test edilmesi gerekir. Kırmızı takım çalışması mavi takımın tespit yeteneğini ölçmek için de kullanılmalıdır."
      ],
      "en": [
        "Cybersecurity work requires both tool knowledge and disciplined process: no testing without scope and written authorisation, findings recorded with a chain of custody, and client systems examined in isolated labs. Open-source tools give security professionals a transparent, auditable, customisable toolkit.",
        "This pack covers building a virtual lab, the penetration-testing tool chain, traffic analysis and log review, file and memory forensics, password auditing and reverse engineering, plus reporting and authorisation processes. Prepare a written scope and authorisation document before testing production networks.",
        "In security testing, legal framing and evidence discipline matter as much as technical skill. Written authorisation, scope, and rules of engagement define which systems may be touched, what data may be handled, and who to call in an incident. Touching an out-of-scope system creates professional and legal liability.",
        "At the second layer, evidence integrity, responsible disclosure, and remediation verification come forward. Findings must be recorded with screenshots, command output, and timestamps; the client must receive a prioritised, reproducible report; and fixes must be retested. Red-team work should also be used to measure blue-team detection capability."
      ]
    },
    "outcomes": {
      "tr": [
        "İzole ve tekrarlanabilir güvenlik laboratuvarı kurmak",
        "Bulgu ve kanıtları düzenli, raporlanabilir tutmak",
        "Ağ ve uç nokta olaylarına hızlı müdahale etmek",
        "Yazılı kapsam ve kanıt zinciriyle hukuken savunulabilir test yürütmek",
        "Bulguları sorumlu açıklama ve önceliklendirilmiş raporla teslim etmek",
        "İyileştirmeleri yeniden test edip tespit yeteneğini ölçmek"
      ],
      "en": [
        "Build an isolated, reproducible security lab",
        "Keep findings and evidence organised and reportable",
        "Respond quickly to network and endpoint incidents",
        "Conduct legally defensible testing with written scope and evidence chain",
        "Deliver findings through responsible disclosure and a prioritised report",
        "Retest fixes and measure detection capability"
      ]
    },
    "distros": [
      {
        "id": "kali",
        "reason": {
          "tr": "Hazır gelen sızma testi araçları, belgeleri ve canlı mod seçenekleriyle eğitim ve danışmanlık için standart.",
          "en": "A standard for training and consulting with preinstalled penetration-testing tools, docs, and live options."
        }
      },
      {
        "id": "parrot-os",
        "reason": {
          "tr": "Hafif masaüstü, gizlilik araçları ve güvenlik testi paketleriyle alternatif dağıtım.",
          "en": "An alternative with a lightweight desktop, privacy tools, and security testing packages."
        }
      },
      {
        "id": "debian",
        "reason": {
          "tr": "Kendi özel laboratuvar ve üretim istasyonunuzu sade ve denetlenebilir biçimde kurmak için.",
          "en": "For building a clean, auditable custom lab or production workstation."
        }
      },
      {
        "id": "blackarch",
        "reason": {
          "tr": "Geniş güvenlik aracı deposuyla ileri düzey sızma testi ve araştırma laboratuvarlarına uygundur.",
          "en": "Suited to advanced penetration-testing and research labs with its large security tool repository."
        }
      },
      {
        "id": "athena-os",
        "reason": {
          "tr": "Arch tabanlı, güncel araçlar ve kızıl takım odaklı hazır profillerle hızlı laboratuvar kurulumu sağlar.",
          "en": "Provides fast lab setup with an Arch base, current tools, and ready red-team-focused profiles."
        }
      },
      {
        "id": "qubes",
        "reason": {
          "tr": "İzole sanal alanlarla kötü amaçlı yazılım analizi ve yüksek riskli araştırmayı ana sistemden ayırır.",
          "en": "Separates malware analysis and high-risk research from the host system with isolated compartments."
        }
      }
    ],
    "apps": [
      {
        "id": "nmap",
        "role": {
          "tr": "Ağ keşfi, port tarama, servis ve işletim sistemi parmak izi çıkarma için.",
          "en": "Network discovery, port scanning, service and OS fingerprinting."
        }
      },
      {
        "id": "wireshark",
        "role": {
          "tr": "Paket yakalama, protokol çözümleme ve ağ anomali incelemesi için.",
          "en": "Packet capture, protocol decoding, and network anomaly investigation."
        }
      },
      {
        "id": "metasploit-framework",
        "role": {
          "tr": "Yetkili sızma testlerinde zafiyet doğrulama ve istismar çerçevesi için.",
          "en": "Vulnerability validation and exploitation framework for authorised tests."
        }
      },
      {
        "id": "zaproxy",
        "role": {
          "tr": "Web uygulamalarında oturum, giriş ve zafiyet testleri için.",
          "en": "Session, authentication, and vulnerability testing for web apps."
        }
      },
      {
        "id": "hashcat",
        "role": {
          "tr": "Yetkili parola denetimlerinde parola gücünü sınamak için.",
          "en": "Test password strength in authorised password audits."
        }
      },
      {
        "id": "ghidra",
        "role": {
          "tr": "İkili dosyaları tersine mühendislikle incelemek için.",
          "en": "Inspect binaries through reverse engineering."
        }
      },
      {
        "id": "volatility3",
        "role": {
          "tr": "Bellek görüntülerinden olay ve zararlı süreç analizi yapmak için.",
          "en": "Analyse incidents and malicious processes from memory images."
        }
      },
      {
        "id": "autopsy",
        "role": {
          "tr": "Disk imajlarında dosya, zaman çizelgesi ve kanıt incelemesi için.",
          "en": "Examine files, timelines, and evidence in disk images."
        }
      },
      {
        "id": "john",
        "role": {
          "tr": "Parola gücünü denetlemek ve hash'leri kırmak için klasik açık kaynak araç.",
          "en": "The classic open-source password security auditing and hash-cracking tool."
        }
      },
      {
        "id": "aircrack-ng",
        "role": {
          "tr": "Kablosuz ağ güvenliğini test etmek için izleme, yakalama ve analiz araçları seti.",
          "en": "A suite of tools for auditing wireless network security, from capture to analysis."
        }
      },
      {
        "id": "sqlmap",
        "role": {
          "tr": "SQL enjeksiyon zafiyetlerini otomatik tespit edip sömüren açık kaynak araç.",
          "en": "An open-source tool that automates the detection and exploitation of SQL injection flaws."
        }
      },
      {
        "id": "nuclei",
        "role": {
          "tr": "YAML tabanlı şablonlarla web servislerinde bilinen zafiyet ve yapılandırma hatalarını tarayan araç.",
          "en": "A tool that scans web services for known vulnerabilities and misconfigurations using YAML-based templates."
        }
      },
      {
        "id": "subfinder",
        "role": {
          "tr": "Pasif kaynaklardan alt alan adlarını hızlıca keşfetmek için kullanılan komut satırı aracı.",
          "en": "A command-line tool for quickly discovering subdomains from passive sources."
        }
      },
      {
        "id": "theharvester",
        "role": {
          "tr": "Alan adlarına ait e-posta adresleri, alt alan adları ve açık kaynak bilgilerini toplayan OSINT aracı.",
          "en": "An OSINT tool that gathers email addresses, subdomains, and public information for domains."
        }
      },
      {
        "id": "impacket",
        "role": {
          "tr": "Windows ağ protokollerini ve Active Directory yapılarını sınamak için Python araç ve kütüphane koleksiyonu.",
          "en": "A collection of Python tools and libraries for testing Windows network protocols and Active Directory."
        }
      },
      {
        "id": "yara",
        "role": {
          "tr": "Dosya ve bellek içeriğini desen tabanlı kurallarla eşleştirmek için zararlı yazılım analiz aracı.",
          "en": "A malware analysis tool that matches file and memory content against pattern-based rules."
        }
      }
    ],
    "extras": [
      {
        "id": "qemu",
        "role": {
          "tr": "İzole analiz ve kötü amaçlı yazılım laboratuvarı sanal makineleri için."
        }
      },
      {
        "id": "keepassxc",
        "role": {
          "tr": "Müşteri parolaları ve laboratuvar kimlik bilgileri için."
        }
      },
      {
        "id": "wireguard",
        "role": {
          "tr": "Laboratuvara güvenli uzaktan erişim tüneli."
        }
      },
      {
        "id": "tor-browser",
        "role": {
          "tr": "Ağ trafiğini çok katmanlı yönlendirerek izlemeyi engelleyen gizlilik odaklı tarayıcı.",
          "en": "Privacy-focused web browser routing traffic over the Tor network to prevent tracking."
        }
      },
      {
        "id": "veracrypt",
        "role": {
          "tr": "Şifreli sanal disk kasaları oluşturmak ve USB/disk sürücülerini korumak için şifreleme aracı.",
          "en": "Free disk encryption utility for creating encrypted virtual volumes or securing drives."
        }
      },
      {
        "id": "restic",
        "role": {
          "tr": "Şifreli, tekilleştirmeli ve artımlı yedekler oluşturan hızlı yedekleme aracı.",
          "en": "A fast, secure backup program with encryption, deduplication, and incremental snapshots."
        }
      }
    ],
    "steps": [
      {
        "title": {
          "tr": "Yetki, kapsam ve kuralları yazın",
          "en": "Write authorisation, scope, and rules"
        },
        "text": {
          "tr": "Test edilecek hedefleri, yasak işlemleri, zaman penceresini, acil iletişim kişisini ve bulgu gizliliğini içeren yazılı kapsam dokümanı olmadan başlamayın.",
          "en": "Do not start without a written scope document covering targets, prohibited actions, time window, emergency contact, and finding confidentiality."
        }
      },
      {
        "title": {
          "tr": "İzole laboratuvar kurun",
          "en": "Build an isolated lab"
        },
        "text": {
          "tr": "Kali/Parrot ve hedef sanal makinelerini ana ağdan ayrı bir NAT veya yalıtılmış ağda çalıştırın; anlık görüntüleri temiz durumdan alın.",
          "en": "Run Kali/Parrot and target VMs on a separate NAT or isolated network away from the main LAN; take snapshots from a clean state."
        }
      },
      {
        "title": {
          "tr": "Keşif ve zafiyet doğrulama",
          "en": "Discovery and vulnerability validation"
        },
        "text": {
          "tr": "Nmap ile kapsam içi hedefleri tarayın, bulguları doğrulayın ve her adımı zaman damgası ve komut çıktısıyla kaydedin; otomatik tarayıcı çıktısını doğrulamadan raporlamayın.",
          "en": "Scan in-scope targets with Nmap, validate findings, and record each step with timestamps and command output; never report automated scanner output without validation."
        }
      },
      {
        "title": {
          "tr": "Kanıt ve raporlama disiplini",
          "en": "Evidence and reporting discipline"
        },
        "text": {
          "tr": "Kanıt dosyalarını hash ile saklayın, bulguları önem derecesi ve yeniden üretim adımlarıyla yazın; müşteri verisini yalnızca yetkili ortamlarda tutun.",
          "en": "Store evidence files with hashes, write findings with severity and reproduction steps, and keep client data only in authorised environments."
        }
      },
      {
        "title": {
          "tr": "İzleme ve olay müdahalesi",
          "en": "Monitoring and incident response"
        },
        "text": {
          "tr": "Ağ ve uç nokta günlüklerini merkezi toplayın, IoC avcılığı ve adli imaj alma adımlarını belgeleyin; adli imaj alırken yazma koruması kullanın.",
          "en": "Centralise network and endpoint logs, document IoC hunting and forensic imaging steps, and use write blockers when imaging evidence."
        }
      },
      {
        "title": {
          "tr": "Yetki kapsamını kapatın",
          "en": "Close out the engagement"
        },
        "text": {
          "tr": "Müşteriyle bulguları gözden geçirin, istismar edilebilirliği doğrulayın, düzeltme önerileri ve yeniden test planını yazılı teslim edin; geçici erişimleri kapatın.",
          "en": "Review findings with the client, verify exploitability, deliver remediation advice and a retest plan in writing, and revoke temporary access."
        }
      },
      {
        "title": {
          "tr": "Kurallar ve veri işleme sözleşmesini imzalayın",
          "en": "Sign the rules of engagement and data-handling agreement"
        },
        "text": {
          "tr": "Test penceresi, yasak hedefler, acil durdurma koşulu, iletişim kişileri ve müşteri verisinin nasıl saklanıp imha edileceğini yazılı hale getirin; yetki belgesini test boyunca erişilebilir tutun.",
          "en": "Document the test window, forbidden targets, stop conditions, contacts, and how client data will be stored and destroyed; keep the authorisation letter accessible during testing."
        }
      },
      {
        "title": {
          "tr": "Laboratuvarı anlık görüntüyle kirletmeden çalışın",
          "en": "Work from snapshots to keep the lab clean"
        },
        "text": {
          "tr": "Her test öncesi sanal makine anlık görüntüsü alın, izole ağ ile ana ağ arasında geçiş olmadığını doğrulayın ve test sonunda ortamı temiz duruma döndürün.",
          "en": "Take a VM snapshot before each test, verify there is no bridge between the isolated lab and the main network, and return the environment to a clean state afterwards."
        }
      },
      {
        "title": {
          "tr": "Kanıtları hash'leyip şifreli saklayın",
          "en": "Hash evidence and store it encrypted"
        },
        "text": {
          "tr": "Ekran görüntüsü, pcap ve komut çıktılarını zaman damgasıyla kaydedin; dosyaların sha256 değerini alın ve şifreli bir kasada müşteri teslim tarihine kadar saklayın.",
          "en": "Record screenshots, pcaps, and command output with timestamps; compute sha256 values and store them in an encrypted vault until client handover."
        }
      },
      {
        "title": {
          "tr": "Sorumlu açıklama ve rapor takvimini uygulayın",
          "en": "Follow responsible disclosure and report timelines"
        },
        "text": {
          "tr": "Kritik bulguları önce müşteriye özel kanaldan bildirin, düzeltme için makul süre tanıyın ve kamuya açıklama yapılacaksa onay alın; rapora tekrarlama adımlarını ve etki kanıtını ekleyin.",
          "en": "Notify critical findings first through the client's private channel, allow reasonable remediation time, and get approval before any public disclosure; include reproduction steps and impact evidence in the report."
        }
      },
      {
        "title": {
          "tr": "Tespit yeteneğini kırmızı-mavi takım tatbikatıyla ölçün",
          "en": "Measure detection capability with a red-blue drill"
        },
        "text": {
          "tr": "Kontrollü bir saldırı adımının günlüklerde, EDR/IDS uyarılarında ve olay müdahale akışında görünüp görünmediğini test edin; tespit süresini ve eksik günlük kaynaklarını raporlayın.",
          "en": "Test whether a controlled attack step appears in logs, EDR/IDS alerts, and the incident-response flow; report detection time and missing log sources."
        }
      },
      {
        "title": {
          "tr": "Temizlik, kimlik döndürme ve yeniden test yapın",
          "en": "Clean up, rotate credentials, and retest"
        },
        "text": {
          "tr": "Testte oluşturulan geçici hesapları ve erişimleri kaldırın, açığa çıkan parolaları döndürün ve müşteri düzeltmelerini aynı yöntemle yeniden test edip sonucu rapora ekleyin.",
          "en": "Remove temporary accounts and access created during testing, rotate any exposed passwords, retest the client's fixes with the same method, and add the result to the report."
        }
      }
    ],
    "commands": [
      {
        "label": {
          "tr": "Kali / Parrot",
          "en": "Kali / Parrot"
        },
        "cmd": "sudo apt update && sudo apt install nmap wireshark zaproxy hashcat john",
        "note": {
          "tr": "Temel güvenlik analizi araçları.",
          "en": "Core security analysis tools."
        }
      },
      {
        "label": {
          "tr": "İzole sanal makine",
          "en": "Isolated VM"
        },
        "cmd": "qemu-img create -f qcow2 lab.img 30G",
        "note": {
          "tr": "Laboratuvar için sanal disk oluşturur.",
          "en": "Creates a virtual disk for the lab."
        }
      },
      {
        "label": {
          "tr": "Kanıt hash değeri",
          "en": "Evidence hash"
        },
        "cmd": "sha256sum disk.img > disk.img.sha256 && sha256sum -c disk.img.sha256",
        "note": {
          "tr": "Kanıt dosyasının bütünlüğünü doğrular.",
          "en": "Verifies evidence file integrity."
        }
      },
      {
        "label": {
          "tr": "John the Ripper — APT (Debian/Ubuntu)",
          "en": "John the Ripper — APT (Debian/Ubuntu)"
        },
        "cmd": "sudo apt install john",
        "note": {
          "tr": "John the Ripper için doğrulanmış kurulum komutu.",
          "en": "Verified install command for John the Ripper."
        }
      },
      {
        "label": {
          "tr": "Aircrack-ng — APT (Debian/Ubuntu)",
          "en": "Aircrack-ng — APT (Debian/Ubuntu)"
        },
        "cmd": "sudo apt install aircrack-ng",
        "note": {
          "tr": "Aircrack-ng için doğrulanmış kurulum komutu.",
          "en": "Verified install command for Aircrack-ng."
        }
      },
      {
        "label": {
          "tr": "sqlmap — APT (Debian/Ubuntu)",
          "en": "sqlmap — APT (Debian/Ubuntu)"
        },
        "cmd": "sudo apt install sqlmap",
        "note": {
          "tr": "sqlmap için doğrulanmış kurulum komutu.",
          "en": "Verified install command for sqlmap."
        }
      }
    ],
    "checklist": {
      "tr": [
        "Yazılı kapsam ve yetki alındı",
        "Laboratuvar ana ağdan izole",
        "Bulgular doğrulandı ve kanıt hashlendi",
        "Rapor ve düzeltme önerileri teslim edildi",
        "Geçici erişimler kapatıldı",
        "Yazılı yetki, kapsam ve veri işleme kuralları imzalandı",
        "Laboratuvar anlık görüntüsü ve ağ izolasyonu doğrulandı",
        "Tüm kanıtlar hash'lendi ve şifreli saklandı",
        "Sorumlu açıklama ve rapor teslim takvimi uygulandı",
        "Geçici erişimler kaldırıldı ve düzeltmeler yeniden test edildi"
      ],
      "en": [
        "Written scope and authorisation obtained",
        "Lab isolated from main network",
        "Findings validated and evidence hashed",
        "Report and remediation delivered",
        "Temporary access revoked",
        "Written authorisation, scope, and data-handling rules signed",
        "Lab snapshot and network isolation verified",
        "All evidence hashed and stored encrypted",
        "Responsible disclosure and report delivery timeline followed",
        "Temporary access removed and fixes retested"
      ]
    },
    "pitfalls": {
      "tr": [
        "Kapsam dışı sisteme dokunmak hukuki sorumluluk doğurur.",
        "Doğrulanmamış tarayıcı çıktısını rapora koymak itibar kaybettirir.",
        "Müşteri verisini kişisel cihazda tutmak gizlilik sözleşmesini ihlal eder.",
        "Müşteri onayı olmadan üretim sistemine yük bindiren tarama yapmak hizmet kesintisine ve hukuki sorumluluğa yol açar.",
        "Bulguları ham tarayıcı çıktısıyla raporlamak yanlış pozitifleri gerçek açık gibi göstermek riski taşır.",
        "Test sırasında toplanan müşteri verisini kişisel cihazda bırakmak gizlilik ihlali doğurur."
      ],
      "en": [
        "Touching out-of-scope systems creates legal liability.",
        "Putting unvalidated scanner output in a report damages credibility.",
        "Keeping client data on a personal device breaches confidentiality.",
        "Running heavy scans against production without client approval causes outages and legal liability.",
        "Reporting raw scanner output can present false positives as real vulnerabilities.",
        "Leaving client data collected during testing on a personal device creates a confidentiality breach."
      ]
    },
    "articles": [
      "network-security-and-pentest-basics",
      "advanced-network-security-lab-guide",
      "digital-forensics-incident-response-guide",
      "reverse-engineering-guide",
      "privacy-and-security-guide",
      "software-supply-chain-security-provenance-guide",
      "linux-firewall-and-networking-basics",
      "build-your-own-vpn-server",
      "docker-and-containers-guide",
      "self-hosted-email-server",
      "windows-macos-privacy-hardening-guide",
      "linux-storage-filesystems-disk-management"
    ],
    "categories": [
      "hacking",
      "privacy",
      "networking",
      "system",
      "virtualization",
      "terminal"
    ],
    "related": [
      "devops",
      "it",
      "privacy",
      "government",
      "legal",
      "server"
    ]
  },
  {
    "id": "data",
    "icon": "database",
    "tone": "amber",
    "group": "tech",
    "readMinutes": 116,
    "title": {
      "tr": "Veri Bilimciler ve Yapay Zekâ",
      "en": "Data Scientists & AI"
    },
    "subtitle": {
      "tr": "Yerel modeller, veri işleme, MLOps ve gizli veriyle çalışma",
      "en": "Local models, data processing, MLOps, and working with private data"
    },
    "summary": {
      "tr": "Yerel LLM'ler, Jupyter, PyTorch, vektör veritabanı ve görsel üretim araçlarıyla veri ve yapay zekâ paketi.",
      "en": "A data and AI pack with local LLMs, Jupyter, PyTorch, a vector database, and image-generation tools."
    },
    "overview": {
      "tr": [
        "Veri ve yapay zekâ çalışmalarında donanım, veri gizliliği ve model lisansları aynı anda yönetilmelidir. Bulut API'lerine gönderilemeyecek hassas veriler için yerel modeller ve çevrimdışı araçlar gerekir; buna karşılık GPU bellek sınırı model boyutunu ve kuantizasyon seçimini belirler.",
        "Bu paket; yerel sohbet ve kod modellerini çalıştırmayı, Python tabanlı veri analizi ve görselleştirmeyi, deney takibi ve veri sürümlemeyi, etiketleme ve vektör arama ile RAG kurmayı, görsel üretimde açık modelleri kullanmayı kapsar. Model lisanslarını ve veri saklama kurallarını proje başında netleştirin.",
        "Veri ve yapay zekâ çalışmalarında model seçimi kadar veri yönetişimi belirleyicidir. Eğitim ve RAG (belge arama) için kullanılan verinin kaynağı, kişisel veri içerip içermediği, lisansı ve erişim yetkileri kayıt altına alınmalıdır. Aksi halde model yanlış veya hassas bilgiyi sızdırabilir.",
        "İkinci katmanda değerlendirme, izleme ve üretim güvenliği öne çıkar. Modelin kalitesi yalnızca demo çıktısıyla değil, sabit bir değerlendirme seti ve ölçütlerle izlenmeli; RAG sistemlerinde istem (prompt) enjeksiyonuna ve yetkisiz belge erişimine karşı filtreleme yapılmalıdır. Deney takibi ve model kaydı olmadan sonuçlar tekrarlanamaz."
      ],
      "en": [
        "In data and AI work, hardware, data privacy, and model licences must be managed together. Sensitive data that cannot go to cloud APIs needs local models and offline tooling; GPU memory limits, meanwhile, determine model size and quantisation choices.",
        "This pack covers running local chat and code models, Python data analysis and visualisation, experiment tracking and data versioning, labelling and vector search for RAG, and using open models for image generation. Clarify model licences and data-retention rules at the start of each project.",
        "In data and AI work, data governance matters as much as model choice. The source of data used for training and RAG (document retrieval), whether it contains personal data, its licence, and its access permissions must be recorded. Otherwise the model can leak wrong or sensitive information.",
        "At the second layer, evaluation, monitoring, and production security come forward. Model quality should be tracked not by demo output but with a fixed evaluation set and metrics; RAG systems need filtering against prompt injection and unauthorised document access. Without experiment tracking and a model registry, results cannot be reproduced."
      ]
    },
    "outcomes": {
      "tr": [
        "Hassas veriyi dışarı göndermeden yerel model çalıştırmak",
        "Deneyleri ve veri kümelerini tekrarlanabilir biçimde izlemek",
        "Görsel ve metin üretiminde açık lisanslı modelleri kullanmak",
        "Eğitim ve RAG verisinde kişisel veri, lisans ve erişim sınırlarını kayıt altına almak",
        "Sabit değerlendirme seti ve ölçütlerle model kalitesini izlemek",
        "RAG istem enjeksiyonuna ve yetkisiz belge erişimine karşı korumak"
      ],
      "en": [
        "Run local models without sending sensitive data out",
        "Track experiments and datasets reproducibly",
        "Use openly licensed models for image and text generation",
        "Record personal-data, licence, and access boundaries for training and RAG data",
        "Track model quality with a fixed evaluation set and metrics",
        "Protect RAG against prompt injection and unauthorised document access"
      ]
    },
    "distros": [
      {
        "id": "ubuntu",
        "reason": {
          "tr": "CUDA, PyTorch ve GPU sürücüleriyle en geniş uyumluluk; LTS sürümleri araştırma için kararlıdır.",
          "en": "The broadest compatibility with CUDA, PyTorch, and GPU drivers; LTS releases are stable for research."
        }
      },
      {
        "id": "fedora",
        "reason": {
          "tr": "Güncel Python/Rust ekosistemi ve konteyner araçlarıyla geliştirme ortamlarına uygundur.",
          "en": "Suitable for development environments with a current Python/Rust ecosystem and container tools."
        }
      },
      {
        "id": "pop-os",
        "reason": {
          "tr": "GPU sürücüleri hazır gelen ve masaüstü kullanımı kolay bir dağıtım; veri bilimciler için hızlı başlangıç sağlar.",
          "en": "Ships with GPU drivers ready and an easy desktop; gives data scientists a quick start."
        }
      },
      {
        "id": "debian",
        "reason": {
          "tr": "Kararlı Python/CUDA dışı bağımlılıklar ve uzun destekle veri işleme sunucularında öngörülebilir ortam sunar.",
          "en": "Offers a predictable environment on data-processing servers with stable dependencies and long support."
        }
      },
      {
        "id": "arch",
        "reason": {
          "tr": "En yeni CUDA, ROCm ve makine öğrenmesi kütüphanelerine hızlı erişim isteyen deneyimli kullanıcılara uygundur.",
          "en": "Suited to experienced users who want fast access to the newest CUDA, ROCm, and machine-learning libraries."
        }
      },
      {
        "id": "opensuse-tumbleweed",
        "reason": {
          "tr": "Güncel çekirdek, sürücü ve kütüphaneleri test edilmiş yuvarlanan sürümle GPU iş istasyonlarına sunar.",
          "en": "Delivers current kernels, drivers, and libraries to GPU workstations in a tested rolling release."
        }
      }
    ],
    "apps": [
      {
        "id": "ollama",
        "role": {
          "tr": "Açık ağırlıklı modelleri yerelde tek komutla indirip çalıştırmak için.",
          "en": "Download and run open-weight models locally with one command."
        }
      },
      {
        "id": "open-webui",
        "role": {
          "tr": "Yerel modeller için sohbet, RAG ve kullanıcı yönetimi arayüzü kurmak için.",
          "en": "Set up a chat, RAG, and user-management interface for local models."
        }
      },
      {
        "id": "jupyterlab",
        "role": {
          "tr": "Python ve R ile etkileşimli veri analizi, not defterleri ve görselleştirme için.",
          "en": "Interactive data analysis, notebooks, and visualisation with Python and R."
        }
      },
      {
        "id": "pytorch",
        "role": {
          "tr": "Derin öğrenme modelleri geliştirmek ve eğitmek için.",
          "en": "Develop and train deep-learning models."
        }
      },
      {
        "id": "scikit-learn",
        "role": {
          "tr": "Sınıflandırma, regresyon ve kümeleme gibi klasik makine öğrenmesi görevleri için.",
          "en": "Classic machine learning such as classification, regression, and clustering."
        }
      },
      {
        "id": "mlflow",
        "role": {
          "tr": "Deney, model ve parametre takibini merkezi hale getirmek için.",
          "en": "Centralise experiment, model, and parameter tracking."
        }
      },
      {
        "id": "comfyui",
        "role": {
          "tr": "Düğüm tabanlı akışlarla yerel görsel üretim ve düzenleme için.",
          "en": "Local image generation and editing with node-based workflows."
        }
      },
      {
        "id": "qdrant",
        "role": {
          "tr": "RAG ve anlamsal arama için vektör veritabanı çalıştırmak için.",
          "en": "Run a vector database for RAG and semantic search."
        }
      },
      {
        "id": "llama-cpp",
        "role": {
          "tr": "GGUF biçimindeki modelleri CPU ve GPU üzerinde verimli çalıştıran temel çıkarım motoru.",
          "en": "The foundational inference engine for running GGUF models efficiently on CPUs and GPUs."
        }
      },
      {
        "id": "vllm",
        "role": {
          "tr": "Yüksek verimli LLM çıkarımı ve sunucusu için PagedAttention tabanlı motor.",
          "en": "A high-throughput LLM inference and serving engine built around PagedAttention."
        }
      },
      {
        "id": "jan",
        "role": {
          "tr": "Yerel dil modellerini indirip sohbet etmenizi sağlayan, çevrimdışı çalışabilen masaüstü istemcisi.",
          "en": "A desktop client for downloading and chatting with local language models completely offline."
        }
      },
      {
        "id": "langchain",
        "role": {
          "tr": "Dil modellerini araçlara, veri kaynaklarına ve bellek katmanlarına bağlayan geliştirme çerçevesi.",
          "en": "A development framework for connecting language models to tools, data sources and memory."
        }
      },
      {
        "id": "whisper",
        "role": {
          "tr": "Ses kayıtlarını Türkçe dahil birçok dilde yazıya döken açık kaynak konuşma tanıma modeli.",
          "en": "An open-source speech recognition model that transcribes recordings in many languages, including Turkish."
        }
      },
      {
        "id": "faster-whisper",
        "role": {
          "tr": "Whisper modellerini CTranslate2 ile çok daha hızlı ve az bellek kullanarak çalıştıran kütüphane.",
          "en": "A library that runs Whisper models much faster and with less memory using CTranslate2."
        }
      },
      {
        "id": "invokeai",
        "role": {
          "tr": "Tuval tabanlı düzenleme araçlarıyla gelen, kendi kendine barındırılan görsel üretim stüdyosu.",
          "en": "A self-hosted image generation studio with canvas-based editing tools."
        }
      },
      {
        "id": "text-generation-webui",
        "role": {
          "tr": "Birçok model biçimini destekleyen, eklentilerle genişletilebilen yerel LLM web arayüzü.",
          "en": "A local LLM web interface supporting many model formats and a plugin system."
        }
      }
    ],
    "extras": [
      {
        "id": "label-studio",
        "role": {
          "tr": "Veri kümesi etiketleme ve denetim iş akışları için."
        }
      },
      {
        "id": "dvc",
        "role": {
          "tr": "Veri kümeleri ve model dosyalarını sürümlemek için."
        }
      },
      {
        "id": "tensorboard",
        "role": {
          "tr": "Eğitim metriklerini görselleştirmek için."
        }
      },
      {
        "id": "netron",
        "role": {
          "tr": "ONNX, PyTorch ve TensorFlow gibi formatlardaki sinir ağı modellerini görselleştiren ağ görüntüleyici.",
          "en": "A network viewer that visualises neural network models in formats such as ONNX, PyTorch, and TensorFlow."
        }
      },
      {
        "id": "aider",
        "role": {
          "tr": "Birçok LLM desteği ve otomatik Git commit'leriyle terminalde yapay zekâ destekli eşli programlama.",
          "en": "AI pair programming in your terminal with support for many LLMs and automatic Git commits."
        }
      },
      {
        "id": "open-interpreter",
        "role": {
          "tr": "Bilgisayarınızda doğal dille kod yazıp çalıştırmanızı sağlayan açık kaynak ajan.",
          "en": "An open-source agent that lets you write and run code on your computer using natural language."
        }
      }
    ],
    "steps": [
      {
        "title": {
          "tr": "Veri sınıflandırması ve gizlilik sınırı",
          "en": "Data classification and privacy boundary"
        },
        "text": {
          "tr": "Hangi verilerin kişisel, ticari sır veya açık veri olduğunu belirleyin; dış model API'lerine hangi verilerin gönderilebileceğini yazılı kuralla sınırlandırın.",
          "en": "Classify data as personal, trade secret, or open; define in writing what may be sent to external model APIs."
        }
      },
      {
        "title": {
          "tr": "Donanım ve model boyutu planlayın",
          "en": "Plan hardware and model size"
        },
        "text": {
          "tr": "GPU VRAM veya CPU RAM sınırını ölçün; modelin kuantizasyon seçeneklerini ve bağlam uzunluğunun bellek maliyetini hesaplayın.",
          "en": "Measure GPU VRAM or CPU RAM limits; calculate quantisation options and the memory cost of context length."
        }
      },
      {
        "title": {
          "tr": "Python ortamını izole edin",
          "en": "Isolate the Python environment"
        },
        "text": {
          "tr": "Her proje için sanal ortam veya konteyner kullanın, paket sürümlerini requirements/cuda dosyasıyla sabitleyin ve GPU sürücüsünü test edin.",
          "en": "Use a virtual environment or container per project, pin package versions in requirements/cuda files, and test the GPU driver."
        }
      },
      {
        "title": {
          "tr": "Yerel LLM ve RAG kurun",
          "en": "Set up local LLM and RAG"
        },
        "text": {
          "tr": "Ollama ile model çekin, Open WebUI veya API üzerinden bağlanın; belgelerinizi vektör veritabanına indeksleyip kaynak gösteren yanıt akışı test edin.",
          "en": "Pull a model with Ollama, connect via Open WebUI or the API, index your documents into the vector database, and test a cited-answer flow."
        }
      },
      {
        "title": {
          "tr": "Deney ve veri sürümleme",
          "en": "Experiment and data versioning"
        },
        "text": {
          "tr": "MLflow ile parametre ve metrikleri kaydedin, veri kümelerini DVC ile sürümleyin; rastgelelik tohumunu sabitleyerek sonuçları tekrar üretin.",
          "en": "Log parameters and metrics with MLflow, version datasets with DVC, and fix random seeds to reproduce results."
        }
      },
      {
        "title": {
          "tr": "Lisans, güvenlik ve yayın",
          "en": "Licence, security, and release"
        },
        "text": {
          "tr": "Model ve veri lisanslarını uyumluluk açısından inceleyin, istem enjeksiyonuna karşı girdi doğrulaması ekleyin ve sonuçları kaynak kodla birlikte belgeleyin.",
          "en": "Review model and dataset licences for compliance, add input validation against prompt injection, and document results alongside source code."
        }
      },
      {
        "title": {
          "tr": "Eğitim ve RAG verisinde kişisel veriyi ayıklayın",
          "en": "Strip personal data from training and RAG sources"
        },
        "text": {
          "tr": "Veri kaynaklarını envanterleyin, kişisel verileri maskeleyin veya kaldırın, lisans ve kullanım izinlerini kaydedin; RAG belgelerine erişim yetkilerini kaynak sistemle eşleştirin.",
          "en": "Inventory data sources, mask or remove personal data, record licences and usage rights, and align RAG document access permissions with the source system."
        }
      },
      {
        "title": {
          "tr": "Sabit bir değerlendirme seti ve ölçütler oluşturun",
          "en": "Create a fixed evaluation set and metrics"
        },
        "text": {
          "tr": "Temsili soru-cevap veya görev örneklerinden oluşan bir test seti hazırlayın; doğruluk, yanlış bilgi oranı ve gecikme ölçütlerini sürümler arasında karşılaştırın.",
          "en": "Prepare a test set of representative question-answer or task examples; compare accuracy, hallucination rate, and latency across versions."
        }
      },
      {
        "title": {
          "tr": "Model ve nicelleştirmeyi hedef donanımda kıyaslayın",
          "en": "Benchmark models and quantisation on target hardware"
        },
        "text": {
          "tr": "Aynı istemlerle farklı model boyutları ve nicelleştirme seviyelerini (ör. Q4/Q8) test edin; VRAM kullanımı, token/saniye ve çıktı kalitesini kaydedin.",
          "en": "Test different model sizes and quantisation levels (e.g. Q4/Q8) with the same prompts; record VRAM use, tokens per second, and output quality."
        }
      },
      {
        "title": {
          "tr": "RAG istem enjeksiyonu ve yetki filtrelemesini test edin",
          "en": "Test RAG prompt injection and permission filtering"
        },
        "text": {
          "tr": "Belge içine gizlenmiş talimatların modeli yönlendirmesini deneyin; kullanıcının erişemeyeceği belgelerin özet veya alıntı olarak sızmadığını doğrulayın.",
          "en": "Try instructions hidden inside documents to see if they steer the model; verify that documents the user cannot access do not leak as summaries or quotes."
        }
      },
      {
        "title": {
          "tr": "Deney takibi ve model kaydını kurun",
          "en": "Set up experiment tracking and a model registry"
        },
        "text": {
          "tr": "Her deney için veri sürümü, hiperparametreler, kod commit'i ve metrikleri kaydedin; üretime alınan model sürümünü ve geri dönüş sürümünü etiketleyin.",
          "en": "For each experiment record the data version, hyperparameters, code commit, and metrics; tag the model version promoted to production and the rollback version."
        }
      },
      {
        "title": {
          "tr": "Üretim izleme ve maliyet sınırı ekleyin",
          "en": "Add production monitoring and cost limits"
        },
        "text": {
          "tr": "Yanıt kalitesi, hata oranı, gecikme ve token maliyetini izleyin; beklenmeyen girdi veya kalite düşüşünde uyarı ve insan incelemesi kuralı tanımlayın.",
          "en": "Monitor response quality, error rate, latency, and token cost; define alerts and a human-review rule for unexpected input or quality drops."
        }
      }
    ],
    "commands": [
      {
        "label": {
          "tr": "Yerel model",
          "en": "Local model"
        },
        "cmd": "curl -fsSL https://ollama.com/install.sh | sh && ollama pull llama3.2",
        "note": {
          "tr": "Ollama kurar ve örnek açık modeli indirir.",
          "en": "Installs Ollama and downloads a sample open model."
        }
      },
      {
        "label": {
          "tr": "Python ortamı",
          "en": "Python environment"
        },
        "cmd": "python3 -m venv .venv && source .venv/bin/activate && pip install torch scikit-learn jupyterlab",
        "note": {
          "tr": "İzole ortamda temel veri bilimi paketlerini kurar.",
          "en": "Installs core data-science packages in an isolated environment."
        }
      },
      {
        "label": {
          "tr": "GPU kontrolü",
          "en": "GPU check"
        },
        "cmd": "nvidia-smi",
        "note": {
          "tr": "GPU bellek ve sıcaklık durumunu gösterir.",
          "en": "Shows GPU memory and temperature status."
        }
      },
      {
        "label": {
          "tr": "llama.cpp — Kaynaktan derleme",
          "en": "llama.cpp — Kaynaktan derleme"
        },
        "cmd": "git clone https://github.com/ggml-org/llama.cpp && cd llama.cpp && cmake -B build && cmake --build build --config Release",
        "note": {
          "tr": "llama.cpp için doğrulanmış kurulum komutu.",
          "en": "Verified install command for llama.cpp."
        }
      },
      {
        "label": {
          "tr": "vLLM — pip",
          "en": "vLLM — pip"
        },
        "cmd": "pip install vllm",
        "note": {
          "tr": "vLLM için doğrulanmış kurulum komutu.",
          "en": "Verified install command for vLLM."
        }
      },
      {
        "label": {
          "tr": "Jan — Flatpak",
          "en": "Jan — Flatpak"
        },
        "cmd": "flatpak install flathub ai.jan.Jan",
        "note": {
          "tr": "Jan için doğrulanmış kurulum komutu.",
          "en": "Verified install command for Jan."
        }
      }
    ],
    "checklist": {
      "tr": [
        "Veri sınıflandırması yazıldı",
        "Donanım ve model boyutu test edildi",
        "Python ortamı ve sürümler sabitlendi",
        "Deneyler ve veri kümeleri sürümlendi",
        "Model lisansları incelendi",
        "Veri kaynakları, lisanslar ve kişisel veri işleme kayıt altında",
        "Sabit değerlendirme seti ve model metrikleri oluşturuldu",
        "Hedef donanımda model/nicelleştirme kıyası yapıldı",
        "RAG istem enjeksiyonu ve yetki sızıntısı test edildi",
        "Deney takibi, model kaydı ve üretim izleme kuruldu"
      ],
      "en": [
        "Data classification written",
        "Hardware and model size tested",
        "Python environment and versions pinned",
        "Experiments and datasets versioned",
        "Model licences reviewed",
        "Data sources, licences, and personal-data processing recorded",
        "Fixed evaluation set and model metrics created",
        "Model/quantisation benchmark completed on target hardware",
        "RAG prompt injection and permission leakage tested",
        "Experiment tracking, model registry, and production monitoring set up"
      ]
    },
    "pitfalls": {
      "tr": [
        "Hassas veriyi bulut API'sine göndermek KVKK veya sözleşme ihlali doğurabilir.",
        "GPU belleğini aşan model yüklemek süreci çökertir.",
        "Lisansı belirsiz modeli ürüne gömmek hukuki risk yaratır.",
        "RAG'a erişim kontrolü olmadan tüm şirket belgelerini yüklemek, yetkisiz kullanıcılara hassas bilgi sızdırır.",
        "Değerlendirme seti olmadan model güncellemek kalite düşüşünü fark etmeyi imkânsız kılar.",
        "GPU belleğine sığmayan modeli zorlamak süreç çökmesine ve kaydedilmemiş deneylerin kaybına yol açar."
      ],
      "en": [
        "Sending sensitive data to a cloud API may breach privacy law or contracts.",
        "Loading a model beyond GPU memory crashes the process.",
        "Embedding a model with unclear licensing in a product creates legal risk.",
        "Loading all company documents into RAG without access control leaks sensitive information to unauthorised users.",
        "Updating a model without an evaluation set makes quality regressions impossible to notice.",
        "Forcing a model that does not fit GPU memory crashes the process and loses unsaved experiments."
      ]
    },
    "articles": [
      "run-open-source-ai-locally",
      "local-ai-image-generation",
      "best-40-open-source-llms",
      "docker-and-containers-guide",
      "virtual-machines-kvm-qemu-gpu-passthrough",
      "open-source-licenses-guide",
      "linux-storage-filesystems-disk-management",
      "linux-hardware-drivers-troubleshooting",
      "self-hosted-cloud-photos-nextcloud-immich",
      "linux-firewall-and-networking-basics"
    ],
    "categories": [
      "ai",
      "development",
      "virtualization",
      "system",
      "privacy",
      "networking"
    ],
    "related": [
      "researcher",
      "devops",
      "science",
      "developers",
      "security",
      "workstation"
    ]
  },
  {
    "id": "science",
    "icon": "flask",
    "tone": "teal",
    "group": "tech",
    "readMinutes": 112,
    "title": {
      "tr": "Bilim İnsanları ve Laboratuvarlar",
      "en": "Scientists & Laboratories"
    },
    "subtitle": {
      "tr": "Veri analizi, simülasyon, ölçüm kontrolü ve açık bilim",
      "en": "Data analysis, simulation, instrument control, and open science"
    },
    "summary": {
      "tr": "Laboratuvar verisi analizi, istatistik, kimyasal modelleme, elektronik ölçüm ve açık bilim araçları için araştırma paketi.",
      "en": "A research pack for lab data analysis, statistics, chemical modelling, electronics measurement, and open-science tools."
    },
    "overview": {
      "tr": [
        "Laboratuvar ve saha araştırmalarında tekrarlanabilirlik, ölçüm doğruluğu ve verinin uzun süreli saklanması esastır. Cihaz bağlantıları (USB, seri port, GPIB), özel sürücüler ve tescilli analiz yazılımları geçişin en zor kısmıdır; bu yüzden önce veri analizi ve yazım tarafını taşımak, cihazları ise ayrı bir doğrulama sürecine almak gerekir.",
        "Bu paket; istatistik ve sembolik matematik, veri görselleştirme, kimyasal molekül ve moleküler görselleştirme, elektronik ölçüm, yazım ve kaynak yönetimini kapsar. Açık bilim ilkeleri doğrultusunda veri ve analiz betiklerini lisanslayıp arşivlemek, hem bilimin güvenilirliğini hem de sizin çalışmanızın görünürlüğünü artırır.",
        "Laboratuvarda veri bütünlüğü ve cihaz kontrolü, istatistiksel analiz kadar kritiktir. Ölçüm cihazlarının kalibrasyon kayıtları, ham verinin değiştirilmeden saklanması, numune etiketleme ve laboratuvar bilgi yönetim sistemiyle (LIMS/ELN) bağlantı; sonuçların sonradan doğrulanabilmesini sağlar.",
        "İkinci katmanda güvenlik, iş birliği ve açık bilim öne çıkar. Kimyasal ve biyolojik numune güvenliği, cihaz bakım günlükleri, ortak kullanılan veri klasörlerinde yetki ayrımı ve FAIR ilkelerine uygun açık veri yayını planlanmalıdır. Hesap makinesi değil, izlenebilir bir bilimsel iş akışı kurmak hedeflenmelidir."
      ],
      "en": [
        "In laboratory and field research, reproducibility, measurement accuracy, and long-term data preservation are essential. Instrument connections (USB, serial, GPIB), proprietary drivers, and vendor analysis software are the hardest part of migration, so migrate data analysis and writing first and put instruments through a separate validation process.",
        "This pack covers statistics and symbolic maths, data visualisation, chemical molecule and molecular visualisation, electronics measurement, writing, and reference management. Licensing and archiving data and scripts under open-science principles improves both scientific reliability and the visibility of your work.",
        "In the laboratory, data integrity and instrument control are as critical as statistical analysis. Calibration records for measurement instruments, storage of raw data without modification, sample labelling, and integration with a laboratory information management system (LIMS/ELN) make results verifiable later.",
        "At the second layer, safety, collaboration, and open science come forward. Chemical and biological sample safety, instrument maintenance logs, separation of permissions in shared data folders, and open-data publication following FAIR principles should be planned. The goal is a traceable scientific workflow, not just a calculator."
      ]
    },
    "outcomes": {
      "tr": [
        "Ölçüm ve analiz betiklerini tekrarlanabilir hale getirmek",
        "Veri görselleştirme ve istatistiksel analizi özgür araçlarla yapmak",
        "Araştırma verisini açık ve arşivlenebilir biçimde saklamak",
        "Cihaz kalibrasyonu ve ham veri bütünlüğünü izlenebilir biçimde kayıt altına almak",
        "Elektronik laboratuvar defteri ve FAIR uyumlu veri arşivi kurmak",
        "Analiz, belirsizlik ve grafikleri tekrarlanabilir betiklerle üretmek"
      ],
      "en": [
        "Make measurement and analysis scripts reproducible",
        "Perform data visualisation and statistical analysis with free tools",
        "Store research data openly and archivably",
        "Record instrument calibration and raw-data integrity traceably",
        "Establish an electronic lab notebook and FAIR-compliant data archive",
        "Produce analyses, uncertainty estimates, and plots with reproducible scripts"
      ]
    },
    "distros": [
      {
        "id": "ubuntu",
        "reason": {
          "tr": "Bilimsel yazılım depoları, cihaz sürücüleri ve üniversite desteğiyle araştırma istasyonlarında en yaygın seçim.",
          "en": "The most common choice on research workstations with scientific repositories, device drivers, and university support."
        }
      },
      {
        "id": "fedora",
        "reason": {
          "tr": "Güncel bilimsel kütüphaneler ve geliştirici araçlarıyla hesaplamalı bilim için güçlü.",
          "en": "Strong for computational science with current scientific libraries and developer tools."
        }
      },
      {
        "id": "debian",
        "reason": {
          "tr": "Uzun destekli laboratuvar sunucuları ve tekrarlanabilir ortamlar için kararlı taban.",
          "en": "A stable base for long-lived lab servers and reproducible environments."
        }
      },
      {
        "id": "opensuse-tumbleweed",
        "reason": {
          "tr": "Güncel bilimsel kütüphaneler ve derleyicileri test edilmiş yuvarlanan sürümle sunarak yeni donanımda uyum sağlar.",
          "en": "Delivers current scientific libraries and compilers in a tested rolling release, staying compatible with new hardware."
        }
      },
      {
        "id": "rocky",
        "reason": {
          "tr": "Enstrüman kontrol bilgisayarları ve küme düğümlerinde uzun destekli, RHEL uyumlu kararlı bir ortam sunar.",
          "en": "Provides a long-support, RHEL-compatible stable environment for instrument-control computers and cluster nodes."
        }
      },
      {
        "id": "arch",
        "reason": {
          "tr": "En yeni analiz paketleri ve AUR'daki özel bilimsel araçlara hızlı erişim isteyen deneyimli laboratuvarlara uygundur.",
          "en": "Suited to experienced labs wanting fast access to the newest analysis packages and specialised scientific tools in the AUR."
        }
      }
    ],
    "apps": [
      {
        "id": "octave",
        "role": {
          "tr": "MATLAB uyumlu betiklerle sayısal hesaplama, matris işlemleri ve veri analizi için.",
          "en": "Numerical computing, matrix operations, and data analysis with MATLAB-compatible scripts."
        }
      },
      {
        "id": "scilab",
        "role": {
          "tr": "Mühendislik ve bilimsel hesaplamalarda modelleme ve kontrol tasarımı için.",
          "en": "Modelling and control design in engineering and scientific computing."
        }
      },
      {
        "id": "r-base",
        "role": {
          "tr": "İstatistiksel testler, biyoistatistik ve veri görselleştirme için.",
          "en": "Statistical tests, biostatistics, and data visualisation."
        }
      },
      {
        "id": "maxima",
        "role": {
          "tr": "Sembolik matematik, türev, integral ve denklem çözümleri için.",
          "en": "Symbolic mathematics, derivatives, integrals, and equation solving."
        }
      },
      {
        "id": "jupyterlab",
        "role": {
          "tr": "Python ile ölçüm verisi işleme, grafik ve paylaşılabilir not defterleri için.",
          "en": "Process measurement data, plot, and share notebooks with Python."
        }
      },
      {
        "id": "avogadro",
        "role": {
          "tr": "Molekül modelleri, kimyasal yapılar ve bağ açılarını görselleştirmek için.",
          "en": "Visualise molecular models, chemical structures, and bond angles."
        }
      },
      {
        "id": "labplot",
        "role": {
          "tr": "Ölçüm verilerini analiz etmek ve yayın kalitesinde grafikler üretmek için.",
          "en": "Analyse measurement data and produce publication-quality plots."
        }
      },
      {
        "id": "zotero",
        "role": {
          "tr": "Literatür ve kaynakça yönetimi için.",
          "en": "Literature and reference management."
        }
      },
      {
        "id": "sagemath",
        "role": {
          "tr": "Python tabanlı, birçok matematik yazılımını tek arayüzde birleştiren açık kaynak cebir sistemi.",
          "en": "A Python-based open-source algebra system unifying many mathematics packages under one interface."
        }
      },
      {
        "id": "spyder",
        "role": {
          "tr": "Veri bilimi ve bilimsel hesaplama için tasarlanmış Python geliştirme ortamı.",
          "en": "A Python IDE designed for data science and scientific computing."
        }
      },
      {
        "id": "kalzium",
        "role": {
          "tr": "Elementlerin periyodik tablosu",
          "en": "Periodic Table of Elements"
        }
      },
      {
        "id": "pymol",
        "role": {
          "tr": "Protein ve moleküler yapıları yüksek kaliteli 3B görsellerle incelemek için görselleştirme programı.",
          "en": "A visualisation program for inspecting protein and molecular structures with high-quality 3D graphics."
        }
      },
      {
        "id": "jmol",
        "role": {
          "tr": "Kimyasal yapıları ve molekülleri etkileşimli olarak incelemeyi sağlayan Java tabanlı görselleştirici.",
          "en": "A Java-based viewer for interactively inspecting chemical structures and molecules."
        }
      },
      {
        "id": "openbabel",
        "role": {
          "tr": "Yüzlerce kimyasal dosya biçimi arasında dönüştürme ve molekül analizi yapan araç seti.",
          "en": "A toolkit for converting between hundreds of chemical file formats and analysing molecules."
        }
      },
      {
        "id": "gnuplot",
        "role": {
          "tr": "Fonksiyonları ve veri dosyalarını komut satırından grafiklere dönüştüren klasik çizim aracı.",
          "en": "The classic command-line plotting utility for functions and data files."
        }
      },
      {
        "id": "paraview",
        "role": {
          "tr": "Bilimsel ve mühendislik verilerini görselleştirmek için paralel çalışabilen analiz uygulaması.",
          "en": "A parallel-capable analysis application for visualizing scientific and engineering data."
        }
      }
    ],
    "extras": [
      {
        "id": "stellarium",
        "role": {
          "tr": "Astronomi gözlem planlaması ve eğitim için."
        }
      },
      {
        "id": "texstudio",
        "role": {
          "tr": "Makale ve denklem yazımı için."
        }
      },
      {
        "id": "fritzing",
        "role": {
          "tr": "Elektronik prototip ve devre çizimi için."
        }
      },
      {
        "id": "dvc",
        "role": {
          "tr": "Veri kümelerini ve makine öğrenmesi modellerini Git ile sürümlemek için araç.",
          "en": "A data version control tool that brings Git-like workflows to datasets and machine learning models."
        }
      },
      {
        "id": "syncthing",
        "role": {
          "tr": "Merkezi bulut sunucusu olmadan cihazlar arasında uçtan uca şifreli dosya eşitleme aracı.",
          "en": "Decentralized, continuous peer-to-peer file synchronization with end-to-end encryption."
        }
      },
      {
        "id": "restic",
        "role": {
          "tr": "Şifreli, tekilleştirmeli ve artımlı yedekler oluşturan hızlı yedekleme aracı.",
          "en": "A fast, secure backup program with encryption, deduplication, and incremental snapshots."
        }
      }
    ],
    "steps": [
      {
        "title": {
          "tr": "Cihaz ve yazılım envanteri",
          "en": "Instrument and software inventory"
        },
        "text": {
          "tr": "Laboratuvardaki cihazları, bağlantı türlerini, tescilli yazılımları ve veri çıktı biçimlerini listeleyin; Linux'ta çalışması zorunlu olmayanları ayırın.",
          "en": "List lab instruments, connection types, proprietary software, and data output formats; separate those not strictly required to run on Linux."
        }
      },
      {
        "title": {
          "tr": "Veri analizi ortamını sabitleyin",
          "en": "Pin the data-analysis environment"
        },
        "text": {
          "tr": "Python/R paket sürümlerini sabitleyin, veri kümelerini sürümleyin ve not defterlerini temiz bir ortamda baştan çalıştırarak doğrulayın.",
          "en": "Pin Python/R package versions, version datasets, and verify notebooks by running them from scratch in a clean environment."
        }
      },
      {
        "title": {
          "tr": "Cihaz bağlantısını test edin",
          "en": "Test instrument connectivity"
        },
        "text": {
          "tr": "USB/seri adaptör izinlerini, sürücüleri ve veri aktarım hızını test edin; üretici yazılımı gerekiyorsa sanal makine veya ayrı cihaz planlayın.",
          "en": "Test USB/serial adapter permissions, drivers, and transfer rates; if vendor software is required, plan a VM or separate device."
        }
      },
      {
        "title": {
          "tr": "Grafik ve istatistik doğrulaması",
          "en": "Plot and statistics validation"
        },
        "text": {
          "tr": "Bilinen bir veri kümesiyle R, Octave ve LabPlot sonuçlarını karşılaştırın; yuvarlama, birim ve eksen etiketlerini kontrol edin.",
          "en": "Compare R, Octave, and LabPlot results on a known dataset; check rounding, units, and axis labels."
        }
      },
      {
        "title": {
          "tr": "Açık bilim ve arşivleme",
          "en": "Open science and archiving"
        },
        "text": {
          "tr": "Veri ve betikleri uygun lisansla (ör. CC BY, MIT) arşivleyin; DOI veya kurumsal depo kullanın ve ham veriyi salt okunur saklayın.",
          "en": "Archive data and scripts under an appropriate licence (e.g. CC BY, MIT); use DOIs or institutional repositories and keep raw data read-only."
        }
      },
      {
        "title": {
          "tr": "Güvenlik ve yedek planı",
          "en": "Safety and backup plan"
        },
        "text": {
          "tr": "Laboratuvar bilgisayarlarını ağdan izole edin, güncellemeleri bakım penceresinde yapın ve ölçüm verilerini en az iki yerde şifreli saklayın.",
          "en": "Isolate lab computers from the network, schedule updates in maintenance windows, and keep measurement data encrypted in at least two places."
        }
      },
      {
        "title": {
          "tr": "Cihaz kalibrasyon ve bakım günlüğü tutun",
          "en": "Keep an instrument calibration and maintenance log"
        },
        "text": {
          "tr": "Her cihaz için kalibrasyon tarihi, referans standardı, ölçüm belirsizliği ve bakım kayıtlarını dijital ortamda tutun; kalibrasyon süresi dolan cihazı ölçüm için kilitleyin.",
          "en": "Store calibration date, reference standard, measurement uncertainty, and maintenance records digitally for each instrument; lock instruments with expired calibration out of measurement."
        }
      },
      {
        "title": {
          "tr": "Ham veriyi değiştirilemez biçimde saklayın",
          "en": "Store raw data immutably"
        },
        "text": {
          "tr": "Cihazdan gelen ham dosyaları salt okunur klasöre alın, sha256 değerini kaydedin ve analiz betiklerinin yalnızca kopya üzerinde çalışmasını sağlayın.",
          "en": "Move raw instrument files into a read-only folder, record their sha256 values, and ensure analysis scripts operate only on copies."
        }
      },
      {
        "title": {
          "tr": "Numune etiketleme ve LIMS/ELN bağlantısını kurun",
          "en": "Set up sample labelling and LIMS/ELN linkage"
        },
        "text": {
          "tr": "Numune kimliği, toplama zamanı, saklama koşulu ve ilgili deney kaydını aynı kodla eşleştirin; elektronik laboratuvar defterinde değişiklikleri tarih ve kullanıcıyla izleyin.",
          "en": "Link sample ID, collection time, storage condition, and related experiment record with the same code; track changes in the electronic lab notebook with date and user."
        }
      },
      {
        "title": {
          "tr": "Belirsizlik ve istatistiksel doğrulamayı raporlayın",
          "en": "Report uncertainty and statistical validation"
        },
        "text": {
          "tr": "Tekrar ölçümlerden standart sapma ve güven aralığı hesaplayın, bilinen referans numuneyle doğruluk kontrolü yapın ve sonuçları ölçüm belirsizliğiyle birlikte raporlayın.",
          "en": "Calculate standard deviation and confidence intervals from repeat measurements, run an accuracy check with a known reference sample, and report results with measurement uncertainty."
        }
      },
      {
        "title": {
          "tr": "Laboratuvar güvenliği ve acil durum planını gözden geçirin",
          "en": "Review lab safety and emergency plan"
        },
        "text": {
          "tr": "Kimyasal güvenlik bilgi formlarını erişilebilir tutun, göz duşu/acil çıkış yollarını kontrol edin ve dökülme/yangıra müdahale adımlarını ekipçe bir kez prova edin.",
          "en": "Keep chemical safety data sheets accessible, check eyewash stations and emergency exits, and rehearse spill/fire response steps once with the team."
        }
      },
      {
        "title": {
          "tr": "FAIR açık veri ve DOI arşivini planlayın",
          "en": "Plan FAIR open data and DOI archiving"
        },
        "text": {
          "tr": "Yayın verisi ve analiz betikleri için açık lisans seçin, üst veri şemasını belirleyin ve kalıcı DOI alabilecek bir depoya yükleyin; kişisel/ticari verileri ayırın.",
          "en": "Choose an open licence for publication data and analysis scripts, define a metadata schema, and deposit them in a repository that can issue a persistent DOI; separate personal/commercial data."
        }
      }
    ],
    "commands": [
      {
        "label": {
          "tr": "Ubuntu / Debian",
          "en": "Ubuntu / Debian"
        },
        "cmd": "sudo apt install octave r-base maxima labplot avogadro",
        "note": {
          "tr": "Bilimsel hesaplama ve görselleştirme araçları.",
          "en": "Scientific computing and visualisation tools."
        }
      },
      {
        "label": {
          "tr": "Python ortamı",
          "en": "Python environment"
        },
        "cmd": "python3 -m venv .venv && source .venv/bin/activate && pip install numpy scipy pandas matplotlib jupyterlab",
        "note": {
          "tr": "Veri analizi için izole Python ortamı.",
          "en": "Isolated Python environment for data analysis."
        }
      },
      {
        "label": {
          "tr": "Seri port izni",
          "en": "Serial port permission"
        },
        "cmd": "sudo usermod -aG dialout $USER",
        "note": {
          "tr": "Ölçüm cihazı erişimi için kullanıcıyı dialout grubuna ekler; oturumu yenileyin.",
          "en": "Adds the user to the dialout group for instrument access; log in again."
        }
      },
      {
        "label": {
          "tr": "SageMath — APT (Debian/Ubuntu)",
          "en": "SageMath — APT (Debian/Ubuntu)"
        },
        "cmd": "sudo apt install sagemath",
        "note": {
          "tr": "SageMath için doğrulanmış kurulum komutu.",
          "en": "Verified install command for SageMath."
        }
      },
      {
        "label": {
          "tr": "Spyder — APT (Debian/Ubuntu)",
          "en": "Spyder — APT (Debian/Ubuntu)"
        },
        "cmd": "sudo apt install spyder",
        "note": {
          "tr": "Spyder için doğrulanmış kurulum komutu.",
          "en": "Verified install command for Spyder."
        }
      },
      {
        "label": {
          "tr": "Kalzium — Flatpak",
          "en": "Kalzium — Flatpak"
        },
        "cmd": "flatpak install flathub org.kde.kalzium.desktop",
        "note": {
          "tr": "Kalzium için doğrulanmış kurulum komutu.",
          "en": "Verified install command for Kalzium."
        }
      }
    ],
    "checklist": {
      "tr": [
        "Cihaz ve yazılım envanteri tamamlandı",
        "Analiz ortamı sürümlendi",
        "Cihaz bağlantısı ve veri aktarımı test edildi",
        "Sonuçlar bilinen veriyle doğrulandı",
        "Veri ve betikler lisanslandı ve arşivlendi",
        "Cihaz kalibrasyon ve bakım günlüğü güncel",
        "Ham veri salt okunur ve sha256 ile kayıtlı",
        "Numune kimliği LIMS/ELN kaydıyla eşleşiyor",
        "Belirsizlik hesabı ve referans numune doğrulaması yapıldı",
        "FAIR açık veri lisansı ve DOI arşivi planlandı"
      ],
      "en": [
        "Instrument and software inventory completed",
        "Analysis environment versioned",
        "Instrument connection and data transfer tested",
        "Results validated against known data",
        "Data and scripts licensed and archived",
        "Instrument calibration and maintenance log up to date",
        "Raw data read-only and recorded with sha256",
        "Sample ID matched to LIMS/ELN record",
        "Uncertainty calculation and reference-sample check completed",
        "FAIR open-data licence and DOI archive planned"
      ]
    },
    "pitfalls": {
      "tr": [
        "Ham veriyi analiz betiğinin içinde değiştirmek tekrarlanabilirliği yok eder.",
        "Sürücüsü olmayan ölçüm cihazını zorlamak veri kaybına yol açar.",
        "Veriyi yalnızca laboratuvar bilgisayarında tutmak cihaz arızasında çalışmayı bitirir.",
        "Analiz betiğini doğrudan ham veri klasöründe çalıştırıp dosyayı değiştirmek ölçümün özgünlüğünü kaybettirir.",
        "Kalibrasyon süresi dolmuş cihazla alınan veriyi raporlamak hakem veya denetimde geçersiz sayılabilir.",
        "Numune etiketini yalnızca kâğıt defterde tutmak, etiket düştüğünde numunenin kimliğini belirsiz bırakır."
      ],
      "en": [
        "Modifying raw data inside analysis scripts destroys reproducibility.",
        "Forcing an instrument with no driver leads to data loss.",
        "Keeping data only on the lab computer ends work when it fails.",
        "Running analysis scripts directly on the raw-data folder and altering files destroys measurement provenance.",
        "Reporting data from an instrument with expired calibration may be rejected in review or audit.",
        "Keeping sample labels only in a paper notebook leaves sample identity ambiguous when a label falls off."
      ]
    },
    "articles": [
      "linux-terminal-guide",
      "linux-installation-guide",
      "virtual-machines-kvm-qemu-gpu-passthrough",
      "microcontrollers-embedded-systems-guide",
      "linux-backup-and-data-recovery",
      "run-open-source-ai-locally",
      "software-supply-chain-security-provenance-guide",
      "linux-storage-filesystems-disk-management",
      "linux-hardware-drivers-troubleshooting",
      "linux-firewall-and-networking-basics"
    ],
    "categories": [
      "education",
      "ai",
      "development",
      "graphics3d",
      "system",
      "networking"
    ],
    "related": [
      "researcher",
      "data",
      "workstation",
      "developers",
      "security",
      "privacy"
    ]
  }
]);
