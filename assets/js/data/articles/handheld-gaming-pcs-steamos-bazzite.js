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


  var guideHandheld = {
    id: "handheld-gaming-pcs-steamos-bazzite",
    category: "gaming",
    order: 44.5,
    icon: "gamepad-2",
    tone: "amber",
    published: "2027-01-01",
    updated: "2027-01-01",
    readingTime: 31,
    level: L("Başlangıç", "Beginner"),
    title: L(
      "Handheld PC'lerde Oyun: Steam Deck, ROG Ally ve Legion Go'da SteamOS veya Bazzite",
      "Gaming on Handheld PCs: SteamOS or Bazzite on Steam Deck, ROG Ally and Legion Go"
    ),
    summary: L(
      "Steam Deck, ASUS ROG Ally ve Lenovo Legion Go gibi el konsollarında Linux deneyimini kurun: SteamOS ve Bazzite karşılaştırması, kurulum, Steam Game Mode, masaüstü modu, emülasyon, oyun yayını, TDP ve pil yönetimi, aksesuarlar ve sorun giderme.",
      "Set up the Linux experience on handheld PCs such as Steam Deck, ASUS ROG Ally and Lenovo Legion Go: SteamOS versus Bazzite, installation, Steam Game Mode, desktop mode, emulation, game streaming, TDP and battery management, accessories and troubleshooting."
    ),
    highlights: L(
      [
        "Steam Deck, ROG Ally, Legion Go ve diğer handheld'lerin Linux uyumu",
        "SteamOS, Bazzite, ChimeraOS ve resmi olmayan kurulum yöntemleri",
        "Steam Game Mode, Proton, denetleyici profilleri, TDP, FSR ve kare hızı sınırı",
        "EmuDeck, RetroArch, Moonlight/Sunshine, aksesuarlar, çift önyükleme ve sorun giderme"
      ],
      [
        "Linux compatibility of Steam Deck, ROG Ally, Legion Go and other handhelds",
        "SteamOS, Bazzite, ChimeraOS and unofficial installation methods",
        "Steam Game Mode, Proton, controller profiles, TDP, FSR and frame rate limits",
        "EmuDeck, RetroArch, Moonlight/Sunshine, accessories, dual boot and troubleshooting"
      ]
    ),
    tags: L(
      ["Linux", "Handheld", "Steam Deck", "ROG Ally", "Legion Go", "SteamOS", "Bazzite"],
      ["Linux", "Handheld", "Steam Deck", "ROG Ally", "Legion Go", "SteamOS", "Bazzite"]
    ),
    sections: [
      section(
        "landscape",
        "circle-help",
        "Handheld PC pazarı ve Linux'un rolü",
        "The handheld PC market and the role of Linux",
        [
          p(
            `Steam Deck, Linux tabanlı SteamOS ile gelen ilk büyük ölçekli handheld PC oldu. ASUS ROG Ally ve Lenovo Legion Go ise Windows ile gelir; ancak Bazzite ve resmi olmayan SteamOS kurulumları sayesinde Linux'a geçiş yapılabilir. Handheld'lerde Linux deneyimi masaüstü bilgisayardan farklıdır: küçük ekran, dokunmatik kontrol, gamepad, güç sınırları, uyku modu ve harici ekran desteği gibi faktörler öne çıkar. Bu nedenle genel amaçlı bir dağıtımdan çok handheld'e özel imajlar tercih edilir.`,
            `Steam Deck was the first large-scale handheld PC shipped with Linux-based SteamOS. ASUS ROG Ally and Lenovo Legion Go ship with Windows, but can move to Linux through Bazzite and unofficial SteamOS installations. The Linux experience on handhelds differs from a desktop computer: small screen, touch controls, gamepad, power limits, suspend mode and external display support come to the fore. Therefore handheld-specific images are preferred over general-purpose distributions.`
          ),
          table(
            ["Cihaz", "Varsayılan işletim sistemi", "Linux seçenekleri", "Özel notlar"],
            ["Device", "Default OS", "Linux options", "Special notes"],
            [
              ["Steam Deck LCD/OLED", "SteamOS", "SteamOS, Bazzite Deck", "Resmi destek ve en olgun deneyim"],
              ["ASUS ROG Ally / Ally X", "Windows", "Bazzite, SteamOS topluluk kurulumu", "Fan, TDP ve tuşlar için desteği kontrol edin"],
              ["Lenovo Legion Go", "Windows", "Bazzite, SteamOS topluluk kurulumu", "Çıkarılabilir denetleyiciler ve ekran"],
              ["MSI Claw", "Windows", "Bazzite", "Intel GPU sürücü desteği"],
              ["GPD, Ayaneo, OneXPlayer", "Windows", "Bazzite, ChimeraOS", "Model bazlı uyumluluk değişir"],
              ["Steam Deck benzeri diğer", "Windows", "ChimeraOS, Bazzite", "Topluluk desteği kontrol edin"]
            ],
            [
              ["Steam Deck LCD/OLED", "SteamOS", "SteamOS, Bazzite Deck", "Official support and most mature experience"],
              ["ASUS ROG Ally / Ally X", "Windows", "Bazzite, community SteamOS install", "Check support for fans, TDP and buttons"],
              ["Lenovo Legion Go", "Windows", "Bazzite, community SteamOS install", "Detachable controllers and screen"],
              ["MSI Claw", "Windows", "Bazzite", "Intel GPU driver support"],
              ["GPD, Ayaneo, OneXPlayer", "Windows", "Bazzite, ChimeraOS", "Compatibility varies by model"],
              ["Other Steam Deck-like devices", "Windows", "ChimeraOS, Bazzite", "Check community support"]
            ]
          ),
          p(
            `Linux'a geçmeden önce cihazınızın Bazzite veya SteamOS desteklenen cihaz listesinde olup olmadığını kontrol edin. Windows'ta kullandığınız bazı özellikler, örneğin belirli bir fan eğrisi, tuş makroları veya ekran yansıtma yazılımı Linux'ta farklı çalışabilir veya henüz desteklenmeyebilir. Çift önyükleme kurulumu, Windows'u silmeden deneme yapmanızı sağlar; ancak disk alanı ve önyükleme düzeni planlaması gerekir.`,
            `Before moving to Linux check whether your device is on the Bazzite or SteamOS supported device list. Some features you used on Windows, such as a specific fan curve, button macros or screen projection software, may work differently or not yet be supported on Linux. A dual-boot installation lets you try without removing Windows, but requires disk space and boot layout planning.`
          )
        ]
      ),
      section(
        "steamos-bazzite",
        "layers",
        "SteamOS, Bazzite, ChimeraOS ve diğer handheld imajları",
        "SteamOS, Bazzite, ChimeraOS and other handheld images",
        [
          p(
            `SteamOS 3, Arch tabanlı, salt okunur kök dosya sistemi ve atomik güncellemeler kullanan bir işletim sistemidir. Steam Game Mode açılışta doğrudan konsol arayüzünü sunar, masaüstü moduna geçilebilir. Resmi SteamOS yalnızca Steam Deck'te tam desteklidir; diğer cihazlarda topluluk kurulumları kullanılır. Bazzite ise Fedora Atomic tabanlıdır ve Steam Deck dışındaki handheld'lerde çok daha geniş donanım desteği sunar. ChimeraOS daha hafif ve konsol odaklı bir alternatiftir.`,
            `SteamOS 3 is an Arch-based operating system using a read-only root filesystem and atomic updates. Steam Game Mode presents a console interface directly at boot and desktop mode can be entered. Official SteamOS is fully supported only on Steam Deck; community installations are used on other devices. Bazzite is based on Fedora Atomic and offers much broader hardware support on non-Steam Deck handhelds. ChimeraOS is a lighter console-focused alternative.`
          ),
          table(
            ["İmaj", "Taban", "Güncelleme", "Güçlü yön", "Dikkat"],
            ["Image", "Base", "Updates", "Strength", "Watch out for"],
            [
              ["SteamOS", "Arch", "Atomic imaj", "Steam Deck resmi desteği", "Diğer cihazlarda sınırlı destek"],
              ["Bazzite", "Fedora Atomic", "Atomic imaj", "Geniş cihaz desteği, ujust araçları", "Fedora ekosistemi farklılığı"],
              ["Bazzite Deck", "Fedora Atomic", "Atomic imaj", "Handheld ve Game Mode odaklı", "Bazı özel donanımlar"],
              ["ChimeraOS", "Arch", "Atomic imaj", "Konsol benzeri sade deneyim", "Masaüstü araçları sınırlı"],
              ["Windows + Bazzite", "Çift önyükleme", "Ayrı yönetim", "İki dünyanın da erişimi", "Disk ve önyükleme karmaşası"]
            ],
            [
              ["SteamOS", "Arch", "Atomic image", "Official Steam Deck support", "Limited support on other devices"],
              ["Bazzite", "Fedora Atomic", "Atomic image", "Broad device support, ujust tools", "Fedora ecosystem differences"],
              ["Bazzite Deck", "Fedora Atomic", "Atomic image", "Handheld and Game Mode focused", "Some special hardware"],
              ["ChimeraOS", "Arch", "Atomic image", "Console-like minimal experience", "Limited desktop tools"],
              ["Windows + Bazzite", "Dual boot", "Managed separately", "Access to both worlds", "Disk and boot complexity"]
            ]
          ),
          p(
            `Handheld'lerde uyku modu ve anında devam etme özelliği deneyimin en kritik parçasıdır. Bazı cihazlarda Linux'ta uyku modu Windows kadar düşük güç tüketmeyebilir veya uyandıktan sonra Wi-Fi, ses ya da denetleyici sorunları görülebilir. Kurulumdan sonra uyku ve uyanma davranışını mutlaka test edin; sorun varsa cihaz imajının sürüm notlarında bilinen bir düzeltme veya ayar olup olmadığını kontrol edin.`,
            `Suspend and instant resume are the most critical parts of the handheld experience. On some devices suspend on Linux may not consume as little power as Windows or Wi-Fi, audio or controller problems may appear after resume. After installation definitely test suspend and resume behaviour; if there is a problem check the device image's release notes for a known fix or setting.`
          )
        ]
      ),
      section(
        "install",
        "download",
        "Kurulum öncesi hazırlık, USB oluşturma ve çift önyükleme",
        "Pre-installation preparation, USB creation and dual boot",
        [
          p(
            `Kurulum için en az 16 GB'lık bir USB bellek, cihazın güncel BIOS/firmware sürümü ve önemli verilerinizin yedeği gerekir. Windows'u tamamen silmek istemiyorsanız önce Windows'ta disk yönetiminden ayrı bir bölüm ayırın ve BitLocker'ı askıya alın. Steam Deck'te SteamOS zaten kurulu olduğu için yeniden kurulum veya Bazzite denemesi için kurtarma USB'si gerekir.`,
            `Installation requires a USB drive of at least 16 GB, the device's current BIOS/firmware version and a backup of important data. If you do not want to remove Windows completely first create a separate partition in Windows Disk Management and suspend BitLocker. A Steam Deck already has SteamOS installed, so a recovery USB is needed for reinstalling or trying Bazzite.`
          ),
          code(
            "Kurulum medyası ve cihaz durumu kontrolü",
            "Installation media and device status check",
            `lsblk -o NAME,SIZE,TYPE,FSTYPE,MOUNTPOINTS
sudo fdisk -l /dev/sdX
ls -lh ~/Downloads/*.iso
sha256sum ~/Downloads/bazzite.iso
cat /etc/os-release
uname -r
rpm-ostree status 2>/dev/null | head -n 30
steamos-readonly status 2>/dev/null
fwupdmgr get-devices
sudo systemctl reboot --firmware-setup`,
            "lsblk çıktısında USB belleğin doğru aygıt adını bulun; yanlış aygıta yazmak disk verisini siler. İmaj yazma için balenaEtcher, Fedora Media Writer veya dd kullanılabilir. Kurulumdan önce BIOS'u güncellemek özellikle ROG Ally ve Legion Go'da uyku ve fan sorunlarını çözebilir. fwupdmgr bazı cihazlarda firmware güncellemesini Linux üzerinden destekler.",
            "Find the correct device name for the USB drive in lsblk output; writing to the wrong device erases disk data. Use balenaEtcher, Fedora Media Writer or dd to write the image. Updating BIOS before installation can resolve suspend and fan issues especially on ROG Ally and Legion Go. fwupdmgr supports firmware updates from Linux on some devices."
          ),
          p(
            `Kurulum sırasında Secure Boot'u devre dışı bırakmak veya Bazzite/SteamOS'un imzalı önyükleyicisini kullanmak gerekebilir. Çift önyükleme yapacaksanız Windows'un önyükleme bölümünü silmeyin ve önyükleme sırasını BIOS'tan istediğiniz zaman değiştirebileceğinizden emin olun. Kurulum sonrası ilk açılışta kullanıcı hesabı, zaman dilimi, Wi-Fi ve Steam girişi gibi temel ayarları tamamlayın.`,
            `During installation you may need to disable Secure Boot or use the signed bootloader of Bazzite/SteamOS. If you dual boot do not delete the Windows boot partition and make sure you can change boot order from BIOS whenever needed. On first boot after installation complete basic settings such as user account, timezone, Wi-Fi and Steam login.`
          )
        ]
      ),
      section(
        "steam-game-mode",
        "gamepad-2",
        "Steam Game Mode: oyun yükleme, Proton, denetleyici ve performans ayarları",
        "Steam Game Mode: installing games, Proton, controller and performance settings",
        [
          p(
            `Steam Game Mode, handheld cihazı bir oyun konsolu gibi kullanmayı sağlar. Oyunlar Steam kütüphanesinden yüklenir, Proton uyumluluk aracı Windows oyunlarını çalıştırır ve denetleyici girişi oyun bazında yapılandırılır. Steam Deck'te oyun uyumluluk rozetleri bilgi verir ancak diğer cihazlarda donanım farklı olduğu için rozetler garanti değildir. Oyun ayarlarında TDP, FSR, kare hızı sınırı ve gölge kalitesi gibi seçenekler pil ve performans dengesini belirler.`,
            `Steam Game Mode lets you use a handheld like a game console. Games are installed from the Steam library, Proton compatibility runs Windows games and controller input is configured per game. On Steam Deck compatibility badges give information, but on other devices the hardware differs so badges are not a guarantee. Settings such as TDP, FSR, frame rate limit and shadow quality determine the balance between battery and performance.`
          ),
          code(
            "Handheld performans ve güç durumu",
            "Handheld performance and power status",
            `mangohud --version
powerprofilesctl list
upower -d | head -n 40
cat /sys/class/power_supply/BAT0/capacity
cat /sys/class/power_supply/BAT0/power_now
cat /sys/class/power_supply/AC/online
ls /sys/class/hwmon
sensors
rpm-ostree status 2>/dev/null | head -n 20
ujust --help 2>/dev/null | head -n 40`,
            "TDP ayarı cihaza göre Steam arayüzünden, HHD veya Decky Loader eklentileriyle ya da güç profili araçlarıyla yapılabilir. Pil tüketimini watt cinsinden izlemek için power_now değerini kullanın. Yüksek TDP daha yüksek FPS sağlar ancak fan sesi, sıcaklık ve pil tüketimini artırır. Oyun başına 8-12 watt gibi düşük bir TDP birçok indie oyunda yeterlidir.",
            "TDP adjustment depends on the device and can be done from the Steam interface, HHD or Decky Loader plugins or power profile tools. Use the power_now value to monitor battery draw in watts. Higher TDP gives higher FPS but increases fan noise, temperature and battery consumption. A low TDP such as 8-12 watts is enough for many indie games."
          ),
          p(
            `Proton sürümü seçimi oyun uyumluluğunu doğrudan etkiler. Varsayılan Proton bazen yeni bir oyunda sorun çıkarırken Proton Experimental veya Proton GE daha iyi sonuç verebilir. Steam'de oyunun özelliklerinden Uyumluluk bölümünde sürüm seçilebilir. Denetleyici ayarlarında Steam Input etkinleştirildiğinde gamepad'i masaüstü fare/klavye gibi kullanmak veya oyun bazlı düzenler oluşturmak mümkündür.`,
            `Proton version choice directly affects game compatibility. The default Proton may cause problems in a new game while Proton Experimental or Proton GE can work better. In Steam select the version under Compatibility in the game's properties. With Steam Input enabled in controller settings you can use the gamepad as a desktop mouse/keyboard or create per-game layouts.`
          )
        ]
      ),
      section(
        "desktop-mode",
        "monitor",
        "Masaüstü modu: KDE Plasma, Flatpak, dosya yönetimi ve harici ekran",
        "Desktop mode: KDE Plasma, Flatpak, file management and external display",
        [
          p(
            `Masaüstü moduna geçtiğinizde KDE Plasma ile karşılaşırsınız. Bu ortamda Flatpak uygulamalar, dosya yöneticisi, terminal ve emülatörler çalıştırılabilir. Handheld ekranı küçük olduğu için ölçekleme, sanal klavye ve dokunmatik jest desteği önemlidir. Harici ekran bağlandığında çözünürlük ve yenileme hızı ayarlarını kontrol edin; bazı oyunlar harici ekranda daha yüksek performans gösterir ancak cihazın TDP sınırını aşmamak gerekir.`,
            `When you switch to desktop mode you meet KDE Plasma. In this environment Flatpak applications, file manager, terminal and emulators can be run. Because the handheld screen is small, scaling, virtual keyboard and touch gesture support matter. When connecting an external display check resolution and refresh rate settings; some games perform better on an external screen, but do not exceed the device's TDP limit.`
          ),
          code(
            "Masaüstü modu araç kontrolü",
            "Desktop mode tool check",
            `flatpak list --app | head -n 40
flatpak remote-ls flathub | head -n 20
flatpak install flathub org.libretro.RetroArch
flatpak install flathub com.moonlight_stream.Moonlight
flatpak install flathub dev.lizardbyte.app.Sunshine
lsblk -o NAME,SIZE,TYPE,FSTYPE,MOUNTPOINTS
df -h
free -h
kscreen --version 2>/dev/null
xrandr --query 2>/dev/null`,
            "Flatpak uygulamalar sistem dosyalarını değiştirmeden kurulur ve atomic imajlarda tercih edilir. RetroArch, Moonlight, Sunshine ve emülatörler Flatpak olarak kurulabilir. Harici ekran ayarları KDE Sistem Ayarları, Ekran ve Monitör bölümünden yapılandırılır. Disk alanı sınırlı olduğundan büyük oyunları harici SSD veya microSD karta taşımayı düşünün.",
            "Flatpak applications install without changing system files and are preferred on atomic images. RetroArch, Moonlight, Sunshine and emulators can be installed as Flatpak. External display settings are configured in KDE System Settings, Display and Monitor. Because disk space is limited consider moving large games to an external SSD or microSD card."
          )
        ]
      ),
      section(
        "emulation",
        "command",
        "Emülasyon: EmuDeck, RetroArch, ROM yönetimi ve yasal sınırlar",
        "Emulation: EmuDeck, RetroArch, ROM management and legal boundaries",
        [
          p(
            `Handheld cihazlar eski konsol oyunlarını emüle etmek için çok uygundur. EmuDeck, birden fazla emülatörü ve Steam entegrasyonunu otomatik yapılandıran popüler bir araçtır. RetroArch ise tek arayüzde birçok sistem çekirdeğini çalıştırır. Yalnızca yasal olarak kullanma hakkına sahip olduğunuz ROM'ları ve BIOS dosyalarını kullanın; kopya oyun indirmek telif hakkı ihlalidir.`,
            `Handheld devices are well suited to emulating older console games. EmuDeck is a popular tool that automatically configures multiple emulators and Steam integration. RetroArch runs many system cores in one interface. Use only ROMs and BIOS files you legally have the right to use; downloading pirated games violates copyright.`
          ),
          table(
            ["Sistem", "Çekirdek veya emülatör", "BIOS ihtiyacı", "Not"],
            ["System", "Core or emulator", "BIOS need", "Note"],
            [
              ["Nintendo DS", "melonDS", "Opsiyonel", "Dokunmatik ekran avantajı"],
              ["Game Boy Advance", "mGBA", "Yok", "Hafif ve doğru"],
              ["SNES", "bsnes", "Yok", "Yüksek doğruluk"],
              ["PlayStation 1", "DuckStation", "Gerekli", "Yasal BIOS kopyası"],
              ["Nintendo 64", "Mupen64Plus", "Yok", "Bazı oyunlar ayar ister"],
              ["PSP", "PPSSPP", "Yok", "Yüksek çözünürlük desteği"],
              ["Dreamcast", "Flycast", "Gerekli", "Yasal BIOS kopyası"]
            ],
            [
              ["Nintendo DS", "melonDS", "Optional", "Touchscreen advantage"],
              ["Game Boy Advance", "mGBA", "No", "Lightweight and accurate"],
              ["SNES", "bsnes", "No", "High accuracy"],
              ["PlayStation 1", "DuckStation", "Required", "Legal BIOS copy"],
              ["Nintendo 64", "Mupen64Plus", "No", "Some games need settings"],
              ["PSP", "PPSSPP", "No", "High resolution support"],
              ["Dreamcast", "Flycast", "Required", "Legal BIOS copy"]
            ]
          ),
          code(
            "RetroArch ve emülasyon dizinleri",
            "RetroArch and emulation directories",
            `flatpak run org.libretro.RetroArch --version
ls -la ~/Emulation 2>/dev/null
ls -la ~/Emulation/roms 2>/dev/null
ls -la ~/Emulation/bios 2>/dev/null
du -sh ~/Emulation 2>/dev/null
find ~/Emulation -maxdepth 2 -type d 2>/dev/null | head -n 40
flatpak list | grep -i -E "retroarch|emudeck|ppsspp|duckstation"`,
            "EmuDeck kurulumu kendi dizin yapısını oluşturur; ROM'ları ve BIOS dosyalarını doğru alt klasörlere yerleştirmek gerekir. Steam ROM Manager ile oyunları Steam kütüphanesine ekleyerek Game Mode'dan başlatabilirsiniz. MicroSD kart kullanıyorsanız okuma hızı düşük kartlarda yükleme süreleri uzayabilir. Kaydetme dosyalarını düzenli olarak yedekleyin.",
            "EmuDeck setup creates its own directory structure; ROMs and BIOS files must be placed in the correct subfolders. With Steam ROM Manager you can add games to the Steam library and launch them from Game Mode. If using a microSD card slow cards may increase loading times. Back up save files regularly."
          )
        ]
      ),
      section(
        "game-streaming",
        "wifi",
        "Oyun yayını: Moonlight, Sunshine, Chiaki ve ağ optimizasyonu",
        "Game streaming: Moonlight, Sunshine, Chiaki and network optimisation",
        [
          p(
            `Elinizdeki güçlü bir masaüstü bilgisayar varsa handheld cihazı yayın alıcısı olarak kullanabilirsiniz. Sunshine sunucu tarafında oyunu yakalayıp kodlar, Moonlight istemcisi handheld'de görüntüyü oynatır. PlayStation oyunları için Chiaki kullanılabilir. Yayın kalitesi büyük ölçüde Wi-Fi bağlantısına bağlıdır; 5 GHz veya 6 GHz ağ, düşük gecikmeli router ve mümkünse kablolu sunucu bağlantısı gerekir.`,
            `If you have a powerful desktop computer you can use the handheld as a streaming receiver. Sunshine on the server side captures and encodes the game, Moonlight on the handheld plays the video. Chiaki can be used for PlayStation games. Streaming quality depends heavily on Wi-Fi; a 5 GHz or 6 GHz network, a low latency router and preferably a wired server connection are required.`
          ),
          code(
            "Yayın istemcisi ve sunucusu kurulumu",
            "Streaming client and server setup",
            `flatpak install flathub com.moonlight_stream.Moonlight
flatpak install flathub dev.lizardbyte.app.Sunshine
flatpak run com.moonlight_stream.Moonlight --version
flatpak run dev.lizardbyte.app.Sunshine --version
iw dev
nmcli device wifi list
ping -c 5 192.168.1.10
iperf3 -c 192.168.1.10 -t 10`,
            "Sunucuda Sunshine kurulup web arayüzünden eşleştirme yapılır; istemcide Moonlight sunucuyu bulup PIN ile eşleşir. Bit hızını 10-20 Mbps arasında başlatıp ağ kalitesine göre artırın. Kablosuz bağlantıda gecikmeyi artıran arka plan indirmelerini kapatın. Harici denetleyici kullanıyorsanız Bluetooth gecikmesini hesaba katın.",
            "Install Sunshine on the server and pair from its web interface; on the client Moonlight finds the server and pairs with a PIN. Start bitrate at 10-20 Mbps and increase according to network quality. Close background downloads that increase latency on wireless. If using an external controller account for Bluetooth latency."
          )
        ]
      ),
      section(
        "performance-battery",
        "zap",
        "TDP, fan, pil sağlığı ve termal yönetim",
        "TDP, fan, battery health and thermal management",
        [
          p(
            `Handheld cihazlarda pil ömrü ve performans doğrudan TDP ayarına bağlıdır. Yüksek TDP daha yüksek FPS sağlar ancak pil tüketimi ve sıcaklık artar. Oyunun ihtiyacından yüksek TDP kullanmak sadece pili tüketir. Fan eğrisini kullanıcıya göre ayarlamak, gereksiz gürültüyü azaltırken sıcaklığı kontrol altında tutar. Uzun oyun oturumlarında cihazı şarjda oynamak pil sağlığını etkileyebilir; mümkünse şarj sınırı özelliklerini kullanın.`,
            `On handheld devices battery life and performance depend directly on the TDP setting. Higher TDP gives higher FPS but increases battery consumption and temperature. Using a higher TDP than the game needs only drains the battery. Adjusting the fan curve to the user reduces unnecessary noise while keeping temperature under control. Playing while charging in long sessions can affect battery health; use charge limit features where possible.`
          ),
          code(
            "Pil ve sıcaklık izleme",
            "Battery and temperature monitoring",
            `upower -i /org/freedesktop/UPower/devices/battery_BAT0 | head -n 40
cat /sys/class/power_supply/BAT0/capacity
cat /sys/class/power_supply/BAT0/power_now
cat /sys/class/power_supply/BAT0/charge_full
cat /sys/class/power_supply/BAT0/charge_full_design
sensors
watch -n 2 sensors
powerprofilesctl get
mangohud --version`,
            "power_now değeri mikrowatt cinsindendir; 12000000 değeri 12 watt tüketim demektir. charge_full / charge_full_design oranı pil sağlığını gösterir. Kapalı alanda veya yatakta uzun süre oynarken cihazın hava girişlerini kapatmayın. Cihazın fan ve ısı borusu bakımını yapılamıyorsa TDP ve grafik ayarlarını düşürerek sıcaklığı kontrol edin.",
            "power_now is in microwatts; a value of 12000000 means 12 watts of consumption. The ratio charge_full / charge_full_design shows battery health. Do not block air vents during long sessions in enclosed spaces or in bed. If fan and heat pipe maintenance cannot be done control temperature by lowering TDP and graphics settings."
          )
        ]
      ),
      section(
        "troubleshooting",
        "alert-circle",
        "Sorun giderme: açılmıyor, Wi-Fi yok, uyku sorunu, denetleyici çalışmıyor",
        "Troubleshooting: does not boot, no Wi-Fi, suspend issue, controller not working",
        [
          p(
            `Handheld sorunlarında ilk adım cihazın desteklenen imaj sürümünde olup olmadığını kontrol etmektir. BIOS güncellemesi, imaj güncellemesi ve cihaz özelindeki bilinen sorunlar çoğu zaman sürüm notlarında belirtilir. Wi-Fi veya Bluetooth çalışmıyorsa sürücü firmware'inin kurulu olduğundan emin olun. Denetleyici algılanmıyorsa Steam Input ayarlarını, cihaz destek paketini ve çekirdek günlüklerini inceleyin.`,
            `The first step in handheld problems is checking whether the device is on a supported image version. BIOS update, image update and known device-specific issues are usually mentioned in release notes. If Wi-Fi or Bluetooth does not work make sure driver firmware is installed. If the controller is not detected inspect Steam Input settings, the device support package and kernel logs.`
          ),
          table(
            ["Belirti", "Olası neden", "Çözüm"],
            ["Symptom", "Likely cause", "Fix"],
            [
              ["Cihaz açılmıyor", "Önyükleme sırası veya bozuk imaj", "BIOS, kurtarma USB, yeniden yazma"],
              ["Wi-Fi yok", "Firmware eksik veya sürücü hatası", "Güncelleme, dmesg, imaj sürümü"],
              ["Uyku sonrası ses yok", "Ses sürücüsü uyandırma hatası", "Günlük inceleme, imaj güncelleme, servis yeniden başlatma"],
              ["Denetleyici çalışmıyor", "Steam Input veya destek paketi", "Steam ayarları, cihaz eklentisi"],
              ["Fan sürekli yüksek", "TDP yüksek veya fan eğrisi", "TDP düşürme, fan profili"],
              ["Pil hızlı bitiyor", "Arka plan, yüksek TDP, uyku hatası", "power_now izleme, TDP, uyku testi"],
              ["Harici ekran yok", "USB-C dock veya sürücü", "Farklı kablo, ekran ayarı, çekirdek"],
              ["Oyun açılmıyor", "Proton uyumsuzluğu", "Proton sürümü, dosya doğrulama"]
            ],
            [
              ["Device does not boot", "Boot order or corrupt image", "BIOS, recovery USB, rewrite"],
              ["No Wi-Fi", "Missing firmware or driver bug", "Update, dmesg, image version"],
              ["No audio after suspend", "Audio driver resume bug", "Inspect logs, update image, restart service"],
              ["Controller not working", "Steam Input or support package", "Steam settings, device plugin"],
              ["Fan always loud", "High TDP or fan curve", "Lower TDP, fan profile"],
              ["Battery drains fast", "Background, high TDP, suspend bug", "Monitor power_now, TDP, suspend test"],
              ["External display missing", "USB-C dock or driver", "Different cable, display settings, kernel"],
              ["Game does not start", "Proton incompatibility", "Proton version, verify files"]
            ]
          ),
          code(
            "Handheld tanılama komutları",
            "Handheld diagnostic commands",
            `journalctl -b -p err --no-pager | tail -n 50
journalctl -b -k | grep -i -E "wifi|iwlwifi|btusb|amdgpu|audio|snd" | tail -n 50
dmesg --ctime | grep -i -E "error|fail|firmware" | tail -n 50
lsusb
lspci -k | head -n 60
systemctl --failed --no-pager
rpm-ostree status 2>/dev/null | head -n 30
steamos-readonly status 2>/dev/null
cat /etc/os-release`,
            "Çekirdek günlükleri donanım ve sürücü hatalarını gösterir. systemctl --failed başarısız servisleri listeler. Atomic sistemlerde rpm-ostree status mevcut ve önceki dağıtımı gösterir; sorun son güncellemeden sonra başladıysa önceki sürüme dönmek mümkündür. Bu çıktıları cihaz forumlarında paylaşırken seri numarası ve kişisel bilgileri temizleyin.",
            "Kernel logs show hardware and driver errors. systemctl --failed lists failed services. On atomic systems rpm-ostree status shows current and previous deployments; if the problem started after the last update rolling back is possible. Remove serial numbers and personal information before sharing these outputs in device forums."
          )
        ]
      ),
      section(
        "checklist",
        "check",
        "Uygulama kontrol listesi",
        "Implementation checklist",
        [
          checklist([
            ["Cihazımın Bazzite veya SteamOS destek listesinde olduğunu doğruladım", "I verified my device is on the Bazzite or SteamOS supported list"],
            ["BIOS/firmware güncellemesini ve önemli veri yedeğini tamamladım", "I completed BIOS/firmware update and backed up important data"],
            ["Kurulum USB'sini doğru aygıta yazdım ve imajı doğruladım", "I wrote the installation USB to the correct device and verified the image"],
            ["Çift önyükleme planlıyorsam Windows bölümlerini korudum", "If planning dual boot I preserved Windows partitions"],
            ["Steam Game Mode, Proton ve denetleyici ayarlarını test ettim", "I tested Steam Game Mode, Proton and controller settings"],
            ["TDP, FSR, kare hızı sınırı ve fan profilini oyun bazında ayarladım", "I adjusted TDP, FSR, frame rate limit and fan profile per game"],
            ["Masaüstü modunda Flatpak araçları ve harici ekranı test ettim", "I tested Flatpak tools and an external display in desktop mode"],
            ["Emülasyon için yalnızca yasal ROM ve BIOS kullandım", "I used only legal ROMs and BIOS files for emulation"],
            ["Uyku ve uyanma sonrası pil, Wi-Fi, ses ve denetleyici davranışını test ettim", "I tested battery, Wi-Fi, audio and controller behaviour after suspend and resume"],
            ["Sorun giderme ve önceki imaja dönüş adımlarını belgeledim", "I documented troubleshooting and rollback to the previous image"]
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
            `Aşağıdaki iki ana video konuyu iki dilde ele alır: ilki İngilizce olarak handheld PC'ye Bazzite kurulumunu gösterir; ikincisi Türkçe olarak Steam Deck el konsolunun kurulumunu ve kullanımını anlatır. Ek videolar İngilizce olarak ROG Ally ve Legion Go'da SteamOS/Bazzite deneyimini, Türkçe olarak PC'ye Bazzite kurulumunu ve testini ele alır.`,
            `The two main videos cover the topic in two languages: the first shows installing Bazzite on a handheld PC in English; the second covers setting up and using the Steam Deck handheld console in Turkish. The extras cover SteamOS/Bazzite on ROG Ally and Legion Go in English and installing and testing Bazzite on a PC in Turkish.`
          ),
          videos("", "", "", "", [
            video(
              "jGAInLzu-es",
              "Turn Your Handheld Gaming PC Into A Steam Deck With Bazzite Linux! Installation Guide",
              "Turn Your Handheld Gaming PC Into A Steam Deck With Bazzite Linux! Installation Guide",
              "ETA PRIME (İngilizce)",
              "ETA PRIME (English)",
              "Bir handheld oyun bilgisayarına Bazzite Linux kurulumunu ve Steam Deck benzeri deneyimi adım adım gösterir.",
              "Shows installing Bazzite Linux on a handheld gaming PC and the Steam Deck-like experience step by step."
            ),
            video(
              "RsLS3bN5ouY",
              "STEAM DECK EL KONSOLU - Kutu Açılımı, Kurulum, Türkçe Arayüz, Oyun İndirme, Gameplay, Masaüstü Mod",
              "STEAM DECK EL KONSOLU - Kutu Açılımı, Kurulum, Türkçe Arayüz, Oyun İndirme, Gameplay, Masaüstü Mod",
              "Volkan Sel (Türkçe)",
              "Volkan Sel (Turkish)",
              "Steam Deck'in kutu açılımını, ilk kurulumunu, Türkçe arayüzünü, oyun yüklemeyi ve masaüstü modunu Türkçe gösterir.",
              "Shows the Steam Deck unboxing, first setup, Turkish interface, game installation and desktop mode in Turkish."
            )
          ]),
          videos(
            "Ek videolar",
            "Extra videos",
            `İki ek kaynak: ilki İngilizce olarak ROG Ally ve Legion Go'da SteamOS ve Bazzite deneyimini pil testleriyle karşılaştırır; ikincisi Türkçe olarak bir PC'ye Bazzite kurulumunu ve testini gösterir.`,
            `Two extras: the first compares SteamOS and Bazzite on ROG Ally and Legion Go with battery tests in English; the second demonstrates installing and testing Bazzite on a PC in Turkish.`,
            [
              video(
                "MwrtofglPLk",
                "SteamOS is AMAZING on Rog Ally and Legion Go. BazziteOS battery test, Benchmarks, etc...",
                "SteamOS is AMAZING on Rog Ally and Legion Go. BazziteOS battery test, Benchmarks, etc...",
                "Cyber Dopamine (İngilizce)",
                "Cyber Dopamine (English)",
                "ROG Ally ve Legion Go üzerinde SteamOS ve Bazzite deneyimini, pil testlerini ve performansı karşılaştırır.",
                "Compares SteamOS and Bazzite experience, battery tests and performance on ROG Ally and Legion Go."
              ),
              video(
                "4YmeSB9rDlo",
                "PC'YE BAZZITE - STEAM OS YÜKLEYİP TEST ETTİM",
                "PC'YE BAZZITE - STEAM OS YÜKLEYİP TEST ETTİM",
                "Scroll.com.tr (Türkçe)",
                "Scroll.com.tr (Turkish)",
                "Bir bilgisayara Bazzite kurulumunu ve oyun performansı testlerini Türkçe olarak gösterir.",
                "Shows installing Bazzite on a computer and gaming performance tests in Turkish."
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
            `Aşağıdaki sekiz resmî kaynak Steam Deck, SteamOS, Bazzite, ChimeraOS, EmuDeck, Moonlight, Sunshine ve Proton konusunda birincil başvuru noktalarıdır. Cihazınıza özel uyumluluğu ve sürüm farklarını kendi ortamınızda doğrulayın.`,
            `The eight official resources below are primary references for Steam Deck, SteamOS, Bazzite, ChimeraOS, EmuDeck, Moonlight, Sunshine and Proton. Verify device-specific compatibility and version differences in your own environment.`
          ),
          links("", "", [
            ext("https://www.steamdeck.com/", "Steam Deck", "Steam Deck resmî ürün sayfası, özellikler ve destek bağlantıları.", "Official Steam Deck product page, specifications and support links."),
            ext("https://bazzite.gg/", "Bazzite", "Handheld ve oyun odaklı Fedora Atomic tabanlı imajın resmî sitesi.", "Official site of the handheld and gaming focused Fedora Atomic based image."),
            ext("https://docs.bazzite.gg/", "Bazzite Documentation", "Bazzite kurulumu, cihaz destekleri, ujust araçları ve sorun giderme.", "Bazzite installation, device support, ujust tools and troubleshooting."),
            ext("https://github.com/ublue-os/bazzite", "Bazzite Repository", "Bazzite kaynak kodu, sürüm notları ve sorun takibi.", "Bazzite source code, release notes and issue tracker."),
            ext("https://chimeraos.org/", "ChimeraOS", "Konsol benzeri oyun deneyimi sunan handheld işletim sistemi.", "Handheld operating system offering a console-like gaming experience."),
            ext("https://www.emudeck.com/", "EmuDeck", "Emülatör kurulumu ve Steam entegrasyonu için resmî araç.", "Official tool for emulator setup and Steam integration."),
            ext("https://moonlight-stream.org/", "Moonlight", "Oyun yayını için açık kaynak istemci.", "Open-source client for game streaming."),
            ext("https://github.com/LizardByte/Sunshine", "Sunshine", "Oyun yayını için açık kaynak sunucu.", "Open-source server for game streaming.")
          ])
        ]
      )
    ]
  };

  LP.data.addArticles([guideHandheld]);

})();
