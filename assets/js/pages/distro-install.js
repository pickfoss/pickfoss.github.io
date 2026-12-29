window.LP = window.LP || {};
LP.pages = LP.pages || {};

LP.pages.distroinstall = (function () {
  "use strict";

  var SITE_GUIDES = {
    bios: "bios-uefi-guide",
    install: "linux-installation-guide",
    post: "linux-post-install-first-10-steps",
    drivers: "linux-hardware-drivers-troubleshooting",
    gaming: "linux-gaming-guide",
    privacy: "privacy-and-security-guide",
    backup: "linux-backup-and-data-recovery",
    firewall: "linux-firewall-and-networking-basics"
  };

  var APP_NOTES = {
    firefox: { tr: "Gizlilik odaklı web tarayıcısı", en: "Privacy-respecting web browser" },
    chromium: { tr: "Açık kaynak Chromium tarayıcısı", en: "Open-source Chromium browser" },
    libreoffice: { tr: "Ofis belgeleri, tablolar ve sunumlar", en: "Office documents, spreadsheets and presentations" },
    onlyoffice: { tr: "Microsoft Office uyumlu ofis paketi", en: "Microsoft Office compatible office suite" },
    thunderbird: { tr: "E-posta ve takvim istemcisi", en: "Email and calendar client" },
    vlc: { tr: "Her formatı açan medya oynatıcı", en: "Media player for virtually every format" },
    mpv: { tr: "Hafif ve hızlı medya oynatıcı", en: "Lightweight and fast media player" },
    gimp: { tr: "Görsel düzenleme ve fotoğraf rötuşu", en: "Image editing and photo retouching" },
    krita: { tr: "Dijital çizim ve illüstrasyon", en: "Digital painting and illustration" },
    inkscape: { tr: "Vektör grafik tasarımı", en: "Vector graphic design" },
    blender: { tr: "3B modelleme, animasyon ve render", en: "3D modelling, animation and rendering" },
    obs_studio: { tr: "Ekran kaydı ve canlı yayın", en: "Screen recording and live streaming" },
    "obs-studio": { tr: "Ekran kaydı ve canlı yayın", en: "Screen recording and live streaming" },
    audacity: { tr: "Ses kaydı ve düzenleme", en: "Audio recording and editing" },
    kdenlive: { tr: "Video kurgu", en: "Video editing" },
    keepassxc: { tr: "Çevrimdışı parola yöneticisi", en: "Offline password manager" },
    veracrypt: { tr: "Disk ve dosya şifreleme", en: "Disk and file encryption" },
    transmission: { tr: "Hafif BitTorrent istemcisi", en: "Lightweight BitTorrent client" },
    qbittorrent: { tr: "Gelişmiş BitTorrent istemcisi", en: "Feature-rich BitTorrent client" },
    vscodium: { tr: "Telemetrisiz kod düzenleyici", en: "Telemetry-free code editor" },
    docker: { tr: "Konteyner çalıştırma ortamı", en: "Container runtime" },
    ollama: { tr: "Yerel yapay zekâ modelleri", en: "Local AI models" },
    steam: { tr: "Oyun kütüphanesi ve Proton", en: "Game library and Proton" },
    heroic: { tr: "Epic, GOG ve Amazon oyun başlatıcısı", en: "Epic, GOG and Amazon game launcher" },
    lutris: { tr: "Oyun başlatıcı ve Wine yöneticisi", en: "Game launcher and Wine manager" },
    bottles: { tr: "Wine öneklerini kolay yönetme", en: "Easy Wine prefix management" },
    nextcloud: { tr: "Kendi bulut sunucunuz", en: "Your own cloud server" },
    syncthing: { tr: "Cihazlar arası dosya eşitleme", en: "Peer-to-peer file synchronisation" },
    htop: { tr: "Etkileşimli süreç izleyici", en: "Interactive process viewer" },
    fastfetch: { tr: "Sistem bilgisi özeti", en: "System information summary" },
    element: { tr: "Matrix sohbet istemcisi", en: "Matrix chat client" },
    timeshift: { tr: "Sistem anlık görüntüleri", en: "System snapshots" },
    gparted: { tr: "Disk bölümleme aracı", en: "Disk partitioning tool" },
    "virt-manager": { tr: "KVM sanal makineleri yönetimi", en: "KVM virtual machine management" },
    wine: { tr: "Windows uygulamaları için uyumluluk katmanı", en: "Compatibility layer for Windows apps" },
    distrobox: { tr: "Konteyner içinde ek dağıtımlar", en: "Extra distributions in containers" },
    toolbox: { tr: "Konteyner tabanlı geliştirme ortamı", en: "Container-based development environment" },
    clamav: { tr: "Açık kaynak antivirüs tarayıcısı", en: "Open-source antivirus scanner" },
    firejail: { tr: "Uygulama kumlama (sandbox)", en: "Application sandboxing" },
    flatpak: { tr: "Dağıtımdan bağımsız uygulama paketleri", en: "Distribution-independent app packages" }
  };

  var DEFAULT_APPS = [
    "firefox",
    "libreoffice",
    "vlc",
    "gimp",
    "keepassxc",
    "thunderbird",
    "vscodium",
    "transmission"
  ];

  var SERVER_APPS = [
    "firefox",
    "keepassxc",
    "thunderbird",
    "vscodium",
    "docker",
    "syncthing",
    "nextcloud",
    "htop"
  ];

  var CREATOR_APPS = [
    "firefox",
    "libreoffice",
    "obs-studio",
    "krita",
    "gimp",
    "blender",
    "kdenlive"
  ];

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

  function searchHref(query) {
    var base = LP.routes.href("search", null, LP.i18n.lang);
    return query ? base + "?q=" + encodeURIComponent(query) : base;
  }

  function currentDistro() {
    return LP.data.distro(LP.param("id"));
  }

  function currentGuide() {
    return LP.data.distroGuide(LP.param("id"));
  }

  function guideTitle(distro) {
    return tt(distro.name + " Kurulum Rehberi", distro.name + " Installation Guide");
  }

  function pkgData(key) {
    var rows = [];
    function row(tr, en, cmd, noteTr, noteEn) {
      var item = { label: { tr: tr, en: en }, cmd: cmd };
      if (noteTr) item.note = { tr: noteTr, en: noteEn || noteTr };
      rows.push(item);
    }

    if (key === "apt") {
      row("Güncelleme", "Update", "sudo apt update && sudo apt upgrade", "Paket listesini yeniler ve kurulu paketleri yükseltir.", "Refreshes package lists and upgrades installed packages.");
      row("Paket kurma", "Install a package", "sudo apt install <paket>", "Birden fazla paketi boşlukla ayırarak aynı komutta kurabilirsiniz.", "Separate multiple packages with spaces to install them together.");
      row("Arama", "Search", "apt search <terim>", "Depolardaki paket adlarını ve açıklamalarını arar.", "Searches package names and descriptions in the repositories.");
      row("Kaldırma", "Remove", "sudo apt remove --purge <paket>", "--purge seçeneği yapılandırma dosyalarını da siler.", "--purge also removes configuration files.");
      row("Temizlik", "Clean up", "sudo apt autoremove && sudo apt autoclean", "Artık gerekmeyen bağımlılıkları ve önbelleği temizler.", "Removes unneeded dependencies and cached packages.");
      row("Paket bilgisi", "Package info", "apt show <paket>", "Sürüm, bağımlılık ve depo bilgisini gösterir.", "Shows version, dependencies and repository information.");
      return {
        name: "APT",
        intro: { tr: "APT, .deb paketleri ve depolar üzerinden çalışır. Kurulumdan sonra ilk iş paket listesini güncelleyip sistemi yükseltmektir. Komutları sudo ile çalıştırın.", en: "APT works with .deb packages and repositories. After installation, refresh the package list and upgrade the system first. Run the commands with sudo." },
        rows: rows,
        tip: { tr: "Bir komutun ne yapacağını önce görmek için çoğu APT komutuna -s (simülasyon) ekleyebilirsiniz; örneğin apt install -s <paket>.", en: "You can add -s (simulate) to most APT commands to preview what will happen, for example apt install -s <package>." }
      };
    }

    if (key === "dnf") {
      row("Güncelleme", "Update", "sudo dnf upgrade --refresh", "Depo metadatasını zorla yeniler ve tüm paketleri yükseltir.", "Refreshes repository metadata and upgrades all packages.");
      row("Paket kurma", "Install a package", "sudo dnf install <paket>", "Birden fazla paketi aynı satırda kurabilirsiniz.", "You can install multiple packages in one command.");
      row("Arama", "Search", "dnf search <terim>", "Ad ve açıklamada arama yapar.", "Searches names and descriptions.");
      row("Kaldırma", "Remove", "sudo dnf remove <paket>", "Paketi ve gereksiz bağımlılıklarını kaldırır.", "Removes the package and unneeded dependencies.");
      row("Temizlik", "Clean up", "sudo dnf autoremove", "Artık gerekmeyen paketleri kaldırır.", "Removes packages no longer needed.");
      row("Depolar", "Repositories", "sudo dnf repolist", "Etkin depoları listeler.", "Lists enabled repositories.");
      return {
        name: "DNF",
        intro: { tr: "DNF, RPM paketleri ve Fedora/RHEL ailesi depolarıyla çalışır. Ek depoları (RPM Fusion gibi) bilinçli olarak etkinleştirin.", en: "DNF works with RPM packages and Fedora/RHEL family repositories. Enable extra repositories such as RPM Fusion deliberately." },
        rows: rows,
        tip: { tr: "İşlem geçmişini görmek için dnf history, belirli bir işlemi geri almak için dnf history undo <id> kullanılabilir.", en: "Use dnf history to review transactions and dnf history undo <id> to revert a specific transaction." }
      };
    }

    if (key === "pacman") {
      row("Güncelleme", "Update", "sudo pacman -Syu", "Önce depoları senkronize eder, sonra tüm sistemi yükseltir.", "Synchronises repositories and upgrades the whole system.");
      row("Paket kurma", "Install a package", "sudo pacman -S <paket>", "Birden fazla paket boşlukla eklenebilir.", "Separate multiple packages with spaces.");
      row("Arama", "Search", "pacman -Ss <terim>", "Ad ve açıklamada depo araması yapar.", "Searches repository names and descriptions.");
      row("Kaldırma", "Remove", "sudo pacman -Rns <paket>", "Paketi, bağımlılıklarını ve yapılandırmasını kaldırır.", "Removes the package, unneeded dependencies and config files.");
      row("Önbellek temizliği", "Cache cleanup", "sudo pacman -Sc", "Kurulu olmayan paketlerin önbelleğini siler.", "Removes cached packages that are no longer installed.");
      row("Paket bilgisi", "Package info", "pacman -Si <paket>", "Depodaki paketin sürüm ve bağımlılık bilgisini gösterir.", "Shows version and dependency details from the repository.");
      return {
        name: "Pacman",
        intro: { tr: "Pacman, Arch tabanlı sistemlerin ikili paket yöneticisidir. AUR paketleri resmî depolarda yer almaz; AUR yardımcıları (yay, paru) veya git ile derlenir. Kısmi güncelleme yapmaktan kaçının; her zaman -Syu kullanın.", en: "Pacman is the binary package manager of Arch-based systems. AUR packages are not in official repositories; they are built with AUR helpers such as yay or paru, or with git. Avoid partial upgrades; always use -Syu." },
        rows: rows,
        tip: { tr: "Paket veritabanını doğrulamak ve yeni bir paketin hangi paketlerle çakışacağını görmek için işlemden önce çıktıyı okuyun.", en: "Read the transaction output before confirming to see which packages will be installed, upgraded or removed." }
      };
    }

    if (key === "zypper") {
      row("Güncelleme (Leap)", "Update (Leap)", "sudo zypper refresh && sudo zypper update", "Leap'te küçük sürüm güncellemelerini uygular.", "Applies maintenance updates on Leap.");
      row("Tam yükseltme (Tumbleweed)", "Full upgrade (Tumbleweed)", "sudo zypper dup", "Tumbleweed'de önerilen güncelleme yöntemidir.", "The recommended way to update Tumbleweed.");
      row("Paket kurma", "Install a package", "sudo zypper install <paket>", "Birden fazla paket eklenebilir.", "Multiple packages can be listed.");
      row("Arama", "Search", "zypper search <terim>", "Depolarda paket arar.", "Searches packages in repositories.");
      row("Kaldırma", "Remove", "sudo zypper remove <paket>", "Paketi kaldırır; bağımlılıkları koruyabilir.", "Removes the package; dependencies may remain.");
      row("Önbellek temizliği", "Clean cache", "sudo zypper clean -a", "Tüm depo önbelleğini temizler.", "Cleans the entire repository cache.");
      return {
        name: "Zypper",
        intro: { tr: "Zypper, openSUSE'nin RPM tabanlı paket yöneticisidir. Tumbleweed yuvarlanan sürüm olduğu için tam yükseltme (dup), Leap için normal güncelleme kullanılır.", en: "Zypper is openSUSE's RPM-based package manager. Use full upgrade (dup) on rolling Tumbleweed and regular update on Leap." },
        rows: rows,
        tip: { tr: "Depo önceliklerini ve topluluk depolarını (Packman dahil) dikkatli yönetin; birden fazla depodan aynı paketin farklı sürümleri kurulabilir.", en: "Manage repository priorities and community repositories such as Packman carefully; the same package can come from multiple repositories." }
      };
    }

    if (key === "xbps") {
      row("Güncelleme", "Update", "sudo xbps-install -Su", "Depoları eşitler ve tüm kurulu paketleri yükseltir.", "Syncs repositories and upgrades all installed packages.");
      row("Paket kurma", "Install a package", "sudo xbps-install -S <paket>", "Depo veritabanını güncelleyerek paketi kurar.", "Updates the repository database and installs the package.");
      row("Arama", "Search", "xbps-query -Rs <terim>", "Uzak depolarda ad ve açıklamada arar.", "Searches remote repositories by name and description.");
      row("Kaldırma", "Remove", "sudo xbps-remove -R <paket>", "Paketi ve gereksiz bağımlılıklarını kaldırır.", "Removes the package and unneeded dependencies.");
      row("Önbellek temizliği", "Clean cache", "sudo xbps-remove -O", "Eski paket önbelleğini temizler.", "Removes outdated cached packages.");
      row("Paket bilgisi", "Package info", "xbps-query -Rs <paket>", "Sürüm ve bağımlılık bilgisini gösterir.", "Shows version and dependency information.");
      return {
        name: "XBPS",
        intro: { tr: "XBPS, Void Linux'ın ikili paket yöneticisidir. Depolar /etc/xbps.d altındaki yapılandırmayla yönetilir; -S bayrağı depo verisini günceller, -Su sistemi yükseltir.", en: "XBPS is Void Linux's binary package manager. Repositories are configured under /etc/xbps.d; -S refreshes repository data and -Su upgrades the system." },
        rows: rows,
        tip: { tr: "Void'de glibc ve musl olmak üzere iki C kütüphanesi varyantı vardır; ISO'nuzun hangisi olduğunu unutmayın.", en: "Void ships both glibc and musl variants; remember which C library your ISO uses." }
      };
    }

    if (key === "emerge") {
      row("Depo senkronizasyonu", "Sync repositories", "sudo emaint sync -a", "Tüm tanımlı depoları günceller.", "Updates all configured repositories.");
      row("Sistem güncellemesi", "System update", "sudo emerge -avuDN @world", "Yeni USE bayraklarıyla birlikte dünyayı yeniden derler.", "Rebuilds the world set with new USE flags.");
      row("Paket kurma", "Install a package", "sudo emerge -av <paket>", "-a onay ister, -v ayrıntılı çıktı verir.", "-a asks for confirmation, -v prints verbose output.");
      row("Arama", "Search", "emerge --search <terim>", "Portage ağacında paket arar.", "Searches the Portage tree.");
      row("Kaldırma", "Remove", "sudo emerge -C <paket> && sudo emerge --depclean -a", "Önce paketi kaldırır, sonra artık gerekmeyen bağımlılıkları temizler.", "Unmerges the package, then removes unneeded dependencies.");
      row("Önbellek temizliği", "Clean cache", "sudo eclean-dist -d", "İndirilen kaynak arşivlerini temizler.", "Removes downloaded source archives.");
      return {
        name: "Portage (emerge)",
        intro: { tr: "Portage, Gentoo'nun kaynak tabanlı paket yöneticisidir. Paketler /etc/portage/package.use ve make.conf içindeki USE bayraklarına göre derlenir. Büyük güncellemelerden önce --pretend çıktısını okuyun.", en: "Portage is Gentoo's source-based package manager. Packages are compiled according to USE flags in /etc/portage/package.use and make.conf. Read the --pretend output before large updates." },
        rows: rows,
        tip: { tr: "Derleme süresini kısaltmak için MAKEOPTS ve EMERGE_DEFAULT_OPTS değerlerini donanımınıza göre ayarlayın; ilk kurulumda binary paketler (GRUB_PKGS) kullanılabilir.", en: "Tune MAKEOPTS and EMERGE_DEFAULT_OPTS for your hardware to shorten build times; binary packages can be used for the initial install." }
      };
    }

    if (key === "apk") {
      row("Güncelleme", "Update", "sudo apk update && sudo apk upgrade", "Depo dizinlerini günceller ve paketleri yükseltir.", "Updates repository indexes and upgrades packages.");
      row("Paket kurma", "Install a package", "sudo apk add <paket>", "Birden fazla paket eklenebilir.", "Multiple packages can be added.");
      row("Arama", "Search", "apk search <terim>", "Depolarda paket arar.", "Searches repositories.");
      row("Kaldırma", "Remove", "sudo apk del <paket>", "Paketi kaldırır.", "Removes the package.");
      row("Önbellek temizliği", "Clean cache", "sudo apk cache clean", "İndirilen paket önbelleğini temizler.", "Cleans the downloaded package cache.");
      row("Paket bilgisi", "Package info", "apk info <paket>", "Paket sürümü ve içeriğini gösterir.", "Shows package version and contents.");
      return {
        name: "apk",
        intro: { tr: "apk, Alpine ve Chimera Linux'un hafif paket yöneticisidir. Sistem küçük tutulduğu için yalnızca ihtiyacınız olan paketleri kurun; masaüstü için ek depo paketleri gerekir.", en: "apk is the lightweight package manager of Alpine and Chimera Linux. Keep the system small by installing only what you need; desktop use requires extra repository packages." },
        rows: rows,
        tip: { tr: "Alpine'de topluluk deposu (community) varsayılan olarak açıktır; contrib paketleri için /etc/apk/repositories dosyasını düzenlemeniz gerekebilir.", en: "On Alpine the community repository is enabled by default; contrib packages may require editing /etc/apk/repositories." }
      };
    }

    if (key === "nix") {
      row("Yeniden oluşturma", "Rebuild system", "sudo nixos-rebuild switch", "configuration.nix değişikliklerini uygular ve yeni nesli etkinleştirir.", "Applies configuration.nix changes and activates the new generation.");
      row("Güncelleme", "Upgrade", "sudo nixos-rebuild switch --upgrade", "Kanaldan yeni paket sürümlerini alır ve sistemi yeniden oluşturur.", "Fetches new package versions from the channel and rebuilds.");
      row("Paket ekleme", "Add a package", "environment.systemPackages = with pkgs; [ firefox ];", "Paketi /etc/nixos/configuration.nix içindeki listeye ekleyip yeniden oluşturun.", "Add the package to the list in /etc/nixos/configuration.nix and rebuild.");
      row("Arama", "Search", "nix search nixpkgs <terim>", "Nixpkgs içindeki paketleri arar.", "Searches packages in Nixpkgs.");
      row("Geri alma", "Rollback", "sudo nixos-rebuild switch --rollback", "Önceki sisteme anında döner.", "Switches back to the previous generation instantly.");
      row("Çöp toplama", "Garbage collection", "sudo nix-collect-garbage -d", "Eski nesilleri ve kullanılmayan paketleri temizler.", "Removes old generations and unused packages.");
      return {
        name: "Nix",
        intro: { tr: "NixOS'ta sistem durumu /etc/nixos/configuration.nix (veya bir flake) ile tanımlanır. Paketler komutla kalıcı olarak kurulmaz; yapılandırmaya eklenir, yeniden oluşturulur ve gerektiğinde geri alınabilir.", en: "On NixOS the system state is declared in /etc/nixos/configuration.nix (or a flake). Packages are not installed imperatively; they are added to the configuration, rebuilt, and can be rolled back." },
        rows: rows,
        tip: { tr: "Geçici bir kabukta paket denemek için nix shell nixpkgs#<paket> kullanabilirsiniz; bu, sistem yapılandırmasını değiştirmez.", en: "Try a package without changing the system using nix shell nixpkgs#<package>." }
      };
    }

    if (key === "guix") {
      row("Sistemi güncelleme", "Update system", "guix pull && sudo guix system reconfigure /etc/config.scm", "Guix'i ve sistem yapılandırmasını günceller.", "Updates Guix and reconfigures the system.");
      row("Paket ekleme", "Add a package", "(packages->manifest (list firefox))", "Paketi /etc/config.scm içindeki packages alanına ekleyip yeniden yapılandırın.", "Add the package to the packages field in /etc/config.scm and reconfigure.");
      row("Arama", "Search", "guix search <terim>", "Paket deposunda arar.", "Searches the package collection.");
      row("Kaldırma", "Remove", "sudo guix system reconfigure /etc/config.scm", "Paketi yapılandırmadan çıkarıp yeniden yapılandırın.", "Remove the package from the configuration and reconfigure.");
      row("Geri alma", "Rollback", "sudo guix system roll-back", "Önceki sistem nesline döner.", "Returns to the previous system generation.");
      row("Çöp toplama", "Garbage collection", "guix gc", "Kullanılmayan depo öğelerini temizler.", "Removes unused store items.");
      return {
        name: "Guix",
        intro: { tr: "Guix System'de paketler ve servisler /etc/config.scm dosyasında tanımlanır. Değişiklikler guix system reconfigure ile uygulanır ve her sürüm geri alınabilir bir nesil olarak saklanır.", en: "On Guix System packages and services are declared in /etc/config.scm. Changes are applied with guix system reconfigure, and every generation can be rolled back." },
        rows: rows,
        tip: { tr: "Guix yalnızca özgür yazılım sunar; özgür olmayan bellenim veya sürücüler için nongnu kanalını ayrıca eklemeniz gerekir.", en: "Guix ships free software only; non-free firmware or drivers require enabling the nongnu channel separately." }
      };
    }

    if (key === "slackpkg") {
      row("Depo güncelleme", "Update package list", "sudo slackpkg update", "Paket listelerini indirir.", "Downloads package lists.");
      row("Tam yükseltme", "Full upgrade", "sudo slackpkg install-new && sudo slackpkg upgrade-all", "Yeni paketleri ve güncellemeleri kurar; .new dosyalarını elle birleştirin.", "Installs new packages and updates; merge .new files manually.");
      row("Paket kurma", "Install a package", "sudo slackpkg install <paket>", "Resmî depodan paket kurar.", "Installs a package from the official repository.");
      row("Arama", "Search", "slackpkg search <terim>", "Paket arar.", "Searches for packages.");
      row("Kaldırma", "Remove", "sudo slackpkg remove <paket>", "Paketi kaldırır.", "Removes the package.");
      row("Temizlik", "Clean up", "sudo slackpkg clean-system", "Resmî olmayan paketleri listeden çıkarır.", "Lists non-official packages for removal.");
      return {
        name: "Slackpkg",
        intro: { tr: "Slackware geleneksel olarak paketleri kaynaktan derler; Slackpkg resmî depolardan ikili paket kurulumu ve güncellemesi sağlar. Topluluk paketleri için slackbuilds.org betikleri kullanılır.", en: "Slackware traditionally builds packages from source; Slackpkg installs and upgrades official binary packages. Community packages come from slackbuilds.org scripts." },
        rows: rows,
        tip: { tr: "Yükseltme sonrası .new uzantılı yapılandırma dosyalarını eski dosyalarla karşılaştırıp birleştirmeyi unutmayın.", en: "After upgrades, merge .new configuration files with your existing ones instead of ignoring them." }
      };
    }

    if (key === "eopkg") {
      row("Güncelleme", "Update", "sudo eopkg upgrade", "Tüm paketleri yükseltir.", "Upgrades all packages.");
      row("Paket kurma", "Install a package", "sudo eopkg install <paket>", "Paket kurar.", "Installs a package.");
      row("Arama", "Search", "eopkg search <terim>", "Depolarda arar.", "Searches repositories.");
      row("Kaldırma", "Remove", "sudo eopkg remove <paket>", "Paketi kaldırır.", "Removes the package.");
      row("Artık paketler", "Orphaned packages", "sudo eopkg remove-orphans", "Artık gerekmeyen bağımlılıkları temizler.", "Removes unneeded dependencies.");
      row("Depolar", "Repositories", "sudo eopkg list-repo", "Etkin depoları listeler.", "Lists enabled repositories.");
      return {
        name: "eopkg",
        intro: { tr: "eopkg, Solus'un paket yöneticisidir. Solus bağımsız ve yuvarlanan bir dağıtımdır; güncellemeleri düzenli olarak uygulayın.", en: "eopkg is Solus's package manager. Solus is an independent rolling distribution; apply updates regularly." },
        rows: rows,
        tip: { tr: "Paketleri temiz tutmak için eopkg check ve eopkg remove-orphans komutlarını ara sıra çalıştırın.", en: "Run eopkg check and eopkg remove-orphans occasionally to keep the system clean." }
      };
    }

    if (key === "swupd") {
      row("Güncelleme", "Update", "sudo swupd update", "Sistemi son sürüme yükseltir.", "Updates the system to the latest release.");
      row("Bundle ekleme", "Add a bundle", "sudo swupd bundle-add <bundle>", "Paket yerine bundle kurar (ör. desktop, devtools).", "Installs bundles rather than individual packages (e.g. desktop, devtools).");
      row("Bundle listesi", "List bundles", "swupd bundle-list", "Kurulu bundle'ları gösterir.", "Lists installed bundles.");
      row("Arama", "Search", "swupd search-file <dosya>", "Dosyanın hangi bundle'da olduğunu bulur.", "Finds which bundle provides a file.");
      row("Kaldırma", "Remove a bundle", "sudo swupd bundle-remove <bundle>", "Bundle'ı kaldırır.", "Removes a bundle.");
      row("Temizlik", "Clean up", "sudo swupd clean", "İndirilen içerik önbelleğini temizler.", "Cleans the downloaded content cache.");
      return {
        name: "swupd",
        intro: { tr: "swupd, Clear Linux OS'un bundle tabanlı yöneticisidir. Paketler tek tek değil, işlevsel gruplar (bundle) halinde kurulur. Proje arşivlendiği için yeni kurulumlarda güncel belgeleri ve imajları kontrol edin.", en: "swupd is Clear Linux OS's bundle-based manager. Software is installed in functional groups called bundles rather than as individual packages. The project is archived, so check current images and documentation before a new install." },
        rows: rows,
        tip: { tr: "Masaüstü kurulumunda desktop bundle'ı ve istediğiniz masaüstü uygulamalarını ayrıca eklemeniz gerekir.", en: "For desktop use, add the desktop bundle and your chosen desktop applications separately." }
      };
    }

    if (key === "ostree") {
      row("Güncelleme", "Update", "rpm-ostree upgrade", "Yeni imajı indirir; yeniden başlatmada etkinleşir.", "Downloads the new image; it activates on reboot.");
      row("Hızlı güncelleme", "Quick update", "ujust update", "Bluefin, Aurora ve Bazzite'ta güncellemeyi tek komutla başlatır.", "Starts the update with one command on Bluefin, Aurora and Bazzite.");
      row("Katman ekleme", "Layer a package", "rpm-ostree install <paket>", "Paketi kök imaja ekler; yeniden başlatma gerekir.", "Adds the package to the root image; a reboot is required.");
      row("Katmanları sıfırlama", "Reset layers", "rpm-ostree reset", "Tüm ek katmanları kaldırır ve temel imaja döner.", "Removes all layered packages and returns to the base image.");
      row("Flatpak uygulama", "Flatpak app", "flatpak install flathub <uygulama>", "Günlük uygulamalar için önerilen yöntemdir.", "The recommended way to install everyday applications.");
      row("Konteyner", "Container", "distrobox create -n <ad> -i <imaj>", "Farklı bir dağıtımın araçlarını konteynerde çalıştırır.", "Runs another distribution's tools in a container.");
      return {
        name: "rpm-ostree",
        intro: { tr: "Bu sistem imaja dayalıdır (rpm-ostree). Kök dosya sistemi büyük ölçüde salt okunurdur; uygulamalar tercihen Flatpak, komut satırı araçları Distrobox veya Toolbox içinde kullanılır. Katman eklemek yeniden başlatma gerektirir.", en: "This system is image-based (rpm-ostree). The root filesystem is largely read-only; applications should come from Flatpak, and command-line tools from Distrobox or Toolbox. Layering packages requires a reboot." },
        rows: rows,
        tip: { tr: "rpm-ostree status ile mevcut ve önceki imajları görebilir, sorun durumunda önyükleme menüsünden önceki sürüme dönebilirsiniz.", en: "Use rpm-ostree status to view current and previous images; from the boot menu you can roll back to the previous deployment if something breaks." }
      };
    }

    if (key === "apx") {
      row("Güncelleme", "Update", "apx update", "Konteyner tabanlı paket ortamını günceller.", "Updates the container-based package environment.");
      row("Paket kurma", "Install a package", "apx install <paket>", "Paketi yalıtılmış ortamda kurar ve menüye kısayol ekler.", "Installs the package in an isolated environment and exports a launcher.");
      row("Sistem paketi", "System package", "sudo apx install --system <paket>", "Paketi sistem genelinde kullanılabilir hale getirir.", "Makes the package available system-wide.");
      row("Kaldırma", "Remove", "apx remove <paket>", "Paketi kaldırır.", "Removes the package.");
      row("Konteyner kabuğu", "Container shell", "apx run <komut>", "Komutu apx ortamında çalıştırır.", "Runs a command inside the apx environment.");
      row("Flatpak", "Flatpak", "flatpak install flathub <uygulama>", "Grafik uygulamalar için önerilen yöntemdir.", "The recommended way for graphical applications.");
      return {
        name: "apx",
        intro: { tr: "Vanilla OS'ta ana sistem atomik olarak korunur; uygulamalar apx ile konteynerlerde veya Flatpak ile kurulur. Bu yaklaşım sistemi bozmadan deneme yapmayı kolaylaştırır.", en: "On Vanilla OS the core system is protected atomically; applications are installed in containers via apx or as Flatpaks. This makes it hard to break the base system." },
        rows: rows,
        tip: { tr: "Kurduğunuz apx paketleri sistem güncellemelerinden bağımsız yaşar; gereksiz olanları apx remove ile kaldırın.", en: "apx packages live independently from system updates; remove ones you no longer need with apx remove." }
      };
    }

    if (key === "tails") {
      row("Güncelleme", "Update", "sudo apt update && sudo apt upgrade", "Tails Updater açık değilse oturum içinde paketleri güncelleyebilirsiniz.", "If Tails Updater is not active, you can update packages inside the session.");
      row("Paket kurma", "Install a package", "sudo apt install <paket>", "Kurulan paketler yalnızca bu oturumda kalır.", "Installed packages only last for this session.");
      row("Arama", "Search", "apt search <terim>", "Depolarda arar.", "Searches repositories.");
      row("Kaldırma", "Remove", "sudo apt remove <paket>", "Paketi kaldırır.", "Removes the package.");
      row("Kalıcılık", "Persistence", "Tails Persistence", "Kalıcı Depolama ve Additional Software özelliklerini Tails Welcome Screen'den açın.", "Enable Persistent Storage and Additional Software from the Tails Welcome Screen.");
      return {
        name: "APT (Tails)",
        intro: { tr: "Tails kök dosya sistemi geçicidir. Kurduğunuz ek paketler, Kalıcı Depolama etkinleştirilip Additional Software ile eklenmedikçe oturum kapanınca silinir.", en: "The Tails root filesystem is amnesic. Packages you install are removed when the session ends unless Persistent Storage is enabled and the package is added through Additional Software." },
        rows: rows,
        tip: { tr: "Güvenlik güncellemeleri için Tails Updater'ı düzenli çalıştırın; büyük sürüm yükseltmeleri yeni bir USB imajıyla yapılır.", en: "Run Tails Updater regularly for security updates; major upgrades are delivered through a fresh USB image." }
      };
    }

    if (key === "steam") {
      row("Güncelleme", "Update", "Steam > Settings > System > Check for Updates", "Sistem güncellemeleri Ayarlar penceresinden yönetilir.", "System updates are managed from the Settings window.");
      row("Flatpak uygulama", "Flatpak app", "flatpak install flathub <uygulama>", "Masaüstü modunda uygulamalar Discover mağazasından veya Flatpak ile kurulur.", "In Desktop Mode applications are installed from Discover or with Flatpak.");
      row("Salt okunur kök", "Read-only root", "sudo steamos-readonly status", "Kök dosya sisteminin durumunu gösterir; normalde salt okunurdur.", "Shows the root filesystem status; it is read-only by default.");
      row("Geliştirici modu", "Developer mode", "sudo steamos-readonly disable", "Yalnızca gelişmiş kullanıcılar için; güncellemelerde sıfırlanır.", "For advanced users only; changes are reset by updates.");
      row("Konteyner", "Container", "distrobox create -n <ad> -i <imaj>", "Masaüstü modunda ek araçlar için konteyner kullanın.", "Use containers for extra tools in Desktop Mode.");
      return {
        name: { tr: "SteamOS araçları", en: "SteamOS tools" },
        intro: { tr: "SteamOS'ta kök dosya sistemi salt okunurdur ve A/B imajlarıyla güncellenir. Günlük kullanımda uygulamalar Flatpak (Discover), oyunlar Steam kütüphanesi üzerinden yönetilir.", en: "SteamOS uses a read-only root filesystem updated through A/B images. In everyday use applications are managed with Flatpak (Discover) and games through the Steam library." },
        rows: rows,
        tip: { tr: "Kök dosya sistemini değiştirmek yerine Flatpak ve Distrobox kullanın; aksi halde güncellemeler yaptığınız değişiklikleri geri alır.", en: "Prefer Flatpak and Distrobox over modifying the root filesystem; otherwise updates will overwrite your changes." }
      };
    }

    if (key === "qubes") {
      row("dom0 güncelleme", "Update dom0", "sudo qubes-dom0-update", "Yönetim alanını (dom0) günceller.", "Updates the administrative domain (dom0).");
      row("Şablon kurma", "Install a template", "qvm-template install <şablon>", "Yeni bir uygulama VM şablonu indirir.", "Downloads a new application VM template.");
      row("Şablon güncelleme", "Update templates", "Qubes Updater", "Şablonları güncelleyin; bağlı tüm VM'ler bundan yararlanır.", "Update templates; all VMs based on them benefit.");
      row("Şablonda paket", "Package in template", "qvm-run -u root <şablon> xterm", "Paketi şablonun terminalinde dnf veya apt ile kurun.", "Install packages with dnf or apt in the template's terminal.");
      row("VM listesi", "List VMs", "qvm-ls", "Tüm VM'leri ve durumlarını gösterir.", "Lists all VMs and their states.");
      row("Servis VM", "Service VM", "qvm-service <vm> <servis> on", "Bir VM'de servisi etkinleştirir.", "Enables a service in a VM.");
      return {
        name: { tr: "Qubes araçları", en: "Qubes tools" },
        intro: { tr: "Qubes'ta kurulumlar dom0'da değil, şablon ve AppVM'lerde yapılır. Fedora tabanlı şablonlarda dnf, Debian tabanlı şablonda apt kullanılır; şablon güncellenince ona bağlı tüm VM'ler güncellenir.", en: "On Qubes, software is installed in templates and AppVMs rather than in dom0. Fedora templates use dnf and Debian templates use apt; updating a template updates every VM based on it." },
        rows: rows,
        tip: { tr: "dom0'a yalnızca zorunlu durumlarda paket kurun; günlük uygulamaları şablonlarda tutmak güvenlik sınırını korur.", en: "Install packages in dom0 only when strictly necessary; keeping everyday apps in templates preserves the security boundary." }
      };
    }

    if (key === "ppm") {
      row("Güncelleme", "Update", "Puppy Package Manager > Configure > Update", "Depo paket listesini günceller.", "Refreshes repository package lists.");
      row("Paket kurma", "Install a package", "Puppy Package Manager > Install", "Depodan paket seçip kurun.", "Choose and install a package from the repositories.");
      row("Arama", "Search", "Puppy Package Manager > Search", "Paket adına göre arayın.", "Search by package name.");
      row("Kaldırma", "Remove", "Puppy Package Manager > Uninstall", "Kurulu paketi kaldırın.", "Remove an installed package.");
      row("SFS modülü", "SFS module", "SFS-Load on-the-fly", "Ek yazılım gruplarını sfs modülü olarak yükleyin.", "Load extra software groups as sfs modules.");
      return {
        name: "Puppy Package Manager",
        intro: { tr: "Puppy Linux'ta paketler Puppy Package Manager (PPM) ile kurulur. Uygulama menüsündeki Setup bölümünden PPM'i açabilirsiniz; kurulumlar genellikle save dosyanıza yazılır.", en: "On Puppy Linux packages are installed with Puppy Package Manager (PPM). Open PPM from the Setup menu; installs are usually saved into your save file." },
        rows: rows,
        tip: { tr: "Frugal kurulumda değişiklikler pupsave dosyasında tutulur; yeterli alan ayırdığınızdan emin olun.", en: "In a frugal install changes live in the pupsave file; make sure it has enough space." }
      };
    }

    if (key === "bedrock") {
      row("Katman listesi", "List strata", "brl list", "Kurulu tüm katmanları gösterir.", "Lists all installed strata.");
      row("Katman ekleme", "Fetch a stratum", "sudo brl fetch <katman>", "Örneğin debian, arch veya void katmanı indirir.", "For example fetches the debian, arch or void stratum.");
      row("Katman kaldırma", "Remove a stratum", "sudo brl remove <katman>", "Katmanı kaldırır.", "Removes the stratum.");
      row("Katmanda komut", "Run a command in a stratum", "sudo strat <katman> <komut>", "Komutu ilgili katmanın paket yöneticisiyle çalıştırır.", "Runs a command using that stratum's package manager.");
      row("Varsayılan katman", "Default stratum", "brl status", "Varsayılan sağlayıcıları ve durumu gösterir.", "Shows default providers and status.");
      row("Yeniden başlatma", "Restart", "sudo brl refresh", "Katmanları ve sağlayıcıları yeniler.", "Refreshes strata and providers.");
      return {
        name: "Bedrock",
        intro: { tr: "Bedrock'ta her katman (strata) kendi paket yöneticisini korur. Komutları brl ve strat ile ilgili katmanda çalıştırırsınız; böylece Arch, Debian, Void gibi dağıtımların depolarını aynı sistemde kullanabilirsiniz.", en: "On Bedrock each stratum keeps its own package manager. You run commands in a given stratum with brl and strat, letting you use repositories from Arch, Debian, Void and others on one system." },
        rows: rows,
        tip: { tr: "Çekirdek ve önyükleyiciyi yöneten ana katmanı değiştirmek risklidir; önce belgeleri okuyun.", en: "Changing the stratum that manages the kernel and bootloader is risky; read the documentation first." }
      };
    }

    row("Güncelleme", "Update", "sudo apt update && sudo apt upgrade", "", "");
    return {
      name: "APT",
      intro: { tr: "APT, .deb paketleri ve depolar üzerinden çalışır. Kurulumdan sonra ilk iş paket listesini güncelleyip sistemi yükseltmektir.", en: "APT works with .deb packages and repositories. After installation, refresh the package list and upgrade the system first." },
      rows: rows,
      tip: { tr: "Komutları sudo ile çalıştırın.", en: "Run the commands with sudo." }
    };
  }

  var INSTALLER_STEPS = {
    calamares: [
      ["USB'den açılan canlı masaüstünde ağ bağlantınızı kontrol edin ve masaüstündeki kurulum kısayolunu (Install / Yükle) çalıştırın.", "On the live desktop booted from USB, check your network connection and launch the installer shortcut (Install)."],
      ["İlk ekranda dili, saat dilimini ve klavye düzenini seçin. Türkçe klavye için Türkçe Q düzenini tercih edin.", "Choose language, timezone and keyboard layout. Use the Turkish Q layout for a Turkish keyboard."],
      ["Bölümlendirme ekranında temiz kurulum için 'Diski sil ve kur' seçeneğini, mevcut işletim sistemini koruyacaksanız 'Yanına kur' veya 'Manuel bölümlendirme' seçeneğini kullanın.", "On the partitioning screen choose 'Erase disk and install' for a clean install, or 'Install alongside' / 'Manual partitioning' to keep an existing operating system."],
      ["UEFI sistemlerde EFI Sistem Bölümü'nün (ESP) FAT32 olarak /boot/efi'ye bağlı kalmasını sağlayın; BIOS/Legacy sistemlerde GRUB'u hedef diskin başına yükleyin. Çift önyüklemede Windows'un EFI bölümünü biçimlendirmeyin.", "On UEFI systems keep the EFI System Partition (ESP) formatted FAT32 and mounted at /boot/efi; on BIOS/Legacy systems install GRUB to the start of the target disk. Never format Windows's EFI partition in a dual-boot setup."],
      ["Kullanıcı adı, bilgisayar adı ve güçlü bir parola girin; otomatik oturum açma isteğe bağlıdır.", "Enter your username, computer name and a strong password; automatic login is optional."],
      ["Özet ekranında hedef diski, dosya sistemini ve önyükleyici konumunu son kez kontrol edip kurulumu başlatın.", "Review the target disk, filesystem and bootloader location on the summary screen, then start the installation."],
      ["Kurulum tamamlanınca yeniden başlatın, USB belleği çıkarın ve sistemi sabit diskten açın.", "When installation finishes, reboot, remove the USB drive and boot from the internal disk."]
    ],
    ubuntu: [
      ["USB'den açılışta 'Try or Install Ubuntu' seçeneğini seçin; canlı masaüstünde 'Install Ubuntu' kısayolunu başlatın.", "Choose 'Try or Install Ubuntu' at boot and launch the 'Install Ubuntu' shortcut from the live desktop."],
      ["Kurulum dilini ve erişilebilirlik seçeneklerini belirleyin.", "Select the installation language and accessibility options."],
      ["Klavye düzeninizi seçin (Türkçe için Turkish / Türkçe Q).", "Choose your keyboard layout (Turkish Q for a Turkish keyboard)."],
      ["Ağ bağlantınızı seçin; güncellemeleri indirmek için internet bağlantısı önerilir.", "Select your network connection; internet access is recommended to download updates."],
      ["'Install third-party software for graphics and Wi-Fi hardware and additional media formats' seçeneğini işaretleyin; NVIDIA sürücüleri ve medya codec'leri bu adımda kurulur.", "Tick 'Install third-party software for graphics and Wi-Fi hardware and additional media formats'; NVIDIA drivers and media codecs are installed in this step."],
      ["Kurulum türünü seçin: temiz kurulum için 'Erase disk and install Ubuntu'; çift önyükleme veya özel düzen için 'Manual installation'. İsterseniz LVM ve tam disk şifrelemesini (LUKS) etkinleştirin.", "Choose the installation type: 'Erase disk and install Ubuntu' for a clean install, or 'Manual installation' for dual-boot or custom layouts. Enable LVM and full-disk encryption (LUKS) if you want."],
      ["Bölümlendirmede dosya sistemini (ext4 veya btrfs) ve varsa şifreleme parolasını belirleyin; mevcut Windows bölümlerini yalnızca silmek istiyorsanız biçimlendirin.", "Set the filesystem (ext4 or btrfs) and an encryption passphrase if applicable; only format existing Windows partitions if you intend to erase them."],
      ["Hesap ekranında adınızı, bilgisayar adını, kullanıcı adınızı ve parolanızı girin.", "On the account screen enter your name, computer name, username and password."],
      ["Saat dilimini seçin (Türkiye için Istanbul).", "Select your timezone (Istanbul for Türkiye)."],
      ["Özeti gözden geçirip kurulumu başlatın; tamamlanınca yeniden başlatın ve USB'yi çıkarın.", "Review the summary and start the installation; when it finishes reboot and remove the USB drive."]
    ],
    ubiquity: [
      ["Canlı masaüstünde 'Install ...' kısayolunu başlatın ve kurulum dilini seçin.", "Launch the 'Install ...' shortcut on the live desktop and choose the installation language."],
      ["Klavye düzenini belirleyin (Türkçe için Türkçe Q); isteğe bağlı olarak üçüncü taraf yazılımları ve güncellemeleri indirme kutusunu işaretleyin.", "Set the keyboard layout (Turkish Q for Turkish); optionally tick the box to download third-party software and updates."],
      ["Kurulum türü ekranında temiz kurulum için 'Diski sil ve ... kur' seçeneğini seçin. Çift önyükleme için 'Başka bir şey' (manuel) seçeneğini kullanın ve yalnızca ayırdığınız bölümleri biçimlendirin.", "On the installation type screen choose 'Erase disk and install ...' for a clean install. For dual-boot choose 'Something else' and format only the partitions you prepared."],
      ["Manuel bölümlendirmede mevcut EFI Sistem Bölümü'nü /boot/efi olarak bağlayın, kök bölümü / olarak atayın; takas için ayrı bölüm veya swap dosyası kullanabilirsiniz.", "In manual partitioning mount the existing EFI System Partition at /boot/efi and assign the root partition to /; use a separate swap partition or a swap file."],
      ["Önyükleyici diski olarak kurulacak sabit diski seçin; USB belleği önyükleyici hedefi yapmayın.", "Select the internal disk as the bootloader device; never target the USB drive."],
      ["Saat dilimini, kullanıcı bilgilerinizi ve parolanızı girin.", "Enter the timezone, your user details and password."],
      ["Kurulum bitince yeniden başlatın, USB'yi çıkarın ve sistemin sabit diskten açıldığını doğrulayın.", "When installation completes restart, remove the USB drive and verify that the system boots from the internal disk."]
    ],
    anaconda: [
      ["USB'den açılış menüsünde 'Install ...' seçeneğini seçin; isteğe bağlı olarak medyayı test edebilirsiniz.", "Choose 'Install ...' in the USB boot menu; you can optionally test the media first."],
      ["Dil ve klavye düzenini seçin.", "Select language and keyboard layout."],
      ["Kurulum hedefi ekranında hedef diski seçin. Otomatik bölümlendirme için 'Automatic', özel düzen ve LUKS şifreleme için 'Custom' veya 'Advanced Custom (Blivet-GUI)' seçeneğini kullanın.", "On the installation destination screen select the target disk. Use 'Automatic' for automatic partitioning, or 'Custom' / 'Advanced Custom (Blivet-GUI)' for custom layouts and LUKS encryption."],
      ["Yazılım seçimi ekranında istediğiniz ortamı seçin (Workstation, Server, Minimal Install veya KDE Plasma gibi).", "On software selection choose the environment you want (Workstation, Server, Minimal Install or KDE Plasma, for example)."],
      ["Ağ ve makine adı ekranında kablosuz ağa bağlanın ve bilgisayar adını girin.", "Connect to your network and set the computer name on the network and hostname screen."],
      ["Saat dilimini seçin (Türkiye için Istanbul) ve root parolası ile yönetici kullanıcı hesabını oluşturun.", "Select the timezone (Istanbul for Türkiye) and create a root password and an administrative user."],
      ["'Begin Installation' düğmesiyle kurulumu başlatın; tamamlanınca 'Reboot System' seçeneğini kullanın ve USB'yi çıkarın.", "Start the installation with 'Begin Installation'; when done choose 'Reboot System' and remove the USB drive."]
    ],
    agama: [
      ["USB'den açılan canlı ortamda 'Install ...' seçeneğini başlatın.", "Launch the 'Install ...' option in the live environment booted from USB."],
      ["Dil, klavye ve saat dilimini seçin.", "Choose language, keyboard and timezone."],
      ["Ürün ve masaüstü ortamını belirleyin (KDE Plasma, GNOME veya minimal kurulum).", "Select the product and desktop environment (KDE Plasma, GNOME or minimal installation)."],
      ["Depolama ekranında otomatik bölümlendirmeyi kabul edin ya da manuel düzenleyiciyle bölümleri kendiniz oluşturun. Btrfs + snapshot veya LUKS şifrelemeyi bu adımda etkinleştirebilirsiniz.", "On the storage screen accept automatic partitioning or create partitions manually. You can enable Btrfs with snapshots or LUKS encryption here."],
      ["Kullanıcı hesabı ve root parolasını belirleyin; ağ bağlantınızı kontrol edin.", "Set the user account and root password; check your network connection."],
      ["Özet ekranında tüm ayarları gözden geçirip kurulumu başlatın.", "Review all settings on the summary screen and start the installation."],
      ["Kurulum tamamlandığında yeniden başlatın ve USB belleği çıkarın.", "When installation finishes, reboot and remove the USB drive."]
    ],
    yast: [
      ["USB'den 'Installation' seçeneğiyle açın; açılış ekranında dil, klavye ve lisans sözleşmesini onaylayın.", "Boot with the 'Installation' option; confirm language, keyboard and the licence agreement."],
      ["Ağ ve çevrimiçi depo ekranında bağlantı varsa ek depoları etkinleştirin.", "On the network and online repositories screen enable extra repositories if connected."],
      ["Masaüstü seçiminde KDE Plasma veya GNOME seçin; istediğiniz ek paketleri işaretleyin.", "Choose KDE Plasma or GNOME and tick any additional packages you want."],
      ["Bölümlendirme ekranında önerilen yapıyı (Btrfs + snapshot) kabul edin veya Uzman bölümlendirici ile kendi düzeninizi oluşturun; LUKS şifrelemesini burada etkinleştirebilirsiniz.", "Accept the proposed layout (Btrfs with snapshots) or use the Expert Partitioner for a custom layout; you can enable LUKS encryption here."],
      ["Saat dilimi ve kullanıcı bilgilerini girin; root için ayrı parola belirleyin.", "Enter timezone and user details; set a separate root password."],
      ["Kurulum özetini kontrol edip onaylayın; dosyalar kopyalanırken işlemi kesintiye uğratmayın.", "Review and confirm the installation summary; do not interrupt while packages are being copied."],
      ["Kurulum bitince yeniden başlatın ve USB'yi çıkarın.", "When installation finishes reboot and remove the USB drive."]
    ],
    debian: [
      ["USB'den 'Graphical install' veya 'Install' seçeneğini seçin; canlı imaj kullanıyorsanız Calamares tabanlı kurucuyu başlatın.", "Choose 'Graphical install' or 'Install' at boot; with the live image launch the Calamares-based installer."],
      ["Dil, bölge ve klavye düzenini seçin (Türkçe için Türkçe Q).", "Select language, region and keyboard layout (Turkish Q for Turkish)."],
      ["Ağ yapılandırmasında kablolu bağlantıyı veya Wi-Fi ağını seçin; Wi-Fi aygıtınız için bellenim gerekebilir.", "In network configuration choose wired or Wi-Fi; your Wi-Fi adapter may need firmware."],
      ["Kök (root) parolasını ve kurulumda kullanıcı hesabınızı oluşturun.", "Set the root password and create your user account."],
      ["Disk bölümleme ekranında 'Rehberli - tüm diski kullan' veya 'Rehberli - en büyük boş alanı kullan' seçeneklerinden birini seçin. LUKS şifreli LVM veya manuel düzen için ilgili seçeneğe geçin.", "On partitioning choose 'Guided - use entire disk' or 'Guided - use the largest free space'. For LUKS-encrypted LVM or a manual layout, pick the matching option."],
      ["Yazılım seçimi ekranında masaüstü ortamını (GNOME, KDE, Xfce, Cinnamon, MATE), 'SSH sunucusu' ve 'Standart sistem araçları' seçeneklerini işaretleyin.", "On software selection tick the desktop environment (GNOME, KDE, Xfce, Cinnamon, MATE), 'SSH server' and 'standard system utilities'."],
      ["GRUB önyükleyicisini hedef diske kurun; UEFI sistemlerde EFI bölümü otomatik algılanır.", "Install GRUB to the target disk; on UEFI systems the EFI partition is detected automatically."],
      ["Kurulum tamamlanınca yeniden başlatın ve USB'yi çıkarın.", "When installation finishes reboot and remove the USB drive."]
    ],
    deepin: [
      ["USB'den açılış menüsünde uygun çekirdekli 'Install Deepin' seçeneğini seçin.", "Choose the 'Install Deepin' entry with a suitable kernel in the USB boot menu."],
      ["Dil, lisans ve gizlilik sözleşmesini onaylayın.", "Choose your language and accept the licence and privacy agreements."],
      ["Kurulum türünü seçin: temiz kurulum için 'Tam disk kurulumu', çift önyükleme veya özel boyutlar için 'Özel kurulum' ya da 'Manuel kurulum'.", "Choose the installation type: 'Full disk installation' for a clean install, or 'Custom' / 'Manual' for dual-boot or custom sizes."],
      ["Hedef diski ve bölümleri kontrol edin; manuel kurulumda EFI (yaklaşık 300 MB), swap (8 GB RAM altı için RAM kadar) ve / bölümlerini oluşturun.", "Check the target disk and partitions; in manual mode create EFI (about 300 MB), swap (equal to RAM below 8 GB) and / partitions."],
      ["Kullanıcı adı, bilgisayar adı ve parolayı belirleyin; saat dilimi ve klavye düzenini ayarlayın.", "Set username, computer name and password; configure timezone and keyboard layout."],
      ["Kurulumu başlatın ve tamamlanmasını bekleyin.", "Start the installation and wait for it to finish."],
      ["Yeniden başlatın, USB'yi çıkarın ve ilk açılış sihirbazını tamamlayın.", "Reboot, remove the USB drive and complete the first-boot wizard."]
    ],
    solus: [
      ["USB'den canlı masaüstünü başlatın ve 'Install System' kısayolunu açın.", "Boot the live desktop from USB and open the 'Install System' shortcut."],
      ["Kurulum dilini ve bölgenizi seçin; klavye düzenini doğrulayın.", "Select installation language and region; confirm the keyboard layout."],
      ["Ağ bağlantınızı seçin; Wi-Fi için ağı seçip parolayı girin.", "Select your network; for Wi-Fi choose the network and enter the password."],
      ["Ek codec'ler ve üçüncü taraf sürücüler kutusunu işaretleyin.", "Tick the box for extra codecs and third-party drivers."],
      ["Kurulum türünü seçin: 'Diski sil' veya 'Manuel bölümlendirme'. Çift önyükleme için boş alanı kullanın ve EFI bölümünü koruyun.", "Choose the installation type: 'Erase disk' or 'Manual partitioning'. For dual-boot use free space and keep the EFI partition."],
      ["Saat dilimi, klavye ve kullanıcı bilgilerini girin.", "Enter timezone, keyboard and user details."],
      ["Özeti kontrol edip kurulumu başlatın; bitince yeniden başlatın ve USB'yi çıkarın.", "Review the summary and install; when done reboot and remove the USB drive."]
    ],
    mx: [
      ["Canlı masaüstünde 'Install MX Linux' kısayolunu başlatın; açılmazsa terminalde sudo minstall komutunu çalıştırın.", "Launch the 'Install MX Linux' shortcut on the live desktop; if it does not open, run sudo minstall in a terminal."],
      ["Lisans ve klavye ekranını geçin; dil, klavye ve saat dilimini doğrulayın.", "Pass the licence and keyboard screen; confirm language, keyboard and timezone."],
      ["Kurulum türünde temiz kurulum için 'Normal Installation Using Entire Disk' seçeneğini seçin. Çift önyükleme veya özel düzen için 'Customize Disk Layout' seçeneğini kullanın.", "Choose 'Normal Installation Using Entire Disk' for a clean install. For dual-boot or custom layouts use 'Customize Disk Layout'."],
      ["Özel düzende kök (/) ve isterseniz /home ve swap bölümlerini atayın; mevcut EFI Sistem Bölümü'nü biçimlendirmeden /boot/efi olarak bağlayın.", "In the custom layout assign root (/) and optionally /home and swap; mount the existing EFI System Partition at /boot/efi without formatting."],
      ["GRUB'u hedef diske veya UEFI'de ESP bölümüne kurun; USB belleği hedef seçmeyin.", "Install GRUB to the target disk or the ESP on UEFI; never target the USB drive."],
      ["Kullanıcı adı, parola ve makine adını girin.", "Enter username, password and machine name."],
      ["Kurulumu tamamlayıp yeniden başlatın; USB'yi çıkarın. İlk açılışta MX Updater'ı çalıştırın.", "Finish installation and reboot; remove the USB drive. Run MX Updater on first boot."]
    ],
    vanilla: [
      ["USB'den açılan Vanilla OS canlı oturumunda kurulum uygulamasını başlatın.", "Launch the installer in the Vanilla OS live session booted from USB."],
      ["Dil, klavye ve saat dilimini seçin.", "Choose language, keyboard and timezone."],
      ["Disk bölümlendirmede temiz kurulum için diski silin veya manuel düzenleme yapın; çift önyüklemede EFI bölümünü koruyun.", "For a clean install erase the disk or configure partitions manually; in dual-boot keep the EFI partition."],
      ["Kullanıcı hesabı oluşturun ve parolanızı belirleyin.", "Create your user account and set a password."],
      ["Kurulumu onaylayın; sistem imajı yazılırken bekleyin.", "Confirm the installation and wait while the system image is written."],
      ["Yeniden başlatın ve ilk açılış sihirbazını (Vanilla Control Center) tamamlayın.", "Reboot and complete the first-boot wizard (Vanilla Control Center)."]
    ],
    antix: [
      ["USB'den açılış menüsünde varsayılan canlı seçeneği başlatın.", "Boot the default live entry from the USB menu."],
      ["Masaüstündeki installer kısayolunu veya menüdeki Install seçeneğini başlatın.", "Launch the installer shortcut on the desktop or the Install entry in the menu."],
      ["Disk bölümleme türünde otomatik kurulumu seçin ya da mevcut bölümleri kullanın; çift önyükleme için kök bölümünü atayın.", "Choose automatic installation or use existing partitions; for dual-boot assign the root partition."],
      ["Kök (root) ve kullanıcı hesapları için parola belirleyin; klavye ve saat dilimini ayarlayın.", "Set passwords for root and the user account; configure keyboard and timezone."],
      ["GRUB önyükleyicisini hedef diske kurun; UEFI'de ESP bölümünü seçin.", "Install GRUB to the target disk; on UEFI select the ESP."],
      ["Kurulumu tamamlayın, yeniden başlatın ve USB'yi çıkarın.", "Finish installation, reboot and remove the USB drive."]
    ],
    kodachi: [
      ["Kodachi'yi USB'den başlatın; canlı oturumda masaüstündeki Install_Kodachi_Offline kısayolunu çalıştırın. Kurucu güvenlik gereği ağı geçici olarak kapatabilir.", "Boot Kodachi from USB and run the Install_Kodachi_Offline shortcut on the live desktop. The installer may temporarily disconnect the network for security."],
      ["Dil ve klavye düzenini seçin.", "Choose language and keyboard layout."],
      ["Kablosuz ağ ekranında internet bağlantısını atlayabilirsiniz; çevrimdışı kurulum tercih edilir.", "You can skip the wireless screen; an offline installation is preferred."],
      ["Güncelleme ve ek yazılım seçeneklerini varsayılan olarak bırakın.", "Leave update and extra software options at their defaults."],
      ["Kurulum türünde 'Erase disk and install Linux' seçeneğini seçin ve 'Encrypt the new Linux installation for security' kutusunu işaretleyin.", "Choose 'Erase disk and install Linux' and tick 'Encrypt the new Linux installation for security'."],
      ["Şifreleme parolasını belirleyin; isteğe bağlı olarak boş disk alanının üzerine yazma seçeneğini işaretleyin.", "Set the encryption passphrase; optionally tick the option to overwrite empty disk space."],
      ["Kurulumu tamamlayın, yeniden başlatın ve USB'yi çıkarın. İlk açılışta şifreleme parolanızı girin.", "Finish installation, reboot and remove the USB drive. Enter your encryption passphrase on first boot."]
    ]
  };

  function baseInstallerSteps(kind) {
    return (INSTALLER_STEPS[kind] || []).map(function (item) {
      return { tr: item[0], en: item[1] };
    });
  }

  function buildPrep(distro, guide) {
    var blocks = [];
    blocks.push({
      type: "p",
      text: tt(
        "Kuruluma başlamadan önce verilerinizi yedekleyin ve hedef diski netleştirin. Yanlış diski seçmek kurulumun en sık geri dönüşü olmayan hatasıdır. Önemli dosyalarınızı harici bir diske veya güvenilir bir bulut hesabına kopyalayın; Windows'la çift önyükleme yapacaksanız BitLocker kurtarma anahtarınızı yazın.",
        "Back up your data and identify the target disk before you begin. Choosing the wrong disk is the most common irreversible mistake during installation. Copy important files to an external drive or a trusted cloud account, and write down your BitLocker recovery key if you plan to dual-boot with Windows."
      )
    });
    blocks.push({
      type: "p",
      text: tt(
        "Bu rehberde " + distro.name + " için seçilen yöntem: " + pick(guide.method) + ". Tahmini süre: " + pick(guide.time) + ". Önerilen disk alanı: " + pick(guide.disk) + ". Bellek gereksinimi: " + pick(guide.ram) + ".",
        "This guide uses the following method for " + distro.name + ": " + pick(guide.method) + ". Estimated time: " + pick(guide.time) + ". Recommended disk space: " + pick(guide.disk) + ". Memory requirement: " + pick(guide.ram) + "."
      )
    });

    var checks = [
      { tr: "Önemli dosyaların yedeği alındı ve hedef disk fiziksel olarak doğrulandı.", en: "Important files are backed up and the target disk has been physically identified." },
      guide.skipUsb
        ? { tr: "Kurulumun yapılacağı sanal makine, ikinci disk veya boş alan hazır.", en: "The virtual machine, second disk or free space for the installation is ready." }
        : { tr: "En az 8 GB kapasiteli bir USB bellek hazır (bazı imajlar 16 GB ister).", en: "An 8 GB or larger USB drive is ready (some images require 16 GB)." },
      { tr: "Kablolu internet bağlantısı ve güç adaptörü takılı; dizüstü bilgisayar şarjda.", en: "Wired internet and the power adapter are connected; the laptop is charging." },
      { tr: "BIOS/UEFI yazılımı güncel ve önyükleme modu (UEFI/BIOS) kurulumla uyumlu.", en: "Firmware is up to date and the boot mode (UEFI/BIOS) matches the planned installation." }
    ];
    if (guide.prep && guide.prep.length) {
      guide.prep.forEach(function (item) {
        checks.push(item);
      });
    }
    blocks.push({
      type: "checklist",
      items: checks.map(function (item) {
        return pick(item);
      })
    });
    blocks.push({
      type: "callout",
      tone: "info",
      title: tt("BIOS/UEFI ayarları (özet)", "BIOS/UEFI settings (summary)"),
      text: tt(
        "Kurulumdan önce BIOS/UEFI ayarlarında önyükleme modunu UEFI olarak sabitleyin, CSM/Legacy desteğini kapatın, disk denetleyicisini AHCI olarak bırakın ve aygıtın Secure Boot durumunu aşağıdaki nota göre ayarlayın. Bu adımların ayrıntılı anlatımı için sitedeki BIOS/UEFI rehberine bakın. " + pick(guide.secureBoot),
        "In BIOS/UEFI settings set the boot mode to UEFI, disable CSM/Legacy support, keep the disk controller in AHCI mode and configure Secure Boot according to the note below. For a step-by-step walkthrough, see the BIOS/UEFI guide on this site. " + pick(guide.secureBoot)
      )
    });
    blocks.push({
      type: "links",
      title: tt("Ayrıntılı ön hazırlık rehberleri", "Detailed preparation guides"),
      items: [
        { label: tt("BIOS/UEFI ayarları ve Secure Boot rehberi", "BIOS/UEFI settings and Secure Boot guide"), href: articleHref(SITE_GUIDES.bios), text: tt("Önyükleme sırası, TPM, sanallaştırma ve Secure Boot hakkında adım adım anlatım.", "Step-by-step guidance on boot order, TPM, virtualisation and Secure Boot.") },
        { label: tt("Linux kurulumuna detaylı başlangıç", "A detailed guide to installing Linux"), href: articleHref(SITE_GUIDES.install), text: tt("USB yazıcıları, ISO doğrulama, disk adları ve ilk açılış sorunları.", "USB writers, ISO verification, disk names and first-boot problems.") }
      ]
    });
    return { id: "hazirlik", icon: "shield-check", title: tt("Kurulumdan önce hazırlık", "Preparation before installation"), blocks: blocks };
  }

  function isoExampleName(name) {
    if (!name) return "dosya.iso";
    if (name.indexOf("*") === -1) return name;
    var match = /(\.[a-z0-9]+)$/i.exec(name);
    return "dosya" + (match ? match[1] : ".iso");
  }

  function buildDownload(distro, guide) {
    var iso = guide.iso || {};
    var isoName = iso.name || "";
    var blocks = [];
    blocks.push({
      type: "p",
      text: tt(
        "İmajı yalnızca resmî indirme sayfasından alın. Bu rehber" + (isoName ? " " + isoName + " dosyasını" : " indirdiğiniz imajı") + " esas alır. Üçüncü taraf sitelerden gelen imajları kullanmayın; sürüm numarası ve mimariyi (amd64/x86_64) indirmeden önce doğrulayın.",
        "Download the image only from the official download page. This guide assumes " + (isoName || "the image you downloaded") + ". Do not use images from third-party sites, and verify the release number and architecture (amd64/x86_64) before downloading."
      )
    });
    var target = isoExampleName(isoName);
    blocks.push({
      type: "code",
      label: tt("İndirilen dosyanın bütünlük doğrulaması", "Integrity check of the downloaded file"),
      text: "cd ~/Downloads\nsha256sum " + target + (iso.gpg ? "\ngpg --verify " + target + ".sig " + target : ""),
      note: tt(
        "Çıkan özeti resmî indirme sayfasındaki veya imza dosyasındaki SHA-256 değeriyle karşılaştırın. Değerler eşleşmiyorsa dosyayı yeniden indirin; bozuk bir imaj kurulumda hata verir.",
        "Compare the output with the SHA-256 value on the official download page or signature file. If they differ, download the file again; a corrupted image causes installation failures."
      )
    });
    if (iso.verify) {
      blocks.push({ type: "p", text: pick(iso.verify) });
    }
    blocks.push({
      type: "callout",
      tone: "warn",
      title: tt("İmajı doğrulamadan USB'ye yazmayın", "Do not write the image to USB without verifying it"),
      text: tt(
        "Eksik indirilmiş veya değiştirilmiş bir imaj, kurulumun yarıda kalmasına ya da güvenlik açığına yol açabilir. Resmî imza doğrulaması yapabiliyorsanız mutlaka yapın.",
        "A truncated or tampered image can abort the installation or introduce a security risk. Always verify the official signature when one is available."
      )
    });
    var items = [];
    if (iso.page) {
      items.push({ label: tt("Resmî indirme sayfası", "Official download page"), href: iso.page, external: true, text: tt("Güncel sürümü ve imza dosyalarını buradan indirin.", "Download the current release and signature files here.") });
    }
    if (iso.checksums) {
      items.push({ label: tt("Kontrol toplamları ve imzalar", "Checksums and signatures"), href: iso.checksums, external: true, text: tt("SHA-256 ve GPG dosyalarının resmî kaynağı.", "Official source for SHA-256 and GPG files.") });
    }
    items.push({ label: tt("Kurulum rehberi: USB, disk ve ilk açılış", "Installation guide: USB, disk and first boot"), href: articleHref(SITE_GUIDES.install), text: tt("Kurulum öncesi tüm ayrıntılar için sitedeki uzun rehber.", "The long-form site guide for every pre-installation detail.") });
    blocks.push({ type: "links", title: tt("Resmî bağlantılar", "Official links"), items: items });
    return { id: "indirme", icon: "download", title: tt("İndirme ve doğrulama", "Download and verification"), blocks: blocks };
  }

  function buildUsb(distro, guide) {
    var iso = guide.iso || {};
    var isoName = isoExampleName(iso.name || "");
    var bootText = tt(
      "Bilgisayarı USB'den başlatmak için açılışta üreticiye göre F12, F11, F10, Esc veya Del tuşlarıyla önyükleme menüsünü açın ve USB sürücüyü seçin. UEFI yazılımlı sistemlerde menüdeki UEFI seçeneğini tercih edin.",
      "To boot from USB, open the boot menu with F12, F11, F10, Esc or Del depending on the vendor and choose the USB drive. On UEFI firmware prefer the entry marked UEFI."
    );
    if (guide.boot) bootText += " " + pick(guide.boot);
    return {
      id: "usb",
      icon: "hard-drive",
      title: tt("USB kurulum medyası hazırlama", "Creating the USB installation media"),
      blocks: [
        {
          type: "p",
          text: tt(
            "8 GB veya daha büyük bir USB bellek kullanın; içindeki tüm veriler silinecek. Windows'ta Rufus veya balenaEtcher, Linux'ta dd ya da Ventoy kullanabilirsiniz. Ventoy, USB'yi yeniden biçimlendirmeden birden fazla ISO taşımanızı sağlar.",
            "Use an 8 GB or larger USB drive; all data on it will be erased. On Windows use Rufus or balenaEtcher; on Linux use dd or Ventoy. Ventoy lets you keep multiple ISOs on one USB drive without reformatting."
          )
        },
        {
          type: "code",
          label: tt("Terminal (Linux/macOS, dd ile yazma)", "Terminal (Linux/macOS, writing with dd)"),
          text: "lsblk -o NAME,SIZE,MODEL,TRAN\nsudo dd if=~/Downloads/" + isoName + " of=/dev/sdX bs=4M status=progress oflag=sync conv=fsync",
          note: tt(
            "Komuttaki dosya adını ve /dev/sdX değerini kendi sisteminize göre değiştirin. Windows'ta Rufus'ta 'DD modu'nu seçin; macOS'ta diskutil list çıktısındaki /dev/diskN cihazını kullanın.",
            "Replace the file name and /dev/sdX in the command with your own values. On Windows choose 'DD mode' in Rufus; on macOS use the /dev/diskN device from diskutil list."
          )
        },
        {
          type: "callout",
          tone: "warn",
          title: tt("Hedef diski iki kez kontrol edin", "Double-check the target device"),
          text: tt(
            "dd komutunda /dev/sdX USB diskin tamamıdır; /dev/sda1 gibi bölüm numarası yazarsanız yazma başarısız olur, yanlış diski yazarsanız o diskin tüm verisi silinir. Komutu çalıştırmadan önce lsblk çıktısında boyut ve modeli doğrulayın.",
            "In the dd command /dev/sdX is the whole USB disk; adding a partition number such as /dev/sda1 will fail, and choosing the wrong disk destroys all data on it. Confirm the size and model in the lsblk output before running the command."
          )
        },
        { type: "p", text: bootText },
        {
          type: "links",
          title: tt("USB yazma araçları ve ayrıntılar", "USB writing tools and details"),
          items: [
            { label: tt("Ventoy, Rufus, balenaEtcher ve dd karşılaştırması", "Ventoy, Rufus, balenaEtcher and dd compared"), href: articleHref(SITE_GUIDES.install), text: tt("Hangi aracı ne zaman kullanacağınızı ve Secure Boot notlarını okuyun.", "Read when to use which tool and the Secure Boot notes.") }
          ]
        }
      ]
    };
  }

  function buildInstaller(distro, guide) {
    var info = guide.installer;
    if (!info || !info.kind || info.kind === "none") return null;
    var steps = baseInstallerSteps(info.kind);
    if (info.replaceSteps && info.replaceSteps.length) steps = [];
    if (info.extra && info.extra.length) {
      info.extra.forEach(function (item) {
        steps.push(item);
      });
    }
    var intro = info.intro
      ? pick(info.intro)
      : tt(
          distro.name + " kurulumunu aşağıdaki adımlarla tamamlayabilirsiniz. Her adımda hedef diski ve seçenekleri kontrol edin.",
          "You can complete the " + distro.name + " installation with the steps below. Verify the target disk and options at every step."
        );
    var blocks = [];
    if (info.before && info.before.length) {
      info.before.forEach(function (block) {
        blocks.push(block);
      });
    }
    blocks.push({ type: "p", text: intro });
    if (steps.length) blocks.push({ type: "steps", items: steps });
    if (info.blocks && info.blocks.length) {
      info.blocks.forEach(function (block) {
        blocks.push(block);
      });
    }
    return {
      id: info.id || "kurulum",
      icon: info.icon || "download",
      title: info.title || tt("Kurulum adımları", "Installation steps"),
      blocks: blocks
    };
  }

  function buildDrivers(distro, guide) {
    var info = guide.drivers;
    if (!info) return null;
    var blocks = [];
    if (info.intro) blocks.push({ type: "p", text: pick(info.intro) });
    (info.rows || []).forEach(function (row) {
      if (row.cmd) {
        var block = { type: "code", label: pick(row.label), text: row.cmd };
        if (row.note) block.note = pick(row.note);
        blocks.push(block);
      } else if (row.text) {
        blocks.push({ type: "p", text: pick(row.label) + ": " + pick(row.text) });
      }
    });
    (info.blocks || []).forEach(function (block) {
      blocks.push(block);
    });
    blocks.push({
      type: "links",
      title: tt("Sürücü sorun giderme", "Driver troubleshooting"),
      items: [
        { label: tt("Linux donanım sürücüleri ve sorun giderme rehberi", "Linux hardware drivers and troubleshooting guide"), href: articleHref(SITE_GUIDES.drivers), text: tt("NVIDIA, Wi-Fi, ses ve yazıcı sorunları için ayrıntılı adımlar.", "Detailed steps for NVIDIA, Wi-Fi, audio and printer problems.") }
      ]
    });
    return { id: "suruculer", icon: "cpu", title: tt("Sürücüler ve donanım", "Drivers and hardware"), blocks: blocks };
  }

  function buildDesktop(distro, guide) {
    var info = guide.desktop;
    if (!info) return null;
    var blocks = [];
    if (info.intro) blocks.push({ type: "p", text: pick(info.intro) });
    (info.rows || []).forEach(function (row) {
      if (row.cmd) {
        var block = { type: "code", label: pick(row.label), text: row.cmd };
        if (row.note) block.note = pick(row.note);
        blocks.push(block);
      } else if (row.text) {
        blocks.push({ type: "p", text: pick(row.label) + ": " + pick(row.text) });
      }
    });
    (info.blocks || []).forEach(function (block) {
      blocks.push(block);
    });
    return { id: "masaustu", icon: "monitor", title: tt("Masaüstü ortamları", "Desktop environments"), blocks: blocks };
  }

  function buildPackages(distro, guide) {
    var data = pkgData(guide.pkg || "apt");
    var pkgName = pick(data.name);
    var blocks = [];
    blocks.push({ type: "p", text: pick(data.intro) });
    var rows = data.rows.map(function (row) {
      return [pick(row.label), row.cmd, row.note ? pick(row.note) : ""];
    });
    if (guide.pkgExtras && guide.pkgExtras.length) {
      guide.pkgExtras.forEach(function (row) {
        rows.push([pick(row.label), row.cmd, row.note ? pick(row.note) : ""]);
      });
    }
    blocks.push({
      type: "table",
      headers: tt(["İşlem", "Komut", "Not"], ["Task", "Command", "Note"]),
      rows: rows
    });
    if (data.tip) blocks.push({ type: "callout", tone: "tip", title: tt("İpucu", "Tip"), text: pick(data.tip) });
    blocks.push({
      type: "links",
      title: tt("Uygulama arama ve mağazalar", "App search and stores"),
      items: [
        { label: tt("PickFOSS uygulama araması", "PickFOSS app search"), href: searchHref(""), text: tt("Katalogdaki uygulamaların kurulum komutlarını ve açık kaynak alternatiflerini bulun.", "Find install commands and open-source alternatives for catalogue apps.") },
        { label: tt("Flatpak ve Flathub", "Flatpak and Flathub"), href: searchHref("flatpak"), text: tt("Dağıtımdan bağımsız uygulama paketlerini arayın.", "Search distribution-independent application packages.") }
      ]
    });
    return {
      id: "paketler",
      icon: "package",
      title: tt("Paket yöneticisi: " + pkgName, "Package manager: " + pkgName),
      blocks: blocks
    };
  }

  function canUseFlatpak(distro, guide) {
    if (guide.flatpak === false) return false;
    if (distro.id === "tails" || distro.id === "qubes" || distro.id === "whonix" || distro.id === "raspberry-pi-os") return false;
    return true;
  }

  function buildApps(distro, guide) {
    var list = (guide.apps || (distro.purposes.indexOf("server") !== -1 && distro.purposes.length === 1 ? SERVER_APPS : DEFAULT_APPS)).slice();
    var seen = {};
    var items = [];
    list.forEach(function (id) {
      if (!id || seen[id]) return;
      seen[id] = true;
      var app = LP.data.app(id);
      if (!app) return;
      var note = APP_NOTES[id];
      items.push({
        label: app.name,
        href: LP.routes.href("app", id, LP.i18n.lang),
        text: note ? pick(note) : pick(app.summary)
      });
    });
    if (guide.appsExtra && guide.appsExtra.length) {
      guide.appsExtra.forEach(function (item) {
        items.push(item);
      });
    }
    var blocks = [
      {
        type: "p",
        text: tt(
          "Kurulumdan sonra ihtiyacınız olan uygulamaları PickFOSS kataloğundan seçebilirsiniz. Aşağıdaki bağlantılar uygulama sayfalarına, dağıtımınıza uygun kurulum komutlarına ve açık kaynak alternatiflerine götürür.",
          "After installation you can pick the applications you need from the PickFOSS catalogue. The links below open app pages with distribution-specific install commands and open-source alternatives."
        )
      }
    ];
    if (items.length) {
      blocks.push({ type: "links", title: tt("Bu kurulum için önerilen uygulamalar", "Recommended apps for this installation"), items: items });
    }
    var ctaActions = [
      { label: tt("Uygulama ara", "Search apps"), href: searchHref(""), kind: "primary", icon: "search" },
      { label: tt("Uygulama kataloğu", "App catalogue"), href: href("categories"), kind: "secondary", icon: "grid-2x2" }
    ];
    blocks.push({
      type: "cta",
      title: tt("Kurulumdan sonra ne kuracağınıza karar verin", "Decide what to install after the setup"),
      text: tt(
        canUseFlatpak(distro, guide)
          ? "PickFOSS uygulama aramasında 1142'den fazla açık kaynak uygulamanın kurulum komutlarını ve Flathub karşılıklarını bulabilirsiniz. Flatpak kurulu değilse dağıtımınızın paket yöneticisiyle ekleyebilirsiniz."
          : "PickFOSS uygulama aramasında 1142'den fazla açık kaynak uygulamanın kurulum komutlarını ve açık kaynak alternatiflerini bulabilirsiniz.",
        canUseFlatpak(distro, guide)
          ? "PickFOSS app search lets you look up install commands and Flathub equivalents for more than 1142 open-source applications. If Flatpak is not installed, add it with your distribution's package manager."
          : "PickFOSS app search lets you look up install commands and open-source alternatives for more than 1142 open-source applications."
      ),
      actions: ctaActions
    });
    return { id: "uygulamalar", icon: "grid-2x2", title: tt("Uygulamalar ve uygulama araması", "Applications and app search"), blocks: blocks };
  }

  function buildPost(distro, guide) {
    var checks = [
      { tr: "Sistemi güncelleyin, çekirdek güncellendiyse yeniden başlatın.", en: "Update the system and reboot if the kernel was updated." },
      { tr: "Sürücüleri doğrulayın: Wi-Fi, ses, ekran kartı ve yazıcı çalışıyor mu?", en: "Verify drivers: do Wi-Fi, audio, graphics and printing work?" },
      { tr: "Güvenlik duvarını etkinleştirin ve yalnızca gereken portları açın.", en: "Enable the firewall and open only the ports you need." },
      { tr: "Kullanıcı verilerinizi yedekten geri yükleyin ve yedekleme planınızı kurun.", en: "Restore your data from backup and set up a backup routine." },
      { tr: "Türkçe kullanıyorsanız dil, klavye ve saat dilimi ayarlarını kontrol edin.", en: "If you use another language, check locale, keyboard and timezone settings." }
    ];
    if (guide.post && guide.post.length) {
      guide.post.forEach(function (item) {
        checks.push(item);
      });
    }
    return {
      id: "sonrasi",
      icon: "sparkles",
      title: tt("Kurulum sonrası kontrol listesi", "Post-install checklist"),
      blocks: [
        { type: "checklist", items: checks.map(function (item) { return pick(item); }) },
        { type: "callout", tone: "tip", title: tt("İlk 10 adım rehberi", "First 10 steps guide"), text: tt("Kodlayıcılar, Flatpak, yedekleme ve gizlilik adımlarını sitedeki kurulum sonrası rehberinde ayrıntılı bulabilirsiniz.", "Codecs, Flatpak, backups and privacy steps are covered in detail in the site's post-install guide.") },
        {
          type: "links",
          title: tt("Kurulum sonrası rehberler", "Post-install guides"),
          items: [
            { label: tt("Linux kurulumu sonrası ilk 10 adım", "After installing Linux: the first 10 steps"), href: articleHref(SITE_GUIDES.post), text: tt("Güncellemeler, sürücüler, Flatpak, terminal ve yedekleme.", "Updates, drivers, Flatpak, terminal basics and backups.") },
            { label: tt("Yedekleme ve veri kurtarma rehberi", "Backup and data recovery guide"), href: articleHref(SITE_GUIDES.backup), text: tt("3-2-1 kuralı ve güvenilir yedekleme araçları.", "The 3-2-1 rule and reliable backup tools.") },
            { label: tt("Gizlilik ve güvenlik rehberi", "Privacy and security guide"), href: articleHref(SITE_GUIDES.privacy), text: tt("Tarayıcı, şifreleme, VPN ve günlük güvenlik alışkanlıkları.", "Browsers, encryption, VPN and everyday security habits.") }
          ]
        }
      ]
    };
  }

  function buildProblems(distro, guide) {
    if (!guide.problems || !guide.problems.length) return null;
    var blocks = guide.problems.map(function (problem) {
      return { type: "callout", tone: "warn", title: pick(problem.title), text: pick(problem.text) };
    });
    blocks.push({
      type: "p",
      text: tt(
        "Sorun devam ederse ilk açılış günlüklerini okuyun: journalctl -b -p err veya dmesg | tail. Canlı USB'den açıp dosya sistemini kontrol etmek ve önyükleyiciyi yeniden kurmak da bir seçenektir.",
        "If the problem persists, read the boot logs first: journalctl -b -p err or dmesg | tail. Booting the live USB to check the filesystem and reinstall the bootloader is another option."
      )
    });
    return { id: "sorunlar", icon: "alert-circle", title: tt("Sık karşılaşılan sorunlar ve çözümleri", "Common problems and fixes"), blocks: blocks };
  }

  function buildRefs(distro, guide) {
    var items = [];
    items.push({ label: tt(distro.name + " dağıtım sayfası", distro.name + " distribution page"), href: href("distro", distro.id), text: tt("Paket yöneticisi, masaüstü ortamları, zorluk düzeyi ve özellikler.", "Package manager, desktop environments, ease rating and highlights.") });
    if (guide.docs && guide.docs.length) {
      guide.docs.forEach(function (doc) {
        items.push({ label: pick(doc.label), href: doc.href, external: true, text: doc.text ? pick(doc.text) : tt("Resmî kurulum belgesi.", "Official installation documentation.") });
      });
    }
    items.push({ label: tt("Linux dağıtımları karşılaştırması", "Linux distributions compared"), href: href("distros"), text: tt("60 dağıtımı filtreleyin ve karşılaştırın.", "Filter and compare 60 distributions.") });
    items.push({ label: tt("Linuxunu Seç", "Choose Your Linux"), href: href("chooser"), text: tt("Kullanım alışkanlıklarınıza göre en uygun dağıtımları bulun.", "Find the best distributions for your habits.") });
    items.push({ label: tt("BIOS/UEFI rehberi", "BIOS/UEFI guide"), href: articleHref(SITE_GUIDES.bios), text: tt("Önyükleme, Secure Boot ve üretici ayarları.", "Boot, Secure Boot and vendor settings.") });
    items.push({ label: tt("Linux kurulum rehberi", "Linux installation guide"), href: articleHref(SITE_GUIDES.install), text: tt("USB, ISO doğrulama, disk ve ilk açılış.", "USB, ISO verification, disks and first boot.") });
    if (distro.purposes.indexOf("gaming") !== -1) {
      items.push({ label: tt("Linux oyun rehberi", "Linux gaming guide"), href: articleHref(SITE_GUIDES.gaming), text: tt("Steam, Proton, Wine, Lutris ve performans araçları.", "Steam, Proton, Wine, Lutris and performance tools.") });
    }
    if (distro.purposes.indexOf("privacy") !== -1 || distro.purposes.indexOf("cybersecurity") !== -1) {
      items.push({ label: tt("Gizlilik ve güvenlik rehberi", "Privacy and security guide"), href: articleHref(SITE_GUIDES.privacy), text: tt("Tehdit modeli, şifreleme, VPN ve ağ güvenliği.", "Threat modelling, encryption, VPN and network security.") });
    }
    if (distro.purposes.indexOf("server") !== -1) {
      items.push({ label: tt("Güvenlik duvarı ve ağ temelleri", "Firewall and networking basics"), href: articleHref(SITE_GUIDES.firewall), text: tt("nftables, portlar ve sunucu sertleştirme.", "nftables, ports and server hardening.") });
    }
    return {
      id: "kaynaklar",
      icon: "book-open",
      title: tt("Kaynaklar ve ilgili rehberler", "References and related guides"),
      blocks: [
        { type: "links", title: tt("Bu sayfadan sonra", "What to read next"), items: items },
        {
          type: "cta",
          title: tt("Bir sonraki adım", "Your next step"),
          text: tt("Kurulumu tamamladıktan sonra uygulama aramasına göz atın veya cihazınız için başka bir dağıtımı değerlendirin.", "After completing the setup, explore app search or consider another distribution for your device."),
          actions: [
            { label: tt("Uygulama ara", "Search apps"), href: searchHref(""), kind: "primary", icon: "search" },
            { label: tt("Tüm dağıtımlar", "All distributions"), href: href("distros"), kind: "secondary", icon: "layers" }
          ]
        }
      ]
    };
  }

  function autoHighlights(distro, guide) {
    if (guide.highlights && guide.highlights.length) return guide.highlights;
    var pkgName = pick(pkgData(guide.pkg || "apt").name);
    return [
      { tr: "İndirme, imza doğrulama ve USB yazma adımları", en: "Download, signature verification and USB writing steps" },
      { tr: pick(guide.method) + " ile adım adım kurulum", en: "Step-by-step installation using " + pick(guide.method) },
      { tr: "Sürücüler, masaüstü ortamları ve " + pkgName + " komutları", en: "Drivers, desktop environments and " + pkgName + " commands" },
      { tr: "Kurulum sonrası kontrol listesi ve sorun giderme", en: "Post-install checklist and troubleshooting" }
    ];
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

  function buildGuide(distro, guide) {
    var sections = [];
    sections.push(buildPrep(distro, guide));
    sections.push(buildDownload(distro, guide));
    if (!guide.skipUsb) sections.push(buildUsb(distro, guide));
    var installer = buildInstaller(distro, guide);
    if (installer) sections.push(installer);
    (guide.sections || []).forEach(function (section) {
      sections.push(section);
    });
    var drivers = buildDrivers(distro, guide);
    if (drivers) sections.push(drivers);
    var desktop = buildDesktop(distro, guide);
    if (desktop) sections.push(desktop);
    sections.push(buildPackages(distro, guide));
    sections.push(buildApps(distro, guide));
    sections.push(buildPost(distro, guide));
    var problems = buildProblems(distro, guide);
    if (problems) sections.push(problems);
    sections.push(buildRefs(distro, guide));
    resolveSectionLinks(sections);

    return {
      id: distro.id,
      title: guideTitle(distro),
      summary: pick(guide.summary),
      level: pick(guide.level),
      time: pick(guide.time),
      disk: pick(guide.disk),
      method: pick(guide.method),
      highlights: autoHighlights(distro, guide).map(function (item) {
        return pick(item);
      }),
      sections: sections
    };
  }

  var observer = null;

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
        title: t("installGuide.notFoundTitle"),
        text: t("installGuide.notFoundText"),
        action:
          '<a class="btn btn-primary" href="' +
          LP.routes.href("distros", null, LP.i18n.lang) +
          '">' +
          LP.icon("arrow-left") +
          LP.ui.esc(t("nav.distros")) +
          "</a>"
      }) +
      "</div>"
    );
  }

  function render() {
    var t = LP.ui.t;
    var esc = LP.ui.esc;
    var pickFn = LP.ui.pick;
    var distro = currentDistro();
    var guide = currentGuide();
    if (!distro || !guide) return notFound();

    var article = buildGuide(distro, guide);
    var sections = article.sections || [];
    var renderBlocks = LP.pages.article.renderBlocks;

    var badges =
      '<span class="badge badge-accent-2">' +
      LP.icon("sparkles") +
      esc(t("installGuide.eyebrow")) +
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
      LP.icon("hard-drive") +
      esc(tt("Disk", "Disk") + ": " + article.disk) +
      "</span>";

    var tags =
      '<div class="tag-row article-tags">' +
      '<span class="tag">' +
      esc(pickFn(distro.basedOn)) +
      "</span>" +
      '<span class="tag">' +
      esc(distro.packageManager) +
      "</span>" +
      '<span class="tag">' +
      esc(LP.ui.listLabels(distro.desktops, "desktops").join(", ")) +
      "</span>" +
      '<span class="tag">' +
      esc(article.method) +
      "</span>" +
      "</div>";

    var highlightsHtml = article.highlights.length
      ? '<div class="article-highlights">' +
        '<p class="article-highlights-title">' +
        LP.icon("sparkles") +
        esc(t("installGuide.highlightsTitle")) +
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

    var hero =
      '<div class="container article-top">' +
      LP.ui.breadcrumb([
        { label: t("common.homeLabel"), href: LP.routes.href("home", null, LP.i18n.lang) },
        { label: t("nav.distros"), href: LP.routes.href("distros", null, LP.i18n.lang) },
        { label: distro.name, href: LP.routes.href("distro", distro.id, LP.i18n.lang) },
        { label: t("installGuide.breadcrumb") }
      ]) +
      '<header class="article-hero install-hero">' +
      '<div class="article-hero-top">' +
      '<span class="install-hero-mark">' +
      LP.ui.distroMark(distro, "distro-mark-xl") +
      "</span>" +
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
      esc(LP.routes.href("distro", distro.id, LP.i18n.lang)) +
      '">' +
      LP.icon("arrow-left") +
      esc(t("installGuide.backToDistro")) +
      "</a>" +
      '<a class="btn btn-secondary btn-sm" href="' +
      esc(searchHref("")) +
      '">' +
      LP.icon("search") +
      esc(t("installGuide.asideSearch")) +
      "</a>" +
      "</div>" +
      "</header>" +
      "</div>";

    var sectionHtml = sections
      .map(function (section, index) {
        var id = section.id || "section-" + (index + 1);
        var headingId = "install-section-" + id;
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
      esc(t("installGuide.tocTitle")) +
      '">' +
      '<p class="article-aside-title">' +
      esc(t("installGuide.tocTitle")) +
      "</p>" +
      '<ol class="article-toc-list">' +
      tocLinks +
      "</ol>" +
      "</nav>" +
      '<div class="article-aside-card install-aside-card">' +
      '<div class="install-aside-head">' +
      LP.ui.distroMark(distro) +
      "<div>" +
      '<p class="article-aside-title">' +
      esc(t("installGuide.asideTitle")) +
      "</p>" +
      '<p class="install-aside-name">' +
      esc(distro.name) +
      "</p>" +
      "</div>" +
      "</div>" +
      '<p class="article-aside-text">' +
      esc(t("installGuide.asideText")) +
      "</p>" +
      '<a class="article-aside-link" href="' +
      esc(LP.routes.href("distro", distro.id, LP.i18n.lang)) +
      '">' +
      LP.icon("layers") +
      "<span>" +
      esc(t("installGuide.asideDistro")) +
      "</span>" +
      LP.icon("arrow-right") +
      "</a>" +
      '<a class="article-aside-link" href="' +
      esc(searchHref("")) +
      '">' +
      LP.icon("search") +
      "<span>" +
      esc(t("installGuide.asideSearch")) +
      "</span>" +
      LP.icon("arrow-right") +
      "</a>" +
      '<a class="article-aside-link" href="' +
      esc(LP.routes.href("chooser", null, LP.i18n.lang)) +
      '">' +
      LP.icon("sparkles") +
      "<span>" +
      esc(t("installGuide.asideChooser")) +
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
      var distro = currentDistro();
      var guide = currentGuide();
      if (!distro || !guide) {
        return {
          title: LP.i18n.t("installGuide.notFoundTitle") + " — " + (LP.config.name || "PickFOSS"),
          description: LP.i18n.t("installGuide.notFoundText")
        };
      }
      return {
        title: guideTitle(distro) + " — " + (LP.config.name || "PickFOSS"),
        description: pick(guide.summary)
      };
    }
  };
})();
