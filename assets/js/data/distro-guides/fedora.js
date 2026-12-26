(function () {
  "use strict";

  var D = LP.data.dg;
  var L = D.L;

  LP.data.addDistroGuides([
    {
      id: "fedora",
      level: L("Kolay", "Easy"),
      time: L("25–40 dakika", "25–40 minutes"),
      disk: L("25 GB+ (masaüstü için 30 GB+)", "25 GB+ (30 GB+ for desktop)"),
      ram: L("2 GB+ (Workstation için 4 GB+)", "2 GB+ (4 GB+ for Workstation)"),
      method: L("Anaconda grafik kurucu", "Anaconda graphical installer"),
      summary: L(
        "Fedora Workstation'ı Anaconda ile kurun; Fedora Media Writer, bölümlendirme, RPM Fusion codec'leri, NVIDIA akmod sürücüleri, Flatpak, ilk güncellemeler ve Secure Boot notları dahil ayrıntılı rehber.",
        "Install Fedora Workstation with Anaconda; detailed steps cover Fedora Media Writer, partitioning, RPM Fusion codecs, NVIDIA akmod drivers, Flatpak, first updates and Secure Boot notes."
      ),
      secureBoot: L(
        "Fedora imajları imzalıdır; Secure Boot açıkken kurulum ve ilk açılış çalışır. RPM Fusion'dan gelen akmod sürücüleri için MOK kaydı gerekebilir.",
        "Fedora images are signed; installation and first boot work with Secure Boot enabled. akmod drivers from RPM Fusion may require MOK enrolment."
      ),
      iso: {
        page: "https://fedoraproject.org/workstation/",
        name: "Fedora-Workstation-Live-*.iso",
        verify: L(
          "İndirme sayfasındaki CHECKSUM dosyasıyla sha256sum -c komutunu kullanın ve imajın GPG imzasını doğrulayın. USB'yi Fedora Media Writer ile yazmak en güvenilir yöntemdir.",
          "Verify with sha256sum -c against the CHECKSUM file on the download page and check the image's GPG signature. Fedora Media Writer is the most reliable way to write the USB."
        )
      },
      boot: L(
        "Açılış menüsünde 'Start Fedora-Workstation-Live' seçeneğini seçin; GRUB ekranında medyayı test edebilirsiniz.",
        "Choose 'Start Fedora-Workstation-Live' in the boot menu; you can test the media from the GRUB screen."
      ),
      installer: {
        kind: "anaconda",
        intro: L(
          "Fedora Workstation, canlı masaüstünden başlatılan Anaconda kurucusuyla gelir. Kurucu; dil, ağ, hedef disk, yazılım seçimi ve kullanıcı adımlarından oluşur.",
          "Fedora Workstation uses the Anaconda installer launched from the live desktop. It covers language, network, target disk, software selection and user."
        ),
        extra: [
          L("Kurulum kaynağı olarak Fedora Workstation Live seçili gelir.", "Fedora Workstation Live is preselected as the installation source."),
          L("Yazılım seçiminde Workstation varsayılandır; sunucu veya KDE gibi farklı bir masaüstü için ilgili Fedora imajını indirin.", "Workstation is the default software selection; for a server or another desktop such as KDE download the matching Fedora image."),
          L("Kullanıcı oluştururken 'Bu kullanıcıyı yönetici yap' kutusunu işaretleyin; root hesabı için ayrı parola belirleyebilirsiniz.", "While creating the user tick 'Make this user administrator'; you may set a separate root password.")
        ],
        blocks: [
          D.code("İlk güncelleme", "First update", "sudo dnf upgrade --refresh", "Kurulumdan sonra tüm güncellemeleri yükleyin ve çekirdek güncellendiyse yeniden başlatın.", "Install all updates after setup and reboot if the kernel was updated."),
          D.code("RPM Fusion ve codec'ler", "RPM Fusion and codecs", "sudo dnf install https://mirrors.rpmfusion.org/free/fedora/rpmfusion-free-release-$(rpm -E %fedora).noarch.rpm https://mirrors.rpmfusion.org/nonfree/fedora/rpmfusion-nonfree-release-$(rpm -E %fedora).noarch.rpm\nsudo dnf group upgrade --with-optional Multimedia", "RPM Fusion, Fedora'nın lisans nedeniyle dağıtmadığı codec'leri ve sürücüleri sağlar.", "RPM Fusion provides codecs and drivers Fedora cannot ship because of licensing.")
        ]
      },
      drivers: {
        intro: L(
          "Fedora çekirdek ve linux-firmware paketleriyle açık kaynak sürücüleri getirir. NVIDIA ve bazı medya codec'leri için RPM Fusion depolarını eklemeniz gerekir.",
          "Fedora ships open-source drivers with the kernel and linux-firmware. NVIDIA and some media codecs require the RPM Fusion repositories."
        ),
        rows: [
          { label: L("NVIDIA", "NVIDIA"), cmd: "sudo dnf install akmod-nvidia xorg-x11-drv-nvidia-cuda", note: L("Kurulumdan sonra yeniden başlatın. Secure Boot açıksa MOK kaydı için: sudo kmodgenca -a && sudo mokutil --import /etc/pki/akmods/certs/public_key.der.", "Reboot afterwards. With Secure Boot enabled enrol the MOK key: sudo kmodgenca -a && sudo mokutil --import /etc/pki/akmods/certs/public_key.der.") },
          { label: L("Mikrokod", "Microcode"), cmd: "sudo dnf install microcode_ctl", note: L("Intel ve AMD mikrokod güncellemelerini içerir.", "Includes Intel and AMD microcode updates.") },
          { label: L("Bluetooth", "Bluetooth"), cmd: "sudo dnf install bluez blueman\nsudo systemctl enable --now bluetooth", note: L("Kulaklık ve kumandalar için blueman arayüzünü kullanın.", "Use the blueman interface for headsets and controllers.") },
          { label: L("Yazıcı", "Printing"), cmd: "sudo dnf install cups cups-filters system-config-printer\nsudo systemctl enable --now cups", note: L("Sürücüsüz yazıcılar otomatik algılanır.", "Driverless printers are detected automatically.") },
          { label: L("Ses (PipeWire)", "Audio (PipeWire)"), cmd: "sudo dnf install pipewire pipewire-pulse wireplumber", note: L("Workstation'da varsayılan olarak kuruludur.", "Installed by default on Workstation.") }
        ]
      },
      desktop: {
        intro: L(
          "Fedora Workstation GNOME ile gelir. Farklı masaüstleri Fedora'nın resmî spin ve edisyon imajlarıyla (KDE Plasma, Xfce, Cinnamon, MATE, Sway) sunulur; bunları ayrı bir USB imajı olarak indirin.",
          "Fedora Workstation ships with GNOME. Other desktops are offered as official Fedora spins and editions (KDE Plasma, Xfce, Cinnamon, MATE, Sway); download them as separate images."
        ),
        rows: [
          { label: L("GNOME (varsayılan)", "GNOME (default)"), cmd: "sudo dnf install gnome-tweaks gnome-extensions-app", note: L("GNOME Ayarları ve Uzantılar uygulamasıyla masaüstünü özelleştirin.", "Customise the desktop with GNOME Settings and Extensions.") },
          { label: L("KDE Plasma (spin)", "KDE Plasma (spin)"), text: L("Fedora KDE imajını indirip aynı adımlarla kurun; mevcut sisteme sonradan eklemek için dnf group list çıktısındaki masaüstü gruplarına bakın.", "Download the Fedora KDE image and install with the same steps; to add it later check the desktop groups in dnf group list.") }
        ]
      },
      pkg: "dnf",
      pkgExtras: [
        { label: L("Flatpak ve Flathub", "Flatpak and Flathub"), cmd: "flatpak remote-add --if-not-exists flathub https://flathub.org/repo/flathub.flatpakrepo\nflatpak install flathub <uygulama>", note: L("Fedora'da Flatpak kurulu gelir; Flathub'ı ekleyerek daha fazla uygulama kurabilirsiniz.", "Flatpak is preinstalled on Fedora; add Flathub for more applications.") },
        { label: L("RPM Fusion", "RPM Fusion"), cmd: "sudo dnf install https://mirrors.rpmfusion.org/free/fedora/rpmfusion-free-release-$(rpm -E %fedora).noarch.rpm https://mirrors.rpmfusion.org/nonfree/fedora/rpmfusion-nonfree-release-$(rpm -E %fedora).noarch.rpm", note: L("Codec'ler ve NVIDIA için gerekir.", "Required for codecs and NVIDIA.") },
        { label: L("Geliştirme araçları", "Development tools"), cmd: "sudo dnf group install development-tools", note: L("Derleyiciler, git ve temel geliştirme araçları.", "Compilers, git and basic development tools.") }
      ],
      apps: ["firefox", "libreoffice", "vlc", "gimp", "keepassxc", "vscodium", "docker", "obs-studio"],
      post: [
        L("sudo dnf upgrade --refresh komutunu düzenli çalıştırın; yeni Fedora sürümleri için docs.fedoraproject.org yükseltme kılavuzunu izleyin.", "Run sudo dnf upgrade --refresh regularly; for new Fedora releases follow the upgrade guide on docs.fedoraproject.org."),
        L("GNOME Yazılım veya Discover üzerinden Flatpak uygulamalarını yönetebilirsiniz.", "Manage Flatpak applications from GNOME Software or Discover.")
      ],
      problems: [
        { title: L("NVIDIA sürücüsü Secure Boot ile yüklenmiyor", "NVIDIA driver fails to load with Secure Boot"), text: L("RPM Fusion akmod imzası için MOK kaydı gerekir: sudo kmodgenca -a, sudo mokutil --import /etc/pki/akmods/certs/public_key.der ve yeniden başlatıp MOK yöneticisinde anahtarı onaylayın. Sorun sürerse Secure Boot'u kapatın.", "RPM Fusion akmods need MOK enrolment with Secure Boot: sudo kmodgenca -a, sudo mokutil --import /etc/pki/akmods/certs/public_key.der, reboot and enrol the key in the MOK manager. If problems persist disable Secure Boot.") },
        { title: L("Video oynatma veya codec hatası", "Video playback or codec error"), text: L("RPM Fusion free ve nonfree depolarını ekleyip sudo dnf group upgrade --with-optional Multimedia çalıştırın. ffmpeg-libs ve gstreamer paketlerinin RPM Fusion sürümlerini kurun.", "Add RPM Fusion free and nonfree and run sudo dnf group upgrade --with-optional Multimedia. Install the RPM Fusion ffmpeg-libs and gstreamer packages.") },
        { title: L("Kurucu diski görmüyor", "Installer cannot see the disk"), text: L("BIOS'ta depolama denetleyicisini AHCI'ye alın (Intel RST/RAID modu Linux kurulumunu engeller). BitLocker açıksa Windows'ta askıya alın ve kurtarma anahtarını yedekleyin.", "Set the storage controller to AHCI in BIOS (Intel RST/RAID blocks Linux installation). If BitLocker is on, suspend it in Windows and back up the recovery key.") }
      ],
      docs: [
        { label: L("Fedora kurulum kılavuzu", "Fedora installation guide"), href: "https://docs.fedoraproject.org/en-US/fedora/latest/install-guide/", text: L("Resmî Anaconda ve kurulum belgeleri.", "Official Anaconda and installation documentation.") },
        { label: L("Fedora RPM Fusion kurulumu", "Fedora RPM Fusion setup"), href: "https://rpmfusion.org/Configuration", text: L("RPM Fusion depolarının etkinleştirilmesi.", "Enabling RPM Fusion repositories.") }
      ]
    },
    {
      id: "nobara",
      level: L("Kolay", "Easy"),
      time: L("25–40 dakika", "25–40 minutes"),
      disk: L("30 GB+ (oyunlar için 60 GB+)", "30 GB+ (60 GB+ for games)"),
      ram: L("4 GB+ (oyun için 8 GB+)", "4 GB+ (8 GB+ for gaming)"),
      method: L("Nobara Calamares kurucusu", "Nobara Calamares installer"),
      summary: L(
        "Oyun ve içerik üretimi için özelleştirilmiş Fedora tabanlı Nobara'yı Calamares ile kurun; çevrimdışı kurulum, NVIDIA ve codec'ler, Nobara araçları, güncelleme yöntemi ve oyun ayarları dahil.",
        "Install Fedora-based Nobara, customised for gaming and content creation, with Calamares; covers offline installation, NVIDIA and codecs, Nobara tools, updating and gaming setup."
      ),
      secureBoot: L(
        "Nobara imajları Secure Boot ile imzasızdır; BIOS/UEFI'de Secure Boot'u kapatın.",
        "Nobara images are not signed for Secure Boot; disable Secure Boot in BIOS/UEFI."
      ),
      iso: {
        page: "https://nobaraproject.org/download-nobara/",
        name: "Nobara-*.iso",
        verify: L(
          "İndirme sayfasındaki SHA-256 özetiyle imajı doğrulayın. Official (özel KDE), GNOME, KDE ve Steam-HTPC gibi sürümlerden donanımınıza uygun olanı seçin.",
          "Verify the image against the SHA-256 digest on the download page. Choose the edition matching your hardware: Official (custom KDE), GNOME, KDE or Steam-HTPC."
        )
      },
      installer: {
        kind: "calamares",
        intro: L(
          "Nobara, KaOS tabanlı Calamares kurucusuyla gelir. Kurulum tamamen çevrimdışı yapılabilir; codec'ler, oyun araçları ve NVIDIA sürücüleri imajda hazır gelir.",
          "Nobara ships with a Calamares installer based on KaOS. Installation can be done fully offline; codecs, gaming tools and NVIDIA drivers are included in the image."
        ),
        extra: [
          L("Kurulum ekranında dil, saat dilimi, klavye ve disk seçimini yapın; çevrimdışı kurulumda ağ gerekmez.", "Set language, timezone, keyboard and disk; no network is needed for the offline install."),
          L("Kurulumdan sonra Nobara Updater ve Nobara Package Manager araçlarıyla güncellemeleri ve ek paketleri yönetin.", "After installation manage updates and extra packages with Nobara Updater and Nobara Package Manager.")
        ],
        blocks: [
          D.code("Sistem güncellemesi", "System update", "sudo dnf upgrade --refresh", "Nobara kendi güncelleme araçlarını sunar; terminalden güncelleme için bu komutu kullanabilirsiniz.", "Nobara offers its own update tools; use this command to update from the terminal."),
          D.callout("tip", "Nobara araçları", "Nobara tools", "Nobara Package Manager; codec, sürücü ve oyun paketlerini tek yerden kurar. Kurulum sonrası ilk açılışta güncelleme önerisini kabul edin.", "Nobara Package Manager installs codecs, drivers and gaming packages from one place. Accept the update prompt on first boot.")
        ]
      },
      drivers: {
        intro: L(
          "Nobara, NVIDIA sürücülerini ve multimedya codec'lerini kutudan hazır getirir. Ek donanım sürücüleri Fedora/RPM Fusion yöntemleriyle kurulur.",
          "Nobara includes NVIDIA drivers and multimedia codecs out of the box. Extra hardware drivers follow the Fedora/RPM Fusion methods."
        ),
        rows: [
          { label: L("NVIDIA", "NVIDIA"), cmd: "sudo dnf install akmod-nvidia xorg-x11-drv-nvidia-cuda", note: L("Kurulu olup olmadığını denetlemek için: dnf list installed | grep nvidia. Secure Boot kapalı olmalıdır.", "Check whether it is installed with dnf list installed | grep nvidia. Secure Boot must be off.") },
          { label: L("Oyun araçları", "Gaming tools"), cmd: "sudo dnf install gamemode mangohud", note: L("Steam ve Proton ayarlarıyla birlikte kullanın.", "Use together with Steam and Proton settings.") },
          { label: L("Bluetooth", "Bluetooth"), cmd: "sudo systemctl enable --now bluetooth", note: L("bluez ve blueman genellikle önceden kuruludur.", "bluez and blueman are usually preinstalled.") }
        ]
      },
      desktop: {
        intro: L(
          "Nobara'nın Official sürümü özelleştirilmiş KDE Plasma ile gelir; GNOME ve saf KDE sürümleri de indirilebilir. Kurucu imajdaki masaüstünü kurar.",
          "Nobara's Official edition ships a customised KDE Plasma; GNOME and vanilla KDE editions are also available. The installer installs the desktop of the image you booted."
        ),
        blocks: [
          D.callout("tip", "KDE ve oyun", "KDE and gaming", "KDE Plasma'da Wayland oturumu oyunlarda genellikle iyi çalışır; sorun yaşarsanız giriş ekranından Plasma (X11) oturumunu seçin. Steam'de Proton sürümünü güncel tutun.", "KDE Plasma's Wayland session works well for games; if you hit issues choose the Plasma (X11) session at login. Keep Proton updated in Steam.")
        ]
      },
      pkg: "dnf",
      pkgExtras: [
        { label: L("RPM Fusion", "RPM Fusion"), cmd: "sudo dnf install https://mirrors.rpmfusion.org/free/fedora/rpmfusion-free-release-$(rpm -E %fedora).noarch.rpm https://mirrors.rpmfusion.org/nonfree/fedora/rpmfusion-nonfree-release-$(rpm -E %fedora).noarch.rpm", note: L("Nobara'da çoğu codec zaten kuruludur; ek paketler için kullanın.", "Most codecs are preinstalled on Nobara; use this for extra packages.") }
      ],
      apps: ["firefox", "steam", "heroic", "lutris", "bottles", "obs-studio", "kdenlive", "krita"],
      post: [
        L("Nobara Updater ile güncellemeleri düzenli yükleyin.", "Install updates regularly with Nobara Updater."),
        L("Oyun kayıtlarınızı ve modlarınızı düzenli yedekleyin.", "Back up game saves and mods regularly.")
      ],
      problems: [
        { title: L("Steam oyunları açılmıyor", "Steam games do not launch"), text: L("Steam > Ayarlar > Uyumluluk bölümünde Steam Play'yi etkinleştirip Proton sürümünü seçin. Vulkan sürücüsünün kurulu olduğundan emin olun (vulkaninfo --summary) ve oyun dosyalarını doğrulayın.", "Enable Steam Play in Steam > Settings > Compatibility and select a Proton version. Ensure the Vulkan driver is installed (vulkaninfo --summary) and verify game files.") },
        { title: L("Sistem güncellemesi yarıda kalıyor", "System update stalls"), text: L("Disk alanını kontrol edin (df -h); oyun kütüphaneleri için yer açın. sudo dnf upgrade --refresh komutunu terminalden çalıştırıp hata mesajını okuyun.", "Check disk space (df -h) and free room for game libraries. Run sudo dnf upgrade --refresh in a terminal and read the error.") },
        { title: L("NVIDIA sürücüsü çalışmıyor", "NVIDIA driver is not working"), text: L("Nobara'nın NVIDIA sürümünü indirdiğinizden emin olun; akmod paketinin kurulu olduğunu ve Secure Boot'un kapalı olduğunu kontrol edin. Gerekirse sudo akmods --force çalıştırıp yeniden başlatın.", "Make sure you downloaded Nobara's NVIDIA edition; check that the akmod package is installed and Secure Boot is off. If needed run sudo akmods --force and reboot.") }
      ],
      docs: [
        { label: L("Nobara Wiki", "Nobara Wiki"), href: "https://wiki.nobaraproject.org/", text: L("Kurulum ve kullanım belgeleri.", "Installation and usage documentation.") },
        { label: L("Nobara indirme sayfası", "Nobara download page"), href: "https://nobaraproject.org/download-nobara/", text: L("Sürümler ve değişiklik notları.", "Editions and changelogs.") }
      ]
    },
    {
      id: "rocky",
      level: L("Orta", "Intermediate"),
      time: L("30–50 dakika", "30–50 minutes"),
      disk: L("20 GB+ (minimal) / 30 GB+ (masaüstü)", "20 GB+ (minimal) / 30 GB+ (desktop)"),
      ram: L("2 GB+ (sunucu) / 4 GB+ (masaüstü)", "2 GB+ (server) / 4 GB+ (desktop)"),
      method: L("Anaconda kurucusu (Server veya Minimal)", "Anaconda installer (Server or Minimal)"),
      summary: L(
        "Kurumsal RHEL uyumlu Rocky Linux'u Anaconda ile kurun; Server/Minimal yazılım seçimi, disk ve ağ yapılandırması, sudo kullanıcı, EPEL ve RPM Fusion depoları, NVIDIA ve sunucu güvenliği adımları.",
        "Install enterprise RHEL-compatible Rocky Linux with Anaconda; covers Server/Minimal software selection, disk and network setup, a sudo user, EPEL and RPM Fusion repositories, NVIDIA and server hardening."
      ),
      secureBoot: L(
        "Rocky Linux imajları imzalıdır ve çoğu UEFI sistemde Secure Boot açıkken kurulabilir.",
        "Rocky Linux images are signed and install on most UEFI systems with Secure Boot enabled."
      ),
      iso: {
        page: "https://rockylinux.org/download",
        name: "Rocky-*-x86_64-dvd.iso",
        verify: L(
          "İndirme sayfasındaki CHECKSUM dosyasıyla sha256sum -c kullanın ve imajın GPG imzasını doğrulayın. Minimal imaj daha küçüktür ancak paketleri internetten indirir.",
          "Use sha256sum -c with the CHECKSUM file on the download page and verify the image's GPG signature. The minimal image is smaller but downloads packages from the internet."
        )
      },
      installer: {
        kind: "anaconda",
        intro: L(
          "Rocky Linux, RHEL uyumlu sunucu ve iş istasyonu kullanımı için Anaconda kurucusuyla gelir. Kurulumda yazılım seçimi (Server, Minimal Install, Workstation) ve disk bölümlendirme belirleyicidir.",
          "Rocky Linux ships with the Anaconda installer for RHEL-compatible server and workstation use. Software selection (Server, Minimal Install, Workstation) and disk partitioning are key decisions."
        ),
        extra: [
          L("Yazılım seçiminde sunucu için 'Server' veya 'Minimal Install', masaüstü için 'Workstation' seçin.", "On software selection choose 'Server' or 'Minimal Install' for servers and 'Workstation' for desktops."),
          L("Disk bölümlendirmede otomatik yapılandırma çoğu kurulum için uygundur; LVM ve şifreleme için Custom seçeneğini kullanın.", "Automatic partitioning suits most installs; use Custom for LVM and encryption."),
          L("Root parolası belirleyip yönetici yetkilerine sahip bir kullanıcı oluşturun; günlük işler için root yerine sudo kullanın.", "Set a root password and create an administrative user; use sudo rather than root for daily work.")
        ],
        blocks: [
          D.code("İlk güncelleme ve araçlar", "First update and tools", "sudo dnf upgrade --refresh\nsudo dnf install epel-release\nsudo dnf group install \"Development Tools\"", "EPEL, RHEL uyumlu dağıtımlar için ek topluluk paketleri sağlar. CRB (CodeReady Builder) deposu bazı EPEL paketleri için gerekir.", "EPEL provides extra community packages for RHEL-compatible distributions. The CRB (CodeReady Builder) repository is required for some EPEL packages."),
          D.callout("info", "EPEL ve CRB", "EPEL and CRB", "Rocky'de EPEL kurulumundan sonra CRB deposu gerekirse sudo dnf config-manager --set-enabled crb komutuyla etkinleştirilebilir (dnf5 kullanan sürümlerde komut değişebilir).", "On Rocky, if EPEL packages need the CRB repository enable it with sudo dnf config-manager --set-enabled crb (the command differs on dnf5 releases).")
        ]
      },
      drivers: {
        intro: L(
          "Rocky Linux çekirdek ve firmware paketlerini getirir. NVIDIA ve codec'ler için EPEL ve RPM Fusion depoları kullanılır; sunucularda donanım sürücüleri çoğunlukla çekirdekle birlikte gelir.",
          "Rocky Linux includes the kernel and firmware. NVIDIA and codecs come from EPEL and RPM Fusion; on servers most hardware drivers ship with the kernel."
        ),
        rows: [
          { label: L("NVIDIA", "NVIDIA"), cmd: "sudo dnf install epel-release\nsudo dnf install https://mirrors.rpmfusion.org/nonfree/el/rpmfusion-nonfree-release-$(rpm -E %rhel).noarch.rpm\nsudo dnf install akmod-nvidia", note: L("Secure Boot açıksa akmod imzası için MOK kaydı gerekir; olmazsa BIOS'ta Secure Boot'u kapatın.", "With Secure Boot on, akmods need MOK enrolment; otherwise disable Secure Boot in BIOS.") },
          { label: L("Codec'ler", "Codecs"), cmd: "sudo dnf install https://mirrors.rpmfusion.org/free/el/rpmfusion-free-release-$(rpm -E %rhel).noarch.rpm\nsudo dnf install ffmpeg", note: L("Multimedya codec'leri RPM Fusion free deposundan gelir.", "Multimedia codecs come from RPM Fusion free.") },
          { label: L("Bluetooth ve yazıcı", "Bluetooth and printing"), cmd: "sudo dnf install bluez bluez-utils cups\nsudo systemctl enable --now bluetooth cups", note: L("Masaüstü kurulumu yaptıysanız arayüzler de kurulabilir.", "With a desktop install you can add the GUI tools.") }
        ]
      },
      desktop: {
        intro: L(
          "Rocky Linux varsayılan olarak GNOME ile gelir. Sunucu kurulumunda grafik arayüz yoktur; sonradan Server with GUI grubu eklenebilir.",
          "Rocky Linux defaults to GNOME. Server installs have no GUI; the Server with GUI group can be added later."
        ),
        rows: [
          { label: L("GNOME masaüstü grubu", "GNOME desktop group"), cmd: "sudo dnf group install \"Server with GUI\"\nsudo systemctl set-default graphical.target", note: L("Grafik oturum için gerekli paketleri kurar; yeniden başlattıktan sonra giriş ekranı gelir.", "Installs the packages required for a graphical session; the login screen appears after reboot.") },
          { label: L("Mevcut grupları listeleme", "List available groups"), cmd: "sudo dnf group list --hidden", note: L("KDE, Xfce gibi ek masaüstü gruplarını görmek için kullanın.", "Use to see extra desktop groups such as KDE or Xfce.") }
        ]
      },
      pkg: "dnf",
      pkgExtras: [
        { label: L("EPEL", "EPEL"), cmd: "sudo dnf install epel-release", note: L("Topluluk paketleri için ek depo.", "Extra repository for community packages.") },
        { label: L("CRB deposu", "CRB repository"), cmd: "sudo dnf config-manager --set-enabled crb", note: L("Bazı EPEL paketlerinin bağımlılıkları için gerekir.", "Required for dependencies of some EPEL packages.") },
        { label: L("Flatpak", "Flatpak"), cmd: "sudo dnf install flatpak\nflatpak remote-add --if-not-exists flathub https://flathub.org/repo/flathub.flatpakrepo", note: L("Masaüstü uygulamaları için.", "For desktop applications.") }
      ],
      apps: ["firefox", "keepassxc", "thunderbird", "vscodium", "docker", "syncthing", "htop", "nextcloud"],
      post: [
        L("sudo dnf upgrade --refresh komutunu düzenli çalıştırın; güvenlik güncellemelerini geciktirmeyin.", "Run sudo dnf upgrade --refresh regularly; do not delay security updates."),
        L("SELinux'u devre dışı bırakmak yerine enforcing modda tutun ve sorunları audit2allow ile çözün.", "Keep SELinux enforcing instead of disabling it and resolve issues with audit2allow."),
        L("Sunucularda güvenlik duvarını yapılandırın: sudo firewall-cmd --list-all.", "On servers configure the firewall: sudo firewall-cmd --list-all.")
      ],
      problems: [
        { title: L("EPEL paketi bağımlılık hatası veriyor", "EPEL package fails with dependency errors"), text: L("CRB deposunun etkin olduğundan emin olun (sudo dnf config-manager --set-enabled crb) ve sudo dnf update çalıştırın. dnf5 tabanlı yeni sürümlerde komut farklı olabilir; dnf --version ile sürümü kontrol edin.", "Make sure CRB is enabled (sudo dnf config-manager --set-enabled crb) and run sudo dnf update. The command may differ on newer dnf5 releases; check dnf --version.") },
        { title: L("Kurulumda disk görünmüyor", "Disk not visible during installation"), text: L("BIOS'ta RAID/Intel RST yerine AHCI seçin. Sunucu RAID denetleyicileri için sürücü gerekiyorsa kurulum medyasına sürücü ekleyin veya donanım uyumluluk listesini kontrol edin.", "Select AHCI instead of RAID/Intel RST in BIOS. For server RAID controllers needing a driver add it to the install media or check the hardware compatibility list.") },
        { title: L("Grafik arayüz açılmıyor", "Graphical interface does not start"), text: L("sudo systemctl set-default graphical.target ve sudo systemctl enable gdm komutlarını çalıştırın. NVIDIA sürücüsü eksikse akmod-nvidia kurup yeniden başlatın.", "Run sudo systemctl set-default graphical.target and sudo systemctl enable gdm. If the NVIDIA driver is missing install akmod-nvidia and reboot.") }
      ],
      docs: [
        { label: L("Rocky Linux belgeleri", "Rocky Linux documentation"), href: "https://docs.rockylinux.org/", text: L("Kurulum, yönetim ve güvenlik belgeleri.", "Installation, administration and security documentation.") },
        { label: L("Rocky Linux indirme sayfası", "Rocky Linux download page"), href: "https://rockylinux.org/download", text: L("İmajlar ve sağlama toplamları.", "Images and checksums.") }
      ]
    },
    {
      id: "almalinux",
      level: L("Orta", "Intermediate"),
      time: L("30–50 dakika", "30–50 minutes"),
      disk: L("20 GB+ (minimal) / 30 GB+ (masaüstü)", "20 GB+ (minimal) / 30 GB+ (desktop)"),
      ram: L("2 GB+ (sunucu) / 4 GB+ (masaüstü)", "2 GB+ (server) / 4 GB+ (desktop)"),
      method: L("Anaconda kurucusu (Minimal, Server veya Workstation)", "Anaconda installer (Minimal, Server or Workstation)"),
      summary: L(
        "Kurumsal RHEL uyumlu AlmaLinux'u Anaconda ile kurun; Minimal/Server/Workstation seçimi, disk ve ağ ayarları, EPEL, RPM Fusion, NVIDIA, güvenlik duvarı ve sunucu sertleştirme adımları.",
        "Install enterprise RHEL-compatible AlmaLinux with Anaconda; Minimal/Server/Workstation selection, disk and network settings, EPEL, RPM Fusion, NVIDIA, firewall and server hardening steps."
      ),
      secureBoot: L(
        "AlmaLinux imajları imzalıdır ve çoğu UEFI sistemde Secure Boot açıkken kurulabilir.",
        "AlmaLinux images are signed and install on most UEFI systems with Secure Boot enabled."
      ),
      iso: {
        page: "https://almalinux.org/get-almalinux/",
        name: "AlmaLinux-*-x86_64-dvd.iso",
        verify: L(
          "İndirme sayfasındaki CHECKSUM dosyasıyla sha256sum -c kullanın ve imajın GPG imzasını doğrulayın. Minimal imaj sunucular için yeterlidir; masaüstü için DVD imajını seçin.",
          "Use sha256sum -c with the CHECKSUM file on the download page and verify the image's GPG signature. The minimal image suits servers; choose the DVD image for desktops."
        )
      },
      installer: {
        kind: "anaconda",
        intro: L(
          "AlmaLinux, RHEL ile ikili uyumlu kurumsal bir dağıtımdır ve Anaconda kurucusuyla gelir. Kurulum; dil, ağ, yazılım seçimi, disk ve kullanıcı adımlarından oluşur.",
          "AlmaLinux is a binary-compatible RHEL enterprise distribution installed with Anaconda. Setup covers language, network, software selection, disk and user."
        ),
        extra: [
          L("Yazılım seçiminde sunucu için 'Minimal Install' veya 'Server', masaüstü için 'Workstation' seçin.", "Choose 'Minimal Install' or 'Server' for servers and 'Workstation' for desktops."),
          L("Güvenlik profili ekranında kurumsal ortamlar için CIS veya STIG profilini seçebilirsiniz.", "On the security profile screen you can choose the CIS or STIG profile for enterprise environments."),
          L("Yönetici kullanıcı oluşturup root parolasını ayrıca belirleyin.", "Create an administrative user and set a separate root password.")
        ],
        blocks: [
          D.code("İlk güncelleme ve EPEL", "First update and EPEL", "sudo dnf upgrade --refresh\nsudo dnf install epel-release", "EPEL, AlmaLinux için ek topluluk paketleri sağlar.", "EPEL provides extra community packages for AlmaLinux."),
          D.code("Güvenlik duvarı", "Firewall", "sudo firewall-cmd --state\nsudo firewall-cmd --list-all\nsudo firewall-cmd --permanent --add-service=http\nsudo firewall-cmd --reload", "firewalld varsayılan olarak etkindir. Yalnızca gereken servisleri açın.", "firewalld is enabled by default. Open only the services you need.")
        ]
      },
      drivers: {
        intro: L(
          "AlmaLinux çekirdek ve firmware paketlerini getirir. NVIDIA ve codec'ler için EPEL ve RPM Fusion kullanılır; sunucularda ek sürücü gereksinimi donanıma bağlıdır.",
          "AlmaLinux includes the kernel and firmware. NVIDIA and codecs use EPEL and RPM Fusion; extra driver needs on servers depend on hardware."
        ),
        rows: [
          { label: L("NVIDIA", "NVIDIA"), cmd: "sudo dnf install epel-release\nsudo dnf install https://mirrors.rpmfusion.org/nonfree/el/rpmfusion-nonfree-release-$(rpm -E %rhel).noarch.rpm\nsudo dnf install akmod-nvidia", note: L("Secure Boot açıksa MOK kaydı gerekir.", "MOK enrolment is needed with Secure Boot on.") },
          { label: L("Codec'ler", "Codecs"), cmd: "sudo dnf install https://mirrors.rpmfusion.org/free/el/rpmfusion-free-release-$(rpm -E %rhel).noarch.rpm\nsudo dnf install ffmpeg", note: L("RPM Fusion free deposundan gelir.", "Comes from RPM Fusion free.") },
          { label: L("Bluetooth ve yazıcı", "Bluetooth and printing"), cmd: "sudo dnf install bluez bluez-utils cups\nsudo systemctl enable --now bluetooth cups", note: L("Grafik arayüz paketleri masaüstü kurulumunda gelir.", "GUI packages arrive with a desktop install.") }
        ]
      },
      desktop: {
        intro: L(
          "AlmaLinux GNOME masaüstüyle gelir. Minimal kurulumda arayüz yoktur; sonradan Server with GUI grubu eklenebilir.",
          "AlmaLinux ships with GNOME. Minimal installs have no GUI; the Server with GUI group can be added later."
        ),
        rows: [
          { label: L("GNOME masaüstü grubu", "GNOME desktop group"), cmd: "sudo dnf group install \"Server with GUI\"\nsudo systemctl set-default graphical.target", note: L("Yeniden başlattıktan sonra giriş ekranı gelir.", "The login screen appears after reboot.") },
          { label: L("Grupları listeleme", "List groups"), cmd: "sudo dnf group list --hidden", note: L("Ek masaüstü gruplarını görmek için.", "To see extra desktop groups.") }
        ]
      },
      pkg: "dnf",
      pkgExtras: [
        { label: L("EPEL", "EPEL"), cmd: "sudo dnf install epel-release", note: L("Topluluk paketleri için ek depo.", "Extra repository for community packages.") },
        { label: L("Flatpak", "Flatpak"), cmd: "sudo dnf install flatpak\nflatpak remote-add --if-not-exists flathub https://flathub.org/repo/flathub.flatpakrepo", note: L("Masaüstü uygulamaları için.", "For desktop applications.") }
      ],
      apps: ["firefox", "keepassxc", "thunderbird", "vscodium", "docker", "syncthing", "htop", "nextcloud"],
      post: [
        L("sudo dnf upgrade --refresh komutunu düzenli çalıştırın.", "Run sudo dnf upgrade --refresh regularly."),
        L("SELinux'u enforcing modda tutun ve firewalld kurallarını gözden geçirin.", "Keep SELinux enforcing and review firewalld rules."),
        L("SSH erişimini anahtar tabanlı yapılandırın ve root girişini sınırlandırın.", "Configure SSH with key-based authentication and restrict root login.")
      ],
      problems: [
        { title: L("Minimal kurulumda istenen paket yok", "A package is missing on a minimal install"), text: L("Minimal kurulumda yalnızca temel paketler vardır; EPEL ve CRB depolarını etkinleştirin. sudo dnf install epel-release ve gerekirse sudo dnf config-manager --set-enabled crb çalıştırın.", "Minimal installs contain only base packages; enable EPEL and CRB. Run sudo dnf install epel-release and if needed sudo dnf config-manager --set-enabled crb.") },
        { title: L("Kurulum sonrası ağ yok", "No network after installation"), text: L("nmcli device status ve nmcli connection show çıktılarını kontrol edin; arayüzü nmcli connection up <ad> ile açın. /etc/sysconfig/network-scripts yerine NetworkManager kullanıldığından emin olun.", "Check nmcli device status and nmcli connection show; bring the interface up with nmcli connection up <name>. Make sure NetworkManager is in use.") },
        { title: L("Grafik oturum gelmiyor", "Graphical session does not appear"), text: L("sudo systemctl set-default graphical.target, sudo systemctl enable gdm ve gerekiyorsa akmod-nvidia kurulumu yapıp yeniden başlatın.", "Run sudo systemctl set-default graphical.target, sudo systemctl enable gdm and install akmod-nvidia if needed, then reboot.") }
      ],
      docs: [
        { label: L("AlmaLinux belgeleri", "AlmaLinux documentation"), href: "https://wiki.almalinux.org/", text: L("Kurulum, yönetim ve SSS.", "Installation, administration and FAQ.") },
        { label: L("AlmaLinux indirme sayfası", "AlmaLinux download page"), href: "https://almalinux.org/get-almalinux/", text: L("İmajlar ve sağlama toplamları.", "Images and checksums.") }
      ]
    },
    {
      id: "centos-stream",
      level: L("Orta", "Intermediate"),
      time: L("30–50 dakika", "30–50 minutes"),
      disk: L("20 GB+ (minimal) / 30 GB+ (masaüstü)", "20 GB+ (minimal) / 30 GB+ (desktop)"),
      ram: L("2 GB+ (sunucu) / 4 GB+ (masaüstü)", "2 GB+ (server) / 4 GB+ (desktop)"),
      method: L("Anaconda kurucusu (Server veya Minimal)", "Anaconda installer (Server or Minimal)"),
      summary: L(
        "CentOS Stream'i Anaconda ile kurun; RHEL geliştirme akışı olarak konumu, Minimal/Server yazılım seçimi, EPEL ve CRB, güncelleme politikası, NVIDIA/codec notları ve sunucu yapılandırması.",
        "Install CentOS Stream with Anaconda; covers its role as the RHEL development stream, Minimal/Server software selection, EPEL and CRB, update policy, NVIDIA/codec notes and server configuration."
      ),
      secureBoot: L(
        "CentOS Stream imajları imzalıdır ve çoğu UEFI sistemde Secure Boot açıkken kurulabilir.",
        "CentOS Stream images are signed and install on most UEFI systems with Secure Boot enabled."
      ),
      iso: {
        page: "https://www.centos.org/centos-stream/",
        name: "CentOS-Stream-*-x86_64-dvd1.iso",
        verify: L(
          "İndirme sayfasındaki CHECKSUM ve imza dosyalarıyla imajı doğrulayın. CentOS Stream, sonraki RHEL sürümünün sürekli güncellenen geliştirme dalıdır.",
          "Verify the image with the CHECKSUM and signature files on the download page. CentOS Stream is the continuously updated development branch for the next RHEL release."
        )
      },
      installer: {
        kind: "anaconda",
        intro: L(
          "CentOS Stream, RHEL'in gelecek sürümüne giden sürekli akışı temsil eder ve Anaconda ile kurulur. Üretim sunucularında kararlılık beklentinizi bu modele göre belirleyin.",
          "CentOS Stream represents the continuous stream leading to the next RHEL release and uses Anaconda. Set stability expectations for production servers accordingly."
        ),
        extra: [
          L("Yazılım seçiminde sunucu için 'Server' veya 'Minimal Install' seçin; masaüstü için 'Server with GUI' eklenebilir.", "Choose 'Server' or 'Minimal Install' for servers; 'Server with GUI' can be added for desktops."),
          L("Ağ ve makine adı ekranında bağlantıyı etkinleştirip ana makine adını girin.", "On the network and hostname screen enable the connection and set the hostname."),
          L("Kurulumdan sonra düzenli güncelleme politikası belirleyin; akış sürekli güncellendiği için önemlidir.", "Define a regular update policy afterwards; it matters because the stream changes continuously.")
        ],
        blocks: [
          D.code("İlk güncelleme ve depolar", "First update and repositories", "sudo dnf upgrade --refresh\nsudo dnf install epel-release", "CRB deposu EPEL bağımlılıkları için gerekirse: sudo dnf config-manager --set-enabled crb.", "If EPEL dependencies need CRB: sudo dnf config-manager --set-enabled crb."),
          D.callout("warn", "CentOS Stream kararlı RHEL değildir", "CentOS Stream is not stable RHEL", "Stream, RHEL'in bir sonraki küçük sürümüne giden değişiklikleri erken alır. Üretimde değişiklik yönetimi olmadan güncelleme yapmayın; Rocky Linux veya AlmaLinux gibi nokta sürüm dağıtımları daha muhafazakârdır.", "Stream receives changes for the next RHEL minor release early. Do not update production without change control; point-release distributions such as Rocky Linux or AlmaLinux are more conservative.")
        ]
      },
      drivers: {
        intro: L(
          "CentOS Stream çekirdek ve firmware paketlerini getirir. Ek sürücüler EPEL ve RPM Fusion depolarından kurulur; üretimde sürücü değişikliklerini test edin.",
          "CentOS Stream includes the kernel and firmware. Extra drivers come from EPEL and RPM Fusion; test driver changes in production."
        ),
        rows: [
          { label: L("NVIDIA", "NVIDIA"), cmd: "sudo dnf install epel-release\nsudo dnf install https://mirrors.rpmfusion.org/nonfree/el/rpmfusion-nonfree-release-$(rpm -E %rhel).noarch.rpm\nsudo dnf install akmod-nvidia", note: L("Secure Boot açıksa MOK kaydı gerekir.", "MOK enrolment is needed with Secure Boot on.") },
          { label: L("Codec'ler", "Codecs"), cmd: "sudo dnf install https://mirrors.rpmfusion.org/free/el/rpmfusion-free-release-$(rpm -E %rhel).noarch.rpm\nsudo dnf install ffmpeg", note: L("Alternatif olarak Flatpak uygulamaları tercih edilebilir.", "Flatpak applications are an alternative.") },
          { label: L("Bluetooth ve yazıcı", "Bluetooth and printing"), cmd: "sudo dnf install bluez bluez-utils cups\nsudo systemctl enable --now bluetooth cups", note: L("Sunucularda genellikle gerekmez.", "Usually not needed on servers.") }
        ]
      },
      desktop: {
        intro: L(
          "CentOS Stream sunucu odaklıdır; GNOME 'Server with GUI' grubuyla kurulur. Grafik arayüz olmadan da tam işlevsel bir sunucu olarak çalışır.",
          "CentOS Stream is server-focused; GNOME is installed through the 'Server with GUI' group. It works fully as a server without a GUI."
        ),
        rows: [
          { label: L("GNOME masaüstü grubu", "GNOME desktop group"), cmd: "sudo dnf group install \"Server with GUI\"\nsudo systemctl set-default graphical.target", note: L("Yeniden başlatınca giriş ekranı gelir.", "The login screen appears after reboot.") }
        ]
      },
      pkg: "dnf",
      pkgExtras: [
        { label: L("EPEL", "EPEL"), cmd: "sudo dnf install epel-release", note: L("Topluluk paketleri için ek depo.", "Extra repository for community packages.") },
        { label: L("CRB deposu", "CRB repository"), cmd: "sudo dnf config-manager --set-enabled crb", note: L("Bazı EPEL bağımlılıkları için.", "For some EPEL dependencies.") }
      ],
      apps: ["firefox", "keepassxc", "thunderbird", "vscodium", "docker", "syncthing", "htop", "nextcloud"],
      post: [
        L("Güncellemeleri test ortamında doğrulayıp üretime alın; Stream sürekli değişir.", "Validate updates in a test environment before production; Stream changes continuously."),
        L("SELinux ve firewalld'yi etkin tutun.", "Keep SELinux and firewalld enabled."),
        L("Kritik üretim sistemleri için Rocky Linux veya AlmaLinux gibi nokta sürüm dağıtımlarını değerlendirin.", "For critical production systems consider point-release distributions such as Rocky Linux or AlmaLinux.")
      ],
      problems: [
        { title: L("EPEL paketleri kurulmuyor", "EPEL packages will not install"), text: L("CRB deposunu etkinleştirin: sudo dnf config-manager --set-enabled crb. Daha sonra sudo dnf upgrade ve sudo dnf install epel-release komutlarını yeniden deneyin.", "Enable the CRB repository: sudo dnf config-manager --set-enabled crb. Then retry sudo dnf upgrade and sudo dnf install epel-release.") },
        { title: L("Güncelleme sonrası paket çakışması", "Package conflict after an update"), text: L("Stream'de sürekli değişiklik olduğu için çakışmalar görülebilir; dnf çıktısını okuyup sorunlu paketi kaldırın veya önceki sürüme dönün. Üretimde snapshot/VM yedeğiyle geri dönüş planı hazırlayın.", "Conflicts can occur because Stream changes continuously; read dnf output and remove the problematic package or downgrade. Keep a snapshot/VM backup rollback plan for production.") }
      ],
      docs: [
        { label: L("CentOS Stream belgeleri", "CentOS Stream documentation"), href: "https://docs.centos.org/", text: L("Kurulum ve yönetim belgeleri.", "Installation and administration documentation.") },
        { label: L("CentOS projesi", "CentOS project"), href: "https://www.centos.org/centos-stream/", text: L("Stream hakkında bilgi ve indirme.", "About Stream and downloads.") }
      ]
    },
    {
      id: "oracle-linux",
      level: L("Orta", "Intermediate"),
      time: L("30–50 dakika", "30–50 minutes"),
      disk: L("20 GB+ (minimal) / 30 GB+ (masaüstü)", "20 GB+ (minimal) / 30 GB+ (desktop)"),
      ram: L("2 GB+ (sunucu) / 4 GB+ (masaüstü)", "2 GB+ (server) / 4 GB+ (desktop)"),
      method: L("Anaconda kurucusu (Minimal, Server veya Workstation)", "Anaconda installer (Minimal, Server or Workstation)"),
      summary: L(
        "Oracle Linux'u Anaconda ile kurun; UEK ve RHCK çekirdek seçimi, yazılım seçenekleri, Oracle depoları, EPEL/OL9 destek notları, NVIDIA ve sunucu yapılandırması adımları.",
        "Install Oracle Linux with Anaconda; covers UEK and RHCK kernel choice, software options, Oracle repositories, EPEL/OL9 notes, NVIDIA and server configuration."
      ),
      secureBoot: L(
        "Oracle Linux imajları imzalıdır ve çoğu UEFI sistemde Secure Boot açıkken kurulabilir.",
        "Oracle Linux images are signed and install on most UEFI systems with Secure Boot enabled."
      ),
      iso: {
        page: "https://www.oracle.com/linux/",
        name: "OracleLinux-R*-U*-x86_64-dvd.iso",
        verify: L(
          "İndirme sayfasındaki sağlama toplamları ve imza dosyalarıyla imajı doğrulayın. Oracle Linux, RHEL uyumlu iki çekirdek seçeneği sunar: UEK (Unbreakable Enterprise Kernel) ve RHCK.",
          "Verify the image with the checksums and signature files on the download page. Oracle Linux offers two RHEL-compatible kernels: UEK (Unbreakable Enterprise Kernel) and RHCK."
        )
      },
      installer: {
        kind: "anaconda",
        intro: L(
          "Oracle Linux, Anaconda kurucusuyla gelir ve RHEL uyumlu paketleri Oracle'ın kendi depolarından sunar. Kurulumda çekirdek seçimi ve yazılım profili öne çıkar.",
          "Oracle Linux uses the Anaconda installer and provides RHEL-compatible packages from Oracle's repositories. Kernel selection and software profile stand out during setup."
        ),
        extra: [
          L("Yazılım seçiminde sunucu için 'Minimal Install' veya 'Server', masaüstü için 'Workstation' seçin.", "Choose 'Minimal Install' or 'Server' for servers and 'Workstation' for desktops."),
          L("Kurulumda UEK (Unbreakable Enterprise Kernel) veya RHCK (Red Hat Compatible Kernel) seçeneklerinden birini seçebilirsiniz; varsayılan UEK'dir.", "You can choose UEK (Unbreakable Enterprise Kernel) or RHCK (Red Hat Compatible Kernel); UEK is the default."),
          L("Oracle Linux'a özgü araçlar ve destek için Oracle hesabıyla Oracle Linux Yum Server depolarını kullanabilirsiniz.", "For Oracle Linux specific tools and support use the Oracle Linux Yum Server repositories with an Oracle account.")
        ],
        blocks: [
          D.code("İlk güncelleme", "First update", "sudo dnf upgrade --refresh\nuname -r", "uname -r çıktısı UEK veya RHCK çekirdeğini gösterir.", "uname -r shows whether UEK or RHCK is running."),
          D.callout("info", "UEK ve RHCK", "UEK and RHCK", "UEK daha yeni çekirdek ve sürücüler sunar; RHCK, RHEL ile birebir çekirdek uyumluluğu isteyen uygulamalar için tercih edilir. Kurulum sonrası grubby --default-kernel ile varsayılan çekirdeği değiştirebilirsiniz.", "UEK offers a newer kernel and drivers; RHCK is chosen for applications needing exact RHEL kernel compatibility. After installation change the default kernel with grubby --default-kernel.")
        ]
      },
      drivers: {
        intro: L(
          "Oracle Linux çekirdek ve firmware paketlerini getirir; UEK bazı yeni donanımlar için daha güncel sürücüler içerir. NVIDIA ve codec'ler için EPEL/RPM Fusion veya Oracle depoları kullanılabilir.",
          "Oracle Linux includes the kernel and firmware; UEK carries newer drivers for some hardware. NVIDIA and codecs can use EPEL/RPM Fusion or Oracle repositories."
        ),
        rows: [
          { label: L("NVIDIA", "NVIDIA"), cmd: "sudo dnf install epel-release\nsudo dnf install https://mirrors.rpmfusion.org/nonfree/el/rpmfusion-nonfree-release-$(rpm -E %rhel).noarch.rpm\nsudo dnf install akmod-nvidia", note: L("UEK ile akmod uyumluluğunu kurulum sonrası doğrulayın; sorun olursa RHCK çekirdeğine geçin.", "Verify akmod compatibility with UEK after installation; switch to RHCK if you hit issues.") },
          { label: L("Codec'ler", "Codecs"), cmd: "sudo dnf install epel-release\nsudo dnf install ffmpeg", note: L("EPEL veya RPM Fusion free deposundan ffmpeg kurabilirsiniz.", "You can install ffmpeg from EPEL or RPM Fusion free.") },
          { label: L("Bluetooth ve yazıcı", "Bluetooth and printing"), cmd: "sudo dnf install bluez bluez-utils cups\nsudo systemctl enable --now bluetooth cups", note: L("Masaüstü kurulumunda arayüzler de gelir.", "GUI tools arrive with a desktop install.") }
        ]
      },
      desktop: {
        intro: L(
          "Oracle Linux GNOME ile gelir; sunucu kurulumları grafik arayüz olmadan çalışır. Sonradan Server with GUI grubu eklenebilir.",
          "Oracle Linux ships with GNOME; server installs run without a GUI. The Server with GUI group can be added later."
        ),
        rows: [
          { label: L("GNOME masaüstü grubu", "GNOME desktop group"), cmd: "sudo dnf group install \"Server with GUI\"\nsudo systemctl set-default graphical.target", note: L("Yeniden başlatınca giriş ekranı gelir.", "The login screen appears after reboot.") }
        ]
      },
      pkg: "dnf",
      pkgExtras: [
        { label: L("EPEL", "EPEL"), cmd: "sudo dnf install oracle-epel-release-el9", note: L("Sürüme göre paket adı değişir (el8, el9, el10); depo listesinden doğrulayın.", "The package name varies by release (el8, el9, el10); verify from the repository list.") },
        { label: L("Varsayılan çekirdek", "Default kernel"), cmd: "sudo grubby --default-kernel", note: L("UEK veya RHCK çekirdeğini seçmek için kullanılır.", "Used to select the UEK or RHCK kernel.") }
      ],
      apps: ["firefox", "keepassxc", "thunderbird", "vscodium", "docker", "syncthing", "htop", "nextcloud"],
      post: [
        L("sudo dnf upgrade --refresh komutunu düzenli çalıştırın.", "Run sudo dnf upgrade --refresh regularly."),
        L("Oracle Linux desteğinden yararlanacaksanız Oracle hesabınızı ve destek aboneliğinizi yapılandırın.", "Configure your Oracle account and support subscription if you will use Oracle Linux support."),
        L("SELinux ve firewalld'yi etkin tutun.", "Keep SELinux and firewalld enabled.")
      ],
      problems: [
        { title: L("NVIDIA sürücüsü UEK çekirdeğinde yüklenmiyor", "NVIDIA driver fails on the UEK kernel"), text: L("RHCK çekirdeğini varsayılan yapıp yeniden başlatın (grubby --set-default ile ilgili çekirdek dosyasını seçin) veya Oracle'ın NVIDIA sürücü paketlerini kullanın. Secure Boot açıksa MOK kaydı gerekir.", "Make RHCK the default kernel and reboot (select its kernel file with grubby --set-default) or use Oracle's NVIDIA driver packages. MOK enrolment is needed with Secure Boot on.") },
        { title: L("EPEL deposu bulunamıyor", "EPEL repository not found"), text: L("Oracle Linux'ta EPEL paketi oracle-epel-release-el<sudo sürüm> adıyla gelir. Sürümünüze uygun paketi sudo dnf install oracle-epel-release-el9 gibi bir komutla kurun.", "On Oracle Linux the EPEL package is named oracle-epel-release-el<major>. Install the one matching your release with sudo dnf install oracle-epel-release-el9.") }
      ],
      docs: [
        { label: L("Oracle Linux belgeleri", "Oracle Linux documentation"), href: "https://docs.oracle.com/en/operating-systems/oracle-linux/", text: L("Kurulum, yönetim ve çekirdek belgeleri.", "Installation, administration and kernel documentation.") },
        { label: L("Oracle Linux indirme sayfası", "Oracle Linux download page"), href: "https://www.oracle.com/linux/", text: L("İmajlar ve sürüm bilgileri.", "Images and release information.") }
      ]
    },
    {
      id: "bazzite",
      level: L("Kolay", "Easy"),
      time: L("25–40 dakika", "25–40 minutes"),
      disk: L("30 GB+ (oyunlar için 60 GB+)", "30 GB+ (60 GB+ for games)"),
      ram: L("8 GB+ (oyun için 16 GB önerilir)", "8 GB+ (16 GB recommended for gaming)"),
      method: L("Bazzite imajı ve Anaconda tabanlı kurucu", "Bazzite image and Anaconda-based installer"),
      summary: L(
        "Steam Deck benzeri deneyim ve oyun odaklı Bazzite'ı kurun; doğru imaj varyantı, Anaconda adımları, ujust ve rpm-ostree yönetimi, Flatpak/Distrobox, NVIDIA varyantları, Secure Boot ve sorun giderme.",
        "Install Bazzite for a Steam Deck-like, gaming-focused experience; covers choosing the right image variant, Anaconda steps, ujust and rpm-ostree management, Flatpak/Distrobox, NVIDIA variants, Secure Boot and troubleshooting."
      ),
      secureBoot: L(
        "Bazzite imajları imzalıdır; Secure Boot genellikle açık kalabilir. Sorun yaşarsanız BIOS'ta kapatın.",
        "Bazzite images are signed; Secure Boot can usually stay enabled. Disable it in BIOS if you hit problems."
      ),
      iso: {
        page: "https://bazzite.gg/",
        name: "bazzite-*.iso",
        verify: L(
          "İndirme sayfasındaki imaj seçicide cihazınıza uygun varyantı seçin: masaüstü (KDE veya GNOME), Steam Deck, ROG Ally/Legion Go gibi el konsolları, HTPC. SHA-256 özetini indirme sayfasıyla karşılaştırın.",
          "Use the image picker on the download page to choose the variant for your device: desktop (KDE or GNOME), Steam Deck, handhelds such as ROG Ally/Legion Go, or HTPC. Compare the SHA-256 digest with the download page."
        )
      },
      installer: {
        kind: "anaconda",
        intro: L(
          "Bazzite, Fedora Atomic tabanlı bir imajdır ve Anaconda tabanlı canlı kurucuyla kurulur. Kurulumda cihaz varyantına uygun imajı seçmiş olmanız önemlidir; sistem imaj olarak kurulur ve rpm-ostree ile güncellenir.",
          "Bazzite is a Fedora Atomic based image installed with an Anaconda-based live installer. Choosing the image variant that matches your device matters; the system is installed as an image and updated with rpm-ostree."
        ),
        extra: [
          L("Kurulumda dil, klavye, disk ve kullanıcı bilgilerini girin; sistem imajı yazıldığı için klasik paket seçimi yoktur.", "Enter language, keyboard, disk and user details; there is no classic package selection because the system image is written."),
          L("Kurulum sonrası ilk açılışta kullanıcı hesabınızla oturum açın; sistem otomatik güncellemeleri kendi yönetir.", "Log in with your account on first boot; the system manages automatic updates itself."),
          L("NVIDIA ekran kartı kullanıyorsanız indirme sayfasından NVIDIA varyantını indirin.", "If you have an NVIDIA GPU download the NVIDIA variant from the download page.")
        ],
        blocks: [
          D.code("Güncelleme ve durum", "Update and status", "ujust update\nrpm-ostree status", "ujust update imajı ve Flatpak uygulamalarını günceller; ardından yeniden başlatma gerekebilir. rpm-ostree status mevcut ve önceki imajları gösterir.", "ujust update updates the image and Flatpak apps; a reboot may be needed. rpm-ostree status shows current and previous images."),
          D.code("Sistem araçları", "System tools", "ujust\nflatpak install flathub <uygulama>\ndistrobox create -n ubuntu -i ubuntu:24.04", "ujust komutu Bazzite'a özgü tarifleri listeler. Günlük uygulamalar için Flatpak, ek araçlar için Distrobox kullanın.", "ujust lists Bazzite-specific recipes. Use Flatpak for everyday apps and Distrobox for extra tools.")
        ]
      },
      drivers: {
        intro: L(
          "Bazzite AMD ve Intel grafik sürücülerini imajla birlikte getirir. NVIDIA için ayrı NVIDIA imaj varyantı indirilir; sürücüler imajın parçasıdır.",
          "Bazzite includes AMD and Intel graphics drivers in the image. For NVIDIA download the separate NVIDIA image variant; drivers are part of the image."
        ),
        rows: [
          { label: L("NVIDIA", "NVIDIA"), text: L("NVIDIA varyantı imajını kurduysanız sürücü hazırdır. Mevcut kurulumu NVIDIA imajına taşımak için rpm-ostree rebase kullanılabilir ancak imaj adını bazzite.gg üzerinden doğrulayın.", "If you installed the NVIDIA variant the driver is ready. Rebase with rpm-ostree can move an existing install to an NVIDIA image, but verify the image name on bazzite.gg.") },
          { label: L("Oyun araçları", "Gaming tools"), cmd: "ujust\nflatpak install flathub net.davidotek.pupgui2", note: L("ProtonUp-Qt gibi araçlar Flatpak olarak kurulur; Steam ve Proton ayarları oyun menüsünden yönetilir.", "Tools such as ProtonUp-Qt install as Flatpaks; manage Steam and Proton settings from the gaming menu.") },
          { label: L("Bluetooth", "Bluetooth"), cmd: "systemctl status bluetooth", note: L("Bluetooth servisi genellikle etkindir; kol ve kulaklıkları sistem ayarlarından eşleştirin.", "The Bluetooth service is usually enabled; pair controllers and headsets from system settings.") }
        ]
      },
      desktop: {
        intro: L(
          "Bazzite masaüstü sürümleri KDE Plasma veya GNOME ile gelir; el konsolu ve HTPC varyantları oyun odaklı oturumlarla sunulur. Kurucu seçtiğiniz imajın masaüstünü kurar.",
          "Bazzite desktop editions ship with KDE Plasma or GNOME; handheld and HTPC variants offer gaming-focused sessions. The installer sets up the desktop of the image you choose."
        ),
        blocks: [
          D.callout("tip", "Masaüstü modu ve oyun modu", "Desktop mode and gaming mode", "El konsolu varyantlarında Steam Oyun Modu açılışta başlar; Masaüstü Modu'na güç menüsünden geçin. Masaüstü varyantlarında normal KDE/GNOME oturumu açılır.", "On handheld variants Steam Gaming Mode starts at boot; switch to Desktop Mode from the power menu. Desktop variants boot into a normal KDE/GNOME session.")
        ]
      },
      pkg: "ostree",
      apps: ["firefox", "steam", "heroic", "lutris", "bottles", "obs-studio", "distrobox", "keepassxc"],
      post: [
        L("ujust update komutunu veya sistem güncelleme aracını düzenli çalıştırın.", "Run ujust update or the system updater regularly."),
        L("rpm-ostree status ile önceki imajlara dönebileceğinizi unutmayın; sorunlu güncellemede önyükleme menüsünden eski imajı seçin.", "Remember you can roll back to previous images with rpm-ostree status; on a bad update choose the older image in the boot menu.")
      ],
      problems: [
        { title: L("rpm-ostree install ettikten sonra komut yok", "Command missing after rpm-ostree install"), text: L("Katman eklemeleri yeniden başlatmadan etkinleşmez. Sistemi yeniden başlatın; gerekirse rpm-ostree status ile yeni dağıtımın etkinleştiğini doğrulayın.", "Layered packages do not activate until reboot. Reboot and verify the new deployment with rpm-ostree status.") },
        { title: L("Oyunlarda düşük performans", "Low performance in games"), text: L("Doğru imaj varyantını (NVIDIA/AMD) kullandığınızdan emin olun. Steam'de Proton sürümünü güncelleyin, oyun ayarlarında FSR ve MangoHud'u deneyin. Güç profili için sistem ayarlarını kontrol edin.", "Make sure you use the right image variant (NVIDIA/AMD). Update Proton in Steam and try FSR and MangoHud in game settings. Check system settings for the power profile.") },
        { title: L("ujust komutu bulunamadı", "ujust command not found"), text: L("Sistemin güncel bir Bazzite imajı olduğundan emin olun; ujust komutu Bazzite ve Universal Blue imajlarında bulunur. Standart Fedora Atomic kurulumunda bulunmaz.", "Make sure the system is a current Bazzite image; ujust exists on Bazzite and Universal Blue images, not on plain Fedora Atomic.") }
      ],
      docs: [
        { label: L("Bazzite belgeleri", "Bazzite documentation"), href: "https://docs.bazzite.gg/", text: L("Kurulum, imaj varyantları ve oyun araçları.", "Installation, image variants and gaming tools.") },
        { label: L("Bazzite indirme sayfası", "Bazzite download page"), href: "https://bazzite.gg/", text: L("Cihazınıza uygun imajı seçin.", "Choose the image for your device.") }
      ]
    },
    {
      id: "aurora",
      level: L("Kolay", "Easy"),
      time: L("25–40 dakika", "25–40 minutes"),
      disk: L("30 GB+", "30 GB+"),
      ram: L("8 GB+", "8 GB+"),
      method: L("Aurora imajı ve Anaconda tabanlı kurucu", "Aurora image and Anaconda-based installer"),
      summary: L(
        "KDE Plasma tabanlı, imaja dayalı Aurora'yı kurun; doğru imaj ve NVIDIA varyantı seçimi, kurulum adımları, ujust ve rpm-ostree yönetimi, Flatpak/Distrobox, güncellemeler ve sorun giderme.",
        "Install Aurora, the KDE Plasma image-based distribution; choose the right image and NVIDIA variant, install, manage it with ujust and rpm-ostree, Flatpak/Distrobox, updates and troubleshooting."
      ),
      secureBoot: L(
        "Aurora imajları imzalıdır; Secure Boot genellikle açık kalabilir. Sorun yaşarsanız BIOS'ta kapatın.",
        "Aurora images are signed; Secure Boot can usually stay enabled. Disable it in BIOS if you hit problems."
      ),
      iso: {
        page: "https://getaurora.dev/",
        name: "aurora-*.iso",
        verify: L(
          "İndirme sayfasından donanımınıza uygun varyantı seçin: standart AMD/Intel görüntüsü veya NVIDIA görüntüsü. İmajın SHA-256 özetini doğrulayın.",
          "Choose the variant for your hardware on the download page: standard AMD/Intel image or NVIDIA image. Verify the image SHA-256 digest."
        )
      },
      installer: {
        kind: "anaconda",
        intro: L(
          "Aurora, Fedora Atomic tabanlı ve KDE Plasma masaüstlü bir imajdır. Canlı kurucu Anaconda tabanlıdır; kurulum sonrası sistem rpm-ostree ile atomik olarak güncellenir.",
          "Aurora is a Fedora Atomic based image with KDE Plasma. Its live installer is Anaconda-based; after installation the system updates atomically with rpm-ostree."
        ),
        extra: [
          L("Kurulumda dil, klavye, disk ve kullanıcı bilgilerini girin; imaj yazıldıktan sonra sistem kullanıma hazır olur.", "Enter language, keyboard, disk and user; the system is ready once the image is written."),
          L("NVIDIA kartınız varsa NVIDIA varyantını indirdiğinizden emin olun.", "With an NVIDIA card make sure you downloaded the NVIDIA variant."),
          L("İlk açılıştan sonra sistem güncellemesini çalıştırın.", "Run a system update after first boot.")
        ],
        blocks: [
          D.code("Güncelleme ve durum", "Update and status", "ujust update\nrpm-ostree status", "ujust update imajı ve uygulamaları günceller. Önceki imajlara önyükleme menüsünden veya rpm-ostree rollback ile dönülebilir.", "ujust update updates the image and apps. Previous images can be selected from the boot menu or with rpm-ostree rollback."),
          D.code("Günlük uygulamalar", "Everyday applications", "flatpak install flathub <uygulama>\ndistrobox create -n dev -i fedora-toolbox:latest", "Flatpak ve Distrobox Aurora'nın önerdiği yazılım yönetimi yöntemleridir.", "Flatpak and Distrobox are Aurora's recommended ways to manage software.")
        ]
      },
      drivers: {
        intro: L(
          "Aurora AMD ve Intel sürücülerini imajla getirir; NVIDIA için ayrı NVIDIA varyantı indirilir. Ek donanım sürücüleri katmanlanabilir ancak önce Flatpak/Distrobox çözümleri denenmelidir.",
          "Aurora includes AMD and Intel drivers in the image; NVIDIA users download the NVIDIA variant. Extra hardware drivers can be layered, but Flatpak/Distrobox options should be tried first."
        ),
        rows: [
          { label: L("NVIDIA", "NVIDIA"), text: L("NVIDIA varyantı hazır sürücüyle gelir. Standart Aurora kullanıyorsanız NVIDIA imajına geçmek için getaurora.dev üzerindeki imaj adını doğrulayıp rpm-ostree rebase kullanabilirsiniz.", "The NVIDIA variant includes the driver. On standard Aurora you can verify the image name on getaurora.dev and rebase with rpm-ostree to the NVIDIA image.") },
          { label: L("Bluetooth ve yazıcı", "Bluetooth and printing"), cmd: "systemctl status bluetooth cups", note: L("Servisler genellikle etkindir; aygıtları KDE sistem ayarlarından ekleyin.", "Services are usually enabled; add devices from KDE system settings.") }
        ]
      },
      desktop: {
        intro: L(
          "Aurora, KDE Plasma masaüstüne odaklanan bir imajdır; masaüstü özelleştirmeleri ve KDE uygulamaları kutudan hazır gelir.",
          "Aurora focuses on the KDE Plasma desktop; desktop customisations and KDE applications are ready out of the box."
        ),
        blocks: [
          D.callout("tip", "KDE ekosistemi", "KDE ecosystem", "KDE Connect, Dolphin, Konsole ve Discover gibi uygulamalar imajda bulunur. Ek KDE uygulamalarını Flatpak veya Distrobox üzerinden kurabilirsiniz.", "Applications such as KDE Connect, Dolphin, Konsole and Discover are included. Install extra KDE apps through Flatpak or Distrobox.")
        ]
      },
      pkg: "ostree",
      apps: ["firefox", "libreoffice", "gimp", "krita", "keepassxc", "obs-studio", "distrobox", "toolbox"],
      post: [
        L("ujust update veya rpm-ostree upgrade ile güncel kalın.", "Stay current with ujust update or rpm-ostree upgrade."),
        L("Sistem ayarlarında otomatik güncelleme ve yeniden başlatma tercihlerinizi gözden geçirin.", "Review automatic update and restart preferences in system settings.")
      ],
      problems: [
        { title: L("rpm-ostree install sonrası paket görünmüyor", "Package missing after rpm-ostree install"), text: L("Yeniden başlatın; yeni katmanlar sonraki dağıtımda etkinleşir. rpm-ostree status ile etkin dağıtımı doğrulayın.", "Reboot; new layers activate in the next deployment. Verify the active deployment with rpm-ostree status.") },
        { title: L("NVIDIA sürücüsü yok", "NVIDIA driver missing"), text: L("NVIDIA varyantı indirip kurduğunuzdan emin olun; sistem bilgisinde NVIDIA imajı görünmüyorsa getaurora.dev adresindeki imaj adıyla rpm-ostree rebase yapın.", "Make sure you downloaded and installed the NVIDIA variant; if the system does not show an NVIDIA image rebase with rpm-ostree using the image name on getaurora.dev.") }
      ],
      docs: [
        { label: L("Aurora belgeleri", "Aurora documentation"), href: "https://docs.getaurora.dev/", text: L("Kurulum, imajlar ve SSS.", "Installation, images and FAQ.") },
        { label: L("Aurora ana sayfa", "Aurora homepage"), href: "https://getaurora.dev/", text: L("İndirme ve duyurular.", "Downloads and announcements.") }
      ]
    },
    {
      id: "bluefin",
      level: L("Kolay", "Easy"),
      time: L("25–40 dakika", "25–40 minutes"),
      disk: L("30 GB+", "30 GB+"),
      ram: L("8 GB+", "8 GB+"),
      method: L("Bluefin imajı ve Anaconda tabanlı kurucu", "Bluefin image and Anaconda-based installer"),
      summary: L(
        "GNOME masaüstlü, imaja dayalı Bluefin'i kurun; standart ve NVIDIA varyantları, Anaconda adımları, ujust ve rpm-ostree yönetimi, Flatpak/Distrobox, geliştirici araçları ve sorun giderme.",
        "Install Bluefin, the GNOME image-based distribution; standard and NVIDIA variants, Anaconda steps, ujust and rpm-ostree management, Flatpak/Distrobox, developer tools and troubleshooting."
      ),
      secureBoot: L(
        "Bluefin imajları imzalıdır; Secure Boot genellikle açık kalabilir. Sorun yaşarsanız BIOS'ta kapatın.",
        "Bluefin images are signed; Secure Boot can usually stay enabled. Disable it in BIOS if you hit problems."
      ),
      iso: {
        page: "https://projectbluefin.io/",
        name: "bluefin-*.iso",
        verify: L(
          "İndirme sayfasından standart veya NVIDIA varyantını seçin ve SHA-256 özetini doğrulayın. Bluefin, geliştiriciler ve günlük kullanıcılar için GNOME tabanlı bir imaj sunar.",
          "Choose the standard or NVIDIA variant on the download page and verify the SHA-256 digest. Bluefin offers a GNOME-based image for developers and everyday users."
        )
      },
      installer: {
        kind: "anaconda",
        intro: L(
          "Bluefin, Fedora Atomic tabanlı ve GNOME masaüstlü bir imajdır. Anaconda tabanlı canlı kurucu; dil, disk, kullanıcı ve ağ adımlarını içerir.",
          "Bluefin is a Fedora Atomic based image with the GNOME desktop. Its Anaconda-based live installer covers language, disk, user and network."
        ),
        extra: [
          L("Kurulumda dil, klavye, disk ve kullanıcı bilgilerini girin.", "Enter language, keyboard, disk and user details."),
          L("NVIDIA ekran kartı için NVIDIA varyantını indirin.", "Download the NVIDIA variant for NVIDIA graphics."),
          L("İlk açılışta sistem güncellemesini çalıştırın ve Flatpak uygulamalarını GNOME Software'ten yönetin.", "Run a system update on first boot and manage Flatpak apps from GNOME Software.")
        ],
        blocks: [
          D.code("Güncelleme ve durum", "Update and status", "ujust update\nrpm-ostree status", "ujust update imajı ve Flatpak uygulamalarını günceller; önceki imajlara önyükleme menüsünden dönülebilir.", "ujust update updates the image and Flatpak apps; previous images can be selected from the boot menu."),
          D.code("Geliştirici araçları", "Developer tools", "distrobox create -n dev -i ubuntu:24.04\ndistrobox enter dev", "Bluefin geliştirici odaklıdır; ek araçları Distrobox veya Toolbox konteynerlerinde kullanabilirsiniz.", "Bluefin is developer-focused; use Distrobox or Toolbox containers for extra tools.")
        ]
      },
      drivers: {
        intro: L(
          "Bluefin standart imajı AMD ve Intel sürücülerini içerir; NVIDIA kullanıcıları NVIDIA varyantını indirir. Ek sürücüler için Flatpak veya katmanlama yolları değerlendirilmelidir.",
          "The standard Bluefin image includes AMD and Intel drivers; NVIDIA users download the NVIDIA variant. For extra drivers consider Flatpak or layering."
        ),
        rows: [
          { label: L("NVIDIA", "NVIDIA"), text: L("NVIDIA varyantı sürücüyle birlikte gelir. Mevcut kurulumda imaj değiştirmek için projectbluefin.io üzerindeki imaj adını doğrulayıp rpm-ostree rebase kullanın.", "The NVIDIA variant includes the driver. To switch images on an existing install verify the image name on projectbluefin.io and use rpm-ostree rebase.") },
          { label: L("Bluetooth ve yazıcı", "Bluetooth and printing"), cmd: "systemctl status bluetooth cups", note: L("Servisler genellikle etkindir; aygıtları GNOME Ayarları'ndan ekleyin.", "Services are usually enabled; add devices from GNOME Settings.") }
        ]
      },
      desktop: {
        intro: L(
          "Bluefin GNOME masaüstüyle gelir ve birçok GNOME uzantısı ile geliştirici aracı önceden yapılandırılmıştır. GNOME Software ve Extensions uygulamalarıyla masaüstünü yönetin.",
          "Bluefin ships with GNOME plus several preconfigured GNOME extensions and developer tools. Manage the desktop with GNOME Software and Extensions."
        ),
        blocks: [
          D.callout("tip", "GNOME ve Flatpak", "GNOME and Flatpak", "GNOME Software mağazası Flatpak uygulamalarını yönetir. Sistem araçlarını katmanlamak yerine önce Flatpak, Distrobox veya Toolbox çözümlerini deneyin.", "GNOME Software manages Flatpak apps. Try Flatpak, Distrobox or Toolbox before layering system packages.")
        ]
      },
      pkg: "ostree",
      apps: ["firefox", "libreoffice", "keepassxc", "vscodium", "docker", "obs-studio", "distrobox", "toolbox"],
      post: [
        L("ujust update komutunu düzenli çalıştırın.", "Run ujust update regularly."),
        L("GNOME Software üzerinden Flatpak uygulamalarını güncel tutun.", "Keep Flatpak applications updated through GNOME Software.")
      ],
      problems: [
        { title: L("Sistem güncellemesi sonrası sorun", "Problems after a system update"), text: L("Önyükleme menüsünden önceki imajı seçin veya rpm-ostree rollback çalıştırın; böylece önceki çalışan imaja dönersiniz. Sorunu rpm-ostree status çıktısıyla birlikte bildirin.", "Choose the previous image in the boot menu or run rpm-ostree rollback to return to the working image. Report the issue with rpm-ostree status output.") },
        { title: L("Katmanladığım paket çalışmıyor", "Layered package does not work"), text: L("Yeniden başlattığınızdan emin olun. Bazı paketler imajda bulunmayan kütüphanelere ihtiyaç duyar; bu durumda Distrobox veya Flatpak alternatifini tercih edin.", "Make sure you rebooted. Some packages need libraries missing from the image; prefer a Distrobox or Flatpak alternative in that case.") }
      ],
      docs: [
        { label: L("Bluefin belgeleri", "Bluefin documentation"), href: "https://docs.projectbluefin.io/", text: L("Kurulum, SSS ve geliştirici araçları.", "Installation, FAQ and developer tools.") },
        { label: L("Bluefin ana sayfa", "Bluefin homepage"), href: "https://projectbluefin.io/", text: L("İndirme ve duyurular.", "Downloads and announcements.") }
      ]
    }
  ]);
})();
