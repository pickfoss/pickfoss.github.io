(function () {
  "use strict";

  var G = LP.data.rg;
  var L = G.L;
  var code = G.code;

  function zipCode(fileHint, recoveryNoteTr, recoveryNoteEn) {
    var hint = fileHint || "<rom-zip>.zip recovery.img";
    return code(
      "Recovery imajını yükle ve ROM'u sideload et",
      "Flash the recovery image and sideload the ROM",
      "# Reboot the phone into bootloader mode\nadb reboot bootloader\nfastboot devices\n\n# Flash the recovery image that matches your exact codename\nfastboot flash recovery recovery.img\n\n# Boot into recovery, then choose Factory reset > Format data / format data\n# Select Apply update > Apply from ADB, and run on the computer:\nadb sideload <rom-zip>.zip\n\n# Optional: sideload the matching GApps package before the first boot\n# adb sideload <gapps-arm64>.zip\n\n# Verify the downloaded archive before flashing\nsha256sum " +
        hint,
      recoveryNoteTr ||
        "<rom-zip>.zip ve recovery.img adlarını indirdiğin gerçek dosya adlarıyla değiştirin. Cihazının resmi kurulum sayfası farklı bir sıra (boot, vendor_boot, dtbo vb.) istiyorsa önce onu uygulayın.",
      recoveryNoteEn ||
        "Replace <rom-zip>.zip and recovery.img with the actual file names you downloaded. If your device's official installation page specifies a different order (boot, vendor_boot, dtbo, etc.), follow that first."
    );
  }

  function baseProblems(extraTr, extraEn, extraTextTr, extraTextEn) {
    var list = [
      {
        title: L("Cihaz açılmıyor veya bootloop'ta kalıyor", "The phone does not boot or stays in a bootloop"),
        text: L(
          "Yanlış firmware, uyumsuz recovery ya da eksik veri biçimlendirmesi en sık nedenlerdir. Recovery'ye girip Format data yapın, ROM ZIP'inin cihazının codename'ine ait olduğunu doğrulayın ve resmi kurulum adımlarını baştan okuyun.",
          "Wrong firmware, an incompatible recovery or skipped data formatting are the most common causes. Boot into recovery, format data, confirm the ROM ZIP matches your device codename and re-read the official steps."
        )
      },
      {
        title: L("fastboot cihazı görmüyor", "fastboot does not detect the phone"),
        text: L(
          "Kabloyu, USB portunu ve sürücüyü kontrol edin. Linux'ta udev kurallarını, Windows'ta üretici USB sürücüsünü kurun; telefonu fastboot moduna alıp fastboot devices komutunu tekrar çalıştırın.",
          "Check the cable, USB port and driver. Install udev rules on Linux or the vendor USB driver on Windows, put the phone into fastboot mode and run fastboot devices again."
        )
      },
      {
        title: L("Banka uygulamaları veya Play Integrity hatası", "Banking apps or Play Integrity errors"),
        text: L(
          "Kilidi açık cihazlarda bazı uygulamalar bütünlük kontrolünü geçemez. Resmi Play Integrity durumunu kontrol edin; root kullanıyorsanız ikinci rehberdeki root gizleme ve Play Integrity bölümüne bakın.",
          "Some apps fail integrity checks on unlocked devices. Check the official Play Integrity status; if you use root, read the root hiding and Play Integrity section in the second guide."
        )
      }
    ];
    if (extraTr || extraEn) {
      list.push({
        title: L(extraTr || "", extraEn || ""),
        text: L(
          extraTextTr ||
            "Bu ROM'a özel bu sorunla karşılaşırsan resmi kurulum sayfasındaki notları ve cihazına özel uyarıları kontrol et; sorun devam ederse ROM sayfasındaki bilgileri ve resmi topluluk duyurularını incele.",
          extraTextEn ||
            "If you hit this ROM-specific issue, check the notes on the official installation page and device-specific warnings; if it persists, review the ROM page and official community announcements."
        )
      });
    }
    return list;
  }

  LP.data.addRomGuides([
    {
      id: "lineageos",
      level: L("Orta", "Intermediate"),
      time: L("45–70 dakika", "45–70 minutes"),
      method: L("Lineage Recovery + ADB sideload (resmi cihaz wiki akışı)", "Lineage Recovery + ADB sideload (official device wiki flow)"),
      requirements: L("Resmi destekli cihaz, bilgisayar, platform-tools, USB kablosu ve %60 üzeri pil.", "Officially supported device, computer, platform-tools, USB cable and battery above 60%."),
      summary: L(
        "LineageOS'u resmi cihaz wiki'sine göre kurun: önyükleyici kilidi, Lineage Recovery, ADB sideload, isteğe bağlı GApps ve ilk açılış kontrolleri.",
        "Install LineageOS following the official device wiki: bootloader unlock, Lineage Recovery, ADB sideload, optional GApps and first-boot checks."
      ),
      highlights: [
        L("Cihaza özel LineageOS wiki sayfası ve dosya doğrulama", "Device-specific LineageOS wiki page and file verification"),
        L("Lineage Recovery yükleme ve ADB sideload ile ROM kurulumu", "Flashing Lineage Recovery and installing the ROM with ADB sideload"),
        L("İsteğe bağlı MindTheGapps kurulumu ve ilk açılış", "Optional MindTheGapps installation and first boot"),
        L("OTA güncellemeleri ve sorun giderme adımları", "OTA updates and troubleshooting steps")
      ],
      prepNote: L(
        "LineageOS'ta her cihazın wiki sayfası farklı ek bölümler (vendor_boot, dtbo, firmware) isteyebilir; bu sayfa ortak akışı anlatır, cihazına özel adımları wiki'den doğrula.",
        "On LineageOS each device wiki page may require extra partitions (vendor_boot, dtbo, firmware); this page covers the common flow, so verify device-specific steps on the wiki."
      ),
      download: L(
        "download.lineageos.org adresinden cihazının codename'ini seç; güncel LineageOS derlemesini, cihazına ait recovery imajını ve isteğe bağlı GApps paketini indir. Wiki sayfasındaki dosya adlarıyla indirdiklerini karşılaştır.",
        "Select your device codename on download.lineageos.org and download the current LineageOS build, the recovery image for your device and an optional GApps package. Compare the files with the names on the wiki page."
      ),
      fileHint: "lineage-*.zip recovery.img",
      unlock: L(
        "Pixel, Fairphone ve birçok desteklenen cihazda fastboot ile açılır; Xiaomi modellerinde Mi Unlock hesabı ve bekleme süresi gerekir. Cihazının LineageOS wiki sayfasındaki 'Unlocking the bootloader' bölümünü izle.",
        "On Pixel, Fairphone and many supported devices it is unlocked with fastboot; Xiaomi models require a Mi Unlock account and waiting period. Follow the 'Unlocking the bootloader' section on your device's LineageOS wiki page."
      ),
      steps: [
        L("Cihazının codename'ini doğrula ve LineageOS wiki sayfasındaki kurulum talimatlarını aç.", "Verify your device codename and open the installation instructions on its LineageOS wiki page."),
        L("Güncel derlemeyi, Lineage Recovery imajını ve gerekli ek imajları indirip SHA-256 özetlerini doğrula.", "Download the current build, the Lineage Recovery image and any required extra images, then verify their SHA-256 hashes."),
        L("Geliştirici seçeneklerinden OEM kilidini açma ve USB hata ayıklamayı etkinleştir; bootloader kilidini aç.", "Enable OEM unlocking and USB debugging in Developer options, then unlock the bootloader."),
        L("İmajı fastboot ile yükle (cihaza göre recovery, boot veya vendor_boot) ve doğrudan kurtarma moduna başlat.", "Flash the image with fastboot (recovery, boot or vendor_boot depending on the device) and boot straight into recovery."),
        L("Kurtarma menüsünde Factory reset > Format data / factory reset seçeneğiyle verileri biçimlendir.", "In recovery choose Factory reset > Format data / factory reset to wipe the data partition."),
        L("Apply update > Apply from ADB seçeneğini aç ve bilgisayardan ROM ZIP'ini sideload et.", "Choose Apply update > Apply from ADB and sideload the ROM ZIP from the computer."),
        L("İsteğe bağlı olarak Android sürümüne ve mimariye uygun MindTheGapps paketini ilk açılıştan önce sideload et.", "Optionally sideload a MindTheGapps package matching the Android version and architecture before first boot."),
        L("Sistemi yeniden başlat; ilk açılış 5–15 dakika sürebilir. Kurulum sonrası OTA güncellemelerini kontrol et.", "Reboot to system; the first boot can take 5–15 minutes. Check for OTA updates after setup.")
      ],
      code: [
        zipCode(
          "lineage-*.zip recovery.img",
          "Bazı cihazlarda recovery ayrı bir bölüm değildir; wiki'de fastboot flash boot veya vendor_boot adımı yer alır. Komutu çalıştırmadan önce cihazının wiki sayfasını kontrol et.",
          "On some devices recovery is not a separate partition; the wiki uses fastboot flash boot or vendor_boot instead. Check your device wiki before running the command."
        )
      ],
      installTip: L(
        "İlk açılıştan sonra GApps eklemek için veri silmek gerekir; Google uygulamaları isteyenler paketi ROM ile aynı oturumda, reboot etmeden önce sideload etmeli.",
        "Adding GApps after the first boot requires wiping data; if you want Google apps, sideload the package in the same session before rebooting."
      ),
      variants: L(
        "LineageOS Google servisleri olmadan gelir (vanilla). İstersen cihazın Android sürümüne ve arm64 mimarisine uygun MindTheGapps paketini sideload edebilirsin; yanlış sürüm paketi açılış sihirbazında çökme yapar.",
        "LineageOS ships without Google services (vanilla). You may sideload MindTheGapps for your Android version and arm64 architecture; a package for the wrong version crashes the setup wizard."
      ),
      relock: L(
        "LineageOS resmi olarak yeniden kilitlemeyi desteklemez; önyükleyiciyi açık bırak. Kilidi kapatmak cihazı açılmaz hale getirebilir.",
        "LineageOS does not officially support re-locking; leave the bootloader unlocked. Locking it can make the device unbootable."
      ),
      post: [
        L("LineageOS OTA güncellemesini Ayarlar > Sistem > Güncelleme bölümünden kontrol et.", "Check for the LineageOS OTA update in Settings > System > Update."),
        L("Kamera, VoLTE ve mobil veri çalışıyorsa günlük kullanıma geçmeden önce bankacılık uygulamalarını test et.", "If camera, VoLTE and mobile data work, test banking apps before moving to daily use.")
      ],
      problems: baseProblems("Lineage Recovery 'failed to verify whole-file signature' hatası", "Lineage Recovery 'failed to verify whole-file signature' error").concat([
        {
          title: L("GApps açılış sihirbazı çöküyor", "The GApps setup wizard crashes"),
          text: L(
            "GApps paketi Android sürümü veya mimariyle uyumsuz olabilir. Doğru MindTheGapps arm64 paketini indir, veriyi biçimlendir ve ROM ile GApps'i aynı oturumda yeniden kur.",
            "The GApps package may not match the Android version or architecture. Download the correct MindTheGapps arm64 package, format data and flash the ROM and GApps in the same session."
          )
        }
      ])
    },
    {
      id: "grapheneos",
      level: L("Orta", "Intermediate"),
      time: L("35–60 dakika", "35–60 minutes"),
      method: L("GrapheneOS web yükleyicisi (önerilen) veya komut satırı", "GrapheneOS web installer (recommended) or command line"),
      requirements: L("Resmi destekli Google Pixel, masaüstü tarayıcı (WebUSB), USB kablosu ve yeterli pil.", "Officially supported Google Pixel, desktop browser (WebUSB), USB cable and enough battery."),
      summary: L(
        "GrapheneOS'u resmi web yükleyicisiyle Pixel cihaza kurun; doğrulama, sandboxed Google Play ve önyükleyiciyi yeniden kilitleme adımları.",
        "Install GrapheneOS on a Pixel with the official web installer; verification, sandboxed Google Play and bootloader re-locking steps."
      ),
      highlights: [
        L("Pixel cihazlarda resmi web yükleyicisiyle güvenli kurulum", "Secure installation on Pixel devices with the official web installer"),
        L("Sandboxed Google Play kurulumu ve uygulama uyumluluğu", "Sandboxed Google Play installation and app compatibility"),
        L("Önyükleyiciyi GrapheneOS anahtarlarıyla yeniden kilitleme", "Re-locking the bootloader with GrapheneOS keys"),
        L("Doğrulama, ilk açılış ve gizlilik ayarları", "Verification, first boot and privacy settings")
      ],
      prepNote: L(
        "GrapheneOS yalnızca resmi desteklenen Pixel modellerinde (üretim desteği Pixel 6a ve sonrası) tam güvenlik garantisiyle çalışır; desteklenmeyen cihazlara kurma.",
        "GrapheneOS provides its full security guarantees only on officially supported Pixel models (production support from Pixel 6a onwards); do not install it on unsupported devices."
      ),
      download: L(
        "Kurulumu grapheneos.org/install/web adresindeki web yükleyicisi üzerinden yap. Yükleyici cihazına uygun imajları resmi sunucudan indirir ve hem imajı hem de kurulum bütünlüğünü doğrular; komut satırını tercih edersen sürüm imzalarını doğrulaman gerekir.",
        "Perform the installation through the web installer at grapheneos.org/install/web. It downloads the images for your device from the official server and verifies both the image and the installation integrity; if you prefer the CLI, you must verify the release signatures."
      ),
      fileHint: "grapheneos-*.zip",
      unlock: L(
        "Pixel'de Ayarlar > Telefon hakkında > Yapı numarasına 7 kez dokunup Geliştirici seçeneklerinde OEM kilidini açma ve USB hata ayıklamayı etkinleştir. Web yükleyicisi gerektiğinde fastboot ile önyükleyiciyi açar; işlem sonunda imzalı GrapheneOS imajıyla yeniden kilitler.",
        "On a Pixel tap Build number 7 times in Settings > About phone and enable OEM unlocking and USB debugging in Developer options. The web installer unlocks the bootloader with fastboot when needed and re-locks it at the end with the signed GrapheneOS image."
      ),
      steps: [
        L("Cihazının GrapheneOS tarafından resmi olarak desteklendiğini doğrula ve tüm verilerini yedekle.", "Verify that your device is officially supported by GrapheneOS and back up all data."),
        L("Pixel'de geliştirici seçeneklerini aç, OEM kilidini açma ve USB hata ayıklamayı etkinleştir.", "Enable Developer options on the Pixel, then turn on OEM unlocking and USB debugging."),
        L("Masaüstü tarayıcıda grapheneos.org/install/web adresini aç ve web yükleyicisini başlat.", "Open grapheneos.org/install/web in a desktop browser and start the web installer."),
        L("Yükleyicinin istediği onayları ver; cihaz fastboot moduna geçer, imajlar doğrulanır ve yazılır.", "Approve the installer prompts; the phone enters fastboot mode and the images are verified and written."),
        L("Yükleme tamamlanınca cihaz yeniden başlar; ilk açılış sihirbazını yerel hesapla tamamla.", "When flashing finishes the phone reboots; complete the first-boot wizard with a local account."),
        L("İstersen Apps > Google Play services ile Sandboxed Google Play'i kur ve uygulamalara yalnızca gereken izinleri ver.", "If you want, install Sandboxed Google Play from Apps > Google Play services and grant apps only the permissions they need."),
        L("Yükleyici önyükleyiciyi yeniden kilitlemediyse resmi komutla güvenli şekilde kilitle ve doğrula.", "If the installer did not re-lock the bootloader, lock it safely with the official command and verify."),
        L("Ayarlar > Hakkında bölümünden sürüm ve güncelleme kanalını kontrol et.", "Check the version and update channel in Settings > About.")
      ],
      code: [
        code(
          "Komut satırında doğrulama ve yeniden kilit kontrolü",
          "Verification and re-lock check on the command line",
          "# Always check the connected device before running flashing commands\nfastboot devices\n\n# The web installer performs unlocking and flashing; for manual/CLI installs:\n# fastboot flashing unlock\n# fastboot flashing lock\n\n# Confirm the bootloader state after the installer finishes\nadb shell getprop ro.boot.verifiedbootstate",
          "Bu komutları yalnızca resmi komut satırı kurulum belgelerini izleyerek kullan. fastboot flashing lock cihazı sadece doğru GrapheneOS imajı yüklüyse güvenle kilitler; başka bir ROM'la kilitlemeyi deneme.",
          "Use these commands only by following the official command-line installation documentation. fastboot flashing lock safely locks the device only when the correct GrapheneOS image is installed; never try to lock with another ROM."
        )
      ],
      installTip: L(
        "Web yükleyicisi Chrome, Chromium, Edge veya Brave gibi WebUSB destekli masaüstü tarayıcılarda çalışır. Kurulum sırasında tarayıcı sekmesini kapatma ve telefonun kilidini açık tut.",
        "The web installer works in WebUSB-capable desktop browsers such as Chrome, Chromium, Edge or Brave. Do not close the tab or lock the phone during installation."
      ),
      variants: L(
        "GrapheneOS Google servisleri olmadan gelir. Sandboxed Google Play isteğe bağlıdır ve uygulamaların içinde çalıştığı normal Google hesabı yerine izole bir kum havuzunda sunulur; Play Store tam uyumluluk sağlar ancak Play Integrity gibi bazı güvenlik kontrolleri beklenen sonucu vermeyebilir.",
        "GrapheneOS ships without Google services. Sandboxed Google Play is optional and runs the Play services inside an isolated sandbox instead of the normal Google account inside the OS; the Play Store works for compatibility, but some checks such as Play Integrity may not return the expected result."
      ),
      relock: L(
        "GrapheneOS resmi olarak yeniden kilitlemeyi destekler ve web yükleyicisi bunu kurulum sonunda otomatik yapar. Yeniden kilitlenen cihazda doğrulanmış önyükleme ve güvenli önyükleme zinciri korunur; kilidi yalnızca resmi adımlarla açıp kapat.",
        "GrapheneOS officially supports re-locking and the web installer does it automatically at the end. A re-locked device keeps verified boot and the secure boot chain; lock and unlock only through the official steps."
      ),
      post: [
        L("Sandboxed Google Play yerine mümkünse F-Droid ve açık kaynak uygulamaları tercih et.", "Prefer F-Droid and open-source apps over Sandboxed Google Play where possible."),
        L("Ayarlar > Güvenlik ve gizlilik bölümünde Exploit protection ve izinleri gözden geçir.", "Review Exploit protection and permissions in Settings > Security and privacy.")
      ],
      problems: baseProblems(
        "Web yükleyici tarayıcıda açılmıyor veya cihazı görmüyor",
        "The web installer does not open or cannot see the device"
      ).concat([
        {
          title: L("Yeniden kilit başarısız oldu", "Re-locking failed"),
          text: L(
            "Cihazda GrapheneOS dışında bir imaj veya eksik/bozuk bir bölüm varsa yeniden kilit başarısız olur. Resmi web yükleyicisini baştan çalıştırıp tüm bölümleri doğru imajla yazdır, sonra tekrar kilitle.",
            "Re-locking fails if the device has an image other than GrapheneOS or a missing/corrupted partition. Run the official web installer again to rewrite every partition with the correct image, then lock again."
          )
        }
      ])
    },
    {
      id: "calyxos",
      level: L("Kolay–Orta", "Easy–Intermediate"),
      time: L("30–50 dakika", "30–50 minutes"),
      method: L("CalyxOS cihaz yükleyicisi (device-flasher) veya manuel fastboot", "CalyxOS device installer (device-flasher) or manual fastboot"),
      requirements: L("Resmi destekli Pixel, Fairphone veya Motorola cihazı, bilgisayar, USB kablosu.", "Officially supported Pixel, Fairphone or Motorola device, computer and USB cable."),
      summary: L(
        "CalyxOS yükleyicisi veya manuel adımlarla kurulum; microG, isteğe bağlı Google servisleri, OTA güncellemeleri ve ilk açılış ayarları.",
        "Install CalyxOS with the device installer or manual steps; microG, optional Google services, OTA updates and first-boot settings."
      ),
      highlights: [
        L("device-flasher ile tek komutta kurulum veya manuel fastboot yedeği", "One-command installation with device-flasher or a manual fastboot fallback"),
        L("microG tercihi ve Google'sız ilk açılış", "microG choice and de-Googled first boot"),
        L("Pixel, Fairphone ve Motorola cihazları için destek", "Support for Pixel, Fairphone and Motorola devices"),
        L("Kurulum sonrası Aurora Store, F-Droid ve OTA kontrolleri", "Aurora Store, F-Droid and OTA checks after installation")
      ],
      prepNote: L(
        "CalyxOS yalnızca resmi destek listesindeki cihazlara kurulmalıdır; model numarası ve bölge farkı kurulumu bozabilir.",
        "Install CalyxOS only on devices on the official support list; model number and region differences can break the installation."
      ),
      download: L(
        "calyxos.org/install adresinden işletim sistemine uygun CalyxOS yükleyicisini (device-flasher) veya cihazına özel fabrika imajlarını indir. Yükleyiciyi indirdikten sonra SHA-256 özetini ve cihaz destek durumunu sayfadaki bilgilerle doğrula.",
        "Download the CalyxOS installer (device-flasher) for your operating system or the factory images for your device from calyxos.org/install. After downloading, verify the SHA-256 digest and device support status against the page."
      ),
      fileHint: "device-flasher.* CalyxOS-*.zip",
      unlock: L(
        "Pixel cihazlarda fastboot ile açılır; Fairphone kodu resmi siteden alınır; Motorola'da kilit açma kodu Motorola sitesinden istenir. device-flasher yükleyicisi gerekli adımları yönlendirmeli olarak gösterir.",
        "On Pixel devices it is unlocked with fastboot; Fairphone codes come from the official site; on Motorola an unlock code is requested from Motorola's site. The device-flasher installer guides you through the required steps."
      ),
      steps: [
        L("Cihazının CalyxOS resmi destek listesinde olduğunu doğrula ve yedek al.", "Verify your device is on CalyxOS's official support list and take a backup."),
        L("calyxos.org/install adresinden işletim sistemine uygun device-flasher dosyasını indir ve özetini doğrula.", "Download the device-flasher for your OS from calyxos.org/install and verify its digest."),
        L("Linux/macOS'ta çalıştırma izni verip yükleyiciyi başlat; Windows'ta yönetici olarak çalıştır.", "Give execute permission on Linux/macOS and start the installer; on Windows run it as administrator."),
        L("Yükleyicinin istediği önyükleyici kilidi açma onaylarını cihazda tamamla; verilerin silineceğini unutma.", "Complete the bootloader unlock prompts on the phone as requested; remember that data will be erased."),
        L("Yükleyici imajları indirip doğrular ve cihaza yazar; işlem bitene kadar kabloyu çıkarma.", "The installer downloads, verifies and writes the images; do not unplug until it finishes."),
        L("İlk açılışta microG kullanmak isteyip istemediğini seç ve kullanım amacına uygun uygulama kaynaklarını ayarla.", "On first boot choose whether to use microG and configure app sources for your needs."),
        L("Ayarlar > Sistem > Güncelleme bölümünden OTA güncellemesini kontrol et.", "Check for an OTA update in Settings > System > Update.")
      ],
      code: [
        code(
          "CalyxOS device-flasher indir, doğrula ve başlat",
          "Download, verify and run the CalyxOS device-flasher",
          "# Download the installer from calyxos.org/install first, then:\nsha256sum device-flasher.linux\n\n# Make it executable and start the guided installer\nchmod +x device-flasher.linux\n./device-flasher.linux",
          "Dosya adı işletim sistemine göre değişir: device-flasher.darwin (macOS), device-flasher.exe (Windows). Linux'ta USB erişimi için udev kurallarını ve yönetici izinlerini gerekebilir.",
          "The file name depends on your OS: device-flasher.darwin (macOS), device-flasher.exe (Windows). On Linux udev rules and administrator privileges may be needed for USB access."
        )
      ],
      installTip: L(
        "Yükleyici cihazda halihazırda farklı bir Android sürümü/firmware görürse güncel stok yazılımı kurmanı isteyebilir. Bu adımı atlama; yanlış firmware ile yazılan imaj açılış sorununa yol açar.",
        "If the installer sees a different Android version/firmware on the device it may ask you to install the current stock software. Do not skip this step; images written on top of wrong firmware can fail to boot."
      ),
      variants: L(
        "CalyxOS Google servisleri olmadan gelir; microG isteğe bağlı olarak ilk açılışta etkinleştirilebilir. Aurora Store ile Play Store uygulamalarını Google hesabı olmadan kurabilir, F-Droid ile açık kaynak uygulamaları yönetebilirsin.",
        "CalyxOS ships without Google services; microG can optionally be enabled during first boot. You can install Play Store apps without a Google account with Aurora Store, and manage open-source apps with F-Droid."
      ),
      relock: L(
        "CalyxOS anahtar değiştirmeyi gerektirdiğinden çoğu cihazda önyükleyicinin açık kalması gerekir; cihaz sayfasındaki yeniden kilitleme notunu kontrol etmeden kilidi kapatma.",
        "Because CalyxOS changes the AVB key the bootloader usually has to remain unlocked; do not lock it without checking the re-locking note on the device page."
      ),
      post: [
        L("Aurora Store'da anonim oturum seçeneğini kullan ve gereksiz Google bağımlılıklarını kaldır.", "Use the anonymous session option in Aurora Store and remove unnecessary Google dependencies."),
        L("microG push bildirimlerinin istediğin uygulamalarda çalıştığını test et.", "Test that microG push notifications work in the apps you need.")
      ],
      problems: baseProblems(
        "Yükleyici telefonu algılamıyor veya USB izni vermiyor",
        "The installer does not detect the phone or USB permission is not granted"
      )
    },
    {
      id: "eos",
      level: L("Kolay", "Easy"),
      time: L("25–45 dakika", "25–45 minutes"),
      method: L("/e/OS Easy Installer veya cihaza özel resmi kurulum rehberi", "/e/OS Easy Installer or device-specific official installation guide"),
      requirements: L("Resmi destekli cihaz, bilgisayar, USB kablosu ve güncel stok firmware.", "Officially supported device, computer, USB cable and current stock firmware."),
      summary: L(
        "/e/OS'u Easy Installer veya cihaz rehberiyle kurun; microG, yerleşik izleyici engelleme, App Lounge ve ilk açılış gizlilik ayarları.",
        "Install /e/OS with the Easy Installer or device guide; microG, built-in tracker blocking, App Lounge and first-boot privacy settings."
      ),
      highlights: [
        L("Easy Installer ile adım adım grafik kurulum", "Step-by-step graphical installation with the Easy Installer"),
        L("microG ve App Lounge ile Google'sız günlük kullanım", "De-Googled daily use with microG and App Lounge"),
        L("Gizlilik göstergeleri ve yerleşik izleyici engelleme", "Privacy indicators and built-in tracker blocking"),
        L("Murena hesabı ve isteğe bağlı bulut hizmetleri", "Murena account and optional cloud services")
      ],
      prepNote: L(
        "Cihazının /e/OS resmi destek listesinde ve doğru model/firmware sürümünde olduğundan emin ol; bazı modeller yalnızca belirli üretici yazılımı sürümünden itibaren desteklenir.",
        "Make sure your device is on the official /e/OS support list with the correct model/firmware version; some models are supported only from a specific vendor software version."
      ),
      download: L(
        "doc.e.foundation/devices adresinden cihazını bul ve indirme sayfasındaki güncel /e/OS derlemesini veya Easy Installer bağlantısını kullan. Kurulumdan önce dosyanın SHA-256 özetini resmi sayfadaki değerle karşılaştır.",
        "Find your device on doc.e.foundation/devices and use the current /e/OS build or Easy Installer link on its download page. Before installing, compare the file's SHA-256 digest with the official value."
      ),
      fileHint: "e-*.zip e-os-installer*",
      unlock: L(
        "Cihaz sayfasındaki resmi önyükleyici kilidi açma talimatlarını izle. Pixel ve Fairphone'da fastboot, Xiaomi'de Mi Unlock, Samsung'da Odin gerekebilir; kilit açma verileri siler.",
        "Follow the official bootloader unlock instructions on the device page. Pixel and Fairphone may use fastboot, Xiaomi Mi Unlock and Samsung Odin; unlocking erases data."
      ),
      steps: [
        L("Cihazının desteklenen modeller listesinde olduğunu doğrula ve verilerini yedekle.", "Confirm your device is on the supported models list and back up your data."),
        L("Easy Installer'ı indir ve özetini doğrula ya da cihazının manuel kurulum rehberini aç.", "Download the Easy Installer and verify its digest, or open your device's manual installation guide."),
        L("Installer'ı başlat, cihazı USB ile bağla ve önyükleyici kilidini açma adımlarını uygula.", "Start the installer, connect the phone via USB and follow the bootloader unlock steps."),
        L("Kurulumun cihazına uygun imajı yazmasını bekle; işlem sırasında kabloyu çıkarma.", "Wait for the installer to write the image for your device; do not unplug during the process."),
        L("İlk açılışta dil, Wi-Fi ve microG kullanımı tercihlerini yap; Murena hesabı isteğe bağlıdır.", "On first boot choose language, Wi-Fi and microG preferences; a Murena account is optional."),
        L("App Lounge ve Ayarlar > Gizlilik bölümünden izleyici engelleme ve izinleri kontrol et.", "Review tracker blocking and permissions in App Lounge and Settings > Privacy."),
        L("Sistem güncellemelerini kontrol et ve uygulamalarını resmi mağazadan yeniden kur.", "Check for system updates and reinstall your apps from the official store.")
      ],
      code: [
        code(
          "Easy Installer'ı doğrula ve başlat",
          "Verify and start the Easy Installer",
          "# Download the installer from doc.e.foundation and verify its checksum first\nsha256sum e-os-installer*   # compare with the official value\n\n# Make it executable and start it (Linux/macOS)\nchmod +x e-os-installer\n./e-os-installer",
          "Windows'ta .exe dosyasını yönetici olarak çalıştır. Installer cihazı tanımazsa USB hata ayıklama iznini, kabloyu ve sürücüleri kontrol et.",
          "On Windows run the .exe as administrator. If the installer does not detect the phone, check the USB debugging authorisation, cable and drivers."
        )
      ],
      variants: L(
        "/e/OS microG ile gelir ve Google servislerini gerektirmez; App Lounge genel Android uygulamalarını kurar, yerleşik izleyici engelleme ağ isteklerini süzer. Murena bulut hizmetleri isteğe bağlıdır ve hesap açmadan da kullanılabilir.",
        "/e/OS ships with microG and does not require Google services; App Lounge installs general Android apps and the built-in tracker blocker filters network requests. Murena cloud services are optional and the system works without an account."
      ),
      relock: L(
        "/e/OS resmi olarak yeniden kilitlemeyi garanti etmez; cihaz sayfasında aksi belirtilmedikçe önyükleyiciyi açık bırak.",
        "/e/OS does not officially guarantee re-locking; leave the bootloader unlocked unless the device page says otherwise."
      ),
      post: [
        L("App Lounge ayarlarından gizlilik puanına göre uygulama önerilerini incele.", "Review app suggestions by privacy score in App Lounge settings."),
        L("Ayarlar > Gizlilik bölümünde izleyici engellemeyi ve gizlilik göstergelerini kontrol et.", "Check tracker blocking and privacy indicators in Settings > Privacy.")
      ],
      problems: baseProblems(
        "Installer cihaz modelini yanlış tanıyor veya desteklenmiyor diyor",
        "The installer identifies the model incorrectly or says it is unsupported"
      )
    },
    {
      id: "pixelos",
      level: L("Orta", "Intermediate"),
      time: L("45–70 dakika", "45–70 minutes"),
      method: L("Özel recovery + ADB sideload (PixelOS cihaz sayfası)", "Custom recovery + ADB sideload (PixelOS device page)"),
      requirements: L("Resmi destekli cihaz, güncel stok firmware, bilgisayar, platform-tools ve USB kablosu.", "Officially supported device, current stock firmware, computer, platform-tools and USB cable."),
      summary: L(
        "PixelOS'u cihazına özel kurulum adımlarıyla kurun: firmware kontrolü, recovery, veri biçimlendirme, sideload ve Google uygulamalarıyla ilk açılış.",
        "Install PixelOS with device-specific instructions: firmware check, recovery, data formatting, sideload and first boot with Google apps."
      ),
      highlights: [
        L("Pixel arayüzü ve Material You deneyimi", "Pixel interface and Material You experience"),
        L("Firmware sürümü ve codename doğrulaması", "Firmware version and codename verification"),
        L("Recovery üzerinden temiz kurulum adımları", "Clean install steps through recovery"),
        L("Google uygulamaları dahil ilk açılış", "First boot with Google apps included")
      ],
      prepNote: L(
        "PixelOS derlemeleri belirli bir stok firmware sürümü ister; cihazın mevcut yapısı eskiyse önce resmi stok güncellemesini yükle.",
        "PixelOS builds require a specific stock firmware version; if your device build is older, install the official stock update first."
      ),
      download: L(
        "pixelos.net/download adresinden cihazının codename'ini bul; güncel ROM ZIP'ini, recovery/boot imajını ve cihaz sayfasında belirtilen firmware dosyasını indir. Sayfadaki kurulum notlarında GApps'in dahil olup olmadığını kontrol et.",
        "Find your device codename on pixelos.net/download and download the current ROM ZIP, the recovery/boot image and any firmware file listed on the device page. Check the installation notes for whether GApps are included."
      ),
      fileHint: "PixelOS-*.zip recovery.img",
      unlock: L(
        "Cihazının markasına göre önyükleyiciyi aç (Pixel'de fastboot, Xiaomi'de Mi Unlock, OnePlus'ta fastboot). PixelOS resmi destek listesindeki cihazların çoğu custom recovery ile kurulur.",
        "Unlock the bootloader according to your brand (fastboot on Pixel, Mi Unlock on Xiaomi, fastboot on OnePlus). Most devices on the PixelOS support list are installed through custom recovery."
      ),
      steps: [
        L("Cihazının codename'ini doğrula ve PixelOS cihaz sayfasındaki özel talimatları aç.", "Verify your device codename and open the device-specific instructions on the PixelOS page."),
        L("ROM ZIP, recovery imajı ve gerekiyorsa firmware dosyasını indirip SHA-256 özetlerini doğrula.", "Download the ROM ZIP, recovery image and any required firmware, then verify their SHA-256 hashes."),
        L("Verilerini yedekle, hesaplardan çıkış yap ve önyükleyici kilidini aç.", "Back up your data, sign out of accounts and unlock the bootloader."),
        L("Fastboot ile recovery imajını yükle ve kurtarma moduna başlat.", "Flash the recovery image with fastboot and boot into recovery."),
        L("Recovery'de Format data / factory reset yaparak temiz kuruluma hazırla.", "In recovery use Format data / factory reset to prepare for a clean install."),
        L("Apply update > Apply from ADB ile ROM ZIP'ini sideload et; GApps dahil değilse uygun paketi aynı oturumda ekle.", "Sideload the ROM ZIP via Apply update > Apply from ADB; if GApps are not included, flash the matching package in the same session."),
        L("Sistemi yeniden başlat ve ilk açılış sihirbazını tamamla.", "Reboot to system and complete the first-boot wizard.")
      ],
      code: [
        zipCode(
          "PixelOS-*.zip recovery.img",
          "Bazı PixelOS cihazlarında recovery yerine boot.img fastboot ile yüklenir ve recovery içinden başlatılır; cihaz sayfasındaki komutları esas al.",
          "On some PixelOS devices boot.img is flashed with fastboot instead of a separate recovery and recovery is booted from it; follow the commands on the device page."
        )
      ],
      variants: L(
        "PixelOS Google uygulamaları dahil olarak gelir; ayrıca GApps flash etmek genellikle gerekmez. Play Store ve Pixel servisleri ilk açılışta hazırdır.",
        "PixelOS ships with Google apps included; flashing extra GApps is usually unnecessary. Play Store and Pixel services are ready on first boot."
      ),
      relock: L(
        "PixelOS resmi olarak yeniden kilitlemeyi desteklemez; önyükleyiciyi açık bırak ve bankacılık uygulamaları için root gizleme yöntemlerini değerlendir.",
        "PixelOS does not officially support re-locking; leave the bootloader unlocked and consider root-hiding methods for banking apps."
      ),
      post: [
        L("Pixel kamera ve Material You özelliklerini test et; Google hesabıyla oturum açmadan önce temel ayarları tamamla.", "Test the Pixel camera and Material You features; finish basic settings before signing in with a Google account."),
        L("OTA güncellemelerinin cihaz sayfasındaki akışa uygun geldiğini kontrol et.", "Check that OTA updates follow the flow described on the device page.")
      ],
      problems: baseProblems(
        "Yanlış firmware nedeniyle açılışta kalma veya kamera çalışmama",
        "Boot loop or camera failure due to wrong firmware"
      )
    },
    {
      id: "crdroid",
      level: L("Orta", "Intermediate"),
      time: L("45–70 dakika", "45–70 minutes"),
      method: L("crDroid recovery + ADB sideload (vanilla veya GApps varyantı)", "crDroid recovery + ADB sideload (vanilla or GApps variant)"),
      requirements: L("Resmi destekli cihaz, uyumlu firmware, bilgisayar, platform-tools ve USB kablosu.", "Officially supported device, compatible firmware, computer, platform-tools and USB cable."),
      summary: L(
        "crDroid'i doğru recovery ve vanilla/GApps varyantıyla kurun: firmware kontrolü, temiz kurulum, sideload ve özelleştirme ayarları.",
        "Install crDroid with the right recovery and vanilla/GApps variant: firmware check, clean install, sideload and customisation settings."
      ),
      highlights: [
        L("Vanilla ve GApps varyantı arasında bilinçli seçim", "An informed choice between vanilla and GApps variants"),
        L("crDroid recovery ile temiz kurulum akışı", "Clean installation flow with crDroid recovery"),
        L("Durum çubuğu, bildirim ve sistem arayüzü ayarları", "Status bar, notification and system UI settings"),
        L("Performans ve oyun ayarlarına giriş", "Introduction to performance and gaming settings")
      ],
      prepNote: L(
        "crDroid cihaz sayfasındaki firmware gereksinimi ve varyant (vanilla/GApps) seçimi cihaza göre değişir; yanlış varyant ilk açılışta Google servislerinin eksik veya fazla gelmesine yol açar.",
        "The firmware requirement and variant (vanilla/GApps) choice on the crDroid device page vary by device; the wrong variant leaves Google services missing or extra on first boot."
      ),
      download: L(
        "crdroid.net/downloads adresinden cihazını seç; crDroid sürümüne ait ROM ZIP'ini, recovery imajını ve varsa firmware dosyasını indir. İndirme sayfasında vanilla ve GApps varyantlarından birini seçtiğinden emin ol.",
        "Select your device on crdroid.net/downloads and download the ROM ZIP for your crDroid release, the recovery image and any firmware file. Make sure you pick either the vanilla or the GApps variant on the download page."
      ),
      fileHint: "crDroid-*.zip recovery.img",
      unlock: L(
        "Cihazının markasına göre resmi kilit açma yöntemini kullan (Pixel/OnePlus fastboot, Xiaomi Mi Unlock). Bazı Xiaomi modellerinde ek bekleme süresi ve Mi hesabı gerekir.",
        "Use the official unlock method for your brand (fastboot on Pixel/OnePlus, Mi Unlock on Xiaomi). Some Xiaomi models require an extra waiting period and a Mi account."
      ),
      steps: [
        L("crdroid.net/downloads üzerinden cihazını ve doğru varyantı (vanilla veya GApps) seç.", "Choose your device and the correct variant (vanilla or GApps) on crdroid.net/downloads."),
        L("ROM ZIP, recovery imajı ve gerekirse firmware dosyasını indirip doğrula.", "Download and verify the ROM ZIP, recovery image and firmware file if required."),
        L("Yedek al, hesaplardan çıkış yap ve önyükleyici kilidini aç.", "Back up data, sign out of accounts and unlock the bootloader."),
        L("Fastboot ile crDroid recovery imajını yükle ve kurtarma moduna başlat.", "Flash the crDroid recovery image with fastboot and boot into recovery."),
        L("Format data yaparak temiz kurulumu hazırla; eski ROM verilerini taşıma.", "Prepare a clean install with Format data; do not carry over old ROM data."),
        L("Apply from ADB ile ROM ZIP'ini sideload et; cihaz sayfasında ayrı GApps adımı isteniyorsa ekle.", "Sideload the ROM ZIP via Apply from ADB; add a separate GApps step if the device page requires it."),
        L("Yeniden başlat ve kurulumdan sonra crDroid ayarlarını gözden geçir.", "Reboot and review crDroid settings after setup.")
      ],
      code: [
        zipCode(
          "crDroid-*.zip recovery.img",
          "Cihazının crDroid sayfasında fastboot boot recovery.img veya farklı bir recovery adımı yazıyorsa onu izle.",
          "If your device's crDroid page uses fastboot boot recovery.img or a different recovery step, follow that page."
        )
      ],
      variants: L(
        "crDroid hem vanilla (Google'sız) hem de GApps dahil varyantlar sunar. Vanilla seçtiysen Google servisleri için ayrı ve doğru sürüme uygun bir GApps paketi gerekir; GApps varyantında ek paket genellikle gerekmez.",
        "crDroid offers both vanilla (de-Googled) and GApps-included variants. If you pick vanilla, you need a separate GApps package matching the Android version; the GApps variant usually needs no extra package."
      ),
      relock: L(
        "crDroid yeniden kilitlemeyi desteklemez; önyükleyici açık kalmalıdır.",
        "crDroid does not support re-locking; the bootloader must stay unlocked."
      ),
      post: [
        L("crDroid Ayarları > Arayüz ve Sistem bölümlerindeki özelleştirmeleri gözden geçir.", "Review customisations in crDroid Settings > Interface and System."),
        L("Oyun performansı için performans profillerini ve pil tasarrufu ayarlarını test et.", "Test performance profiles and battery-saving options for gaming performance.")
      ],
      problems: baseProblems(
        "Yanlış varyant seçildiği için Google servisleri eksik",
        "Google services are missing because the wrong variant was selected"
      )
    },
    {
      id: "evolutionx",
      level: L("Orta", "Intermediate"),
      time: L("45–70 dakika", "45–70 minutes"),
      method: L("Evolution X recovery + ADB sideload (temiz kurulum)", "Evolution X recovery + ADB sideload (clean install)"),
      requirements: L("Resmi destekli cihaz, doğru firmware, bilgisayar, platform-tools ve USB kablosu.", "Officially supported device, correct firmware, computer, platform-tools and USB cable."),
      summary: L(
        "Evolution X'i temiz kurulumla yükleyin: recovery, veri biçimlendirme, sideload, Evolver özelleştirmeleri ve Google uygulamalarıyla ilk açılış.",
        "Install Evolution X with a clean install: recovery, data formatting, sideload, Evolver customisations and first boot with Google apps."
      ),
      highlights: [
        L("Pixel estetiği ve Evolver özelleştirme menüsü", "Pixel aesthetics and the Evolver customisation menu"),
        L("Temiz kurulum ve doğru firmware kontrolü", "Clean installation and correct firmware check"),
        L("Google uygulamaları dahil ilk açılış", "First boot with Google apps included"),
        L("Oyun ve performans ayarları", "Gaming and performance settings")
      ],
      prepNote: L(
        "Evolution X temiz kurulum önerir; eski verilerle geçiş yapmak açılış sorunlarına veya ayar çakışmalarına neden olabilir.",
        "Evolution X recommends a clean install; migrating with old data can cause boot issues or settings conflicts."
      ),
      download: L(
        "evolution-x.org/devices adresinden modelini seç; güncel derlemeyi, recovery imajını ve gerekiyorsa firmware dosyasını indir. Cihaz sayfasındaki kurulum notlarını ve sürüm gereksinimlerini oku.",
        "Select your model on evolution-x.org/devices and download the current build, the recovery image and any firmware file. Read the installation notes and version requirements on the device page."
      ),
      fileHint: "EvolutionX-*.zip recovery.img",
      unlock: L(
        "Cihazının markasına göre önyükleyiciyi aç (Xiaomi'de Mi Unlock bekleme süresi, Pixel'de fastboot). Evolution X'in desteklediği birçok cihaz custom recovery ile kurulur.",
        "Unlock the bootloader according to your brand (Mi Unlock waiting period on Xiaomi, fastboot on Pixel). Many Evolution X devices are installed through custom recovery."
      ),
      steps: [
        L("evolution-x.org/devices üzerinden cihazını seç ve doğru sürüm/firmware'i indir.", "Choose your device on evolution-x.org/devices and download the correct version/firmware."),
        L("Dosyaların SHA-256 özetlerini doğrula ve tüm verilerini yedekle.", "Verify the SHA-256 hashes of the files and back up all data."),
        L("Önyükleyici kilidini aç, hesaplardan çıkış yap ve ekran kilidini kaldır.", "Unlock the bootloader, sign out of accounts and remove the screen lock."),
        L("Fastboot ile Evolution X recovery imajını yükle ve kurtarma moduna gir.", "Flash the Evolution X recovery image with fastboot and boot into recovery."),
        L("Format data / factory reset yap; temiz kurulum için tüm eski verileri sil.", "Format data / factory reset; wipe all old data for a clean install."),
        L("ROM ZIP'ini ADB sideload ile kur; GApps dahil olduğu için ek GApps paketi flash'lama.", "Install the ROM ZIP with ADB sideload; do not flash an extra GApps package because Google apps are included."),
        L("Yeniden başlat, ilk açılışı tamamla ve Evolver menüsünden istediğin ayarları yap.", "Reboot, complete first boot and apply the settings you want from the Evolver menu.")
      ],
      code: [
        zipCode(
          "EvolutionX-*.zip recovery.img",
          "Bazı cihazlarda Evolution X recovery yerine boot/vendor_boot imajları fastboot ile yüklenir; cihaz sayfasındaki sırayı izle.",
          "On some devices Evolution X uses boot/vendor_boot images flashed with fastboot instead of a separate recovery; follow the order on the device page."
        )
      ],
      variants: L(
        "Evolution X Google uygulamaları dahil olarak gelir. Vanilla derleme arayanlar veya Google servislerini sonradan eklemek isteyenler resmi cihaz sayfasındaki varyant notlarına bakmalıdır.",
        "Evolution X ships with Google apps included. Users who want a vanilla build or want to add Google services later should check the variant notes on the official device page."
      ),
      relock: L(
        "Evolution X resmi olarak yeniden kilitlemeyi desteklemez; önyükleyiciyi açık bırak.",
        "Evolution X does not officially support re-locking; leave the bootloader unlocked."
      ),
      post: [
        L("Evolver menüsünde saat, pil, bildirim ve tema seçeneklerini kişiselleştir.", "Personalise clock, battery, notification and theme options in the Evolver menu."),
        L("Oyun araçlarını ve performans ayarlarını yalnızca ihtiyaç duyduğun uygulamalarda kullan.", "Use gaming tools and performance settings only for the apps that need them.")
      ],
      problems: baseProblems(
        "Eski verilerle geçiş sonrası ayarlar çöküyor",
        "Settings crash after migrating old data"
      )
    },
    {
      id: "derpfest",
      level: L("Orta", "Intermediate"),
      time: L("45–70 dakika", "45–70 minutes"),
      method: L("DerpFest recovery + ADB sideload (cihaz sayfası talimatları)", "DerpFest recovery + ADB sideload (device page instructions)"),
      requirements: L("Resmi destekli cihaz, doğru firmware, bilgisayar, platform-tools ve USB kablosu.", "Officially supported device, correct firmware, computer, platform-tools and USB cable."),
      summary: L(
        "DerpFest'i cihazına özel talimatlarla kurun: firmware doğrulama, recovery, veri biçimlendirme, sideload ve Pixel özellikli ilk açılış.",
        "Install DerpFest with device-specific instructions: firmware verification, recovery, data formatting, sideload and a Pixel-featured first boot."
      ),
      highlights: [
        L("Pixel deneyimi ve ek özelleştirmeler", "Pixel experience with extra customisations"),
        L("Cihaza özel firmware ve recovery doğrulaması", "Device-specific firmware and recovery verification"),
        L("Temiz kurulum adımları", "Clean installation steps"),
        L("Güncelleme ve sorun giderme yönlendirmeleri", "Update and troubleshooting pointers")
      ],
      prepNote: L(
        "DerpFest cihaz listesinde aynı modelin farklı varyantları olabilir; indirdiğin derlemenin cihazının tam codename'ine ait olduğunu doğrula.",
        "The DerpFest device list can contain different variants of the same model; confirm that your build matches your device's exact codename."
      ),
      download: L(
        "derpfest.org adresindeki cihaz listesinden modelini seç; sağlanan kurulum talimatlarını, ROM ZIP'ini, recovery imajını ve varsa firmware dosyasını indir.",
        "Select your model from the device list on derpfest.org and download the provided installation instructions, ROM ZIP, recovery image and any firmware file."
      ),
      fileHint: "DerpFest-*.zip recovery.img",
      unlock: L(
        "Cihazının markasının resmi önyükleyici kilidi açma adımlarını izle; Xiaomi'de Mi Unlock hesabı, Pixel'de fastboot gerekir.",
        "Follow the official bootloader unlock steps for your brand; Xiaomi needs a Mi Unlock account, Pixel uses fastboot."
      ),
      steps: [
        L("derpfest.org üzerinden modelini seç ve resmi kurulum yönergelerini aç.", "Select your model on derpfest.org and open the official installation instructions."),
        L("ROM ZIP, recovery imajı ve varsa firmware dosyasını indirip doğrula.", "Download and verify the ROM ZIP, recovery image and any firmware file."),
        L("Yedek al, hesaplardan çıkış yap ve önyükleyici kilidini aç.", "Back up data, sign out of accounts and unlock the bootloader."),
        L("Fastboot ile recovery imajını yükle ve kurtarma moduna gir.", "Flash the recovery image with fastboot and boot into recovery."),
        L("Format data yaparak temiz kuruluma hazırlan.", "Format data to prepare a clean install."),
        L("ROM ZIP'ini ADB sideload ile kur; cihaz sayfası ek GApps istiyorsa ekle.", "Install the ROM ZIP with ADB sideload; add GApps if the device page requests it."),
        L("Yeniden başlat ve ilk açılış ayarlarını tamamla.", "Reboot and complete the first-boot settings.")
      ],
      code: [
        zipCode(
          "DerpFest-*.zip recovery.img",
          "DerpFest bazı cihazlarda recovery yerine boot.img veya OrangeFox gibi farklı bir kurtarma önerir; cihaz sayfasındaki adımlara uy.",
          "On some devices DerpFest recommends boot.img or a different recovery such as OrangeFox instead of its own recovery; follow the steps on the device page."
        )
      ],
      variants: L(
        "DerpFest Google uygulamaları dahil olarak gelir; Pixel deneyimini Pixel dışı cihazlarda sunmayı hedefler. Cihazına özel varyantlar için indirme sayfasındaki notları kontrol et.",
        "DerpFest ships with Google apps included and aims to deliver the Pixel experience on non-Pixel devices. Check the notes on the download page for device-specific variants."
      ),
      relock: L(
        "DerpFest resmi olarak yeniden kilitlemeyi desteklemez; önyükleyici açık kalmalıdır.",
        "DerpFest does not officially support re-locking; the bootloader must stay unlocked."
      ),
      post: [
        L("DerpFest ayarlarında oyun ve performans araçlarını gözden geçir.", "Review gaming and performance tools in DerpFest settings."),
        L("Cihaz sayfasındaki güncelleme yöntemini takip et.", "Follow the update method described on the device page.")
      ],
      problems: baseProblems(
        "Cihaz listesinde aynı modelin birden fazla varyantı var",
        "The device list has multiple variants of the same model"
      )
    },
    {
      id: "projectelixir",
      level: L("Orta", "Intermediate"),
      time: L("45–70 dakika", "45–70 minutes"),
      method: L("Project Elixir recovery + ADB sideload (resmi cihaz notları)", "Project Elixir recovery + ADB sideload (official device notes)"),
      requirements: L("Resmi destekli cihaz, önerilen firmware, bilgisayar, platform-tools ve USB kablosu.", "Officially supported device, recommended firmware, computer, platform-tools and USB cable."),
      summary: L(
        "Project Elixir'i doğru firmware ve recovery ile kurun: temiz kurulum, sideload, Elixir ayarları ve Google uygulamalarıyla ilk açılış.",
        "Install Project Elixir with the right firmware and recovery: clean install, sideload, Elixir settings and first boot with Google apps."
      ),
      highlights: [
        L("Temiz Pixel estetiği ve akıcı arayüz", "Clean Pixel aesthetics and a smooth interface"),
        L("Firmware, recovery ve GApps notlarının kontrolü", "Checking firmware, recovery and GApps notes"),
        L("Elixir ayarlarıyla tema ve hareket özelleştirmeleri", "Theme and gesture customisations in Elixir settings"),
        L("Kurulum sonrası performans ve oyun dengesi", "Performance and gaming balance after installation")
      ],
      prepNote: L(
        "Project Elixir model için önerilen firmware sürümünü ve doğru recovery imajını şart koşar; modelin için önerilen sürümü atlama.",
        "Project Elixir requires the recommended firmware version and the correct recovery image for the model; do not skip the version recommended for your model."
      ),
      download: L(
        "projectelixiros.com/download adresinden cihazını seç ve sağlanan firmware, recovery ve GApps notlarını oku. Güncel ROM ZIP'ini ve recovery imajını indirip SHA-256 özetlerini doğrula.",
        "Select your device on projectelixiros.com/download and read the firmware, recovery and GApps notes provided. Download the current ROM ZIP and recovery image and verify their SHA-256 hashes."
      ),
      fileHint: "Elixir-*.zip recovery.img",
      unlock: L(
        "Cihazının markasına göre resmi kilit açma prosedürünü uygula; Xiaomi modellerinde Mi Unlock bekleme süresi gerekebilir.",
        "Apply the official unlock procedure for your brand; Xiaomi models may require a Mi Unlock waiting period."
      ),
      steps: [
        L("projectelixiros.com/download üzerinden cihazını seç ve resmi notları oku.", "Select your device on projectelixiros.com/download and read the official notes."),
        L("ROM ZIP, recovery imajı ve varsa firmware dosyasını indirip doğrula.", "Download and verify the ROM ZIP, recovery image and any firmware file."),
        L("Yedek al, hesaplardan çıkış yap ve önyükleyici kilidini aç.", "Back up data, sign out of accounts and unlock the bootloader."),
        L("Fastboot ile recovery imajını yükle ve kurtarma moduna başlat.", "Flash the recovery image with fastboot and boot into recovery."),
        L("Format data / factory reset yaparak temiz kurulumu hazırla.", "Format data / factory reset to prepare a clean install."),
        L("ROM ZIP'ini ADB sideload ile kur; cihaz notlarında ek GApps adımı varsa uygula.", "Install the ROM ZIP with ADB sideload; apply any extra GApps step in the device notes."),
        L("Yeniden başlat, ilk açılışı tamamla ve Elixir ayarlarını gözden geçir.", "Reboot, complete first boot and review Elixir settings.")
      ],
      code: [
        zipCode(
          "Elixir-*.zip recovery.img",
          "Bazı Elixir cihazlarında fastboot boot recovery.img kullanılır; cihaz sayfasındaki talimat farklıysa onu izle.",
          "On some Elixir devices fastboot boot recovery.img is used; if the device page gives different instructions, follow those."
        )
      ],
      variants: L(
        "Project Elixir Google uygulamaları dahil olarak gelir. Cihaz sayfasında farklı bir varyant veya ek GApps paketi istenmiyorsa ek paket flash'lama.",
        "Project Elixir ships with Google apps included. Do not flash an extra package unless the device page requests a different variant or extra GApps."
      ),
      relock: L(
        "Project Elixir resmi olarak yeniden kilitlemeyi desteklemez; önyükleyiciyi açık bırak.",
        "Project Elixir does not officially support re-locking; leave the bootloader unlocked."
      ),
      post: [
        L("Elixir ayarlarında tema, saat ve bildirim seçeneklerini kişiselleştir.", "Personalise theme, clock and notification options in Elixir settings."),
        L("Oyun modu ve pil tasarrufu arasında kendi kullanımına uygun dengeyi seç.", "Pick the balance between gaming mode and battery saving that fits your usage.")
      ],
      problems: baseProblems(
        "Cihaz için önerilen firmware sürümü yüklü değil",
        "The recommended firmware version for the device is not installed"
      )
    },
    {
      id: "alphadroid",
      level: L("Orta", "Intermediate"),
      time: L("45–70 dakika", "45–70 minutes"),
      method: L("AlphaDroid recovery + ADB sideload (GApps veya vanilla)", "AlphaDroid recovery + ADB sideload (GApps or vanilla)"),
      requirements: L("Resmi destekli cihaz, uygun firmware, bilgisayar, platform-tools ve USB kablosu.", "Officially supported device, compatible firmware, computer, platform-tools and USB cable."),
      summary: L(
        "AlphaDroid'i doğru GApps/vanilla varyantıyla kurun: recovery, veri biçimlendirme, sideload, Material You ayarları ve ilk açılış kontrolleri.",
        "Install AlphaDroid with the right GApps/vanilla variant: recovery, data formatting, sideload, Material You settings and first-boot checks."
      ),
      highlights: [
        L("LineageOS/crDroid tabanlı Material You deneyimi", "Material You experience based on LineageOS/crDroid"),
        L("GApps ve vanilla varyantı seçimi", "Choice of GApps and vanilla variants"),
        L("Hafif performans ve özelleştirme ayarları", "Lightweight performance and customisation settings"),
        L("Doğru firmware ve recovery doğrulaması", "Correct firmware and recovery verification")
      ],
      prepNote: L(
        "AlphaDroid Android 16 tabanlıdır; cihazının resmi olarak desteklendiğini ve doğru varyantı (GApps/vanilla) indirdiğini doğrula.",
        "AlphaDroid is based on Android 16; confirm that your device is officially supported and that you downloaded the right variant (GApps/vanilla)."
      ),
      download: L(
        "alphadroid.org adresinden cihazının codename'ini seç; GApps veya vanilla varyantından birini, recovery imajını ve gerekiyorsa firmware dosyasını indir.",
        "Choose your device codename on alphadroid.org and download one of the GApps or vanilla variants, the recovery image and any firmware file."
      ),
      fileHint: "AlphaDroid-*.zip recovery.img",
      unlock: L(
        "Cihazının markasına göre resmi kilit açma adımlarını izle; kilit açma tüm verileri siler.",
        "Follow the official unlock steps for your brand; unlocking erases all data."
      ),
      steps: [
        L("alphadroid.org üzerinden cihazının codename'ini ve doğru varyantı seç.", "Choose your device codename and the correct variant on alphadroid.org."),
        L("ROM ZIP, recovery imajı ve varsa firmware dosyasını indirip doğrula.", "Download and verify the ROM ZIP, recovery image and any firmware file."),
        L("Yedek al, hesaplardan çıkış yap ve önyükleyici kilidini aç.", "Back up data, sign out of accounts and unlock the bootloader."),
        L("Fastboot ile recovery imajını yükle ve kurtarma moduna gir.", "Flash the recovery image with fastboot and boot into recovery."),
        L("Format data yaparak temiz kuruluma hazırlan.", "Format data to prepare a clean install."),
        L("ROM ZIP'ini ADB sideload ile kur; vanilla seçtiysen uygun GApps paketini ekle.", "Install the ROM ZIP with ADB sideload; if you chose vanilla, add a matching GApps package."),
        L("Yeniden başlat ve ilk açılış sonrası Material You ayarlarını kontrol et.", "Reboot and check Material You settings after first boot.")
      ],
      code: [
        zipCode(
          "AlphaDroid-*.zip recovery.img",
          "AlphaDroid bazı cihazlarda ayrı recovery yerine boot.img ister; cihaz sayfasındaki adımları kontrol et.",
          "On some devices AlphaDroid requires boot.img instead of a separate recovery; check the steps on the device page."
        )
      ],
      variants: L(
        "AlphaDroid GApps ve vanilla olmak üzere iki varyantta gelir. GApps varyantında Google uygulamaları hazırdır; vanilla varyantta Google servisleri yoktur ve istenirse uygun GApps paketi sideload edilir.",
        "AlphaDroid comes in two variants: GApps and vanilla. Google apps are included in the GApps variant; the vanilla variant has no Google services and a matching GApps package can be sideloaded if wanted."
      ),
      relock: L(
        "AlphaDroid resmi olarak yeniden kilitlemeyi desteklemez; önyükleyici açık kalmalıdır.",
        "AlphaDroid does not officially support re-locking; the bootloader must stay unlocked."
      ),
      post: [
        L("Material You renk paletini ve sistem temasını kendi zevkine göre ayarla.", "Set the Material You colour palette and system theme to your taste."),
        L("Hafif performans için gereksiz arka plan servislerini kapat.", "Turn off unnecessary background services for lightweight performance.")
      ],
      problems: baseProblems(
        "Yanlış varyant veya eski firmware ile açılış sorunu",
        "Boot issue caused by the wrong variant or outdated firmware"
      )
    },
    {
      id: "risingos",
      level: L("Orta–İleri", "Intermediate–Advanced"),
      time: L("50–75 dakika", "50–75 minutes"),
      method: L("RisingOS recovery + ADB sideload (cihaz listesindeki talimatlar)", "RisingOS recovery + ADB sideload (instructions in the device list)"),
      requirements: L("Resmi destekli cihaz, doğru firmware, bilgisayar, platform-tools ve USB kablosu.", "Officially supported device, correct firmware, computer, platform-tools and USB cable."),
      summary: L(
        "RisingOS Revived'ı cihaz listesindeki talimatlarla kurun: doğru firmware, recovery, sideload, animasyon ve oyun ayarları, sorun giderme.",
        "Install RisingOS Revived using the device-list instructions: correct firmware, recovery, sideload, animation and gaming settings, troubleshooting."
      ),
      highlights: [
        L("Yoğun özelleştirme ve akıcı animasyonlar", "Deep customisation and fluid animations"),
        L("GApps ve vanilla varyantları", "GApps and vanilla variants"),
        L("Cihaza özel şifreleme ve veri uyarıları", "Device-specific encryption and data warnings"),
        L("Stabilite ve performans dengesi için ipuçları", "Tips for balancing stability and performance")
      ],
      prepNote: L(
        "RisingOS Revived derlemeleri cihazdan cihaza değişen stabiliteye sahip olabilir; kurulumdan önce cihazına ait şifreleme/veri uyarılarını ve son yorumları oku.",
        "RisingOS Revived builds can vary in stability from device to device; read the encryption/data warnings and recent feedback for your device before installing."
      ),
      download: L(
        "risingos-revived-devices.github.io adresindeki cihaz listesinden modelini seç; indirme bağlantısını, recovery imajını ve cihaza özel kurulum rehberini dikkatle incele.",
        "Select your model from the device list on risingos-revived-devices.github.io and carefully review the download link, recovery image and device-specific installation guide."
      ),
      fileHint: "RisingOS-*.zip recovery.img",
      unlock: L(
        "Cihazının markasına göre resmi önyükleyici kilidi açma adımlarını uygula; verilerin silineceğini unutma.",
        "Apply the official bootloader unlock steps for your brand; remember that data will be erased."
      ),
      steps: [
        L("Cihaz listesinden modelini ve doğru derlemeyi seç; cihaz notlarını oku.", "Select your model and the correct build from the device list and read the device notes."),
        L("GApps veya vanilla varyantını, recovery imajını ve gerekiyorsa firmware dosyasını indirip doğrula.", "Download and verify the GApps or vanilla variant, recovery image and any firmware file."),
        L("Cihazına özel veri/şifreleme uyarılarını oku, yedek al ve önyükleyici kilidini aç.", "Read device-specific data/encryption warnings, back up and unlock the bootloader."),
        L("Fastboot ile recovery imajını yükle ve kurtarma moduna gir.", "Flash the recovery image with fastboot and boot into recovery."),
        L("Format data yaparak temiz kurulumu hazırla.", "Format data to prepare a clean install."),
        L("ROM ZIP'ini ADB sideload ile kur; vanilla seçtiysen uygun GApps paketini ekle.", "Install the ROM ZIP with ADB sideload; if you chose vanilla, add a matching GApps package."),
        L("Yeniden başlat; ilk açılış sonrası animasyon ve oyun ayarlarını test et, kararsızlıkta güvenli modu düşün.", "Reboot; after first boot test animation and gaming settings, and consider safe mode if unstable.")
      ],
      code: [
        zipCode(
          "RisingOS-*.zip recovery.img",
          "Bazı RisingOS cihazları farklı bir recovery veya fastboot boot yöntemi kullanır; cihaz listesindeki adımları harfiyen izle.",
          "Some RisingOS devices use a different recovery or fastboot boot method; follow the steps in the device list exactly."
        )
      ],
      variants: L(
        "RisingOS Revived GApps ve vanilla varyantları yayınlar. Vanilla seçenek Google'sız bir başlangıç sunar; GApps varyantı Google uygulamalarıyla gelir. Cihazına yayınlanan varyantı doğrula.",
        "RisingOS Revived publishes GApps and vanilla variants. The vanilla option offers a de-Googled start; the GApps variant ships with Google apps. Verify which variant exists for your device."
      ),
      relock: L(
        "RisingOS Revived resmi olarak yeniden kilitlemeyi desteklemez; önyükleyici açık kalmalıdır.",
        "RisingOS Revived does not officially support re-locking; the bootloader must stay unlocked."
      ),
      post: [
        L("Animasyon ölçeğini ve oyun araçlarını performansına uygun şekilde ayarla.", "Adjust animation scale and gaming tools to match your performance needs."),
        L("Kararsızlık görürsen son değiştirdiğin ayarı veya modülü geri al.", "If you see instability, revert the last setting or module you changed.")
      ],
      problems: baseProblems(
        "Cihaza özel stabilite veya şifreleme sorunu",
        "Device-specific stability or encryption issue"
      )
    },
    {
      id: "voltageos",
      level: L("Orta", "Intermediate"),
      time: L("45–70 dakika", "45–70 minutes"),
      method: L("VoltageOS recovery + ADB sideload (vanilla kurulum)", "VoltageOS recovery + ADB sideload (vanilla install)"),
      requirements: L("Resmi destekli cihaz, uyumlu firmware, bilgisayar, platform-tools ve USB kablosu.", "Officially supported device, compatible firmware, computer, platform-tools and USB cable."),
      summary: L(
        "VoltageOS'u SourceForge üzerindeki resmi derlemeden kurun: firmware kontrolü, recovery, sideload, Google'sız ilk açılış ve gizlilik ayarları.",
        "Install VoltageOS from the official build on SourceForge: firmware check, recovery, sideload, de-Googled first boot and privacy settings."
      ),
      highlights: [
        L("Google servisleri olmadan sade AOSP deneyimi", "Minimal AOSP experience without Google services"),
        L("Pixel benzeri kullanışlı özellikler ve gizlilik yamaları", "Useful Pixel-like features and privacy patches"),
        L("Sınırlı ama özenli resmi cihaz desteği", "Limited but carefully maintained official device support"),
        L("Sideload ve ilk açılış sonrası güvenlik kontrolleri", "Sideload and post-install security checks")
      ],
      prepNote: L(
        "VoltageOS yalnızca resmi listedeki cihazlara kurulmalı ve firmware uyumluluğu önceden kontrol edilmelidir; model dışı bir derleme açılış sorununa yol açar.",
        "VoltageOS should be installed only on officially listed devices and firmware compatibility must be checked first; a build for another model causes boot issues."
      ),
      download: L(
        "voltageos.com adresindeki cihaz listesinden modelini bul ve SourceForge projesindeki güncel derlemeyi indir. Cihazına özel kurulum notlarını ve dosya özetlerini kontrol et.",
        "Find your model in the device list on voltageos.com and download the current build from the SourceForge project. Check device-specific installation notes and file hashes."
      ),
      fileHint: "VoltageOS-*.zip recovery.img",
      unlock: L(
        "Cihazının markasına göre resmi önyükleyici kilidi açma adımlarını uygula; kilit açma verileri siler.",
        "Apply the official bootloader unlock steps for your brand; unlocking erases data."
      ),
      steps: [
        L("voltageos.com cihaz listesinde modelini bul ve SourceForge'tan güncel derlemeyi indir.", "Find your model in the voltageos.com device list and download the current build from SourceForge."),
        L("ROM ZIP ve recovery imajını doğrula; firmware uyumluluğunu kontrol et.", "Verify the ROM ZIP and recovery image; check firmware compatibility."),
        L("Yedek al, hesaplardan çıkış yap ve önyükleyici kilidini aç.", "Back up data, sign out of accounts and unlock the bootloader."),
        L("Fastboot ile recovery imajını yükle ve kurtarma moduna gir.", "Flash the recovery image with fastboot and boot into recovery."),
        L("Format data yaparak temiz kuruluma hazırlan.", "Format data to prepare a clean install."),
        L("ROM ZIP'ini ADB sideload ile kur; Google servisleri dahil olmadığı için isteğe bağlı ekleme yöntemlerini cihaz notlarından kontrol et.", "Install the ROM ZIP with ADB sideload; Google services are not included, so check device notes for optional ways to add them."),
        L("Yeniden başlat, ilk açılışı yerel hesapla tamamla ve izinleri gözden geçir.", "Reboot, complete first boot with a local account and review permissions.")
      ],
      code: [
        zipCode(
          "VoltageOS-*.zip recovery.img",
          "VoltageOS bazı cihazlarda boot.img fastboot yüklemesi ister; cihaz notlarındaki yöntemi doğrula.",
          "On some devices VoltageOS requires flashing boot.img with fastboot; verify the method in the device notes."
        )
      ],
      variants: L(
        "VoltageOS Google servisleri olmadan (vanilla) gelir; Pixel benzeri özellikler ve gizlilik/güvenlik yamaları içerir. Google servisleri isteyenler için resmi desteklenen bir GApps paketi veya alternatif hesap çözümleri cihaz notlarında belirtilir.",
        "VoltageOS ships without Google services (vanilla) and includes Pixel-like features and privacy/security patches. For Google services, check the device notes for an officially supported GApps package or alternative account solutions."
      ),
      relock: L(
        "VoltageOS resmi olarak yeniden kilitlemeyi desteklemez; önyükleyici açık kalmalıdır.",
        "VoltageOS does not officially support re-locking; the bootloader must stay unlocked."
      ),
      post: [
        L("İzinleri ve arka plan erişimlerini Ayarlar > Gizlilik bölümünden gözden geçir.", "Review permissions and background access in Settings > Privacy."),
        L("F-Droid ve Aurora Store gibi alternatif uygulama kaynaklarını kur.", "Install alternative app sources such as F-Droid and Aurora Store.")
      ],
      problems: baseProblems(
        "SourceForge'tan yanlış model derlemesi indirildi",
        "Wrong model build downloaded from SourceForge"
      )
    },
    {
      id: "nameless",
      level: L("Orta (arşiv)", "Intermediate (archived)"),
      time: L("45–70 dakika", "45–70 minutes"),
      method: L("Nameless recovery + ADB sideload (arşiv derlemesi)", "Nameless recovery + ADB sideload (archived build)"),
      requirements: L("Resmi destekli eski cihaz, uygun firmware, bilgisayar, platform-tools ve USB kablosu.", "Officially supported older device, compatible firmware, computer, platform-tools and USB cable."),
      summary: L(
        "Arşivdeki Nameless AOSP derlemesini kurun; uyarılar, firmware, recovery, sideload, OnePlus kamera notu ve günlük kullanım riskleri.",
        "Install the archived Nameless AOSP build; warnings, firmware, recovery, sideload, OnePlus camera note and daily-use risks."
      ),
      highlights: [
        L("Arşiv derlemesi olduğu için güncel güvenlik yaması uyarısı", "Outdated security patch warning because it is an archived build"),
        L("Pixel arayüzü ve OnePlus kamera deneyimi notu", "Pixel interface and OnePlus camera experience note"),
        L("SourceForge üzerinden derleme ve doğrulama", "Build download and verification from SourceForge"),
        L("Günlük kullanım öncesi risk değerlendirmesi", "Risk assessment before daily use")
      ],
      prepNote: L(
        "Nameless AOSP artık aktif olarak geliştirilmiyor; son derlemeler 2024 ve Android 14 tabanlıdır. Günlük telefon ve bankacılık için güncel güvenlik yamaları olan bir ROM tercih etmeyi ciddi olarak değerlendir.",
        "Nameless AOSP is no longer actively developed; its latest builds date from 2024 and are based on Android 14. Seriously consider a ROM with current security patches for daily phone and banking use."
      ),
      download: L(
        "sourceforge.net/projects/nameless-aosp/files adresinden cihazına ait arşiv derlemesini indir. Dosyanın hangi tarihe ait olduğunu, Android sürümünü ve model codename'ini doğrula.",
        "Download the archived build for your device from sourceforge.net/projects/nameless-aosp/files. Verify its date, Android version and device codename."
      ),
      fileHint: "Nameless-*.zip recovery.img",
      unlock: L(
        "Cihazının markasına göre resmi önyükleyici kilidi açma adımlarını izle; özellikle OnePlus modellerinde bölge ve model kodunu doğrula.",
        "Follow the official bootloader unlock steps for your brand; especially on OnePlus models verify the region and model code."
      ),
      steps: [
        L("SourceForge projesinden cihazına ait arşiv derlemesini indir ve dosya tarihini kontrol et.", "Download the archived build for your device from the SourceForge project and check the file date."),
        L("ROM ZIP, recovery imajı ve varsa firmware dosyasını doğrula.", "Verify the ROM ZIP, recovery image and any firmware file."),
        L("Verilerini yedekle; arşiv ROM olduğu için geri dönüş planını hazır tut.", "Back up your data; keep a rollback plan ready because this is an archived ROM."),
        L("Önyükleyici kilidini aç ve fastboot ile recovery imajını yükle.", "Unlock the bootloader and flash the recovery image with fastboot."),
        L("Format data yaparak temiz kuruluma hazırlan.", "Format data to prepare a clean install."),
        L("ROM ZIP'ini ADB sideload ile kur; cihaz notlarında ek adım varsa uygula.", "Install the ROM ZIP with ADB sideload; apply any extra step in the device notes."),
        L("Yeniden başlat; kamera ve günlük kullanım testlerini yap, bankacılık uygulamalarını dikkatle dene.", "Reboot; test camera and daily use, and try banking apps with caution.")
      ],
      code: [
        zipCode(
          "Nameless-*.zip recovery.img",
          "Arşiv derlemesinin yanındaki kurulum notlarında farklı recovery veya firmware adımı varsa onu izle.",
          "If the archived build's installation notes specify a different recovery or firmware step, follow those notes."
        )
      ],
      variants: L(
        "Nameless AOSP Google uygulamaları dahil olarak gelir. Bazı OnePlus cihazlarda OxygenOS kamera uygulaması desteği öne çıkar; ancak arşiv derlemesi olduğu için yeni uygulama sürümleriyle uyumluluk değişebilir.",
        "Nameless AOSP ships with Google apps included. On some OnePlus devices OxygenOS camera app support stands out; because it is an archived build, compatibility with newer app versions may change."
      ),
      relock: L(
        "Nameless AOSP yeniden kilitlemeyi desteklemez; önyükleyici açık kalmalıdır.",
        "Nameless AOSP does not support re-locking; the bootloader must stay unlocked."
      ),
      post: [
        L("Güncel güvenlik yaması olmadığı için hassas bankacılık işlemlerini bu cihazda sınırla.", "Limit sensitive banking operations on this device because it lacks current security patches."),
        L("Güncel bir ROM'a geçmeyi planla ve verilerini düzenli yedekle.", "Plan a move to a current ROM and back up your data regularly.")
      ],
      problems: baseProblems(
        "Arşiv ROM'da güncel uygulamalar uyumsuzluk çıkarıyor",
        "Current apps are incompatible on the archived ROM"
      )
    },
    {
      id: "infinityx",
      level: L("Orta", "Intermediate"),
      time: L("45–70 dakika", "45–70 minutes"),
      method: L("Infinity-X recovery + ADB sideload (GApps veya vanilla)", "Infinity-X recovery + ADB sideload (GApps or vanilla)"),
      requirements: L("Resmi destekli cihaz, uygun firmware, bilgisayar, platform-tools ve USB kablosu.", "Officially supported device, compatible firmware, computer, platform-tools and USB cable."),
      summary: L(
        "Infinity-X'i doğru varyant ve firmware ile kurun: recovery, veri biçimlendirme, sideload, tema motoru ve oyun araçlarıyla ilk açılış.",
        "Install Infinity-X with the right variant and firmware: recovery, data formatting, sideload, theme engine and gaming tools on first boot."
      ),
      highlights: [
        L("GApps ve vanilla varyantı seçimi", "Choice of GApps and vanilla variants"),
        L("Performans, tema motoru ve oyun araçları", "Performance, theme engine and gaming tools"),
        L("Cihaza özel firmware doğrulaması", "Device-specific firmware verification"),
        L("Temiz kurulum ve ilk açılış kontrolleri", "Clean installation and first-boot checks")
      ],
      prepNote: L(
        "Infinity-X her cihaz için her iki varyantı da yayınlamayabilir; indirme sayfasında cihazına yayınlanan GApps/vanilla derlemesini seç ve firmware sürümünü kontrol et.",
        "Infinity-X may not publish both variants for every device; choose the GApps/vanilla build published for your device on the download page and check the firmware version."
      ),
      download: L(
        "projectinfinity-x.com adresinden cihazının codename'ini seç; GApps veya vanilla derlemesini, recovery imajını ve gerekiyorsa firmware dosyasını indir.",
        "Choose your device codename on projectinfinity-x.com and download the GApps or vanilla build, the recovery image and any firmware file."
      ),
      fileHint: "InfinityX-*.zip recovery.img",
      unlock: L(
        "Cihazının markasına göre resmi kilit açma adımlarını izle; kilit açma tüm verileri siler.",
        "Follow the official unlock steps for your brand; unlocking erases all data."
      ),
      steps: [
        L("projectinfinity-x.com üzerinden cihazını ve doğru varyantı seç.", "Choose your device and the correct variant on projectinfinity-x.com."),
        L("ROM ZIP, recovery imajı ve varsa firmware dosyasını indirip doğrula.", "Download and verify the ROM ZIP, recovery image and any firmware file."),
        L("Yedek al, hesaplardan çıkış yap ve önyükleyici kilidini aç.", "Back up data, sign out of accounts and unlock the bootloader."),
        L("Fastboot ile recovery imajını yükle ve kurtarma moduna gir.", "Flash the recovery image with fastboot and boot into recovery."),
        L("Format data yaparak temiz kuruluma hazırlan.", "Format data to prepare a clean install."),
        L("ROM ZIP'ini ADB sideload ile kur; vanilla seçtiysen uygun GApps paketini ekle.", "Install the ROM ZIP with ADB sideload; if you chose vanilla, add a matching GApps package."),
        L("Yeniden başlat, ilk açılışı tamamla ve tema/oyun ayarlarını gözden geçir.", "Reboot, complete first boot and review theme/gaming settings.")
      ],
      code: [
        zipCode(
          "InfinityX-*.zip recovery.img",
          "Bazı cihazlarda fastboot boot recovery.img kullanılır; cihaz sayfası farklı bir adım veriyorsa onu izle.",
          "On some devices fastboot boot recovery.img is used; if the device page gives a different step, follow that."
        )
      ],
      variants: L(
        "Infinity-X GApps ve vanilla varyantları sunar. Vanilla derlemede Google servisleri yoktur; GApps varyantında Google uygulamaları hazırdır. Cihazına hangi varyantın yayınlandığını indirme sayfasından doğrula.",
        "Infinity-X offers GApps and vanilla variants. The vanilla build has no Google services; the GApps variant includes Google apps. Confirm which variant is published for your device on the download page."
      ),
      relock: L(
        "Infinity-X resmi olarak yeniden kilitlemeyi desteklemez; önyükleyici açık kalmalıdır.",
        "Infinity-X does not officially support re-locking; the bootloader must stay unlocked."
      ),
      post: [
        L("Tema motoru ve oyun araçlarını performansına uygun şekilde ayarla.", "Configure the theme engine and gaming tools for your performance needs."),
        L("Gereksiz arka plan servislerini kapatarak pil ömrünü uzat.", "Turn off unnecessary background services to extend battery life.")
      ],
      problems: baseProblems(
        "Cihaz için yayınlanan varyant eksik veya firmware uyumsuz",
        "The published variant for the device is missing or firmware is incompatible"
      )
    },
    {
      id: "omnirom",
      level: L("Orta", "Intermediate"),
      time: L("45–70 dakika", "45–70 minutes"),
      method: L("OmniROM recovery + ADB sideload (vanilla kurulum)", "OmniROM recovery + ADB sideload (vanilla install)"),
      requirements: L("Resmi destekli cihaz, uygun firmware, bilgisayar, platform-tools ve USB kablosu.", "Officially supported device, compatible firmware, computer, platform-tools and USB cable."),
      summary: L(
        "OmniROM'u resmi cihaz listesindeki derlemeyle kurun: firmware kontrolü, recovery, sideload, Google'sız ilk açılış ve sadelik odaklı ayarlar.",
        "Install OmniROM from the official device list build: firmware check, recovery, sideload, de-Googled first boot and simplicity-focused settings."
      ),
      highlights: [
        L("Sade, Google'sız AOSP tabanlı deneyim", "Minimal, de-Googled AOSP-based experience"),
        L("Resmi cihaz listesi ve yavaş güncelleme temposu uyarısı", "Official device list and slow update cadence warning"),
        L("Recovery ve sideload ile temiz kurulum", "Clean installation with recovery and sideload"),
        L("Hafif kullanım ve temel özelleştirmeler", "Lightweight use and basic customisations")
      ],
      prepNote: L(
        "OmniROM'un güncelleme temposu yavaştır ve resmi cihaz listesi sınırlıdır; günlük güvenlik ihtiyacın için güncel bir ROM'u değerlendirmeyi düşün.",
        "OmniROM updates slowly and its official device list is limited; consider a current ROM for daily security needs."
      ),
      download: L(
        "omnirom.org adresinden cihaz listesini ve güncel derlemeyi kontrol et; cihazına ait ROM ZIP'ini, recovery imajını ve kurulum notlarını indir.",
        "Check the device list and current build on omnirom.org; download the ROM ZIP for your device, the recovery image and installation notes."
      ),
      fileHint: "omni-*.zip recovery.img",
      unlock: L(
        "Cihazının markasına göre resmi önyükleyici kilidi açma adımlarını uygula; verilerin silineceğini unutma.",
        "Apply the official bootloader unlock steps for your brand; remember that data will be erased."
      ),
      steps: [
        L("omnirom.org üzerinden modelini ve güncel derlemeyi kontrol et.", "Check your model and the current build on omnirom.org."),
        L("ROM ZIP, recovery imajı ve varsa firmware dosyasını indirip doğrula.", "Download and verify the ROM ZIP, recovery image and any firmware file."),
        L("Yedek al, hesaplardan çıkış yap ve önyükleyici kilidini aç.", "Back up data, sign out of accounts and unlock the bootloader."),
        L("Fastboot ile recovery imajını yükle ve kurtarma moduna gir.", "Flash the recovery image with fastboot and boot into recovery."),
        L("Format data yaparak temiz kuruluma hazırlan.", "Format data to prepare a clean install."),
        L("ROM ZIP'ini ADB sideload ile kur; Google servisleri dahil olmadığı için isteğe bağlı ekleme yöntemlerini araştır.", "Install the ROM ZIP with ADB sideload; Google services are not included, so research optional ways to add them."),
        L("Yeniden başlat, ilk açılışı tamamla ve temel ayarları yap.", "Reboot, complete first boot and apply basic settings.")
      ],
      code: [
        zipCode(
          "omni-*.zip recovery.img",
          "OmniROM bazı cihazlarda boot.img veya farklı bir recovery adımı ister; resmi kurulum notlarını izle.",
          "On some devices OmniROM requires boot.img or a different recovery step; follow the official installation notes."
        )
      ],
      variants: L(
        "OmniROM Google servisleri olmadan (vanilla) gelir ve hafif, özelleştirilebilir bir deneyim sunar. Google servisleri isteyenler uygun bir GApps paketini cihaz notlarına göre sonradan ekleyebilir.",
        "OmniROM ships without Google services (vanilla) and offers a lightweight, customisable experience. Those who want Google services can add a suitable GApps package later according to device notes."
      ),
      relock: L(
        "OmniROM resmi olarak yeniden kilitlemeyi desteklemez; önyükleyici açık kalmalıdır.",
        "OmniROM does not officially support re-locking; the bootloader must stay unlocked."
      ),
      post: [
        L("Güncelleme temposu yavaş olduğu için güvenlik yamalarını düzenli kontrol et.", "Check security patches regularly because the update cadence is slow."),
        L("F-Droid ve Aurora Store ile gerekli uygulamaları kur.", "Install the apps you need with F-Droid and Aurora Store.")
      ],
      problems: baseProblems(
        "Resmi cihaz listesinde model bulunamıyor",
        "The model is not found on the official device list"
      )
    },
    {
      id: "iodeos",
      level: L("Kolay–Orta", "Easy–Intermediate"),
      time: L("30–50 dakika", "30–50 minutes"),
      method: L("iodéOS yükleyicisi veya resmi destek sayfasındaki manuel adımlar", "iodéOS installer or manual steps on the official support page"),
      requirements: L("Resmi destekli cihaz, bilgisayar, USB kablosu ve yeterli pil.", "Officially supported device, computer, USB cable and enough battery."),
      summary: L(
        "iodéOS'u resmi yükleyici veya cihaz rehberiyle kurun: yerleşik reklam/izleyici engelleme, Google'sız ilk açılış, OTA güncellemeleri ve gizlilik ayarları.",
        "Install iodéOS with the official installer or device guide: built-in ad/tracker blocking, de-Googled first boot, OTA updates and privacy settings."
      ),
      highlights: [
        L("Yerleşik reklam ve izleyici engelleyici", "Built-in ad and tracker blocker"),
        L("LineageOS tabanlı gizlilik odaklı günlük kullanım", "Privacy-focused daily use based on LineageOS"),
        L("Kolay yükleyici veya cihaz rehberiyle kurulum", "Installation with the easy installer or device guide"),
        L("OTA güncellemeleri ve izin kontrolleri", "OTA updates and permission checks")
      ],
      prepNote: L(
        "iodéOS yalnızca resmi desteklenen cihazlara kurulmalıdır; model ve firmware uyumluluğunu indirme sayfasından doğrula.",
        "Install iodéOS only on officially supported devices; verify model and firmware compatibility on the download page."
      ),
      download: L(
        "iode.tech/installation adresinden cihazını bul; resmi yükleyiciyi veya cihazına özel manuel kurulum dosyalarını indir ve SHA-256 özetlerini doğrula.",
        "Find your device on iode.tech/installation; download the official installer or device-specific manual installation files and verify their SHA-256 hashes."
      ),
      fileHint: "iode-*.zip recovery.img",
      unlock: L(
        "Cihazının markasına göre resmi önyükleyici kilidi açma prosedürünü uygula; iodéOS yükleyicisi gerekli onayları yönlendirir.",
        "Apply the official bootloader unlock procedure for your brand; the iodéOS installer guides the required confirmations."
      ),
      steps: [
        L("iode.tech/installation üzerinden cihazının desteklendiğini doğrula ve yedek al.", "Verify that your device is supported on iode.tech/installation and back up your data."),
        L("Resmi yükleyiciyi veya cihazına özel kurulum dosyalarını indirip doğrula.", "Download and verify the official installer or device-specific installation files."),
        L("Önyükleyici kilidini aç; yükleyiciyi çalıştır veya manuel adımları izle.", "Unlock the bootloader and either run the installer or follow the manual steps."),
        L("Kurulum sırasında cihazı bağlı tut ve uygulamanın isteyeceği onayları ver.", "Keep the phone connected during installation and approve the prompts."),
        L("İlk açılışta dil, Wi-Fi ve gizlilik seçeneklerini ayarla; iodé engelleyicisini yapılandır.", "On first boot set language, Wi-Fi and privacy options, and configure the iodé blocker."),
        L("Sistem güncellemelerini kontrol et ve gerekli uygulamaları resmi mağazadan yükle.", "Check for system updates and install the apps you need from the official store.")
      ],
      code: [
        code(
          "iodéOS yükleyicisini doğrula ve başlat",
          "Verify and start the iodéOS installer",
          "# Download the installer from iode.tech/installation and compare its checksum\nsha256sum iode-installer*   # compare with the official value\n\n# Make it executable and start the guided installation (Linux/macOS)\nchmod +x iode-installer\n./iode-installer",
          "Windows'ta yükleyiciyi yönetici olarak çalıştır. Manuel kurulumda cihazına özel dosya adlarını ve recovery adımlarını resmi sayfadan doğrula.",
          "Run the installer as administrator on Windows. For manual installation verify device-specific file names and recovery steps from the official page."
        )
      ],
      variants: L(
        "iodéOS Google servisleri varsayılan olarak olmadan gelir; yerleşik reklam ve izleyici engelleyici ağ isteklerini süzer ve kendi uygulama mağazasını sunar. Google bağımlılığı olmadan günlük kullanım hedeflenir.",
        "iodéOS ships without Google services by default; the built-in ad and tracker blocker filters network requests and its own app store is included. It targets daily use without Google dependencies."
      ),
      relock: L(
        "iodéOS çoğu cihazda önyükleyicinin açık kalmasını gerektirir; cihaz sayfasındaki yeniden kilitleme notunu kontrol etmeden kilidi kapatma.",
        "iodéOS requires the bootloader to stay unlocked on most devices; do not lock it without checking the re-locking note on the device page."
      ),
      post: [
        L("iodé engelleyicisinin istatistiklerini ve engel listesini gözden geçir.", "Review iodé blocker statistics and its block list."),
        L("OTA güncellemelerini düzenli kontrol et ve uygulama izinlerini sınırla.", "Check OTA updates regularly and limit app permissions.")
      ],
      problems: baseProblems(
        "Yükleyici cihazı algılamıyor veya model desteklenmiyor",
        "The installer does not detect the phone or the model is unsupported"
      )
    }
  ]);
})();
