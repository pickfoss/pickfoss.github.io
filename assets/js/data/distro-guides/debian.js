(function () {
  "use strict";

  var D = LP.data.dg;
  var L = D.L;

  LP.data.addDistroGuides([
    {
      id: "pardus",
      level: L("Kolay", "Easy"),
      time: L("25–40 dakika", "25–40 minutes"),
      disk: L("25 GB+", "25 GB+"),
      ram: L("2 GB+ (masaüstü için 4 GB+)", "2 GB+ (4 GB+ for desktop)"),
      method: L("Pardus Kurulum (Calamares tabanlı grafik kurucu)", "Pardus Installer (Calamares-based graphical installer)"),
      summary: L(
        "Pardus'u Calamares tabanlı Pardus Kurulum ile kurun; Xfce veya GNOME masaüstü seçimi, disk bölümlendirme, APT ve Flatpak, ekran kartı sürücüleri, Pardus yazılım merkezi ve kurulum sonrası adımlar.",
        "Install Pardus with the Calamares-based Pardus Installer; covers Xfce or GNOME desktop choice, disk partitioning, APT and Flatpak, graphics drivers, the Pardus software centre and post-install steps."
      ),
      secureBoot: L(
        "Pardus imajı Secure Boot ile imzasız açılabilir; açılmazsa BIOS/UEFI'de Secure Boot'u geçici olarak kapatın.",
        "The Pardus image may not boot with Secure Boot enabled; temporarily disable Secure Boot in BIOS/UEFI if it fails."
      ),
      iso: {
        page: "https://www.pardus.org.tr/indir/",
        name: "pardus-*-xfce-amd64.iso",
        verify: L(
          "İndirme sayfasındaki SHA-256 özetiyle imajı doğrulayın. Xfce sürümü hafif sistemler için, GNOME sürümü farklı bir masaüstü deneyimi için indirilebilir.",
          "Verify the image against the SHA-256 digest on the download page. The Xfce edition suits lighter systems; a GNOME edition is available for a different desktop experience."
        )
      },
      installer: {
        kind: "calamares",
        intro: L(
          "Pardus, Calamares tabanlı Pardus Kurulum aracıyla gelir. Kurucu Türkçe arayüz ve Türkçe klavye seçenekleriyle gelir; disk bölümlendirme, kullanıcı ve önyükleyici adımlarını içerir.",
          "Pardus ships with the Calamares-based Pardus Installer. The installer includes partitioning, user and bootloader steps with Turkish language and keyboard options."
        ),
        extra: [
          L("Dil ekranında Türkçe, klavye düzeninde Türkçe Q seçeneğini işaretleyin.", "Select Turkish on the language screen and Turkish Q for the keyboard layout."),
          L("Kurulum türünde 'Diski sil ve Pardus kur' seçeneği temiz kurulum içindir; çift önyükleme için manuel bölümlendirmeyi kullanın.", "On installation type 'Erase disk and install Pardus' is for a clean install; use manual partitioning for dual-boot."),
          L("Kurulum sonrası Pardus Yazılım Merkezi'nden uygulama kurabilir, Pardus Güncelleyici ile güncellemeleri yönetebilirsiniz.", "After installation use the Pardus Software Centre for apps and the Pardus Updater for updates.")
        ],
        blocks: [
          D.code("İlk güncelleme", "First update", "sudo apt update && sudo apt upgrade", "Türkiye'deki Pardus aynaları varsayılan gelir.", "Pardus mirrors in Türkiye are configured by default."),
          D.code("Flatpak", "Flatpak", "sudo apt install flatpak\nflatpak remote-add --if-not-exists flathub https://flathub.org/repo/flathub.flatpakrepo", "Flathub uygulamaları Pardus Yazılım Merkezi üzerinden de eklenebilir.", "Flathub can also be added from the Pardus Software Centre.")
        ]
      },
      drivers: {
        intro: L(
          "Pardus, Debian tabanlı olduğu için APT sürücü paketlerini kullanır. Ekran kartı, Wi-Fi ve yazıcı sürücüleri Pardus depolarından veya üretici talimatlarıyla kurulur.",
          "As a Debian-based distribution Pardus uses APT driver packages. Graphics, Wi-Fi and printer drivers come from Pardus repositories or vendor instructions."
        ),
        rows: [
          { label: L("NVIDIA", "NVIDIA"), cmd: "sudo apt update\nsudo apt install nvidia-driver", note: L("Kurulumdan sonra yeniden başlatın. Pardus'un sürücü aracı varsa önce onu deneyin.", "Reboot after installation. Try Pardus's driver tool first if your edition provides one.") },
          { label: L("AMD / Intel", "AMD / Intel"), cmd: "sudo apt install firmware-amd-graphics firmware-iwlwifi mesa-va-drivers", note: L("Firmware paketleri için non-free-firmware deposu etkin olmalıdır.", "The non-free-firmware repository must be enabled for firmware packages.") },
          { label: L("Bluetooth", "Bluetooth"), cmd: "sudo apt install blueman\nsudo systemctl enable --now bluetooth", note: L("Kulaklık ve kumandaları blueman üzerinden eşleştirin.", "Pair headsets and controllers through blueman.") },
          { label: L("Yazıcı", "Printing"), cmd: "sudo apt install cups printer-driver-all system-config-printer\nsudo systemctl enable --now cups", note: L("Yazıcıları Pardus ayarlarından veya system-config-printer ile ekleyin.", "Add printers from Pardus settings or system-config-printer.") }
        ]
      },
      desktop: {
        intro: L(
          "Pardus varsayılan olarak Xfce masaüstüyle gelir; GNOME sürümü de indirilebilir. Xfce hafif ve kararlıdır, eski donanımda iyi çalışır.",
          "Pardus defaults to the Xfce desktop; a GNOME edition is also available. Xfce is light and stable and works well on old hardware."
        ),
        blocks: [
          D.callout("tip", "Pardus araçları", "Pardus tools", "Pardus Yazılım Merkezi, Pardus Güncelleyici ve Pardus ayar araçları Türkçe arayüzle gelir. Ek masaüstü ortamı kurmak yerine mevcut Xfce oturumunu özelleştirmeniz önerilir.", "The Pardus Software Centre, Updater and settings tools come with a Turkish interface. Customising the existing Xfce session is recommended over adding another desktop.")
        ]
      },
      pkg: "apt",
      pkgExtras: [
        { label: L("Pardus güncelleyici", "Pardus updater"), cmd: "sudo apt update && sudo apt full-upgrade", note: L("Grafik arayüzde Pardus Güncelleyici'yi kullanabilirsiniz.", "You can use the graphical Pardus Updater.") },
        { label: L("Flatpak", "Flatpak"), cmd: "sudo apt install flatpak\nflatpak remote-add --if-not-exists flathub https://flathub.org/repo/flathub.flatpakrepo", note: L("Dağıtımdan bağımsız masaüstü uygulamaları.", "Distribution-independent desktop applications.") }
      ],
      apps: ["firefox", "libreoffice", "vlc", "gimp", "keepassxc", "thunderbird", "vscodium", "transmission"],
      post: [
        L("Pardus Güncelleyici'yi düzenli açıp güncellemeleri yükleyin.", "Open the Pardus Updater regularly and install updates."),
        L("Türkçe klavye ve saat dilimini Pardus ayarlarından doğrulayın.", "Verify the Turkish keyboard and timezone in Pardus settings.")
      ],
      problems: [
        { title: L("USB Secure Boot ile açılmıyor", "USB does not boot with Secure Boot"), text: L("BIOS'ta Secure Boot'u geçici olarak kapatın ve USB'yi UEFI girişinden başlatın. Kurulumdan sonra isterseniz yeniden açabilirsiniz.", "Temporarily disable Secure Boot in BIOS and boot the USB from the UEFI entry. You can re-enable it after installation.") },
        { title: L("Kurulumda Wi-Fi görünmüyor", "Wi-Fi not visible during setup"), text: L("Kablolu bağlantıyla kurulumu tamamlayıp firmware-iwlwifi veya uygun firmware paketini kurun. Bazı Broadcom kartları için firmware-brcm80211 gerekir.", "Complete the install with Ethernet and then install firmware-iwlwifi or the matching firmware package. Some Broadcom cards need firmware-brcm80211.") }
      ],
      docs: [
        { label: L("Pardus resmî site", "Pardus official site"), href: "https://www.pardus.org.tr/", text: L("İndirme, belgeler ve destek.", "Downloads, documentation and support.") },
        { label: L("Pardus belgeleri", "Pardus documentation"), href: "https://www.pardus.org.tr/belgeler/", text: L("Kurulum ve kullanım kılavuzları.", "Installation and user guides.") }
      ]
    },
    {
      id: "ubuntu",
      level: L("Kolay", "Easy"),
      time: L("20–35 dakika", "20–35 minutes"),
      disk: L("25 GB+ (LTS sürümleri için 30 GB+)", "25 GB+ (30 GB+ for LTS releases)"),
      ram: L("4 GB+", "4 GB+"),
      method: L("Ubuntu masaüstü kurucusu", "Ubuntu desktop installer"),
      summary: L(
        "Ubuntu masaüstünü resmî kurucuyla kurun; dil ve klavye, üçüncü taraf sürücüler, LVM ve LUKS şifreleme, hesap oluşturma, apt ve snap, NVIDIA sürücüleri, Flatpak ve kurulum sonrası ipuçları.",
        "Install Ubuntu desktop with the official installer; covers language and keyboard, third-party drivers, LVM and LUKS encryption, account setup, apt and snap, NVIDIA drivers, Flatpak and post-install tips."
      ),
      secureBoot: L(
        "Ubuntu imajları imzalıdır; Secure Boot açıkken kurulum yapılabilir. Üçüncü taraf NVIDIA sürücüleri için MOK parolası istenebilir.",
        "Ubuntu images are signed; installation works with Secure Boot enabled. Third-party NVIDIA drivers may ask for a MOK password."
      ),
      iso: {
        page: "https://ubuntu.com/download/desktop",
        name: "ubuntu-*-desktop-amd64.iso",
        verify: L(
          "SHA256SUMS dosyasıyla sha256sum -c kullanın ve imajın GPG imzasını doğrulayın. Günlük kullanım için LTS sürümünü tercih edin; destek süresi daha uzundur.",
          "Use sha256sum -c with the SHA256SUMS file and verify the image's GPG signature. Prefer the LTS release for daily use; it is supported longer."
        )
      },
      boot: L(
        "Açılış menüsünde 'Try or Install Ubuntu' seçeneğini seçin; güvenli önyükleme açıksa menüde ek doğrulama görünebilir.",
        "Choose 'Try or Install Ubuntu' in the boot menu; extra verification may appear when Secure Boot is enabled."
      ),
      installer: {
        kind: "ubuntu",
        intro: L(
          "Ubuntu'nun güncel masaüstü kurucusu tek ekranda ilerleyen modern bir sihirbazdır. Kurulum sırasında disk şifreleme ve üçüncü taraf sürücüler gibi seçenekleri görebilirsiniz.",
          "Ubuntu's current desktop installer is a modern wizard that advances screen by screen. During setup you can choose options such as disk encryption and third-party drivers."
        ),
        extra: [
          L("Kurulum türünde LVM ve tam disk şifrelemesi (LUKS) seçeneklerini isterseniz 'Advanced features' altından etkinleştirin.", "Enable LVM and full-disk encryption (LUKS) under 'Advanced features' if you want them."),
          L("Kurulum sırasında güncellemeleri indirmek için ağ bağlantısını açık tutun.", "Keep the network connected to download updates during setup.")
        ],
        blocks: [
          D.code("İlk güncelleme", "First update", "sudo apt update && sudo apt upgrade", "Snap uygulamaları için: sudo snap refresh.", "For snap applications: sudo snap refresh."),
          D.code("Flatpak", "Flatpak", "sudo apt install flatpak\nflatpak remote-add --if-not-exists flathub https://flathub.org/repo/flathub.flatpakrepo", "Ubuntu'da Flatpak varsayılan gelmez; Flathub'ı bu komutlarla ekleyebilirsiniz.", "Flatpak is not preinstalled on Ubuntu; add Flathub with these commands.")
        ]
      },
      drivers: {
        intro: L(
          "Ubuntu, ekran kartı sürücülerini algılamak için ubuntu-drivers aracını sağlar. NVIDIA kartlarda önerilen sürücüyü tek komutla kurabilirsiniz.",
          "Ubuntu provides the ubuntu-drivers tool to detect GPU drivers. On NVIDIA cards you can install the recommended driver with one command."
        ),
        rows: [
          { label: L("NVIDIA (önerilen)", "NVIDIA (recommended)"), cmd: "sudo ubuntu-drivers list\nsudo ubuntu-drivers install", note: L("Kurulum MOK parolası isterse koyduğunuz parolayı yeniden başlatmada girin. Secure Boot'ta sorun olursa kapatın.", "If setup asks for a MOK password enter it on reboot. Disable Secure Boot if it causes problems.") },
          { label: L("AMD / Intel", "AMD / Intel"), cmd: "sudo apt install mesa-va-drivers mesa-vulkan-drivers", note: L("Sürücüler genellikle kurulu gelir; Vulkan paketleri oyun için gerekir.", "Drivers are usually installed; Vulkan packages are needed for gaming.") },
          { label: L("Codec'ler", "Codecs"), cmd: "sudo apt install ubuntu-restricted-extras", note: L("Multimedya codec'leri ve Microsoft yazı tipleri için lisans onayı istenir.", "Licence confirmation is requested for multimedia codecs and Microsoft fonts.") },
          { label: L("Bluetooth", "Bluetooth"), cmd: "sudo systemctl enable --now bluetooth", note: L("Aygıtları Ayarlar > Bluetooth'tan eşleştirin.", "Pair devices from Settings > Bluetooth.") },
          { label: L("Yazıcı", "Printing"), cmd: "sudo systemctl enable --now cups", note: L("Sürücüsüz yazıcılar otomatik algılanır; sürücü gerekiyorsa üreticinin PPD dosyasını ekleyin.", "Driverless printers are auto-detected; add the vendor PPD if a driver is needed.") }
        ]
      },
      desktop: {
        intro: L(
          "Ubuntu GNOME masaüstüyle gelir. Kubuntu, Xubuntu, Lubuntu ve Ubuntu MATE gibi resmî tatlar farklı masaüstleri sunar; mevcut sisteme masaüstü eklemek mümkündür.",
          "Ubuntu ships with GNOME. Official flavours such as Kubuntu, Xubuntu, Lubuntu and Ubuntu MATE offer other desktops; adding a desktop to an existing install is possible."
        ),
        rows: [
          { label: L("KDE Plasma (Kubuntu)", "KDE Plasma (Kubuntu)"), cmd: "sudo apt install kubuntu-desktop", note: L("Kurulum sırasında görüntü yöneticisi seçimi sorulabilir; sddm seçin.", "During installation you may be asked to pick a display manager; choose sddm.") },
          { label: L("Xfce (Xubuntu)", "Xfce (Xubuntu)"), cmd: "sudo apt install xubuntu-desktop", note: L("Hafif sistemler için uygundur.", "Suitable for lighter systems.") },
          { label: L("LXQt (Lubuntu)", "LXQt (Lubuntu)"), cmd: "sudo apt install lubuntu-desktop", note: L("En düşük kaynak kullanımını hedefler.", "Targets the lowest resource usage.") }
        ]
      },
      pkg: "apt",
      pkgExtras: [
        { label: L("Snap güncelleme", "Snap refresh"), cmd: "sudo snap refresh", note: L("Ubuntu'da Snap uygulamalarını günceller.", "Updates snap applications on Ubuntu.") },
        { label: L("PPA ekleme", "Add a PPA"), cmd: "sudo add-apt-repository ppa:<sahip>/<ppa>", note: L("Yalnızca güvendiğiniz PPA'ları ekleyin; software-properties-common paketi gerekir.", "Only add PPAs you trust; the software-properties-common package is required.") }
      ],
      apps: ["firefox", "libreoffice", "vlc", "gimp", "keepassxc", "thunderbird", "vscodium", "transmission"],
      post: [
        L("sudo apt update && sudo apt upgrade ve sudo snap refresh komutlarını düzenli çalıştırın.", "Run sudo apt update && sudo apt upgrade and sudo snap refresh regularly."),
        L("Advantage araçlarıyla kurumsal destek ve canlı yama yönetimini inceleyebilirsiniz: sudo pro status.", "With Advantage tools you can review enterprise support and livepatch status: sudo pro status.")
      ],
      problems: [
        { title: L("NVIDIA sürücüsünden sonra oturum açılmıyor", "Cannot log in after NVIDIA driver install"), text: L("GRUB'da önceki çekirdekle veya nomodeset ile açın; sudo ubuntu-drivers install komutunu tekrar çalıştırın. Wayland yerine Xorg oturumunu deneyin.", "Boot with the previous kernel or nomodeset, then rerun sudo ubuntu-drivers install. Try an Xorg session instead of Wayland.") },
        { title: L("Kurucu diski görmüyor", "Installer does not see the disk"), text: L("BIOS'ta depolama denetleyicisini AHCI'ye alın. Windows'ta BitLocker varsa askıya alın ve kurtarma anahtarını yedekleyin. RAID modu varsa kurulum diski görünmez.", "Set the storage controller to AHCI in BIOS. If Windows uses BitLocker suspend it and back up the recovery key. Disks are hidden in RAID mode.") },
        { title: L("Snap uygulamaları açılmıyor", "Snap applications do not open"), text: L("sudo systemctl status snapd ile servisi kontrol edin ve gerekirse sudo systemctl enable --now snapd.apparmor snapd komutlarını çalıştırın. Sistem saatini doğrulayın.", "Check the service with sudo systemctl status snapd and run sudo systemctl enable --now snapd.apparmor snapd if needed. Verify the system clock.") }
      ],
      docs: [
        { label: L("Ubuntu kurulum belgeleri", "Ubuntu installation documentation"), href: "https://ubuntu.com/tutorials/install-ubuntu-desktop", text: L("Resmî adım adım kurulum.", "Official step-by-step installation.") },
        { label: L("Ubuntu topluluk belgeleri", "Ubuntu community documentation"), href: "https://help.ubuntu.com/", text: L("Kullanım ve sorun giderme.", "Usage and troubleshooting.") }
      ]
    },
    {
      id: "linux-mint",
      level: L("Kolay", "Easy"),
      time: L("20–35 dakika", "20–35 minutes"),
      disk: L("25 GB+", "25 GB+"),
      ram: L("2 GB+ (Cinnamon için 4 GB+)", "2 GB+ (4 GB+ for Cinnamon)"),
      method: L("Linux Mint grafik kurucu", "Linux Mint graphical installer"),
      summary: L(
        "Linux Mint'i kurun; Cinnamon, MATE veya Xfce sürümü seçimi, Ubiquity tabanlı kurulum, Timeshift yedekleri, Güncelleme Yöneticisi, Sürücü Yöneticisi, codec'ler ve kurulum sonrası ilk ayarlar.",
        "Install Linux Mint; choose Cinnamon, MATE or Xfce, follow the Ubiquity-based installer, and set up Timeshift snapshots, Update Manager, Driver Manager, codecs and first settings."
      ),
      secureBoot: L(
        "Linux Mint imajları imzalıdır; Secure Boot açıkken kurulum yapılabilir. Üçüncü taraf sürücülerde MOK parolası istenebilir.",
        "Linux Mint images are signed; installation works with Secure Boot enabled. Third-party drivers may ask for a MOK password."
      ),
      iso: {
        page: "https://linuxmint.com/download.php",
        name: "linuxmint-*-cinnamon-64bit.iso",
        verify: L(
          "İndirme sayfasındaki sha256sum.txt ve sha256sum.txt.gpg dosyalarıyla doğrulama yapın: sha256sum -c sha256sum.txt ve gpg --verify sha256sum.txt.gpg sha256sum.txt. Cinnamon, MATE veya Xfce sürümlerinden donanımınıza uygun olanı seçin.",
          "Verify with sha256sum.txt and sha256sum.txt.gpg from the download page: sha256sum -c sha256sum.txt and gpg --verify sha256sum.txt.gpg sha256sum.txt. Choose Cinnamon, MATE or Xfce according to your hardware."
        )
      },
      installer: {
        kind: "ubiquity",
        intro: L(
          "Linux Mint'in kurucusu 'Install Linux Mint' adıyla masaüstünde bulunur. Kurucu; dil, klavye, multimedya codec'leri, kurulum türü, disk ve kullanıcı adımlarını içerir.",
          "Linux Mint's installer appears on the desktop as 'Install Linux Mint'. It covers language, keyboard, multimedia codecs, installation type, disk and user."
        ),
        extra: [
          L("Multimedya codec'leri kutusunu işaretli bırakın; ses ve video formatları için gereklidir.", "Leave the multimedia codecs box ticked; it is needed for audio and video formats."),
          L("Kurulum türünde 'Diski sil ve Linux Mint'i kur' seçeneği temiz kurulum içindir; Windows yanına kurulum için 'Linux Mint'i ... yanına kur' veya 'Başka bir şey' seçeneğini kullanın.", "Choose 'Erase disk and install Linux Mint' for a clean install; for dual-boot use 'Install Linux Mint alongside ...' or 'Something else'."),
          L("Kurulumdan sonra Güncelleme Yöneticisi'ni açıp tüm güncellemeleri yükleyin.", "Open Update Manager after installation and install all updates.")
        ],
        blocks: [
          D.code("İlk güncelleme", "First update", "sudo apt update && sudo apt upgrade", "Güncelleme Yöneticisi grafik arayüzde aynı işi yapar.", "Update Manager performs the same task graphically."),
          D.callout("tip", "Timeshift ve Güncelleme Yöneticisi", "Timeshift and Update Manager", "Linux Mint'te Timeshift varsayılan olarak kuruludur. İlk güncellemeden önce bir sistem anlık görüntüsü oluşturmanız önerilir. Güncelleme Yöneticisi > Düzen > Tercihler bölümünden güncelleme ilkelerinizi ayarlayabilirsiniz.", "Timeshift is installed by default on Linux Mint. Create a system snapshot before the first update. Configure update policies in Update Manager > Edit > Preferences.")
        ]
      },
      drivers: {
        intro: L(
          "Linux Mint, Sürücü Yöneticisi aracıyla ekran kartı ve Wi-Fi sürücülerini otomatik olarak önerir. Komut satırından ubuntu-drivers aracını da kullanabilirsiniz.",
          "Linux Mint's Driver Manager recommends graphics and Wi-Fi drivers automatically. You can also use the ubuntu-drivers tool from the command line."
        ),
        rows: [
          { label: L("Sürücü Yöneticisi", "Driver Manager"), cmd: "mintdrivers", note: L("Açılan pencerede önerilen sürücüyü seçip değişiklikleri uygulayın. NVIDIA kartlarda önerilen sürümü tercih edin.", "In the window choose the recommended driver and apply changes. Prefer the recommended version for NVIDIA cards.") },
          { label: L("NVIDIA (terminal)", "NVIDIA (terminal)"), cmd: "sudo ubuntu-drivers install", note: L("Kurulum sonrası yeniden başlatın; MOK parolası istenirse kaydedin.", "Reboot after installation; save the MOK password if prompted.") },
          { label: L("Bluetooth", "Bluetooth"), cmd: "sudo systemctl enable --now bluetooth", note: L("Aygıtları sistem ayarlarından eşleştirin.", "Pair devices from system settings.") },
          { label: L("Yazıcı", "Printing"), cmd: "system-config-printer", note: L("Sürücüsüz yazıcılar otomatik algılanır.", "Driverless printers are detected automatically.") }
        ]
      },
      desktop: {
        intro: L(
          "Linux Mint üç masaüstü sürümüyle gelir: Cinnamon (varsayılan), MATE ve Xfce. Cinnamon modern ve tam donanımlıdır; MATE ve Xfce daha eski donanımlarda daha hafiftir.",
          "Linux Mint comes in three editions: Cinnamon (default), MATE and Xfce. Cinnamon is modern and full-featured; MATE and Xfce are lighter on older hardware."
        ),
        blocks: [
          D.callout("tip", "Mint araçları", "Mint tools", "Güncelleme Yöneticisi, Timeshift, Yazılım Yöneticisi, Sürücü Yöneticisi ve MintUpdate araçları Mint'in bakımını kolaylaştırır. Temaları ve simgeleri Ayarlar > Görünüm bölümünden değiştirebilirsiniz.", "Update Manager, Timeshift, Software Manager, Driver Manager and MintUpdate make maintenance easy. Change themes and icons in Settings > Themes.")
        ]
      },
      pkg: "apt",
      pkgExtras: [
        { label: L("Yazılım Yöneticisi", "Software Manager"), cmd: "mintinstall", note: L("Grafik mağaza; Flatpak uygulamalarını da listeler.", "Graphical store; also lists Flatpak applications.") },
        { label: L("Flatpak", "Flatpak"), cmd: "flatpak remote-add --if-not-exists flathub https://flathub.org/repo/flathub.flatpakrepo", note: L("Flathub Mint'in Yazılım Yöneticisi'nde genellikle hazır gelir.", "Flathub is usually preconfigured in Mint's Software Manager.") }
      ],
      apps: ["firefox", "libreoffice", "vlc", "gimp", "keepassxc", "thunderbird", "vscodium", "transmission"],
      post: [
        L("Timeshift ile ilk sistem anlık görüntüsünü alın ve düzenli aralıklarla yedekleyin.", "Take an initial Timeshift snapshot and schedule regular snapshots."),
        L("Güncelleme Yöneticisi'ni düzenli olarak açın.", "Open Update Manager regularly."),
        L("Dil ve klavye ayarlarını Türkçe Q olarak doğrulayın.", "Verify language and Turkish Q keyboard settings.")
      ],
      problems: [
        { title: L("Sürücü Yöneticisi boş görünüyor", "Driver Manager appears empty"), text: L("Bazı sistemlerde ek sürücü gerekmez; bu normaldir. NVIDIA kartınız varsa ubuntu-drivers list çıktısına bakın ve Secure Boot'un sürücüyü engellemediğinden emin olun.", "Some systems need no extra drivers; this is normal. With an NVIDIA card check ubuntu-drivers list and make sure Secure Boot is not blocking the driver.") },
        { title: L("Sistem güncellemeden sonra açılmıyor", "System does not boot after an update"), text: L("GRUB'daki Gelişmiş seçeneklerden önceki çekirdekle açın. Timeshift anlık görüntüsünden geri yükleyin; canlı USB'den Timeshift ile onarım yapabilirsiniz.", "Boot the previous kernel from Advanced options in GRUB. Restore from a Timeshift snapshot; you can run Timeshift from the live USB to repair.") },
        { title: L("Wi-Fi sürücüsü yok", "No Wi-Fi driver"), text: L("Sürücü Yöneticisi'ni çalıştırın; kablolu bağlantıyla güncellemeleri yükleyip yeniden başlatın. Broadcom kartlar için bcmwl-kernel-source paketi gerekebilir.", "Run Driver Manager, install updates over Ethernet and reboot. Broadcom cards may need bcmwl-kernel-source.") }
      ],
      docs: [
        { label: L("Linux Mint kurulum belgeleri", "Linux Mint installation documentation"), href: "https://linuxmint-installation-guide.readthedocs.io/", text: L("Resmî kurulum kılavuzu.", "Official installation guide.") },
        { label: L("Linux Mint topluluk", "Linux Mint community"), href: "https://forums.linuxmint.com/", text: L("Forum ve destek.", "Forum and support.") }
      ]
    },
    {
      id: "debian",
      level: L("Orta", "Intermediate"),
      time: L("30–50 dakika", "30–50 minutes"),
      disk: L("20 GB+ (masaüstü için 30 GB+)", "20 GB+ (30 GB+ for desktop)"),
      ram: L("1 GB+ (masaüstü için 2 GB+)", "1 GB+ (2 GB+ for desktop)"),
      method: L("Debian yükleyici (grafik veya metin)", "Debian installer (graphical or text)"),
      summary: L(
        "Debian'ı resmî yükleyiciyle kurun; dili, ağ ve Wi-Fi bellenimi, rehberli veya manuel bölümlendirme, LUKS şifreli LVM, tasksel masaüstü seçimi, non-free depoları, NVIDIA, codec'ler ve ilk ayarlar.",
        "Install Debian with the official installer; covers language, network and Wi-Fi firmware, guided or manual partitioning, LUKS-encrypted LVM, tasksel desktop selection, non-free repositories, NVIDIA, codecs and first settings."
      ),
      secureBoot: L(
        "Debian imajları Secure Boot için imzalıdır; Secure Boot açıkken kurulum yapılabilir. Üçüncü taraf NVIDIA sürücüsü MOK kaydı isteyebilir.",
        "Debian images are signed for Secure Boot; installation works with Secure Boot enabled. The third-party NVIDIA driver may require MOK enrolment."
      ),
      iso: {
        page: "https://www.debian.org/download",
        name: "debian-*-amd64-netinst.iso",
        verify: L(
          "İndirme sayfasındaki SHA256SUMS ve SHA256SUMS.sign dosyalarıyla doğrulayın: sha256sum -c SHA256SUMS ve gpg --verify SHA256SUMS.sign SHA256SUMS. Wi-Fi kullanacaksanız resmî firmware dahil imajı tercih etmek kurulumu kolaylaştırır.",
          "Verify with SHA256SUMS and SHA256SUMS.sign from the download page: sha256sum -c SHA256SUMS and gpg --verify SHA256SUMS.sign SHA256SUMS. For Wi-Fi the official image with firmware included makes installation easier."
        )
      },
      installer: {
        kind: "debian",
        intro: L(
          "Debian yükleyicisi hem grafik hem metin arayüzü sunar. Kurulum; dil, ağ, kullanıcı, disk bölümleme, yazılım seçimi ve GRUB adımlarından oluşur. Kurulum sonrası Debian kararlı bir sistem sunar.",
          "The Debian installer offers graphical and text interfaces. Setup covers language, network, user, disk partitioning, software selection and GRUB. The result is a stable Debian system."
        ),
        extra: [
          L("Yazılım seçimi ekranında masaüstü ortamını (GNOME, KDE, Xfce, Cinnamon, MATE) ve SSH sunucusunu ihtiyacınıza göre işaretleyin.", "On software selection tick the desktop environment (GNOME, KDE, Xfce, Cinnamon, MATE) and SSH server as needed."),
          L("Kök parolasını boş bırakırsanız ilk kullanıcı sudo yetkisi alır; ayrı root parolası belirlemek istemiyorsanız bu yöntem önerilir.", "If you leave the root password blank the first user receives sudo rights; this is recommended if you do not want a separate root password."),
          L("Wi-Fi aygıtınız kurulumda görünmüyorsa firmware dahil imajı kullanın veya kablolu ağla devam edip firmware paketlerini sonradan kurun.", "If your Wi-Fi adapter is not visible during setup use the firmware image or continue over Ethernet and install firmware packages afterwards.")
        ],
        blocks: [
          D.code("Depoları güncelleme ve sistem yükseltme", "Updating repositories and upgrading", "sudo apt update && sudo apt upgrade\nsudo apt full-upgrade", "Debian kararlı sürümde küçük güncellemeler için upgrade yeterlidir.", "On Debian stable upgrade is sufficient for minor updates."),
          D.code("non-free-firmware deposunu açma", "Enabling non-free-firmware", "cat /etc/apt/sources.list.d/debian.sources", "Debian 12 ve sonrasında depo tanımları deb822 biçimindedir. non-free-firmware satırı yoksa Components satırına ekleyin ve sudo apt update çalıştırın.", "On Debian 12 and later repository definitions use deb822 format. If non-free-firmware is missing add it to the Components line and run sudo apt update.")
        ]
      },
      drivers: {
        intro: L(
          "Debian özgür yazılım ilkesiyle geldiği için Wi-Fi ve NVIDIA gibi özgür olmayan donanımlar non-free-firmware ve non-free depolarından kurulur. Depoları etkinleştirdikten sonra paketleri yükleyebilirsiniz.",
          "Because Debian ships free software by default, non-free hardware such as Wi-Fi and NVIDIA comes from the non-free-firmware and non-free repositories. Enable those repositories first."
        ),
        rows: [
          { label: L("Wi-Fi bellenimi", "Wi-Fi firmware"), cmd: "sudo apt update\nsudo apt install firmware-iwlwifi firmware-realtek firmware-brcm80211", note: L("Yalnızca kartınıza uygun olanı kurmanız yeterlidir; emin değilseniz üçünü de kurabilirsiniz.", "Installing only the package for your card is enough; you can install all three if unsure.") },
          { label: L("NVIDIA", "NVIDIA"), cmd: "sudo apt install nvidia-driver firmware-misc-nonfree", note: L("Kurulum sonrası yeniden başlatın. Eski kartlar için nvidia-legacy sürüm paketlerine bakın.", "Reboot after installation. For older cards check legacy nvidia packages.") },
          { label: L("AMD / Intel", "AMD / Intel"), cmd: "sudo apt install firmware-amd-graphics firmware-intel-graphics mesa-va-drivers", note: L("Firmware paketleri non-free-firmware deposundadır.", "Firmware packages live in non-free-firmware.") },
          { label: L("Bluetooth", "Bluetooth"), cmd: "sudo apt install blueman\nsudo systemctl enable --now bluetooth", note: L("Aygıtları blueman ile eşleştirin.", "Pair devices with blueman.") },
          { label: L("Yazıcı", "Printing"), cmd: "sudo apt install cups printer-driver-all\nsudo systemctl enable --now cups", note: L("Yazıcıları http://localhost:631 veya sistem ayarlarından ekleyin.", "Add printers from http://localhost:631 or system settings.") }
        ]
      },
      desktop: {
        intro: L(
          "Debian kurulumda bir masaüstü ortamı seçmenize izin verir. Birden fazla masaüstü kurabilirsiniz ancak görüntü yöneticilerinin çakışmamasına dikkat edin.",
          "Debian lets you choose a desktop environment during installation. You can install more than one desktop, but avoid conflicting display managers."
        ),
        rows: [
          { label: L("GNOME", "GNOME"), cmd: "sudo apt install task-gnome-desktop", note: L("Varsayılan Debian masaüstü.", "The default Debian desktop.") },
          { label: L("KDE Plasma", "KDE Plasma"), cmd: "sudo apt install task-kde-desktop", note: L("Kurulumda sddm seçin.", "Choose sddm when prompted.") },
          { label: L("Xfce", "Xfce"), cmd: "sudo apt install task-xfce-desktop", note: L("Hafif ve hızlı.", "Light and fast.") },
          { label: L("Cinnamon", "Cinnamon"), cmd: "sudo apt install task-cinnamon-desktop", note: L("Tanıdık masaüstü düzeni.", "A familiar desktop layout.") }
        ]
      },
      pkg: "apt",
      pkgExtras: [
        { label: L("Backports deposu", "Backports repository"), cmd: "sudo apt install -t bookworm-backports <paket>", note: L("bookworm yerine kullandığınız sürümün kod adını (trixie gibi) yazın; depo tanımı ekli olmalıdır.", "Replace bookworm with your release codename (such as trixie); the repository must be configured.") },
        { label: L("Flatpak", "Flatpak"), cmd: "sudo apt install flatpak\nflatpak remote-add --if-not-exists flathub https://flathub.org/repo/flathub.flatpakrepo", note: L("Masaüstü uygulamaları için.", "For desktop applications.") }
      ],
      apps: ["firefox", "libreoffice", "vlc", "gimp", "keepassxc", "thunderbird", "vscodium", "transmission"],
      post: [
        L("sudo apt update && sudo apt upgrade komutlarını düzenli çalıştırın; güvenlik güncellemelerini geciktirmeyin.", "Run sudo apt update && sudo apt upgrade regularly; do not delay security updates."),
        L("İlk açılıştan sonra Türkçe klavye ve yerel ayarları doğrulayın.", "Verify Turkish keyboard and locale settings after first boot."),
        L("Yedekleme için Timeshift veya rsync tabanlı bir çözüm kurun.", "Set up Timeshift or an rsync-based backup solution.")
      ],
      problems: [
        { title: L("Kurulumda Wi-Fi ağı görünmüyor", "Wi-Fi network not visible during installation"), text: L("Firmware dahil resmî imajı kullanın veya kablolu ağla kurulum yapıp firmware-iwlwifi/firmware-realtek paketlerini kurun. Kurulum sonrası non-free-firmware deposunun etkin olduğundan emin olun.", "Use the official image with firmware included or install over Ethernet and add firmware-iwlwifi/firmware-realtek. After installation make sure non-free-firmware is enabled.") },
        { title: L("sudo komutu bulunamadı", "sudo command not found"), text: L("Kurulumda root parolası belirlediyseniz sudo paketi kurulu olmayabilir. su - ile root olup apt install sudo ve usermod -aG sudo <kullanici> komutlarını çalıştırın.", "If you set a root password during installation the sudo package may not be installed. Use su - to become root, then run apt install sudo and usermod -aG sudo <user>.") },
        { title: L("NVIDIA sürücüsü yüklenmiyor", "NVIDIA driver fails to load"), text: L("non-free deposunun açık olduğundan emin olun; Secure Boot açıksa nvidia-driver kurulumunda istenen MOK parolasını girin veya Secure Boot'u kapatın. Kurulumdan sonra yeniden başlatın.", "Make sure non-free is enabled; with Secure Boot on enter the MOK password requested during nvidia-driver installation or disable Secure Boot. Reboot after installation.") }
      ],
      docs: [
        { label: L("Debian kurulum kılavuzu", "Debian installation guide"), href: "https://www.debian.org/releases/stable/amd64/", text: L("Resmî kurulum ve yönetim belgeleri.", "Official installation and administration documentation.") },
        { label: L("Debian wiki", "Debian wiki"), href: "https://wiki.debian.org/", text: L("Sürücüler, paketler ve sorun giderme.", "Drivers, packages and troubleshooting.") }
      ]
    },
    {
      id: "pop-os",
      level: L("Kolay", "Easy"),
      time: L("20–35 dakika", "20–35 minutes"),
      disk: L("25 GB+ (şifreli kurulum için 30 GB+)", "25 GB+ (30 GB+ for encrypted install)"),
      ram: L("4 GB+", "4 GB+"),
      method: L("Pop!_OS kurucusu", "Pop!_OS installer"),
      summary: L(
        "Pop!_OS'u kendi kurucusuyla kurun; NVIDIA ve standart imaj farkı, şifreli disk, COSMIC veya GNOME oturumu, System76 sürücüleri, APT ve Flatpak, güncellemeler ve kurtarma seçenekleri.",
        "Install Pop!_OS with its own installer; covers NVIDIA vs standard images, encrypted disk, COSMIC or GNOME session, System76 drivers, APT and Flatpak, updates and recovery options."
      ),
      secureBoot: L(
        "Pop!_OS imajları Secure Boot destekli olarak imzalanmıştır; çoğu sistemde açıkken kurulabilir. Sorun yaşarsanız BIOS'ta kapatın.",
        "Pop!_OS images are signed for Secure Boot and install with it enabled on most systems. Disable it in BIOS if you hit problems."
      ),
      iso: {
        page: "https://pop.system76.com/",
        name: "pop-os_*-amd64_*.iso",
        verify: L(
          "İndirme sayfasındaki SHA-256 özetiyle imajı doğrulayın. NVIDIA ekran kartınız varsa 'NVIDIA' imajını, AMD/Intel için standart imajı indirin.",
          "Verify the image against the SHA-256 digest on the download page. Download the NVIDIA image for NVIDIA graphics and the standard image for AMD/Intel."
        )
      },
      installer: {
        kind: "none"
      },
      sections: [
        D.section("kurulum", "download", "Pop!_OS kurulumu", "Installing Pop!_OS", [
          D.steps([
            ["USB'den açılışta 'Pop!_OS' girişini seçin; canlı masaüstü açılınca kurulum penceresi başlar.", "Choose the Pop!_OS entry at boot; the installer opens when the live desktop loads."],
            ["Dil ve klavye düzenini seçin (Türkçe Q).", "Choose language and keyboard layout (Turkish Q)."],
            ["Kurulum türünde 'Clean Install' seçeneği diski siler; 'Custom' ile mevcut bölümleri kullanabilir veya yeni düzen oluşturabilirsiniz.", "Choose 'Clean Install' to erase the disk; 'Custom' lets you use existing partitions or create a new layout."],
            ["Şifreli disk istiyorsanız şifreleme seçeneğini işaretleyin ve güçlü bir parola belirleyin; kurtarma anahtarını yedekleyin.", "For an encrypted disk tick the encryption option and set a strong passphrase; back up the recovery key."],
            ["Kullanıcı hesabı oluşturun; dil, saat dilimi ve klavye ayarlarını doğrulayın.", "Create your user account; confirm language, timezone and keyboard layout."],
            ["Kurulumu başlatın, tamamlanınca yeniden başlatın ve USB'yi çıkarın.", "Start the installation; when it finishes reboot and remove the USB drive."]
          ]),
          D.callout("info", "Kurtarma bölümü", "Recovery partition", "Pop!_OS kurulumu ayrı bir kurtarma bölümü oluşturur. Güncelleme sonrası sistem açılmazsa önyükleme menüsünden Pop!_OS recovery seçeneğini kullanarak onarım yapabilirsiniz.", "The Pop!_OS installer creates a separate recovery partition. If the system fails to boot after an update use the Pop!_OS recovery entry in the boot menu to repair it.")
        ])
      ],
      drivers: {
        intro: L(
          "Pop!_OS iki imaj türüyle gelir: NVIDIA kartlar için sürücüleri hazır NVIDIA imajı ve AMD/Intel için standart imaj. System76 donanımı için ek sürücü paketi otomatik kurulur.",
          "Pop!_OS comes in two images: the NVIDIA image with drivers ready for NVIDIA cards and the standard image for AMD/Intel. Extra drivers for System76 hardware are installed automatically."
        ),
        rows: [
          { label: L("NVIDIA", "NVIDIA"), cmd: "sudo apt update\nsudo apt install system76-driver-nvidia", note: L("NVIDIA imajıyla kurduysanız sürücü zaten kuruludur. Kurulum sonrası yeniden başlatın.", "If you installed the NVIDIA image the driver is already present. Reboot after installation.") },
          { label: L("Güç yönetimi (System76)", "Power management (System76)"), cmd: "system76-power profile", note: L("Dizüstü sistemlerde performans ve pil profilleri arasında geçiş yapar.", "Switches between performance and battery profiles on laptops.") },
          { label: L("Codec'ler", "Codecs"), cmd: "sudo apt install ubuntu-restricted-extras", note: L("Multimedya codec'leri için lisans onayı istenir.", "Licence confirmation is requested for multimedia codecs.") },
          { label: L("Bluetooth ve yazıcı", "Bluetooth and printing"), cmd: "sudo systemctl enable --now bluetooth cups", note: L("Aygıtları sistem ayarlarından ekleyin.", "Add devices from system settings.") }
        ]
      },
      desktop: {
        intro: L(
          "Pop!_OS'un yeni sürümleri COSMIC masaüstüyle gelir; önceki sürümler GNOME tabanlı Pop masaüstünü kullanır. COSMIC, Rust ile yazılmış bağımsız bir masaüstü ortamıdır.",
          "Newer Pop!_OS releases ship with the COSMIC desktop; earlier releases use the GNOME-based Pop desktop. COSMIC is an independent desktop environment written in Rust."
        ),
        blocks: [
          D.callout("tip", "Klavye kısayolları", "Keyboard shortcuts", "Pencere düzenleme ve çalışma alanları COSMIC/Pop masaüstünün güçlü yanlarıdır. Ayarlar > Klavye bölümünden kısayolları görebilir, isterseniz özelleştirebilirsiniz.", "Window tiling and workspaces are strengths of COSMIC/Pop desktop. See and customise shortcuts in Settings > Keyboard.")
        ]
      },
      pkg: "apt",
      pkgExtras: [
        { label: L("Flatpak", "Flatpak"), cmd: "flatpak remote-add --if-not-exists flathub https://flathub.org/repo/flathub.flatpakrepo\nflatpak install flathub <uygulama>", note: L("Pop!_OS'ta Flatpak desteği hazır gelir; Snap varsayılan olarak kurulu değildir.", "Flatpak support is ready on Pop!_OS; Snap is not installed by default.") },
        { label: L("Pop!_OS güncellemeleri", "Pop!_OS updates"), cmd: "sudo apt update && sudo apt upgrade", note: L("Pop Shop mağazası güncellemeleri grafik arayüzde gösterir.", "The Pop Shop store shows updates graphically.") }
      ],
      apps: ["firefox", "libreoffice", "vlc", "gimp", "keepassxc", "vscodium", "steam", "obs-studio"],
      post: [
        L("Pop Shop üzerinden güncellemeleri denetleyin; sistem güncellemeleri için sudo apt update && sudo apt upgrade kullanın.", "Check updates from Pop Shop; use sudo apt update && sudo apt upgrade for system updates."),
        L("Şifreli kurulum yaptıysanız kurtarma anahtarını güvenli bir yerde saklayın.", "If you encrypted the disk store the recovery key in a safe place.")
      ],
      problems: [
        { title: L("NVIDIA kartı NVIDIA olmayan imajla açılmıyor", "NVIDIA card fails with the non-NVIDIA image"), text: L("NVIDIA imajını indirip yeniden kurun veya canlı ortamdan chroot yerine GRUB'da nomodeset ile açıp system76-driver-nvidia paketini kurun.", "Download and install the NVIDIA image, or boot with nomodeset from GRUB and install system76-driver-nvidia.") },
        { title: L("Şifreli disk parolası kabul edilmiyor", "Encrypted disk passphrase not accepted"), text: L("Klavye düzeninin İngilizce olabileceğini unutmayın; parolayı yazarken ekranda karakter göstergesi yoksa klavye düzenini kontrol edin. Sorun sürerse Pop!_OS kurtarma bölümünden onarım deneyin.", "Remember the keyboard layout may be English; check the layout when entering the passphrase since no characters are shown. If it persists try repair from the Pop!_OS recovery partition.") }
      ],
      docs: [
        { label: L("Pop!_OS destek belgeleri", "Pop!_OS support documentation"), href: "https://support.system76.com/", text: L("Kurulum, kurtarma ve donanım belgeleri.", "Installation, recovery and hardware documentation.") },
        { label: L("Pop!_OS ana sayfa", "Pop!_OS homepage"), href: "https://pop.system76.com/", text: L("İndirme ve sürüm notları.", "Downloads and release notes.") }
      ]
    },
    {
      id: "elementary-os",
      level: L("Kolay", "Easy"),
      time: L("20–35 dakika", "20–35 minutes"),
      disk: L("25 GB+", "25 GB+"),
      ram: L("4 GB+", "4 GB+"),
      method: L("elementary OS kurucusu", "elementary OS installer"),
      summary: L(
        "elementary OS'u kendi kurucusuyla kurun; Pantheon masaüstü, AppCenter ve Flatpak, minimal uygulama felsefesi, güncellemeler, sürücüler ve kurulum sonrası gizlilik ayarları hakkında adım adım rehber.",
        "Install elementary OS with its installer; a step-by-step guide to Pantheon, AppCenter and Flatpak, its minimal-app philosophy, updates, drivers and post-install privacy settings."
      ),
      secureBoot: L(
        "elementary OS imajları Secure Boot ile açılmazsa BIOS/UEFI'de Secure Boot'u geçici olarak kapatın.",
        "If the elementary OS image does not boot with Secure Boot, temporarily disable Secure Boot in BIOS/UEFI."
      ),
      iso: {
        page: "https://elementary.io/",
        name: "elementaryos-*-stable*.iso",
        verify: L(
          "İndirme sayfasındaki SHA-256 özetiyle imajı doğrulayın. İndirme penceresinde tutar 0 girilerek ücretsiz indirilebilir; geliştiricileri desteklemek isterseniz bağış yapabilirsiniz.",
          "Verify the image against the SHA-256 digest on the download page. Enter an amount of 0 to download for free; you can donate to support the developers."
        )
      },
      installer: {
        kind: "none"
      },
      sections: [
        D.section("kurulum", "download", "elementary OS kurulumu", "Installing elementary OS", [
          D.steps([
            ["USB'den açılışta canlı masaüstünü başlatın; karşılama ekranında 'Install elementary OS' seçeneğini seçin.", "Boot the live desktop and choose 'Install elementary OS' on the welcome screen."],
            ["Dil ve klavye düzenini seçin (Türkçe Q).", "Choose language and keyboard layout (Turkish Q)."],
            ["Deneme (Try) veya doğrudan kurulum (Install) seçeneklerinden kurulumu seçin.", "Choose Try or Install; select Install to proceed."],
            ["Disk ekranında temiz kurulum için diski seçip silin veya özel bölümleme yapın; şifreleme seçeneğini işaretleyebilirsiniz.", "On the disk screen select and erase the disk for a clean install or use custom partitioning; you can tick encryption."],
            ["Kullanıcı adı, bilgisayar adı ve parolayı belirleyin.", "Set username, computer name and password."],
            ["Kurulum tamamlanınca yeniden başlatın, USB'yi çıkarın ve ilk açılış sihirbazını tamamlayın.", "When installation finishes reboot, remove the USB and complete the first-boot wizard."]
          ]),
          D.callout("info", "Ücretli indirme ekranı", "Pay-what-you-want download", "elementary OS indirme sayfası bağış ister; tutar alanına 0 yazıp 'Download' diyerek ücretsiz indirebilirsiniz. Bu bir zorunlu ödeme değildir.", "The elementary OS download page asks for a donation; enter 0 in the amount field and click Download to get it free. Payment is not mandatory.")
        ])
      ],
      drivers: {
        intro: L(
          "elementary OS, Ubuntu LTS tabanlıdır ve aynı sürücü altyapısını kullanır. NVIDIA sürücüleri için ek kurulum gerekir; AMD ve Intel kartlar genellikle kutudan çalışır.",
          "elementary OS is based on Ubuntu LTS and uses the same driver stack. NVIDIA needs extra installation; AMD and Intel cards usually work out of the box."
        ),
        rows: [
          { label: L("NVIDIA", "NVIDIA"), cmd: "sudo ubuntu-drivers install", note: L("Kurulumdan sonra yeniden başlatın. Secure Boot açıksa MOK parolası girebilirsiniz.", "Reboot after installation. With Secure Boot on you may enter a MOK password.") },
          { label: L("AMD / Intel", "AMD / Intel"), cmd: "sudo apt install mesa-va-drivers mesa-vulkan-drivers", note: L("Oyun ve video hızlandırma için Vulkan paketleri.", "Vulkan packages for gaming and video acceleration.") },
          { label: L("Bluetooth ve yazıcı", "Bluetooth and printing"), cmd: "sudo systemctl enable --now bluetooth cups", note: L("Aygıtları sistem ayarlarından ekleyin.", "Add devices from system settings.") }
        ]
      },
      desktop: {
        intro: L(
          "elementary OS, kendi geliştirdiği Pantheon masaüstüyle gelir. Uygulama mağazası AppCenter, Flatpak tabanlı uygulamaları ve sistem güncellemelerini yönetir.",
          "elementary OS ships with its own Pantheon desktop. The AppCenter store manages Flatpak-based applications and system updates."
        ),
        blocks: [
          D.callout("tip", "AppCenter ve Flatpak", "AppCenter and Flatpak", "Uygulamaları AppCenter'den kurun; terminalden kurulum için flatpak install flathub <uygulama> kullanabilirsiniz. Sistem güncellemeleri Ayarlar > Sistem > Güncellemeler bölümünden yapılır.", "Install applications from AppCenter; from a terminal use flatpak install flathub <app>. System updates are in Settings > System > Updates.")
        ]
      },
      pkg: "apt",
      pkgExtras: [
        { label: L("Flatpak", "Flatpak"), cmd: "flatpak install flathub <uygulama>", note: L("Flathub genellikle AppCenter'da hazırdır.", "Flathub is usually configured in AppCenter.") },
        { label: L("Sistem güncellemeleri", "System updates"), cmd: "sudo apt update && sudo apt upgrade", note: L("Grafik güncellemeler için Ayarlar > Sistem > Güncellemeler bölümünü kullanın.", "Use Settings > System > Updates for graphical updates.") }
      ],
      apps: ["firefox", "libreoffice", "vlc", "gimp", "keepassxc", "thunderbird", "vscodium", "transmission"],
      post: [
        L("AppCenter'dan güncellemeleri denetleyin ve önemli güncellemeleri yükleyin.", "Check for updates in AppCenter and install important updates."),
        L("Gizlilik ayarlarını Ayarlar > Gizlilik bölümünden gözden geçirin.", "Review privacy settings in Settings > Privacy.")
      ],
      problems: [
        { title: L("AppCenter uygulama bulamıyor", "AppCenter cannot find applications"), text: L("Ağ bağlantınızı kontrol edin ve Ayarlar > Sistem > Güncellemeler bölümünden sistemi güncelleyin. Flatpak'ı terminalden deneyin: flatpak search <uygulama>.", "Check your network and update the system from Settings > System > Updates. Try Flatpak from a terminal: flatpak search <app>.") },
        { title: L("NVIDIA sürücüsü yok", "No NVIDIA driver"), text: L("sudo ubuntu-drivers install komutunu çalıştırın; Secure Boot'ta MOK kaydı istenirse parolayı girip yeniden başlatın. Sorun sürerse Secure Boot'u kapatın.", "Run sudo ubuntu-drivers install; if Secure Boot asks for MOK enrolment enter the password and reboot. Disable Secure Boot if it persists.") }
      ],
      docs: [
        { label: L("elementary OS kurulum", "elementary OS installation"), href: "https://elementary.io/docs/installation", text: L("Resmî kurulum ve ilk adımlar.", "Official installation and first steps.") },
        { label: L("elementary OS destek", "elementary OS support"), href: "https://elementary.io/support", text: L("Topluluk ve sorun giderme.", "Community and troubleshooting.") }
      ]
    },
    {
      id: "zorin-os",
      level: L("Kolay", "Easy"),
      time: L("20–35 dakika", "20–35 minutes"),
      disk: L("25 GB+ (Lite için 20 GB+)", "25 GB+ (20 GB+ for Lite)"),
      ram: L("2 GB+ (Core için 4 GB+)", "2 GB+ (4 GB+ for Core)"),
      method: L("Zorin OS grafik kurucu", "Zorin OS graphical installer"),
      summary: L(
        "Zorin OS'u kurun; Core, Lite, Education sürümleri, Windows benzeri masaüstü düzenleri, kurulum adımları, Zorin Appearance, apt ve Flatpak, sürücüler ve kurulum sonrası öneriler.",
        "Install Zorin OS; Core, Lite and Education editions, Windows-like desktop layouts, installation steps, Zorin Appearance, apt and Flatpak, drivers and post-install recommendations."
      ),
      secureBoot: L(
        "Zorin OS imajları Secure Boot ile imzasız açılabilir; sorun olursa BIOS/UEFI'de Secure Boot'u kapatın.",
        "Zorin OS images may not boot with Secure Boot; disable Secure Boot in BIOS/UEFI if you hit problems."
      ),
      iso: {
        page: "https://zorin.com/os/download/",
        name: "Zorin-OS-*-Core-64-bit.iso",
        verify: L(
          "İndirme sayfasındaki SHA-256 özetiyle imajı doğrulayın. Core sürümü modern donanım için, Lite eski bilgisayarlar için önerilir; Education okullar için ek araçlar içerir.",
          "Verify the image against the SHA-256 digest on the download page. Core is recommended for modern hardware, Lite for older computers and Education adds tools for schools."
        )
      },
      installer: {
        kind: "ubiquity",
        intro: L(
          "Zorin OS kurucusu, Ubuntu tabanlı kurulum akışını kendi masaüstü ve düzen seçenekleriyle sunar. Kurulum sırasında Windows benzeri veya klasik bir düzen seçebilirsiniz.",
          "The Zorin OS installer follows the Ubuntu-based flow with its own desktop and layout options. You can choose a Windows-like or classic layout during setup."
        ),
        extra: [
          L("Kurulum türünde 'Diski sil ve Zorin OS kur' seçeneği temiz kurulum içindir; çift önyükleme için 'Başka bir şey' seçeneğini kullanın.", "Choose 'Erase disk and install Zorin OS' for a clean install; use 'Something else' for dual-boot."),
          L("İlk açılışta Zorin Appearance uygulamasından masaüstü düzenini değiştirebilirsiniz.", "On first boot change the desktop layout from Zorin Appearance."),
          L("Üçüncü taraf yazılımlar kutusunu işaretlemek codec'ler ve sürücüler için yararlıdır.", "Ticking third-party software helps with codecs and drivers.")
        ],
        blocks: [
          D.code("İlk güncelleme", "First update", "sudo apt update && sudo apt upgrade", "Zorin OS'un güncelleme aracını da kullanabilirsiniz.", "You can also use Zorin OS's updater."),
          D.callout("tip", "Zorin Appearance", "Zorin Appearance", "Zorin Appearance; masaüstü düzenleri, temalar, simgeler ve görev çubuğu yerleşimini tek tıkla değiştirmenizi sağlar. Windows veya macOS benzeri düzenler arasında geçebilirsiniz.", "Zorin Appearance changes desktop layouts, themes, icons and taskbar placement in one click, including Windows-like or macOS-like layouts.")
        ]
      },
      drivers: {
        intro: L(
          "Zorin OS, Ubuntu tabanlı olduğu için ubuntu-drivers ve Ubuntu depolarıyla sürücüleri yönetir. Ek sürücüler için Zorin'in kendi araçlarını da deneyebilirsiniz.",
          "As an Ubuntu-based system Zorin OS manages drivers with ubuntu-drivers and Ubuntu repositories. You can also try Zorin's own driver tools."
        ),
        rows: [
          { label: L("NVIDIA", "NVIDIA"), cmd: "sudo ubuntu-drivers install", note: L("Kurulumdan sonra yeniden başlatın; Secure Boot açıksa MOK parolası girebilirsiniz.", "Reboot after installation; enter a MOK password if Secure Boot is on.") },
          { label: L("Codec'ler", "Codecs"), cmd: "sudo apt install ubuntu-restricted-extras", note: L("Multimedya formatları ve yazı tipleri için.", "For multimedia formats and fonts.") },
          { label: L("Bluetooth ve yazıcı", "Bluetooth and printing"), cmd: "sudo systemctl enable --now bluetooth cups", note: L("Aygıtları sistem ayarlarından ekleyin.", "Add devices from system settings.") }
        ]
      },
      desktop: {
        intro: L(
          "Zorin OS, GNOME tabanlı Zorin Desktop ile gelir ve Windows'tan geçiş yapanlar için tasarlanmış düzenler sunar. Lite sürümü Xfce tabanlıdır ve eski donanım için uygundur.",
          "Zorin OS ships with the GNOME-based Zorin Desktop and offers layouts designed for people switching from Windows. The Lite edition is Xfce-based and suits older hardware."
        ),
        blocks: [
          D.callout("tip", "Windows uygulamaları", "Windows applications", "Windows uygulamaları için Wine veya Bottles'ı deneyebilirsiniz; Zorin'in kendi araçları bazı uygulamalar için kolaylaştırıcı sunar. Oyunlar için Steam ve Proton'a bakın.", "Try Wine or Bottles for Windows applications; Zorin's tools simplify some of them. For games see Steam and Proton.")
        ]
      },
      pkg: "apt",
      pkgExtras: [
        { label: L("Flatpak", "Flatpak"), cmd: "flatpak remote-add --if-not-exists flathub https://flathub.org/repo/flathub.flatpakrepo", note: L("Zorin'in yazılım mağazası Flatpak destekler.", "Zorin's software store supports Flatpak.") }
      ],
      apps: ["firefox", "libreoffice", "vlc", "gimp", "keepassxc", "thunderbird", "vscodium", "bottles"],
      post: [
        L("Zorin Appearance'tan size uygun masaüstü düzenini seçin.", "Choose the desktop layout that suits you in Zorin Appearance."),
        L("Sistem güncellemelerini düzenli yükleyin.", "Install system updates regularly.")
      ],
      problems: [
        { title: L("Kurulumdan sonra ekran çözünürlüğü yanlış", "Wrong screen resolution after installation"), text: L("NVIDIA kartlarda ubuntu-drivers install komutunu çalıştırın. Sanal makinedeyseniz konuk eklemelerini kurun; ekran ayarlarından doğru çözünürlüğü seçin.", "On NVIDIA cards run ubuntu-drivers install. In a virtual machine install guest additions; pick the correct resolution in display settings.") },
        { title: L("Windows'tan geçişte dosyalarım nerede?", "Where are my files from Windows?"), text: L("Windows bölümü çift önyüklemede korunmuşsa Dosyalar uygulamasında diğer diskler görünür. Erişim için bölümü bağlamanız gerekebilir; BitLocker şifreliyse önce Windows'ta kapatın.", "If the Windows partition was kept in dual-boot it appears under Other Locations in Files. You may need to mount it; if BitLocker encrypted disable it in Windows first.") }
      ],
      docs: [
        { label: L("Zorin OS yardım", "Zorin OS help"), href: "https://help.zorin.com/", text: L("Kurulum ve kullanım belgeleri.", "Installation and usage documentation.") },
        { label: L("Zorin OS indirme", "Zorin OS download"), href: "https://zorin.com/os/download/", text: L("Sürümler ve sağlama toplamları.", "Editions and checksums.") }
      ]
    },
    {
      id: "kde-neon",
      level: L("Kolay", "Easy"),
      time: L("20–35 dakika", "20–35 minutes"),
      disk: L("25 GB+", "25 GB+"),
      ram: L("4 GB+", "4 GB+"),
      method: L("KDE neon Calamares kurucusu", "KDE neon Calamares installer"),
      summary: L(
        "KDE neon'u Calamares ile kurun; en güncel KDE Plasma ve KDE uygulamaları, Ubuntu LTS tabanı, pkcon ve Discover ile güncellemeler, NVIDIA sürücüleri, Flatpak ve KDE ekosistemi ipuçları.",
        "Install KDE neon with Calamares; latest KDE Plasma and KDE apps, Ubuntu LTS base, updates with pkcon and Discover, NVIDIA drivers, Flatpak and KDE ecosystem tips."
      ),
      secureBoot: L(
        "KDE neon imajları Ubuntu tabanlı imzalı önyükleyici kullanır; Secure Boot açıkken kurulum genellikle çalışır. Sorun olursa BIOS'ta kapatın.",
        "KDE neon images use an Ubuntu-based signed bootloader; installation usually works with Secure Boot enabled. Disable it in BIOS if you hit problems."
      ),
      iso: {
        page: "https://neon.kde.org/download",
        name: "neon-user-*.iso",
        verify: L(
          "İndirme sayfasındaki SHA-256 özetiyle imajı doğrulayın. 'User Edition' günlük kullanım için, 'Testing' ve 'Unstable' sürümleri geliştiriciler içindir.",
          "Verify the image against the SHA-256 digest on the download page. 'User Edition' is for daily use; 'Testing' and 'Unstable' are for developers."
        )
      },
      installer: {
        kind: "calamares",
        intro: L(
          "KDE neon, Calamares kurucusuyla gelir ve Ubuntu LTS tabanı üzerine en güncel KDE Plasma'yı kurar. Kurulum adımları klasik Calamares akışını izler.",
          "KDE neon ships with the Calamares installer and installs the latest KDE Plasma on top of an Ubuntu LTS base. Setup follows the classic Calamares flow."
        ),
        extra: [
          L("Kurulum sonrası KDE neon'un güncellemeleri Discover veya terminalden pkcon update ile yapılır.", "After installation update KDE neon with Discover or pkcon update in a terminal."),
          L("Sistem ayarlarında dil ve klavye düzenini Türkçe Q olarak doğrulayın.", "Verify Turkish Q language and keyboard in system settings.")
        ],
        blocks: [
          D.code("Sistem güncellemesi", "System update", "sudo pkcon update\nsudo apt update && sudo apt full-upgrade", "KDE neon'da Plasma güncellemeleri sık gelir; Discover güncelleme bildirimlerini takip edin. Tam yükseltme yerine pkcon update önerilir.", "Plasma updates arrive frequently on KDE neon; follow Discover notifications. pkcon update is recommended over a full upgrade.")
        ]
      },
      drivers: {
        intro: L(
          "KDE neon Ubuntu LTS tabanlıdır; sürücüler ubuntu-drivers ve Ubuntu depolarıyla yönetilir. NVIDIA sürücüleri Wayland oturumunda güncel sürümle daha iyi çalışır.",
          "KDE neon is based on Ubuntu LTS; drivers are managed with ubuntu-drivers and Ubuntu repositories. NVIDIA drivers work better with current versions on Wayland."
        ),
        rows: [
          { label: L("NVIDIA", "NVIDIA"), cmd: "sudo ubuntu-drivers install", note: L("Kurulumdan sonra yeniden başlatın; Secure Boot açıksa MOK parolası girilebilir.", "Reboot after installation; a MOK password may be requested with Secure Boot on.") },
          { label: L("AMD / Intel", "AMD / Intel"), cmd: "sudo apt install mesa-va-drivers mesa-vulkan-drivers", note: L("Oyun ve video hızlandırma için.", "For gaming and video acceleration.") },
          { label: L("Bluetooth ve yazıcı", "Bluetooth and printing"), cmd: "sudo systemctl enable --now bluetooth cups", note: L("KDE Sistem Ayarları'ndan aygıt ekleyin.", "Add devices from KDE System Settings.") }
        ]
      },
      desktop: {
        intro: L(
          "KDE neon yalnızca KDE Plasma masaüstüyle gelir; amacı en güncel KDE yazılımlarını kullanıcılara sunmaktır. Plasma, KDE uygulamaları ve KDE Frameworks güncel sürümlerle gelir.",
          "KDE neon ships only with the KDE Plasma desktop; its purpose is delivering the latest KDE software. Plasma, KDE apps and KDE Frameworks arrive in current versions."
        ),
        blocks: [
          D.callout("tip", "KDE ekosistemi", "KDE ecosystem", "KRunner (Alt+Boşluk), Dolphin, Spectacle, Gwenview ve KDE Connect gibi araçlar kurulu gelir. Ek uygulamaları Discover veya Flatpak ile kurabilirsiniz.", "Tools such as KRunner (Alt+Space), Dolphin, Spectacle, Gwenview and KDE Connect are included. Install extra apps from Discover or Flatpak.")
        ]
      },
      pkg: "apt",
      pkgExtras: [
        { label: L("pkcon ile güncelleme", "Update with pkcon"), cmd: "sudo pkcon update", note: L("KDE neon'da önerilen güncelleme yöntemi.", "The recommended update method on KDE neon.") },
        { label: L("Flatpak", "Flatpak"), cmd: "sudo apt install flatpak\nflatpak remote-add --if-not-exists flathub https://flathub.org/repo/flathub.flatpakrepo", note: L("Discover üzerinden Flatpak uygulamaları kurulabilir.", "Flatpak applications can be installed from Discover.") }
      ],
      apps: ["firefox", "libreoffice", "vlc", "gimp", "keepassxc", "vscodium", "obs-studio", "kdenlive"],
      post: [
        L("Discover güncelleme bildirimlerini takip edin.", "Follow Discover update notifications."),
        L("Sistem ayarlarından yedekleme ve güç yönetimi tercihlerinizi gözden geçirin.", "Review backup and power management preferences in system settings.")
      ],
      problems: [
        { title: L("Discover güncelleme hatası veriyor", "Discover reports an update error"), text: L("Terminalden sudo pkcon update komutunu çalıştırıp hata mesajını okuyun. Kilitli paket yöneticisi varsa sudo rm /var/lib/dpkg/lock-frontend ve sudo dpkg --configure -a komutlarını deneyin.", "Run sudo pkcon update in a terminal and read the error. For a locked package manager try sudo rm /var/lib/dpkg/lock-frontend and sudo dpkg --configure -a.") },
        { title: L("Wayland oturumunda ekran sorunları", "Display problems in the Wayland session"), text: L("Giriş ekranında Plasma (X11) oturumunu seçin. NVIDIA sürücüsünün güncel olduğundan emin olun.", "Choose the Plasma (X11) session at the login screen. Ensure the NVIDIA driver is current.") }
      ],
      docs: [
        { label: L("KDE neon belgeleri", "KDE neon documentation"), href: "https://neon.kde.org/", text: L("Sürümler ve SSS.", "Editions and FAQ.") },
        { label: L("KDE kullanıcı belgeleri", "KDE user documentation"), href: "https://docs.kde.org/", text: L("Plasma ve KDE uygulamaları.", "Plasma and KDE applications.") }
      ]
    },
    {
      id: "kali",
      level: L("Orta", "Intermediate"),
      time: L("30–50 dakika", "30–50 minutes"),
      disk: L("30 GB+ (tam araç seti için 60 GB+)", "30 GB+ (60 GB+ for the full tool set)"),
      ram: L("4 GB+ (8 GB+ önerilir)", "4 GB+ (8 GB+ recommended)"),
      method: L("Kali Linux yükleyici (Calamares)", "Kali Linux installer (Calamares)"),
      summary: L(
        "Kali Linux'u Calamares yükleyicisiyle kurun; canlı ve kurulum imajı farkı, LUKS şifreleme, varsayılan kullanıcı, kali-tweaks, meta paketler, NVIDIA, güncelleme ve etik kullanım notları.",
        "Install Kali Linux with the Calamares installer; covers live vs installer images, LUKS encryption, default user, kali-tweaks, metapackages, NVIDIA, updates and ethical-use notes."
      ),
      secureBoot: L(
        "Kali imajları Secure Boot için imzasızdır; BIOS/UEFI'de Secure Boot'u kapatın.",
        "Kali images are not signed for Secure Boot; disable Secure Boot in BIOS/UEFI."
      ),
      iso: {
        page: "https://www.kali.org/get-kali/",
        name: "kali-linux-*-installer-amd64.iso",
        verify: L(
          "İndirme sayfasındaki SHA-256 özetiyle imajı doğrulayın. Günlük kullanım için 'Installer' imajını, canlı deneme için 'Live' imajını seçin. WSL ve sanal makine imajları da mevcuttur.",
          "Verify the image against the SHA-256 digest on the download page. Choose the 'Installer' image for persistent use and the 'Live' image for testing. WSL and virtual machine images are also available."
        )
      },
      installer: {
        kind: "calamares",
        intro: L(
          "Kali'nin kurulum imajı Calamares tabanlı Kali yükleyicisini içerir. Canlı imajdan farklı olarak kurulum imajı doğrudan diske kurulum sunar; kurulumda araç seti seçilebilir.",
          "Kali's installer image includes the Calamares-based Kali installer. Unlike the live image it installs directly to disk and offers a tool-set selection."
        ),
        extra: [
          L("Kurulumda 'Kali Linux' masaüstü seçimini (XFCE varsayılan; GNOME, KDE seçilebilir) ve araç setini belirleyin.", "Choose the desktop (XFCE default; GNOME or KDE optional) and the tool set during setup."),
          L("Disk şifrelemesi (LUKS) güvenlik açısından güçlü bir parolayla etkinleştirilebilir.", "Full-disk encryption (LUKS) can be enabled with a strong passphrase for security."),
          L("Kurulum sonrası ilk açılışta kullanıcı hesabınızla oturum açın; root parolası ayrıca belirlenir.", "Log in with your user account on first boot; the root password is set separately.")
        ],
        blocks: [
          D.code("İlk güncelleme ve araçlar", "First update and tools", "sudo apt update && sudo apt full-upgrade\nsudo kali-tweaks", "kali-tweaks; meta paketleri, Kabuk (zsh) yapılandırmasını ve diğer seçenekleri sunar.", "kali-tweaks offers metapackages, shell (zsh) configuration and other options."),
          D.code("Meta paketler", "Metapackages", "sudo apt install kali-linux-default\nsudo apt install kali-linux-large", "kali-linux-default temel araç setini, kali-linux-large daha kapsamlı seti kurar. Tam set için kali-linux-everything çok büyüktür.", "kali-linux-default installs the core tool set and kali-linux-large a broader one. kali-linux-everything is very large.")
        ]
      },
      drivers: {
        intro: L(
          "Kali, Debian tabanlıdır ve sürücüler APT ile kurulur. Wi-Fi adaptörleri ve ekran kartları sızma testi iş akışını doğrudan etkilediği için doğru sürücü önemlidir.",
          "Kali is Debian-based and drivers are installed with APT. Since Wi-Fi adapters and GPUs directly affect penetration testing workflows, correct drivers matter."
        ),
        rows: [
          { label: L("NVIDIA", "NVIDIA"), cmd: "sudo apt update\nsudo apt install nvidia-driver", note: L("Kurulum sonrası yeniden başlatın. CUDA gereken araçlar için ek paketlere bakın.", "Reboot afterwards. Check extra packages for tools requiring CUDA.") },
          { label: L("Wi-Fi adaptörleri", "Wi-Fi adapters"), cmd: "sudo apt install firmware-iwlwifi firmware-realtek firmware-atheros", note: L("Monitor modu destekleyen adaptörler için üretici sürücülerini ve firmware paketlerini kurun.", "For monitor-mode capable adapters install vendor drivers and firmware packages.") },
          { label: L("Bluetooth ve yazıcı", "Bluetooth and printing"), cmd: "sudo systemctl enable --now bluetooth cups", note: L("Sanal makinede USB adaptör geçişini etkinleştirmeyi unutmayın.", "In virtual machines remember to enable USB adapter passthrough.") }
        ]
      },
      desktop: {
        intro: L(
          "Kali varsayılan olarak XFCE ile gelir; kurulumda GNOME veya KDE Plasma da seçilebilir. XFCE hafif yapısıyla sanal makinelerde ve düşük kaynaklı sistemlerde tercih edilir.",
          "Kali defaults to XFCE; GNOME or KDE Plasma can be selected during installation. XFCE is preferred in virtual machines and low-resource systems."
        ),
        blocks: [
          D.callout("warn", "Yetkili test", "Authorised testing only", "Kali'deki tarama ve sızma araçlarını yalnızca sahibi olduğunuz veya yazılı izin aldığınız sistemlerde kullanın. Günlük kullanım için Kali yerine ayrı bir dağıtım, testler için sanal makine tercih edin.", "Use Kali's scanning and exploitation tools only on systems you own or have written permission to test. For daily use prefer another distribution and use Kali in a virtual machine for tests.")
        ]
      },
      pkg: "apt",
      pkgExtras: [
        { label: L("kali-tweaks", "kali-tweaks"), cmd: "sudo kali-tweaks", note: L("Kali'ye özgü yapılandırma menüsü.", "Kali-specific configuration menu.") },
        { label: L("Tam araç seti", "Full tool set"), cmd: "sudo apt install kali-linux-everything", note: L("Çok büyük indirme; yalnızca ihtiyaç varsa kurun.", "A very large download; install only if needed.") }
      ],
      apps: ["firefox", "keepassxc", "veracrypt", "vscodium", "element", "firejail", "wireshark"],
      post: [
        L("Kurulumdan sonra sudo apt update && sudo apt full-upgrade ile araçları güncelleyin.", "Update tools after installation with sudo apt update && sudo apt full-upgrade."),
        L("Varsayılan canlı kullanıcı bilgilerini (kali/kali) gerçek bir kurulumda kullanmayın; güçlü parolalar belirleyin.", "Do not use live default credentials (kali/kali) on a real install; set strong passwords."),
        L("Testler için ayrı kullanıcı hesabı ve gerekirse şifreli bir /home bölümü kullanın.", "Use a separate user account and optionally an encrypted /home for testing.")
      ],
      problems: [
        { title: L("Canlı oturumda kullanıcı adı/parola ne?", "What are the live session credentials?"), text: L("Kali canlı imajında varsayılan kullanıcı adı kali, parola kali'dir; root parolası da aynıdır. Kurulum imajında kullanıcı ve parolayı siz belirlersiniz.", "On the Kali live image the default username is kali and password kali; the root password is the same. On the installer image you set the user and password yourself.") },
        { title: L("Wi-Fi monitor modu çalışmıyor", "Wi-Fi monitor mode does not work"), text: L("Adaptörünüz monitor modunu desteklemeli ve sürücüsü kurulu olmalıdır. iw dev komutuyla arayüzleri kontrol edin; sanal makinede USB adaptörü VM'e geçirin. Bazı kartlar için özel sürücü derlemesi gerekir.", "Your adapter must support monitor mode and have its driver installed. Check interfaces with iw dev; in a VM pass the USB adapter through. Some cards need custom driver builds.") },
        { title: L("NVIDIA sürücüsünden sonra siyah ekran", "Black screen after NVIDIA driver"), text: L("GRUB'da nomodeset ile açıp sürücüyü kaldırın veya farklı bir sürüm kurun. Kali araçları çoğunlukla yazılımsal render kullandığı için sürücüyü kaldırmak da geçici çözümdür.", "Boot with nomodeset and remove the driver or install a different version. Since most Kali tools use software rendering, removing the driver is also a workaround.") }
      ],
      docs: [
        { label: L("Kali kurulum belgeleri", "Kali installation documentation"), href: "https://www.kali.org/docs/installation/", text: L("Resmî kurulum ve ilk adımlar.", "Official installation and first steps.") },
        { label: L("Kali araç belgeleri", "Kali tool documentation"), href: "https://www.kali.org/tools/", text: L("Araçlar ve kullanım rehberleri.", "Tools and usage guides.") }
      ]
    },
    {
      id: "mx-linux",
      level: L("Kolay", "Easy"),
      time: L("25–40 dakika", "25–40 minutes"),
      disk: L("20 GB+", "20 GB+"),
      ram: L("2 GB+ (4 GB+ önerilir)", "2 GB+ (4 GB+ recommended)"),
      method: L("MX Linux Installer (minstall)", "MX Linux Installer (minstall)"),
      summary: L(
        "MX Linux'u MX Installer ile kurun; Xfce, KDE veya Fluxbox sürümleri, otomatik ve özel disk düzeni, GRUB kurulumu, MX Tools, MX Updater, systemd seçimi ve eski donanım ipuçları.",
        "Install MX Linux with the MX Installer; covers Xfce, KDE and Fluxbox editions, automatic and custom disk layouts, GRUB installation, MX Tools, MX Updater, systemd selection and old-hardware tips."
      ),
      secureBoot: L(
        "MX 25 Secure Boot desteği sunar; ahs ve bazı KDE sürümleri Secure Boot ile açılmayabilir. Sorun yaşarsanız BIOS/UEFI'de Secure Boot'u kapatın.",
        "MX 25 supports Secure Boot; ahs and some KDE editions may not boot with it enabled. Disable Secure Boot in BIOS/UEFI if you hit problems."
      ),
      iso: {
        page: "https://mxlinux.org/download-links/",
        name: "MX-*-x64.iso",
        verify: L(
          "İndirme sayfasındaki SHA-256 özetiyle imajı doğrulayın. Xfce sürümü en yaygın olanıdır; KDE ve Fluxbox sürümleri de mevcuttur. Yeni donanım için ahs sürümünü tercih edebilirsiniz.",
          "Verify the image against the SHA-256 digest on the download page. Xfce is the most common edition; KDE and Fluxbox editions exist too. For newer hardware consider the ahs edition."
        )
      },
      installer: {
        kind: "mx",
        intro: L(
          "MX Linux, kendi geliştirdiği MX Installer (minstall) aracını kullanır. Kurucu; lisans, klavye, disk düzeni, kullanıcı, GRUB ve ağ paylaşımı adımlarını içerir.",
          "MX Linux uses its own MX Installer (minstall). It covers licence, keyboard, disk layout, user, GRUB and network sharing steps."
        ),
        extra: [
          L("Kurulum türünde 'Customize Disk Layout' seçeneği mevcut bölümleri kullanmanıza veya yenilerini oluşturmanıza izin verir; verilerinizi koruyun.", "Choose 'Customize Disk Layout' to use existing partitions or create new ones; protect your data."),
          L("GRUB'u hedef diske veya UEFI'de ESP bölümüne kurun; USB belleği hedef seçmeyin.", "Install GRUB to the target disk or the ESP on UEFI; never target the USB drive."),
          L("Günlük işler için normal kullanıcı hesabını kullanın; root parolası ayrıca belirlenir.", "Use the normal user account for daily work; the root password is set separately.")
        ],
        blocks: [
          D.code("İlk güncelleme", "First update", "sudo apt update && sudo apt upgrade", "MX Updater sistem tepsisinde güncellemeleri gösterir.", "MX Updater shows updates in the system tray."),
          D.callout("tip", "MX Tools", "MX Tools", "MX Tools içinde MX Snapshot (sistem yedeği), MX Boot Options, MX Cleanup, MX Network Assistant ve Nvidia Driver Installer gibi araçlar bulunur. MX Snapshot ile çalışan sisteminizin ISO'sunu oluşturabilirsiniz.", "MX Tools includes MX Snapshot (system backup), MX Boot Options, MX Cleanup, MX Network Assistant and Nvidia Driver Installer. MX Snapshot can create an ISO of your running system.")
        ]
      },
      drivers: {
        intro: L(
          "MX Linux, Debian Stable tabanlıdır; sürücüler APT ve MX Tools ile kurulur. MX Tools içindeki Nvidia Driver Installer ve Broadcom sürücü araçları işleri kolaylaştırır.",
          "MX Linux is based on Debian Stable; drivers are installed with APT and MX Tools. The Nvidia Driver Installer and Broadcom tools in MX Tools simplify setup."
        ),
        rows: [
          { label: L("NVIDIA", "NVIDIA"), text: L("MX Tools > Nvidia Driver Installer aracını çalıştırın veya terminalden sudo apt install nvidia-driver komutunu kullanın. Kurulumdan sonra yeniden başlatın.", "Run MX Tools > Nvidia Driver Installer or use sudo apt install nvidia-driver in a terminal. Reboot after installation.") },
          { label: L("Wi-Fi / Broadcom", "Wi-Fi / Broadcom"), cmd: "sudo apt install broadcom-sta-dkms", note: L("Yalnızca Broadcom kartlar içindir; diğer kartlar için firmware-iwlwifi gibi paketleri kurun. DKMS derlemesi için linux-headers paketi gerekir.", "Only for Broadcom cards; for other cards install packages such as firmware-iwlwifi. DKMS builds need the linux-headers package.") },
          { label: L("Bluetooth ve yazıcı", "Bluetooth and printing"), cmd: "sudo systemctl enable --now bluetooth cups", note: L("MX varsayılan olarak sysVinit kullanır; systemctl çalışmazsa sudo service bluetooth start komutunu kullanın.", "MX uses sysVinit by default; if systemctl is unavailable use sudo service bluetooth start.") }
        ]
      },
      desktop: {
        intro: L(
          "MX Linux Xfce sürümüyle gelir; KDE ve Fluxbox sürümleri de vardır. Xfce hafif ve kararlıdır, eski donanımda iyi çalışır.",
          "MX Linux ships with Xfce; KDE and Fluxbox editions are also available. Xfce is light and stable and runs well on old hardware."
        ),
        blocks: [
          D.callout("info", "systemd veya sysVinit", "systemd or sysVinit", "MX varsayılan olarak sysVinit ile açılır. systemd'ye ihtiyaç duyan bir uygulama kullanacaksanız önyükleme menüsündeki Gelişmiş seçeneklerden systemd girişini seçebilir veya MX Boot Options'tan varsayılanı değiştirebilirsiniz.", "MX boots with sysVinit by default. If an application needs systemd choose the systemd entry under Advanced options in the boot menu or change the default in MX Boot Options.")
        ]
      },
      pkg: "apt",
      pkgExtras: [
        { label: L("Flatpak", "Flatpak"), cmd: "sudo apt install flatpak\nflatpak remote-add --if-not-exists flathub https://flathub.org/repo/flathub.flatpakrepo", note: L("MX Paket Yöneticisi'nden de kurulabilir.", "Can also be installed from MX Package Installer.") },
        { label: L("MX Paket Yöneticisi", "MX Package Installer"), cmd: "mx-packageinstaller", note: L("MX depoları, Flatpak ve popüler uygulamalar için grafik araç.", "Graphical tool for MX repositories, Flatpak and popular applications.") }
      ],
      apps: ["firefox", "libreoffice", "vlc", "gimp", "keepassxc", "thunderbird", "vscodium", "transmission"],
      post: [
        L("MX Updater ile güncellemeleri yükleyin.", "Install updates with MX Updater."),
        L("MX Snapshot ile ilk sistem yedeğinizi oluşturun.", "Create your first system snapshot with MX Snapshot."),
        L("MX Tools içindeki MX Cleanup aracıyla gereksiz dosyaları temizleyebilirsiniz.", "Clean unnecessary files with MX Cleanup in MX Tools.")
      ],
      problems: [
        { title: L("Kurulum sonrası sistem açılmıyor", "System does not boot after installation"), text: L("Kurulumu yaptığınız BIOS/UEFI moduyla önyüklediğinizden emin olun. GRUB'u yanlış diske kurduysanız canlı USB'den MX Boot Repair aracını çalıştırın.", "Make sure you boot in the same BIOS/UEFI mode as the installation. If GRUB was installed to the wrong disk run MX Boot Repair from the live USB.") },
        { title: L("systemctl komutu çalışmıyor", "systemctl command does not work"), text: L("MX sysVinit kullanıyor olabilir. Servisler için sudo service <ad> start veya sudo service <ad> status kullanın; kalıcı açılış için sudo update-rc.d <ad> defaults. systemd ile açmak için önyükleme menüsünden systemd seçin.", "MX may be running sysVinit. Use sudo service <name> start or status for services and sudo update-rc.d <name> defaults for boot. To boot with systemd choose it in the boot menu.") }
      ],
      docs: [
        { label: L("MX Linux kullanım kılavuzu", "MX Linux user manual"), href: "https://mxlinux.org/manuals/", text: L("Kurulum ve MX Tools belgeleri.", "Installation and MX Tools documentation.") },
        { label: L("MX Linux forumu", "MX Linux forum"), href: "https://forum.mxlinux.org/", text: L("Topluluk desteği.", "Community support.") }
      ]
    },
    {
      id: "raspberry-pi-os",
      level: L("Kolay", "Easy"),
      time: L("15–30 dakika", "15–30 minutes"),
      disk: L("8 GB+ microSD (16 GB+ önerilir)", "8 GB+ microSD (16 GB+ recommended)"),
      ram: L("1 GB+ (Pi 3) / 4 GB+ önerilir", "1 GB+ (Pi 3) / 4 GB+ recommended"),
      method: L("Raspberry Pi Imager ile SD karta yazma", "Writing to SD card with Raspberry Pi Imager"),
      summary: L(
        "Raspberry Pi OS'u Raspberry Pi Imager ile SD karta yazın; özelleştirme ile kullanıcı, Wi-Fi, SSH ve yerel ayarlar, ilk açılış, raspi-config, güncellemeler, GPIO/kamera ve sorun giderme adımları.",
        "Write Raspberry Pi OS to a microSD card with Raspberry Pi Imager; use customisation for user, Wi-Fi, SSH and locale, then first boot, raspi-config, updates, GPIO/camera and troubleshooting."
      ),
      secureBoot: L(
        "Raspberry Pi firmware'i geleneksel UEFI Secure Boot kullanmaz; ek ayar gerekmez. Pi 4/5 için güncel EEPROM önerilir.",
        "Raspberry Pi firmware does not use traditional UEFI Secure Boot; no extra setting is needed. Current EEPROM is recommended on Pi 4/5."
      ),
      skipUsb: true,
      iso: {
        page: "https://www.raspberrypi.com/software/",
        name: "Raspberry Pi Imager",
        verify: L(
          "Raspberry Pi Imager'ı yalnızca raspberrypi.com/software adresinden indirin. Imager, indirilen imajın özetini resmî kaynakla karşılaştırır; yazma sonrası doğrulama seçeneğini açık bırakın.",
          "Download Raspberry Pi Imager only from raspberrypi.com/software. Imager checks the downloaded image digest against the official source; leave write verification enabled."
        )
      },
      installer: {
        kind: "none"
      },
      sections: [
        D.section("sd-kart", "hard-drive", "1. SD kartı Imager ile hazırlama", "1. Preparing the SD card with Imager", [
          D.p(
            "Raspberry Pi'de geleneksel bir disk kurulumu yoktur; işletim sistemi microSD karta veya USB SSD'ye yazılır. Bu rehber 64-bit Raspberry Pi OS'u Raspberry Pi 4/5 ve uyumlu modeller için anlatır.",
            "There is no traditional disk installation on Raspberry Pi; the operating system is written to a microSD card or USB SSD. This guide covers 64-bit Raspberry Pi OS on Pi 4/5 and compatible models."
          ),
          D.steps([
            ["Bilgisayarınıza Raspberry Pi Imager'ı kurun ve microSD kart okuyucuya takın.", "Install Raspberry Pi Imager on your computer and insert the microSD card into a reader."],
            ["'Raspberry Pi Device' bölümünde modelinizi seçin.", "Choose your model under 'Raspberry Pi Device'."],
            ["'Choose OS' bölümünde Raspberry Pi OS (64-bit) seçin; masaüstü istemiyorsanız Lite sürümünü seçin.", "Under 'Choose OS' pick Raspberry Pi OS (64-bit); choose Lite if you do not want a desktop."],
            ["'Choose Storage' bölümünde microSD kartınızı seçin.", "Select your microSD card under 'Choose Storage'."],
            ["'OS Customisation' bölümünde ana makine adı, kullanıcı adı/parola, Wi-Fi ülkesi (TR), SSID ve parola, dil/bölge ve klavye ayarlarını girin; SSH'yi etkinleştirin.", "In 'OS Customisation' set hostname, username/password, Wi-Fi country (TR), SSID and password, locale and keyboard; enable SSH."],
            ["'Write' düğmesine basın ve doğrulamanın bitmesini bekleyin. Kartı çıkarıp Pi'ye takın.", "Click 'Write' and wait for verification. Remove the card and insert it into the Pi."]
          ]),
          D.callout("warn", "Tüm SD kart silinir", "The whole SD card is erased", "Yazma işlemi karttaki tüm verileri siler. Yanlış depolama aygıtını seçmemek için boyutunu ve adını iki kez kontrol edin.", "Writing erases all data on the card. Double-check size and name to avoid selecting the wrong storage device.")
        ]),
        D.section("ilk-acilis", "key", "2. İlk açılış, SSH ve temel yapılandırma", "2. First boot, SSH and basic configuration", [
          D.steps([
            ["Pi'yi güç adaptörüne bağlayın (Pi 4/5 için resmî 15 W / 27 W adaptör önerilir); ilk açılış birkaç dakika sürebilir.", "Connect the Pi to its power supply (official 15 W / 27 W for Pi 4/5 recommended); first boot can take a few minutes."],
            ["Masaüstünde ilk açılış sihirbazını tamamlayın: ülke, dil, saat dilimi ve Wi-Fi.", "Complete the first-boot wizard on the desktop: country, language, timezone and Wi-Fi."],
            ["Uzak erişim için: ssh kullanici@hostname.local (Imager'da SSH'yi etkinleştirdiyseniz).", "For remote access: ssh user@hostname.local (if you enabled SSH in Imager)."],
            ["Terminali açıp sudo raspi-config komutuyla yerel ayarları, arayüzleri (kamera, I2C, SPI) ve performans seçeneklerini yönetin.", "Open a terminal and use sudo raspi-config to manage localisation, interfaces (camera, I2C, SPI) and performance options."]
          ]),
          D.code("Güncelleme ve sağlık kontrolü", "Update and health check", "sudo apt update && sudo apt full-upgrade\nsudo rpi-eeprom-update\nvcgencmd measure_temp\nvcgencmd get_throttled", "get_throttled çıktısı 0x0 değilse güç veya sıcaklık sorunu vardır. EEPROM güncellemesi Pi 4/5 için önerilir.", "If get_throttled is not 0x0 there is a power or thermal issue. EEPROM update is recommended for Pi 4/5."),
          D.callout("tip", "SSH ve VNC", "SSH and VNC", "SSH'yi yalnızca güçlü parola veya SSH anahtarıyla kullanın. VNC sunucusunu raspi-config > Interface Options > VNC bölümünden etkinleştirebilirsiniz.", "Use SSH with a strong password or SSH key only. Enable the VNC server in raspi-config > Interface Options > VNC.")
        ])
      ],
      drivers: {
        intro: L(
          "Raspberry Pi OS, Pi donanımı için gerekli tüm sürücüleri ve firmware'i imajla getirir. Ek donanım (USB Wi-Fi, ses kartı, kamera) için firmware paketleri veya yapılandırma dosyası düzenlemesi gerekebilir.",
          "Raspberry Pi OS ships every driver and firmware needed for Pi hardware. Extra hardware (USB Wi-Fi, sound cards, cameras) may need firmware packages or config file edits."
        ),
        rows: [
          { label: L("Kamera", "Camera"), cmd: "sudo raspi-config", note: L("Interface Options > Camera (Pi 4 ve öncesi) veya Legacy Camera bağlantılarını etkinleştirin; Pi 5'te libcamera kullanılır.", "Enable Interface Options > Camera (Pi 4 and earlier) or legacy camera links; Pi 5 uses libcamera.") },
          { label: L("Ses ve ekran", "Audio and display"), cmd: "sudo raspi-config", note: L("System Options > Audio ve Display Options bölümlerinden çıkış aygıtını ve çözünürlüğü seçin. config.txt dosyası /boot/firmware/config.txt konumundadır.", "Choose output device and resolution in System Options > Audio and Display Options. config.txt lives at /boot/firmware/config.txt.") },
          { label: L("Wi-Fi ülke kodu", "Wi-Fi country code"), cmd: "sudo raspi-config", note: L("Localisation Options > WLAN Country bölümünden TR seçin; aksi halde 5 GHz ağlar görünmeyebilir.", "Set TR in Localisation Options > WLAN Country; otherwise 5 GHz networks may be hidden.") }
        ]
      },
      desktop: {
        intro: L(
          "Raspberry Pi OS masaüstü sürümü hafif LXDE/PIXEL masaüstüyle gelir; Pi 5'te Wayland tabanlı oturum kullanılabilir. Lite sürümünde masaüstü yoktur; sunucu veya başsız kullanım içindir.",
          "The desktop edition of Raspberry Pi OS uses the lightweight LXDE/PIXEL desktop; a Wayland-based session is available on Pi 5. The Lite edition has no desktop and suits servers or headless use."
        ),
        blocks: [
          D.callout("tip", "Başsız kullanım", "Headless use", "Lite sürümünde masaüstü olmadığından SSH ve Wi-Fi ayarlarını Imager'ın özelleştirme ekranında mutlaka yapın. Ekran paylaşımı için VNC veya xrdp kurabilirsiniz.", "Since the Lite edition has no desktop configure SSH and Wi-Fi in Imager's customisation screen. For remote desktops install VNC or xrdp.")
        ]
      },
      pkg: "apt",
      pkgExtras: [
        { label: L("Pi araçları", "Pi tools"), cmd: "sudo apt install raspi-config rpi-eeprom", note: L("raspi-config ve EEPROM araçları genellikle kurulu gelir.", "raspi-config and EEPROM tools are usually installed.") },
        { label: L("Flatpak", "Flatpak"), cmd: "sudo apt install flatpak\nflatpak remote-add --if-not-exists flathub https://flathub.org/repo/flathub.flatpakrepo", note: L("ARM64 uyumlu Flatpak uygulamaları için.", "For ARM64 compatible Flatpak applications.") }
      ],
      apps: ["chromium", "firefox", "libreoffice", "vlc", "gimp", "keepassxc", "vscodium", "transmission"],
      post: [
        L("sudo apt update && sudo apt full-upgrade komutlarını düzenli çalıştırın.", "Run sudo apt update && sudo apt full-upgrade regularly."),
        L("vcgencmd get_throttled çıktısını kontrol ederek güç ve sıcaklık sorunlarını erken yakalayın.", "Check vcgencmd get_throttled to catch power and thermal issues early."),
        L("SSH'yi varsayılan parola yerine anahtar tabanlı erişimle kullanın.", "Use key-based SSH access instead of default passwords.")
      ],
      problems: [
        { title: L("Ekran gelmiyor", "No display"), text: L("Güç LED'ini ve kartın doğru yuvaya takıldığını kontrol edin. HDMI kablosunu Pi açılmadan önce takın; Pi 4/5'te etkin mikro-HDMI portunu kullanın. config.txt dosyasında gereksiz video ayarlarını kaldırın.", "Check the power LED and that the card is seated. Connect HDMI before powering the Pi and use the correct micro-HDMI port on Pi 4/5. Remove custom video settings from config.txt.") },
        { title: L("Wi-Fi ağları görünmüyor", "Wi-Fi networks not visible"), text: L("raspi-config > Localisation Options > WLAN Country bölümünden TR seçin; 5 GHz ağlar için doğru ülke kodu gerekir. Imager'da girilen Wi-Fi bilgilerini doğrulayın; özel karakter içeren SSID'lerde sorun olabilir.", "Set TR in raspi-config > Localisation Options > WLAN Country; 5 GHz networks need the correct country code. Verify the Wi-Fi details entered in Imager; special characters in SSIDs can cause problems.") },
        { title: L("Sarı şimşek / düşük performans", "Yellow lightning bolt / low performance"), text: L("Yetersiz güç adaptörü voltaj düşüşüne neden olur; resmî adaptör veya yeterli akım veren kaliteli kablo kullanın. vcgencmd get_throttled çıktısında 0x50000 biti voltaj düşüşünü gösterir. Soğutucu eklemeyi düşünün.", "An underpowered adapter causes voltage drops; use the official adapter or a good cable with enough current. Bit 0x50000 in vcgencmd get_throttled indicates under-voltage. Consider cooling.") }
      ],
      docs: [
        { label: L("Raspberry Pi belgeleri", "Raspberry Pi documentation"), href: "https://www.raspberrypi.com/documentation/", text: L("Kurulum, yapılandırma ve donanım belgeleri.", "Installation, configuration and hardware documentation.") },
        { label: L("Raspberry Pi Imager", "Raspberry Pi Imager"), href: "https://www.raspberrypi.com/software/", text: L("İmaj yazıcı indirme sayfası.", "Imager download page.") }
      ]
    },
    {
      id: "tails",
      level: L("Kolay", "Easy"),
      time: L("15–30 dakika", "15–30 minutes"),
      disk: L("8 GB+ USB (kalıcı depolama için 16 GB+)", "8 GB+ USB (16 GB+ for persistent storage)"),
      ram: L("2 GB+ (4 GB+ önerilir)", "2 GB+ (4 GB+ recommended)"),
      method: L("Tails USB imajı ve kalıcı depolama", "Tails USB image and persistent storage"),
      summary: L(
        "Tails'i USB'ye yazıp canlı çalıştırın; doğrulama, ilk açılış, Tor bağlantısı, Kalıcı Depolama ve Additional Software, güncellemeler, güvenli kullanım kuralları ve sorun giderme adımları.",
        "Write Tails to USB and run it live; verification, first boot, Tor connection, Persistent Storage and Additional Software, updates, safe usage rules and troubleshooting."
      ),
      secureBoot: L(
        "Tails imajı Secure Boot için imzasızdır; BIOS/UEFI'de Secure Boot'u kapatın.",
        "The Tails image is not signed for Secure Boot; disable Secure Boot in BIOS/UEFI."
      ),
      iso: {
        page: "https://tails.net/install/",
        name: "tails-amd64-*.img",
        verify: L(
          "Tails imajını indirdikten sonra resmî imza doğrulamasını mutlaka yapın: tails.net/install/download sayfasındaki adımları izleyin veya Tails Updater'ın doğrulama özelliğini kullanın. İmzası doğrulanmamış Tails imajını kullanmayın.",
          "Always verify the Tails image after downloading: follow the steps on tails.net/install/download or use Tails Updater's verification. Never use an unverified Tails image."
        )
      },
      installer: {
        kind: "none"
      },
      sections: [
        D.section("ilk-acilis", "key", "İlk açılış, Tor ve kalıcı depolama", "First boot, Tor and persistent storage", [
          D.p(
            "Tails diske kurulmaz; USB'den canlı çalışır ve kapatıldığında tüm izleri siler. Kalıcı olmasını istediğiniz ayarlar ve dosyalar için şifreli Kalıcı Depolama oluşturmanız gerekir. Yalnızca resmî Tails USB imajını kullanın.",
            "Tails is not installed to disk; it runs live from USB and leaves no trace at shutdown. To keep settings and files you must create encrypted Persistent Storage. Use only the official Tails USB image."
          ),
          D.steps([
            ["USB'den önyükleyin; Tails Boot Menu'de 'Tails' seçeneğini seçin ve Welcome Screen'in açılmasını bekleyin.", "Boot from USB, choose 'Tails' in the Tails Boot Menu and wait for the Welcome Screen."],
            ["Dil olarak Türkçe'yi, klavye düzeninde Türkçe Q'yu seçin.", "Choose Turkish as language and Turkish Q as keyboard layout."],
            ["Ağ bağlantınızı yapılandırın; sansürlü veya güvenilmeyen ağlarda köprü (bridge) seçeneklerini kullanın.", "Configure networking; on censored or untrusted networks use bridge options."],
            ["'Connect to Tor' seçeneğiyle Tor'a bağlanın; bağlantı kurulana kadar bekleyin.", "Connect to Tor and wait until the connection is established."],
            ["İsterseniz '+ Kalıcı Depolama' bölümünden güçlü bir parolayla kalıcı depolama oluşturun ve Additional Software ile kalıcı olmasını istediğiniz paketleri ekleyin.", "If you want, create persistent storage with a strong passphrase under '+ Persistent Storage' and add packages to keep with Additional Software."],
            ["Tor Browser açıldığında bağlantıyı doğrulayın: check.torproject.org sayfasını ziyaret edin.", "When Tor Browser opens verify the connection by visiting check.torproject.org."]
          ]),
          D.callout("warn", "Tails anonimlik sağlar, kimlik korumaz", "Tails provides anonymity, not identity protection", "Kişisel hesaplarınıza giriş yapmak, aynı anda başka bir tarayıcı kullanmak veya USB'yi güvenilmeyen bilgisayarlarda takmak anonimliğinizi riske atabilir. Tehdit modelinizi sitedeki gizlilik rehberiyle birlikte planlayın.", "Signing into personal accounts, using another browser at the same time or plugging the USB into untrusted computers can compromise anonymity. Plan your threat model with the site's privacy guide.")
        ]),
        D.section("kullanim", "shield-check", "Günlük kullanım ve güncellemeler", "Daily use and updates", [
          D.checklist([
            ["Kalıcı Depolama parolanızı unutmayın; parola olmadan kalıcı verilere erişilemez.", "Remember your persistent storage passphrase; without it the persistent data cannot be read."],
            ["Tails'i düzenli güncelleyin: Tails Updater otomatik güncelleme sunar; büyük yükseltmeler için yeni USB imajı gerekir.", "Keep Tails updated regularly: Tails Updater offers automatic upgrades; major upgrades require a new USB image."],
            ["Ek paketleri Additional Software'ye eklemek için Kalıcı Depolama'yı etkinleştirmiş olmanız gerekir.", "Adding extra packages persistently requires Persistent Storage to be enabled."],
            ["Kalıcı verilerinizi düzenli olarak şifreli bir yedeğe kopyalayın.", "Copy your persistent data to an encrypted backup regularly."]
          ]),
          D.code("Güncelleme durumu", "Update status", "tails-upgrade-frontend\nsudo apt update && sudo apt upgrade", "Grafik arayüzde Tails Updater'ı kullanın; apt ile yapılan güncellemeler yalnızca o oturumda kalır.", "Use Tails Updater in the GUI; apt updates only last for the current session."),
          D.callout("tip", "Kalıcı depolama alanı", "Persistent storage space", "Kalıcı Depolama, USB'nin kalan alanının bir kısmını LUKS ile şifreler. Yalnızca gerçekten saklamak istediğiniz verileri seçin; geçici dosyalar için kalıcılık gerekmez.", "Persistent Storage encrypts part of the remaining USB space with LUKS. Choose only the data you really need to keep; temporary files do not need persistence.")
        ])
      ],
      drivers: {
        intro: L(
          "Tails, Linux çekirdeği ve özgür firmware paketleriyle gelir; çoğu dizüstü ve masaüstü bilgisayarda çalışır. Yeni veya özel donanımlarda Wi-Fi ya da ekran kartı desteği sınırlı olabilir.",
          "Tails ships the Linux kernel and free firmware packages and works on most laptops and desktops. Support for very new or unusual hardware, especially Wi-Fi or GPUs, can be limited."
        ),
        rows: [
          { label: L("Wi-Fi", "Wi-Fi"), text: L("Desteklenen kartlar Tails açılışında otomatik tanınır; ağ ayarlarından bağlanın. Tanınmayan kartlar için özgür olmayan firmware gerekebilir ve Tails bunları varsayılan olarak içermez.", "Supported cards are recognised at boot; connect from network settings. Unrecognised cards may need non-free firmware that Tails does not include by default.") },
          { label: L("NVIDIA ekran kartları", "NVIDIA graphics"), text: L("Tails açık kaynak nouveau sürücüsünü kullanır; bazı yeni NVIDIA kartlarda açılış sorunları olabilir. Sorun yaşarsanız önyükleme menüsünden troubleshooting seçeneklerini deneyin.", "Tails uses the open-source nouveau driver; some very new NVIDIA cards can have boot problems. If so try the troubleshooting options in the boot menu.") }
        ]
      },
      desktop: {
        intro: L(
          "Tails GNOME masaüstünün özelleştirilmiş bir sürümünü kullanır. Tor Browser, Thunderbird, KeePassXC, OnionShare ve GnuPG gibi gizlilik araçları hazır gelir.",
          "Tails uses a customised GNOME desktop. Privacy tools such as Tor Browser, Thunderbird, KeePassXC, OnionShare and GnuPG are included."
        ),
        blocks: [
          D.callout("tip", "Uygulamalar", "Applications", "Yeni uygulamaları yalnızca güvenilir kaynaklardan kurun ve kalıcı olması için Additional Software'ye ekleyin. Tor Browser dışındaki tarayıcılar trafiğinizi Tor üzerinden yönlendirmez.", "Install new software only from trusted sources and add it to Additional Software for persistence. Browsers other than Tor Browser do not route traffic through Tor.")
        ]
      },
      pkg: "tails",
      apps: ["firefox", "keepassxc", "thunderbird", "element", "veracrypt", "transmission"],
      post: [
        L("Tails Updater'ı düzenli kontrol edin ve güncellemeleri yükleyin.", "Check Tails Updater regularly and install updates."),
        L("Kalıcı depolama kullanıyorsanız parolanızı ve yedeklerinizi güvenli tutun.", "If you use persistent storage keep your passphrase and backups secure."),
        L("Şüpheli bir durumda USB'yi yeniden yazın; Tails her oturumda temiz başlar.", "If in doubt reflash the USB; Tails starts clean every session.")
      ],
      problems: [
        { title: L("Tor bağlantısı kurulamıyor", "Tor cannot connect"), text: L("Ağ ve saat ayarlarını kontrol edin; sansürlü ağlarda Welcome Screen'de köprü (bridge) seçeneklerini kullanın. Bağlantı birkaç dakika sürebilir; sabırla bekleyin.", "Check network and clock; on censored networks use the bridge options in the Welcome Screen. Connection can take a few minutes; wait patiently.") },
        { title: L("Kalıcı Depolama seçeneği görünmüyor", "Persistent Storage option is missing"), text: L("USB belleğin 8 GB'dan büyük ve kalan boş alanının olması gerekir. Kalıcı depolama yalnızca USB'den önyüklendiğinizde ve Tails USB'siyle çalışırken oluşturulabilir.", "The USB drive must be larger than 8 GB with free space remaining. Persistent storage can only be created when booted from and running the Tails USB.") },
        { title: L("Yeni sürüme yükseltme yapılamıyor", "Upgrade to a new release fails"), text: L("Büyük sürüm yükseltmeleri otomatik güncelleme ile gelmez; resmî siteden yeni imajı indirip USB'yi yeniden yazmanız ve kalıcı depolamayı korumanız gerekir. Imajı doğrulamayı unutmayın.", "Major upgrades are not delivered by automatic update; download the new image from the official site, reflash the USB and keep persistent storage. Verify the image.") }
      ],
      docs: [
        { label: L("Tails kurulum belgeleri", "Tails installation documentation"), href: "https://tails.net/install/", text: L("Resmî indirme, doğrulama ve yazma adımları.", "Official download, verification and writing steps.") },
        { label: L("Tails belgeleri", "Tails documentation"), href: "https://tails.net/doc/", text: L("Kalıcı depolama, Tor ve güvenlik rehberleri.", "Persistent storage, Tor and security guides.") }
      ]
    },
    {
      id: "antix",
      level: L("Orta", "Intermediate"),
      time: L("20–35 dakika", "20–35 minutes"),
      disk: L("8 GB+ (masaüstü için 15 GB+)", "8 GB+ (15 GB+ for desktop)"),
      ram: L("256 MB+ (masaüstü için 512 MB+)", "256 MB+ (512 MB+ for desktop)"),
      method: L("antiX kurucusu (grafik)", "antiX installer (graphical)"),
      summary: L(
        "Eski bilgisayarlar için hafif antiX Linux'u kurun; IceWM, Fluxbox ve Xfce oturumları, sysVinit/runit seçenekleri, otomatik ve özel bölümleme, GRUB, antiX Control Centre, APT ve düşük kaynak ipuçları.",
        "Install antiX Linux for old computers; covers IceWM, Fluxbox and Xfce sessions, sysVinit/runit options, automatic and custom partitioning, GRUB, antiX Control Centre, APT and low-resource tips."
      ),
      secureBoot: L(
        "antiX imajları Secure Boot için imzasızdır; BIOS/UEFI'de Secure Boot'u kapatın.",
        "antiX images are not signed for Secure Boot; disable Secure Boot in BIOS/UEFI."
      ),
      iso: {
        page: "https://antixlinux.com/download/",
        name: "antiX-*-x64-full.iso",
        verify: L(
          "İndirme sayfasındaki SHA-256 özetiyle imajı doğrulayın. 64-bit sistemler için x64, 32-bit eski makineler için x86 (i386) imajını seçin. Full sürüm masaüstü araçlarını içerir.",
          "Verify the image against the SHA-256 digest on the download page. Choose the x64 image for 64-bit systems and x86 (i386) for 32-bit old machines. The full edition includes desktop tools."
        )
      },
      installer: {
        kind: "antix",
        intro: L(
          "antiX, MEPIS geleneğinden gelen kendi grafik kurucusunu kullanır. Kurulum; klavye, bölümlendirme, kullanıcı, kök parolası ve önyükleyici adımlarından oluşur.",
          "antiX uses its own graphical installer derived from MEPIS. Setup covers keyboard, partitioning, user, root password and bootloader."
        ),
        extra: [
          L("Kurulum türünde otomatik kurulumu seçebilir veya mevcut bölümleri kullanabilirsiniz; verilerinizi yedekleyin.", "Choose automatic installation or use existing partitions; back up your data."),
          L("antiX varsayılan olarak sysVinit kullanır; bazı sürümlerde runit seçeneği de sunulur.", "antiX uses sysVinit by default; some releases also offer a runit option."),
          L("Kurulumdan sonra antiX Control Centre üzerinden masaüstü, ağ ve sistem ayarlarını yönetin.", "After installation manage desktop, network and system settings from the antiX Control Centre.")
        ],
        blocks: [
          D.code("İlk güncelleme", "First update", "sudo apt update && sudo apt upgrade", "antiX, Debian Stable tabanlıdır; güvenlik güncellemelerini düzenli yükleyin.", "antiX is based on Debian Stable; install security updates regularly."),
          D.callout("tip", "Eski donanım", "Old hardware", "antiX'i düşük RAM'li makinelerde IceWM veya Fluxbox oturumuyla kullanın; Xfce daha ağır gelebilir. Gereksiz servisleri antiX Control Centre > Services bölümünden kapatın.", "Use antiX with the IceWM or Fluxbox session on low-RAM machines; Xfce may be heavier. Disable unnecessary services from antiX Control Centre > Services.")
        ]
      },
      drivers: {
        intro: L(
          "antiX, düşük kaynaklı ve eski donanımda çalışmak üzere tasarlandığı için sürücüler çekirdek ve firmware paketleriyle gelir. Ekran kartı sürücüleri için antiX Control Centre araçlarını veya APT'yi kullanın.",
          "antiX is designed for low-resource and older hardware, so drivers come with the kernel and firmware packages. Use antiX Control Centre tools or APT for graphics drivers."
        ),
        rows: [
          { label: L("Ekran kartı", "Graphics"), cmd: "sudo apt install xserver-xorg-video-intel xserver-xorg-video-amdgpu", note: L("antiX Control Centre > Hardware bölümündeki ekran kartı aracını da deneyebilirsiniz. NVIDIA için nvidia-driver paketi gerekir.", "You can also try the graphics tool in antiX Control Centre > Hardware. NVIDIA needs the nvidia-driver package.") },
          { label: L("Wi-Fi", "Wi-Fi"), cmd: "sudo apt install firmware-iwlwifi firmware-realtek firmware-brcm80211", note: L("Kartınıza uygun firmware paketini kurun; antiX'in ağ aracı (ceni) ile bağlanın.", "Install the firmware matching your card and connect with antiX's network tool (ceni).") },
          { label: L("Yazıcı", "Printing"), cmd: "sudo apt install cups system-config-printer", note: L("Servisi başlatmak için sudo service cups start kullanın.", "Use sudo service cups start to start the service.") }
        ]
      },
      desktop: {
        intro: L(
          "antiX; IceWM, Fluxbox ve Xfce masaüstü seçenekleriyle gelir. Oturum seçimini giriş ekranından veya kurulum sırasında yapabilirsiniz; IceWM en hafif seçenektir.",
          "antiX offers IceWM, Fluxbox and Xfce desktops. Pick the session at the login screen or during installation; IceWM is the lightest option."
        ),
        blocks: [
          D.callout("tip", "antiX araçları", "antiX tools", "antiX Control Centre; masaüstü, ağ, donanım, servisler ve kullanıcı yönetimi için tek durak noktasıdır. Yeni başlayanlar için ayrıca 'antiX Magic' veya yardım belgelerine bakın.", "antiX Control Centre is the one-stop place for desktop, network, hardware, services and users. Beginners can also look at antiX Magic or the help documentation.")
        ]
      },
      pkg: "apt",
      pkgExtras: [
        { label: L("FLUXbox/IceWM paketleri", "IceWM/Fluxbox packages"), cmd: "sudo apt install icewm fluxbox", note: L("Hafif pencere yöneticileri.", "Lightweight window managers.") },
        { label: L("Flatpak", "Flatpak"), cmd: "sudo apt install flatpak", note: L("Eski donanımda Flatpak uygulamaları RAM kullanımını artırabilir.", "Flatpak apps may increase RAM use on old hardware.") }
      ],
      apps: ["firefox", "libreoffice", "vlc", "gimp", "keepassxc", "thunderbird", "transmission", "htop"],
      post: [
        L("antiX Control Centre'dan gereksiz servisleri kapatarak RAM kullanımını azaltın.", "Reduce RAM use by disabling unnecessary services in antiX Control Centre."),
        L("Güncellemeleri düzenli yükleyin.", "Install updates regularly.")
      ],
      problems: [
        { title: L("Ses çalışmıyor", "Audio does not work"), text: L("Terminalde alsamixer komutunu açıp kanalları unmute edin ve ses seviyesini yükseltin; ses kartının seçili olduğundan emin olun. Gerekirse alsaconf çalıştırın.", "Open alsamixer in a terminal, unmute channels and raise volume; ensure the correct sound card is selected. Run alsaconf if needed.") },
        { title: L("Kurulum sonrası GRUB açılmıyor", "GRUB does not start after installation"), text: L("Kurulumu BIOS veya UEFI moduna uygun yapın; canlı USB'den antiX Boot Repair aracını veya GRUB'u yeniden kurmayı deneyin. UEFI'de ESP bölümünün seçildiğinden emin olun.", "Install in the mode matching your firmware; from the live USB try antiX Boot Repair or reinstall GRUB. On UEFI make sure the ESP was selected.") }
      ],
      docs: [
        { label: L("antiX belgeleri", "antiX documentation"), href: "https://antixlinux.com/documentation/", text: L("Kurulum ve kullanım belgeleri.", "Installation and usage documentation.") },
        { label: L("antiX forumu", "antiX forum"), href: "https://www.antixforum.com/", text: L("Topluluk desteği.", "Community support.") }
      ]
    },
    {
      id: "lubuntu",
      level: L("Kolay", "Easy"),
      time: L("20–35 dakika", "20–35 minutes"),
      disk: L("20 GB+", "20 GB+"),
      ram: L("1 GB+ (2 GB+ önerilir)", "1 GB+ (2 GB+ recommended)"),
      method: L("Lubuntu Calamares kurucusu", "Lubuntu Calamares installer"),
      summary: L(
        "Lubuntu'yu Calamares ile kurun; LXQt masaüstü, düşük kaynak kullanımı, disk bölümlendirme, APT ve Snap, sürücüler, Flatpak ve eski donanım için performans ipuçları.",
        "Install Lubuntu with Calamares; covers the LXQt desktop, low resource usage, disk partitioning, APT and Snap, drivers, Flatpak and performance tips for old hardware."
      ),
      secureBoot: L(
        "Lubuntu imajları Ubuntu tabanlı olarak imzalıdır; Secure Boot açıkken kurulum yapılabilir. Üçüncü taraf sürücüler MOK parolası isteyebilir.",
        "Lubuntu images are Ubuntu-based and signed; installation works with Secure Boot enabled. Third-party drivers may ask for a MOK password."
      ),
      iso: {
        page: "https://lubuntu.me/downloads/",
        name: "lubuntu-*-desktop-amd64.iso",
        verify: L(
          "İndirme sayfasındaki SHA-256 özetiyle imajı doğrulayın. Lubuntu'nun LTS sürümü destek süresi açısından önerilir.",
          "Verify the image against the SHA-256 digest on the download page. Lubuntu's LTS release is recommended for support longevity."
        )
      },
      installer: {
        kind: "calamares",
        intro: L(
          "Lubuntu, hafif LXQt masaüstüyle gelen resmî Ubuntu türevidir ve Calamares kurucusunu kullanır. Kurulum; dil, klavye, disk, kullanıcı ve önyükleyici adımlarından oluşur.",
          "Lubuntu is the official Ubuntu flavour with the lightweight LXQt desktop and uses the Calamares installer. Setup covers language, keyboard, disk, user and bootloader."
        ),
        extra: [
          L("Kurulumda ek codec'ler veya üçüncü taraf yazılımlar istenirse yalnızca ihtiyacınız olanları işaretleyin.", "If tips or optional updates are offered tick only the ones you need."),
          L("Temiz kurulum için diski silin; çift önyükleme için manuel bölümlendirme yapın.", "Erase the disk for a clean install; use manual partitioning for dual-boot."),
          L("Düşük kaynaklı sistemlerde gereksiz servisleri ve başlangıç uygulamalarını kapatın.", "On low-resource systems disable unnecessary services and startup applications.")
        ],
        blocks: [
          D.code("İlk güncelleme", "First update", "sudo apt update && sudo apt upgrade", "Güncellemelerden sonra yeniden başlatın.", "Reboot after updates.")
        ]
      },
      drivers: {
        intro: L(
          "Lubuntu, Ubuntu depolarını ve ubuntu-drivers aracını kullanır. Hafif bir dağıtım olsa da grafik ve ağ sürücüleri aynı şekilde kurulur.",
          "Lubuntu uses Ubuntu repositories and ubuntu-drivers. Although it is a lightweight distribution, graphics and network drivers are installed the same way."
        ),
        rows: [
          { label: L("NVIDIA", "NVIDIA"), cmd: "sudo ubuntu-drivers install", note: L("Kurulumdan sonra yeniden başlatın; Secure Boot'ta MOK parolası gerekebilir.", "Reboot after installation; a MOK password may be needed with Secure Boot.") },
          { label: L("AMD / Intel", "AMD / Intel"), cmd: "sudo apt install mesa-va-drivers mesa-vulkan-drivers", note: L("Vulkan paketleri oyun ve video için.", "Vulkan packages for gaming and video.") },
          { label: L("Bluetooth ve yazıcı", "Bluetooth and printing"), cmd: "sudo systemctl enable --now bluetooth cups", note: L("Sistem ayarlarından aygıt ekleyin.", "Add devices from system settings.") }
        ]
      },
      desktop: {
        intro: L(
          "Lubuntu, Qt tabanlı LXQt masaüstünü kullanır; düşük RAM ve eski işlemcilerde akıcı bir deneyim hedefler. Görünümü LXQt Configuration Center'dan özelleştirebilirsiniz.",
          "Lubuntu uses the Qt-based LXQt desktop and targets a responsive experience on low RAM and older CPUs. Customise it from the LXQt Configuration Center."
        ),
        blocks: [
          D.callout("tip", "Performans", "Performance", "Oturum açılışında başlayan uygulamaları LXQt Session Settings > Autostart bölümünden kapatın. Görsel efektler yerine düz renkler ve hafif bir tema seçin.", "Disable startup apps in LXQt Session Settings > Autostart. Prefer flat colours and a light theme over visual effects.")
        ]
      },
      pkg: "apt",
      pkgExtras: [
        { label: L("Snap güncelleme", "Snap refresh"), cmd: "sudo snap refresh", note: L("Ubuntu Snap desteği kurulu gelir.", "Ubuntu Snap support is installed.") },
        { label: L("Flatpak", "Flatpak"), cmd: "sudo apt install flatpak", note: L("Masaüstü uygulamaları için.", "For desktop applications.") }
      ],
      apps: ["firefox", "libreoffice", "vlc", "gimp", "keepassxc", "thunderbird", "vscodium", "transmission"],
      post: [
        L("Güncellemeleri düzenli yükleyin ve gereksiz başlangıç uygulamalarını kapatın.", "Install updates regularly and disable unnecessary startup apps."),
        L("RAM kullanımını izlemek için htop kurabilirsiniz: sudo apt install htop.", "Install htop to monitor RAM use: sudo apt install htop.")
      ],
      problems: [
        { title: L("Sistem yavaş", "System is slow"), text: L("RAM ve disk kullanımını htop ve df -h ile kontrol edin. LXQt oturum ayarlarından başlangıç uygulamalarını kapatın; tarayıcıda çok sayıda sekme açmayın. SSD'ye geçiş büyük fark yaratır.", "Check RAM and disk use with htop and df -h. Disable startup apps in LXQt session settings and avoid many browser tabs. An SSD makes a big difference.") },
        { title: L("Ekran kartı sürücüsü sorunu", "Graphics driver problem"), text: L("ubuntu-drivers list çıktısını kontrol edin; NVIDIA için ubuntu-drivers install çalıştırın. Wayland oturumu yerine X11 seçeneğini deneyin.", "Check ubuntu-drivers list; run ubuntu-drivers install for NVIDIA. Try an X11 session instead of Wayland.") }
      ],
      docs: [
        { label: L("Lubuntu el kitabı", "Lubuntu manual"), href: "https://manual.lubuntu.me/", text: L("Kurulum ve LXQt kullanımı.", "Installation and LXQt usage.") },
        { label: L("Lubuntu indirme sayfası", "Lubuntu download page"), href: "https://lubuntu.me/downloads/", text: L("Sürümler ve sağlama toplamları.", "Releases and checksums.") }
      ]
    },
    {
      id: "kubuntu",
      level: L("Kolay", "Easy"),
      time: L("20–35 dakika", "20–35 minutes"),
      disk: L("25 GB+", "25 GB+"),
      ram: L("4 GB+", "4 GB+"),
      method: L("Kubuntu Calamares kurucusu", "Kubuntu Calamares installer"),
      summary: L(
        "Kubuntu'yu Calamares ile kurun; KDE Plasma masaüstü, Discover ve KDE uygulamaları, LTS güncellemeleri, NVIDIA sürücüleri, APT ve Snap, Flatpak ve KDE özelleştirmeleri hakkında ayrıntılı rehber.",
        "Install Kubuntu with Calamares; a detailed guide to the KDE Plasma desktop, Discover and KDE apps, LTS updates, NVIDIA drivers, APT and Snap, Flatpak and KDE customisation."
      ),
      secureBoot: L(
        "Kubuntu imajları imzalıdır; Secure Boot açıkken kurulum yapılabilir. Üçüncü taraf sürücüler MOK parolası isteyebilir.",
        "Kubuntu images are signed; installation works with Secure Boot enabled. Third-party drivers may ask for a MOK password."
      ),
      iso: {
        page: "https://kubuntu.org/download/",
        name: "kubuntu-*-desktop-amd64.iso",
        verify: L(
          "İndirme sayfasındaki SHA-256 özetiyle imajı doğrulayın. Uzun destek için LTS sürümünü tercih edin.",
          "Verify the image against the SHA-256 digest on the download page. Prefer the LTS release for long support."
        )
      },
      installer: {
        kind: "calamares",
        intro: L(
          "Kubuntu, KDE Plasma masaüstüyle gelen resmî Ubuntu türevidir ve Calamares kurucusunu kullanır. Kurulum adımları dil, klavye, disk, kullanıcı ve önyükleyiciyi içerir.",
          "Kubuntu is the official Ubuntu flavour with KDE Plasma and uses the Calamares installer. Setup covers language, keyboard, disk, user and bootloader."
        ),
        extra: [
          L("Kurulum türünde LVM ve şifreleme seçenekleri için gelişmiş seçeneklere bakabilirsiniz.", "Check advanced options for LVM and encryption on the installation type screen."),
          L("İlk açılışta Discover güncelleme bildirimlerini takip edin.", "Follow Discover update notifications on first boot.")
        ],
        blocks: [
          D.code("İlk güncelleme", "First update", "sudo apt update && sudo apt upgrade\nsudo snap refresh", "KDE uygulamaları Discover üzerinden de güncellenebilir.", "KDE applications can also be updated through Discover.")
        ]
      },
      drivers: {
        intro: L(
          "Kubuntu, Ubuntu depoları ve ubuntu-drivers aracıyla sürücüleri yönetir. KDE Plasma'nın Wayland oturumu güncel NVIDIA sürücüleriyle daha iyi çalışır.",
          "Kubuntu manages drivers with Ubuntu repositories and ubuntu-drivers. KDE Plasma's Wayland session works better with current NVIDIA drivers."
        ),
        rows: [
          { label: L("NVIDIA", "NVIDIA"), cmd: "sudo ubuntu-drivers install", note: L("Kurulumdan sonra yeniden başlatın; Secure Boot'ta MOK parolası girebilirsiniz.", "Reboot after installation; a MOK password may be requested with Secure Boot.") },
          { label: L("AMD / Intel", "AMD / Intel"), cmd: "sudo apt install mesa-va-drivers mesa-vulkan-drivers", note: L("Oyun ve video hızlandırma için.", "For gaming and video acceleration.") },
          { label: L("Bluetooth ve yazıcı", "Bluetooth and printing"), cmd: "sudo systemctl enable --now bluetooth cups", note: L("KDE Sistem Ayarları'ndan aygıt ekleyin.", "Add devices from KDE System Settings.") }
        ]
      },
      desktop: {
        intro: L(
          "Kubuntu, KDE Plasma masaüstünü ve KDE uygulamalarının önemli bir kısmını kutudan hazır getirir. Discover, Dolphin, Konsole, Spectacle ve KDE Connect gibi araçlar kuruludur.",
          "Kubuntu ships KDE Plasma and many KDE applications out of the box, including Discover, Dolphin, Konsole, Spectacle and KDE Connect."
        ),
        blocks: [
          D.callout("tip", "KDE özelleştirme", "KDE customisation", "Sistem Ayarları > Görünüm bölümünden global temaları, simgeleri ve renkleri değiştirebilirsiniz. Wayland oturumunda ekran sorunları yaşarsanız giriş ekranından Plasma (X11) seçeneğini seçin.", "Change global themes, icons and colours in System Settings > Appearance. If you hit display issues on Wayland choose the Plasma (X11) session at login.")
        ]
      },
      pkg: "apt",
      pkgExtras: [
        { label: L("Discover", "Discover"), cmd: "plasma-discover", note: L("KDE'nin grafik uygulama mağazası.", "KDE's graphical software store.") },
        { label: L("Flatpak", "Flatpak"), cmd: "sudo apt install flatpak\nflatpak remote-add --if-not-exists flathub https://flathub.org/repo/flathub.flatpakrepo", note: L("Discover üzerinden Flatpak uygulamaları kurulabilir.", "Flatpak apps can be installed from Discover.") }
      ],
      apps: ["firefox", "libreoffice", "vlc", "gimp", "keepassxc", "vscodium", "kdenlive", "obs-studio"],
      post: [
        L("Discover güncelleme bildirimlerini takip edin.", "Follow Discover update notifications."),
        L("Sistem Ayarları > Yedekleme bölümünden yedekleme tercihlerinizi gözden geçirin.", "Review backup preferences in System Settings > Backup.")
      ],
      problems: [
        { title: L("Wayland oturumunda sorun", "Problems in the Wayland session"), text: L("Giriş ekranında Plasma (X11) oturumunu seçin. NVIDIA sürücüsünün güncel olduğundan emin olun.", "Choose the Plasma (X11) session at login. Ensure the NVIDIA driver is current.") },
        { title: L("Discover açılmıyor", "Discover does not open"), text: L("Terminalden plasma-discover komutunu çalıştırıp hata mesajını okuyun. Gerekirse sudo apt update && sudo apt install --reinstall plasma-discover komutunu deneyin.", "Run plasma-discover in a terminal and read the error. If needed try sudo apt update && sudo apt install --reinstall plasma-discover.") }
      ],
      docs: [
        { label: L("Kubuntu belgeleri", "Kubuntu documentation"), href: "https://docs.kubuntu.org/", text: L("Kurulum ve kullanım belgeleri.", "Installation and usage documentation.") },
        { label: L("Kubuntu indirme sayfası", "Kubuntu download page"), href: "https://kubuntu.org/download/", text: L("Sürümler ve sağlama toplamları.", "Releases and checksums.") }
      ]
    },
    {
      id: "xubuntu",
      level: L("Kolay", "Easy"),
      time: L("20–35 dakika", "20–35 minutes"),
      disk: L("20 GB+", "20 GB+"),
      ram: L("2 GB+ (1 GB+ minimum)", "2 GB+ (1 GB+ minimum)"),
      method: L("Xubuntu kurucusu (Ubuntu tabanlı)", "Xubuntu installer (Ubuntu-based)"),
      summary: L(
        "Xubuntu'yu kurun; Xfce masaüstü, düşük kaynak kullanımı, kurulum adımları, APT ve Snap, NVIDIA sürücüleri, Flatpak, eski donanım için ipuçları ve kurulum sonrası ayarlar.",
        "Install Xubuntu; covers the Xfce desktop, low resource usage, installation steps, APT and Snap, NVIDIA drivers, Flatpak, old-hardware tips and post-install settings."
      ),
      secureBoot: L(
        "Xubuntu imajları imzalıdır; Secure Boot açıkken kurulum yapılabilir. Üçüncü taraf sürücüler MOK parolası isteyebilir.",
        "Xubuntu images are signed; installation works with Secure Boot enabled. Third-party drivers may ask for a MOK password."
      ),
      iso: {
        page: "https://xubuntu.org/download/",
        name: "xubuntu-*-desktop-amd64.iso",
        verify: L(
          "İndirme sayfasındaki SHA-256 özetiyle imajı doğrulayın. LTS sürümü uzun destek açısından önerilir.",
          "Verify the image against the SHA-256 digest on the download page. The LTS release is recommended for long support."
        )
      },
      installer: {
        kind: "ubiquity",
        intro: L(
          "Xubuntu, Xfce masaüstüyle gelen resmî Ubuntu türevidir. Güncel sürümlerde kurucu arayüzü Ubuntu'nun yeni kurucusuna benzeyebilir; adımlar aynı hedeflere hizmet eder.",
          "Xubuntu is the official Ubuntu flavour with the Xfce desktop. On current releases the installer may resemble Ubuntu's new installer; the steps serve the same goals."
        ),
        extra: [
          L("Kurulumda üçüncü taraf yazılım ve güncelleme kutusunu işaretlemek codec ve sürücüler için yararlıdır.", "Ticking third-party software and updates helps with codecs and drivers."),
          L("Temiz kurulum için diski silin; çift önyükleme için manuel bölümlendirme yapın.", "Erase the disk for a clean install; use manual partitioning for dual-boot.")
        ],
        blocks: [
          D.code("İlk güncelleme", "First update", "sudo apt update && sudo apt upgrade\nsudo snap refresh", "Güncellemelerden sonra yeniden başlatın.", "Reboot after updates.")
        ]
      },
      drivers: {
        intro: L(
          "Xubuntu, Ubuntu deposu ve ubuntu-drivers aracını kullanır. Hafif Xfce oturumu sayesinde sürücü sorunlarını çözmek için daha fazla RAM kalır.",
          "Xubuntu uses Ubuntu repositories and ubuntu-drivers. The lightweight Xfce session leaves more RAM for troubleshooting drivers."
        ),
        rows: [
          { label: L("NVIDIA", "NVIDIA"), cmd: "sudo ubuntu-drivers install", note: L("Kurulumdan sonra yeniden başlatın; Secure Boot'ta MOK parolası girebilirsiniz.", "Reboot after installation; a MOK password may be requested with Secure Boot.") },
          { label: L("AMD / Intel", "AMD / Intel"), cmd: "sudo apt install mesa-va-drivers mesa-vulkan-drivers", note: L("Oyun ve video hızlandırma için.", "For gaming and video acceleration.") },
          { label: L("Bluetooth ve yazıcı", "Bluetooth and printing"), cmd: "sudo systemctl enable --now bluetooth cups", note: L("Xfce ayarlarından aygıt ekleyin.", "Add devices from Xfce settings.") }
        ]
      },
      desktop: {
        intro: L(
          "Xubuntu, hafif ve özelleştirilebilir Xfce masaüstünü kullanır. Panel, pencere yöneticisi ve masaüstü bileşenleri Xfce Ayarları'ndan değiştirilebilir.",
          "Xubuntu uses the light and customisable Xfce desktop. Panels, window manager and desktop components can be changed in Xfce Settings."
        ),
        blocks: [
          D.callout("tip", "Performans", "Performance", "Xfce'de kompozitörü kapatmak eski ekran kartlarında performansı artırabilir: Ayarlar > Pencere Yöneticisi > Kompozitör. Başlangıç uygulamalarını Ayarlar > Oturum ve Açılış bölümünden yönetin.", "Disabling the compositor can improve performance on old GPUs: Settings > Window Manager Tweaks > Compositor. Manage startup apps in Settings > Session and Startup.")
        ]
      },
      pkg: "apt",
      pkgExtras: [
        { label: L("Snap güncelleme", "Snap refresh"), cmd: "sudo snap refresh", note: L("Ubuntu Snap desteği kurulu gelir.", "Ubuntu Snap support is installed.") },
        { label: L("Flatpak", "Flatpak"), cmd: "sudo apt install flatpak", note: L("Masaüstü uygulamaları için.", "For desktop applications.") }
      ],
      apps: ["firefox", "libreoffice", "vlc", "gimp", "keepassxc", "thunderbird", "vscodium", "transmission"],
      post: [
        L("Güncellemeleri düzenli yükleyin.", "Install updates regularly."),
        L("Xfce panelini ve başlangıç uygulamalarını ihtiyacınıza göre düzenleyin.", "Adjust the Xfce panel and startup apps to your needs.")
      ],
      problems: [
        { title: L("Ekran yırtılması veya düşük performans", "Screen tearing or low performance"), text: L("Xfce kompozitörünü kapatın veya açın; sürücü güncellemelerini yükleyin. Sanal makinede 3B hızlandırmayı etkinleştirin.", "Toggle the Xfce compositor; install driver updates. In a virtual machine enable 3D acceleration.") },
        { title: L("Kurulumda Wi-Fi yok", "No Wi-Fi during installation"), text: L("Kablolu ağ ile kurulum yapıp firmware-iwlwifi gibi paketleri kurun veya üçüncü taraf sürücü kutusunu işaretleyin.", "Install over Ethernet and then install firmware packages such as firmware-iwlwifi, or tick the third-party driver option.") }
      ],
      docs: [
        { label: L("Xubuntu belgeleri", "Xubuntu documentation"), href: "https://docs.xubuntu.org/", text: L("Kurulum ve kullanım belgeleri.", "Installation and usage documentation.") },
        { label: L("Xubuntu indirme sayfası", "Xubuntu download page"), href: "https://xubuntu.org/download/", text: L("Sürümler ve sağlama toplamları.", "Releases and checksums.") }
      ]
    },
    {
      id: "deepin",
      level: L("Kolay", "Easy"),
      time: L("25–45 dakika", "25–45 minutes"),
      disk: L("64 GB+ (SSD önerilir)", "64 GB+ (SSD recommended)"),
      ram: L("8 GB+", "8 GB+"),
      method: L("Deepin grafik kurucu", "Deepin graphical installer"),
      summary: L(
        "Deepin'i kendi grafik kurucusuyla kurun; Deepin Desktop Environment, tam disk ve özel kurulum, 8 GB RAM gereksinimi, dil ve klavye ayarları, APT, Flatpak, sürücüler ve kurulum sonrası ipuçları.",
        "Install Deepin with its graphical installer; covers Deepin Desktop Environment, full-disk and custom installation, 8 GB RAM requirement, language and keyboard, APT, Flatpak, drivers and post-install tips."
      ),
      secureBoot: L(
        "Deepin imajı Secure Boot ile açılmazsa BIOS/UEFI'de Secure Boot'u kapatın.",
        "If the Deepin image does not boot with Secure Boot, disable Secure Boot in BIOS/UEFI."
      ),
      iso: {
        page: "https://www.deepin.org/en/download/",
        name: "deepin-desktop-community-*-amd64.iso",
        verify: L(
          "İndirme sayfasındaki SHA-256 özetiyle imajı doğrulayın. Sanal makinede denemek için en az 8 GB RAM ve 64 GB disk ayırın. Dil desteği için Topluluk sürümünü tercih edin.",
          "Verify the image against the SHA-256 digest on the download page. For a virtual machine allocate at least 8 GB RAM and 64 GB disk. Prefer the Community edition for language support."
        )
      },
      installer: {
        kind: "deepin",
        intro: L(
          "Deepin'in kendi grafik kurucusu Türkçe dahil birçok dili destekler. Kurulumda tam disk, özel veya manuel kurulum seçenekleri sunulur.",
          "Deepin's graphical installer supports many languages including Turkish. It offers full disk, custom or manual installation modes."
        ),
        extra: [
          L("Tam disk kurulumu tüm diski siler; çift önyükleme için özel veya manuel kurulumu seçin.", "Full disk installation erases the whole disk; choose custom or manual for dual-boot."),
          L("Manuel kurulumda EFI bölümü (yaklaşık 300 MB), swap ve / bölümlerini oluşturun.", "In manual mode create EFI (about 300 MB), swap and / partitions."),
          L("İlk açılışta Deepin'in karşılama sihirbazını tamamlayın.", "Complete Deepin's welcome wizard on first boot.")
        ],
        blocks: [
          D.code("İlk güncelleme", "First update", "sudo apt update && sudo apt upgrade", "Deepin'in kendi mağazası ve güncelleme aracı da kullanılabilir.", "Deepin's own store and updater can also be used."),
          D.callout("warn", "Sistem gereksinimleri", "System requirements", "Deepin masaüstü görsel efektleriyle RAM ve disk kullanımı yüksektir; 8 GB RAM ve SSD önerilir. Düşük kaynaklı sistemlerde Xfce veya Lubuntu daha akıcı olur.", "Deepin's visual effects use significant RAM and disk; 8 GB RAM and an SSD are recommended. On low-resource systems Xfce or Lubuntu are more responsive.")
        ]
      },
      drivers: {
        intro: L(
          "Deepin, Debian tabanlıdır ve APT paketlerini kullanır. Ekran kartı ve Wi-Fi sürücüleri Deepin depolarından veya Debian yöntemleriyle kurulur.",
          "Deepin is Debian-based and uses APT packages. Graphics and Wi-Fi drivers come from Deepin repositories or Debian methods."
        ),
        rows: [
          { label: L("NVIDIA", "NVIDIA"), cmd: "sudo apt update\nsudo apt install nvidia-driver", note: L("Kurulumdan sonra yeniden başlatın; Deepin'in sürücü aracı varsa önce onu deneyin.", "Reboot after installation; try Deepin's driver tool first if available.") },
          { label: L("AMD / Intel", "AMD / Intel"), cmd: "sudo apt install firmware-amd-graphics mesa-va-drivers", note: L("Firmware paketleri için non-free deposu etkin olmalıdır.", "The non-free repository must be enabled for firmware packages.") },
          { label: L("Bluetooth ve yazıcı", "Bluetooth and printing"), cmd: "sudo systemctl enable --now bluetooth cups", note: L("Deepin ayarlarından aygıt ekleyin.", "Add devices from Deepin settings.") }
        ]
      },
      desktop: {
        intro: L(
          "Deepin, kendi geliştirdiği Deepin Desktop Environment (DDE) ile gelir. Kontrol Merkezi, uygulama mağazası ve bildirim merkezi tek bir bütünleşik deneyim sunar.",
          "Deepin ships its own Deepin Desktop Environment (DDE). Control Center, app store and notification centre form a unified experience."
        ),
        blocks: [
          D.callout("tip", "Dil ve klavye", "Language and keyboard", "Dil ve klavye ayarlarını Kontrol Merkezi > Klavye ve Dil bölümünden Türkçe Q olarak ayarlayın. Deepin'in bazı çevirileri eksik olabilir.", "Set Turkish Q in Control Center > Keyboard and Language. Some Deepin translations may be incomplete.")
        ]
      },
      pkg: "apt",
      pkgExtras: [
        { label: L("Flatpak", "Flatpak"), cmd: "sudo apt install flatpak\nflatpak remote-add --if-not-exists flathub https://flathub.org/repo/flathub.flatpakrepo", note: L("Deepin Mağazası Flatpak destekler.", "The Deepin Store supports Flatpak.") }
      ],
      apps: ["firefox", "libreoffice", "vlc", "gimp", "keepassxc", "thunderbird", "vscodium", "transmission"],
      post: [
        L("Kontrol Merkezi'nden güncellemeleri yükleyin.", "Install updates from the Control Center."),
        L("Gizlilik ve telemetri seçeneklerini Kontrol Merkezi'nden gözden geçirin.", "Review privacy and telemetry options in the Control Center.")
      ],
      problems: [
        { title: L("Kurulumda dil Türkçe değil", "Installer is not in Turkish"), text: L("Kurucu dil listesinden Türkçe'yi seçin; yoksa English ile devam edip kurulum sonrası Kontrol Merkezi'nden Türkçe'yi ekleyin.", "Choose Turkish in the installer language list; if absent continue in English and add Turkish from Control Center after installation.") },
        { title: L("Sistem yavaş çalışıyor", "System runs slowly"), text: L("Görsel efektleri azaltmak için efekt ayarlarını kapatın, başlangıç uygulamalarını sınırlandırın ve RAM kullanımını izleyin. 8 GB altı RAM'de Deepin önerilmez.", "Reduce visual effects, limit startup apps and monitor RAM use. Deepin is not recommended below 8 GB RAM.") }
      ],
      docs: [
        { label: L("Deepin kurulum belgeleri", "Deepin installation documentation"), href: "https://www.deepin.org/en/installation-guide-for-deepin-23-new-installation", text: L("Resmî kurulum rehberi.", "Official installation guide.") },
        { label: L("Deepin topluluk wiki", "Deepin community wiki"), href: "https://wiki.deepin.org/", text: L("Kurulum ve sorun giderme.", "Installation and troubleshooting.") }
      ]
    },
    {
      id: "devuan",
      level: L("Orta", "Intermediate"),
      time: L("30–50 dakika", "30–50 minutes"),
      disk: L("20 GB+ (masaüstü için 30 GB+)", "20 GB+ (30 GB+ for desktop)"),
      ram: L("1 GB+ (masaüstü için 2 GB+)", "1 GB+ (2 GB+ for desktop)"),
      method: L("Devuan yükleyici (grafik veya metin)", "Devuan installer (graphical or text)"),
      summary: L(
        "Devuan'ı systemd olmadan kurun; sysVinit, OpenRC veya runit seçimi, Debian tabanlı yükleyici, masaüstü seçimi, servis yönetimi komutları, elogind, APT, NVIDIA ve uyumluluk notları.",
        "Install Devuan without systemd; covers sysVinit, OpenRC or runit choice, the Debian-based installer, desktop selection, service management commands, elogind, APT, NVIDIA and compatibility notes."
      ),
      secureBoot: L(
        "Devuan imajları Secure Boot için imzasız olabilir; BIOS/UEFI'de Secure Boot'u kapatın.",
        "Devuan images may not be signed for Secure Boot; disable Secure Boot in BIOS/UEFI."
      ),
      iso: {
        page: "https://www.devuan.org/get-devuan",
        name: "devuan_*-amd64-netinst.iso",
        verify: L(
          "İndirme sayfasındaki SHA-256 özeti ve imza dosyalarıyla imajı doğrulayın. Masaüstü kurulumu için DVD veya netinst imajı yeterlidir.",
          "Verify the image with the SHA-256 digest and signature files on the download page. The DVD or netinst image is enough for a desktop install."
        )
      },
      installer: {
        kind: "debian",
        intro: L(
          "Devuan'ın yükleyicisi Debian yükleyicisinden türetilmiştir ve kurulumda init sistemi seçmenize izin verir. Varsayılan sysVinit'tir; OpenRC ve runit de seçilebilir.",
          "Devuan's installer derives from the Debian installer and lets you choose the init system. sysVinit is the default; OpenRC and runit are also available."
        ),
        extra: [
          L("Init sistemi seçiminde sysVinit (önerilen, en uyumlu), OpenRC veya runit seçeneklerinden birini belirleyin.", "On the init system screen choose sysVinit (recommended, most compatible), OpenRC or runit."),
          L("Yazılım seçimi ekranında MATE, Xfce, KDE, GNOME veya Cinnamon gibi masaüstlerinden birini işaretleyin; sunucu için SSH ve standart araçlar yeterlidir.", "On software selection tick a desktop such as MATE, Xfce, KDE, GNOME or Cinnamon; for servers SSH and standard utilities are enough."),
          L("systemd isteyen paketler Devuan'da çalışmaz; elogind kurulu olduğundan oturum yönetimi çoğu masaüstünde çalışır.", "Packages that require systemd do not work on Devuan; elogind is installed so session management works on most desktops.")
        ],
        blocks: [
          D.code("İlk güncelleme", "First update", "sudo apt update && sudo apt upgrade", "Devuan depoları Debian paketlerini systemd'siz uyarlamalarla sunar.", "Devuan repositories provide Debian packages adapted without systemd."),
          D.callout("warn", "systemctl yoktur", "There is no systemctl", "Servis yönetimi init sistemine göre yapılır. sysVinit: sudo service <ad> start ve sudo update-rc.d <ad> defaults. OpenRC: sudo rc-service <ad> start ve sudo rc-update add <ad> default. runit: sudo ln -s /etc/service/<ad> /run/runit/service.", "Service management depends on the init system. sysVinit: sudo service <name> start and sudo update-rc.d <name> defaults. OpenRC: sudo rc-service <name> start and sudo rc-update add <name> default. runit: sudo ln -s /etc/service/<name> /run/runit/service.")
        ]
      },
      drivers: {
        intro: L(
          "Devuan, Debian paketlerini kullanır; sürücüler non-free ve non-free-firmware depolarından kurulur. systemd gerektirmeyen sürücü paketleri sorunsuz çalışır.",
          "Devuan uses Debian packages; drivers come from non-free and non-free-firmware repositories. Driver packages that do not require systemd work without issues."
        ),
        rows: [
          { label: L("Wi-Fi bellenimi", "Wi-Fi firmware"), cmd: "sudo apt update\nsudo apt install firmware-iwlwifi firmware-realtek", note: L("Depo tanımlarında non-free-firmware bileşeninin açık olduğundan emin olun.", "Make sure the non-free-firmware component is enabled in repository definitions.") },
          { label: L("NVIDIA", "NVIDIA"), cmd: "sudo apt install nvidia-driver firmware-misc-nonfree", note: L("Kurulum sonrası yeniden başlatın; systemd gerektiren araçlar Devuan'da çalışmayabilir.", "Reboot after installation; tools that require systemd may not work on Devuan.") },
          { label: L("Bluetooth ve yazıcı", "Bluetooth and printing"), cmd: "sudo apt install blueman cups\nsudo service bluetooth start\nsudo service cups start", note: L("sysVinit'te servisler service komutuyla yönetilir.", "On sysVinit services are managed with the service command.") }
        ]
      },
      desktop: {
        intro: L(
          "Devuan kurulumda MATE, Xfce, KDE, GNOME, Cinnamon ve LXQt gibi masaüstlerini sunar. Masaüstü oturumları elogind ile systemd olmadan çalışır.",
          "Devuan offers MATE, Xfce, KDE, GNOME, Cinnamon and LXQt desktops during setup. Desktop sessions run without systemd thanks to elogind."
        ),
        blocks: [
          D.callout("tip", "Uyumluluk", "Compatibility", "Bazı uygulamalar systemd servislerine veya systemctl çağrılarına bağımlıdır. Kurmadan önce paketin Devuan'da çalıştığını doğrulayın; alternatif olarak Flatpak sürümlerini deneyebilirsiniz.", "Some applications depend on systemd services or systemctl calls. Verify the package works on Devuan before installing; Flatpak versions can be an alternative.")
        ]
      },
      pkg: "apt",
      pkgExtras: [
        { label: L("OpenRC kurulumu", "OpenRC installation"), cmd: "sudo apt install openrc", note: L("Kurulumda seçmediyseniz init sistemini sonradan değiştirmek risklidir; önce belgeleri okuyun.", "Changing init system after installation is risky if not chosen during setup; read the docs first.") },
        { label: L("Flatpak", "Flatpak"), cmd: "sudo apt install flatpak", note: L("systemd gerektirmeyen masaüstü uygulamaları için.", "For desktop apps that do not require systemd.") }
      ],
      apps: ["firefox", "libreoffice", "vlc", "gimp", "keepassxc", "thunderbird", "vscodium", "transmission"],
      post: [
        L("Init sisteminize uygun servis komutlarını öğrenin.", "Learn the service commands for your init system."),
        L("Güncellemeleri düzenli olarak yükleyin.", "Install updates regularly.")
      ],
      problems: [
        { title: L("Bir uygulama systemd istiyor", "An application requires systemd"), text: L("Paket açıklamasında systemd bağımlılığı olup olmadığını kontrol edin. systemctl çağıran betikler çalışmaz; uygulamanın Flatpak sürümünü veya systemd'siz alternatifini deneyin.", "Check the package description for systemd dependency. Scripts calling systemctl will not work; try the Flatpak version or a systemd-free alternative.") },
        { title: L("Ağ servisi başlamıyor", "Network service does not start"), text: L("Init sisteminize göre servisi başlatın: sudo service networking start veya NetworkManager için sudo service NetworkManager start. /etc/network/interfaces dosyasını kontrol edin.", "Start the service for your init: sudo service networking start or sudo service NetworkManager start. Check /etc/network/interfaces.") }
      ],
      docs: [
        { label: L("Devuan belgeleri", "Devuan documentation"), href: "https://www.devuan.org/os/documentation/", text: L("Kurulum ve init sistemleri.", "Installation and init systems.") },
        { label: L("Devuan indirme sayfası", "Devuan download page"), href: "https://www.devuan.org/get-devuan", text: L("İmajlar ve doğrulama.", "Images and verification.") }
      ]
    },
    {
      id: "parrot-os",
      level: L("Orta", "Intermediate"),
      time: L("30–50 dakika", "30–50 minutes"),
      disk: L("25 GB+ (Security sürümü için 50 GB+)", "25 GB+ (50 GB+ for Security edition)"),
      ram: L("4 GB+ (8 GB+ önerilir)", "4 GB+ (8 GB+ recommended)"),
      method: L("Parrot OS Calamares kurucusu", "Parrot OS Calamares installer"),
      summary: L(
        "Parrot OS'u Calamares ile kurun; Home ve Security sürümleri, LUKS şifreleme, MATE masaüstü, Parrot depoları ve parrot-upgrade, gizlilik ve güvenlik araçları, NVIDIA sürücüleri ve etik kullanım notları.",
        "Install Parrot OS with Calamares; covers Home and Security editions, LUKS encryption, the MATE desktop, Parrot repositories and parrot-upgrade, privacy and security tools, NVIDIA drivers and ethical-use notes."
      ),
      secureBoot: L(
        "Parrot OS imajları Secure Boot için imzasızdır; BIOS/UEFI'de Secure Boot'u kapatın.",
        "Parrot OS images are not signed for Secure Boot; disable Secure Boot in BIOS/UEFI."
      ),
      iso: {
        page: "https://www.parrotsec.org/download/",
        name: "Parrot-*-amd64.iso",
        verify: L(
          "İndirme sayfasındaki SHA-256 özetiyle imajı doğrulayın. Günlük kullanım ve geliştirme için Home, sızma testi ve adli bilişim araçları için Security sürümünü seçin.",
          "Verify the image against the SHA-256 digest on the download page. Choose Home for daily use and development, and Security for penetration testing and forensics tools."
        )
      },
      installer: {
        kind: "calamares",
        intro: L(
          "Parrot OS, Calamares tabanlı kurucusuyla gelir. Kurulumda dil, klavye, disk, kullanıcı ve önyükleyici seçilir; LUKS şifreleme önerilir.",
          "Parrot OS ships with a Calamares-based installer. Setup covers language, keyboard, disk, user and bootloader; LUKS encryption is recommended."
        ),
        extra: [
          L("Kurulumda disk şifrelemesi (LUKS) seçeneğini güçlü bir parolayla etkinleştirin.", "Enable disk encryption (LUKS) with a strong passphrase."),
          L("Kurulumdan sonra Parrot depolarını güncellemek için sudo parrot-upgrade komutunu kullanın.", "After installation update Parrot repositories with sudo parrot-upgrade.")
        ],
        blocks: [
          D.code("Sistem güncelleme", "System update", "sudo parrot-upgrade\nsudo apt update && sudo apt full-upgrade", "parrot-upgrade Parrot'a özgü güncelleme aracıdır; apt komutları da kullanılabilir.", "parrot-upgrade is Parrot's update tool; apt commands also work."),
          D.callout("tip", "AnonSurf ve Tor", "AnonSurf and Tor", "Parrot'un AnonSurf aracı sistem trafiğini Tor üzerinden yönlendirir. AnonSurf'u açtıktan sonra ağ bağlantınızın yavaşlaması normaldir; işiniz bitince kapatın.", "Parrot's AnonSurf tool routes system traffic through Tor. Expect slower networking while AnonSurf is on; turn it off when finished.")
        ]
      },
      drivers: {
        intro: L(
          "Parrot, Debian tabanlıdır; sürücüler APT ile kurulur. Güvenlik araçları için Wi-Fi adaptörü ve ekran kartı desteği önemlidir.",
          "Parrot is Debian-based and drivers are installed with APT. Wi-Fi adapter and graphics support matter for security tools."
        ),
        rows: [
          { label: L("NVIDIA", "NVIDIA"), cmd: "sudo apt update\nsudo apt install nvidia-driver", note: L("Kurulum sonrası yeniden başlatın. Secure Boot kapalı olmalıdır.", "Reboot after installation. Secure Boot must be off.") },
          { label: L("Wi-Fi ve firmware", "Wi-Fi and firmware"), cmd: "sudo apt install firmware-iwlwifi firmware-realtek firmware-atheros", note: L("Monitör modu için uyumlu adaptör seçin.", "Choose a compatible adapter for monitor mode.") },
          { label: L("Bluetooth ve yazıcı", "Bluetooth and printing"), cmd: "sudo systemctl enable --now bluetooth cups", note: L("Sanal makinede USB geçişini etkinleştirin.", "Enable USB passthrough in virtual machines.") }
        ]
      },
      desktop: {
        intro: L(
          "Parrot OS varsayılan olarak MATE masaüstüyle gelir; kurulumda KDE Plasma veya GNOME seçenekleri de sunulabilir. MATE hafif ve kararlıdır.",
          "Parrot OS defaults to the MATE desktop; KDE Plasma or GNOME options may be offered during setup. MATE is light and stable."
        ),
        blocks: [
          D.callout("warn", "Yetkili test", "Authorised testing only", "Parrot'taki güvenlik araçlarını yalnızca yetkili olduğunuz sistemlerde kullanın. Gizlilik özellikleri için AnonSurf'u dikkatli kullanın ve Tor trafiğini kişisel hesaplarla karıştırmayın.", "Use Parrot's security tools only on systems you are authorised to test. Use AnonSurf carefully for privacy and do not mix Tor traffic with personal accounts.")
        ]
      },
      pkg: "apt",
      pkgExtras: [
        { label: L("parrot-upgrade", "parrot-upgrade"), cmd: "sudo parrot-upgrade", note: L("Parrot'a özgü tam güncelleme aracı.", "Parrot-specific full update tool.") },
        { label: L("Flatpak", "Flatpak"), cmd: "sudo apt install flatpak", note: L("Masaüstü uygulamaları için.", "For desktop applications.") }
      ],
      apps: ["firefox", "keepassxc", "veracrypt", "element", "vscodium", "firejail", "wireshark", "thunderbird"],
      post: [
        L("sudo parrot-upgrade komutunu düzenli çalıştırın.", "Run sudo parrot-upgrade regularly."),
        L("Gizlilik ve güvenlik ayarlarını Parrot araçlarından gözden geçirin.", "Review privacy and security settings in Parrot's tools.")
      ],
      problems: [
        { title: L("AnonSurf açıkken internet yavaş", "Internet is slow while AnonSurf is on"), text: L("Tüm trafik Tor üzerinden gittiği için gecikme artar. İndirme gibi yoğun işlerde AnonSurf'u kapatın veya hız gerektiren işleri ayrı bir oturumda yapın.", "All traffic goes through Tor so latency increases. Turn AnonSurf off for heavy downloads or run speed-sensitive work in a separate session.") },
        { title: L("Ekran kartı sürücüsü yüklenmiyor", "Graphics driver fails to load"), text: L("nvidia-driver paketini kurduktan sonra yeniden başlatın; sorun sürerse nomodeset ile açıp sürücüyü kaldırın. Sanal makinede 3B hızlandırmayı açın.", "Reboot after installing nvidia-driver; if it persists boot with nomodeset and remove the driver. In virtual machines enable 3D acceleration.") }
      ],
      docs: [
        { label: L("Parrot OS belgeleri", "Parrot OS documentation"), href: "https://parrotsec.org/docs/", text: L("Kurulum ve araç belgeleri.", "Installation and tool documentation.") },
        { label: L("Parrot OS indirme sayfası", "Parrot OS download page"), href: "https://www.parrotsec.org/download/", text: L("Sürümler ve sağlama toplamları.", "Editions and checksums.") }
      ]
    },
    {
      id: "vanilla-os",
      level: L("Orta", "Intermediate"),
      time: L("25–45 dakika", "25–45 minutes"),
      disk: L("40 GB+", "40 GB+"),
      ram: L("4 GB+ (8 GB+ önerilir)", "4 GB+ (8 GB+ recommended)"),
      method: L("Vanilla OS kurucusu", "Vanilla OS installer"),
      summary: L(
        "Atomik güncellemeli Vanilla OS'u kurun; Orchid kurucusu, ilk açılış ve Vanilla Control Center, APX ile konteyner tabanlı uygulama yönetimi, Flatpak, ABRoot güncellemeleri, NVIDIA imajı ve sorun giderme.",
        "Install atomic Vanilla OS; covers the Orchid installer, first boot and Vanilla Control Center, container-based app management with APX, Flatpak, ABRoot updates, the NVIDIA image and troubleshooting."
      ),
      secureBoot: L(
        "Vanilla OS imajları Secure Boot destekli olacak şekilde imzalanmıştır; sorun yaşarsanız BIOS/UEFI'de Secure Boot'u kapatın.",
        "Vanilla OS images are signed for Secure Boot; disable Secure Boot in BIOS/UEFI if you hit problems."
      ),
      iso: {
        page: "https://vanillaos.org/",
        name: "Vanilla-OS-*-amd64.iso",
        verify: L(
          "İndirme sayfasındaki SHA-256 özetiyle imajı doğrulayın. NVIDIA ekran kartı için NVIDIA varyantını indirin. Orchid sürümü atomik ABRoot yapısını ve APX'i kullanır.",
          "Verify the image against the SHA-256 digest on the download page. Download the NVIDIA variant for NVIDIA graphics. The Orchid release uses the atomic ABRoot structure and APX."
        )
      },
      installer: {
        kind: "vanilla",
        intro: L(
          "Vanilla OS kurucusu modern bir grafik sihirbazdır. Kurulum; dil, klavye, disk, kullanıcı ve şifreleme seçeneklerini içerir; sistem atomik imaj olarak yazılır.",
          "The Vanilla OS installer is a modern graphical wizard. Setup covers language, keyboard, disk, user and encryption; the system is written as an atomic image."
        ),
        extra: [
          L("Kurulumda disk şifreleme seçeneğini güçlü bir parolayla etkinleştirebilirsiniz.", "You can enable disk encryption with a strong passphrase."),
          L("NVIDIA kartınız varsa NVIDIA imajıyla kurulum yapın.", "With an NVIDIA card install using the NVIDIA image."),
          L("İlk açılışta Vanilla Control Center açılır; güncellemeleri ve dil paketlerini buradan yönetin.", "Vanilla Control Center opens on first boot; manage updates and language packs from there.")
        ],
        blocks: [
          D.code("Sistem güncellemeleri", "System updates", "sudo abroot upgrade", "ABRoot atomik A/B imajlarıyla güncelleme yapar; sorun durumunda sudo abroot rollback ile geri dönebilirsiniz.", "ABRoot updates through atomic A/B images; if something breaks roll back with sudo abroot rollback."),
          D.callout("tip", "Vanilla Control Center", "Vanilla Control Center", "Dil, klavye, güç profili ve güncelleme gibi ayarlar Control Center'dan yönetilir. Sistem güncellemelerini düzenli aralıklarla uygulayın.", "Control Center manages language, keyboard, power profile and updates. Apply system updates regularly.")
        ]
      },
      drivers: {
        intro: L(
          "Vanilla OS'ta sürücüler imajın parçasıdır; NVIDIA için NVIDIA varyantı kullanılır. Ek donanım sürücüleri APX konteynerleri veya Flatpak ile değil, imaj güncellemeleriyle gelir.",
          "On Vanilla OS drivers are part of the image; NVIDIA uses the NVIDIA variant. Additional hardware drivers arrive through image updates rather than APX containers or Flatpak."
        ),
        rows: [
          { label: L("NVIDIA", "NVIDIA"), text: L("NVIDIA varyantı imajını kurduysanız sürücü hazırdır. Standart imajda NVIDIA kart sorun çıkarır; NVIDIA imajına geçin.", "If you installed the NVIDIA variant the driver is ready. NVIDIA cards cause problems on the standard image; switch to the NVIDIA image.") },
          { label: L("Bluetooth ve yazıcı", "Bluetooth and printing"), text: L("Bluetooth ve yazıcı servisleri masaüstü ayarlarından yönetilir; sorun olursa imaj güncellemesini denetleyin.", "Bluetooth and printing are managed from desktop settings; check image updates if they fail.") }
        ]
      },
      desktop: {
        intro: L(
          "Vanilla OS, GNOME masaüstünü özelleştirilmiş bir deneyimle sunar. Uygulamalar APX konteynerlerinde veya Flatpak olarak kurulur; ana sistem değiştirilmez.",
          "Vanilla OS presents a customised GNOME experience. Applications are installed in APX containers or as Flatpaks; the core system remains untouched."
        ),
        blocks: [
          D.callout("tip", "APX ve Flatpak", "APX and Flatpak", "Grafik uygulamalar için Flatpak'ı, komut satırı araçları için apx install komutunu kullanın. Kurduğunuz APX paketleri birbirinden yalıtılmış ortamlarda çalışır.", "Use Flatpak for graphical apps and apx install for command-line tools. APX packages run in isolated environments.")
        ]
      },
      pkg: "apx",
      pkgExtras: [
        { label: L("Sistem yükseltme", "System upgrade"), cmd: "sudo abroot upgrade", note: L("ABRoot imajını günceller; yeniden başlatma gerekir.", "Updates the ABRoot image; a reboot is required.") },
        { label: L("Geri alma", "Rollback"), cmd: "sudo abroot rollback", note: L("Önceki imaja döner.", "Returns to the previous image.") }
      ],
      apps: ["firefox", "libreoffice", "vlc", "gimp", "keepassxc", "vscodium", "flatpak", "transmission"],
      post: [
        L("Vanilla Control Center'dan sistem güncellemelerini yükleyin.", "Install system updates from Vanilla Control Center."),
        L("Günlük uygulamaları Flatpak, komut satırı araçlarını APX ile kurun.", "Install everyday apps with Flatpak and command-line tools with APX.")
      ],
      problems: [
        { title: L("apx komutu çalışmıyor", "apx command does not work"), text: L("Sistemin güncel olduğundan emin olun (sudo abroot upgrade) ve apx --help çıktısını kontrol edin. APX, Vanilla OS 2 Orchid ve sonrasında bulunur.", "Make sure the system is current (sudo abroot upgrade) and check apx --help. APX exists on Vanilla OS 2 Orchid and later.") },
        { title: L("NVIDIA sürücüsü yok", "NVIDIA driver missing"), text: L("NVIDIA varyantı imajını indirip kurun; standart imajda NVIDIA sürücüsü bulunmaz. Yeniden kurulumda verilerinizi yedekleyin.", "Download and install the NVIDIA variant image; the standard image has no NVIDIA driver. Back up your data before reinstalling.") }
      ],
      docs: [
        { label: L("Vanilla OS belgeleri", "Vanilla OS documentation"), href: "https://docs.vanillaos.org/", text: L("Kurulum, APX ve ABRoot rehberleri.", "Installation, APX and ABRoot guides.") },
        { label: L("Vanilla OS ana sayfa", "Vanilla OS homepage"), href: "https://vanillaos.org/", text: L("İndirme ve duyurular.", "Downloads and announcements.") }
      ]
    },
    {
      id: "ubuntu-budgie",
      level: L("Kolay", "Easy"),
      time: L("20–35 dakika", "20–35 minutes"),
      disk: L("25 GB+", "25 GB+"),
      ram: L("3 GB+ (4 GB+ önerilir)", "3 GB+ (4 GB+ recommended)"),
      method: L("Ubuntu Budgie kurucusu", "Ubuntu Budgie installer"),
      summary: L(
        "Ubuntu Budgie'yi kurun; Budgie masaüstü, Raven ve panel özelleştirmeleri, apt ve snap, NVIDIA sürücüleri, Flatpak, ilk güncellemeler ve kurulum sonrası ipuçları hakkında adım adım rehber.",
        "Install Ubuntu Budgie; a step-by-step guide to the Budgie desktop, Raven and panel customisation, apt and snap, NVIDIA drivers, Flatpak, first updates and post-install tips."
      ),
      secureBoot: L(
        "Ubuntu Budgie imajları imzalıdır; Secure Boot açıkken kurulum yapılabilir. Üçüncü taraf sürücüler MOK parolası isteyebilir.",
        "Ubuntu Budgie images are signed; installation works with Secure Boot enabled. Third-party drivers may ask for a MOK password."
      ),
      iso: {
        page: "https://ubuntubudgie.org/downloads/",
        name: "ubuntu-budgie-*-desktop-amd64.iso",
        verify: L(
          "İndirme sayfasındaki SHA-256 özetiyle imajı doğrulayın. LTS sürümü uzun destek için önerilir.",
          "Verify the image against the SHA-256 digest on the download page. The LTS release is recommended for long support."
        )
      },
      installer: {
        kind: "ubiquity",
        intro: L(
          "Ubuntu Budgie, Budgie masaüstüyle gelen resmî Ubuntu türevidir. Güncel sürümlerde kurucu arayüzü Ubuntu'nun yeni kurucusuna benzeyebilir; adımlar aynı hedeflere hizmet eder.",
          "Ubuntu Budgie is the official Ubuntu flavour with the Budgie desktop. On current releases the installer may resemble Ubuntu's new installer; the steps serve the same goals."
        ),
        extra: [
          L("Üçüncü taraf yazılım kutusunu işaretlemek codec ve sürücü kurulumunu kolaylaştırır.", "Ticking third-party software simplifies codec and driver installation."),
          L("İlk açılışta Budgie Welcome uygulamasından ek temalar ve uygulamalar kurabilirsiniz.", "On first boot install extra themes and apps from Budgie Welcome.")
        ],
        blocks: [
          D.code("İlk güncelleme", "First update", "sudo apt update && sudo apt upgrade\nsudo snap refresh", "Güncellemelerden sonra yeniden başlatın.", "Reboot after updates.")
        ]
      },
      drivers: {
        intro: L(
          "Ubuntu Budgie, Ubuntu depoları ve ubuntu-drivers aracıyla sürücüleri yönetir. NVIDIA ve Wi-Fi sürücüleri için aynı Ubuntu yöntemleri geçerlidir.",
          "Ubuntu Budgie manages drivers with Ubuntu repositories and ubuntu-drivers. The same Ubuntu methods apply for NVIDIA and Wi-Fi drivers."
        ),
        rows: [
          { label: L("NVIDIA", "NVIDIA"), cmd: "sudo ubuntu-drivers install", note: L("Kurulumdan sonra yeniden başlatın; Secure Boot'ta MOK parolası girebilirsiniz.", "Reboot after installation; a MOK password may be requested with Secure Boot.") },
          { label: L("AMD / Intel", "AMD / Intel"), cmd: "sudo apt install mesa-va-drivers mesa-vulkan-drivers", note: L("Oyun ve video hızlandırma için.", "For gaming and video acceleration.") },
          { label: L("Bluetooth ve yazıcı", "Bluetooth and printing"), cmd: "sudo systemctl enable --now bluetooth cups", note: L("Budgie ayarlarından aygıt ekleyin.", "Add devices from Budgie settings.") }
        ]
      },
      desktop: {
        intro: L(
          "Ubuntu Budgie, Budgie masaüstünü ve Ubuntu ekosistemini birlikte sunar. Raven kenar çubuğu bildirimleri ve uygulamaları tek yerde toplar; panel düzeni Budgie Desktop Settings'ten özelleştirilir.",
          "Ubuntu Budgie combines the Budgie desktop with the Ubuntu ecosystem. The Raven sidebar collects notifications and applets; customise the panel layout in Budgie Desktop Settings."
        ),
        blocks: [
          D.callout("tip", "Budgie Ayarları", "Budgie settings", "Budgie Desktop Settings > Panel bölümünden panel konumunu ve applet'leri değiştirebilirsiniz. Budgie Welcome uygulaması önerilen temaları ve ek paketleri kurar.", "Change panel position and applets in Budgie Desktop Settings > Panel. Budgie Welcome installs recommended themes and extra packages.")
        ]
      },
      pkg: "apt",
      pkgExtras: [
        { label: L("Snap güncelleme", "Snap refresh"), cmd: "sudo snap refresh", note: L("Ubuntu Snap desteği kurulu gelir.", "Ubuntu Snap support is installed.") },
        { label: L("Flatpak", "Flatpak"), cmd: "sudo apt install flatpak", note: L("Masaüstü uygulamaları için.", "For desktop applications.") }
      ],
      apps: ["firefox", "libreoffice", "vlc", "gimp", "keepassxc", "thunderbird", "vscodium", "transmission"],
      post: [
        L("Güncellemeleri düzenli yükleyin.", "Install updates regularly."),
        L("Budgie Welcome'dan istediğiniz temaları ve uygulamaları seçin.", "Choose themes and apps you like from Budgie Welcome.")
      ],
      problems: [
        { title: L("Panel veya applet kayboldu", "Panel or applet disappeared"), text: L("Budgie Desktop Settings'i açıp paneli yeniden ekleyin veya sıfırlayın. Sorun sürerse dconf reset -f /org/ubuntu/budgie-desktop/ komutunu deneyin.", "Open Budgie Desktop Settings to re-add or reset the panel. If it persists try dconf reset -f /org/ubuntu/budgie-desktop/.") },
        { title: L("Ekran kartı sürücüsü sorunu", "Graphics driver problem"), text: L("ubuntu-drivers install çalıştırın; Wayland oturumu sorun çıkarırsa giriş ekranından X11 oturumunu seçin.", "Run ubuntu-drivers install; if the Wayland session causes issues choose an X11 session at login.") }
      ],
      docs: [
        { label: L("Ubuntu Budgie yardım", "Ubuntu Budgie help"), href: "https://ubuntubudgie.org/help/", text: L("Kurulum ve destek.", "Installation and support.") },
        { label: L("Ubuntu Budgie indirme", "Ubuntu Budgie download"), href: "https://ubuntubudgie.org/downloads/", text: L("Sürümler ve sağlama toplamları.", "Releases and checksums.") }
      ]
    },
    {
      id: "ubuntu-mate",
      level: L("Kolay", "Easy"),
      time: L("20–35 dakika", "20–35 minutes"),
      disk: L("20 GB+", "20 GB+"),
      ram: L("2 GB+ (4 GB+ önerilir)", "2 GB+ (4 GB+ recommended)"),
      method: L("Ubuntu MATE kurucusu", "Ubuntu MATE installer"),
      summary: L(
        "Ubuntu MATE'yi kurun; MATE masaüstü, Wheezy veya klasik panel düzeni, Ubuntu MATE Welcome ve Boutique araçları, apt ve snap, NVIDIA sürücüleri, Flatpak ve performans ipuçları.",
        "Install Ubuntu MATE; covers the MATE desktop, panel layouts, Ubuntu MATE Welcome and Boutique tools, apt and snap, NVIDIA drivers, Flatpak and performance tips."
      ),
      secureBoot: L(
        "Ubuntu MATE imajları imzalıdır; Secure Boot açıkken kurulum yapılabilir. Üçüncü taraf sürücüler MOK parolası isteyebilir.",
        "Ubuntu MATE images are signed; installation works with Secure Boot enabled. Third-party drivers may ask for a MOK password."
      ),
      iso: {
        page: "https://ubuntu-mate.org/download/",
        name: "ubuntu-mate-*-desktop-amd64.iso",
        verify: L(
          "İndirme sayfasındaki SHA-256 özetiyle imajı doğrulayın. LTS sürümü uzun destek için önerilir.",
          "Verify the image against the SHA-256 digest on the download page. The LTS release is recommended for long support."
        )
      },
      installer: {
        kind: "ubiquity",
        intro: L(
          "Ubuntu MATE, MATE masaüstüyle gelen resmî Ubuntu türevidir. Güncel sürümlerde kurucu arayüzü Ubuntu'nun yeni kurucusuna benzeyebilir; adımlar aynı hedeflere hizmet eder.",
          "Ubuntu MATE is the official Ubuntu flavour with the MATE desktop. On current releases the installer may resemble Ubuntu's new installer; the steps serve the same goals."
        ),
        extra: [
          L("Üçüncü taraf yazılım kutusunu işaretlemek codec ve sürücü kurulumunu kolaylaştırır.", "Ticking third-party software simplifies codec and driver installation."),
          L("İlk açılışta Ubuntu MATE Welcome penceresi açılır; panel düzeni ve ek uygulamalar için kullanabilirsiniz.", "Ubuntu MATE Welcome opens on first boot; use it for panel layouts and extra apps.")
        ],
        blocks: [
          D.code("İlk güncelleme", "First update", "sudo apt update && sudo apt upgrade\nsudo snap refresh", "Güncellemelerden sonra yeniden başlatın.", "Reboot after updates.")
        ]
      },
      drivers: {
        intro: L(
          "Ubuntu MATE, Ubuntu depoları ve ubuntu-drivers aracıyla sürücüleri yönetir. MATE oturumu hafif olduğu için sürücü sorunlarını gidermek kolaydır.",
          "Ubuntu MATE manages drivers with Ubuntu repositories and ubuntu-drivers. The lighter MATE session makes driver troubleshooting easier."
        ),
        rows: [
          { label: L("NVIDIA", "NVIDIA"), cmd: "sudo ubuntu-drivers install", note: L("Kurulumdan sonra yeniden başlatın; Secure Boot'ta MOK parolası girebilirsiniz.", "Reboot after installation; a MOK password may be requested with Secure Boot.") },
          { label: L("AMD / Intel", "AMD / Intel"), cmd: "sudo apt install mesa-va-drivers mesa-vulkan-drivers", note: L("Oyun ve video hızlandırma için.", "For gaming and video acceleration.") },
          { label: L("Bluetooth ve yazıcı", "Bluetooth and printing"), cmd: "sudo systemctl enable --now bluetooth cups", note: L("MATE ayarlarından aygıt ekleyin.", "Add devices from MATE settings.") }
        ]
      },
      desktop: {
        intro: L(
          "Ubuntu MATE, klasik masaüstü düzenini sevenler için MATE masaüstünü sunar. Üst/alt panel düzenleri, tema ve simgeler MATE Tweak ve Ubuntu MATE Welcome ile değiştirilebilir.",
          "Ubuntu MATE offers the MATE desktop for those who like a classic layout. Panel layouts, themes and icons can be changed in MATE Tweak and Ubuntu MATE Welcome."
        ),
        blocks: [
          D.callout("tip", "MATE Tweak", "MATE Tweak", "MATE Tweak ile panel düzenini (ör. Fedora, Ubuntu, Windows benzeri) ve masaüstü efektlerini değiştirebilirsiniz. Ubuntu MATE Boutique ek yazılımlar sunar.", "Use MATE Tweak to change panel layouts (e.g. Fedora, Ubuntu, Windows-like) and desktop effects. Ubuntu MATE Boutique offers extra software.")
        ]
      },
      pkg: "apt",
      pkgExtras: [
        { label: L("Snap güncelleme", "Snap refresh"), cmd: "sudo snap refresh", note: L("Ubuntu Snap desteği kurulu gelir.", "Ubuntu Snap support is installed.") },
        { label: L("Flatpak", "Flatpak"), cmd: "sudo apt install flatpak", note: L("Masaüstü uygulamaları için.", "For desktop applications.") }
      ],
      apps: ["firefox", "libreoffice", "vlc", "gimp", "keepassxc", "thunderbird", "vscodium", "transmission"],
      post: [
        L("Güncellemeleri düzenli yükleyin.", "Install updates regularly."),
        L("Ubuntu MATE Welcome üzerinden önerilen güncellemeleri ve ek paketleri kontrol edin.", "Check recommended updates and extra packages in Ubuntu MATE Welcome.")
      ],
      problems: [
        { title: L("Panel düzeni bozuldu", "Panel layout is broken"), text: L("MATE Tweak'i açıp farklı bir panel düzeni seçin veya Ubuntu MATE Welcome üzerinden sıfırlayın. Gerekirse dconf reset -f /org/mate/panel/ komutunu çalıştırın.", "Open MATE Tweak and choose another panel layout or reset from Ubuntu MATE Welcome. If needed run dconf reset -f /org/mate/panel/.") },
        { title: L("Ekran kartı sürücüsü sorunu", "Graphics driver problem"), text: L("ubuntu-drivers install çalıştırın; sorun sürerse X11 oturumunu seçin ve sürücüyü yeniden kurun.", "Run ubuntu-drivers install; if it persists choose an X11 session and reinstall the driver.") }
      ],
      docs: [
        { label: L("Ubuntu MATE belgeleri", "Ubuntu MATE documentation"), href: "https://ubuntu-mate.org/docs/", text: L("Kurulum ve kullanım belgeleri.", "Installation and usage documentation.") },
        { label: L("Ubuntu MATE topluluk", "Ubuntu MATE community"), href: "https://ubuntu-mate.community/", text: L("Forum ve destek.", "Forum and support.") }
      ]
    },
    {
      id: "ubuntu-studio",
      level: L("Kolay", "Easy"),
      time: L("25–40 dakika", "25–40 minutes"),
      disk: L("30 GB+ (içerik için 60 GB+)", "30 GB+ (60 GB+ for content)"),
      ram: L("4 GB+ (içerik üretimi için 8 GB+)", "4 GB+ (8 GB+ for content creation)"),
      method: L("Ubuntu Studio Calamares kurucusu", "Ubuntu Studio Calamares installer"),
      summary: L(
        "İçerik üretimi için hazırlanmış Ubuntu Studio'yu kurun; KDE Plasma, düşük gecikmeli çekirdek, PipeWire/JACK ses yapılandırması, ubuntustudio-installer, NVIDIA sürücüleri, codec'ler ve performans ayarları.",
        "Install Ubuntu Studio tuned for content creation; covers KDE Plasma, low-latency kernel, PipeWire/JACK audio setup, ubuntustudio-installer, NVIDIA drivers, codecs and performance settings."
      ),
      secureBoot: L(
        "Ubuntu Studio imajları imzalıdır; Secure Boot açıkken kurulum yapılabilir. Üçüncü taraf sürücüler MOK parolası isteyebilir.",
        "Ubuntu Studio images are signed; installation works with Secure Boot enabled. Third-party drivers may ask for a MOK password."
      ),
      iso: {
        page: "https://ubuntustudio.org/download/",
        name: "ubuntustudio-*-desktop-amd64.iso",
        verify: L(
          "İndirme sayfasındaki SHA-256 özetiyle imajı doğrulayın. LTS sürümü uzun destek için önerilir.",
          "Verify the image against the SHA-256 digest on the download page. The LTS release is recommended for long support."
        )
      },
      installer: {
        kind: "calamares",
        intro: L(
          "Ubuntu Studio, Calamares kurucusuyla gelir ve kurulumda ses, video ve grafik araçlarını içeren özelleştirilmiş bir KDE Plasma masaüstü sunar.",
          "Ubuntu Studio uses the Calamares installer and provides a customised KDE Plasma desktop with audio, video and graphics tools."
        ),
        extra: [
          L("Kurulumda disk alanı ayırırken medya dosyalarınız için ekstra alan bırakın.", "Leave extra space for media files when partitioning."),
          L("Kurulum sonrası ses ayarlarını doğrulayın; PipeWire/JACK yapılandırması için Ubuntu Studio araçlarını kullanın.", "Verify audio settings after installation; use Ubuntu Studio tools for PipeWire/JACK configuration.")
        ],
        blocks: [
          D.code("İlk güncelleme", "First update", "sudo apt update && sudo apt upgrade", "Güncellemelerden sonra yeniden başlatın; düşük gecikmeli çekirdek güncellemelerini takip edin.", "Reboot after updates; follow low-latency kernel updates."),
          D.code("Ek Ubuntu Studio paketleri", "Extra Ubuntu Studio packages", "ubuntustudio-installer", "ubuntustudio-installer uygulaması ek ses, video ve grafik paketlerini kurar.", "The ubuntustudio-installer application installs extra audio, video and graphics packages.")
        ]
      },
      drivers: {
        intro: L(
          "Ubuntu Studio, Ubuntu depoları ve ubuntu-drivers aracıyla sürücüleri yönetir. İçerik üretimi için ekran kartı ve ses aygıtı sürücüleri özellikle önemlidir.",
          "Ubuntu Studio manages drivers with Ubuntu repositories and ubuntu-drivers. GPU and audio device drivers matter especially for content creation."
        ),
        rows: [
          { label: L("NVIDIA", "NVIDIA"), cmd: "sudo ubuntu-drivers install", note: L("Kurgu ve 3B yazılımlarda donanım hızlandırma için güncel sürücü gerekir.", "Video editing and 3D software need current drivers for hardware acceleration.") },
          { label: L("AMD / Intel", "AMD / Intel"), cmd: "sudo apt install mesa-va-drivers mesa-vulkan-drivers", note: L("Video kodlama/hızlandırma için.", "For video encoding/acceleration.") },
          { label: L("Ses", "Audio"), cmd: "systemctl --user status pipewire pipewire-pulse wireplumber", note: L("Ses servislerinin çalıştığını doğrulayın; sorun varsa oturumu kapatıp açın.", "Verify audio services are running; if not log out and back in.") }
        ]
      },
      desktop: {
        intro: L(
          "Ubuntu Studio, KDE Plasma masaüstünü içerik üretimi araçlarıyla birlikte sunar. Kdenlive, Ardour, Blender, GIMP, Krita, OBS Studio gibi uygulamalar kurulu gelir.",
          "Ubuntu Studio provides KDE Plasma alongside content-creation tools. Kdenlive, Ardour, Blender, GIMP, Krita and OBS Studio are included."
        ),
        blocks: [
          D.callout("tip", "Ses performansı", "Audio performance", "Düşük gecikmeli ses için PipeWire/JACK yapılandırmasını Ubuntu Studio araçlarıyla ayarlayın. Yoğun oturumlarda diğer uygulamaları kapatın ve güç profilini yüksek performansa alın.", "Configure PipeWire/JACK with Ubuntu Studio tools for low-latency audio. Close other applications during heavy sessions and set the power profile to performance.")
        ]
      },
      pkg: "apt",
      pkgExtras: [
        { label: L("Ubuntu Studio araçları", "Ubuntu Studio tools"), cmd: "ubuntustudio-installer", note: L("Ek paket gruplarını kurar.", "Installs extra package groups.") },
        { label: L("Flatpak", "Flatpak"), cmd: "sudo apt install flatpak", note: L("Ek uygulamalar için.", "For extra applications.") }
      ],
      apps: ["firefox", "kdenlive", "obs-studio", "blender", "krita", "gimp", "audacity", "libreoffice"],
      post: [
        L("Ses ve ekran kartı sürücülerini doğrulayın.", "Verify audio and graphics drivers."),
        L("Projeleriniz için harici bir diske düzenli yedekleme yapın.", "Back up your projects to an external drive regularly.")
      ],
      problems: [
        { title: L("Ses aygıtı görünmüyor", "Audio device not visible"), text: L("systemctl --user status pipewire wireplumber çıktısını kontrol edin; oturumu kapatıp açın. Gerekirse pipewire ve wireplumber paketlerini yeniden kurun.", "Check systemctl --user status pipewire wireplumber; log out and back in. If needed reinstall pipewire and wireplumber.") },
        { title: L("Video kurgu takılıyor", "Video editing stutters"), text: L("Proxy medya kullanın, donanım kodlamasını etkinleştirin ve NVIDIA/AMD sürücüsünün kurulu olduğundan emin olun. RAM yetersizse çözünürlüğü düşürün.", "Use proxy media, enable hardware encoding and ensure the NVIDIA/AMD driver is installed. Lower resolution if RAM is insufficient.") }
      ],
      docs: [
        { label: L("Ubuntu Studio belgeleri", "Ubuntu Studio documentation"), href: "https://ubuntustudio.org/docs/", text: L("Kurulum ve araç rehberleri.", "Installation and tool guides.") },
        { label: L("Ubuntu Studio indirme", "Ubuntu Studio download"), href: "https://ubuntustudio.org/download/", text: L("Sürümler ve sağlama toplamları.", "Releases and checksums.") }
      ]
    },
    {
      id: "trisquel",
      level: L("Orta", "Intermediate"),
      time: L("25–40 dakika", "25–40 minutes"),
      disk: L("20 GB+", "20 GB+"),
      ram: L("2 GB+ (4 GB+ önerilir)", "2 GB+ (4 GB+ recommended)"),
      method: L("Trisquel grafik kurucu", "Trisquel graphical installer"),
      summary: L(
        "Tamamen özgür yazılımdan oluşan Trisquel'i kurun; MATE masaüstü, özgür donanım uyumluluğu, Wi-Fi ve NVIDIA kısıtları, apt ve Trisquel depoları, kurulum adımları ve gizlilik ipuçları.",
        "Install Trisquel, built entirely from free software; covers the MATE desktop, free-hardware compatibility, Wi-Fi and NVIDIA limitations, apt and Trisquel repositories, installation steps and privacy tips."
      ),
      secureBoot: L(
        "Trisquel imajları Secure Boot için imzasızdır; BIOS/UEFI'de Secure Boot'u kapatın.",
        "Trisquel images are not signed for Secure Boot; disable Secure Boot in BIOS/UEFI."
      ),
      iso: {
        page: "https://trisquel.info/en/download",
        name: "trisquel_*-amd64.iso",
        verify: L(
          "İndirme sayfasındaki SHA-256 özeti ve GPG imzasıyla imajı doğrulayın. Trisquel yalnızca özgür yazılım içerir; özgür olmayan firmware veya sürücüler dahil değildir.",
          "Verify the image with the SHA-256 digest and GPG signature on the download page. Trisquel contains free software only; non-free firmware and drivers are not included."
        )
      },
      installer: {
        kind: "ubiquity",
        intro: L(
          "Trisquel'in kurucusu Ubuntu tabanlıdır ve özgür yazılım ilkelerine uygun paketlerle gelir. Kurulum; dil, klavye, disk, kullanıcı ve önyükleyici adımlarını içerir.",
          "Trisquel's installer is Ubuntu-based and ships packages that respect free-software principles. Setup covers language, keyboard, disk, user and bootloader."
        ),
        extra: [
          L("Kurulumda dil ve klavye olarak Türkçe Q seçin.", "Select Turkish Q for language and keyboard."),
          L("Trisquel yalnızca özgür sürücüler içerir; kurulum öncesi donanımınızın özgür yazılımla uyumlu olduğunu kontrol edin.", "Trisquel includes free drivers only; check that your hardware works with free software before installing."),
          L("Kurulum sonrası güncellemeleri Trisquel depolarından yükleyin.", "Install updates from Trisquel repositories after setup.")
        ],
        blocks: [
          D.code("İlk güncelleme", "First update", "sudo apt update && sudo apt upgrade", "Trisquel depoları yalnızca özgür yazılım içerir.", "Trisquel repositories contain free software only."),
          D.callout("warn", "Özgür olmayan donanım", "Non-free hardware", "Bazı Wi-Fi kartları, NVIDIA ekran kartları ve yazıcılar özgür olmayan firmware gerektirir ve Trisquel'de çalışmayabilir. Kurulumdan önce donanım uyumluluğunu araştırın; gerekirse özgür firmware destekli donanım seçin.", "Some Wi-Fi cards, NVIDIA graphics and printers need non-free firmware and may not work on Trisquel. Check hardware compatibility beforehand and prefer hardware with free firmware.")
        ]
      },
      drivers: {
        intro: L(
          "Trisquel'de yalnızca özgür sürücüler bulunur. Bu, gizlilik ve özgürlük açısından güçlü bir tercihtir ancak bazı donanımların çalışmaması anlamına gelebilir.",
          "Trisquel contains free drivers only. This is a strong choice for freedom and privacy but means some hardware may not work."
        ),
        rows: [
          { label: L("Wi-Fi", "Wi-Fi"), text: L("ath9k ve bazı Intel/Realtek kartları özgür firmware ile çalışır. Çalışmayan kartlar için özgür firmware yüklenemez; desteklenen bir USB Wi-Fi adaptörü kullanın.", "ath9k and some Intel/Realtek cards work with free firmware. Non-working cards cannot load non-free firmware; use a supported USB Wi-Fi adapter.") },
          { label: L("NVIDIA", "NVIDIA"), text: L("Özgür olmayan NVIDIA sürücüsü kurulamaz; nouveau açık kaynak sürücüsü kullanılır. Performans ve güç yönetimi sınırlıdır.", "The non-free NVIDIA driver cannot be installed; the open-source nouveau driver is used with limited performance and power management.") }
        ]
      },
      desktop: {
        intro: L(
          "Trisquel, MATE masaüstünü ve özgür yazılım uygulamalarını sunar. Görünüm ve panel düzeni MATE geleneğine uygundur; Abrowser adlı özgür tarayıcı varsayılan gelir.",
          "Trisquel offers the MATE desktop and free-software applications. Its look and panel layout follow MATE conventions; the free Abrowser is the default browser."
        ),
        blocks: [
          D.callout("tip", "Özgür yazılım ekosistemi", "Free software ecosystem", "Trisquel'deki tüm uygulamalar özgür lisanslıdır. Ek yazılımları Trisquel deposundan veya GNU FSDG uyumlu kaynaklardan kurmaya özen gösterin.", "All applications in Trisquel carry free licences. Prefer installing additional software from Trisquel repositories or GNU FSDG-compatible sources.")
        ]
      },
      pkg: "apt",
      apps: ["firefox", "libreoffice", "vlc", "gimp", "keepassxc", "thunderbird", "transmission", "htop"],
      post: [
        L("Güncellemeleri düzenli yükleyin.", "Install updates regularly."),
        L("Özgür donanım uyumluluğu için h-node.org veritabanını inceleyebilirsiniz.", "Check the h-node.org database for free-hardware compatibility.")
      ],
      problems: [
        { title: L("Wi-Fi çalışmıyor", "Wi-Fi does not work"), text: L("Kartınız özgür olmayan firmware istiyor olabilir. Desteklenen bir USB Wi-Fi adaptörü (ath9k gibi) kullanın veya özgür firmware gerektirmeyen bir kartla değiştirin.", "Your card may need non-free firmware. Use a supported USB Wi-Fi adapter (such as ath9k) or replace the card with one needing free firmware only.") },
        { title: L("Ekran performansı düşük", "Graphics performance is low"), text: L("NVIDIA kartlarda nouveau sürücüsü sınırlı performans sunar; bu beklenen bir durumdur. Masaüstü efektlerini azaltın ve hafif uygulamalar kullanın.", "On NVIDIA cards the nouveau driver has limited performance; this is expected. Reduce desktop effects and use lighter applications.") }
      ],
      docs: [
        { label: L("Trisquel belgeleri", "Trisquel documentation"), href: "https://trisquel.info/en/wiki", text: L("Kurulum ve kullanım belgeleri.", "Installation and usage documentation.") },
        { label: L("Trisquel indirme", "Trisquel download"), href: "https://trisquel.info/en/download", text: L("Sürümler ve sağlama toplamları.", "Releases and checksums.") }
      ]
    },
    {
      id: "pureos",
      level: L("Orta", "Intermediate"),
      time: L("25–40 dakika", "25–40 minutes"),
      disk: L("25 GB+", "25 GB+"),
      ram: L("4 GB+", "4 GB+"),
      method: L("PureOS Calamares kurucusu", "PureOS Calamares installer"),
      summary: L(
        "Özgür yazılım odaklı PureOS'u Calamares ile kurun; GNOME masaüstü, Purism donanım ipuçları, özgür firmware kısıtları, apt, Flatpak, ilk güncellemeler ve gizlilik ayarları.",
        "Install the free-software focused PureOS with Calamares; covers the GNOME desktop, Purism hardware tips, free-firmware limits, apt, Flatpak, first updates and privacy settings."
      ),
      secureBoot: L(
        "PureOS imajları Secure Boot için imzasız olabilir; BIOS/UEFI'de Secure Boot'u kapatın.",
        "PureOS images may not be signed for Secure Boot; disable Secure Boot in BIOS/UEFI."
      ),
      iso: {
        page: "https://pureos.net/download/",
        name: "PureOS-*-amd64.iso",
        verify: L(
          "İndirme sayfasındaki SHA-256 özeti ve imza dosyasıyla imajı doğrulayın. PureOS, özgür yazılım yönergelerine uygun paketler sunar.",
          "Verify the image with the SHA-256 digest and signature file on the download page. PureOS provides packages that follow free-software guidelines."
        )
      },
      installer: {
        kind: "calamares",
        intro: L(
          "PureOS, Calamares tabanlı kurucusuyla gelir. Kurulum; dil, klavye, disk, kullanıcı ve önyükleyici adımlarını içerir.",
          "PureOS ships with a Calamares-based installer. Setup covers language, keyboard, disk, user and bootloader."
        ),
        extra: [
          L("Kurulumda dil ve klavye olarak Türkçe Q seçin.", "Select Turkish Q for language and keyboard."),
          L("PureOS özgür yazılım odaklıdır; bazı özel donanımlar ek firmware gerektirebilir.", "PureOS focuses on free software; some proprietary hardware may need extra firmware."),
          L("Kurulum sonrası güncellemeleri yükleyin ve GNOME gizlilik ayarlarını gözden geçirin.", "Install updates after setup and review GNOME privacy settings.")
        ],
        blocks: [
          D.code("İlk güncelleme", "First update", "sudo apt update && sudo apt upgrade", "Güncellemelerden sonra yeniden başlatın.", "Reboot after updates.")
        ]
      },
      drivers: {
        intro: L(
          "PureOS, özgür sürücüleri tercih eder. Intel ve AMD donanımları çoğunlukla açık kaynak sürücülerle çalışır; NVIDIA gibi özel donanımlar sınırlı desteklenebilir.",
          "PureOS prefers free drivers. Intel and AMD hardware mostly works with open-source drivers; proprietary hardware such as NVIDIA may have limited support."
        ),
        rows: [
          { label: L("Wi-Fi ve firmware", "Wi-Fi and firmware"), text: L("Özgür firmware gerektiren kartlar sorunsuz çalışır; özel firmware isteyen kartlarda bağlantı kurulamayabilir. Desteklenen bir USB Wi-Fi adaptörü kullanabilirsiniz.", "Cards needing free firmware work; cards requiring proprietary firmware may not connect. You can use a supported USB Wi-Fi adapter.") },
          { label: L("NVIDIA", "NVIDIA"), text: L("Özel NVIDIA sürücüsü varsayılan olarak gelmez; nouveau açık kaynak sürücüsü kullanılır. Performans beklentinizi buna göre belirleyin.", "The proprietary NVIDIA driver is not included by default; the open-source nouveau driver is used. Set performance expectations accordingly.") }
        ]
      },
      desktop: {
        intro: L(
          "PureOS, GNOME masaüstüyle gelir ve Purism'in Librem donanımıyla uyumlu bir deneyim hedefler. Gizlilik ve özgürlük odaklı varsayılan ayarlar sunar.",
          "PureOS ships with GNOME and targets a smooth experience on Purism's Librem hardware. It provides privacy and freedom oriented defaults."
        ),
        blocks: [
          D.callout("tip", "GNOME gizlilik", "GNOME privacy", "Ayarlar > Gizlilik bölümünden konum, bildirim ve bağlantı paylaşımını gözden geçirin. Gereksiz çevrimiçi hesapları kaldırın.", "Review location, notifications and connection sharing in Settings > Privacy. Remove unnecessary online accounts.")
        ]
      },
      pkg: "apt",
      pkgExtras: [
        { label: L("Flatpak", "Flatpak"), cmd: "sudo apt install flatpak\nflatpak remote-add --if-not-exists flathub https://flathub.org/repo/flathub.flatpakrepo", note: L("Masaüstü uygulamaları için.", "For desktop applications.") }
      ],
      apps: ["firefox", "libreoffice", "vlc", "gimp", "keepassxc", "thunderbird", "vscodium", "transmission"],
      post: [
        L("Güncellemeleri düzenli yükleyin.", "Install updates regularly."),
        L("GNOME gizlilik ayarlarını gözden geçirin.", "Review GNOME privacy settings.")
      ],
      problems: [
        { title: L("Wi-Fi bağlanmıyor", "Wi-Fi does not connect"), text: L("Kartınız özel firmware istiyor olabilir; desteklenen bir USB adaptör deneyin. Bağlantı ayarlarını GNOME Ayarları > Wi-Fi bölümünden kontrol edin.", "Your card may need proprietary firmware; try a supported USB adapter. Check connection settings in GNOME Settings > Wi-Fi.") }
      ],
      docs: [
        { label: L("PureOS belgeleri", "PureOS documentation"), href: "https://pureos.net/docs/", text: L("Kurulum ve kullanım belgeleri.", "Installation and usage documentation.") },
        { label: L("PureOS ana sayfa", "PureOS homepage"), href: "https://pureos.net/", text: L("İndirme ve duyurular.", "Downloads and announcements.") }
      ]
    },
    {
      id: "kaisen-linux",
      level: L("Orta", "Intermediate"),
      time: L("25–45 dakika", "25–45 minutes"),
      disk: L("25 GB+ (tam araç seti için 40 GB+)", "25 GB+ (40 GB+ for the full tool set)"),
      ram: L("4 GB+ (8 GB+ önerilir)", "4 GB+ (8 GB+ recommended)"),
      method: L("Kaisen Linux Calamares kurucusu", "Kaisen Linux Calamares installer"),
      summary: L(
        "BT yöneticileri için hazırlanmış Debian tabanlı Kaisen Linux'u kurun; KDE Plasma, sistem kurtarma ve yönetim araçları, apt, Flatpak, NVIDIA sürücüleri, güncelleme ve güvenlik notları.",
        "Install Debian-based Kaisen Linux aimed at IT administrators; covers KDE Plasma, system rescue and admin tools, apt, Flatpak, NVIDIA drivers, updates and security notes."
      ),
      secureBoot: L(
        "Kaisen Linux imajları Secure Boot için imzasızdır; BIOS/UEFI'de Secure Boot'u kapatın.",
        "Kaisen Linux images are not signed for Secure Boot; disable Secure Boot in BIOS/UEFI."
      ),
      iso: {
        page: "https://kaisenlinux.org/",
        name: "kaisenlinux-*-amd64.iso",
        verify: L(
          "İndirme sayfasındaki SHA-256 özetiyle imajı doğrulayın. Kaisen Linux, sistem yöneticileri ve BT uzmanları için ek araçlar içeren bir Debian tabanlı dağıtımdır.",
          "Verify the image against the SHA-256 digest on the download page. Kaisen Linux is a Debian-based distribution with extra tools for system administrators and IT professionals."
        )
      },
      installer: {
        kind: "calamares",
        intro: L(
          "Kaisen Linux, Calamares tabanlı kurucusuyla gelir ve kurulumda KDE Plasma masaüstünü ve yönetim araçlarını kurar.",
          "Kaisen Linux ships with a Calamares-based installer that sets up KDE Plasma and administration tools."
        ),
        extra: [
          L("Kurulumda disk şifreleme seçeneğini güçlü bir parolayla etkinleştirebilirsiniz.", "You can enable disk encryption with a strong passphrase."),
          L("Kurulum sonrası Kaisen araçlarını ve yönetim komutlarını keşfetmek için uygulama menüsünü inceleyin.", "After setup explore the application menu for Kaisen tools and admin commands.")
        ],
        blocks: [
          D.code("İlk güncelleme", "First update", "sudo apt update && sudo apt upgrade", "Kaisen depoları Debian paketlerini ek araçlarla sunar.", "Kaisen repositories provide Debian packages with extra tools."),
          D.callout("info", "Yönetim araçları", "Administration tools", "Kaisen Linux; disk kurtarma, ağ tanılama, sistem izleme ve sunucu yönetimi için hazır araçlar içerir. Üretim sistemlerinde bu araçları test ederek kullanın.", "Kaisen Linux includes tools for disk rescue, network diagnostics, system monitoring and server administration. Test them before using on production systems.")
        ]
      },
      drivers: {
        intro: L(
          "Kaisen Linux Debian tabanlıdır; sürücüler APT ile kurulur. Yönetim ve kurtarma işleri için ağ ve disk sürücüleri kritiktir.",
          "Kaisen Linux is Debian-based and drivers are installed with APT. Network and storage drivers are critical for administration and rescue work."
        ),
        rows: [
          { label: L("NVIDIA", "NVIDIA"), cmd: "sudo apt install nvidia-driver", note: L("Kurulum sonrası yeniden başlatın.", "Reboot after installation.") },
          { label: L("Wi-Fi ve firmware", "Wi-Fi and firmware"), cmd: "sudo apt install firmware-iwlwifi firmware-realtek", note: L("Kablosuz tanılama araçları için gerekli olabilir.", "May be needed for wireless diagnostics.") },
          { label: L("Bluetooth ve yazıcı", "Bluetooth and printing"), cmd: "sudo systemctl enable --now bluetooth cups", note: L("Aygıtları sistem ayarlarından ekleyin.", "Add devices from system settings.") }
        ]
      },
      desktop: {
        intro: L(
          "Kaisen Linux, KDE Plasma masaüstünü yönetim araçlarıyla birlikte sunar. Masaüstü özelleştirmesi Sistem Ayarları'ndan yapılır.",
          "Kaisen Linux provides KDE Plasma alongside administration tools. Customise it from System Settings."
        ),
        blocks: [
          D.callout("tip", "Kurtarma araçları", "Rescue tools", "Kaisen'in canlı oturumu sistem kurtarma için kullanılabilir: disk bölümü onarma, dosya kurtarma ve ağ testleri için menüdeki araçlara bakın. Üretimde kullanmadan önce yedek alın.", "Kaisen's live session can be used for system rescue: see the menu tools for partition repair, file recovery and network tests. Back up before using on production.")
        ]
      },
      pkg: "apt",
      apps: ["firefox", "keepassxc", "thunderbird", "vscodium", "docker", "syncthing", "htop", "nextcloud"],
      post: [
        L("Güncellemeleri düzenli yükleyin ve yönetim araçlarını test edin.", "Install updates regularly and test administration tools."),
        L("Yönetici hesabını güçlü parolayla koruyun.", "Protect the administrative account with a strong password.")
      ],
      problems: [
        { title: L("Yönetim aracı çalışmıyor", "Administration tool does not work"), text: L("Aracın gerektirdiği servislerin çalıştığından emin olun ve güncellemeleri yükleyin. Sorun sürerse aracın belgelerini ve Kaisen forumunu kontrol edin.", "Make sure the services the tool needs are running and install updates. If it persists check the tool's documentation and the Kaisen forum.") }
      ],
      docs: [
        { label: L("Kaisen Linux belgeleri", "Kaisen Linux documentation"), href: "https://kaisenlinux.org/documentation/", text: L("Kurulum ve araç belgeleri.", "Installation and tool documentation.") },
        { label: L("Kaisen Linux indirme", "Kaisen Linux download"), href: "https://kaisenlinux.org/", text: L("Sürümler ve sağlama toplamları.", "Releases and checksums.") }
      ]
    },
    {
      id: "kodachi",
      level: L("Orta", "Intermediate"),
      time: L("20–40 dakika", "20–40 minutes"),
      disk: L("20 GB+ (şifreli kurulum için 30 GB+)", "20 GB+ (30 GB+ for encrypted install)"),
      ram: L("4 GB+", "4 GB+"),
      method: L("Kodachi canlı USB veya şifreli diske kurulum", "Kodachi live USB or encrypted disk installation"),
      summary: L(
        "Gizlilik odaklı Kodachi Linux'u kurun; canlı USB ve kalıcı depolama modları, şifreli tam disk kurulumu, ilk açılış güvenlik ayarları, APT, Tor ve VPN araçları, sürücüler ve sorun giderme.",
        "Install privacy-focused Kodachi Linux; covers live USB and persistent storage modes, encrypted full-disk installation, first-boot security settings, APT, Tor and VPN tools, drivers and troubleshooting."
      ),
      secureBoot: L(
        "Kodachi imajları Secure Boot için imzasızdır; BIOS/UEFI'de Secure Boot'u kapatın.",
        "Kodachi images are not signed for Secure Boot; disable Secure Boot in BIOS/UEFI."
      ),
      iso: {
        page: "https://kodachi.cloud/downloads",
        name: "kodachi-*-amd64.iso",
        verify: L(
          "İndirme sayfasındaki SHA-256 özeti ve imza dosyasıyla imajı doğrulayın. Kodachi'yi canlı USB olarak kullanabilir veya diske kurabilirsiniz; kalıcı depolama ve şifreli kalıcılık seçenekleri için resmî belgeleri okuyun.",
          "Verify the image with the SHA-256 digest and signature file on the download page. You can use Kodachi as a live USB or install it to disk; read the official documentation for persistent and encrypted persistence options."
        )
      },
      installer: {
        kind: "kodachi",
        intro: L(
          "Kodachi, canlı USB olarak çalışacak şekilde tasarlanmıştır ancak masaüstündeki Install_Kodachi_Offline kısayoluyla şifreli diske kurulum da yapılabilir. Kurucu güvenlik gereği ağı geçici olarak kapatır.",
          "Kodachi is designed to run as a live USB, but the Install_Kodachi_Offline shortcut on the desktop can install it to an encrypted disk. The installer temporarily disconnects the network for security."
        ),
        extra: [
          L("Kurulum türünde diski silip şifreleme kutusunu işaretleyin.", "Choose erase disk and tick the encryption box."),
          L("Kurulum sonrası ilk açılışta şifreleme parolanızı girin.", "Enter your encryption passphrase on first boot after installation."),
          L("Canlı kullanımda değişikliklerin kalıcı olması için Kalıcı Depolama modunu kullanın; kodachi.cloud belgelerindeki şifreli kalıcılık adımlarını izleyin.", "To keep changes in live use, use Persistent Storage mode; follow the encrypted persistence steps in the kodachi.cloud documentation.")
        ],
        blocks: [
          D.code("Güncelleme", "Update", "sudo apt update && sudo apt upgrade", "Kodachi canlı oturumunda güncellemeler kalıcı depolama yoksa oturum sonunda kaybolur.", "In a Kodachi live session updates are lost at shutdown unless persistence is enabled."),
          D.callout("warn", "Gizlilik varsayılan olarak gelir, yine de dikkatli olun", "Privacy by default, but stay careful", "Kodachi birçok gizlilik aracını hazır getirse de kişisel hesaplara giriş yapmak veya güvenilmeyen uzantılar kurmak anonimliği azaltır. Ayarları ve araçları resmî belgelerden öğrenin.", "Although Kodachi ships many privacy tools, signing into personal accounts or installing untrusted extensions reduces anonymity. Learn the settings and tools from the official documentation.")
        ]
      },
      drivers: {
        intro: L(
          "Kodachi, Debian tabanlıdır ve APT paketlerini kullanır. Gizlilik araçları için ağ sürücüleri ve Wi-Fi adaptörü önemlidir.",
          "Kodachi is Debian-based and uses APT packages. Network drivers and the Wi-Fi adapter matter for its privacy tools."
        ),
        rows: [
          { label: L("Wi-Fi", "Wi-Fi"), cmd: "sudo apt install firmware-iwlwifi firmware-realtek", note: L("Kablosuz bağlantı çalışmıyorsa firmware paketlerini kurun.", "Install firmware packages if wireless does not work.") },
          { label: L("NVIDIA", "NVIDIA"), cmd: "sudo apt install nvidia-driver", note: L("Kurulum sonrası yeniden başlatın.", "Reboot after installation.") },
          { label: L("Bluetooth ve yazıcı", "Bluetooth and printing"), cmd: "sudo systemctl enable --now bluetooth cups", note: L("Gizlilik için gereksiz kablosuz aygıtları kapatın.", "Disable unnecessary wireless devices for privacy.") }
        ]
      },
      desktop: {
        intro: L(
          "Kodachi, Xfce masaüstünü gizlilik ve güvenlik araçlarıyla birlikte sunar. Tor, VPN, şifreleme ve temizleme araçları kurulu gelir.",
          "Kodachi provides the Xfce desktop with privacy and security tools. Tor, VPN, encryption and cleaning tools are included."
        ),
        blocks: [
          D.callout("tip", "Ağ ve DNS", "Network and DNS", "Kodachi'de VPN ve Tor ayarlarını kullanmadan önce ağ bağlantınızın çalıştığını doğrulayın. DNS sızıntısını önlemek için hazır gelen DNS araçlarını ve VPN'i birlikte yapılandırın.", "Verify networking before using VPN and Tor settings. Configure the included DNS tools and VPN together to prevent DNS leaks.")
        ]
      },
      pkg: "apt",
      apps: ["firefox", "keepassxc", "veracrypt", "element", "thunderbird", "firejail", "transmission", "vscodium"],
      post: [
        L("Kalıcı kullanım için şifreli kalıcılık veya şifreli disk kurulumunu tercih edin.", "For persistent use prefer encrypted persistence or an encrypted disk install."),
        L("Güncellemeleri düzenli yükleyin.", "Install updates regularly.")
      ],
      problems: [
        { title: L("Canlı oturumda değişiklikler kayboluyor", "Changes are lost in the live session"), text: L("Varsayılan canlı mod geçicidir. Kalıcı depolama veya şifreli kalıcılık modunu kullanın ya da diske şifreli kurulum yapın.", "The default live mode is amnesic. Use persistent storage or encrypted persistence, or install to an encrypted disk.") },
        { title: L("Kurulum sırasında ağ kesiliyor", "Network disconnects during installation"), text: L("Bu beklenen bir güvenlik davranışıdır; çevrimdışı kurulumun tamamlanmasını bekleyin. Kurulum sonrası ağı yeniden yapılandırın.", "This is expected security behaviour; wait for the offline installation to finish. Reconfigure networking after installation.") }
      ],
      docs: [
        { label: L("Kodachi belgeleri", "Kodachi documentation"), href: "https://kodachi.cloud/docs/", text: L("Kurulum, kalıcılık ve güvenlik araçları.", "Installation, persistence and security tools.") },
        { label: L("Kodachi indirme", "Kodachi download"), href: "https://kodachi.cloud/downloads", text: L("Sürümler ve doğrulama.", "Releases and verification.") }
      ]
    }
  ]);
})();
