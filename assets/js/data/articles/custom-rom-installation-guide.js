window.LP = window.LP || {};

(function () {
  "use strict";

  function L(tr, en) {
    return { tr: tr, en: en };
  }

  function p(tr, en) {
    return { type: "p", text: L(tr, en) };
  }

  function list(items) {
    return {
      type: "list",
      items: items.map(function (item) {
        return L(item[0], item[1]);
      })
    };
  }

  function checklist(items) {
    return {
      type: "checklist",
      items: items.map(function (item) {
        return L(item[0], item[1]);
      })
    };
  }

  function steps(items) {
    return {
      type: "steps",
      items: items.map(function (item) {
        return L(item[0], item[1]);
      })
    };
  }

  function code(labelTr, labelEn, text, noteTr, noteEn) {
    return {
      type: "code",
      label: L(labelTr, labelEn),
      text: text,
      note: L(noteTr || "", noteEn || "")
    };
  }

  function callout(tone, titleTr, titleEn, textTr, textEn) {
    return {
      type: "callout",
      tone: tone,
      title: L(titleTr, titleEn),
      text: L(textTr, textEn)
    };
  }

  function table(headersTr, headersEn, rowsTr, rowsEn) {
    return {
      type: "table",
      headers: L(headersTr, headersEn),
      rows: L(rowsTr, rowsEn)
    };
  }

  function ext(href, label, textTr, textEn) {
    return {
      href: href,
      external: true,
      label: label,
      text: L(textTr, textEn)
    };
  }

  function pageLink(page, id, labelTr, labelEn, textTr, textEn) {
    var item = { page: page, label: L(labelTr, labelEn), text: L(textTr, textEn) };
    if (id) item.id = id;
    return item;
  }

  function links(titleTr, titleEn, items) {
    var block = { type: "links", items: items };
    if (titleTr || titleEn) block.title = L(titleTr, titleEn);
    return block;
  }

  function videos(titleTr, titleEn, textTr, textEn, items) {
    var block = { type: "videos", items: items };
    if (titleTr || titleEn) block.title = L(titleTr, titleEn);
    if (textTr || textEn) block.text = L(textTr, textEn);
    return block;
  }

  function video(id, titleTr, titleEn, sourceTr, sourceEn, descTr, descEn) {
    return {
      id: id,
      url: "https://www.youtube.com/watch?v=" + id,
      title: L(titleTr, titleEn),
      source: L(sourceTr, sourceEn),
      description: L(descTr, descEn)
    };
  }

  function section(id, icon, titleTr, titleEn, blocks) {
    return {
      id: id,
      icon: icon,
      title: L(titleTr, titleEn),
      blocks: blocks
    };
  }

  function romGuideLink(id, name, methodTr, methodEn, noteTr, noteEn) {
    return pageLink(
      "rominstall",
      id,
      name + " kurulum rehberi",
      name + " installation guide",
      methodTr + " — " + noteTr,
      methodEn + " — " + noteEn
    );
  }

  var installGuide = {
    id: "custom-rom-installation-guide",
    category: "install-hardware",
    order: 10.5,
    icon: "download",
    tone: "amber",
    published: "2026-12-26",
    updated: "2026-12-26",
    readingTime: 42,
    level: L("Orta", "Intermediate"),
    title: L(
      "Detaylı Custom ROM Kurma Rehberi: Önyükleyici Kilidinden İlk Açılışa",
      "Detailed Custom ROM Installation Guide: From Bootloader Unlock to First Boot"
    ),
    summary: L(
      "Android telefonlara özel ROM kurmanın eksiksiz yol haritası: doğru codename ve firmware seçimi, önyükleyici kilidi, ADB/fastboot araçları, recovery ve slot mantığı, imza doğrulama, sideload, GApps, ilk açılış ve sitedeki 16 ROM için özel kurulum rehberleri.",
      "A complete roadmap for installing custom ROMs on Android phones: picking the right codename and firmware, bootloader unlock, ADB/fastboot tools, recovery and slot logic, signature checks, sideload, GApps, first boot, and dedicated installation guides for all 16 ROMs on the site."
    ),
    highlights: L(
      [
        "Cihaz codename'i, firmware ve anti-rollback kontrolleri",
        "Önyükleyici kilidi, ADB/fastboot ve recovery/slot mantığı",
        "Tüm 16 ROM için kurulum yöntemi ve özel notlar",
        "GApps, ilk açılış, sorun giderme ve resmi kaynaklar"
      ],
      [
        "Device codename, firmware and anti-rollback checks",
        "Bootloader unlock, ADB/fastboot and recovery/slot logic",
        "Installation method and specific notes for all 16 ROMs",
        "GApps, first boot, troubleshooting and official sources"
      ]
    ),
    tags: L(
      ["Android", "Custom ROM", "LineageOS", "GrapheneOS", "Önyükleyici", "ADB", "fastboot"],
      ["Android", "Custom ROM", "LineageOS", "GrapheneOS", "Bootloader", "ADB", "fastboot"]
    ),
    sections: [
      section(
        "scope",
        "circle-help",
        "Bu rehber neyi kapsıyor, neden dikkatli olmalısınız?",
        "What does this guide cover and why should you be careful?",
        [
          p(
            "Özel ROM kurmak tek bir dosyayı telefona kopyalamak değildir; cihazın önyükleyicisini açmak, doğru kurtarma ortamını yüklemek, veri bölümünü biçimlendirmek ve ilk açılıştan sonra uygulama kaynaklarını yeniden kurmak birbirine bağlı adımlardan oluşur. Bu rehber orta seviye bir kullanıcının izleyebileceği ortak kurulum mantığını, komutları ve karar noktalarını anlatır. Sitedeki 16 ROM'un her biri için ayrı kurulum sayfası da hazırlandı; buradaki bilgiler o sayfaların ortak temelidir.",
            "Installing a custom ROM is not copying a single file to the phone; unlocking the bootloader, flashing the right recovery environment, formatting the data partition and rebuilding app sources after first boot are connected steps. This guide explains the shared installation logic, commands and decision points for an intermediate user. Every one of the 16 ROMs on the site also has a dedicated installation page; the material here is the common foundation for those pages."
          ),
          p(
            "Kurulum sırasında en sık yapılan hata yanlış cihaz imajı seçmek, firmware gereksinimini atlamak veya veri biçimlendirmeden ROM flash'lamaktır. Bu üç hata açılış döngüsüne, kamera ve modem sorunlarına ya da cihazın kullanılamaz hale gelmesine yol açabilir. Her adımda dosya adını, SHA-256 özetini ve resmi kurulum sayfasını kontrol edin.",
            "The most common mistakes are choosing an image for the wrong device, skipping a firmware requirement or flashing a ROM without formatting data. These three mistakes can cause boot loops, camera and modem failures or an unusable phone. At every step verify the file name, SHA-256 digest and official installation page."
          ),
          callout(
            "warn",
            "Tek telefonunuzu riske atmayın",
            "Do not risk your only phone",
            "İlk kurulumu ana telefonunuzda veya yedek cihazınız yokken yapmayın. En az bir hafta boyunca stok yazılıma dönebileceğiniz bir geri dönüş planınız olsun; önemli hesaplar ve bankacılık uygulamaları için yedek bir yönteminiz hazır olsun.",
            "Do not do your first installation on your main phone without a spare device. Keep a rollback plan to stock software for at least a week and have a fallback for important accounts and banking apps."
          ),
          links("Bu rehberle birlikte okuyun", "Read together with this guide", [
            pageLink(
              "article",
              "free-your-phone-android-guide",
              "Telefonunu özgürleştir rehberi",
              "Free your phone guide",
              "TWRP, GSI ROM'lar, uyumluluk ve Play Integrity hakkında geniş arka plan.",
              "Wider background on TWRP, GSI ROMs, compatibility and Play Integrity."
            ),
            pageLink(
              "article",
              "custom-rom-root-customization-guide",
              "Custom ROM ve Root ile telefon özelleştirme",
              "Customising your phone with custom ROMs and root",
              "Kurulumdan sonra Magisk, KernelSU, modüller ve performans ayarları.",
              "Magisk, KernelSU, modules and performance tuning after installation."
            ),
            pageLink(
              "mobile",
              null,
              "Mobil bölümü",
              "Mobile section",
              "ROM'lar, desteklenen telefonlar, ROM seçici ve mobil uygulamalar.",
              "ROMs, supported phones, ROM chooser and mobile apps."
            )
          ])
        ]
      ),
      section(
        "device-compatibility",
        "smartphone",
        "Cihaz uyumluluğu: codename, model ve firmware",
        "Device compatibility: codename, model and firmware",
        [
          p(
            "Aynı pazarlama adıyla satılan telefonlar farklı bölgesel kodlara, farklı çipler, farklı önyükleyici politikalarına ve hatta farklı bölüm düzenine sahip olabilir. Örneğin bir Xiaomi modelinin Global, Hindistan ve Çin sürümleri farklı codename'ler kullanabilir. ROM dosyaları pazarlama adına göre değil codename'e göre yayınlanır; bu yüzden indirmeden önce cihazın tam codename'ini doğrulamak zorunludur.",
            "Phones sold under the same marketing name can have different regional codes, chips, bootloader policies and even partition layouts. For example, the Global, Indian and Chinese versions of a Xiaomi model may use different codenames. ROM files are published by codename rather than marketing name, so verifying the exact device codename before downloading is mandatory."
          ),
          p(
            "Birçok ROM belirli bir stok firmware sürümü ister. Xiaomi cihazlarda anti-rollback koruması eski yazılıma dönüşü kalıcı olarak engelleyebilir; Samsung cihazlarda binary sürümü düşük firmware yüklemek cihazı tuğlalaştırabilir. Kurulumdan önce ayarlardaki yapı numarasını, güvenlik yaması tarihini ve ROM'un resmi kurulum sayfasındaki firmware gereksinimini yan yana karşılaştırın.",
            "Many ROMs require a specific stock firmware version. On Xiaomi devices anti-rollback protection can permanently block downgrades; on Samsung phones flashing firmware with a lower binary version can brick the device. Before installation compare the build number, security patch date and the firmware requirement on the ROM's official installation page."
          ),
          code(
            "Cihaz kimliğini ve yazılım sürümünü okuma",
            "Reading device identity and software version",
            "# Enable USB debugging and connect the phone\nadb devices\n\n# Exact codename, model and Android version\nadb shell getprop ro.product.device\nadb shell getprop ro.product.model\nadb shell getprop ro.build.version.release\nadb shell getprop ro.build.version.security_patch\n\n# Active slot and Treble/GSI properties\nadb shell getprop ro.boot.slot_suffix\nadb shell getprop ro.treble.enabled\nadb shell getprop ro.build.type",
            "ro.product.device çıktısı ROM indirme sayfasındaki codename ile birebir aynı olmalı. Emin değilseniz ayarlardan yapı numarasını da not edin; bazı üreticiler aynı model için farklı codename kullanır.",
            "The ro.product.device output must exactly match the codename on the ROM download page. If unsure, note the build number from settings as well; some vendors use different codenames for the same model."
          ),
          table(
            ["Kontrol", "Neden önemli?", "Nasıl öğrenilir?"],
            ["Check", "Why it matters", "How to find it"],
            [
              ["Codename", "Yanlış imaj açılmama veya tuğlalaşma yapar.", "adb shell getprop ro.product.device veya ROM indirme listesi."],
              ["Bölge / model kodu", "Aynı isimli modeller farklı firmware ve bölüm kullanabilir.", "Ayarlar > Telefon hakkında veya kutu etiketi."],
              ["Firmware / güvenlik yaması", "Birçok ROM belirli bir stok sürüm ister.", "Yapı numarası ve güvenlik yaması tarihi."],
              ["Slot ve bölüm yapısı", "A/B cihazlarda yanlış slot veya eksik init_boot sorun çıkarır.", "ro.boot.slot_suffix ve resmi kurulum notları."],
              ["Önyükleyici kilidi", "Kilit açılamıyorsa özel ROM kurulamaz.", "Geliştirici seçeneklerinde OEM kilidini açma ve marka politikası."]
            ],
            [
              ["Codename", "A wrong image causes boot failure or a brick.", "adb shell getprop ro.product.device or the ROM download list."],
              ["Region / model code", "Same-name models can use different firmware and partitions.", "Settings > About phone or the box label."],
              ["Firmware / security patch", "Many ROMs require a specific stock version.", "Build number and security patch date."],
              ["Slot and partition layout", "Wrong slot or missing init_boot breaks A/B devices.", "ro.boot.slot_suffix and official installation notes."],
              ["Bootloader unlock", "No custom ROM can be installed if it cannot be unlocked.", "OEM unlocking in developer options and the brand policy."]
            ]
          ),
          callout(
            "warn",
            "Başka modelin imajını denemeyin",
            "Never try an image for another model",
            "Bir ROM'un başka bir modele ait dosyasını flash'lamak bölüm tablosunu bozabilir, IMEI/modem verisini kaybettirebilir veya cihazı kalıcı olarak açılmaz hale getirebilir. Codename eşleşmiyorsa durun ve doğru derlemeyi bulun.",
            "Flashing a file for another model can corrupt the partition table, lose IMEI/modem data or permanently make the phone unbootable. If the codename does not match, stop and find the correct build."
          )
        ]
      ),
      section(
        "rom-selection",
        "layers",
        "Hangi ROM, hangi kurulum ailesi?",
        "Which ROM and which installation family?",
        [
          p(
            "PickFOSS'taki 16 ROM dört kurulum yaklaşımına ayrılır. GrapheneOS, CalyxOS, /e/OS ve iodéOS kendi grafik veya komut satırı yükleyicilerini sunar; LineageOS resmi cihaz wiki'sindeki Lineage Recovery adımlarını izler; PixelOS, crDroid, Evolution X, DerpFest, Project Elixir, AlphaDroid, RisingOS, VoltageOS, Infinity-X, OmniROM ve Nameless AOSP özel recovery ve ADB sideload ile kurulur. Kurulum öncesi hangi aileye girdiğini bilmek hangi araçları indireceğini belirler.",
            "The 16 ROMs on PickFOSS fall into four installation approaches. GrapheneOS, CalyxOS, /e/OS and iodéOS provide their own graphical or command-line installers; LineageOS follows the Lineage Recovery steps on its official device wiki; PixelOS, crDroid, Evolution X, DerpFest, Project Elixir, AlphaDroid, RisingOS, VoltageOS, Infinity-X, OmniROM and Nameless AOSP use custom recovery with ADB sideload. Knowing which family a ROM belongs to before starting determines which tools you need."
          ),
          table(
            ["ROM", "Taban", "Google servisleri", "Kurulum yolu"],
            ["ROM", "Base", "Google services", "Installation path"],
            [
              ["LineageOS", "AOSP", "Yok (isteğe bağlı GApps)", "Resmi wiki + Lineage Recovery"],
              ["GrapheneOS", "Sertleştirilmiş AOSP", "Sandboxed Play (isteğe bağlı)", "Web yükleyici veya CLI"],
              ["CalyxOS", "AOSP + gizlilik yamaları", "microG (isteğe bağlı)", "device-flasher veya manuel fastboot"],
              ["/e/OS", "LineageOS / AOSP", "microG dahil", "Easy Installer veya cihaz rehberi"],
              ["PixelOS", "AOSP + Pixel özellikleri", "Dahil", "Recovery + sideload"],
              ["crDroid", "LineageOS tabanlı", "Vanilla veya GApps", "crDroid recovery + sideload"],
              ["Evolution X", "AOSP + Pixel özellikleri", "Dahil", "Recovery + sideload (temiz kurulum)"],
              ["DerpFest", "AOSP + Pixel özellikleri", "Dahil", "Recovery + sideload"],
              ["Project Elixir", "AOSP + Pixel özellikleri", "Dahil", "Recovery + sideload"],
              ["AlphaDroid", "LineageOS / crDroid tabanlı", "GApps veya vanilla", "Recovery + sideload"],
              ["RisingOS Revived", "AOSP + LineageOS özellikleri", "GApps veya vanilla", "Recovery + sideload"],
              ["VoltageOS", "AOSP + Pixel özellikleri", "Yok (vanilla)", "Recovery + sideload"],
              ["Nameless AOSP", "AOSP + Pixel (arşiv)", "Dahil", "Recovery + sideload"],
              ["Infinity-X", "AOSP", "GApps veya vanilla", "Recovery + sideload"],
              ["OmniROM", "AOSP", "Yok (vanilla)", "Recovery + sideload"],
              ["iodéOS", "LineageOS tabanlı", "Yok, engelleyici dahil", "iodéOS yükleyici veya manuel"]
            ],
            [
              ["LineageOS", "AOSP", "None (optional GApps)", "Official wiki + Lineage Recovery"],
              ["GrapheneOS", "Hardened AOSP", "Sandboxed Play (optional)", "Web installer or CLI"],
              ["CalyxOS", "AOSP + privacy patches", "microG (optional)", "device-flasher or manual fastboot"],
              ["/e/OS", "LineageOS / AOSP", "microG included", "Easy Installer or device guide"],
              ["PixelOS", "AOSP + Pixel features", "Included", "Recovery + sideload"],
              ["crDroid", "LineageOS-based", "Vanilla or GApps", "crDroid recovery + sideload"],
              ["Evolution X", "AOSP + Pixel features", "Included", "Recovery + sideload (clean install)"],
              ["DerpFest", "AOSP + Pixel features", "Included", "Recovery + sideload"],
              ["Project Elixir", "AOSP + Pixel features", "Included", "Recovery + sideload"],
              ["AlphaDroid", "LineageOS / crDroid-based", "GApps or vanilla", "Recovery + sideload"],
              ["RisingOS Revived", "AOSP + LineageOS features", "GApps or vanilla", "Recovery + sideload"],
              ["VoltageOS", "AOSP + Pixel features", "None (vanilla)", "Recovery + sideload"],
              ["Nameless AOSP", "AOSP + Pixel (archived)", "Included", "Recovery + sideload"],
              ["Infinity-X", "AOSP", "GApps or vanilla", "Recovery + sideload"],
              ["OmniROM", "AOSP", "None (vanilla)", "Recovery + sideload"],
              ["iodéOS", "LineageOS-based", "None, blocker included", "iodéOS installer or manual"]
            ]
          ),
          p(
            "Hangi ROM'u seçeceğinden emin değilsen önce ROM Seçici'yi kullanabilir, ardından ROM sayfasında artıları, eksileri, desteklenen cihazları ve güncelleme temposunu inceleyebilirsin. Günlük telefon ve bankacılık için güncel güvenlik yamaları olan aktif bir ROM seçmek; arşivlenmiş Nameless AOSP gibi projeleri yalnızca eski cihazları canlandırma amacıyla düşünmek daha güvenlidir.",
            "If you are unsure which ROM to choose, start with the ROM Chooser and then review pros, cons, supported devices and update cadence on the ROM page. For daily phone and banking use, pick an active ROM with current security patches; consider archived projects such as Nameless AOSP only to revive older devices."
          ),
          links("Seçim araçları", "Choice tools", [
            pageLink(
              "mobilechooser",
              null,
              "ROM Seçici",
              "ROM Chooser",
              "15 soruda kullanımına ve gizlilik beklentine uygun ROM'ları bul.",
              "Find ROMs matching your usage and privacy expectations in 15 questions."
            ),
            pageLink(
              "mobileroms",
              null,
              "Tüm özel ROM'lar",
              "All custom ROMs",
              "16 ROM'u özelliklerine, puanlarına ve desteklenen cihazlara göre karşılaştır.",
              "Compare 16 ROMs by features, ratings and supported devices."
            ),
            pageLink(
              "mobiledevices",
              null,
              "Desteklenen telefonlar",
              "Supported phones",
              "Telefonunun hangi ROM'lar tarafından resmi olarak desteklendiğini gör.",
              "See which ROMs officially support your phone."
            )
          ])
        ]
      ),
      section(
        "preparation-and-backup",
        "archive",
        "Hazırlık ve yedekleme: her şey silinecek",
        "Preparation and backup: everything will be erased",
        [
          p(
            "Önyükleyici kilidini açmak ve veri bölümünü biçimlendirmek ortak depolamadaki her şeyi, uygulama verilerini ve hesap oturumlarını siler. En sık kaybedilenler fotoğraflardan önce iki faktörlü doğrulama uygulamalarının tohumları, Signal yedeği, WhatsApp sohbetleri, tarayıcı oturumları ve eSIM profilidir. Yedeklerini telefonun kendi hesabından bağımsız, bilgisayarda ayrı bir klasörde veya şifreli bir diskte tut.",
            "Unlocking the bootloader and formatting the data partition erases everything in shared storage, app data and account sessions. What people miss most before photos are two-factor authentication seeds, Signal backups, WhatsApp chats, browser sessions and the eSIM profile. Keep backups independent of the phone account, in a separate folder on your computer or on an encrypted disk."
          ),
          code(
            "Ortak depolamayı ve uygulama listesini yedekleme",
            "Backing up shared storage and the app list",
            "# Confirm the device is connected and authorised\nadb devices\n\n# Keep a list of installed packages for reference\nadb shell pm list packages -f > installed-packages.txt\n\n# Copy photos, downloads and documents to a local folder\nmkdir -p backup/DCIM backup/Download backup/Documents\nadb pull /sdcard/DCIM backup/DCIM\nadb pull /sdcard/Download backup/Download\nadb pull /sdcard/Documents backup/Documents",
            "adb pull uygulama verilerini kopyalamaz; bankacılık, mesajlaşma ve kimlik doğrulama uygulamalarının kendi dışa aktarma veya yedekleme özelliklerini ayrıca kullanın.",
            "adb pull does not copy app data; also use the export or backup features of banking, messaging and authenticator apps separately."
          ),
          checklist([
            ["Fotoğraf, video, belge ve indirilenler güvenli bir diske kopyalandı.", "Photos, videos, documents and downloads are copied to a safe drive."],
            ["Kişiler, mesajlar, arama geçmişi ve 2FA yedek kodları dışa aktarıldı.", "Contacts, messages, call history and 2FA backup codes were exported."],
            ["Signal, WhatsApp ve diğer mesaj uygulamalarının yedeği alındı.", "Backups of Signal, WhatsApp and other messaging apps were taken."],
            ["eSIM profilinin operatör tarafından yeniden indirilebileceği doğrulandı.", "It was verified that the eSIM profile can be re-downloaded from the carrier."],
            ["Google ve Xiaomi gibi hesaplardan çıkış yapıldı; ekran kilidi ve parmak izi kaldırıldı.", "Signed out of Google and Xiaomi accounts; screen lock and fingerprints removed."],
            ["Pil en az %60, şarj adaptörü ve orijinal USB kablo hazır.", "Battery is at least 60%, charger and original USB cable are ready."]
          ]),
          callout(
            "warn",
            "FRP ve hesap kilidi",
            "FRP and account lock",
            "Kurulumdan önce Google, Xiaomi, Samsung veya Huawei hesabından çıkış yapmak Factory Reset Protection kilidini önler. Bazı ROM'larda ilk açılışta hesap doğrulaması istenebilir; hesap bilgilerini yedekte tutun.",
            "Signing out of Google, Xiaomi, Samsung or Huawei accounts before installation prevents Factory Reset Protection lockouts. Some ROMs may ask for account verification on first boot; keep account details in your backup."
          ),
          links("Yedekleme rehberleri", "Backup guides", [
            pageLink(
              "article",
              "free-your-phone-android-guide",
              "Telefonunu özgürleştir: yedekleme bölümü",
              "Free your phone: backup section",
              "TWRP yedeği, IMEI/EFS uyarıları ve veri taşıma.",
              "TWRP backup, IMEI/EFS warnings and data migration."
            ),
            pageLink(
              "article",
              "linux-backup-and-data-recovery",
              "Yedekleme ve veri kurtarma rehberi",
              "Backup and data recovery guide",
              "3-2-1 kuralı ve güvenilir yedekleme araçları.",
              "The 3-2-1 rule and reliable backup tools."
            )
          ])
        ]
      ),
      section(
        "tools",
        "terminal",
        "Araç kutusu: ADB, fastboot ve sürücüler",
        "Toolbox: ADB, fastboot and drivers",
        [
          p(
            "Android platform-tools paketindeki adb ve fastboot, bilgisayar ile telefon arasındaki tüm kurulum işlemlerinin temelidir. Linux'ta dağıtımın paket yöneticisinden, Windows ve macOS'ta Google'ın Android Developer sitesindeki resmi platform-tools zip dosyasından kurulur. Üçüncü taraf adı bilinmeyen araçları veya eski sürümleri kullanmayın.",
            "adb and fastboot from the Android platform-tools package are the foundation of every installation step between the computer and phone. On Linux install them from your distribution's package manager; on Windows and macOS use the official platform-tools zip from Google's Android Developer site. Avoid unknown third-party tools or outdated versions."
          ),
          code(
            "Platform araçlarını kurma",
            "Installing platform tools",
            "# Debian / Ubuntu / Linux Mint\nsudo apt install android-tools-adb android-tools-fastboot\n\n# Fedora\nsudo dnf install android-tools\n\n# Arch Linux\nsudo pacman -S android-tools\n\n# macOS (Homebrew)\nbrew install --cask android-platform-tools\n\n# Verify the tools\nadb version\nfastboot --version",
            "Windows'ta platform-tools zip dosyasını C:\\platform-tools gibi kısa bir yola çıkarın ve komut istemini o klasörde açın. Linux'ta cihaz bağlanmıyorsa üretici USB kimliği için udev kurallarını ekleyin.",
            "On Windows extract the platform-tools zip to a short path such as C:\\platform-tools and open a terminal in that folder. If the device is not detected on Linux add udev rules for the vendor USB ID."
          ),
          table(
            ["Komut", "Ne yapar?", "Ne zaman kullanılır?"],
            ["Command", "What it does", "When to use it"],
            [
              ["adb devices", "Bağlı ve yetkili cihazları listeler.", "Başlamadan önce bağlantıyı doğrulamak için."],
              ["adb reboot bootloader", "Cihazı fastboot/bootloader moduna yeniden başlatır.", "Kilit açma, recovery veya imaj yazma öncesi."],
              ["fastboot devices", "Fastboot modundaki cihazı listeler.", "Her fastboot komutundan önce."],
              ["fastboot getvar current-slot", "A/B cihazlarda etkin slotu gösterir.", "Slot değiştirmeden veya imaj yazmadan önce."],
              ["fastboot reboot fastboot", "Cihazı fastbootd moduna geçirir.", "Dinamik bölümler (super, system) için."],
              ["adb sideload <dosya>.zip", "Kurtarma modunda ZIP paketini kurar.", "ROM veya GApps yüklerken."],
              ["fastboot reboot", "Cihazı normal açılışa yeniden başlatır.", "İmaj yazma tamamlandıktan sonra."]
            ],
            [
              ["adb devices", "Lists connected and authorised devices.", "To confirm the connection before starting."],
              ["adb reboot bootloader", "Reboots the phone into fastboot/bootloader mode.", "Before unlocking, recovery or flashing images."],
              ["fastboot devices", "Lists the device in fastboot mode.", "Before every fastboot command."],
              ["fastboot getvar current-slot", "Shows the active slot on A/B devices.", "Before switching slots or flashing images."],
              ["fastboot reboot fastboot", "Switches the phone into fastbootd mode.", "For dynamic partitions (super, system)."],
              ["adb sideload <file>.zip", "Installs a ZIP package from recovery.", "When flashing a ROM or GApps."],
              ["fastboot reboot", "Reboots the phone to normal boot.", "After flashing images."]
            ]
          ),
          p(
            "Telefonda Geliştirici seçeneklerini açmak için Ayarlar > Telefon hakkında bölümündeki yapı numarasına yedi kez dokunun. Ardından Geliştirici seçeneklerinde USB hata ayıklama ve OEM kilidini açma seçeneklerini etkinleştirin. Telefonu bilgisayara bağladığınızda ekranda çıkan RSA parmak izi onayını kabul edin.",
            "To enable Developer options on the phone tap the build number seven times in Settings > About phone. Then enable USB debugging and OEM unlocking in Developer options. Accept the RSA fingerprint prompt on the phone when connecting it to the computer."
          ),
          callout(
            "warn",
            "Bağlantı sorunlarında paniğe kapılmayın",
            "Do not panic over connection problems",
            "Windows'ta üretici USB sürücüsü gerekebilir; Linux'ta udev kuralları ve kullanıcı grubu izinleri önemlidir. Kablo yalnızca şarj kablosuysa veri aktarımı yapmaz. Farklı bir USB 2.0 portu ve orijinal kablo çoğu sorunu çözer.",
            "On Windows a vendor USB driver may be required; on Linux udev rules and user group permissions matter. A charge-only cable cannot transfer data. A different USB 2.0 port and the original cable solve most issues."
          )
        ]
      ),
      section(
        "bootloader-unlock",
        "key",
        "Önyükleyici kilidini açma ve marka politikaları",
        "Unlocking the bootloader and brand policies",
        [
          p(
            "Özel ROM, kurtarma veya root yüklemenin ilk teknik şartı önyükleyici kilidini açmaktır. Kilit açma tüm verileri siler, bazı üreticilerde garantiyi geçersiz kılar ve Knox sayacı gibi kalıcı izler bırakabilir. Markalar arasında politika farkları büyüktür; aşağıdaki tablo genel bir özettir, cihazının resmi kaynağını her zaman esas al.",
            "The first technical requirement for installing a custom ROM, recovery or root is unlocking the bootloader. Unlocking erases all data, can void the warranty on some brands and may leave permanent traces such as the Knox counter. Policies vary widely between brands; the table below is a general summary, always rely on your device's official source."
          ),
          table(
            ["Marka / aile", "Kilit açma durumu", "Dikkat edilecekler"],
            ["Brand / family", "Unlock status", "Things to watch"],
            [
              ["Google Pixel", "fastboot ile açılır", "OEM kilidini açma açık olmalı; veriler silinir."],
              ["Xiaomi / POCO / Redmi", "Mi Unlock hesabı ve bekleme süresi", "Bekleme süresi modele ve bölgeye göre değişir; hesaptan çıkış yapmayın."],
              ["Samsung", "Bölgeye göre değişir; Odin/Download modu", "Knox sayacı kalıcı olarak artar; bazı modellerde kilit açılamaz."],
              ["OnePlus", "Çoğu modelde fastboot", "Yeni bölgesel modellerde kısıt olabilir."],
              ["Motorola", "Resmi kilit açma kodu", "Kod Motorola sitesinden cihaz kimliğiyle istenir."],
              ["Nothing / Fairphone", "Geliştirici dostu", "Resmi adımları izleyin; veriler silinir."],
              ["Oppo / Realme / vivo", "Sınırlı veya kapalı", "Birçok modelde resmi kilit açma yok; satın almadan önce doğrulayın."],
              ["Huawei / Honor", "Çoğu modelde kapalı", "Resmi kilit açma desteği çoğunlukla yoktur."]
            ],
            [
              ["Google Pixel", "Unlocked with fastboot", "OEM unlocking must be enabled; data is erased."],
              ["Xiaomi / POCO / Redmi", "Mi Unlock account and waiting period", "Waiting time varies by model and region; do not sign out of the account."],
              ["Samsung", "Varies by region; Odin/Download mode", "Knox counter is permanently tripped; some models cannot be unlocked."],
              ["OnePlus", "fastboot on most models", "Newer regional models may be restricted."],
              ["Motorola", "Official unlock code", "Code is requested on Motorola's site with the device ID."],
              ["Nothing / Fairphone", "Developer friendly", "Follow the official steps; data is erased."],
              ["Oppo / Realme / vivo", "Limited or unavailable", "Many models have no official unlock; verify before buying."],
              ["Huawei / Honor", "Locked on most models", "Official unlock support is mostly absent."]
            ]
          ),
          code(
            "Pixel ve fastboot destekli cihazlarda tipik kilit açma akışı",
            "Typical unlock flow on Pixel and fastboot-capable devices",
            "# 1) Enable Developer options, OEM unlocking and USB debugging\n# 2) Confirm the computer is authorised\nadb devices\n\n# 3) Reboot to bootloader\nadb reboot bootloader\nfastboot devices\n\n# 4) Unlock (this wipes all user data)\nfastboot flashing unlock\n\n# 5) Confirm on the phone with the volume keys, then reboot\nfastboot reboot",
            "Xiaomi'de Mi Unlock Tool ve Mi hesabı gerekir; Samsung'ta Download modu ve Odin kullanılır. Komutları cihazına özel resmi talimattan doğrulamadan çalıştırmayın.",
            "Xiaomi requires Mi Unlock Tool and a Mi account; Samsung uses Download mode and Odin. Do not run commands without verifying them against your device's official instructions."
          ),
          callout(
            "warn",
            "Kilidi keyfi olarak kapatmayın",
            "Do not relock the bootloader casually",
            "GrapheneOS dışındaki çoğu ROM'da önyükleyici açık kalmalıdır. İmzası doğrulanmamış bir imajla 'fastboot flashing lock' çalıştırmak cihazı açılmaz hale getirebilir. Yeniden kilitleme yalnızca ROM resmi olarak destekliyorsa ve resmi adımlarla yapılmalıdır.",
            "The bootloader must stay unlocked with most ROMs other than GrapheneOS. Running 'fastboot flashing lock' with an unverified image can make the phone unbootable. Re-lock only when the ROM officially supports it and only through the official steps."
          )
        ]
      ),
      section(
        "recovery-and-slots",
        "hard-drive",
        "Recovery, A/B slotları ve fastbootd mantığı",
        "Recovery, A/B slots and fastbootd logic",
        [
          p(
            "Kurtarma (recovery) bölümü telefon açılmadığında veya yeni bir sistem yüklemek istediğinizde çalışan küçük bir ortamdır. Stok kurtarma yalnızca üreticinin imzalı güncellemelerini kabul eder; Lineage Recovery, crDroid recovery, Evolution X recovery, TWRP ve OrangeFox gibi özel kurtarmalar ROM paketlerini ve ek paketleri yükleyebilir. Modern cihazlarda kurtarma ayrı bir bölüm olmayabilir; A/B slotlu cihazlarda kurtarma önyükleme imajının içinde yer alır ve init_boot veya vendor_boot gibi ek bölümler kullanılabilir.",
            "The recovery partition is a small environment that runs when the phone will not boot or when you want to install a new system. Stock recovery accepts only vendor-signed updates; custom recoveries such as Lineage Recovery, crDroid recovery, Evolution X recovery, TWRP and OrangeFox can install ROM packages and add-ons. On modern devices recovery may not be a separate partition; on A/B devices it lives inside the boot image and extra partitions such as init_boot or vendor_boot may be used."
          ),
          p(
            "A/B slotlu cihazlarda sistem iki kopya halinde tutulur (slot A ve slot B) ve güncellemeler etkin olmayan slota yazılır. Yanlış slota imaj yazmak veya slotu zorla değiştirmek açılış sorunlarına yol açar. Kurulumdan önce etkin slotu okumak ve resmi adımlarda hangi bölümlerin yazılacağını görmek gerekir. Dinamik bölümlerde (super) bazı işlemler bootloader yerine fastbootd içinde yapılır.",
            "A/B slot devices keep two copies of the system (slot A and slot B) and updates are written to the inactive slot. Flashing the wrong slot or forcing a slot change causes boot issues. Read the active slot before installation and check which partitions the official steps write. On dynamic partitions (super) some operations run inside fastbootd instead of the bootloader."
          ),
          code(
            "Slot, kurtarma ve sideload kontrolleri",
            "Slot, recovery and sideload checks",
            "# Read the active slot before touching any partition\nfastboot getvar current-slot\n\n# Enter fastbootd when the instructions require it for dynamic partitions\nfastboot reboot fastboot\n\n# Flash a recovery image (only if your device uses a separate recovery partition)\nfastboot flash recovery recovery.img\n\n# Boot into recovery from fastboot without flashing (not supported on every device)\nfastboot boot recovery.img\n\n# Sideload the ROM ZIP from recovery's Apply from ADB menu\nadb sideload rom.zip",
            "fastboot boot her cihazda desteklenmez; bazı üreticiler bu komutu engeller. Recovery menüsünden çıkmadan önce işlemin tamamlandığından emin olun; yazma sırasında kabloyu çekmeyin.",
            "fastboot boot is not supported on every device; some vendors block it. Make sure the operation has finished before leaving the recovery menu; do not unplug while writing."
          ),
          callout(
            "info",
            "Gereksiz yere iki slota da yazmayın",
            "Do not flash both slots unless instructed",
            "Bazı ROM'lar (örneğin magisk yamalı önyükleme imajı) her iki slota yazmayı ister; bazıları ise yalnızca etkin slota yazılmasını söyler. Komutları cihazının resmi kurulum sayfasından kopyalayın, tahmin etmeyin.",
            "Some ROMs (for example a Magisk-patched boot image) require writing to both slots; others say to write only to the active slot. Copy commands from your device's official installation page instead of guessing."
          )
        ]
      ),
      section(
        "download-and-verification",
        "download",
        "Resmi kaynaktan indirme ve dosya doğrulama",
        "Downloading from official sources and verifying files",
        [
          p(
            "Kurulum için tipik olarak dört dosya türü gerekir: ROM ZIP paketi, recovery veya boot imajı, gerekirse firmware paketi ve isteğe bağlı GApps. Dosyaları yalnızca projenin resmi indirme sayfasından, resmi GitHub/GitLab deposundan veya resmi topluluk kanalından alın. Üçüncü taraf sitelerden gelen yeniden paketlenmiş dosyalar reklam, zararlı yazılım veya uyumsuz firmware içerebilir.",
            "Installation typically needs four file types: the ROM ZIP package, a recovery or boot image, a firmware package if required and optional GApps. Get files only from the project's official download page, official GitHub/GitLab repository or official community channel. Repackaged files from third-party sites can contain ads, malware or incompatible firmware."
          ),
          p(
            "İndirme sonrası dosyaların SHA-256 özetini resmi sayfadaki değerle karşılaştırın. Proje GPG imzası yayınlıyorsa imzayı da doğrulayın. Eşleşmeyen veya yarım inmiş bir dosyayı kullanmak kurulumun yarıda kalmasına ya da güvenlik açığı oluşmasına yol açar. Arşivden çıkarılan dosyaların adlarını da resmi talimatla karşılaştırın.",
            "After downloading, compare each file's SHA-256 digest with the value on the official page. If the project publishes a GPG signature, verify that as well. Using a mismatched or partial file can abort the installation or introduce a security risk. Also compare the extracted file names with the official instructions."
          ),
          code(
            "İndirilen dosyaların özetini ve imzasını doğrulama",
            "Verifying the digest and signature of downloaded files",
            "# Compare the SHA-256 hash with the official download page\nsha256sum lineage-*.zip recovery.img\n\n# When the project provides a checksum file\nsha256sum -c checksums.sha256\n\n# When a detached GPG signature is available\ngpg --verify recovery.img.sig recovery.img",
            "Dosya adlarını kendi indirdiğiniz dosyalarla değiştirin. Windows'ta PowerShell'de Get-FileHash -Algorithm SHA256 <dosya> kullanılabilir.",
            "Replace the file names with the files you downloaded. On Windows PowerShell you can use Get-FileHash -Algorithm SHA256 <file>."
          ),
          callout(
            "warn",
            "Anti-rollback ve eski firmware tuzağı",
            "The anti-rollback and old firmware trap",
            "Xiaomi gibi üreticilerde anti-rollback koruması, daha eski bir firmware'e dönmeyi kalıcı olarak engeller. ROM'un istediği firmware sürümünden eski veya yeni bir stok yazılımla kurulum yapmak açılış sorunlarına neden olabilir. Resmi kurulum sayfasındaki firmware uyarılarını atlamayın.",
            "On vendors such as Xiaomi anti-rollback protection permanently blocks downgrading to older firmware. Installing on top of stock software older or newer than the ROM requires can cause boot problems. Do not skip firmware warnings on the official installation page."
          ),
          links("Resmi doğrulama kaynakları", "Official verification sources", [
            ext("https://wiki.lineageos.org/", "LineageOS Wiki", "Cihaz sayfaları, imajlar ve imza doğrulama adımları.", "Device pages, images and signature verification steps."),
            ext("https://grapheneos.org/install/", "GrapheneOS Installation", "Web yükleyici ve komut satırı kurulum belgeleri.", "Web installer and command-line installation documentation."),
            ext("https://grapheneos.org/install/cli", "GrapheneOS CLI install", "Sürüm imzaları ve komut satırı doğrulama adımları.", "Release signatures and command-line verification steps."),
            ext("https://developers.google.com/android/images", "Google Pixel Factory Images", "Stok yazılıma dönüş ve fabrika imajı doğrulaması.", "Returning to stock and factory image verification.")
          ])
        ]
      ),
      section(
        "installation-flow",
        "package",
        "Evrensel kurulum akışı ve yükleyiciler",
        "Universal installation flow and installers",
        [
          p(
            "Aşağıdaki sıra özel recovery ve sideload kullanan ROM'lar için ortak akıştır. GrapheneOS, CalyxOS, /e/OS ve iodéOS gibi kendi yükleyicisini sunan ROM'larda dosya indirme, kilidi açma ve imaj yazma adımlarının çoğunu yükleyici yapar; yine de cihazın codename'ini, firmware gereksinimini ve ilk açılış ayarlarını kontrol etmek size kalır.",
            "The sequence below is the shared flow for ROMs that use custom recovery and sideload. ROMs with their own installer (GrapheneOS, CalyxOS, /e/OS and iodéOS) handle most of downloading, unlocking and flashing through the installer; checking the device codename, firmware requirement and first-boot settings is still up to you."
          ),
          steps([
            ["Codename'i, model bölgesini ve firmware gereksinimini doğrula.", "Verify the codename, model region and firmware requirement."],
            ["Yedekleri al, hesaplardan çıkış yap ve ekran kilidini kaldır.", "Take backups, sign out of accounts and remove the screen lock."],
            ["Önyükleyici kilidini aç ve ADB/fastboot bağlantısını doğrula.", "Unlock the bootloader and verify ADB/fastboot connectivity."],
            ["Resmi talimata göre recovery/boot/vendor_boot imajını yükle.", "Flash the recovery/boot/vendor_boot image according to the official instructions."],
            ["Kurtarma moduna başlat ve tüm verileri biçimlendir (Format data).", "Boot into recovery and format all data (Format data)."],
            ["ROM ZIP'ini Apply from ADB üzerinden sideload et.", "Sideload the ROM ZIP through Apply from ADB."],
            ["Gerekliyse uygun GApps paketini ilk açılıştan önce sideload et.", "If needed, sideload the matching GApps package before first boot."],
            ["Sistemi yeniden başlat ve ilk açılışın tamamlanmasını bekle.", "Reboot to system and wait for first boot to complete."],
            ["Ağ, kamera, arama ve OTA güncellemesini kontrol et; uygulama kaynaklarını kur.", "Check network, camera, calls and OTA updates; set up app sources."]
          ]),
          code(
            "Recovery kurulumunun ortak iskeleti",
            "Common skeleton of a recovery-based installation",
            "# Boot the phone into bootloader mode and confirm detection\nadb reboot bootloader\nfastboot devices\n\n# Flash the recovery image for your exact codename\nfastboot flash recovery recovery.img\n\n# Reboot into recovery (use the key combination or fastboot boot if supported)\n# Inside recovery: Factory reset > Format data / format data\n#                    Apply update > Apply from ADB\nadb sideload rom.zip\n\n# Optional: sideload GApps or other add-ons before the first reboot\n# adb sideload gapps-arm64.zip\n\n# Reboot to system and wait for the first boot\nfastboot reboot",
            "Her ROM'un recovery dosya adı ve yükleme komutu farklı olabilir. Buradaki rom.zip, recovery.img ve gapps-arm64.zip adlarını kendi dosyalarınızla değiştirin ve cihaz sayfasındaki sırayı izleyin.",
            "Each ROM's recovery file name and flashing command can differ. Replace rom.zip, recovery.img and gapps-arm64.zip with your own files and follow the order on the device page."
          ),
          p(
            "Kendi yükleyicisini sunan ROM'larda akış daha kısadır: GrapheneOS web yükleyicisi masaüstü tarayıcıda WebUSB ile çalışır ve imajları doğrulayıp önyükleyiciyi sonunda yeniden kilitler. CalyxOS device-flasher komut satırından çalışan yönlendirmeli bir araçtır. /e/OS Easy Installer ve iodéOS yükleyicisi grafik arayüz sunar; yine de önyükleyici kilidini açma onaylarını telefonda sizin vermeniz gerekir.",
            "ROMs with their own installers have a shorter flow: the GrapheneOS web installer runs in a desktop browser with WebUSB, verifies the images and re-locks the bootloader at the end. The CalyxOS device-flasher is a guided command-line tool. The /e/OS Easy Installer and iodéOS installer offer graphical interfaces; you still approve bootloader unlock prompts on the phone."
          ),
          callout(
            "tip",
            "İlk açılış sabır ister",
            "First boot takes patience",
            "İlk açılış yeni şifreleme anahtarlarının oluşturulması nedeniyle 5–15 dakika sürebilir. Bu süre boyunca telefonu kapatmayın, düğmelerle kesmeyin ve şarjda tutun. Ekran bir süre açılış logosunda kalabilir; bu normaldir.",
            "First boot can take 5–15 minutes while new encryption keys are generated. Do not power off or interrupt with buttons during this time and keep the phone charging. The boot logo may stay on screen for a while; this is normal."
          )
        ]
      ),
      section(
        "rom-examples",
        "smartphone",
        "Sitedeki 16 ROM için kurulum örnekleri ve özel notlar",
        "Installation examples and specific notes for all 16 ROMs on the site",
        [
          p(
            "Aşağıdaki tablo her ROM'un kurulum yöntemini ve en kritik uyarısını özetler. Her ROM için ayrıntılı adımlar, kod örnekleri, sorun giderme ve resmi bağlantılar PickFOSS'taki kurulum rehberi sayfasında yer alır. Bir ROM'a başlamadan önce kendi rehberini açın ve cihazınızın codename'ini oradaki notlarla doğrulayın.",
            "The table below summarises each ROM's installation method and its most critical warning. Detailed steps, code examples, troubleshooting and official links for each ROM are on its dedicated installation guide page on PickFOSS. Before starting with a ROM, open its guide and verify your device codename against the notes there."
          ),
          table(
            ["ROM", "Kurulum yöntemi", "Kritik not"],
            ["ROM", "Installation method", "Critical note"],
            [
              ["LineageOS", "Lineage Recovery + sideload", "Cihaz wiki'si esas alınmalı; GApps ilk açılıştan önce eklenmeli."],
              ["GrapheneOS", "Web yükleyici / CLI", "Yalnızca resmi destekli Pixel; sonunda önyükleyici yeniden kilitlenir."],
              ["CalyxOS", "device-flasher / fastboot", "Resmi destek listesi; microG ilk açılışta seçilir."],
              ["/e/OS", "Easy Installer / cihaz rehberi", "Model ve stok firmware sürümü eşleşmeli; microG dahil."],
              ["PixelOS", "Recovery + sideload", "Belirli stok firmware ister; GApps dahil."],
              ["crDroid", "crDroid recovery + sideload", "Vanilla ve GApps varyantından doğru olanı seç."],
              ["Evolution X", "Recovery + sideload", "Temiz kurulum önerilir; GApps dahil."],
              ["DerpFest", "Recovery + sideload", "Aynı modelin varyantlarına dikkat; cihaz sayfasını izle."],
              ["Project Elixir", "Recovery + sideload", "Önerilen firmware ve recovery şart; GApps dahil."],
              ["AlphaDroid", "Recovery + sideload", "GApps veya vanilla varyantı; Android 16 tabanlı."],
              ["RisingOS Revived", "Recovery + sideload", "Cihaza özel stabilite ve şifreleme uyarılarını oku."],
              ["VoltageOS", "Recovery + sideload", "Google servisi yok (vanilla); SourceForge resmi derlemesi."],
              ["Nameless AOSP", "Recovery + sideload", "Arşiv derlemesi, Android 14; günlük kullanımda riskli."],
              ["Infinity-X", "Recovery + sideload", "GApps/vanilla varyantı ve firmware uyumu kontrol edilmeli."],
              ["OmniROM", "Recovery + sideload", "Vanilla; güncelleme temposu yavaş."],
              ["iodéOS", "iodéOS yükleyici / manuel", "Resmi destek listesi; reklam ve izleyici engelleyici dahil."]
            ],
            [
              ["LineageOS", "Lineage Recovery + sideload", "Follow the device wiki; add GApps before first boot."],
              ["GrapheneOS", "Web installer / CLI", "Officially supported Pixel only; bootloader re-locks at the end."],
              ["CalyxOS", "device-flasher / fastboot", "Official support list; microG chosen on first boot."],
              ["/e/OS", "Easy Installer / device guide", "Model and stock firmware must match; microG included."],
              ["PixelOS", "Recovery + sideload", "Requires a specific stock firmware; GApps included."],
              ["crDroid", "crDroid recovery + sideload", "Choose the correct vanilla or GApps variant."],
              ["Evolution X", "Recovery + sideload", "Clean install recommended; GApps included."],
              ["DerpFest", "Recovery + sideload", "Watch variants of the same model; follow the device page."],
              ["Project Elixir", "Recovery + sideload", "Recommended firmware and recovery required; GApps included."],
              ["AlphaDroid", "Recovery + sideload", "GApps or vanilla variant; Android 16-based."],
              ["RisingOS Revived", "Recovery + sideload", "Read device-specific stability and encryption warnings."],
              ["VoltageOS", "Recovery + sideload", "No Google services (vanilla); official SourceForge build."],
              ["Nameless AOSP", "Recovery + sideload", "Archived Android 14 build; risky for daily use."],
              ["Infinity-X", "Recovery + sideload", "Check GApps/vanilla variant and firmware compatibility."],
              ["OmniROM", "Recovery + sideload", "Vanilla; slow update cadence."],
              ["iodéOS", "iodéOS installer / manual", "Official support list; ad and tracker blocker included."]
            ]
          ),
          p(
            "Kurulum ailelerine göre pratik farklar: LineageOS'ta her cihazın wiki sayfası ek bölümler (vendor_boot, dtbo) isteyebilir; GrapheneOS'ta işlemi web yükleyicisi yürütür ve yeniden kilitler; CalyxOS, /e/OS ve iodéOS'ta önyükleyici kilidini yükleyici yönlendirir; PixelOS, Evolution X, DerpFest, Project Elixir ve Nameless AOSP Google uygulamalarıyla gelir; crDroid, AlphaDroid, RisingOS ve Infinity-X'te doğru varyantı seçmek gerekir; VoltageOS ve OmniROM Google'sız gelir; Nameless AOSP arşivlenmiştir ve güncel güvenlik yamaları almaz.",
            "Practical differences by installation family: on LineageOS each device wiki may require extra partitions (vendor_boot, dtbo); on GrapheneOS the web installer performs and re-locks the process; on CalyxOS, /e/OS and iodéOS the installer guides the unlock; PixelOS, Evolution X, DerpFest, Project Elixir and Nameless AOSP ship with Google apps; crDroid, AlphaDroid, RisingOS and Infinity-X require picking the right variant; VoltageOS and OmniROM are de-Googled; Nameless AOSP is archived and receives no current security patches."
          ),
          links("16 ROM'un ayrıntılı kurulum rehberi", "Detailed installation guide for each of the 16 ROMs", [
            romGuideLink("lineageos", "LineageOS", "Lineage wiki + Lineage Recovery", "Lineage wiki + Lineage Recovery", "sideload ve isteğe bağlı GApps.", "sideload and optional GApps."),
            romGuideLink("grapheneos", "GrapheneOS", "Web yükleyici veya CLI", "Web installer or CLI", "sandboxed Play ve yeniden kilitleme.", "sandboxed Play and re-locking."),
            romGuideLink("calyxos", "CalyxOS", "device-flasher veya fastboot", "device-flasher or fastboot", "microG tercihi ve OTA.", "microG choice and OTA."),
            romGuideLink("eos", "/e/OS", "Easy Installer veya cihaz rehberi", "Easy Installer or device guide", "microG, App Lounge ve gizlilik.", "microG, App Lounge and privacy."),
            romGuideLink("pixelos", "PixelOS", "Recovery + sideload", "Recovery + sideload", "firmware kontrolü ve Pixel deneyimi.", "firmware check and Pixel experience."),
            romGuideLink("crdroid", "crDroid", "crDroid recovery + sideload", "crDroid recovery + sideload", "vanilla/GApps varyantı ve özelleştirme.", "vanilla/GApps variant and customisation."),
            romGuideLink("evolutionx", "Evolution X", "Recovery + sideload", "Recovery + sideload", "temiz kurulum ve Evolver menüsü.", "clean install and Evolver menu."),
            romGuideLink("derpfest", "DerpFest", "Recovery + sideload", "Recovery + sideload", "cihaz varyantı ve Pixel özellikleri.", "device variants and Pixel features."),
            romGuideLink("projectelixir", "Project Elixir", "Recovery + sideload", "Recovery + sideload", "önerilen firmware ve Elixir ayarları.", "recommended firmware and Elixir settings."),
            romGuideLink("alphadroid", "AlphaDroid", "Recovery + sideload", "Recovery + sideload", "GApps/vanilla varyantı ve Material You.", "GApps/vanilla variant and Material You."),
            romGuideLink("risingos", "RisingOS Revived", "Recovery + sideload", "Recovery + sideload", "stabilite notları ve oyun araçları.", "stability notes and gaming tools."),
            romGuideLink("voltageos", "VoltageOS", "Recovery + sideload", "Recovery + sideload", "Google'sız kurulum ve SourceForge derlemesi.", "de-Googled install and SourceForge build."),
            romGuideLink("nameless", "Nameless AOSP", "Recovery + sideload", "Recovery + sideload", "arşiv derlemesi ve risk uyarıları.", "archived build and risk warnings."),
            romGuideLink("infinityx", "Infinity-X", "Recovery + sideload", "Recovery + sideload", "varyant seçimi, tema ve oyun ayarları.", "variant choice, theme and gaming settings."),
            romGuideLink("omnirom", "OmniROM", "Recovery + sideload", "Recovery + sideload", "vanilla kurulum ve güncelleme uyarısı.", "vanilla install and update warning."),
            romGuideLink("iodeos", "iodéOS", "iodéOS yükleyici veya manuel", "iodéOS installer or manual", "engelleyici ve gizlilik ayarları.", "blocker and privacy settings.")
          ])
        ]
      ),
      section(
        "gapps-and-compatibility",
        "sparkles",
        "Google servisleri, varyantlar ve Play Integrity",
        "Google services, variants and Play Integrity",
        [
          p(
            "ROM'lar Google servisleri konusunda farklı tercihler sunar. LineageOS, VoltageOS ve OmniROM Google servisleri olmadan gelir (vanilla); GrapheneOS sandboxed Google Play'i isteğe bağlı sunar; CalyxOS ve /e/OS microG kullanır; PixelOS, Evolution X, DerpFest, Project Elixir ve Nameless AOSP Google uygulamaları dahil gelir; crDroid, AlphaDroid, RisingOS ve Infinity-X ise GApps ve vanilla varyantlarını ayrı ayrı yayınlar. iodéOS Google servisleri olmadan kendi engelleyicisiyle gelir.",
            "ROMs make different choices about Google services. LineageOS, VoltageOS and OmniROM ship without Google services (vanilla); GrapheneOS offers sandboxed Google Play optionally; CalyxOS and /e/OS use microG; PixelOS, Evolution X, DerpFest, Project Elixir and Nameless AOSP include Google apps; crDroid, AlphaDroid, RisingOS and Infinity-X publish separate GApps and vanilla variants. iodéOS ships without Google services with its own blocker."
          ),
          table(
            ["Google servisleri", "Ne sağlar?", "Sitedeki ROM'lar"],
            ["Google services", "What it provides", "ROMs on the site"],
            [
              ["Yok (vanilla)", "Google bağımlılığı olmadan temel AOSP deneyimi; uygulamalar F-Droid/Aurora ile kurulur.", "LineageOS (isteğe bağlı GApps), VoltageOS, OmniROM, iodéOS"],
              ["Sandboxed Play", "Google Play uygulamalarını normal hesap kurulumu olmadan kum havuzunda çalıştırır.", "GrapheneOS"],
              ["microG", "Google servislerinin açık kaynak yeniden uygulaması; push ve konum gibi API'ler.", "CalyxOS (isteğe bağlı), /e/OS (dahil)"],
              ["GApps dahil", "Pixel/Google uygulamaları ve Play Store ilk açılışta hazırdır.", "PixelOS, Evolution X, DerpFest, Project Elixir, Nameless AOSP"],
              ["GApps veya vanilla varyantı", "İndirme sayfasında iki ayrı derleme; doğru olanı seçmek gerekir.", "crDroid, AlphaDroid, RisingOS Revived, Infinity-X"]
            ],
            [
              ["None (vanilla)", "Base AOSP experience without Google dependencies; apps come from F-Droid/Aurora.", "LineageOS (optional GApps), VoltageOS, OmniROM, iodéOS"],
              ["Sandboxed Play", "Runs Google Play apps inside a sandbox without a normal Google account setup.", "GrapheneOS"],
              ["microG", "Open-source reimplementation of Google services; APIs such as push and location.", "CalyxOS (optional), /e/OS (included)"],
              ["GApps included", "Pixel/Google apps and Play Store are ready on first boot.", "PixelOS, Evolution X, DerpFest, Project Elixir, Nameless AOSP"],
              ["GApps or vanilla variant", "Two separate builds on the download page; you must pick the right one.", "crDroid, AlphaDroid, RisingOS Revived, Infinity-X"]
            ]
          ),
          p(
            "GApps paketi ROM'un Android sürümü, mimarisi (genellikle arm64) ve boyutuyla uyumlu olmalıdır. LineageOS gibi vanilla ROM'larda GApps paketi ROM ile aynı kurtarma oturumunda, ilk açılıştan önce sideload edilir; sonradan eklemek veri silmeyi gerektirir. Aşırı büyük GApps paketleri (stock/full) sistem uygulamalarıyla çakışabilir; MindTheGapps veya küçük bir NikGapps paketi daha güvenlidir.",
            "The GApps package must match the ROM's Android version, architecture (usually arm64) and size. On vanilla ROMs such as LineageOS, GApps is sideloaded in the same recovery session before first boot; adding it later requires wiping data. Overly large GApps packages (stock/full) can conflict with system apps; MindTheGapps or a small NikGapps package is safer."
          ),
          callout(
            "warn",
            "Play Integrity ve bankacılık",
            "Play Integrity and banking",
            "Önyükleyici kilidi açık cihazlarda bankacılık, ödeme ve bazı kurumsal uygulamalar Play Integrity kontrolünü geçemeyebilir. Root kullanmıyorsanız bile bu durum ROM'dan ROM'a değişir. Kurulumdan sonra bankacılık uygulamalarını hemen test edin; root kullanacaksanız ikinci rehberdeki root gizleme bölümüne bakın.",
            "On devices with an unlocked bootloader banking, payment and some enterprise apps may fail Play Integrity checks. Even without root this varies from ROM to ROM. Test banking apps right after installation; if you plan to use root, read the root hiding section in the second guide."
          ),
          links("İlgili rehberler", "Related guides", [
            pageLink(
              "article",
              "custom-rom-root-customization-guide",
              "Custom ROM ve Root ile telefon özelleştirme",
              "Customising your phone with custom ROMs and root",
              "Root gizleme, Play Integrity ve modül yönetimi.",
              "Root hiding, Play Integrity and module management."
            ),
            pageLink(
              "article",
              "free-your-phone-android-guide",
              "Telefonunu özgürleştir: uygulama kaynakları",
              "Free your phone: app sources",
              "F-Droid, Aurora Store, Obtainium ve Play Integrity notları.",
              "F-Droid, Aurora Store, Obtainium and Play Integrity notes."
            ),
            pageLink(
              "mobileapps",
              null,
              "Mobil uygulamalar kataloğu",
              "Mobile apps catalogue",
              "926 açık kaynak Android uygulamasını kategorilere göre keşfet.",
              "Explore 926 open-source Android apps by category."
            )
          ])
        ]
      ),
      section(
        "first-boot-and-after",
        "shield-check",
        "İlk açılış ve kurulum sonrası kontrol listesi",
        "First boot and post-install checklist",
        [
          p(
            "İlk açılış tamamlandıktan sonra telefonu hemen günlük kullanıma açmadan önce temel donanım ve ağ işlevlerini doğrulayın. Kablosuz ağ, mobil veri, arama, SMS, kamera, hoparlör, mikrofon, GPS ve sensörleri sırayla test edin. VoLTE ve Wi-Fi arama operatöre ve ROM'a göre çalışmayabilir; bu durumu sonradan fark etmek yerine baştan bilmek plan yapmayı kolaylaştırır.",
            "After first boot, verify basic hardware and network functions before moving the phone to daily use. Test Wi-Fi, mobile data, calls, SMS, camera, speaker, microphone, GPS and sensors in turn. VoLTE and Wi-Fi calling may not work depending on carrier and ROM; knowing this early makes planning easier than discovering it later."
          ),
          checklist([
            ["Wi-Fi, mobil veri, arama, SMS, kamera, ses ve sensörler test edildi.", "Wi-Fi, mobile data, calls, SMS, camera, audio and sensors were tested."],
            ["Ayarlar > Güncelleme bölümünden OTA güncellemesi kontrol edildi.", "Checked for an OTA update in Settings > Updates."],
            ["F-Droid, Aurora Store veya Obtainium gibi uygulama kaynakları kuruldu.", "App sources such as F-Droid, Aurora Store or Obtainium are installed."],
            ["Banka, kimlik ve kurumsal uygulamalarda Play Integrity davranışı test edildi.", "Play Integrity behaviour was tested in banking, identity and enterprise apps."],
            ["Yedekler geri yüklendi ve yeni bir yedekleme planı kuruldu.", "Backups were restored and a new backup routine is in place."],
            ["Ekran kilidi, SIM PIN'i ve cihaz bulma özelliği etkinleştirildi.", "Screen lock, SIM PIN and device finding are enabled."]
          ]),
          p(
            "Kurulum sonrası uygulama ihtiyacını F-Droid'deki açık kaynak kataloğundan veya PickFOSS Mobil Uygulamalar sayfasından karşılayabilirsin. Google Play gerektiren uygulamalar için ROM'un sunduğu yönteme (GApps, sandboxed Play, microG veya Aurora Store) uygun hesap ve izin ayarlarını yap. Gereksiz izinleri kapatmak ve yalnızca güvendiğin kaynaklardan uygulama kurmak telefonun güvenliğini belirleyen en önemli adımdır.",
            "You can meet your app needs after installation from the F-Droid open-source catalogue or the PickFOSS Mobile Apps page. For apps that require Google Play, configure accounts and permissions according to the ROM's method (GApps, sandboxed Play, microG or Aurora Store). Turning off unnecessary permissions and installing apps only from trusted sources are the most important steps for phone security."
          ),
          links("Kurulum sonrası adımlar", "Post-install steps", [
            pageLink(
              "mobileapps",
              null,
              "Mobil uygulamalar",
              "Mobile apps",
              "12 kategoride 926 açık kaynak Android uygulaması.",
              "926 open-source Android apps in 12 categories."
            ),
            pageLink(
              "article",
              "custom-rom-root-customization-guide",
              "Root ve özelleştirme rehberi",
              "Root and customisation guide",
              "Kurulumdan sonra cihazını daha ileri seviyede özelleştir.",
              "Customise your phone further after installation."
            ),
            pageLink(
              "article",
              "privacy-and-security-guide",
              "Gizlilik ve güvenlik rehberi",
              "Privacy and security guide",
              "İzinler, ağ, hesap güvenliği ve yedekleme.",
              "Permissions, network, account security and backups."
            )
          ])
        ]
      ),
      section(
        "troubleshooting",
        "alert-circle",
        "Sorun giderme: açılmama, algılanmama ve yanlış slot",
        "Troubleshooting: boot failure, detection and wrong slot",
        [
          p(
            "Kurulum sırasında sorun çıktığında panik yapmadan son değişikliği tespit edin: hangi dosyayı yazdınız, hangi slot etkindi, cihazın firmware sürümü neydi? Çoğu sorun yanlış firmware, uyumsuz recovery, atlanmış veri biçimlendirmesi veya eksik dosya nedeniyle oluşur. Telefonu hemen başka bir ROM'la düzeltmeye çalışmak yerine önce hatanın kaynağını daraltın.",
            "When a problem occurs during installation, calmly identify the last change: which file did you flash, which slot was active, what firmware version was installed? Most problems come from wrong firmware, incompatible recovery, skipped data formatting or a missing file. Instead of immediately trying another ROM, first narrow down the source of the error."
          ),
          table(
            ["Belirti", "Olası neden", "İlk deneme"],
            ["Symptom", "Likely cause", "First thing to try"],
            [
              ["Açılış döngüsü (bootloop)", "Yanlış firmware, eksik veri biçimlendirme, uyumsuz GApps.", "Recovery'de Format data; doğru firmware ile ROM'u yeniden kur."],
              ["fastboot cihazı görmüyor", "Sürücü, kablo, USB portu veya udev kuralı.", "Kablo/port değiştir, sürücüyü veya udev kuralını kur."],
              ["Recovery imza hatası veriyor", "Bozuk veya uyumsuz ROM ZIP'i.", "SHA-256 özetini doğrula, dosyayı yeniden indir."],
              ["Açılış sihirbazı çöküyor", "Yanlış GApps sürümü veya mimarisi.", "Doğru GApps paketiyle veriyi biçimlendirip yeniden kur."],
              ["Banka uygulamaları açılmıyor", "Play Integrity / kilit açık / root.", "Play Integrity durumunu kontrol et; root rehberine bak."],
              ["Kamera veya VoLTE çalışmıyor", "Eksik firmware veya modem uyumsuzluğu.", "Resmi firmware sürümüne dönüp ROM'u yeniden kur."],
              ["Cihaz fastbootd'ye girmiyor", "Cihaz desteklemiyor veya yanlış komut.", "Resmi cihaz talimatındaki bölüm yazma yöntemini kullan."]
            ],
            [
              ["Boot loop", "Wrong firmware, skipped data format, incompatible GApps.", "Format data in recovery; reinstall with correct firmware."],
              ["fastboot does not see the phone", "Driver, cable, USB port or udev rule.", "Change cable/port, install driver or udev rule."],
              ["Recovery reports a signature error", "Corrupt or mismatched ROM ZIP.", "Verify SHA-256 and download the file again."],
              ["Setup wizard crashes", "Wrong GApps version or architecture.", "Format data and reinstall with the correct GApps package."],
              ["Banking apps do not open", "Play Integrity / unlocked bootloader / root.", "Check Play Integrity status; read the root guide."],
              ["Camera or VoLTE not working", "Missing firmware or modem mismatch.", "Return to the official firmware version and reinstall."],
              ["Phone cannot enter fastbootd", "Unsupported device or wrong command.", "Use the partition flashing method in the official device guide."]
            ]
          ),
          code(
            "Slot kontrolü ve stok yazılıma dönüş",
            "Slot check and returning to stock",
            "# List the device in bootloader mode\nfastboot devices\n\n# Read the active slot; never guess\nfastboot getvar current-slot\n\n# Switch to the other slot only if the official guide says so\n# fastboot --set-active=_a\n\n# Return to stock with the official factory image or vendor tool\n# Google Pixel: run flash-all.sh / flash-all.bat from the extracted image\n# Xiaomi: use Mi Flash with the fastboot ROM for your codename\n# Samsung: use Odin with the matching firmware",
            "Stok yazılıma dönmek için yalnızca üreticinin resmi fabrika imajını veya aracını kullanın. Yanlış modelin firmware'i kalıcı hasara yol açabilir; anti-rollback koruması olan cihazlarda eski sürüme dönmeye çalışmayın.",
            "Use only the manufacturer's official factory image or tool to return to stock. Firmware for the wrong model can cause permanent damage; do not attempt downgrades on devices with anti-rollback protection."
          ),
          callout(
            "warn",
            "Ücretli uzaktan kilit açma tekliflerine dikkat",
            "Beware of paid remote unlock offers",
            "Forumlarda veya mesaj uygulamalarında cihaz kimliği ve uzaktan bağlantı isteyen ücretli kilit açma hizmetleri cihazınızı ele geçirebilir. Resmi üretici araçları ve projenin kendi belgeleri dışında kimseye IMEI, seri numarası veya uzaktan erişim vermeyin.",
            "Paid unlock services asking for device IDs and remote access on forums or chat apps can compromise your phone. Never give IMEI, serial numbers or remote access to anyone outside the manufacturer's official tools and the project's own documentation."
          ),
          links("Sorun giderme rehberleri", "Troubleshooting guides", [
            pageLink(
              "article",
              "free-your-phone-android-guide",
              "Telefonunu özgürleştir: sorun giderme",
              "Free your phone: troubleshooting",
              "Açılmama, fastboot algılanmama ve tuğla kurtarma.",
              "Bootloop, fastboot detection and brick recovery."
            ),
            pageLink(
              "mobiledevices",
              null,
              "Cihaz desteğini kontrol et",
              "Check device support",
              "Telefonunun hangi ROM'lar tarafından desteklendiğini doğrula.",
              "Verify which ROMs support your phone."
            )
          ])
        ]
      ),
      section(
        "video-resources",
        "clapperboard",
        "Videolu kaynaklar ve rehberler",
        "Video sources and guides",
        [
          p(
            "Aşağıdaki iki ana video, bu rehberdeki adımları görsel olarak takip etmenize yardımcı olur. İlk video İngilizce olarak Pixel cihazda LineageOS kurulumunu baştan sona gösterir; ikincisi Türkçe olarak Samsung Galaxy A52 üzerinde özel ROM kurulumunu uygulamalı anlatır. Ek videolar bölümünde İngilizce olarak Xiaomi cihazda önyükleyici kilidi, recovery ve özel ROM flash'lama akışını anlatan bir kaynak ile Türkçe olarak custom ROM kavramlarını ve dikkat edilmesi gerekenleri anlatan bir video yer alır.",
            "The two main videos below help you follow the steps visually. The first is in English and shows a complete LineageOS installation on a Pixel; the second is in Turkish and demonstrates a custom ROM installation on a Samsung Galaxy A52. The extra-videos section adds an English resource covering bootloader unlocking, recovery and custom ROM flashing on a Xiaomi device, and a Turkish video explaining custom ROM concepts and cautions."
          ),
          videos("", "", "", "", [
            video(
              "-qTCv48yakA",
              "Install Lineage OS On Your Android Device // BEST Android 16 Custom ROM INSTALL GUIDE",
              "Install Lineage OS On Your Android Device // BEST Android 16 Custom ROM INSTALL GUIDE",
              "Ksk Royal (İngilizce)",
              "Ksk Royal (English)",
              "Pixel 7a üzerinde platform-tools kurulumu, önyükleyici kilidi, Lineage Recovery, sideload ve isteğe bağlı GApps adımlarını gösterir.",
              "Demonstrates platform-tools setup, bootloader unlock, Lineage Recovery, sideload and optional GApps on a Pixel 7a."
            ),
            video(
              "Kz5bvGeWfD8",
              "SAMSUNG Galaxy A52 4G – Özel ROM (Custom ROM) Yükleme",
              "SAMSUNG Galaxy A52 4G – Özel ROM (Custom ROM) Yükleme",
              "HardReset_tr (Türkçe)",
              "HardReset_tr (Turkish)",
              "Model kontrolü, gerekli dosyalar, kurtarma ve custom ROM yükleme adımlarını Samsung Galaxy A52 üzerinde gösterir.",
              "Shows model verification, required files, recovery and custom ROM installation steps on a Samsung Galaxy A52."
            )
          ]),
          videos(
            "Ek videolar",
            "Extra videos",
            "İki ek kaynak: Technical Krish İngilizce olarak Xiaomi cihazda önyükleyici kilidi, recovery, PixelOS benzeri ROM flash'lama ve açılış döngüsü çözümünü anlatır; Yusuf İpek Türkçe olarak custom ROM kavramlarını ve dikkat edilmesi gerekenleri ele alır. Videolardaki cihaz ve dosya adları örnektir; kendi cihazının codename'ini doğrula.",
            "Two extra resources: Technical Krish covers bootloader unlocking, recovery, flashing a PixelOS-style ROM and fixing a bootloop on a Xiaomi device in English; Yusuf İpek explains custom ROM concepts and cautions in Turkish. Device and file names in videos are examples; verify your own device codename.",
            [
              video(
                "by9t-NlFdrA",
                "How To Flash Any Custom ROM In Xiaomi Device | Android 17 Guide",
                "How To Flash Any Custom ROM In Xiaomi Device | Android 17 Guide",
                "Technical Krish (İngilizce)",
                "Technical Krish (English)",
                "Xiaomi cihazda önyükleyici kilidi, recovery, PixelOS benzeri ROM flash'lama ve açılış döngüsü çözümünü adım adım anlatır.",
                "Walks through bootloader unlock, recovery, flashing a PixelOS-style ROM and fixing a bootloop on a Xiaomi device."
              ),
              video(
                "rPCOs2M3cKA",
                "Custom ROM Hakkında Bilmeniz Gereken Her Şey",
                "Custom ROM Hakkında Bilmeniz Gereken Her Şey",
                "Yusuf İpek (Türkçe)",
                "Yusuf İpek (Turkish)",
                "Custom ROM nedir, avantajları ve riskleri nelerdir, kurulum öncesi nelere dikkat edilmeli sorularını kavramsal olarak yanıtlar.",
                "Conceptually answers what a custom ROM is, its benefits and risks, and what to watch before installing."
              )
            ]
          )
        ]
      ),
      section(
        "additional-resources",
        "link",
        "Ek kaynaklar ve güvenilir bağlantılar",
        "Extra resources and trusted links",
        [
          p(
            "Kurulum öncesi cihaz uyumluluğunu, imaj doğrulamasını ve kurtarma adımlarını kontrol etmek için aşağıdaki sekiz güvenilir kaynağı kullanabilirsiniz. Üçüncü taraf bloglar veya rastgele forum mesajları yerine bu projelerin resmî belgelerini esas alın.",
            "Use the eight trusted resources below to verify device compatibility, image signatures and recovery steps before installation. Rely on these projects' official documentation rather than third-party blogs or random forum posts."
          ),
          links("", "", [
            ext("https://wiki.lineageos.org/", "LineageOS Wiki", "Cihaz codename'leri, resmi destek listesi, kurulum ve güncelleme kılavuzları.", "Device codenames, official support list, installation and update guides."),
            ext("https://grapheneos.org/install/", "GrapheneOS — Installation", "Desteklenen Pixel modelleri, web yükleyicisi ve komut satırı kurulumu için resmi adımlar.", "Official steps for supported Pixel models, the web installer and command-line installation."),
            ext("https://calyxos.org/", "CalyxOS", "Gizlilik odaklı Android dağıtımı, desteklenen cihazlar ve kurulum yönergeleri.", "Privacy-focused Android distribution, supported devices and installation instructions."),
            ext("https://doc.e.foundation/", "/e/OS Documentation", "Desteklenen cihazlar, Easy Installer ve cihaza özel kurulum belgeleri.", "Supported devices, Easy Installer and device-specific installation documentation."),
            ext("https://twrp.me/", "Team Win Recovery Project (TWRP)", "Desteklenen cihazlar ve resmi TWRP imajları; resmi olmayan derlemeleri doğrulayın.", "Supported devices and official TWRP images; verify unofficial builds carefully."),
            ext("https://developer.android.com/tools/releases/platform-tools", "Android SDK Platform-Tools", "adb ve fastboot araçlarının resmi indirme ve sürüm notları.", "Official downloads and release notes for adb and fastboot."),
            ext("https://developers.google.com/android/images", "Google — Pixel Factory Images", "Pixel cihazları stok yazılıma döndürmek veya yeniden kilitlemek için resmî fabrika imajları.", "Official factory images for returning Pixel devices to stock or relocking the bootloader."),
            ext("https://f-droid.org/", "F-Droid", "Kurulum sonrası uygulamalar için özgür ve açık kaynak Android uygulamalarının imzalı mağazası.", "The signed store for free and open-source Android apps after installation.")
          ])
        ]
      )
    ]
  };

  LP.data.addArticles([installGuide]);
})();
