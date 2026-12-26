window.LP = window.LP || {};
LP.pages = LP.pages || {};

LP.pages.rominstall = (function () {
  "use strict";

  var SITE_ARTICLES = {
    install: "custom-rom-installation-guide",
    root: "custom-rom-root-customization-guide",
    phone: "free-your-phone-android-guide",
    privacy: "privacy-and-security-guide",
    backup: "linux-backup-and-data-recovery"
  };

  var G = null;
  var observer = null;

  function helpers() {
    if (!G) G = LP.data.rg;
    return G;
  }

  function isTr() {
    return LP.i18n.lang === "tr";
  }

  function tt(tr, en) {
    return isTr() ? tr : en;
  }

  function pick(value) {
    return LP.ui.pick(value);
  }

  function href(page, id) {
    return LP.routes.href(page, id, LP.i18n.lang);
  }

  function articleHref(id) {
    return LP.routes.href("article", id, LP.i18n.lang);
  }

  function currentRom() {
    return LP.data.mobileRom(LP.param("id"));
  }

  function currentGuide() {
    return LP.data.romGuide(LP.param("id"));
  }

  function guideTitle(rom) {
    return tt(rom.name + " Kurulum Rehberi", rom.name + " Installation Guide");
  }

  function gmsLabel(rom) {
    var names = {
      none: "gmsNone",
      sandboxed: "gmsSandboxed",
      microg: "gmsMicrog",
      gapps: "gmsGapps",
      optional: "gmsOptional",
      vanilla: "gmsVanilla"
    };
    return LP.i18n.t("mobile.common." + (names[rom.gms] || "gmsVanilla"));
  }

  function statusLabel(rom) {
    return rom.status === "discontinued"
      ? tt("Arşiv", "Archived")
      : tt("Aktif", "Active");
  }

  function ltr(tr, en) {
    return { tr: tr, en: en };
  }

  function resolveSectionLinks(sections) {
    sections.forEach(function (section) {
      (section.blocks || []).forEach(function (block) {
        (block.items || []).forEach(function (item) {
          if (item && item.page) {
            item.href = LP.routes.href(item.page, item.id || null, LP.i18n.lang);
          }
        });
        (block.actions || []).forEach(function (item) {
          if (item && item.page) {
            item.href = LP.routes.href(item.page, item.id || null, LP.i18n.lang);
          }
        });
      });
    });
  }

  function buildPrep(rom, guide) {
    var rg = helpers();
    var blocks = [];
    blocks.push(
      rg.p(
        "Bu rehber " +
          rom.name +
          " ROM'unu resmi desteklenen bir telefona kurmak için hazırlanmıştır. Önerilen yöntem: " +
          pick(guide.method) +
          ". Tahmini süre: " +
          pick(guide.time) +
          ". Gereksinimler: " +
          pick(guide.requirements) +
          ".",
        "This guide walks through installing " +
          rom.name +
          " on an officially supported phone. Recommended method: " +
          pick(guide.method) +
          ". Estimated time: " +
          pick(guide.time) +
          ". Requirements: " +
          pick(guide.requirements) +
          "."
      )
    );
    blocks.push(
      rg.callout(
        "warn",
        "Kurulumdan önce okuyun",
        "Read before you start",
        pick(rom.warning) + (guide.prepNote ? " " + pick(guide.prepNote) : ""),
        pick(rom.warning) + (guide.prepNote ? " " + pick(guide.prepNote) : "")
      )
    );
    var checks = [
      [
        "Telefonun tam modelini ve codename'ini doğruladın; indirdiğin dosyalar bu codename'e ait.",
        "You have verified the exact phone model and codename, and the downloaded files match that codename."
      ],
      [
        "Tüm önemli verilerin (fotoğraf, kişi, 2FA, mesajlar, eSIM) harici yedeği alındı.",
        "All important data (photos, contacts, 2FA, messages, eSIM) has been backed up externally."
      ],
      [
        "Pil en az %60 dolu ve kurulum sırasında şarj adaptörü takılı.",
        "Battery is at least 60% and the charger is connected during the process."
      ],
      [
        "Bilgisayarda ADB ve fastboot (platform-tools) kurulu, orijinal USB kablo hazır.",
        "ADB and fastboot (platform-tools) are installed on the computer and the original USB cable is ready."
      ],
      [
        "Google, Xiaomi veya marka hesabından çıkış yapıldı; ekran kilidi, PIN ve parmak izi kaldırıldı.",
        "Google, Xiaomi or brand accounts are signed out; screen lock, PIN and fingerprints are removed."
      ],
      [
        "Cihazın mevcut stok yazılım/firmware sürümü resmi kurulum gereksinimleriyle eşleşiyor.",
        "The current stock firmware version matches the official installation requirements."
      ]
    ];
    (guide.prep || []).forEach(function (item) {
      checks.push([pick(item), pick(item)]);
    });
    blocks.push({
      type: "checklist",
      items: checks.map(function (item) {
        return tt(item[0], item[1]);
      })
    });
    blocks.push(
      rg.links(
        "Bu rehberi tamamlayan yazılar",
        "Guides that complement this page",
        [
          rg.pageLink(
            "Detaylı Custom ROM kurma rehberi",
            "Detailed custom ROM installation guide",
            "article",
            SITE_ARTICLES.install,
            "Önyükleyici, recovery, sideload ve tüm ROM'lar için ortak kurulum mantığı.",
            "Bootloader, recovery, sideload and the shared installation logic across every ROM."
          ),
          rg.pageLink(
            "Custom ROM ve Root ile telefon özelleştirme",
            "Customising your phone with custom ROMs and root",
            "article",
            SITE_ARTICLES.root,
            "Kurulumdan sonra Magisk, KernelSU, modüller ve ince ayarlar.",
            "Magisk, KernelSU, modules and fine-tuning after installation."
          ),
          rg.pageLink(
            "Telefonunu özgürleştir rehberi",
            "Free your phone guide",
            "article",
            SITE_ARTICLES.phone,
            "ROM, GSI, TWRP ve uyumlu telefonlar hakkında geniş arka plan.",
            "Wider background on ROMs, GSIs, TWRP and compatible phones."
          )
        ]
      )
    );
    return rg.section("hazirlik", "shield-check", "Kurulumdan önce hazırlık", "Preparation before installation", blocks);
  }

  function buildCompatibility(rom, guide) {
    var rg = helpers();
    var official = LP.data.mobileDevicesForRom(rom.id, "official");
    var unofficial = LP.data.mobileDevicesForRom(rom.id, "unofficial");
    var total = official.length + unofficial.length;
    var blocks = [];
    blocks.push(
      rg.p(
        "PickFOSS kayıtlarında " +
          rom.name +
          " için " +
          official.length +
          " resmi ve " +
          unofficial.length +
          " resmi olmayan desteklenen cihaz bulunuyor. Kurulumdan önce cihazının resmi destek listesinde ve doğru bölge/firmware sürümünde olduğundan emin ol." +
          (official.length
            ? " Resmi desteklenen modellerden bazıları: " +
              official
                .slice(0, 8)
                .map(function (d) {
                  return d.name;
                })
                .join(", ") +
              "."
            : ""),
        "PickFOSS records " +
          official.length +
          " officially and " +
          unofficial.length +
          " unofficially supported devices for " +
          rom.name +
          ". Before installing, confirm that your phone is on the official support list and matches the required region and firmware version." +
          (official.length
            ? " Some officially supported models include: " +
              official
                .slice(0, 8)
                .map(function (d) {
                  return d.name;
                })
                .join(", ") +
              "."
            : "")
      )
    );
    blocks.push(
      rg.table(
        ["Özellik", "Değer"],
        ["Item", "Value"],
        [
          ["Sürüm", "Android " + rom.android + " (" + rom.versionLabel + ")"],
          ["Taban", pick(rom.base)],
          ["Google servisleri", gmsLabel(rom)],
          [
            "Yeniden kilitleme",
            rom.relock ? tt("Destekli", "Supported") : tt("Genellikle desteklenmiyor", "Usually not supported")
          ],
          ["Durum", statusLabel(rom)],
          ["Kayıtlı cihaz", String(total)]
        ],
        [
          ["Version", "Android " + rom.android + " (" + rom.versionLabel + ")"],
          ["Base", pick(rom.base)],
          ["Google services", gmsLabel(rom)],
          [
            "Bootloader relock",
            rom.relock ? "Supported" : "Usually not supported"
          ],
          ["Status", statusLabel(rom)],
          ["Recorded devices", String(total)]
        ]
      )
    );
    blocks.push(
      rg.code(
        "Cihaz kimliğini ve mevcut yazılımı doğrula",
        "Check device identity and current software",
        "# Enable USB debugging, then connect the phone and list devices\nadb devices\n\n# Confirm the exact codename and Android version\nadb shell getprop ro.product.device\nadb shell getprop ro.build.version.release\n\n# Check the active slot and Treble support (useful for A/B and GSI notes)\nadb shell getprop ro.boot.slot_suffix\nadb shell getprop ro.treble.enabled",
        "ro.product.device çıktısı indirdiğin ROM dosyasının codename'iyle birebir aynı olmalı. Bölgesel modeller (Global, Çin, Hindistan) farklı codename veya firmware isteyebilir.",
        "The ro.product.device output must exactly match the codename of the ROM files you downloaded. Regional models (Global, China, India) may use different codenames or firmware."
      )
    );
    if (unofficial.length) {
      blocks.push(
        rg.callout(
          "info",
          "Resmi olmayan derlemeler",
          "Unofficial builds",
          "Resmi olmayan derlemeler topluluk tarafından sağlanır; imza, güncelleme ve güvenlik yamaları resmi derlemelerle aynı olmayabilir. Kaynağını ve geliştiricisini doğrulamadan kurma.",
          "Unofficial builds are community-provided; signatures, updates and security patches may differ from official builds. Do not install them without verifying the source and maintainer."
        )
      );
    }
    blocks.push(
      rg.links("Cihaz desteği", "Device support", [
        rg.pageLink(
          rom.name + " ROM sayfası",
          rom.name + " ROM page",
          "mobilerom",
          rom.id,
          "Sürüm, ekran görüntüleri, artılar-eksiler ve desteklenen cihaz listesi.",
          "Version, screenshots, pros and cons and the supported device list."
        ),
        rg.pageLink(
          "Desteklenen tüm telefonlar",
          "All supported phones",
          "mobiledevices",
          null,
          "Marka, ROM desteği ve çıkış yılına göre filtreleyin.",
          "Filter by brand, ROM support and release year."
        )
      ])
    );
    return rg.section("uyumluluk", "smartphone", "Cihaz uyumluluğu ve sürüm", "Device compatibility and release", blocks);
  }

  function buildDownload(rom, guide) {
    var rg = helpers();
    var blocks = [];
    blocks.push(
      rg.p(
        "ROM dosyalarını yalnızca resmi indirme sayfasından al. " +
          pick(guide.download) +
          " İndirme sayfasında cihazına ait codename'i seçtiğinden ve dosyaların güncel sürümle eşleştiğinden emin ol.",
        "Download ROM files only from the official download page. " +
          pick(guide.download) +
          " Confirm that you selected your device codename on the download page and that the files match the current release."
      )
    );
    var hint = guide.fileHint || "<rom-zip>.zip recovery.img";
    blocks.push(
      rg.code(
        "İndirilen dosyaların bütünlüğünü doğrula",
        "Verify the integrity of downloaded files",
        "# Compare each file with the official checksum or signature\nsha256sum " +
          hint +
          "\n\n# Verify a SHA-256 file when the project publishes one\nsha256sum -c checksums.sha256",
        "Çıkan özetleri resmi indirme sayfasındaki veya imza dosyasındaki değerlerle karşılaştır. Eşleşmeyen dosyayı kullanma; bozuk bir imaj kurulumda hata verir.",
        "Compare the output with the values on the official download page or signature file. Do not use a file that does not match; a corrupted image causes installation failures."
      )
    );
    blocks.push(
      rg.callout(
        "warn",
        "Üçüncü taraf sitelerden indirmeyin",
        "Do not download from third-party sites",
        "Özelleştirilmiş, reklam eklenmiş veya eski imajlar cihazı tuğlalaştırabilir ya da güvenlik açığı bırakabilir. Yalnızca projenin kendi sitesini, resmi deposunu ve resmi topluluk kanallarını kullan.",
        "Modified, ad-injected or outdated images can brick the device or leave security holes. Use only the project's own site, official repository and official community channels."
      )
    );
    var items = [];
    items.push(
      rg.link(
        rom.name + " resmi indirme sayfası",
        rom.name + " official download page",
        rom.download || rom.website,
        "Cihaz ve sürüm seçimi.",
        "Device and release selection.",
        true
      )
    );
    if (rom.docs) {
      items.push(rg.link("Resmi belgeler", "Official documentation", rom.docs, "Kurulum ve sürüm notları.", "Installation and release notes.", true));
    }
    if (rom.source) {
      items.push(rg.link("Kaynak kodu", "Source code", rom.source, "Projenin resmi deposu.", "The project's official repository.", true));
    }
    if (rom.community) {
      items.push(rg.link("Topluluk", "Community", rom.community, "Destek ve sürüm duyuruları.", "Support and release announcements.", true));
    }
    blocks.push(rg.links("Resmi bağlantılar", "Official links", items));
    return rg.section("indirme", "download", "İndirme ve doğrulama", "Download and verification", blocks);
  }

  function buildUnlock(rom, guide) {
    var rg = helpers();
    var blocks = [];
    blocks.push(
      rg.p(
        "Özel ROM kurulumunun ilk şartı önyükleyici kilidini açmaktır. " +
          pick(guide.unlock) +
          " Kilidi açmak genellikle tüm verileri siler, bazı üreticilerde garantiyi etkiler ve bankacılık/DRM uygulamalarında cihaz bütünlüğü uyarılarına yol açar.",
        "The first requirement for installing a custom ROM is unlocking the bootloader. " +
          pick(guide.unlock) +
          " Unlocking usually erases all data, may affect the warranty on some brands, and triggers device integrity warnings in banking and DRM apps."
      )
    );
    blocks.push(
      rg.code(
        "Bilgisayara ADB ve fastboot araçlarını kur",
        "Install ADB and fastboot tools on the computer",
        "# Debian / Ubuntu / Linux Mint\nsudo apt install android-tools-adb android-tools-fastboot\n\n# Fedora\nsudo dnf install android-tools\n\n# Arch Linux\nsudo pacman -S android-tools\n\n# macOS (Homebrew)\nbrew install --cask android-platform-tools\n\n# Verify the installed versions\nadb version\nfastboot --version",
        "Windows'ta Google'ın Android Developer sitesindeki platform-tools zip dosyasını indirip klasöre çıkarın ve komut istemini o klasörde açın. Linux'ta cihazın USB üretici kimliği için udev kuralları gerekebilir.",
        "On Windows download the platform-tools zip from Google's Android Developer site, extract it and open a terminal in that folder. On Linux udev rules for the device's USB vendor ID may be required."
      )
    );
    blocks.push(
      rg.code(
        "Geliştirici seçeneklerini aç ve bağlantıyı doğrula",
        "Enable developer options and verify the connection",
        "# On the phone: tap Build number 7 times, then enable\n#   OEM unlocking and USB debugging in Developer options\nadb devices\nadb reboot bootloader\nfastboot devices\n\n# Show the active slot on A/B devices before flashing anything\nfastboot getvar current-slot",
        "Bir komut hata verirse kabloyu, sürücüyü ve telefon ekranındaki 'USB hata ayıklama izin ver' onayını kontrol et. fastboot devices cihazı görmüyorsa komutu yönetici olarak çalıştırmayı veya farklı bir USB portu denemeyi unutma.",
        "If a command fails, check the cable, driver and the 'Allow USB debugging' prompt on the phone. If fastboot devices does not list the phone, try running the command as administrator or use a different USB port."
      )
    );
    blocks.push(
      rg.table(
        ["Marka / aile", "Kilit açma durumu", "Dikkat edilecekler"],
        ["Brand / family", "Unlock status", "Things to watch"],
        [
          ["Google Pixel", tt("fastboot ile açılır", "Unlocked with fastboot"), tt("OEM unlocking açık olmalı; veriler silinir.", "OEM unlocking must be enabled; data is erased.")],
          ["Xiaomi / POCO / Redmi", tt("Mi Unlock hesabı ve bekleme süresi", "Mi Unlock account and waiting period"), tt("Bekleme süresi modele ve bölgeye göre değişir; hesaptan çıkış yapma.", "Waiting time varies by model and region; do not sign out of the account.")],
          ["Samsung", tt("Bölgeye göre değişir; Odin/Download modu", "Varies by region; Odin/Download mode"), tt("Knox sayacı kalıcı olarak artar; bazı modellerde kilit açılamaz.", "Knox counter is permanently tripped; some models cannot be unlocked.")],
          ["OnePlus", tt("Çoğu modelde fastboot ile açılır", "Unlocked with fastboot on most models"), tt("Yeni bölgesel modellerde kısıt olabilir.", "Newer regional models may be restricted.")],
          ["Motorola", tt("Resmi kilit açma kodu", "Official unlock code"), tt("Kod site üzerinden alınır; cihaz kimliği gerekir.", "Code is requested on the website; device ID required.")],
          ["Nothing / Fairphone", tt("Geliştirici dostu", "Developer friendly"), tt("Resmi adımları izle; veriler silinir.", "Follow the official steps; data is erased.")],
          ["Oppo / Realme / vivo", tt("Sınırlı veya kapalı", "Limited or unavailable"), tt("Birçok modelde resmi kilit açma yok; alma öncesi doğrula.", "Many models have no official unlock; verify before buying.")],
          ["Huawei / Honor", tt("Çoğu modelde kapalı", "Locked on most models"), tt("Resmi kilit açma desteği çoğunlukla yok.", "Official unlock support is mostly absent.")]
        ]
      )
    );
    blocks.push(
      rg.callout(
        "warn",
        "Kilidi kurulum sonunda kapatmayın",
        "Do not relock at the end",
        rom.relock
          ? pick(guide.relock) + " " + tt("Yeniden kilitleme yalnızca resmi yöntem ve imzalı imajlarla yapılmalıdır.", "Relocking must use only the official method and signed images.")
          : pick(guide.relock) + " " + tt("Yanlış imajla kilidi kapatmak cihazı açılmaz hale getirebilir.", "Relocking with the wrong image can make the device unbootable."),
        rom.relock
          ? pick(guide.relock) + " " + "Relocking must use only the official method and signed images."
          : pick(guide.relock) + " " + "Relocking with the wrong image can make the device unbootable."
      )
    );
    return rg.section("onyukleyici", "key", "Önyükleyici kilidi ve araçlar", "Bootloader unlock and tools", blocks);
  }

  function buildBackup(rom, guide) {
    var rg = helpers();
    var blocks = [];
    blocks.push(
      rg.p(
        "Önyükleyici kilidini açmak ve veri bölümünü biçimlendirmek telefondaki her şeyi siler. Fotoğraflardan önce iki faktörlü doğrulama uygulamalarının yedek kodlarını, Signal ve WhatsApp yedeklerini, indirilen dosyaları, tarayıcı oturumlarını ve mümkünse eSIM profilini güvenceye al. Kurulum sırasında yanlış dosya seçmekten kaçınmak için yedekleri bilgisayarda ayrı bir klasörde tut.",
        "Unlocking the bootloader and formatting the data partition erases everything on the phone. Before photos, secure the backup codes of two-factor authentication apps, Signal and WhatsApp backups, downloads, browser sessions and, if possible, the eSIM profile. Keep backups in a separate folder on the computer to avoid picking the wrong file during installation."
      )
    );
    blocks.push(
      rg.code(
        "Ortak depolamayı ve kurulu uygulama listesini yedekle",
        "Back up shared storage and the installed app list",
        "# Check that the device is connected and authorised\nadb devices\n\n# Save the list of installed package names for reference\nadb shell pm list packages -f > installed-packages.txt\n\n# Pull photos, downloads and documents to a local backup folder\nmkdir -p backup/DCIM backup/Download backup/Documents\nadb pull /sdcard/DCIM backup/DCIM\nadb pull /sdcard/Download backup/Download\nadb pull /sdcard/Documents backup/Documents",
        "adb pull yalnızca ortak depolamayı kopyalar; uygulama verileri (banka, mesajlaşma, 2FA) için uygulamanın kendi dışa aktarma/yedekleme özelliğini kullanın.",
        "adb pull copies only shared storage; use each app's own export or backup feature for app data (banking, messaging, 2FA)."
      )
    );
    var checks = [
      [tt("Fotoğraf, video, belge ve indirilenler bilgisayara kopyalandı.", "Photos, videos, documents and downloads were copied to the computer.")],
      [tt("Kişiler, mesajlar, arama geçmişi ve 2FA yedekleri dışa aktarıldı.", "Contacts, messages, call history and 2FA backups were exported.")],
      [tt("Google/marka hesabından çıkış yapıldı, ekran kilidi ve biyometri kaldırıldı.", "Google/brand account signed out, screen lock and biometrics removed.")],
      [tt("Cihazın codename'i ve indirilen dosyaların SHA-256 özeti doğrulandı.", "Device codename and SHA-256 hashes of downloaded files were verified.")],
      [tt("Kurulum için yeterli pil, depolama ve USB kablosu hazır.", "Enough battery, storage and a reliable USB cable are ready.")]
    ];
    blocks.push({
      type: "checklist",
      items: checks.map(function (item) {
        return pick(item[0]);
      })
    });
    blocks.push(
      rg.callout(
        "warn",
        "IMEI/EFS yedeklerini paylaşmayın",
        "Never share IMEI/EFS backups",
        "Kurtarma menüsünden alınan EFS/IMEI yedeği cihaza özel hassas veri içerir; yalnızca şifreli bir ortamda saklayın. eSIM aktarımı operatöre göre değişebilir, kurulumdan önce operatörünüzden yeni QR kodunuzu isteyin.",
        "An EFS/IMEI backup from recovery contains device-specific sensitive data; keep it only in encrypted storage. eSIM transfer varies by carrier, so request a new QR code from your operator before starting."
      )
    );
    return rg.section("yedekleme", "archive", "Yedekleme ve son kontroller", "Backup and final checks", blocks);
  }

  function buildInstall(rom, guide) {
    var rg = helpers();
    var blocks = [];
    blocks.push(
      rg.p(
        rom.name +
          " kurulumunda izlenecek yöntem: " +
          pick(guide.method) +
          ". Aşağıdaki adımlar bu ROM'un resmi akışının özetidir; cihazına özel dosya adları ve ek adımlar için mutlaka resmi kurulum sayfasını da kontrol et.",
        "The method for installing " +
          rom.name +
          ": " +
          pick(guide.method) +
          ". The steps below summarise the ROM's official flow; always check the official installation page for device-specific file names and extra steps."
      )
    );
    blocks.push({
      type: "steps",
      items: (guide.steps || []).map(function (item) {
        return pick(item);
      })
    });
    (guide.code || []).forEach(function (block) {
      blocks.push(block);
    });
    if (guide.installTip) {
      blocks.push(
        rg.callout(
          "tip",
          "Kurulum ipucu",
          "Installation tip",
          pick(guide.installTip),
          pick(guide.installTip)
        )
      );
    }
    var docs = [];
    if (rom.docs) {
      docs.push(
        rg.link(
          rom.name + " resmi kurulum belgeleri",
          rom.name + " official installation documentation",
          rom.docs,
          "Cihazına özel adımlar ve sürüm notları.",
          "Device-specific steps and release notes.",
          true
        )
      );
    }
    if (rom.download) {
      docs.push(
        rg.link(
          rom.name + " indirme sayfası",
          rom.name + " download page",
          rom.download,
          "Güncel derlemeler ve dosya adları.",
          "Current builds and file names.",
          true
        )
      );
    }
    if (docs.length) blocks.push(rg.links("Resmi kurulum kaynakları", "Official installation sources", docs));
    return rg.section("kurulum", "download", "Kurulum adımları", "Installation steps", blocks);
  }

  function buildVariants(rom, guide) {
    var rg = helpers();
    var blocks = [];
    blocks.push(
      rg.p(
        "Bu ROM'un Google servisleri durumu: " +
          gmsLabel(rom) +
          ". " +
          pick(guide.variants),
        "Google services status for this ROM: " +
          gmsLabel(rom) +
          ". " +
          pick(guide.variants)
      )
    );
    blocks.push(
      rg.p(
        "İlk açılışta cihaz şifreleme anahtarlarını yeniden oluşturur ve ilk önyükleme 5–15 dakika sürebilir. Bu sırada telefonu kapatma, kabloyu çekme veya düğme kombinasyonlarıyla kesintiye uğratma. Kurulum sonrası ilk açılış sihirbazında mümkünse Google hesabı yerine yerel hesapla başla; istediğin servisleri sonradan ekleyebilirsin.",
        "On first boot the device regenerates its encryption keys and booting can take 5–15 minutes. Do not power off, unplug or interrupt with button combinations during this time. In the first-boot wizard, start with a local account instead of a Google account when possible; you can add services you need later."
      )
    );
    blocks.push(
      rg.callout(
        rom.relock ? "info" : "warn",
        "Önyükleyici kilidi ve doğrulanmış önyükleme",
        "Bootloader lock and verified boot",
        pick(guide.relock),
        pick(guide.relock)
      )
    );
    return rg.section("gapps-ilk-acilis", "sparkles", "Google servisleri ve ilk açılış", "Google services and first boot", blocks);
  }

  function buildPost(rom, guide) {
    var rg = helpers();
    var checks = [
      [tt("Wi-Fi, mobil veri, arama, SMS, kamera, ses ve sensörler çalışıyor.", "Wi-Fi, mobile data, calls, SMS, camera, audio and sensors work.")],
      [tt("Ayarlar > Güncelleme bölümünden OTA güncellemesi kontrol edildi.", "Checked for an OTA update in Settings > Updates.")],
      [tt("F-Droid veya Aurora Store gibi açık kaynak uygulama kaynakları kuruldu.", "Open-source app sources such as F-Droid or Aurora Store are installed.")],
      [tt("Banka ve kimlik uygulamalarında Play Integrity davranışı test edildi.", "Play Integrity behaviour was tested in banking and identity apps.")],
      [tt("Yedekleme planı (harici disk + şifreli bulut) yeniden kuruldu.", "The backup routine (external drive + encrypted cloud) has been re-established.")],
      [tt("Ekran kilidi, Find My Device/cihaz bulma ve SIM PIN'i etkinleştirildi.", "Screen lock, device finding and SIM PIN are enabled.")]
    ];
    (guide.post || []).forEach(function (item) {
      checks.push([pick(item)]);
    });
    var blocks = [];
    blocks.push({
      type: "checklist",
      items: checks.map(function (item) {
        return pick(item[0]);
      })
    });
    blocks.push(
      rg.links("Kurulum sonrası rehberler ve uygulamalar", "Post-install guides and apps", [
        rg.pageLink(
          "Mobil uygulamalar kataloğu",
          "Mobile apps catalogue",
          "mobileapps",
          null,
          "F-Droid'den seçilmiş açık kaynak Android uygulamaları.",
          "Open-source Android apps selected from F-Droid."
        ),
        rg.pageLink(
          "Custom ROM ve Root ile telefon özelleştirme",
          "Customising your phone with custom ROMs and root",
          "article",
          SITE_ARTICLES.root,
          "Root, Magisk, KernelSU, modüller ve sistem ince ayarları.",
          "Root, Magisk, KernelSU, modules and system tuning."
        ),
        rg.pageLink(
          "Gizlilik ve güvenlik rehberi",
          "Privacy and security guide",
          "article",
          SITE_ARTICLES.privacy,
          "İzinler, ağ, hesap güvenliği ve yedekleme.",
          "Permissions, network, account security and backups."
        ),
        rg.pageLink(
          "Telefonunu özgürleştir rehberi",
          "Free your phone guide",
          "article",
          SITE_ARTICLES.phone,
          "Uygulama kaynakları, Play Integrity ve sorun giderme.",
          "App sources, Play Integrity and troubleshooting."
        )
      ])
    );
    blocks.push(
      rg.cta(
        "Telefonunu daha da özelleştir",
        "Customise your phone further",
        "Kurulum tamamlandıysa root, modüller ve ROM ayarlarıyla cihazını kendi kullanımına göre şekillendirebilirsin.",
        "Once the installation is complete you can shape the device around your workflow with root, modules and ROM settings.",
        [
          {
            label: ltr("Root rehberini oku", "Read the root guide"),
            page: "article",
            id: SITE_ARTICLES.root,
            kind: "primary",
            icon: "terminal"
          },
          {
            label: ltr("Mobil uygulamalar", "Mobile apps"),
            page: "mobileapps",
            kind: "secondary",
            icon: "grid-2x2"
          }
        ]
      )
    );
    return rg.section("kurulum-sonrasi", "sparkles", "Kurulum sonrası kontrol listesi", "Post-install checklist", blocks);
  }

  function buildProblems(rom, guide) {
    var rg = helpers();
    var blocks = (guide.problems || []).map(function (problem) {
      return {
        type: "callout",
        tone: "warn",
        title: pick(problem.title),
        text: pick(problem.text)
      };
    });
    blocks.push(
      rg.p(
        "Sorun devam ederse panik yapmadan hangi adımın son değiştiğini not et: hangi ZIP, hangi slot, hangi firmware? Cihaz açılmıyorsa önce kurtarma moduna, olmazsa fastboot moduna girmeyi dene. Aşağıdaki komutlar yalnızca yönlendirme amaçlıdır; cihazının codename'ini ve stok imaj dosya adlarını resmi kaynaktan doğrula.",
        "If the problem persists, note calmly which step changed last: which ZIP, which slot, which firmware? If the phone will not boot, first try recovery mode and then fastboot mode. The commands below are for guidance only; verify your device codename and stock image file names from official sources."
      )
    );
    blocks.push(
      rg.code(
        "Kurtarma modunda ilk kontroller ve stok yazılıma dönüş",
        "First checks in recovery and returning to stock",
        "# List connected devices in bootloader mode\nfastboot devices\n\n# Read the active slot and try booting the other slot on A/B devices\nfastboot getvar current-slot\n# fastboot --set-active=_a   (use the opposite of current-slot)\n\n# Flash the stock firmware with the official tool for your brand\n# Example: Google Pixel factory image (run from the extracted folder)\n# ./flash-all.sh        (Linux/macOS)\n# flash-all.bat         (Windows)",
        "Stok yazılıma dönmek için üreticinin resmi fabrika imajını veya kendi kurtarma aracını (Mi Flash, Odin, Pixel Factory Image, Fairphone yazılımı vb.) kullan. Stok firmware'i yanlış cihaza yazmak cihazı kalıcı olarak bozabilir.",
        "To return to stock use the manufacturer's official factory image or recovery tool (Mi Flash, Odin, Pixel Factory Image, Fairphone software, etc.). Flashing stock firmware for the wrong device can permanently damage it."
      )
    );
    blocks.push(
      rg.links("Sorun giderme kaynakları", "Troubleshooting resources", [
        rg.pageLink(
          "Telefonunu özgürleştir: sorun giderme",
          "Free your phone: troubleshooting",
          "article",
          SITE_ARTICLES.phone,
          "Açılmama, fastboot algılanmama ve stok yazılıma dönüş.",
          "Bootloop, fastboot detection and returning to stock."
        ),
        rg.pageLink(
          rom.name + " ROM sayfası",
          rom.name + " ROM page",
          "mobilerom",
          rom.id,
          "Bu ROM'a özel uyarılar ve kurulum notları.",
          "Warnings and installation notes specific to this ROM."
        )
      ])
    );
    return rg.section("sorunlar", "alert-circle", "Sık karşılaşılan sorunlar ve çözümleri", "Common problems and fixes", blocks);
  }

  function buildRefs(rom, guide) {
    var rg = helpers();
    var items = [
      rg.pageLink(
        rom.name + " ROM sayfası",
        rom.name + " ROM page",
        "mobilerom",
        rom.id,
        "Özellikler, artılar-eksiler, ekran görüntüleri ve cihaz listesi.",
        "Features, pros and cons, screenshots and device list."
      )
    ];
    if (rom.website) {
      items.push(rg.link("Resmi web sitesi", "Official website", rom.website, "Proje duyuruları.", "Project announcements.", true));
    }
    if (rom.download) {
      items.push(rg.link("Resmi indirme", "Official download", rom.download, "Güncel derlemeler.", "Current builds.", true));
    }
    if (rom.source) {
      items.push(rg.link("Kaynak kodu", "Source code", rom.source, "Açık kaynak deposu.", "Open-source repository.", true));
    }
    if (rom.docs) {
      items.push(rg.link("Resmi belgeler", "Official documentation", rom.docs, "Kurulum ve kullanım notları.", "Installation and usage notes.", true));
    }
    if (rom.community) {
      items.push(rg.link("Topluluk", "Community", rom.community, "Destek ve geri bildirim.", "Support and feedback.", true));
    }
    items.push(
      rg.pageLink(
        "ROM Seçici",
        "ROM Chooser",
        "mobilechooser",
        null,
        "15 soruda sana uygun ROM'u bul.",
        "Find the ROM that suits you in 15 questions."
      )
    );
    items.push(
      rg.pageLink(
        "Tüm özel ROM'lar",
        "All custom ROMs",
        "mobileroms",
        null,
        "16 ROM'u özelliklerine göre karşılaştır.",
        "Compare 16 ROMs by features."
      )
    );
    items.push(
      rg.pageLink(
        "Detaylı Custom ROM kurma rehberi",
        "Detailed custom ROM installation guide",
        "article",
        SITE_ARTICLES.install,
        "Kurulumun arkasındaki kavramlar ve tüm ROM'lar için ortak akış.",
        "Concepts behind installation and the shared flow across every ROM."
      )
    );
    items.push(
      rg.pageLink(
        "Custom ROM ve Root ile telefon özelleştirme",
        "Customising your phone with custom ROMs and root",
        "article",
        SITE_ARTICLES.root,
        "Root, modüller, Play Integrity ve performans ayarları.",
        "Root, modules, Play Integrity and performance tuning."
      )
    );
    items.push(
      rg.pageLink(
        "Görsel kaynakları",
        "Image credits",
        "mobilecredits",
        null,
        "Mobil bölümündeki görsellerin kaynak ve lisansları.",
        "Sources and licences for images in the Mobile section."
      )
    );
    return rg.section(
      "kaynaklar",
      "book-open",
      "Kaynaklar ve ilgili rehberler",
      "References and related guides",
      [
        rg.links("Bu sayfadan sonra", "What to read next", items),
        rg.cta(
          "Bir sonraki adım",
          "Your next step",
          "Kurulumu tamamladıktan sonra uygulama kataloğuna göz atın veya telefonuna uygun başka bir ROM'u değerlendirin.",
          "After completing the setup, explore the app catalogue or consider another ROM for your phone.",
          [
            {
              label: ltr("ROM Seçiciyi başlat", "Start the ROM chooser"),
              page: "mobilechooser",
              kind: "primary",
              icon: "sparkles"
            },
            {
              label: ltr("Tüm ROM'lar", "All ROMs"),
              page: "mobileroms",
              kind: "secondary",
              icon: "layers"
            }
          ]
        )
      ]
    );
  }

  function buildGuide(rom, guide) {
    var sections = [
      buildPrep(rom, guide),
      buildCompatibility(rom, guide),
      buildDownload(rom, guide),
      buildUnlock(rom, guide),
      buildBackup(rom, guide),
      buildInstall(rom, guide),
      buildVariants(rom, guide),
      buildPost(rom, guide),
      buildProblems(rom, guide),
      buildRefs(rom, guide)
    ];
    resolveSectionLinks(sections);
    var gmsText = gmsLabel(rom);
    return {
      id: rom.id,
      title: guideTitle(rom),
      summary: pick(guide.summary),
      level: pick(guide.level),
      time: pick(guide.time),
      method: pick(guide.method),
      requirements: pick(guide.requirements),
      highlights: (guide.highlights || []).map(function (item) {
        return pick(item);
      }),
      sections: sections,
      gmsText: gmsText
    };
  }

  function cleanup() {
    if (observer) {
      observer.disconnect();
      observer = null;
    }
  }

  function notFound() {
    var t = LP.ui.t;
    return (
      '<div class="container page-body">' +
      LP.ui.emptyState({
        icon: "book-open",
        title: t("romInstall.notFoundTitle"),
        text: t("romInstall.notFoundText"),
        action:
          '<a class="btn btn-primary" href="' +
          LP.routes.href("mobileroms", null, LP.i18n.lang) +
          '">' +
          LP.icon("arrow-left") +
          LP.ui.esc(t("mobile.rom.backToRoms")) +
          "</a>"
      }) +
      "</div>"
    );
  }

  function render() {
    var t = LP.ui.t;
    var esc = LP.ui.esc;
    var pickFn = LP.ui.pick;
    var rom = currentRom();
    var guide = currentGuide();
    if (!rom || !guide) return notFound();

    var article = buildGuide(rom, guide);
    var sections = article.sections || [];
    var renderBlocks = LP.pages.article.renderBlocks;

    var badges =
      '<span class="badge badge-accent-2">' +
      LP.icon("sparkles") +
      esc(t("romInstall.eyebrow")) +
      "</span>" +
      '<span class="badge">' +
      LP.icon("zap") +
      esc(tt("Zorluk", "Difficulty") + ": " + article.level) +
      "</span>" +
      '<span class="badge">' +
      LP.icon("calendar") +
      esc(tt("Süre", "Time") + ": " + article.time) +
      "</span>" +
      '<span class="badge">' +
      LP.icon("smartphone") +
      esc("Android " + rom.android) +
      "</span>";

    var tags =
      '<div class="tag-row article-tags">' +
      '<span class="tag">' +
      esc(pickFn(rom.base)) +
      "</span>" +
      '<span class="tag">' +
      esc("Android " + rom.android) +
      "</span>" +
      '<span class="tag">' +
      esc(article.gmsText) +
      "</span>" +
      '<span class="tag">' +
      esc(tt("Özel ROM", "Custom ROM")) +
      "</span>" +
      "</div>";

    var highlightsHtml = article.highlights.length
      ? '<div class="article-highlights">' +
        '<p class="article-highlights-title">' +
        LP.icon("sparkles") +
        esc(t("romInstall.highlightsTitle")) +
        "</p>" +
        "<ul>" +
        article.highlights
          .map(function (item) {
            return "<li>" + LP.icon("check") + "<span>" + esc(item) + "</span></li>";
          })
          .join("") +
        "</ul>" +
        "</div>"
      : "";

    var romMark =
      '<span class="install-hero-mark">' +
      '<span class="m-rom-logo ' +
      (rom.logoBg === "dark" ? "m-logo-dark" : "m-logo-light") +
      ' m-rom-logo-xl">' +
      '<img src="' +
      esc(rom.logo) +
      '" alt="' +
      esc(rom.name + " logo") +
      '" loading="eager" width="72" height="72">' +
      "</span>" +
      "</span>";

    var hero =
      '<div class="container article-top">' +
      LP.ui.breadcrumb([
        { label: t("common.homeLabel"), href: LP.routes.href("home", null, LP.i18n.lang) },
        { label: t("nav.mobile"), href: LP.routes.href("mobile", null, LP.i18n.lang) },
        { label: t("mobile.roms.title"), href: LP.routes.href("mobileroms", null, LP.i18n.lang) },
        { label: rom.name, href: LP.routes.href("mobilerom", rom.id, LP.i18n.lang) },
        { label: t("romInstall.breadcrumb") }
      ]) +
      '<header class="article-hero install-hero m-rom-install-hero">' +
      '<div class="article-hero-top">' +
      romMark +
      '<div class="article-hero-badges">' +
      badges +
      "</div>" +
      "</div>" +
      '<h1 class="article-title">' +
      esc(article.title) +
      "</h1>" +
      '<p class="article-summary">' +
      esc(article.summary) +
      "</p>" +
      tags +
      highlightsHtml +
      '<div class="install-hero-actions">' +
      '<a class="btn btn-secondary btn-sm" href="' +
      esc(LP.routes.href("mobilerom", rom.id, LP.i18n.lang)) +
      '">' +
      LP.icon("arrow-left") +
      esc(t("romInstall.backToRom")) +
      "</a>" +
      '<a class="btn btn-secondary btn-sm" href="' +
      esc(LP.routes.href("mobilechooser", null, LP.i18n.lang)) +
      '">' +
      LP.icon("sparkles") +
      esc(t("mobile.chooser.title")) +
      "</a>" +
      '<a class="btn btn-secondary btn-sm" href="' +
      esc(LP.routes.href("mobileapps", null, LP.i18n.lang)) +
      '">' +
      LP.icon("grid-2x2") +
      esc(t("romInstall.asideApps")) +
      "</a>" +
      "</div>" +
      "</header>" +
      "</div>";

    var sectionHtml = sections
      .map(function (section, index) {
        var id = section.id || "section-" + (index + 1);
        var headingId = "rom-install-section-" + id;
        return (
          '<section class="article-section" id="' +
          esc(id) +
          '" aria-labelledby="' +
          esc(headingId) +
          '">' +
          '<header class="article-section-head">' +
          '<span class="article-section-icon" aria-hidden="true">' +
          LP.icon(section.icon || "file-text") +
          "</span>" +
          '<h2 class="article-section-title" id="' +
          esc(headingId) +
          '">' +
          esc(pickFn(section.title)) +
          "</h2>" +
          "</header>" +
          renderBlocks(section.blocks, t, esc, pickFn) +
          "</section>"
        );
      })
      .join("");

    var tocLinks = sections
      .map(function (section, index) {
        var id = section.id || "section-" + (index + 1);
        return (
          '<li><a class="article-toc-link' +
          (index === 0 ? " is-active" : "") +
          '" data-section="' +
          esc(id) +
          '" href="#' +
          esc(id) +
          '"' +
          (index === 0 ? ' aria-current="location"' : "") +
          ">" +
          esc(pickFn(section.title)) +
          "</a></li>"
        );
      })
      .join("");

    var aside =
      '<aside class="article-aside">' +
      '<nav class="article-toc" aria-label="' +
      esc(t("romInstall.tocTitle")) +
      '">' +
      '<p class="article-aside-title">' +
      esc(t("romInstall.tocTitle")) +
      "</p>" +
      '<ol class="article-toc-list">' +
      tocLinks +
      "</ol>" +
      "</nav>" +
      '<div class="article-aside-card install-aside-card">' +
      '<div class="install-aside-head">' +
      '<span class="m-rom-logo ' +
      (rom.logoBg === "dark" ? "m-logo-dark" : "m-logo-light") +
      ' m-rom-logo-sm">' +
      '<img src="' +
      esc(rom.logo) +
      '" alt="" loading="lazy" width="40" height="40">' +
      "</span>" +
      "<div>" +
      '<p class="article-aside-title">' +
      esc(t("romInstall.asideTitle")) +
      "</p>" +
      '<p class="install-aside-name">' +
      esc(rom.name) +
      "</p>" +
      "</div>" +
      "</div>" +
      '<p class="article-aside-text">' +
      esc(t("romInstall.asideText")) +
      "</p>" +
      '<a class="article-aside-link" href="' +
      esc(LP.routes.href("mobilerom", rom.id, LP.i18n.lang)) +
      '">' +
      LP.icon("layers") +
      "<span>" +
      esc(t("romInstall.asideRom")) +
      "</span>" +
      LP.icon("arrow-right") +
      "</a>" +
      '<a class="article-aside-link" href="' +
      esc(LP.routes.href("mobiledevices", null, LP.i18n.lang)) +
      '">' +
      LP.icon("smartphone") +
      "<span>" +
      esc(t("romInstall.asideDevices")) +
      "</span>" +
      LP.icon("arrow-right") +
      "</a>" +
      '<a class="article-aside-link" href="' +
      esc(LP.routes.href("mobilechooser", null, LP.i18n.lang)) +
      '">' +
      LP.icon("sparkles") +
      "<span>" +
      esc(t("romInstall.asideChooser")) +
      "</span>" +
      LP.icon("arrow-right") +
      "</a>" +
      '<a class="article-aside-link" href="' +
      esc(LP.routes.href("mobileapps", null, LP.i18n.lang)) +
      '">' +
      LP.icon("grid-2x2") +
      "<span>" +
      esc(t("romInstall.asideApps")) +
      "</span>" +
      LP.icon("arrow-right") +
      "</a>" +
      "</div>" +
      "</aside>";

    return (
      hero +
      '<div class="container page-body">' +
      '<div class="article-layout">' +
      '<article class="article-main">' +
      sectionHtml +
      "</article>" +
      aside +
      "</div>" +
      "</div>"
    );
  }

  function wire() {
    cleanup();
    if (LP.pages.article && typeof LP.pages.article.wire === "function") {
      LP.pages.article.wire();
    }
  }

  return {
    render: render,
    wire: wire,
    meta: function () {
      var rom = currentRom();
      var guide = currentGuide();
      if (!rom || !guide) {
        return {
          title: LP.i18n.t("romInstall.notFoundTitle") + " — " + (LP.config.name || "PickFOSS"),
          description: LP.i18n.t("romInstall.notFoundText")
        };
      }
      return {
        title: guideTitle(rom) + " — " + (LP.config.name || "PickFOSS"),
        description: pick(guide.summary)
      };
    }
  };
})();
