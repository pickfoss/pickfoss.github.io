window.LP = window.LP || {};

(function () {
  "use strict";


  function L(tr, en) {
    return { tr: tr, en: en };
  }

  function p(tr, en) {
    return { type: "p", text: L(tr, en) };
  }

  function checklist(items) {
    return {
      type: "checklist",
      items: items.map(function (item) {
        return L(item[0], item[1]);
      })
    };
  }

  function bulletList(items) {
    return {
      type: "list",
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

  var guideAndroidDebloat = {
    id: "android-debloat-adb-guide",
    category: "privacy-security",
    order: 32,
    icon: "smartphone",
    tone: "ink",
    published: "2026-12-27",
    updated: "2026-12-27",
    readingTime: 67,
    level: L("İleri", "Advanced"),
    title: L(
      "Telefon ve Tabletini Arındır: ADB ile Root'suz Debloat, Hızlandırma ve Gizlilik",
      "Clean Up Your Phone and Tablet: Root-Free Debloat, Speed-Up and Privacy with ADB"
    ),
    summary: L(
      "Root atmadan, bilgisayar ve ADB ile Android telefon ve tabletlerdeki gereksiz uygulamaları güvenle devre dışı bırakma veya kaldırma; Samsung, Xiaomi, Pixel, Huawei, Oppo/Realme/OnePlus, Vivo, Motorola, Sony ve Nothing için ayrı betik örnekleri; RethinkDNS ile ağı kesip uygulamaları izole etme, hızlandırma, kritik sistem dosyaları, uyarılar ve kurtarma.",
      "Safely disable or remove unnecessary apps on Android phones and tablets with a computer and ADB, without root; brand-specific script examples for Samsung, Xiaomi, Pixel, Huawei, Oppo/Realme/OnePlus, Vivo, Motorola, Sony and Nothing; cutting network access and isolating apps with RethinkDNS, speed-ups, critical system packages, warnings and recovery."
    ),
    highlights: L(
      [
        "ADB ile root'suz debloat: disable, uninstall --user 0, install-existing farkları",
        "Marka bazlı ayrı betik örnekleri ve güvenli geri alma mantığı",
        "RethinkDNS + Firewall + VPN ile DNS filtreleme, ağ kesme ve uygulama izolasyonu",
        "Animasyon, arka plan ve pil ayarları; asla kaldırılmaması gereken sistem paketleri",
        "Bootloop, OTA sonrası geri gelme, Play Integrity ve fabrika ayarlarına dönüş"
      ],
      [
        "Root-free debloat with ADB: disable, uninstall --user 0 and install-existing compared",
        "Separate brand-specific script examples and a safe rollback model",
        "DNS filtering, network cut-off and app isolation with RethinkDNS + Firewall + VPN",
        "Animation, background and battery tuning; system packages you should never remove",
        "Bootloops, apps returning after OTA, Play Integrity and factory reset"
      ]
    ),
    tags: L(
      ["Android", "ADB", "Debloat", "Bloatware", "RethinkDNS", "Gizlilik", "Hızlandırma", "Samsung", "Xiaomi"],
      ["Android", "ADB", "Debloat", "Bloatware", "RethinkDNS", "Privacy", "Speed-up", "Samsung", "Xiaomi"]
    ),
    sections: [
      section(
        "kapsam",
        "circle-help",
        "Bu rehber ne yapar, ne yapmaz ve neden dikkatli olmalısınız?",
        "What this guide does, what it does not do and why to be careful",
        [
          p(
            `Android telefon ve tabletlerde üretici, operatör ve iş ortaklarının önceden yüklediği birçok uygulama arka planda çalışır, pil ve veri tüketir, bazen reklam veya telemetri gönderir. Debloat, bu uygulamaların cihazın sistem bölümünü kalıcı olarak bozmadan, kullanıcı profilinizden devre dışı bırakılması veya kaldırılmasıdır. Bu rehber bunu root atmadan, yalnızca bilgisayardan Android Debug Bridge (ADB) ile yapmayı anlatır.`,
            `Android phones and tablets ship with many preinstalled apps from the vendor, carrier and partners. They run in the background, consume battery and data and sometimes send ads or telemetry. Debloating disables or removes those apps from your user profile without permanently damaging the system partition. This guide does it without root, using only Android Debug Bridge (ADB) from a computer.`
          ),
          p(
            `Bu yöntem güçlüdür ama sihir değildir. Root'suz ADB yalnızca cihazda USB hata ayıklama etkinlendikten sonra çalışır; yeni Android sürümlerinde bazı komutlar kısıtlanmıştır. Bir uygulamayı kaldırmak, gerçekte sistem imajından silmez; yalnızca kullanıcı 0 (birincil kullanıcı) için kaydını kaldırır. Fabrika ayarlarına döndüğünüzde veya bazı büyük güncellemelerden sonra uygulamalar geri gelebilir. Sistem bölümündeki APK dosyası yerinde kaldığı için disk alanı kazancı çoğu zaman sınırlıdır; asıl kazanç arka plan etkinliğinin, izinlerin ve bildirimlerin azalmasıdır.`,
            `This method is powerful but not magic. Root-free ADB only works after enabling USB debugging on the device, and some commands are restricted on newer Android versions. Uninstalling an app does not actually delete it from the system image; it removes its record for user 0 (the primary user). Apps can return after a factory reset or some major updates. Because the APK stays in the system partition, storage savings are often limited; the real gain is less background activity, permissions and notifications.`
          ),
          table(
            ["Yapabilecekleri", "Yapamayacakları"],
            ["What it can do", "What it cannot do"],
            [
              ["Üçüncü taraf ve birçok sistem uygulamasını kullanıcı 0 için kaldırmak", "Çekirdeği değiştirmek, root vermek veya imzasız ROM yüklemek"],
              ["İzinsiz arka plan servislerini devre dışı bırakmak", "Donanım kilitlerini (bootloader, network lock) açmak"],
              ["Animasyon, pil ve ağ ayarlarını komutla değiştirmek", "Play Integrity veya bankacılık uygulamalarının tüm kontrollerini aşmak"],
              ["RethinkDNS ile ağ erişimini uygulama bazında kesmek", "Antivirüs gibi zararlı yazılımı garanti etmek veya verileri kurtarmak"],
              ["Kritik olmayan uygulamaları geri yüklemek (install-existing)", "Sistem bölümünü büyütmek veya resmi OTA güncellemelerini engellemek"]
            ],
            [
              ["Uninstall third-party and many system apps for user 0", "Change the kernel, grant root or flash unsigned ROMs"],
              ["Disable unwanted background services", "Unlock hardware locks (bootloader, network lock)"],
              ["Change animation, battery and network settings by command", "Defeat every Play Integrity or banking-app check"],
              ["Cut per-app network access with RethinkDNS", "Guarantee malware removal or recover data like antivirus software"],
              ["Restore non-critical apps (install-existing)", "Enlarge the system partition or block official OTA updates"]
            ]
          ),
          callout(
            "warn",
            "Yalnızca kendi cihazınız ve yedekle başlayın",
            "Your own device only, and start with a backup",
            `İş yerinizin yönettiği (MDM) cihazlarda veya başkasının telefonunda bu işlemleri yapmayın. Bankacılık, iki adımlı doğrulama, eSIM, şifreli mesaj yedekleri ve kimlik doğrulayıcı uygulamaları kaldırmadan önce kurtarma kodlarınızı başka bir cihaza kaydedin. Kritik bir paketi kaldırırsanız telefon açılmayabilir veya arama yapamayabilir.`,
            `Do not do this on a work-managed (MDM) device or someone else's phone. Before removing banking, two-factor authentication, eSIM, encrypted messaging backups or authenticator apps, save recovery codes to another device. Removing a critical package can stop the phone from booting or making calls.`
          )
        ]
      ),
      section(
        "nasil-calisir",
        "layers",
        "Android paket modeli: disable, uninstall --user 0 ve clear arasındaki fark",
        "The Android package model: disable, uninstall --user 0 and clear compared",
        [
          p(
            `Android'de her uygulama bir paket adıyla (örneğin com.google.android.youtube) temsil edilir ve sistem imajı salt okunur bölümlerden (system, vendor, product, odm) oluşur. ADB ile gönderdiğiniz pm (package manager) komutları package manager servisine gider. Root olmadığı için sistem imajındaki dosyayı silemezsiniz; ancak mevcut kullanıcı için paketi devre dışı bırakabilir, verisini temizleyebilir veya kaydını kaldırabilirsiniz.`,
            `On Android every app is represented by a package name (for example com.google.android.youtube) and the system image consists of read-only partitions (system, vendor, product, odm). The pm (package manager) commands you send over ADB go to the package manager service. Without root you cannot delete files from the system image, but you can disable a package for the current user, clear its data or remove its registration.`
          ),
          table(
            ["Komut", "Etkisi", "Geri dönüş", "Ne zaman kullanılır?"],
            ["Command", "Effect", "Rollback", "When to use it"],
            [
              ["pm disable-user --user 0 <paket>", "Uygulamayı kullanıcı için devre dışı bırakır; simgesi kaybolur, çalışmaz", "pm enable <paket> veya pm enable --user 0 <paket>", "İlk deneme, kritik görünen ama emin olmadığınız OEM uygulamaları"],
              ["pm uninstall --user 0 <paket>", "Paketi kullanıcı 0 kaydından kaldırır; sistem APK'sı kalır", "cmd package install-existing --user 0 <paket>", "Kesin olarak istemediğiniz ve geri dönüşünü bildiğiniz uygulamalar"],
              ["pm uninstall -k --user 0 <paket>", "Kullanıcı kaydını kaldırır, veriyi korur (bazı sürümlerde farklı davranır)", "install-existing; veri kalıp kalmadığını kontrol edin", "Nadiren; veri kaybı istemiyorsanız önce test edin"],
              ["pm clear <paket>", "Uygulama verisini ve önbelleğini siler", "Geri alınamaz", "Bozulan uygulamayı sıfırlamak, depolama temizliği"],
              ["am force-stop <paket>", "Uygulamayı geçici olarak durdurur", "Kullanıcı açınca yeniden başlar", "Anlık test / arka plan davranışını gözlemek"],
              ["pm suspend <paket> / unsuspend", "Paketi askıya alır (destekleyen sürümlerde)", "pm unsuspend", "Deneysel; genelde disable tercih edilir"]
            ],
            [
              ["pm disable-user --user 0 <package>", "Disables the app for the user; icon disappears, app cannot run", "pm enable <package> or pm enable --user 0 <package>", "First try, OEM apps that look critical but you are unsure about"],
              ["pm uninstall --user 0 <package>", "Removes the package from user 0; the system APK remains", "cmd package install-existing --user 0 <package>", "Apps you definitely do not want and whose rollback you know"],
              ["pm uninstall -k --user 0 <package>", "Removes the user record and keeps data (behaviour varies by version)", "install-existing; verify whether data survived", "Rarely; test first if you care about data"],
              ["pm clear <package>", "Deletes app data and cache", "Irreversible", "Resetting a broken app, storage cleanup"],
              ["am force-stop <package>", "Stops the app temporarily", "Starts again when the user opens it", "Quick test / observing background behaviour"],
              ["pm suspend <package> / unsuspend", "Suspends the package (on supported versions)", "pm unsuspend", "Experimental; prefer disable in most cases"]
            ]
          ),
          code(
            "Bir paketin durumunu ve hangi kullanıcıda kurulu olduğunu inceleme",
            "Inspecting a package's state and which users have it installed",
            `# List all packages installed for any user (system + third-party)
adb shell pm list packages -f

# Only third-party apps, only disabled apps, only enabled apps
adb shell pm list packages -3
adb shell pm list packages -d
adb shell pm list packages -e

# Search for a keyword (use findstr on Windows)
adb shell pm list packages | grep -i samsung

# Details about one package, including installer and enabled state
adb shell dumpsys package com.samsung.android.app.tips | head -n 60
adb shell cmd package resolve-activity --brief com.samsung.android.app.tips

# Check whether the package is currently installed for user 0
adb shell pm list packages --user 0 | grep com.samsung.android.app.tips

# Test before making a permanent change: disable, reboot, use the phone for a day
adb shell pm disable-user --user 0 com.samsung.android.app.tips
# Re-enable if anything breaks
adb shell pm enable --user 0 com.samsung.android.app.tips`,
            `pm uninstall --user 0 yalnızca birincil kullanıcıyı etkiler; iş profili veya ikinci kullanıcı varsa --user seçeneğini kontrol edin. Bazı üretici paketleri disable edildiğinde sistem arayüzünde hata üretebilir; bu yüzden her seferinde birkaç paket deneyin.`,
            `pm uninstall --user 0 affects only the primary user; if a work profile or second user exists, check the --user option. Disabling some vendor packages can cause System UI errors, so test a few packages at a time.`
          ),
          p(
            `“Kaldırdım ama hâlâ çalışıyor” durumu sıklıkla şu nedenlerle olur: paket yeniden adlandırılmıştır (aynı işlevi gören başka paket vardır), uygulama başka bir sistem bileşeni tarafından yeniden başlatılır, ya da güncelleme sonrası sistem paketi yeniden etkinleştirilir. Bu yüzden önce 'dumpsys package' ve 'pm list packages -d' ile durumu doğrulayın; kaydettiğiniz paket listesini (özellikle debloat öncesi yedeği) saklayın.`,
            `“I removed it but it still runs” usually means the package was renamed (another package does the same job), another system component restarts it, or an update re-enabled the system package. Verify the state with dumpsys package and pm list packages -d; keep the package list you saved (especially the pre-debloat backup).`
          )
        ]
      ),
      section(
        "hazirlik",
        "archive",
        "Hazırlık: yedek, hesaplar ve bilgisayar bağlantısı",
        "Preparation: backup, accounts and computer connection",
        [
          p(
            `Debloat öncesi ilk kural: her zaman geri dönebileceğiniz bir kayıt alın. Fotoğraf ve belgeler için bulut veya harici disk yeterli değildir; mesajlaşma yedekleri, 2FA kurtarma kodları, şifre yöneticisi acil durum kiti ve eSIM profil bilgisi ayrı bir yerde olsun. Ayrıca debloat öncesi tüm paket listesini ve etkinlik durumunu dosyaya yazın; sonradan hangi paketi kaldırdığınızı hatırlamak zorunda kalmazsınız.`,
            `The first rule before debloating is to keep a way back. Cloud or an external disk is not enough for photos and documents; keep messaging backups, 2FA recovery codes, a password-manager emergency kit and eSIM profile details somewhere separate. Also save the full package list and enabled state before changes so you never have to remember what you removed.`
          ),
          code(
            "Debloat öncesi tam yedek ve kayıt",
            "Full pre-debloat backup and record",
            `# Create a working directory on the computer
mkdir -p android-backup && cd android-backup

# Verify the device is connected and authorised
adb devices

# Save device identity, Android version and build
adb shell getprop > device-properties.txt
adb shell getprop ro.product.model > device-model.txt
adb shell getprop ro.build.version.release > android-version.txt

# Save the complete package list (this is your rollback reference)
adb shell pm list packages -f > packages-all.txt
adb shell pm list packages -3 > packages-third-party.txt
adb shell pm list packages -d > packages-disabled-before.txt
adb shell pm list packages -e > packages-enabled-before.txt

# Pull shared storage (photos, downloads, documents)
adb pull /sdcard/DCIM ./DCIM
adb pull /sdcard/Download ./Download
adb pull /sdcard/Documents ./Documents

# Optional: a bug report for troubleshooting
adb bugreport bugreport.zip

# Record current animation and battery-related settings
adb shell settings list global > settings-global-before.txt`,
            `adb pull uygulama verilerini (WhatsApp/Signal sohbetleri, bankacılık, kimlik doğrulayıcı) kopyalamaz; bu uygulamaların kendi dışa aktarma özelliğini kullanın. Cihaz şifreliyse bugreport bazı tanılama bilgileri içerebilir, paylaşmadan önce inceleyin.`,
            `adb pull does not copy app data (WhatsApp/Signal chats, banking, authenticators); use each app's own export. If the device is encrypted, a bug report may contain diagnostics, so review it before sharing.`
          ),
          steps([
            [`Telefonda Ayarlar > Telefon hakkında > Yapı numarasına yedi kez dokunup geliştirici seçeneklerini açın.`, `On the phone open Settings > About phone and tap Build number seven times to enable Developer options.`],
            [`Geliştirici seçeneklerinde USB hata ayıklamayı açın; kablosuz hata ayıklamayı yalnızca güvenilir yerel ağda kullanın.`, `Enable USB debugging in Developer options; use wireless debugging only on a trusted local network.`],
            [`Telefonu bilgisayara güvenilir bir USB veri kablosuyla bağlayın; bilgisayardaki RSA parmak izi isteğini kabul edin.`, `Connect the phone to the computer with a reliable USB data cable; accept the RSA fingerprint prompt on the computer.`],
            [`Bilgisayara resmi Android SDK Platform-Tools paketini kurun; Linux'ta paket yöneticisi sürümü genelde yeterlidir.`, `Install the official Android SDK Platform-Tools on the computer; on Linux the distribution package is usually enough.`],
            [`adb devices çıktısında cihazın yanında "device" yazdığını doğrulayın; "unauthorized" yazıyorsa ekrandaki izni kabul edin.`, `Confirm adb devices lists your device as "device"; if it says "unauthorized", accept the prompt on screen.`],
            [`Pili en az %50'ye getirin ve işlem sırasında ekran kilidini geçici olarak açık tutun.`, `Charge above 50% and keep the screen unlocked temporarily during the session.`]
          ]),
          code(
            "Platform-Tools kurulumu ve bağlantı doğrulama",
            "Installing platform-tools and verifying the connection",
            `# Debian / Ubuntu / Linux Mint
sudo apt install android-sdk-platform-tools

# Fedora
sudo dnf install android-tools

# Arch Linux
sudo pacman -S android-tools

# macOS with Homebrew
brew install --cask android-platform-tools

# Windows: download the official platform-tools zip from developer.android.com,
# extract it to C:\\platform-tools and open a terminal in that folder.

# Verify and authorise
adb version
adb devices -l
adb shell getprop ro.product.model
adb shell getprop ro.build.version.release

# If the device is not listed on Linux, check USB mode and udev:
lsusb
adb kill-server
adb start-server
adb devices`,
            `"unauthorized" görüyorsanız telefonda "USB hata ayıklamaya izin ver" penceresini onaylayın; görünmüyorsa bildirim çubuğundan USB modunu "Dosya aktarımı" yapın ve kabloyu değiştirin.`,
            `If you see "unauthorized", accept the "Allow USB debugging" prompt on the phone; if it does not appear, set the USB mode to File transfer from the notification shade and try another cable.`
          ),
          callout(
            "warn",
            "Kablosuz hata ayıklamayı açık bırakmayın",
            "Do not leave wireless debugging enabled",
            `Android 11 ve sonrasında kablosuz hata ayıklama eşleştirme koduyla çalışır. İşiniz bitince Ayarlar > Geliştirici seçenekleri > Kablosuz hata ayıklama seçeneğini kapatın; aynı ağdaki başka bir cihaz ADB bağlantınızı ele geçirebilir.`,
            `On Android 11 and later wireless debugging uses a pairing code. Turn it off when done in Settings > Developer options > Wireless debugging; another device on the same network could hijack your ADB session.`
          )
        ]
      ),
      section(
        "adb-temel",
        "terminal",
        "ADB komut rehberi: keşif, izin, günlük ve güvenli işlemler",
        "ADB command reference: discovery, permissions, logs and safe operations",
        [
          p(
            `ADB yalnızca uygulama kaldırma aracı değildir; cihazı anlamak için de kullanılır. Hangi paketlerin izin aldığını, hangi uygulamanın arka planda pil yediğini, hangi ayarın değiştiğini görmek debloat kararlarınızı tahmine değil veriye dayandırır. Aşağıdaki komutların bir kısmı salt okunurdur, bir kısmı cihazı değiştirir; her komutun yanında ne yaptığı yazılıdır.`,
            `ADB is not only an uninstall tool; it is also how you understand the device. Seeing which packages hold permissions, which app drains the battery in the background and which setting changed makes debloat decisions data-driven rather than guesses. Some commands below are read-only, some modify the device; each explains what it does.`
          ),
          code(
            "Salt okunur inceleme komutları",
            "Read-only inspection commands",
            `# Device identity and build
adb shell getprop ro.product.manufacturer
adb shell getprop ro.product.model
adb shell getprop ro.build.version.release
adb shell getprop ro.build.version.security_patch

# Storage overview
adb shell df -h
adb shell du -h /data/local/tmp 2>/dev/null | head

# Battery and wake locks
adb shell dumpsys battery
adb shell dumpsys batterystats | head -n 80
adb shell dumpsys power | grep -E "Wake Locks|mWakefulness"

# Running processes and memory
adb shell ps -A | head -n 40
adb shell dumpsys meminfo | head -n 60

# Installed package details (permissions, installer, version)
adb shell dumpsys package com.example.app | grep -E "versionName|installerPackageName|granted="

# Recent logs (filter by package or tag)
adb shell logcat -d -t 200 | tail -n 80
adb shell logcat -d | grep -i "com.example.app" | tail -n 50

# Network and connectivity summary
adb shell dumpsys connectivity | head -n 80
adb shell settings get global airplane_mode_on`,
            `Bu komutların çıktısı cihaz ve Android sürümüne göre değişir. Günlüklerde kişisel veri (hesap adları, ağ adları) bulunabilir; paylaşmadan önce temizleyin.`,
            `Output varies by device and Android version. Logs can contain personal data (account names, network names); sanitise before sharing.`
          ),
          code(
            "Uygulama izinlerini ve arka plan kısıtlarını görme",
            "Inspecting app permissions and background restrictions",
            `# List runtime permissions and their grant state
adb shell dumpsys package com.example.app | grep -A 3 "runtime permissions"

# Check app ops (camera, location, background activity, etc.)
adb shell cmd appops get com.example.app

# See whether the app is restricted in the background
adb shell cmd appops get com.example.app RUN_IN_BACKGROUND
adb shell cmd appops get com.example.app RUN_ANY_IN_BACKGROUND

# Doze / standby buckets
adb shell dumpsys deviceidle whitelist
adb shell am get-standby-bucket com.example.app

# Disable an app's background execution without uninstalling it (reversible)
adb shell cmd appops set com.example.app RUN_IN_BACKGROUND ignore
adb shell cmd appops set com.example.app RUN_ANY_IN_BACKGROUND ignore
# Undo
adb shell cmd appops set com.example.app RUN_IN_BACKGROUND allow
adb shell cmd appops set com.example.app RUN_ANY_IN_BACKGROUND allow

# Clear only the cache of one app where supported
adb shell pm trim-caches 500M`,
            `appops ayarları uygulama bazlıdır ve güncellemelerle sıfırlanabilir. "ignore" yapmadan önce uygulamanın arka planda çalışmasına gerçekten ihtiyaç duyup duymadığınızı değerlendirin (örneğin mesajlaşma, alarm, e-posta).`,
            `appops settings are per-app and can reset with updates. Before setting "ignore", consider whether the app genuinely needs background execution (messaging, alarms, email, for example).`
          ),
          bulletList([
            [`adb exec-out screencap -p > screen.png ekran görüntüsü alır; hata ayıklama için kanıt toplamada kullanışlıdır.`, `adb exec-out screencap -p > screen.png captures a screenshot; useful for evidence while debugging.`],
            [`adb shell screenrecord /sdcard/demo.mp4 ekran kaydı alır; işiniz bitince dosyayı adb pull ile alıp cihazdan silin.`, `adb shell screenrecord /sdcard/demo.mp4 records the screen; pull the file with adb pull and delete it from the device when done.`],
            [`adb install app.apk ve adb uninstall com.example.app yalnızca üçüncü taraf uygulamalar için çalışır; sistem paketlerini kaldırmaz.`, `adb install app.apk and adb uninstall com.example.app only work for third-party apps; they do not remove system packages.`],
            [`adb reboot recovery / bootloader / fastboot cihazı ilgili moda yeniden başlatır; kurtarma seçeneklerinizi önceden öğrenin.`, `adb reboot recovery / bootloader / fastboot reboots into the respective mode; learn your recovery options beforehand.`]
          ])
        ]
      ),
      section(
        "siniflandirma",
        "grid-2x2",
        "Bloat sınıfları: ne kaldırılır, ne devre dışı bırakılır, ne asla dokunulmaz?",
        "Bloat classes: what to remove, what to disable, what never to touch",
        [
          p(
            `Her önceden yüklenmiş uygulama zararlı değildir. Bazıları cihazın temel işlevini sağlar (arama, mesajlaşma, kamera, klavye, sistem arayüzü, paket yükleyici, WebView). Bazıları ise gerçekten isteğe bağlıdır (mağaza tanıtımları, oyun merkezleri, tema mağazaları, haber akışları, çift tarayıcılar, dergi ve video uygulamaları). Karar vermek için uygulamanın ne yaptığını, kaldırıldığında hangi işlevin kaybolacağını ve geri dönüşünü bilin.`,
            `Not every preinstalled app is harmful. Some provide core device functions (dialer, messaging, camera, keyboard, System UI, package installer, WebView). Others are genuinely optional (store promotions, game centres, theme stores, news feeds, duplicate browsers, magazine and video apps). To decide, know what the app does, which function disappears if removed and how to roll back.`
          ),
          table(
            ["Sınıf", "Örnekler", "Öneri", "Risk"],
            ["Class", "Examples", "Recommendation", "Risk"],
            [
              ["Reklam / analitik / telemetri", "com.miui.analytics, com.miui.msa.global, OEM bug report, Facebook App Manager", "Disable first, then uninstall", "Düşük-orta; bazı servisler anonim veri gönderir"],
              ["Tanıtım / mağaza / içerik", "GetApps, Game Center, Theme Store, Video/Music/News", "Disable or uninstall", "Düşük; içerik ve güncelleme işlevi kaybolur"],
              ["Çift / gereksiz araç", "İkinci tarayıcı, dosya yöneticisi, not uygulaması, hava durumu", "Tercih ettiğiniz alternatifi kurduktan sonra kaldırın", "Düşük; varsayılan uygulama ataması değişebilir"],
              ["Operatör uygulamaları", "Carrier apps, voicemail, Wi-Fi calling yardımcıları", "Operatörünüz kullanmıyorsa devre dışı bırakın", "Orta; VoLTE/Wi-Fi arama etkilenebilir"],
              ["Google servisleri", "YouTube, Meet, Maps, Photos, Play Games", "Alternatif kurduysanız kaldırın; Play Services'a dokunmayın", "Orta; hesap, yedek, bildirim ve bankacılık etkilenebilir"],
              ["Sistem altyapısı", "System UI, Launcher, Settings, Package Installer, Permission Controller, WebView, Phone, SIM Toolkit", "ASLA kaldırmayın/devre dışı bırakmayın", "Kritik; cihaz açılmaz veya kullanılamaz hale gelir"]
            ],
            [
              ["Ads / analytics / telemetry", "com.miui.analytics, com.miui.msa.global, OEM bug report, Facebook App Manager", "Disable first, then uninstall", "Low-medium; some services send anonymous data"],
              ["Promotions / stores / content", "GetApps, Game Center, Theme Store, Video/Music/News", "Disable or uninstall", "Low; content and update features disappear"],
              ["Duplicates / extra tools", "Second browser, file manager, notes app, weather", "Remove after installing your preferred alternative", "Low; default app assignments may change"],
              ["Carrier apps", "Carrier apps, voicemail, Wi-Fi calling helpers", "Disable if your carrier does not use them", "Medium; VoLTE/Wi-Fi calling may be affected"],
              ["Google services", "YouTube, Meet, Maps, Photos, Play Games", "Remove if you installed alternatives; never touch Play Services", "Medium; accounts, backup, notifications and banking may be affected"],
              ["System infrastructure", "System UI, Launcher, Settings, Package Installer, Permission Controller, WebView, Phone, SIM Toolkit", "NEVER remove or disable", "Critical; the phone may not boot or be usable"]
            ]
          ),
          callout(
            "tip",
            "Önce devre dışı bırak, sonra kaldır",
            "Disable first, uninstall later",
            `Bir paketten emin değilseniz önce pm disable-user --user 0 ile devre dışı bırakın, telefonu yeniden başlatın ve bir gün normal kullanın. Arama, mesaj, kamera, klavye, bankacılık, harita, bildirim ve pil davranışı sorunsuzsa kaldırmayı düşünün. Tek seferde onlarca paketi kaldırmak sorunun kaynağını bulmayı zorlaştırır.`,
            `If unsure about a package, first disable it with pm disable-user --user 0, reboot and use the phone normally for a day. If calls, messages, camera, keyboard, banking, maps, notifications and battery behave correctly, consider uninstalling. Removing dozens of packages at once makes the culprit hard to find.`
          )
        ]
      ),
      section(
        "samsung",
        "smartphone",
        "Samsung (One UI): güvenli debloat betiği örneği",
        "Samsung (One UI): safe debloat script example",
        [
          p(
            `Samsung cihazlarda One UI, Galaxy Store, Bixby, Samsung Cloud, Game Launcher ve birçok Google uygulaması birlikte gelir. Aşağıdaki örnek yalnızca sık kaldırılan/ devre dışı bırakılan paketleri listeler; bölge, model ve One UI sürümüne göre adlar değişebilir. Betik önce paketin var olup olmadığını kontrol eder, işlemi kaydeder ve yalnızca açıkça istediğiniz paketlere dokunur.`,
            `Samsung devices ship One UI, Galaxy Store, Bixby, Samsung Cloud, Game Launcher and many Google apps together. The example below lists commonly removed/disabled packages; names can vary by region, model and One UI version. The script checks whether each package exists, logs the operation and only touches packages you explicitly list.`
          ),
          code(
            "Samsung: seçili paketleri devre dışı bırakma / kaldırma (Linux, macOS, WSL)",
            "Samsung: disable / uninstall selected packages (Linux, macOS, WSL)",
            `#!/usr/bin/env bash
# Samsung One UI debloat example. Review every package before running.
set -euo pipefail

MODE="disable"   # disable | uninstall
LOG="samsung-debloat-$(date +%F-%H%M).log"

# Packages commonly safe to disable at first. Verify on your model.
PACKAGES=(
  "com.samsung.android.app.tips"
  "com.samsung.android.app.spage"
  "com.samsung.android.bixby.wakeup"
  "com.samsung.android.bixby.agent"
  "com.samsung.android.game.gamehome"
  "com.samsung.android.game.gametools"
  "com.samsung.android.app.reminder"
  "com.samsung.android.scloud"
  "com.samsung.android.app.social"
  "com.sec.android.app.sbrowser"          # only if another browser is installed
  "com.samsung.android.messaging"         # only if another SMS app is installed
)

echo "Device: $(adb shell getprop ro.product.model | tr -d '\\r')" | tee -a "$LOG"
for pkg in "\${PACKAGES[@]}"; do
  if adb shell pm list packages | grep -q "package:$pkg"; then
    if [ "$MODE" = "uninstall" ]; then
      echo "Uninstalling for user 0: $pkg" | tee -a "$LOG"
      adb shell pm uninstall --user 0 "$pkg" | tee -a "$LOG"
    else
      echo "Disabling for user 0: $pkg" | tee -a "$LOG"
      adb shell pm disable-user --user 0 "$pkg" | tee -a "$LOG"
    fi
  else
    echo "Not installed on this device, skipping: $pkg" | tee -a "$LOG"
  fi
done

echo "Reboot the phone and test calls, messages, camera, keyboard and banking." | tee -a "$LOG"

# Rollback examples:
# adb shell pm enable --user 0 com.samsung.android.app.tips
# adb shell cmd package install-existing --user 0 com.samsung.android.app.tips`,
            `Bu betik root gerektirmez, ancak her paket adını kendi cihazınızda pm list packages ile doğrulamalısınız. Özellikle varsayılan tarayıcı veya mesajlaşma uygulamasını kaldırmadan önce alternatifinizi kurun ve varsayılan olarak atayın.`,
            `This script needs no root, but verify every package name on your device with pm list packages. Before removing the default browser or messaging app, install and set your alternative as default.`
          )
        ]
      ),
      section(
        "xiaomi",
        "smartphone",
        "Xiaomi / Redmi / POCO (MIUI ve HyperOS): debloat betiği örneği",
        "Xiaomi / Redmi / POCO (MIUI and HyperOS): debloat script example",
        [
          p(
            `MIUI ve HyperOS'ta reklam kimliği, MSA (MIUI System Ads), GetApps, Mi Browser, Mi Video, Mi Music ve tema/galeri gibi uygulamalar öne çıkar. Bazı paketler Çin ve Global ROM'da farklı adlandırılır; örneğin com.miui.msa.global yalnızca Global ROM'da bulunur. HyperOS güncellemeleri bazı sistem paketlerini geri getirebilir; bu yüzden işlem sonrası listeyi tekrar kontrol edin.`,
            `On MIUI and HyperOS the usual candidates include the advertising ID, MSA (MIUI System Ads), GetApps, Mi Browser, Mi Video, Mi Music and theme/gallery apps. Some packages are named differently in China and Global ROMs; for example com.miui.msa.global exists only on Global ROMs. HyperOS updates can restore some system packages, so recheck the list after updates.`
          ),
          code(
            "Xiaomi / Redmi / POCO: seçili paketleri kaldırma (önce disable önerilir)",
            "Xiaomi / Redmi / POCO: uninstall selected packages (disable first recommended)",
            `#!/usr/bin/env bash
# Xiaomi MIUI/HyperOS debloat example. Test with MODE=disable first.
set -euo pipefail

MODE="disable"   # disable | uninstall
LOG="xiaomi-debloat-$(date +%F-%H%M).log"

PACKAGES=(
  "com.miui.msa.global"            # MSA ads (Global ROM)
  "com.miui.analytics"             # analytics
  "com.miui.bugreport"             # bug report
  "com.miui.yellowpage"            # caller ID / yellow pages
  "com.xiaomi.mipicks"             # GetApps
  "com.xiaomi.glgm"                # Games
  "com.mi.globalbrowser"           # Mi Browser (keep if you use it)
  "com.miui.player"                # Mi Music
  "com.miui.videoplayer"           # Mi Video
  "com.miui.fm"                    # FM radio
  "com.miui.android.fashiongallery" # Wallpaper carousel
  "com.mi.globalminusscreen"       # Mi Minus screen
  "com.miui.cleanmaster"           # Cleaner
)

for pkg in "\${PACKAGES[@]}"; do
  if adb shell pm list packages | grep -q "package:$pkg"; then
    if [ "$MODE" = "uninstall" ]; then
      adb shell pm uninstall --user 0 "$pkg" | tee -a "$LOG"
    else
      adb shell pm disable-user --user 0 "$pkg" | tee -a "$LOG"
    fi
  else
    echo "Not present: $pkg" | tee -a "$LOG"
  fi
done

# Verify disabled packages and check that no launcher or system UI package was touched
adb shell pm list packages -d | tee -a "$LOG"
adb shell getprop ro.miui.ui.version.name | tee -a "$LOG"`,
            `com.miui.daemon, com.xiaomi.joyose ve com.miui.powerkeeper gibi paketler performans, güç yönetimi ve oyun optimizasyonuyla ilişkilidir; kaldırmadan önce etkisini araştırın. Global ve Çin ROM'larında paket adları farklıdır.`,
            `Packages such as com.miui.daemon, com.xiaomi.joyose and com.miui.powerkeeper relate to performance, power management and game optimisation; research their impact before removing them. Package names differ between Global and China ROMs.`
          )
        ]
      ),
      section(
        "diger-markalar",
        "layers",
        "Diğer markalar: Pixel, Huawei, Oppo/Realme/OnePlus, Vivo, Motorola, Sony, Nothing",
        "Other brands: Pixel, Huawei, Oppo/Realme/OnePlus, Vivo, Motorola, Sony, Nothing",
        [
          p(
            `Aşağıdaki örnekler her marka için ayrı ayrı verilmiştir; hepsi aynı güvenli kalıbı kullanır: önce paket listesini kontrol et, yalnızca açıkça seçilen paketleri devre dışı bırak veya kaldır, log tut ve geri alma komutlarını hazırda tut. Paket adları Android sürümü, bölge ve marka alt markasına göre değişebilir; bu nedenle her komutu kendi cihazınızda doğrulayın.`,
            `The examples below are provided separately for each brand; all use the same safe pattern: check the package list, disable or uninstall only explicitly selected packages, keep a log and have rollback commands ready. Package names vary by Android version, region and sub-brand; verify every command on your own device.`
          ),
          code(
            "Google Pixel / Android One: temiz ve sade örnek",
            "Google Pixel / Android One: clean and minimal example",
            `#!/usr/bin/env bash
# Pixel / Android One example. Never remove Play Services, GSF or WebView.
set -euo pipefail
MODE="disable"  # disable | uninstall

PACKAGES=(
  "com.google.android.apps.tachyon"      # Google Meet
  "com.google.android.apps.wellbeing"    # Digital Wellbeing
  "com.google.android.videos"            # Google TV / Play Movies
  "com.google.android.apps.youtube.music"
  "com.google.android.youtube"
  "com.google.android.apps.maps"         # only after installing a maps alternative
  "com.google.android.apps.photos"       # only after backing up / exporting photos
  "com.google.android.apps.docs"         # Drive (if not needed)
  "com.google.android.apps.subscriptions.red"
)

for pkg in "\${PACKAGES[@]}"; do
  if adb shell pm list packages | grep -q "package:$pkg"; then
    if [ "$MODE" = "uninstall" ]; then
      adb shell pm uninstall --user 0 "$pkg"
    else
      adb shell pm disable-user --user 0 "$pkg"
    fi
  else
    echo "Not present: $pkg"
  fi
done
adb shell pm list packages -d`,
            `Pixel'de Google Camera, Dialer, Messages, Play Services ve Android System Intelligence bazı akıllı özellikleri (arama ekranı, güvenlik uyarıları, otomatik çeviri) sağlar; dokunmadan önce alternatifinizin bu işlevleri karşılayıp karşılamadığını kontrol edin.`,
            `On Pixel, Google Camera, Dialer, Messages, Play Services and Android System Intelligence enable smart features (call screen, safety warnings, live translate); before touching them, check whether your alternative covers those functions.`
          ),
          code(
            "Huawei / Honor (EMUI / MagicOS): örnek betik",
            "Huawei / Honor (EMUI / MagicOS): example script",
            `#!/usr/bin/env bash
# Huawei / Honor example. Some models use HMS instead of GMS.
set -euo pipefail
MODE="disable"

PACKAGES=(
  "com.huawei.browser"
  "com.huawei.appmarket"
  "com.huawei.thememanager"
  "com.huawei.gamebox"
  "com.huawei.himovie"
  "com.huawei.hicloud"
  "com.huawei.android.email"
  "com.huawei.health"
  "com.huawei.smarthome"
  "com.huawei.vassistant"
  "com.huawei.android.pushagent"   # keep if you rely on push notifications
)

for pkg in "\${PACKAGES[@]}"; do
  if adb shell pm list packages | grep -q "package:$pkg"; then
    if [ "$MODE" = "uninstall" ]; then
      adb shell pm uninstall --user 0 "$pkg" || true
    else
      adb shell pm disable-user --user 0 "$pkg" || true
    fi
  fi
done
adb shell pm list packages -d | tee huawei-disabled.txt`,
            `Huawei cihazlarda Hesap Merkezi (com.huawei.hwid) ve Push servisi bazı uygulamaların oturum açması ve bildirimleri için gereklidir. Kaldırmadan önce yedek hesabınızın çalıştığını test edin.`,
            `On Huawei devices Account Center (com.huawei.hwid) and the push service are needed by some apps for sign-in and notifications. Test that your backup account works before removing them.`
          ),
          code(
            "Oppo / Realme / OnePlus (ColorOS / OxygenOS): örnek betik",
            "Oppo / Realme / OnePlus (ColorOS / OxygenOS): example script",
            `#!/usr/bin/env bash
# ColorOS / OxygenOS example. Partner apps differ by region and carrier.
set -euo pipefail
MODE="disable"

PACKAGES=(
  "com.heytap.browser"
  "com.heytap.music"
  "com.heytap.themestore"
  "com.heytap.market"
  "com.heytap.gamecenter"
  "com.coloros.weather"
  "com.coloros.assistantscreen"
  "com.coloros.video"
  "com.oplus.linker"
  "com.facebook.appmanager"
  "com.facebook.services"
  "com.facebook.system"
  "com.google.android.apps.tachyon"
)

for pkg in "\${PACKAGES[@]}"; do
  if adb shell pm list packages | grep -q "package:$pkg"; then
    if [ "$MODE" = "uninstall" ]; then
      adb shell pm uninstall --user 0 "$pkg" || true
    else
      adb shell pm disable-user --user 0 "$pkg" || true
    fi
  fi
done
adb shell pm list packages -d`,
            `ColorOS'ta teması, galeri ve launcher bileşenleri aynı paket içinde birleştirilmiştir; com.coloros.gallery3d veya launcher paketini kaldırmak ana ekranı bozabilir. Facebook servis paketleri bölgeye göre farklı adlandırılır.`,
            `In ColorOS theme, gallery and launcher components are bundled; removing com.coloros.gallery3d or the launcher package can break the home screen. Facebook service packages have different names by region.`
          ),
          code(
            "Vivo / iQOO (Funtouch OS / OriginOS): örnek betik",
            "Vivo / iQOO (Funtouch OS / OriginOS): example script",
            `#!/usr/bin/env bash
# Vivo / iQOO example. Verify package names on your Funtouch/OriginOS build.
set -euo pipefail
MODE="disable"

PACKAGES=(
  "com.vivo.browser"
  "com.vivo.appstore"
  "com.vivo.video"
  "com.vivo.music"
  "com.vivo.gamecube"
  "com.bbk.theme"
  "com.vivo.gallery"              # only if another gallery app is installed
  "com.vivo.email"
  "com.vivo.weather"
  "com.vivo.compass"
  "com.vivo.easyshare"
)

for pkg in "\${PACKAGES[@]}"; do
  if adb shell pm list packages | grep -q "package:$pkg"; then
    if [ "$MODE" = "uninstall" ]; then
      adb shell pm uninstall --user 0 "$pkg" || true
    else
      adb shell pm disable-user --user 0 "$pkg" || true
    fi
  fi
done
adb shell pm list packages -d | tee vivo-disabled.txt`,
            `com.vivo.pushservice ve com.vivo.abe gibi servisler bildirim ve sistem tanılama için kullanılabilir; kaldırmadan önce bildirimlerin çalıştığını doğrulayın.`,
            `Services such as com.vivo.pushservice and com.vivo.abe may support notifications and system diagnostics; verify notifications still work before removing them.`
          ),
          code(
            "Motorola: örnek betik",
            "Motorola: example script",
            `#!/usr/bin/env bash
# Motorola example (near-stock Android with Moto apps and partner bloat).
set -euo pipefail
MODE="disable"

PACKAGES=(
  "com.motorola.moto"
  "com.motorola.help"
  "com.motorola.motocare"
  "com.motorola.demo"
  "com.motorola.livewallpaper3"
  "com.motorola.mya"
  "com.motorola.audiomonitor"
  "com.motorola.email"
  "com.facebook.appmanager"
  "com.facebook.services"
  "com.facebook.system"
  "com.google.android.apps.tachyon"
)

for pkg in "\${PACKAGES[@]}"; do
  if adb shell pm list packages | grep -q "package:$pkg"; then
    if [ "$MODE" = "uninstall" ]; then
      adb shell pm uninstall --user 0 "$pkg" || true
    else
      adb shell pm disable-user --user 0 "$pkg" || true
    fi
  fi
done
adb shell pm list packages -d`,
            `com.motorola.ccc.ota güncelleme aracıdır; kaldırırsanız güvenlik yamalarını alamayabilirsiniz. Launcher ve kamera paketlerine dokunmayın.`,
            `com.motorola.ccc.ota is the update tool; removing it may stop security patches. Do not touch the launcher or camera packages.`
          ),
          code(
            "Sony: örnek betik",
            "Sony: example script",
            `#!/usr/bin/env bash
# Sony Xperia example. Some apps are region-specific.
set -euo pipefail
MODE="disable"

PACKAGES=(
  "com.sonymobile.sketch"
  "com.sonymobile.lifelog"
  "com.sonymobile.support"
  "com.sonymobile.assist"
  "com.sonymobile.weather"
  "com.sonymobile.xperialounge.services"
  "com.sonymobile.trackid"
  "com.sonymobile.moviecreator"
  "com.sonymobile.email"
  "com.sonymobile.entrance"
  "com.sonymobile.remotedevice"
)

for pkg in "\${PACKAGES[@]}"; do
  if adb shell pm list packages | grep -q "package:$pkg"; then
    if [ "$MODE" = "uninstall" ]; then
      adb shell pm uninstall --user 0 "$pkg" || true
    else
      adb shell pm disable-user --user 0 "$pkg" || true
    fi
  fi
done
adb shell pm list packages -d | tee sony-disabled.txt`,
            `Sony'nin kamera, albüm ve ses iyileştirme paketleri donanıma özeldir; kaldırırsanız kamera kalitesi veya ses efektleri azalabilir. Yalnızca kullanmadığınız yardımcı uygulamaları seçin.`,
            `Sony camera, album and audio-enhancement packages are hardware-specific; removing them may reduce camera quality or audio effects. Stick to helper apps you do not use.`
          ),
          code(
            "Nothing: örnek betik",
            "Nothing: example script",
            `#!/usr/bin/env bash
# Nothing OS example. The system is close to stock Android.
set -euo pipefail
MODE="disable"

PACKAGES=(
  "com.google.android.apps.tachyon"
  "com.google.android.apps.wellbeing"
  "com.google.android.youtube"
  "com.google.android.apps.youtube.music"
  "com.google.android.videos"
  "com.android.chrome"              # only if another browser is set as default
  "com.nothing.hearing"             # only if you do not use Nothing earbuds features
)

for pkg in "\${PACKAGES[@]}"; do
  if adb shell pm list packages | grep -q "package:$pkg"; then
    if [ "$MODE" = "uninstall" ]; then
      adb shell pm uninstall --user 0 "$pkg" || true
    else
      adb shell pm disable-user --user 0 "$pkg" || true
    fi
  fi
done
adb shell pm list packages -d`,
            `Nothing launcher, Glyph arayüzü ve kamera paketleri markanın temel deneyimidir; bunları kaldırmayın. Diğer markalarda olduğu gibi işlem sonrası OTA güncellemesi paketleri geri getirebilir.`,
            `The Nothing launcher, Glyph interface and camera packages define the brand experience; do not remove them. As with other brands, an OTA update may restore packages afterwards.`
          )
        ]
      ),
      section(
        "betik",
        "terminal",
        "Tekrar kullanılabilir güvenli debloat betiği: dry-run, log ve geri yükleme",
        "Reusable safe debloat script: dry-run, log and restore",
        [
          p(
            `Marka örneklerini tek tek çalıştırmak yerine paket listesini bir dosyadan okuyan, önce ne yapacağını gösteren (dry-run), her işlemi loglayan ve geri yükleme için ayrı bir komut sunan bir betik kullanmak daha güvenlidir. Aşağıdaki betik Bilinmeyen paketleri atlar, cihazın bağlı olduğunu doğrular ve yalnızca sizin onayladığınız paketleri işler.`,
            `Instead of running brand examples one by one, it is safer to use a script that reads package names from a file, previews actions first (dry-run), logs every operation and offers a separate restore command. The script below skips unknown packages, verifies that a device is connected and only processes packages you have approved.`
          ),
          code(
            "Güvenli ADB debloat / geri yükleme betiği",
            "Safe ADB debloat / restore script",
            `#!/usr/bin/env bash
# adb-debloat.sh - review-and-apply helper for root-free Android debloat
# Usage:
#   ./adb-debloat.sh preview packages.txt disable
#   ./adb-debloat.sh apply   packages.txt disable
#   ./adb-debloat.sh apply   packages.txt uninstall
#   ./adb-debloat.sh restore packages.txt
set -euo pipefail

ACTION="\${1:-preview}"
LIST="\${2:-packages.txt}"
MODE="\${3:-disable}"
LOG="debloat-$(date +%F-%H%M%S).log"

if [ ! -f "$LIST" ]; then
  echo "Package list not found: $LIST" >&2
  exit 1
fi

DEVICE_COUNT=$(adb devices | awk 'NR>1 && $2=="device" {count++} END {print count+0}')
if [ "$DEVICE_COUNT" -ne 1 ]; then
  echo "Connect exactly one authorised device. Found: $DEVICE_COUNT" >&2
  adb devices
  exit 1
fi

installed_packages=$(adb shell pm list packages | sed 's/^package://' | tr -d '\\r')

while IFS= read -r pkg; do
  pkg="$(echo "$pkg" | sed 's/#.*//' | tr -d '[:space:]')"
  [ -z "$pkg" ] && continue

  if ! echo "$installed_packages" | grep -qx "$pkg"; then
    echo "SKIP (not installed): $pkg" | tee -a "$LOG"
    continue
  fi

  case "$ACTION" in
    preview)
      if [ "$MODE" = "uninstall" ]; then
        echo "WOULD UNINSTALL: adb shell pm uninstall --user 0 $pkg" | tee -a "$LOG"
      else
        echo "WOULD DISABLE: adb shell pm disable-user --user 0 $pkg" | tee -a "$LOG"
      fi
      ;;
    apply)
      if [ "$MODE" = "uninstall" ]; then
        echo "UNINSTALL: $pkg" | tee -a "$LOG"
        adb shell pm uninstall --user 0 "$pkg" | tee -a "$LOG"
      else
        echo "DISABLE: $pkg" | tee -a "$LOG"
        adb shell pm disable-user --user 0 "$pkg" | tee -a "$LOG"
      fi
      ;;
    restore)
      echo "RESTORE: $pkg" | tee -a "$LOG"
      adb shell pm enable --user 0 "$pkg" >>"$LOG" 2>&1 || true
      adb shell cmd package install-existing --user 0 "$pkg" >>"$LOG" 2>&1 || true
      ;;
    *)
      echo "Unknown action: $ACTION" >&2
      exit 1
      ;;
  esac
done < "$LIST"

echo "Done. Log: $LOG"
[ "$ACTION" = "apply" ] && echo "Reboot the phone and test core features before removing more packages."`,
            `packages.txt dosyasında her satıra bir paket adı yazın; # ile yorum ekleyebilirsiniz. Önce preview ile listeyi gözden geçirin, ilk turda yalnızca disable kullanın. Geri yükleme için aynı dosyayla restore çalıştırın.`,
            `Put one package name per line in packages.txt; # starts a comment. Review with preview first and use disable for the first round. To roll back, run restore with the same file.`
          )
        ]
      ),
      section(
        "rethinkdns",
        "shield-check",
        "RethinkDNS ile ağı kesmek, DNS filtrelemek ve uygulamaları sandbox'a almak",
        "Cutting the network, filtering DNS and isolating apps with RethinkDNS",
        [
          p(
            `Debloat bir uygulamayı kaldıramıyorsanız veya kaldırmak istemiyorsanız ikinci savunma hattı ağ erişimini kesmektir. RethinkDNS + Firewall + VPN, Android'in VPN hizmetini kullanarak cihaz trafiğini yerel olarak işleyen açık kaynaklı bir DNS çözümleyici, filtreleyici ve güvenlik duvarıdır. Uygulama başına Wi-Fi, mobil veri, arka plan ve ekran kilitliyken erişim kuralları tanımlayabilir; DNS isteklerini DoH/DoT ile şifreleyebilir ve engel listeleri uygulayabilir.`,
            `If you cannot or do not want to uninstall an app, the second line of defence is cutting its network access. RethinkDNS + Firewall + VPN is an open-source DNS resolver, filter and firewall that uses Android's VPN service to process device traffic locally. It supports per-app Wi-Fi, mobile data, background and screen-locked rules, can encrypt DNS with DoH/DoT and apply blocklists.`
          ),
          steps([
            [`Uygulamayı yalnızca F-Droid veya resmi mağazadan kurun; kaynak kodunu ve sürüm notlarını inceleyin.`, `Install only from F-Droid or the official store; check the source code and release notes.`],
            [`İlk açılışta DNS filtresini etkinleştirin; varsayılan engel listeleriyle başlayıp gerektiğinde genişletin.`, `Enable DNS filtering on first run; start with default blocklists and expand only as needed.`],
            [`Firewall bölümünde uygulama başına kuralları açın: kullanmadığınız uygulamalara mobil veri, Wi-Fi ve arka plan erişimini kapatın.`, `Open per-app rules in Firewall: turn off mobile data, Wi-Fi and background access for apps you do not use.`],
            [`Ekran kilitliyken ağ erişimini kapatma, "block all except allowed" veya lockdown seçeneklerini ihtiyacınıza göre değerlendirin.`, `Consider blocking network access while the screen is locked, block-all-except-allowed or lockdown options based on your needs.`],
            [`Günlük (logs) ekranından hangi uygulamanın hangi alan adına veya IP'ye bağlandığını izleyin; şüpheli bağlantıları bloğa alın.`, `Use the logs screen to see which app connects to which domain or IP; block suspicious destinations.`],
            [`Always-on VPN veya pil optimizasyonu ayarlarını kontrol edin; arka planda kapatılırsa koruma kesintiye uğrar.`, `Check Always-on VPN and battery optimisation; if the system kills it in the background, protection stops.`]
          ]),
          table(
            ["Korumaz", "Güçlü tarafı"],
            ["Does not protect", "Strength"],
            [
              ["Sunucu tarafı veri ihlalleri, hesap ele geçirme veya oltalama", "Uygulama bazında ağ erişimini kesebilir"],
              ["Root'lu cihazlarda tüm izlemeyi kesin olarak engellemek", "DNS isteklerini şifreler ve engel listeleri uygular"],
              ["Cihaz çalındıktan sonra veriyi şifrelemek", "Hangi uygulamanın nereye bağlandığını görünür kılar"],
              ["Sistem güncellemelerini veya Play Services'ı tamamen devre dışı bırakmak", "Açık kaynak, denetlenebilir ve ücretsizdir"],
              ["Zararlı yazılımı kaldırmak (antivirüs değildir)", "Trafiği VPN slotunu kullanarak yerel cihazda işler"]
            ],
            [
              ["Server-side data breaches, account takeover or phishing", "Can cut network access per app"],
              ["Deterministically stopping all tracking on rooted devices", "Encrypts DNS queries and applies blocklists"],
              ["Encrypting data after device theft", "Makes app-to-destination connections visible"],
              ["Completely disabling system updates or Play Services", "Open source, auditable and free"],
              ["Removing malware (it is not antivirus)", "Processes traffic locally using the VPN slot"]
            ]
          ),
          code(
            "ADB ile ağ erişimini ve arka plan ayarlarını doğrulama",
            "Verifying network access and background settings with ADB",
            `# These commands check the state; RethinkDNS itself is configured in the app.
adb shell dumpsys connectivity | grep -i "VPN" | head -n 20
adb shell settings get global always_on_vpn_app
adb shell cmd appops get com.example.app | grep -E "RUN_IN_BACKGROUND|RUN_ANY_IN_BACKGROUND"

# Check whether the app has a VPN permission and active network
adb shell dumpsys package com.celzero.bravedns | grep -E "granted=|ACTIVITY"

# On Android 12+, a VPN app must be excluded from battery optimisation
# or users must allow unrestricted battery usage in system settings.
adb shell dumpsys deviceidle whitelist | grep -i brave`,
            `RethinkDNS, Android'in yalnızca bir VPN yuvası olduğu için gerçek bir VPN (örneğin WireGuard) ile aynı anda çalışmak istediğinizde çakışabilir; bunun yerine RethinkDNS içindeki proxy/WireGuard entegrasyonunu veya ikinci bir profili değerlendirin.`,
            `Because Android has only one VPN slot, RethinkDNS can conflict with a real VPN (such as WireGuard). Consider RethinkDNS's built-in proxy/WireGuard integration or a second profile instead.`
          ),
          callout(
            "warn",
            "RethinkDNS bir sandbox değildir, ağ sandbox'ıdır",
            "RethinkDNS is a network sandbox, not a full sandbox",
            `Uygulamayı ağdan kesmek onun dosyalarınıza, kişilerinize veya sensörlerinize erişimini engellemez. Gerçek izolasyon için iş profili, ikinci kullanıcı, Android'in Private Space özelliği veya uygulama izinlerini birlikte kullanın.`,
            `Cutting an app's network does not stop it accessing your files, contacts or sensors. For real isolation combine it with a work profile, a second user, Android's Private Space feature or app-permission restrictions.`
          )
        ]
      ),
      section(
        "hizlandirma",
        "zap",
        "Hızlandırma: animasyonlar, arka plan, pil ve gerçekçi kazançlar",
        "Speed-up: animations, background, battery and realistic gains",
        [
          p(
            `Telefonu hızlandırma adı altında önerilen "RAM temizleyici" ve görev öldürücü uygulamalar çoğu zaman ters etki yapar; Android zaten arka plandaki süreçleri yönetir. Gerçek hızlanma şu sırayla ölçülmelidir: önce gereksiz uygulamaları devre dışı bırakın, animasyon sürelerini kısaltın, arka plan kısıtlarını uygulama bazında uygulayın, güncellemeleri ve gereksiz senkronizasyonları azaltın, depolamada yer açın, pil sağlığı ve sıcaklığı kontrol edin.`,
            `Apps sold as "RAM cleaners" and task killers often make things worse; Android already manages background processes. Real speed-ups should be measured in this order: disable unnecessary apps, shorten animation scales, apply background restrictions per app, reduce updates and unnecessary sync, free storage space, and check battery health and temperature.`
          ),
          code(
            "Animasyon ölçeği ve temel performans ayarları (geri alınabilir)",
            "Animation scale and basic performance settings (reversible)",
            `# Slow down / speed up animations. 0.5 is faster; 1.0 is default.
adb shell settings get global window_animation_scale
adb shell settings put global window_animation_scale 0.5
adb shell settings put global transition_animation_scale 0.5
adb shell settings put global animator_duration_scale 0.5

# Restore defaults
adb shell settings put global window_animation_scale 1.0
adb shell settings put global transition_animation_scale 1.0
adb shell settings put global animator_duration_scale 1.0

# Check battery optimisation whitelist (fewer apps = better standby)
adb shell dumpsys deviceidle whitelist

# Check storage and large caches
adb shell df -h /data
adb shell pm trim-caches 1G

# List packages that are disabled (review your debloat)
adb shell pm list packages -d`,
            `Animasyon ayarları yalnızca algılanan akıcılığı artırır, gerçek CPU gücünü değiştirmez. Geliştirici seçeneklerinde "Don't keep activities" gibi ayarlar uygulamaları sürekli yeniden başlatıp pil tüketimini artırabilir; günlük kullanımda açık bırakmayın.`,
            `Animation settings only improve perceived smoothness; they do not change real CPU power. Developer options such as "Don't keep activities" constantly restart apps and can increase battery drain; do not leave them on for daily use.`
          ),
          table(
            ["Sorun", "Yanlış çözüm", "Doğru yaklaşım"],
            ["Problem", "Wrong fix", "Right approach"],
            [
              ["Pil çabuk bitiyor", "Arka plandaki her şeyi öldürmek", "Pil istatistiklerinde en çok tüketen uygulamayı bulup kısıtlamak"],
              ["Cihaz yavaş", "RAM temizleme uygulamaları", "Depolama boşaltmak, animasyonları kısaltmak, gereksiz paketleri devre dışı bırakmak"],
              ["Isınıyor", "CPU ayarı düşüren gizli uygulamalar", "Ağır oyun/şarj sırasında sıcaklığı ölçmek, kılıfı çıkarmak, arka plan senkronunu azaltmak"],
              ["Depolama dolu", "Sistem uygulamalarını silmeye çalışmak", "Önbellek ve gereksiz medya temizliği, bulut yedeği, ikinci profil temizliği"],
              ["Bildirimler gelmiyor", "Tüm optimizasyonu kapatmak", "Yalnızca kritik uygulamaları pil optimizasyonundan muaf tutmak"]
            ],
            [
              ["Battery drains fast", "Killing everything in the background", "Find the top consumer in battery stats and restrict it"],
              ["Device is slow", "RAM cleaner apps", "Free storage, shorten animations, disable unneeded packages"],
              ["It gets hot", "Hidden apps that lower CPU settings", "Measure temperature during heavy use/charging, remove the case, reduce background sync"],
              ["Storage is full", "Trying to delete system apps", "Clear caches and unneeded media, cloud backup, clean secondary profiles"],
              ["Notifications stop", "Turning off all optimisation", "Exempt only critical apps from battery optimisation"]
            ]
          )
        ]
      ),
      section(
        "sistem-dosyalari",
        "shield-check",
        "Kritik sistem paketleri: dokunmamanız gerekenler",
        "Critical system packages: what you must not touch",
        [
          p(
            `Aşağıdaki tablo, kaldırıldığında veya devre dışı bırakıldığında cihazın açılmamasına, arama yapamamasına, klavye kaybolmasına veya yükseltme alamamasına yol açabilecek paketleri listeler. Liste cihaza göre değişir; ancak bu adların çoğu AOSP veya üretici temel bileşenleridir. Şüphede kaldığınızda kaldırmayın, 'dumpsys package' ile ne olduğunu okuyun ve önce disable deneyin.`,
            `The table below lists packages whose removal or disabling can stop the device booting, calling, typing or receiving updates. The exact list varies by device, but most of these names are AOSP or vendor core components. When in doubt, do not remove; read what it does with dumpsys package and try disable first.`
          ),
          table(
            ["Paket / bileşen", "İşlevi", "Kaldırılırsa ne olur?"],
            ["Package / component", "Function", "What happens if removed?"],
            [
              ["com.android.systemui", "Durum çubuğu, bildirimler, gezinme çubuğu", "Ekran arayüzü çöker; cihaz kullanılamaz"],
              ["Varsayılan launcher (com.android.launcher3, com.sec.android.app.launcher, com.miui.home...)", "Ana ekran ve uygulama çekmecesi", "Ana ekran açılmaz; alternatif launcher önceden kurulmalı"],
              ["com.android.settings", "Sistem ayarları", "Ayarlar açılmaz; Wi-Fi/hesap yönetimi zorlaşır"],
              ["com.google.android.packageinstaller / com.android.packageinstaller", "APK yükleme ve izin ekranları", "Uygulama yüklenemez, güncellemeler başarısız olur"],
              ["com.google.android.permissioncontroller / com.android.permissioncontroller", "Çalışma zamanı izinleri", "Uygulamalar izin isteyemez, çöker"],
              ["com.google.android.webview / com.android.webview", "Uygulama içi tarayıcı motoru", "Birçok uygulama ve giriş ekranı açılmaz"],
              ["com.google.android.gms (Play Services)", "Hesap, bildirim, konum, güvenlik, bankacılık", "Play Store, Google hesapları ve birçok uygulama çalışmaz"],
              ["com.google.android.gsf", "Google Services Framework", "Hesap ve senkronizasyon sorunları"],
              ["Telefon/SMS sağlayıcısı (com.android.dialer, com.android.messaging, OEM karşılıkları)", "Arama, acil çağrı, SMS", "Arama yapılamaz; alternatif kurulmadan kaldırılmamalı"],
              ["SIM Toolkit / com.android.stk", "SIM menüsü ve bazı operatör işlemleri", "SIM yönetimi ve bazı operatör özellikleri bozulur"],
              ["com.android.keychain / keystore", "Sertifika ve anahtar deposu", "VPN, bankacılık ve güvenli oturumlar çalışmaz"],
              ["com.android.providers.*", "Rehber, takvim, medya, ayarlar veritabanı", "Veri kaybı ve uygulama çökmeleri"]
            ],
            [
              ["com.android.systemui", "Status bar, notifications, navigation bar", "System UI crashes; device unusable"],
              ["Default launcher (com.android.launcher3, com.sec.android.app.launcher, com.miui.home...)", "Home screen and app drawer", "Home screen fails; install an alternative launcher first"],
              ["com.android.settings", "System settings", "Settings will not open; Wi-Fi/account management becomes hard"],
              ["com.google.android.packageinstaller / com.android.packageinstaller", "APK install and permission dialogs", "Cannot install apps; updates fail"],
              ["com.google.android.permissioncontroller / com.android.permissioncontroller", "Runtime permissions", "Apps cannot request permissions and crash"],
              ["com.google.android.webview / com.android.webview", "In-app browser engine", "Many apps and login screens fail"],
              ["com.google.android.gms (Play Services)", "Accounts, notifications, location, security, banking", "Play Store, Google accounts and many apps stop working"],
              ["com.google.android.gsf", "Google Services Framework", "Account and sync problems"],
              ["Phone/SMS provider (com.android.dialer, com.android.messaging, OEM equivalents)", "Calls, emergency calls, SMS", "Calls fail; never remove without an alternative"],
              ["SIM Toolkit / com.android.stk", "SIM menu and some carrier operations", "SIM management and carrier features break"],
              ["com.android.keychain / keystore", "Certificate and key store", "VPN, banking and secure sessions fail"],
              ["com.android.providers.*", "Contacts, calendar, media, settings databases", "Data loss and app crashes"]
            ]
          ),
          callout(
            "warn",
            "Yedek almadan denemeyin",
            "Do not experiment without a backup",
            `Yanlış bir paketi kaldırdıktan sonra telefon açılmıyorsa tek çıkış genellikle kurtarma modundan fabrika ayarlarına dönmektir. Bu yüzden kritik paketleri asla kaldırmayın; kaldırdıysanız 'adb shell cmd package install-existing <paket>' komutunu deneyin, olmuyorsa üreticinin resmi kurtarma aracını kullanın.`,
            `If the phone will not boot after removing a wrong package, the usual way out is a factory reset from recovery. Never remove critical packages; if you did, try adb shell cmd package install-existing <package>, and if that fails use the vendor's official recovery tool.`
          )
        ]
      ),
      section(
        "uyarilar",
        "alert-circle",
        "Uyarılar, geri alma ve sorun giderme",
        "Warnings, rollback and troubleshooting",
        [
          p(
            `Debloat sonrası en sık görülen sorunlar: ana ekranın kaybolması (yanlış launcher kaldırma), klavyenin çalışmaması (Gboard/Samsung Keyboard kaldırma), arama veya SMS'in bozulması (varsayılan telefon uygulamasını kaldırma), bildirimlerin gelmemesi (Play Services veya push servisini kaldırma), bankacılık uygulamalarının açılmaması (Play Integrity/GMS) ve OTA sonrası uygulamaların geri gelmesidir. Çözüm çoğunlukla ilgili paketi 'install-existing' ile geri yüklemek veya fabrika ayarlarına dönmektir.`,
            `The most common post-debloat problems are: missing home screen (removing the wrong launcher), broken keyboard (removing Gboard/Samsung Keyboard), broken calls or SMS (removing the default phone app), missing notifications (removing Play Services or push services), banking apps refusing to open (Play Integrity/GMS) and apps returning after OTA. The fix is usually restoring the package with install-existing or performing a factory reset.`
          ),
          code(
            "Geri yükleme, kurtarma ve tanılama komutları",
            "Rollback, recovery and diagnostic commands",
            `# Re-enable a disabled package
adb shell pm enable --user 0 com.example.package

# Reinstall a package removed for user 0 from the system image
adb shell cmd package install-existing --user 0 com.example.package

# List disabled packages and verify the restore
adb shell pm list packages -d
adb shell pm list packages -e | grep com.example.package

# If the phone boots but the UI is broken, install a launcher/keyboard APK
adb install -r launcher.apk
adb install -r keyboard.apk

# Enter recovery from a working ADB connection
adb reboot recovery

# If ADB is unavailable, boot to recovery with hardware keys:
# Power + Volume Down (most devices), then select Recovery / Wipe data/factory reset.
# WARNING: factory reset erases all data.

# Start a fresh log if something crashes
adb logcat -d -t 300 > crash-log.txt`,
            `Fabrika ayarlarına dönüş tüm verilerinizi siler; önce mümkünse ADB ile /sdcard kopyalayın. Cihaz açılmıyorsa üreticinin resmi kurtarma yazılımını (örneğin Samsung Smart Switch, Xiaomi Mi Flash Tool) kullanmadan önce model ve bölge kodunu doğrulayın.`,
            `A factory reset erases all data; copy /sdcard over ADB first if possible. If the device will not boot, verify model and region code before using the vendor's official recovery tool (for example Samsung Smart Switch, Xiaomi Mi Flash Tool).`
          ),
          table(
            ["Belirti", "Olası neden", "İlk çözüm"],
            ["Symptom", "Likely cause", "First fix"],
            [
              ["Ana ekran yok / siyah ekran", "Launcher kaldırıldı veya devre dışı", "Kurtarma/ADB ile alternatif launcher APK yükleyin veya launcher paketini install-existing yapın"],
              ["Klavye açılmıyor", "Gboard veya OEM klavye kaldırıldı", "Adb install ile klavye APK yükleyin veya geri yükleyin"],
              ["Arama yapılamıyor", "Telefon uygulaması / SIM servisi kaldırıldı", "Varsayılan telefon paketini geri yükleyin, SIM Toolkit'e dokunmayın"],
              ["Bildirim gelmiyor", "Push servisi veya Play Services kısıtlandı", "Geri yükleyin, pil optimizasyonundan muaf tutun"],
              ["Bankacılık uygulaması açılmıyor", "GMS/Play Integrity veya güvenlik kontrolü", "Play Services ve GSF'yi geri yükleyin; root olmadığı için genelde yeterlidir"],
              ["OTA sonrası uygulamalar geri geldi", "Sistem paketi güncellemeyle yeniden etkinleşti", "Betiği tekrar çalıştırın; kalıcı çözüm için root/custom ROM gerekir"],
              ["Cihaz bootloop", "Kritik sistem paketi kaldırıldı", "Recovery üzerinden fabrika ayarları; veri kaybı olur, yedekten dönün"]
            ],
            [
              ["No home screen / black screen", "Launcher removed or disabled", "Install an alternative launcher APK via recovery/ADB or restore the launcher package"],
              ["Keyboard will not open", "Gboard or OEM keyboard removed", "Install a keyboard APK with adb install or restore the package"],
              ["Cannot make calls", "Phone app / SIM service removed", "Restore the default phone package; never touch SIM Toolkit"],
              ["No notifications", "Push service or Play Services restricted", "Restore them and exempt from battery optimisation"],
              ["Banking app refuses to open", "GMS/Play Integrity or security check", "Restore Play Services and GSF; without root this is usually enough"],
              ["Apps returned after OTA", "System package re-enabled by update", "Run the script again; a permanent fix needs root/custom ROM"],
              ["Device bootloop", "Critical system package removed", "Factory reset from recovery; data is lost, restore from backup"]
            ]
          )
        ]
      ),
      section(
        "senaryo",
        "checklist",
        "İleri senaryolar ve kontrol listesi",
        "Advanced scenarios and checklist",
        [
          p(
            `Debloat tek seferlik bir işlem değil, cihazın yaşam döngüsü boyunca yönetilmesi gereken bir süreçtir. Aşağıdaki senaryolar gerçek kullanım durumlarıdır: eski bir tableti mutfak panosu veya duvar ekranı yapmak, çocuk cihazını kilitlemek, iş profilini ayırmak, ikinci kullanıcı oluşturmak, yalnızca yerel ağda çalışan bir cihaz hazırlamak.`,
            `Debloating is not a one-off task; it is a process to manage across the device lifecycle. The scenarios below are real use cases: turning an old tablet into a kitchen dashboard or wall display, locking down a child's device, separating a work profile, creating a second user, or preparing a local-network-only device.`
          ),
          checklist([
            [`Debloat öncesi paket listesi, ayarlar ve ortak depolama yedeklendi.`, `Package list, settings and shared storage were backed up before debloating.`],
            [`Her paket önce disable ile denendi, cihaz yeniden başlatılıp bir gün kullanıldı.`, `Each package was tried with disable first, then the device was rebooted and used for a day.`],
            [`Arama, SMS, acil çağrı, kamera, klavye, Wi-Fi, Bluetooth, bankacılık ve bildirimler test edildi.`, `Calls, SMS, emergency calls, camera, keyboard, Wi-Fi, Bluetooth, banking and notifications were tested.`],
            [`RethinkDNS kuruldu; gerekli uygulamalar dışında arka plan ağı kesildi ve Always-on VPN kontrol edildi.`, `RethinkDNS is installed; background network is cut except for necessary apps and Always-on VPN was checked.`],
            [`İkinci kullanıcı/iş profili oluşturuldu ve debloat yalnızca ana kullanıcıda uygulandı.`, `A second user/work profile was created and debloat was applied only to the primary user.`],
            [`Geri yükleme komutları ve kritik paket listesi yazılı olarak saklanıyor.`, `Restore commands and the critical package list are kept in writing.`],
            [`Kablosuz hata ayıklama kapatıldı; geliştirici seçenekleri günlük kullanımda kapatılabilir.`, `Wireless debugging is off; Developer options can be turned off for daily use.`],
            [`Aylık kontrol: yeni OTA sonrası paket listesi karşılaştırıldı, pil ve depolama istatistikleri gözden geçirildi.`, `Monthly check: package list compared after new OTA, battery and storage stats reviewed.`]
          ]),
          code(
            "İkinci kullanıcı ve cihaz sağlığı kontrolü",
            "Second user and device health check",
            `# Create a separate user (if the device supports multiple users)
adb shell pm create-user "Work"
adb shell pm list users

# Switch to a user id shown by pm list users (example: 10)
# adb shell am switch-user 10

# Remove a test user carefully (never remove user 0)
# adb shell pm remove-user 10

# Check battery health-related info and storage before/after
adb shell dumpsys battery | grep -E "level|temperature|health|voltage"
adb shell df -h /data
adb shell dumpsys package | grep -c "Package \\["

# Save a fresh package snapshot after updates
adb shell pm list packages -f > "packages-$(date +%F).txt"`,
            `Kullanıcı 0 cihazın sahibidir ve kaldırılamaz. İş profili oluşturmak için üretici ayarları veya Android Enterprise akışı gerekir; iş cihazınızda yönetici izni olmadan profil silmeyin.`,
            `User 0 owns the device and cannot be removed. A work profile requires vendor settings or the Android Enterprise flow; do not delete profiles on a managed device without admin approval.`
          )
        ]
      ),
      section(
        "video-resources",
        "clapperboard",
        "Videolu kaynaklar ve rehberler",
        "Video sources and guides",
        [
          p(
            `Aşağıdaki iki ana video ADB ile root'suz debloat işlemini uygulamalı gösterir: ilki İngilizce olarak bloatware kaldırmayı ve geri yüklemeyi, ikincisi Türkçe olarak Samsung, Xiaomi ve Huawei gibi cihazlarda sistem uygulamalarını ADB ile kaldırmayı anlatır. Ek videolar İngilizce olarak RethinkDNS + Firewall + VPN kurulumunu, Türkçe olarak ise Xiaomi/Android cihazlarda ADB ile sistem uygulaması silmeyi gösterir. Videolardaki paket adları cihazınıza göre farklı olabilir.`,
            `The two main videos demonstrate root-free debloat with ADB: the first covers removing and restoring bloatware in English, the second explains removing system apps over ADB on Samsung, Xiaomi and Huawei devices in Turkish. The extra videos show RethinkDNS + Firewall + VPN setup in English and removing system apps over ADB on Xiaomi/Android devices in Turkish. Package names in the videos may differ on your device.`
          ),
          videos("", "", "", "", [
            video(
              "3odkrsXpSBA",
              "Android Phone – How to Remove Bloatware on Any Android Phone without Root (ADB)",
              "Android Phone – How to Remove Bloatware on Any Android Phone without Root (ADB)",
              "HardReset.Info (İngilizce)",
              "HardReset.Info (English)",
              "ADB kurulumu, paket listeleme, pm uninstall --user 0 ile kaldırma ve uygulamayı geri yükleme adımlarını gösterir.",
              "Shows ADB setup, listing packages, removing apps with pm uninstall --user 0 and restoring them."
            ),
            video(
              "J9MVZEAZojU",
              "Android'de KULLANMADIĞINIZ Uygulamaları (Bloatware) KALDIRMA! (Kök Erişim Olmadan ADB ile)",
              "Android'de KULLANMADIĞINIZ Uygulamaları (Bloatware) KALDIRMA! (Kök Erişim Olmadan ADB ile)",
              "MD Bilişim (Türkçe)",
              "MD Bilişim (Turkish)",
              "Gereksiz sistem uygulamalarını root olmadan ADB komutlarıyla devre dışı bırakma ve kaldırma sürecini uygulamalı anlatır.",
              "Practically demonstrates disabling and removing unnecessary system apps with ADB without root."
            )
          ]),
          videos(
            "Ek videolar",
            "Extra videos",
            `İki ek kaynak: ilki İngilizce olarak RethinkDNS + Firewall + VPN kurulumunu, DNS filtrelerini, uygulama bazlı güvenlik duvarı kurallarını ve proxy/VPN ayarlarını gösterir; ikincisi Türkçe olarak Xiaomi ve diğer Android cihazlarda kaldırılamayan sistem uygulamalarını root ve bootloader açmadan ADB ile silmeyi anlatır.`,
            `Two extras: the first shows RethinkDNS + Firewall + VPN setup, DNS filters, per-app firewall rules and proxy/VPN settings in English; the second explains removing uninstallable system apps on Xiaomi and other Android devices with ADB without root or bootloader unlock in Turkish.`,
            [
              video(
                "8qxR-sguZFU",
                "RethinkDNS + Firewall + VPN",
                "RethinkDNS + Firewall + VPN",
                "Irish TechConnect (İngilizce)",
                "Irish TechConnect (English)",
                "RethinkDNS kurulumu, DNS engel listeleri, uygulama bazlı firewall kuralları, proxy/VPN ve etkinlik günlüklerini gösterir.",
                "Demonstrates RethinkDNS setup, DNS blocklists, per-app firewall rules, proxy/VPN and activity logs."
              ),
              video(
                "HneqlIjjZXo",
                "Android & Xiaomi Cihazlarda Kaldırılamayan Uygulamaları Silme – Root ve Bootloader Gerekmez!",
                "Android & Xiaomi Cihazlarda Kaldırılamayan Uygulamaları Silme – Root ve Bootloader Gerekmez!",
                "ViraLWeb (Türkçe)",
                "ViraLWeb (Turkish)",
                "Xiaomi ve diğer Android cihazlarda ADB komutlarıyla sistem uygulamalarını kaldırma ve depolama/performans kazancını gösterir.",
                "Shows removing system apps with ADB on Xiaomi and other Android devices and the resulting storage/performance gain."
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
            `Aşağıdaki sekiz resmi kaynak; ADB komutları, güvenli debloat listeleri, RethinkDNS belgeleri ve Android pil/arka plan yönetimi hakkında birincil başvuru kaynağınızdır. Üçüncü taraf “tek tıkla debloat” sitelerinden paket listesi kopyalarken mutlaka kendi cihazınızda doğrulayın.`,
            `The eight official resources below are your primary reference for ADB commands, safe debloat lists, RethinkDNS documentation and Android battery/background management. When copying a package list from a third-party "one-click debloat" site, always verify it on your own device.`
          ),
          links("", "", [
            ext("https://developer.android.com/tools/releases/platform-tools", "Android SDK Platform-Tools", "adb ve fastboot araçlarının resmi indirme sayfası ve sürüm notları.", "Official download page and release notes for adb and fastboot."),
            ext("https://developer.android.com/tools/adb", "Android Debug Bridge (adb)", "adb komutları, cihaz bağlantısı ve hata ayıklama belgeleri.", "adb commands, device connection and debugging documentation."),
            ext("https://github.com/Universal-Debloater-Alliance/universal-android-debloater-next-generation", "Universal Android Debloater Next Generation", "Topluluk tarafından bakımı yapılan, paket açıklamaları içeren açık kaynak debloat aracı.", "Community-maintained open-source debloat tool with package descriptions."),
            ext("https://rethinkdns.com/", "RethinkDNS", "DNS filtreleme, güvenlik duvarı ve VPN özellikli açık kaynak uygulamanın resmi sitesi.", "Official site of the open-source DNS filtering, firewall and VPN app."),
            ext("https://docs.rethinkdns.com/", "RethinkDNS Documentation", "DNS yapılandırması, firewall kuralları ve uygulama kullanım belgeleri.", "DNS configuration, firewall rules and app usage documentation."),
            ext("https://github.com/celzero/rethink-app", "Rethink App (GitHub)", "Kaynak kodu, sürüm notları ve sorun takibi.", "Source code, release notes and issue tracker."),
            ext("https://developer.android.com/training/monitoring-device-state/doze-standby", "Android Doze and App Standby", "Pil optimizasyonu, Doze ve uygulama bekleme modlarının resmi açıklaması.", "Official explanation of battery optimisation, Doze and App Standby."),
            ext("https://f-droid.org/", "F-Droid", "RethinkDNS ve debloat sonrası özgür alternatif uygulamalar için imzalı mağaza.", "Signed store for RethinkDNS and free alternatives after debloating.")
          ])
        ]
      )
    ]
  };

  LP.data.addArticles([guideAndroidDebloat]);
})();
