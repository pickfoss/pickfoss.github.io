window.LP = window.LP || {};

LP.data.addDistros([
  {
    "id": "pardus",
    "name": "Pardus",
    "short": "P",
    "color": "#1d6fd6",
    "base": "debian",
    "basedOn": {
      "tr": "Debian",
      "en": "Debian"
    },
    "packageManager": "APT (deb) + Flatpak",
    "tagline": {
      "tr": "TÜBİTAK ULAKBİM'in Debian tabanlı, kamu kurumlarında yaygın masaüstü dağıtımı.",
      "en": "TÜBİTAK ULAKBİM's Debian-based desktop distribution, widely used in public institutions."
    },
    "description": {
      "tr": "Pardus, TÜBİTAK ULAKBİM tarafından geliştirilen ve kamu kurumlarında yaygın olarak kullanılan Debian tabanlı bir Linux dağıtımıdır. Varsayılan olarak Xfce (GNOME seçeneğiyle birlikte) gelir; çok dilli desteği, yerel depoları ve kurumsal desteğiyle öne çıkar.",
      "en": "Pardus is a Debian-based Linux distribution developed by TÜBİTAK ULAKBİM and widely used in public institutions. It ships with Xfce by default (alongside a GNOME option) and stands out for its multilingual support, local repositories, and institutional backing."
    },
    "forWho": {
      "tr": "Kararlı, yönetilebilir ve resmî destekli bir masaüstü arayan yeni başlayanlar ile kurumlar için uygun bir seçenek.",
      "en": "A solid option for beginners and institutions seeking a stable, manageable desktop with official backing."
    },
    "highlights": [
      {
        "tr": "Xfce ile hafif ve tanıdık masaüstü",
        "en": "Lightweight, familiar Xfce desktop"
      },
      {
        "tr": "Debian tabanlı depolarla uyumlu APT paketleri",
        "en": "APT packages compatible with Debian-based repositories"
      },
      {
        "tr": "Kapsamlı belgeler, topluluk ve kurumsal destek",
        "en": "Extensive documentation, community, and institutional support"
      }
    ],
    "releaseModel": {
      "tr": "Sabit sürüm (kararlı)",
      "en": "Fixed release (stable)"
    },
    "releaseStyle": "stable",
    "desktops": [
      "xfce",
      "gnome"
    ],
    "ease": 5,
    "purposes": [
      "everyday",
      "office",
      "development",
      "public",
      "learning",
      "oldPc"
    ],
    "hardware": [
      "low",
      "mid",
      "high"
    ],
    "firstStep": {
      "tr": "pardus.org.tr adresinden imajı indirip USB'ye yazın; kurulumda dil ve klavye ayarlarını tercihinize göre seçin.",
      "en": "Download the image from pardus.org.tr and write it to a USB drive; choose your preferred language and keyboard during setup."
    },
    "website": "https://www.pardus.org.tr/",
    "atomic": false,
    "lts": true,
    "freeSoftware": "standard",
    "newHardware": false,
    "local": true,
    "init": ["systemd"],
    "initChoice": false
  },
  {
    "id": "ubuntu",
    "name": "Ubuntu",
    "short": "U",
    "color": "#e95420",
    "base": "debian",
    "basedOn": {
      "tr": "Debian",
      "en": "Debian"
    },
    "packageManager": "APT (deb) + Snap + Flatpak",
    "tagline": {
      "tr": "Dünyanın en yaygın kullanılan, Canonical destekli Debian tabanlı dağıtımı.",
      "en": "The world's most widely used Debian-based distribution, backed by Canonical."
    },
    "description": {
      "tr": "Ubuntu, Canonical tarafından geliştirilen ve Debian üzerine kurulan, GNOME masaüstüyle gelen popüler bir dağıtımdır. İki yılda bir yayımlanan LTS sürümleri beş yıla kadar güncelleme alır; geniş belge ve topluluk desteğine sahiptir.",
      "en": "Ubuntu is a popular Debian-based distribution developed by Canonical and shipping with the GNOME desktop. LTS releases arrive every two years with up to five years of updates, backed by extensive documentation and community support."
    },
    "forWho": {
      "tr": "Hem yeni başlayanlar hem de iş istasyonu ya da sunucu arayanlar için güvenli, standart seçim.",
      "en": "A safe, standard choice for beginners as well as anyone needing a workstation or server."
    },
    "highlights": [
      {
        "tr": "5 yıla kadar destekli LTS sürümleri",
        "en": "LTS releases supported for up to 5 years"
      },
      {
        "tr": "APT, Snap ve Flatpak'ı birlikte kullanabilme",
        "en": "APT, Snap, and Flatpak available side by side"
      },
      {
        "tr": "En geniş üçüncü taraf belge ve topluluk desteği",
        "en": "The broadest third-party documentation and community support"
      }
    ],
    "releaseModel": {
      "tr": "LTS her 2 yılda bir + 6 aylık ara sürümler",
      "en": "LTS every 2 years + 6-month interim releases"
    },
    "releaseStyle": "stable",
    "desktops": [
      "gnome"
    ],
    "ease": 5,
    "purposes": [
      "everyday",
      "office",
      "development",
      "gaming",
      "design",
      "server",
      "learning",
      "public"
    ],
    "hardware": [
      "mid",
      "high"
    ],
    "firstStep": {
      "tr": "ubuntu.com/download adresinden LTS sürümünü indirin; kurulum sihirbazı disk ve hesap ayarlarını yönlendirir.",
      "en": "Download the LTS release from ubuntu.com/download; the installer guides you through disk and account setup."
    },
    "website": "https://ubuntu.com/",
    "atomic": false,
    "lts": true,
    "freeSoftware": "standard",
    "newHardware": true,
    "local": false,
    "init": ["systemd"],
    "initChoice": false
  },
  {
    "id": "linux-mint",
    "name": "Linux Mint",
    "short": "M",
    "color": "#3fa66c",
    "base": "ubuntu",
    "basedOn": {
      "tr": "Ubuntu LTS (LMDE: Debian)",
      "en": "Ubuntu LTS (LMDE: Debian)"
    },
    "packageManager": "APT (deb) + Flatpak",
    "tagline": {
      "tr": "Cinnamon masaüstüyle gelen, kullanımı kolay ve kutudan hazır Ubuntu tabanlı dağıtım.",
      "en": "An easy-to-use Ubuntu-based distribution with the Cinnamon desktop, ready out of the box."
    },
    "description": {
      "tr": "Linux Mint, Ubuntu LTS (ve isteğe bağlı LMDE ile Debian) tabanlıdır; Cinnamon, MATE ve Xfce masaüstü seçenekleri sunar. Güncelleme Yöneticisi, Timeshift ve grafik araçlarla Windows'tan geçenler için özenle hazırlanmıştır.",
      "en": "Linux Mint is based on Ubuntu LTS (with LMDE as a Debian option) and offers Cinnamon, MATE, and Xfce desktops. Update Manager, Timeshift, and graphical tools make it especially welcoming for people moving from Windows."
    },
    "forWho": {
      "tr": "Windows alışkanlıklarını kaybetmeden geçiş yapmak ve bakımı kolay bir masaüstü kullanmak isteyenler.",
      "en": "People switching from Windows who want a familiar desktop that is easy to maintain."
    },
    "highlights": [
      {
        "tr": "Cinnamon ile klasik masaüstü düzeni",
        "en": "Classic desktop layout with Cinnamon"
      },
      {
        "tr": "Kutudan çıkan Flatpak ve grafik güncelleme araçları",
        "en": "Flatpak and graphical update tools out of the box"
      },
      {
        "tr": "LMDE seçeneğiyle doğrudan Debian tabanı",
        "en": "Direct Debian base via the LMDE edition"
      }
    ],
    "releaseModel": {
      "tr": "Sabit sürüm (Ubuntu LTS tabanlı)",
      "en": "Fixed release (based on Ubuntu LTS)"
    },
    "releaseStyle": "stable",
    "desktops": [
      "cinnamon",
      "mate",
      "xfce"
    ],
    "ease": 5,
    "purposes": [
      "everyday",
      "office",
      "learning",
      "development",
      "oldPc"
    ],
    "hardware": [
      "low",
      "mid",
      "high"
    ],
    "firstStep": {
      "tr": "linuxmint.com adresinden Cinnamon sürümünü indirip USB'ye yazın; kurulumdan sonra Güncelleme Yöneticisi'ni çalıştırın.",
      "en": "Download the Cinnamon edition from linuxmint.com and write it to a USB drive; run Update Manager after installation."
    },
    "website": "https://linuxmint.com/",
    "atomic": false,
    "lts": true,
    "freeSoftware": "standard",
    "newHardware": false,
    "local": false,
    "init": ["systemd"],
    "initChoice": false
  },
  {
    "id": "debian",
    "name": "Debian",
    "short": "D",
    "color": "#a80030",
    "base": "independent",
    "basedOn": {
      "tr": "Bağımsız",
      "en": "Independent"
    },
    "packageManager": "APT (deb)",
    "tagline": {
      "tr": "Topluluk tarafından geliştirilen, kararlılığın ve özgürlüğün simgesi köklü dağıtım.",
      "en": "The community-built, foundational distribution that defines stability and software freedom."
    },
    "description": {
      "tr": "Debian, gönüllü topluluk tarafından geliştirilen ve birçok dağıtımın temelini oluşturan bağımsız bir Linux dağıtımıdır. Uzun bakım süreleri, sağlam paket politikası ve geniş mimari desteğiyle masaüstünde de sunucuda da tercih edilir.",
      "en": "Debian is an independent Linux distribution built by volunteers and used as the foundation for many other systems. Long maintenance windows, a rigorous package policy, and broad architecture support make it a favourite on both desktops and servers."
    },
    "forWho": {
      "tr": "Kararlılık, denetim ve uzun ömürlü bir sistem isteyen orta ve ileri düzey kullanıcılar ile sunucular.",
      "en": "Intermediate and advanced users, plus servers, needing stability, oversight, and a long-lived system."
    },
    "highlights": [
      {
        "tr": "Kararlı sürümlere uzun süreli güvenlik güncellemesi",
        "en": "Long-term security updates for stable releases"
      },
      {
        "tr": "60.000'i aşkın paketlik geniş APT deposu",
        "en": "A vast APT archive of over 60,000 packages"
      },
      {
        "tr": "x86, ARM ve daha birçok mimari desteği",
        "en": "Support for x86, ARM, and many more architectures"
      }
    ],
    "releaseModel": {
      "tr": "Sabit sürüm + testing/sid",
      "en": "Fixed stable releases + testing/sid"
    },
    "releaseStyle": "stable",
    "desktops": [
      "gnome",
      "kde",
      "xfce",
      "cinnamon",
      "mate"
    ],
    "ease": 3,
    "purposes": [
      "everyday",
      "office",
      "development",
      "server",
      "privacy",
      "learning",
      "public"
    ],
    "hardware": [
      "low",
      "mid",
      "high"
    ],
    "firstStep": {
      "tr": "debian.org/download adresinden resmî imajı indirin; kurulumda GNOME veya tercih ettiğiniz masaüstü ortamını seçin.",
      "en": "Download the official image from debian.org/download; choose GNOME or your preferred desktop during installation."
    },
    "website": "https://www.debian.org/",
    "atomic": false,
    "lts": true,
    "freeSoftware": "important",
    "newHardware": false,
    "local": false,
    "init": ["systemd"],
    "initChoice": false
  },
  {
    "id": "fedora",
    "name": "Fedora Workstation",
    "short": "F",
    "color": "#2f6fdb",
    "base": "independent",
    "basedOn": {
      "tr": "Bağımsız",
      "en": "Independent"
    },
    "packageManager": "DNF (rpm) + Flatpak",
    "tagline": {
      "tr": "Red Hat destekli, yeni teknolojileri ilk benimseyen GNOME odaklı dağıtım.",
      "en": "A Red Hat-backed, GNOME-focused distribution that adopts new technologies early."
    },
    "description": {
      "tr": "Fedora Workstation, Red Hat tarafından desteklenen ve yeni teknolojileri (Wayland, PipeWire, SELinux) erken benimseyen bir topluluk dağıtımıdır. Yaklaşık altı ayda bir yeni sürüm yayımlanır; geliştiriciler ve güncel yazılım isteyen kullanıcılar için idealdir.",
      "en": "Fedora Workstation is a community distribution backed by Red Hat that adopts new technologies such as Wayland, PipeWire, and SELinux early. It ships a new release roughly every six months, ideal for developers and users who want current software."
    },
    "forWho": {
      "tr": "Güncel geliştirici araçları isteyen yazılımcılar, tasarımcılar ve modern masaüstü kullanıcıları.",
      "en": "Developers, designers, and modern desktop users who want current toolchains."
    },
    "highlights": [
      {
        "tr": "Yeni sürümlerle gelen güncel çekirdek ve araç zinciri",
        "en": "Current kernel and toolchain with every release"
      },
      {
        "tr": "Güçlendirilmiş SELinux ve Wayland varsayılanı",
        "en": "Hardened SELinux and Wayland by default"
      },
      {
        "tr": "DNF5, Flatpak ve Fedora Silverblue seçenekleri",
        "en": "DNF5, Flatpak, and the Fedora Silverblue option"
      }
    ],
    "releaseModel": {
      "tr": "6 aylık sürümler (≈13 ay destek)",
      "en": "6-month releases (≈13 months support)"
    },
    "releaseStyle": "stable",
    "desktops": [
      "gnome"
    ],
    "ease": 4,
    "purposes": [
      "everyday",
      "office",
      "development",
      "design",
      "learning",
      "gaming",
      "server"
    ],
    "hardware": [
      "mid",
      "high"
    ],
    "firstStep": {
      "tr": "fedoraproject.org/workstation adresinden imajı indirin; Fedora Media Writer ile USB'ye yazın.",
      "en": "Download the image from fedoraproject.org/workstation and write it to a USB drive with Fedora Media Writer."
    },
    "website": "https://fedoraproject.org/workstation/",
    "atomic": false,
    "lts": false,
    "freeSoftware": "standard",
    "newHardware": true,
    "local": false,
    "init": ["systemd"],
    "initChoice": false
  },
  {
    "id": "opensuse-leap",
    "name": "openSUSE Leap",
    "short": "oS",
    "color": "#6aa329",
    "base": "suse",
    "basedOn": {
      "tr": "SUSE ortak kod tabanı",
      "en": "Shared SUSE codebase"
    },
    "packageManager": "Zypper (rpm) + Flatpak",
    "tagline": {
      "tr": "SUSE mühendisliğiyle hazırlanan, kurumsal kalitede kararlı dağıtım.",
      "en": "A stable, enterprise-grade distribution built with SUSE engineering."
    },
    "description": {
      "tr": "openSUSE Leap, SUSE Linux Enterprise kod tabanını toplulukla birlikte geliştiren kararlı bir dağıtımdır. YaST denetim merkezi, Zypper paket yöneticisi ve Btrfs anlık görüntüleriyle sistem yönetimini kolaylaştırır.",
      "en": "openSUSE Leap is a stable distribution that develops the SUSE Linux Enterprise codebase together with the community. The YaST control centre, Zypper package manager, and Btrfs snapshots make system administration approachable."
    },
    "forWho": {
      "tr": "Kurumsal sınıf kararlılık, grafik sistem araçları ve kolay geri alma isteyen kullanıcılar.",
      "en": "Users who want enterprise-grade stability, graphical system tools, and easy rollbacks."
    },
    "highlights": [
      {
        "tr": "YaST ile grafik sistem ve ağ yapılandırması",
        "en": "Graphical system and network configuration with YaST"
      },
      {
        "tr": "Btrfs anlık görüntüleriyle kolay geri dönüş",
        "en": "Easy rollback with Btrfs snapshots"
      },
      {
        "tr": "KDE Plasma ve GNOME için birinci sınıf destek",
        "en": "First-class support for KDE Plasma and GNOME"
      }
    ],
    "releaseModel": {
      "tr": "Yıllık sabit sürüm (uzun destek)",
      "en": "Annual fixed release (long support)"
    },
    "releaseStyle": "stable",
    "desktops": [
      "kde",
      "gnome"
    ],
    "ease": 4,
    "purposes": [
      "everyday",
      "office",
      "server",
      "development",
      "public",
      "learning"
    ],
    "hardware": [
      "low",
      "mid",
      "high"
    ],
    "firstStep": {
      "tr": "get.opensuse.org/leap adresinden DVD imajını indirin; kurulumda KDE veya GNOME masaüstünü seçin.",
      "en": "Download the DVD image from get.opensuse.org/leap; select KDE or GNOME during installation."
    },
    "website": "https://get.opensuse.org/leap/",
    "atomic": false,
    "lts": true,
    "freeSoftware": "standard",
    "newHardware": false,
    "local": false,
    "init": ["systemd"],
    "initChoice": false
  },
  {
    "id": "opensuse-tumbleweed",
    "name": "openSUSE Tumbleweed",
    "short": "TW",
    "color": "#4f8a1f",
    "base": "suse",
    "basedOn": {
      "tr": "openSUSE (yuvarlanan sürüm)",
      "en": "openSUSE (rolling)"
    },
    "packageManager": "Zypper (rpm) + Flatpak",
    "tagline": {
      "tr": "openQA ile sürekli test edilen, cesur ve güncel yuvarlanan sürüm.",
      "en": "A bold, continuously tested rolling release validated by openQA."
    },
    "description": {
      "tr": "openSUSE Tumbleweed, yazılımların en yeni kararlı sürümlerini sürekli test ederek sunan bir yuvarlanan sürüm dağıtımıdır. Zypper ve Btrfs anlık görüntüleri sayesinde güncellemeler güvenle geri alınabilir.",
      "en": "openSUSE Tumbleweed is a rolling release that delivers the latest stable software after continuous automated testing. Zypper and Btrfs snapshots mean updates can be rolled back safely."
    },
    "forWho": {
      "tr": "En güncel çekirdek, masaüstü ve geliştirme araçlarını istikrarlı biçimde kullanmak isteyenler.",
      "en": "Those who want the newest kernel, desktop, and development tools with a safety net."
    },
    "highlights": [
      {
        "tr": "Sürekli teslim edilen en güncel paketler",
        "en": "The newest packages, continuously delivered"
      },
      {
        "tr": "Btrfs snapshot ve Snapper ile güvenli güncelleme",
        "en": "Safe updates with Btrfs snapshots and Snapper"
      },
      {
        "tr": "KDE Plasma ve GNOME için olgun destek",
        "en": "Mature KDE Plasma and GNOME support"
      }
    ],
    "releaseModel": {
      "tr": "Yuvarlanan sürüm (sürekli)",
      "en": "Rolling release"
    },
    "releaseStyle": "rolling",
    "desktops": [
      "kde",
      "gnome",
      "xfce"
    ],
    "ease": 3,
    "purposes": [
      "everyday",
      "development",
      "design",
      "gaming",
      "learning"
    ],
    "hardware": [
      "mid",
      "high"
    ],
    "firstStep": {
      "tr": "get.opensuse.org/tumbleweed adresinden imajı indirin; ilk kurulumdan sonra terminalde sudo zypper refresh çalıştırın.",
      "en": "Download the image from get.opensuse.org/tumbleweed; after installation, run sudo zypper refresh in a terminal."
    },
    "website": "https://get.opensuse.org/tumbleweed/",
    "atomic": false,
    "lts": false,
    "freeSoftware": "standard",
    "newHardware": true,
    "local": false,
    "init": ["systemd"],
    "initChoice": false
  },
  {
    "id": "arch",
    "name": "Arch Linux",
    "short": "A",
    "color": "#1793d1",
    "base": "independent",
    "basedOn": {
      "tr": "Bağımsız",
      "en": "Independent"
    },
    "packageManager": "Pacman + AUR (+ Flatpak)",
    "tagline": {
      "tr": "Sade, kullanıcı odaklı ve her zaman en güncel yazılımı sunan yuvarlanan sürüm dağıtımı.",
      "en": "A simple, user-centric rolling release that always ships current software."
    },
    "description": {
      "tr": "Arch Linux, kullanıcının sistemi ihtiyacına göre kurmasını esas alan bağımsız bir yuvarlanan sürüm dağıtımıdır. Pacman ve AUR, kapsamlı Arch Wiki ve archinstall betiği güçlü bir özelleştirme ortamı sunar.",
      "en": "Arch Linux is an independent rolling release built around installing only what you need. Pacman and the AUR, the comprehensive Arch Wiki, and the archinstall script provide a powerful, customisable environment."
    },
    "forWho": {
      "tr": "Sistem üzerinde tam kontrol isteyen, terminalden çekinmeyen orta ve ileri düzey kullanıcılar.",
      "en": "Intermediate and advanced users who want full control and are comfortable in a terminal."
    },
    "highlights": [
      {
        "tr": "Pacman + AUR ile devasa paket havuzu",
        "en": "A huge package pool via Pacman and the AUR"
      },
      {
        "tr": "Kapsamlı ve güncel Arch Wiki",
        "en": "The comprehensive, up-to-date Arch Wiki"
      },
      {
        "tr": "Minimum kurulumla tam özelleştirme",
        "en": "Complete customisation from a minimal install"
      }
    ],
    "releaseModel": {
      "tr": "Yuvarlanan sürüm",
      "en": "Rolling release"
    },
    "releaseStyle": "rolling",
    "desktops": [
      "gnome",
      "kde",
      "xfce",
      "other"
    ],
    "ease": 1,
    "purposes": [
      "everyday",
      "development",
      "gaming",
      "design",
      "learning"
    ],
    "hardware": [
      "low",
      "mid",
      "high"
    ],
    "firstStep": {
      "tr": "archlinux.org/download adresinden imajı indirin; kurulum için archinstall komutunu kullanabilir veya Wiki'deki adımları izleyebilirsiniz.",
      "en": "Download the image from archlinux.org/download; install with the archinstall command or follow the steps in the Wiki."
    },
    "website": "https://archlinux.org/",
    "atomic": false,
    "lts": false,
    "freeSoftware": "standard",
    "newHardware": true,
    "local": false,
    "init": ["systemd"],
    "initChoice": false
  },
  {
    "id": "manjaro",
    "name": "Manjaro",
    "short": "Mj",
    "color": "#168b78",
    "base": "arch",
    "basedOn": {
      "tr": "Arch Linux",
      "en": "Arch Linux"
    },
    "packageManager": "Pacman + Pamac/AUR (+ Flatpak)",
    "tagline": {
      "tr": "Arch tabanlı, donanım algılaması ve grafik araçlarıyla rahatlatılmış dağıtım.",
      "en": "An Arch-based distribution made comfortable with hardware detection and graphical tools."
    },
    "description": {
      "tr": "Manjaro, Arch Linux tabanını test edilmiş paketler ve kendi araçlarıyla daha kullanıcı dostu hâle getirir. Pamac mağazası, Manjaro Ayarları ve çekirdek yöneticisi kurulum ile sürdürme işlerini kolaylaştırır.",
      "en": "Manjaro makes the Arch Linux base more user-friendly with curated packages and its own tools. The Pamac store, Manjaro Settings Manager, and kernel manager simplify installation and day-to-day upkeep."
    },
    "forWho": {
      "tr": "Arch ekosisteminin güncelliğini isteyen ama kurulumda ve bakımda daha az uğraşmak isteyenler.",
      "en": "Those who want Arch's freshness without the same setup and maintenance effort."
    },
    "highlights": [
      {
        "tr": "Test edilmiş pacman paketleri ve AUR erişimi",
        "en": "Curated pacman packages and AUR access"
      },
      {
        "tr": "Pamac grafik mağazası ve çekirdek yöneticisi",
        "en": "Pamac graphical store and kernel manager"
      },
      {
        "tr": "KDE, Xfce ve GNOME ile hazır kurulumlar",
        "en": "Ready-made KDE, Xfce, and GNOME editions"
      }
    ],
    "releaseModel": {
      "tr": "Yuvarlanan sürüm (ertelenmiş paketlerle)",
      "en": "Rolling release (curated packages)"
    },
    "releaseStyle": "rolling",
    "desktops": [
      "kde",
      "xfce",
      "gnome"
    ],
    "ease": 4,
    "purposes": [
      "everyday",
      "office",
      "gaming",
      "development",
      "learning"
    ],
    "hardware": [
      "low",
      "mid",
      "high"
    ],
    "firstStep": {
      "tr": "manjaro.org/download adresinden tercih ettiğiniz sürümü indirip USB'ye yazın; kurulumda ofis uygulamalarını da seçebilirsiniz.",
      "en": "Download your preferred edition from manjaro.org/download and write it to a USB drive; you can pick office applications during setup."
    },
    "website": "https://manjaro.org/",
    "atomic": false,
    "lts": false,
    "freeSoftware": "standard",
    "newHardware": true,
    "local": false,
    "init": ["systemd"],
    "initChoice": false
  },
  {
    "id": "endeavouros",
    "name": "EndeavourOS",
    "short": "Ep",
    "color": "#7b3fbf",
    "base": "arch",
    "basedOn": {
      "tr": "Arch Linux",
      "en": "Arch Linux"
    },
    "packageManager": "Pacman + AUR (+ Flatpak)",
    "tagline": {
      "tr": "Arch tabanlı, terminal merkezli ve sade kurulumlu topluluk dağıtımı.",
      "en": "An Arch-based, terminal-centric community distribution with a focused installer."
    },
    "description": {
      "tr": "EndeavourOS, Arch Linux'a minimum müdahaleyle hızlı bir başlangıç yapmak isteyenler için hazırlanmış bir dağıtımdır. Kurulumdan sonra kendi araçlarını ve topluluk depolarını sunar, sistemin geri kalanını Arch gibi yönetirsiniz.",
      "en": "EndeavourOS is designed for people who want a quick start with Arch Linux and minimal changes. It adds its own helper tools and community repositories, while the rest of the system is managed just like Arch."
    },
    "forWho": {
      "tr": "Arch'ı kurmak isteyen ama günlerce uğraşmak istemeyen orta ve ileri düzey kullanıcılar.",
      "en": "Intermediate and advanced users who want Arch without spending days on the install."
    },
    "highlights": [
      {
        "tr": "Hızlı ve sade Calamares kurulumu",
        "en": "A fast, straightforward Calamares installer"
      },
      {
        "tr": "Saf Arch depolarına ek topluluk araçları",
        "en": "Pure Arch repositories plus community tools"
      },
      {
        "tr": "Wayland ve KDE Plasma'da güncel deneyim",
        "en": "Current Wayland and KDE Plasma experience"
      }
    ],
    "releaseModel": {
      "tr": "Yuvarlanan sürüm",
      "en": "Rolling release"
    },
    "releaseStyle": "rolling",
    "desktops": [
      "kde",
      "xfce",
      "mate",
      "cinnamon"
    ],
    "ease": 2,
    "purposes": [
      "everyday",
      "development",
      "gaming",
      "learning"
    ],
    "hardware": [
      "low",
      "mid",
      "high"
    ],
    "firstStep": {
      "tr": "endeavouros.com adresinden imajı indirin; kurulum sihirbazında masaüstü ortamını seçip AUR erişimini etkinleştirin.",
      "en": "Download the image from endeavouros.com; choose a desktop in the installer and enable AUR access."
    },
    "website": "https://endeavouros.com/",
    "atomic": false,
    "lts": false,
    "freeSoftware": "standard",
    "newHardware": true,
    "local": false,
    "init": ["systemd"],
    "initChoice": false
  },
  {
    "id": "pop-os",
    "name": "Pop!_OS",
    "short": "Po",
    "color": "#d97706",
    "base": "ubuntu",
    "basedOn": {
      "tr": "Ubuntu LTS",
      "en": "Ubuntu LTS"
    },
    "packageManager": "APT (deb) + Flatpak",
    "tagline": {
      "tr": "System76'nın geliştirdiği, geliştiriciler ve oyuncular için Ubuntu tabanlı dağıtım.",
      "en": "System76's Ubuntu-based distribution for developers, creators, and gamers."
    },
    "description": {
      "tr": "Pop!_OS, System76 tarafından donanım üreticisi bakışıyla geliştirilen Ubuntu LTS tabanlı bir dağıtımdır. Kutudan çıkan şifreli kurulum, yeni sürümlerde kendi COSMIC masaüstü ve iyi oyun performansıyla öne çıkar.",
      "en": "Pop!_OS is an Ubuntu LTS-based distribution developed by System76 from a hardware maker's perspective. It stands out for encrypted installation out of the box, its own COSMIC desktop on newer releases, and strong gaming performance."
    },
    "forWho": {
      "tr": "Geliştiriciler, içerik üreticileri ve masaüstü oyunlarını ciddiye alan kullanıcılar.",
      "en": "Developers, creators, and users who take desktop gaming seriously."
    },
    "highlights": [
      {
        "tr": "Kurulumda disk şifreleme ve kurtarma bölümü",
        "en": "Disk encryption and a recovery partition during setup"
      },
      {
        "tr": "System76 donanımı ve NVIDIA için hazır imajlar",
        "en": "Ready images for System76 hardware and NVIDIA"
      },
      {
        "tr": "COSMIC masaüstü ve geliştirici odaklı düzen",
        "en": "COSMIC desktop with a developer-focused layout"
      }
    ],
    "releaseModel": {
      "tr": "Sabit sürüm (Ubuntu LTS tabanlı)",
      "en": "Fixed release (based on Ubuntu LTS)"
    },
    "releaseStyle": "stable",
    "desktops": [
      "cosmic",
      "gnome"
    ],
    "ease": 5,
    "purposes": [
      "everyday",
      "development",
      "gaming",
      "design"
    ],
    "hardware": [
      "mid",
      "high"
    ],
    "firstStep": {
      "tr": "pop.system76.com adresinden NVIDIA'lı ya da standart imajı indirin; kurulumda şifreli diski seçebilirsiniz.",
      "en": "Download the NVIDIA or standard image from pop.system76.com; you can choose an encrypted disk during setup."
    },
    "website": "https://pop.system76.com/",
    "atomic": false,
    "lts": true,
    "freeSoftware": "standard",
    "newHardware": false,
    "local": false,
    "init": ["systemd"],
    "initChoice": false
  },
  {
    "id": "elementary-os",
    "name": "elementary OS",
    "short": "e",
    "color": "#0f84d6",
    "base": "ubuntu",
    "basedOn": {
      "tr": "Ubuntu LTS",
      "en": "Ubuntu LTS"
    },
    "packageManager": "APT (deb) + Flatpak",
    "tagline": {
      "tr": "Tasarıma önem veren, Pantheon masaüstüyle gelen Ubuntu LTS tabanlı dağıtım.",
      "en": "A design-led Ubuntu LTS distribution featuring the Pantheon desktop."
    },
    "description": {
      "tr": "elementary OS, Pantheon masaüstü ve kendi AppCenter uygulama mağazasıyla sade, tutarlı ve estetik bir deneyim sunar. Ubuntu LTS tabanı sayesinde sağlam bir paket ekosistemine sahiptir.",
      "en": "elementary OS delivers a clean, consistent, and elegant experience through its Pantheon desktop and AppCenter store. Its Ubuntu LTS base provides a solid package ecosystem."
    },
    "forWho": {
      "tr": "Günlük kullanımda temiz ve şık bir arayüz isteyen, tasarımı ve gönüllü bağış modelini önemseyenler.",
      "en": "People who want a clean, stylish daily interface and appreciate thoughtful design and pay-what-you-want pricing."
    },
    "highlights": [
      {
        "tr": "Ödüllü sadelikte Pantheon masaüstü",
        "en": "Award-winning, minimalist Pantheon desktop"
      },
      {
        "tr": "AppCenter ile tek tıkla Flatpak uygulamaları",
        "en": "One-click Flatpak apps through AppCenter"
      },
      {
        "tr": "Ebeveyn denetimleri ve gizlilik odaklı ayarlar",
        "en": "Parental controls and privacy-focused settings"
      }
    ],
    "releaseModel": {
      "tr": "Sabit sürüm (Ubuntu LTS tabanlı)",
      "en": "Fixed release (based on Ubuntu LTS)"
    },
    "releaseStyle": "stable",
    "desktops": [
      "pantheon"
    ],
    "ease": 5,
    "purposes": [
      "everyday",
      "office",
      "design",
      "learning",
      "privacy"
    ],
    "hardware": [
      "mid",
      "high"
    ],
    "firstStep": {
      "tr": "elementary.io adresinden indirin; isteğe bağlı bağış penceresine 0 yazarak ücretsiz indirebilirsiniz.",
      "en": "Download from elementary.io; enter 0 in the optional donation prompt to download it for free."
    },
    "website": "https://elementary.io/",
    "atomic": false,
    "lts": true,
    "freeSoftware": "standard",
    "newHardware": false,
    "local": false,
    "init": ["systemd"],
    "initChoice": false
  },
  {
    "id": "zorin-os",
    "name": "Zorin OS",
    "short": "Z",
    "color": "#0e8f7a",
    "base": "ubuntu",
    "basedOn": {
      "tr": "Ubuntu LTS",
      "en": "Ubuntu LTS"
    },
    "packageManager": "APT (deb) + Flatpak",
    "tagline": {
      "tr": "Windows'tan geçişi kolaylaştıran, düzen seçenekleriyle Ubuntu tabanlı dağıtım.",
      "en": "An Ubuntu-based distribution that eases the move from Windows with familiar layouts."
    },
    "description": {
      "tr": "Zorin OS, Ubuntu LTS tabanlıdır ve GNOME üzerine geliştirilmiş Zorin Masaüstü ile Windows veya macOS'a benzer düzenler sunar. Zorin Connect, kolay kurulumu ve hazır uygulama setiyle bilgisayar alışkanlıklarını korumak isteyenlere seslenir.",
      "en": "Zorin OS is based on Ubuntu LTS and offers Windows- or macOS-like layouts through its GNOME-based Zorin Desktop. Zorin Connect, an easy installer, and a ready app set appeal to people who want to keep their computing habits."
    },
    "forWho": {
      "tr": "Özellikle evde ve iş yerinde Windows'tan geçiş yapacak yeni kullanıcılar.",
      "en": "New users, especially those switching from Windows at home or at work."
    },
    "highlights": [
      {
        "tr": "Windows benzeri başlat menüsü ve görev çubuğu düzenleri",
        "en": "Windows-like Start menu and taskbar layouts"
      },
      {
        "tr": "Telefon bağlantısı için Zorin Connect",
        "en": "Zorin Connect for phone integration"
      },
      {
        "tr": "Kolay kurulum ve hazır uygulama seçkisi",
        "en": "Easy setup and a ready selection of apps"
      }
    ],
    "releaseModel": {
      "tr": "Sabit sürüm (Ubuntu LTS tabanlı)",
      "en": "Fixed release (based on Ubuntu LTS)"
    },
    "releaseStyle": "stable",
    "desktops": [
      "gnome"
    ],
    "ease": 5,
    "purposes": [
      "everyday",
      "office",
      "learning",
      "design"
    ],
    "hardware": [
      "mid",
      "high"
    ],
    "firstStep": {
      "tr": "zorin.com/os/download adresinden Core sürümünü indirin; kurulumda istediğiniz masaüstü düzenini seçin.",
      "en": "Download the Core edition from zorin.com/os/download; pick your preferred desktop layout during setup."
    },
    "website": "https://zorin.com/os/",
    "atomic": false,
    "lts": true,
    "freeSoftware": "standard",
    "newHardware": false,
    "local": false,
    "init": ["systemd"],
    "initChoice": false
  },
  {
    "id": "kde-neon",
    "name": "KDE neon",
    "short": "Kn",
    "color": "#0284c7",
    "base": "ubuntu",
    "basedOn": {
      "tr": "Ubuntu LTS + KDE",
      "en": "Ubuntu LTS + KDE"
    },
    "packageManager": "APT (deb) + Flatpak",
    "tagline": {
      "tr": "KDE geliştiricilerinin en güncel Plasma masaüstünü paketlediği Ubuntu tabanlı dağıtım.",
      "en": "An Ubuntu-based distribution packaging the latest KDE Plasma from the KDE developers."
    },
    "description": {
      "tr": "KDE neon, Ubuntu LTS tabanı üzerine KDE Plasma ve KDE uygulamalarının en yeni sürümlerini sunar. Plasma'yı saf hâliyle deneyimlemek ve KDE ekosistemini yakından izlemek isteyenler içindir.",
      "en": "KDE neon layers the newest KDE Plasma and KDE applications on top of an Ubuntu LTS base. It is aimed at people who want pure Plasma and to follow the KDE ecosystem closely."
    },
    "forWho": {
      "tr": "KDE Plasma hayranları, KDE uygulama geliştiricileri ve güncel Plasma'yı denemek isteyenler.",
      "en": "KDE Plasma fans, KDE application developers, and anyone wanting the latest Plasma."
    },
    "highlights": [
      {
        "tr": "Her zaman en güncel KDE Plasma ve KDE uygulamaları",
        "en": "Always the latest KDE Plasma and KDE apps"
      },
      {
        "tr": "Ubuntu LTS'nin kararlı temeli",
        "en": "The stable foundation of Ubuntu LTS"
      },
      {
        "tr": "KDE geliştiricileriyle doğrudan bağlantılı",
        "en": "Directly connected to KDE developers"
      }
    ],
    "releaseModel": {
      "tr": "Ubuntu LTS tabanı + sürekli güncellenen Plasma",
      "en": "Ubuntu LTS base + rolling Plasma"
    },
    "releaseStyle": "rolling",
    "desktops": [
      "kde"
    ],
    "ease": 4,
    "purposes": [
      "everyday",
      "development",
      "design"
    ],
    "hardware": [
      "mid",
      "high"
    ],
    "firstStep": {
      "tr": "neon.kde.org adresinden Kullanıcı sürümünü indirin; kurulumdan sonra Plasma güncellemeleri düzenli olarak gelir.",
      "en": "Download the User edition from neon.kde.org; Plasma updates then arrive regularly."
    },
    "website": "https://neon.kde.org/",
    "atomic": false,
    "lts": false,
    "freeSoftware": "standard",
    "newHardware": true,
    "local": false,
    "init": ["systemd"],
    "initChoice": false
  },
  {
    "id": "kali",
    "name": "Kali Linux",
    "short": "K",
    "color": "#3b6fd8",
    "base": "debian",
    "basedOn": {
      "tr": "Debian",
      "en": "Debian"
    },
    "packageManager": "APT (deb)",
    "tagline": {
      "tr": "Sızma testi, güvenlik araştırması ve adli bilişim için hazırlanmış Debian tabanlı dağıtım.",
      "en": "A Debian-based distribution built for penetration testing, security research, and forensics."
    },
    "description": {
      "tr": "Kali Linux, Offensive Security tarafından geliştirilen ve yüzlerce güvenlik testi aracını önceden kuran Debian tabanlı bir dağıtımdır. Yuvarlanan sürüm yapısıyla araçların güncel sürümlerini sağlar.",
      "en": "Kali Linux is a Debian-based distribution by Offensive Security with hundreds of security testing tools preinstalled. Its rolling release model keeps those tools current."
    },
    "forWho": {
      "tr": "Güvenlik uzmanları, sızma testçileri ve siber güvenlik öğrenmek isteyen ileri düzey kullanıcılar.",
      "en": "Security professionals, penetration testers, and advanced users learning cybersecurity."
    },
    "highlights": [
      {
        "tr": "Önceden kurulu geniş güvenlik aracı seti",
        "en": "A large preinstalled security toolset"
      },
      {
        "tr": "Kali NetHunter ile mobil güvenlik testleri",
        "en": "Mobile security testing with Kali NetHunter"
      },
      {
        "tr": "Sürekli güncellenen depolar",
        "en": "Regularly updated rolling repositories"
      }
    ],
    "releaseModel": {
      "tr": "Yuvarlanan sürüm",
      "en": "Rolling release"
    },
    "releaseStyle": "rolling",
    "desktops": [
      "xfce",
      "kde",
      "gnome"
    ],
    "ease": 2,
    "purposes": [
      "cybersecurity"
    ],
    "hardware": [
      "mid",
      "high"
    ],
    "firstStep": {
      "tr": "kali.org/get-kali adresinden sanal makine ya da kurulum imajını indirin; günlük kullanım yerine sanal makinede çalıştırmayı düşünün.",
      "en": "Download a virtual machine or installer image from kali.org/get-kali; consider running it in a VM rather than as your daily system."
    },
    "website": "https://www.kali.org/",
    "atomic": false,
    "lts": false,
    "freeSoftware": "standard",
    "newHardware": true,
    "local": false,
    "init": ["systemd"],
    "initChoice": false
  },
  {
    "id": "mx-linux",
    "name": "MX Linux",
    "short": "MX",
    "color": "#3b5bdb",
    "base": "debian",
    "basedOn": {
      "tr": "Debian Stable",
      "en": "Debian Stable"
    },
    "packageManager": "APT (deb) (+ Flatpak)",
    "tagline": {
      "tr": "Debian kararlı tabanlı, hafif ve kutudan çıkan araçlarla zenginleştirilmiş topluluk dağıtımı.",
      "en": "A lightweight community distribution built on Debian Stable with a rich set of built-in tools."
    },
    "description": {
      "tr": "MX Linux, Debian kararlı sürümünü temel alır ve hafif Xfce masaüstü, MX Araçları ve sysvinit seçeneğiyle gelir. Eski bilgisayarlarda akıcı çalışması ve kullanımı kolay araçlarıyla tanınır.",
      "en": "MX Linux builds on Debian Stable and ships with the lightweight Xfce desktop, MX Tools, and the option of sysvinit. It is known for running smoothly on older computers and for its approachable utilities."
    },
    "forWho": {
      "tr": "Sade ama bakımı kolay, hafif ve kararlı bir dağıtım arayan masaüstü kullanıcıları.",
      "en": "Desktop users who want a lean, stable system that is still easy to maintain."
    },
    "highlights": [
      {
        "tr": "MX Araçları ve MX Paket Yükleyici",
        "en": "MX Tools and MX Package Installer"
      },
      {
        "tr": "Xfce, KDE ve Fluxbox sürüm seçenekleri",
        "en": "Xfce, KDE, and Fluxbox edition choices"
      },
      {
        "tr": "Debian Stable tabanı ve isteğe bağlı backports",
        "en": "Debian Stable base with optional backports"
      }
    ],
    "releaseModel": {
      "tr": "Sabit sürüm (Debian Stable tabanlı)",
      "en": "Fixed release (based on Debian Stable)"
    },
    "releaseStyle": "stable",
    "desktops": [
      "xfce",
      "kde",
      "fluxbox"
    ],
    "ease": 4,
    "purposes": [
      "everyday",
      "office",
      "oldPc",
      "learning"
    ],
    "hardware": [
      "low",
      "mid",
      "high"
    ],
    "firstStep": {
      "tr": "mxlinux.org adresinden Xfce sürümünü indirin; kurulumdan sonra MX Araçları'ndan güncellemeleri denetleyin.",
      "en": "Download the Xfce edition from mxlinux.org; check for updates through MX Tools after installation."
    },
    "website": "https://mxlinux.org/",
    "atomic": false,
    "lts": true,
    "freeSoftware": "standard",
    "newHardware": false,
    "local": false,
    "init": ["sysvinit", "systemd"],
    "initChoice": true
  },
  {
    "id": "garuda",
    "name": "Garuda Linux",
    "short": "G",
    "color": "#c2410c",
    "base": "arch",
    "basedOn": {
      "tr": "Arch Linux",
      "en": "Arch Linux"
    },
    "packageManager": "Pacman + Chaotic-AUR (+ Flatpak)",
    "tagline": {
      "tr": "Arch tabanlı, performans ve oyun için görsel olarak cilalanmış dağıtım.",
      "en": "An Arch-based, visually polished distribution tuned for performance and gaming."
    },
    "description": {
      "tr": "Garuda Linux, Arch Linux tabanını Btrfs anlık görüntüleri, Chaotic-AUR depoları ve performans odaklı ayarlarla birleştirir. KDE Plasma başta olmak üzere göz alıcı masaüstü sürümleri sunar.",
      "en": "Garuda Linux combines the Arch Linux base with Btrfs snapshots, Chaotic-AUR repositories, and performance-oriented tuning. It offers striking desktop editions, led by KDE Plasma."
    },
    "forWho": {
      "tr": "Oyun ve performans odaklı, Arch tabanlı görsel açıdan zengin bir sistem isteyen kullanıcılar.",
      "en": "Users who want an Arch-based, visually rich system focused on gaming and performance."
    },
    "highlights": [
      {
        "tr": "Chaotic-AUR ile zengin hazır paket havuzu",
        "en": "A rich ready-built package pool via Chaotic-AUR"
      },
      {
        "tr": "Btrfs snapshot ve Timeshift ile kolay geri yükleme",
        "en": "Easy restore with Btrfs snapshots and Timeshift"
      },
      {
        "tr": "KDE Plasma, Hyprland ve Xfce sürümleri",
        "en": "KDE Plasma, Hyprland, and Xfce editions"
      }
    ],
    "releaseModel": {
      "tr": "Yuvarlanan sürüm",
      "en": "Rolling release"
    },
    "releaseStyle": "rolling",
    "desktops": [
      "kde",
      "xfce",
      "other"
    ],
    "ease": 3,
    "purposes": [
      "gaming",
      "everyday",
      "design",
      "development"
    ],
    "hardware": [
      "mid",
      "high"
    ],
    "firstStep": {
      "tr": "garudalinux.org adresinden KDE Plasma (Dr460nized) sürümünü indirin; kurulumdan sonra Garuda Assistant'i açın.",
      "en": "Download the KDE Plasma (Dr460nized) edition from garudalinux.org; open Garuda Assistant after installation."
    },
    "website": "https://garudalinux.org/",
    "atomic": false,
    "lts": false,
    "freeSoftware": "standard",
    "newHardware": true,
    "local": false,
    "init": ["systemd"],
    "initChoice": false
  },
  {
    "id": "nobara",
    "name": "Nobara Linux",
    "short": "No",
    "color": "#e11d48",
    "base": "fedora",
    "basedOn": {
      "tr": "Fedora",
      "en": "Fedora"
    },
    "packageManager": "DNF (rpm) + Flatpak",
    "tagline": {
      "tr": "Oyun ve içerik üretimi için Fedora üzerine ince ayar yapılmış dağıtım.",
      "en": "A Fedora-based distribution fine-tuned for gaming and content creation."
    },
    "description": {
      "tr": "Nobara Linux, Fedora tabanlıdır ve oyun, yayın ile medya üretimi için hazırlanan yamalarla gelir. Kutudan çıkan sürücüler, gecikme ayarları ve Flatpak desteğiyle pratik bir oyun deneyimi sunar.",
      "en": "Nobara Linux is based on Fedora and ships with patches tailored for gaming, streaming, and media creation. Ready drivers, latency tweaks, and Flatpak support deliver a practical gaming experience out of the box."
    },
    "forWho": {
      "tr": "Fedora'nın güncelliğini oyun ve yayıncılık için ek kurulum yapmadan isteyen kullanıcılar.",
      "en": "Users who want Fedora's freshness with gaming and streaming tweaks already applied."
    },
    "highlights": [
      {
        "tr": "Oyun için hazır çekirdek, sürücü ve gecikme yamaları",
        "en": "Gaming-ready kernel, drivers, and latency patches"
      },
      {
        "tr": "OBS Studio ve yayın araçlarıyla uyumlu",
        "en": "Tuned for OBS Studio and streaming tools"
      },
      {
        "tr": "Fedora tabanında güncel paketler",
        "en": "Current packages on a Fedora base"
      }
    ],
    "releaseModel": {
      "tr": "Sabit sürüm (Fedora tabanlı)",
      "en": "Fixed release (based on Fedora)"
    },
    "releaseStyle": "stable",
    "desktops": [
      "gnome",
      "kde"
    ],
    "ease": 4,
    "purposes": [
      "gaming",
      "everyday",
      "design"
    ],
    "hardware": [
      "mid",
      "high"
    ],
    "firstStep": {
      "tr": "nobaraproject.org adresinden GNOME veya KDE sürümünü indirin; kurulum sonrası sistem güncellemesini çalıştırın.",
      "en": "Download the GNOME or KDE edition from nobaraproject.org; run a system update after installation."
    },
    "website": "https://nobaraproject.org/",
    "atomic": false,
    "lts": false,
    "freeSoftware": "standard",
    "newHardware": true,
    "local": false,
    "init": ["systemd"],
    "initChoice": false
  },
  {
    "id": "nixos",
    "name": "NixOS",
    "short": "N",
    "color": "#5277c3",
    "base": "independent",
    "basedOn": {
      "tr": "Bağımsız",
      "en": "Independent"
    },
    "packageManager": "Nix",
    "tagline": {
      "tr": "Tüm sistemi bildirimsel yapılandırmayla yöneten, geri alınabilir paket yöneticili dağıtım.",
      "en": "A distribution that manages the whole system declaratively with rollback-capable package management."
    },
    "description": {
      "tr": "NixOS, yazılım ve sistem yapılandırmasını Nix diliyle tanımladığınız, atomik yükseltmeler ve geri alınabilir nesil geçmişi sunan bağımsız bir dağıtımdır. Tek yapılandırma dosyasıyla birden fazla makineyi aynı hâle getirebilirsiniz.",
      "en": "NixOS is an independent distribution where software and system configuration are declared in the Nix language, with atomic upgrades and rollback-able generations. One configuration file can reproduce the same setup across multiple machines."
    },
    "forWho": {
      "tr": "Geliştirme ortamlarını ve sunucuları tekrar üretilebilir biçimde yönetmek isteyen ileri düzey kullanıcılar.",
      "en": "Advanced users who want reproducible development environments and servers."
    },
    "highlights": [
      {
        "tr": "Bildirimsel, sürüm denetimine uygun sistem yapılandırması",
        "en": "Declarative, version-controllable system configuration"
      },
      {
        "tr": "Atomik yükseltme ve anında geri alma",
        "en": "Atomic upgrades and instant rollbacks"
      },
      {
        "tr": "10.000'den fazla paketlik Nix deposu",
        "en": "A Nix repository of over 10,000 packages"
      }
    ],
    "releaseModel": {
      "tr": "6 aylık kanallar + kararlı/kararsız",
      "en": "6-month channels + stable/unstable"
    },
    "releaseStyle": "stable",
    "desktops": [
      "gnome",
      "kde",
      "xfce",
      "other"
    ],
    "ease": 1,
    "purposes": [
      "development",
      "server",
      "learning"
    ],
    "hardware": [
      "low",
      "mid",
      "high"
    ],
    "firstStep": {
      "tr": "nixos.org/download adresinden grafik imajı indirin; kurulum sonrası /etc/nixos/configuration.nix dosyasını düzenleyin.",
      "en": "Download the graphical image from nixos.org/download; after installation, edit /etc/nixos/configuration.nix."
    },
    "website": "https://nixos.org/",
    "atomic": true,
    "lts": false,
    "freeSoftware": "important",
    "newHardware": false,
    "local": false,
    "init": ["systemd"],
    "initChoice": false
  },
  {
    "id": "void",
    "name": "Void Linux",
    "short": "V",
    "color": "#478061",
    "base": "independent",
    "basedOn": {
      "tr": "Bağımsız",
      "en": "Independent"
    },
    "packageManager": "XBPS",
    "tagline": {
      "tr": "Bağımsız, hafif ve runit init sistemiyle gelen yuvarlanan sürüm dağıtımı.",
      "en": "An independent, lightweight rolling release built around the runit init system."
    },
    "description": {
      "tr": "Void Linux, kendi XBPS paket yöneticisini ve runit init sistemini kullanan bağımsız bir yuvarlanan sürüm dağıtımıdır. Sade kurulumu, glibc ve musl seçenekleriyle geliştiriciler ve deneyimli kullanıcılar için esnek bir masaüstü ya da sunucu sunar.",
      "en": "Void Linux is an independent rolling release using its own XBPS package manager and the runit init system. A simple install with glibc or musl options makes it a flexible desktop or server for developers and experienced users."
    },
    "forWho": {
      "tr": "Hafif, bağımsız ve init sistemi üzerinde tam söz sahibi olmak isteyen ileri düzey kullanıcılar.",
      "en": "Advanced users who want a lean, independent system with full control over the init system."
    },
    "highlights": [
      {
        "tr": "Hızlı XBPS paket yöneticisi ve xbps-src ile derleme",
        "en": "Fast XBPS package manager and xbps-src builds"
      },
      {
        "tr": "runit ile sade ve öngörülebilir servis yönetimi",
        "en": "Simple, predictable service management with runit"
      },
      {
        "tr": "musl seçeneğiyle ultra hafif kurulum",
        "en": "Ultra-light setups with the musl option"
      }
    ],
    "releaseModel": {
      "tr": "Yuvarlanan sürüm",
      "en": "Rolling release"
    },
    "releaseStyle": "rolling",
    "desktops": [
      "xfce",
      "kde",
      "other"
    ],
    "ease": 2,
    "purposes": [
      "everyday",
      "development",
      "server",
      "privacy"
    ],
    "hardware": [
      "low",
      "mid",
      "high"
    ],
    "firstStep": {
      "tr": "voidlinux.org/download adresinden Xfce canlı imajını indirin; xbps-install -Su komutuyla sistemi güncelleyin.",
      "en": "Download the Xfce live image from voidlinux.org/download; update the system with xbps-install -Su."
    },
    "website": "https://voidlinux.org/",
    "atomic": false,
    "lts": false,
    "freeSoftware": "standard",
    "newHardware": true,
    "local": false,
    "init": ["runit"],
    "initChoice": false
  },
  {
    "id": "gentoo",
    "name": "Gentoo",
    "short": "Ge",
    "color": "#54487a",
    "base": "independent",
    "basedOn": {
      "tr": "Bağımsız",
      "en": "Independent"
    },
    "packageManager": "Portage",
    "tagline": {
      "tr": "Kaynak koddan derleme ve USE bayraklarıyla tam özelleştirme sunan köklü dağıtım.",
      "en": "A long-standing distribution offering full customisation through source builds and USE flags."
    },
    "description": {
      "tr": "Gentoo Linux, paketleri kaynak koddan derleyerek donanıma ve tercihlere tam uyum sağlayan, Portage paket yöneticisini kullanan bağımsız bir dağıtımdır. Öğrenme eğrisi dik olsa da sistem üzerinde olağanüstü kontrol verir.",
      "en": "Gentoo Linux compiles packages from source for a tight fit with your hardware and preferences, using the Portage package manager. Its learning curve is steep, but it gives exceptional control over the system."
    },
    "forWho": {
      "tr": "Sistemin her katmanını anlamak, derlemek ve en iyi performans için ayarlamak isteyen ileri düzey kullanıcılar.",
      "en": "Advanced users who want to understand, compile, and tune every layer of the system."
    },
    "highlights": [
      {
        "tr": "Portage ve USE bayraklarıyla ince ayar",
        "en": "Fine-grained control with Portage and USE flags"
      },
      {
        "tr": "Donanıma özel optimize edilmiş paketler",
        "en": "Packages optimised for your hardware"
      },
      {
        "tr": "Kapsamlı Gentoo El Kitabı",
        "en": "The comprehensive Gentoo Handbook"
      }
    ],
    "releaseModel": {
      "tr": "Yuvarlanan sürüm",
      "en": "Rolling release"
    },
    "releaseStyle": "rolling",
    "desktops": [
      "kde",
      "gnome",
      "xfce",
      "other"
    ],
    "ease": 1,
    "purposes": [
      "development",
      "server",
      "learning"
    ],
    "hardware": [
      "mid",
      "high"
    ],
    "firstStep": {
      "tr": "gentoo.org/downloads adresinden kurulum ortamını indirin; resmî El Kitabı'ndaki adımları dikkatle izleyin.",
      "en": "Download the installation environment from gentoo.org/downloads and follow the official Handbook carefully."
    },
    "website": "https://www.gentoo.org/",
    "atomic": false,
    "lts": false,
    "freeSoftware": "standard",
    "newHardware": true,
    "local": false,
    "init": ["openrc", "systemd"],
    "initChoice": true
  },
  {
    "id": "alpine",
    "name": "Alpine Linux",
    "short": "Al",
    "color": "#0d597f",
    "base": "independent",
    "basedOn": {
      "tr": "Bağımsız",
      "en": "Independent"
    },
    "packageManager": "APK",
    "tagline": {
      "tr": "Konteynerler, sunucular ve gömülü sistemler için tasarlanmış küçük ve güvenli dağıtım.",
      "en": "A small, security-minded distribution designed for containers, servers, and embedded systems."
    },
    "description": {
      "tr": "Alpine Linux, musl libc ve BusyBox tabanlı, az kaynak tüketen ve güvenliği ön planda tutan bağımsız bir dağıtımdır. APK paket yöneticisi ve küçük imaj boyutuyla özellikle konteyner ve sunucularda yaygındır.",
      "en": "Alpine Linux is an independent, low-resource distribution built on musl libc and BusyBox with security as a priority. Its APK package manager and tiny images make it especially popular for containers and servers."
    },
    "forWho": {
      "tr": "Sunucu, konteyner veya gömülü sistemlerde hafif ve güvenli bir temel arayan ileri düzey kullanıcılar.",
      "en": "Advanced users seeking a lightweight, secure base for servers, containers, or embedded systems."
    },
    "highlights": [
      {
        "tr": "Konteyner imajlarının çoğunun temelinde yer alır",
        "en": "The base of many container images"
      },
      {
        "tr": "APK ile hızlı ve küçük kurulumlar",
        "en": "Fast, tiny installs with APK"
      },
      {
        "tr": "musl ve BusyBox ile düşük kaynak tüketimi",
        "en": "Low resource use with musl and BusyBox"
      }
    ],
    "releaseModel": {
      "tr": "6 aylık sabit sürümler + edge",
      "en": "6-month stable releases + edge"
    },
    "releaseStyle": "stable",
    "desktops": [
      "other",
      "xfce"
    ],
    "ease": 2,
    "purposes": [
      "server",
      "development",
      "privacy"
    ],
    "hardware": [
      "low",
      "mid",
      "high"
    ],
    "firstStep": {
      "tr": "alpinelinux.org/downloads adresinden Standard imajını indirin; kurulumu komut satırından setup-alpine ile yapın.",
      "en": "Download the Standard image from alpinelinux.org/downloads; install from the command line with setup-alpine."
    },
    "website": "https://alpinelinux.org/",
    "atomic": false,
    "lts": false,
    "freeSoftware": "standard",
    "newHardware": false,
    "local": false,
    "init": ["openrc"],
    "initChoice": false
  },
  {
    "id": "rocky",
    "name": "Rocky Linux",
    "short": "Ro",
    "color": "#0f9d6f",
    "base": "rhel",
    "basedOn": {
      "tr": "RHEL uyumlu",
      "en": "RHEL-compatible"
    },
    "packageManager": "DNF (rpm)",
    "tagline": {
      "tr": "Red Hat Enterprise Linux ile uyumlu, uzun destekli kurumsal dağıtım.",
      "en": "A long-support enterprise distribution compatible with Red Hat Enterprise Linux."
    },
    "description": {
      "tr": "Rocky Linux, RHEL ile ikili uyumluluğu hedefleyen ve topluluk tarafından sürdürülen bir kurumsal dağıtımdır. DNF, GNOME masaüstü ve on yıla varan güvenlik desteğiyle sunucularda ve kamu kurumlarında tercih edilir.",
      "en": "Rocky Linux is a community-maintained enterprise distribution aiming for binary compatibility with RHEL. DNF, an optional GNOME desktop, and up to a decade of security support make it a favourite for servers and public institutions."
    },
    "forWho": {
      "tr": "Kurumsal uygulamalar ve sunucular için RHEL uyumlu, uzun ömürlü platform arayanlar.",
      "en": "Anyone who needs a RHEL-compatible, long-lived platform for enterprise apps and servers."
    },
    "highlights": [
      {
        "tr": "RHEL ile uyumlu paketler ve komutlar",
        "en": "RHEL-compatible packages and commands"
      },
      {
        "tr": "10 yıla kadar güvenlik yaması desteği",
        "en": "Up to 10 years of security updates"
      },
      {
        "tr": "SELinux, Podman ve sistem yönetim araçları",
        "en": "SELinux, Podman, and system management tools"
      }
    ],
    "releaseModel": {
      "tr": "Sabit sürüm (≈10 yıl destek)",
      "en": "Fixed release (≈10 years support)"
    },
    "releaseStyle": "stable",
    "desktops": [
      "gnome"
    ],
    "ease": 3,
    "purposes": [
      "server",
      "public",
      "development"
    ],
    "hardware": [
      "mid",
      "high"
    ],
    "firstStep": {
      "tr": "rockylinux.org/download adresinden DVD imajını indirin; sunucu kurulumu için Minimal seçeneğini tercih edebilirsiniz.",
      "en": "Download the DVD image from rockylinux.org/download; choose the Minimal option for servers."
    },
    "website": "https://rockylinux.org/",
    "atomic": false,
    "lts": true,
    "freeSoftware": "standard",
    "newHardware": false,
    "local": false,
    "init": ["systemd"],
    "initChoice": false
  },
  {
    "id": "almalinux",
    "name": "AlmaLinux",
    "short": "Am",
    "color": "#c26a0a",
    "base": "rhel",
    "basedOn": {
      "tr": "RHEL uyumlu",
      "en": "RHEL-compatible"
    },
    "packageManager": "DNF (rpm)",
    "tagline": {
      "tr": "RHEL uyumlu, topluluk sahipliğinde ücretsiz kurumsal dağıtım.",
      "en": "A free, community-owned enterprise distribution compatible with RHEL."
    },
    "description": {
      "tr": "AlmaLinux, RHEL uyumlu ve topluluk vakfıyla sürdürülen bir kurumsal dağıtımdır. Uzun destek döngüsü, geniş bulut imajı desteği ve DNF tabanlı yönetimiyle sunucular için güçlü bir seçenektir.",
      "en": "AlmaLinux is a RHEL-compatible enterprise distribution sustained by a community foundation. A long support cycle, broad cloud image availability, and DNF-based management make it a strong server choice."
    },
    "forWho": {
      "tr": "Kurumsal sunucularda ve bulut ortamlarında RHEL uyumluluğu isteyen sistem yöneticileri.",
      "en": "System administrators needing RHEL compatibility on enterprise servers and in the cloud."
    },
    "highlights": [
      {
        "tr": "RHEL ile uyumlu ABI ve paket ekosistemi",
        "en": "RHEL-compatible ABI and package ecosystem"
      },
      {
        "tr": "Bulut ve konteyner ortamlarına hazır imajlar",
        "en": "Ready images for cloud and container environments"
      },
      {
        "tr": "10 yıla varan destek takvimi",
        "en": "Support lifecycle of up to 10 years"
      }
    ],
    "releaseModel": {
      "tr": "Sabit sürüm (≈10 yıl destek)",
      "en": "Fixed release (≈10 years support)"
    },
    "releaseStyle": "stable",
    "desktops": [
      "gnome"
    ],
    "ease": 3,
    "purposes": [
      "server",
      "public",
      "development"
    ],
    "hardware": [
      "mid",
      "high"
    ],
    "firstStep": {
      "tr": "almalinux.org adresinden Minimal ISO indirin; kurulumda ağ ve disk yapılandırmasını tamamlayın.",
      "en": "Download the Minimal ISO from almalinux.org; complete network and disk configuration during setup."
    },
    "website": "https://almalinux.org/",
    "atomic": false,
    "lts": true,
    "freeSoftware": "standard",
    "newHardware": false,
    "local": false,
    "init": ["systemd"],
    "initChoice": false
  },
  {
    "id": "raspberry-pi-os",
    "name": "Raspberry Pi OS",
    "short": "Rp",
    "color": "#c51a4a",
    "base": "debian",
    "basedOn": {
      "tr": "Debian",
      "en": "Debian"
    },
    "packageManager": "APT (deb)",
    "tagline": {
      "tr": "Raspberry Pi tek kart bilgisayarları için optimize edilmiş Debian tabanlı sistem.",
      "en": "A Debian-based system optimised for Raspberry Pi single-board computers."
    },
    "description": {
      "tr": "Raspberry Pi OS, Raspberry Pi kartları için özel olarak hazırlanmış Debian tabanlı bir dağıtımdır. PIXEL masaüstü, GPIO araçları ve eğitim yazılımlarıyla elektronik ve kodlama öğrenmek için idealdir.",
      "en": "Raspberry Pi OS is a Debian-based distribution tailored to Raspberry Pi boards. The PIXEL desktop, GPIO tools, and educational software make it ideal for learning electronics and coding."
    },
    "forWho": {
      "tr": "Raspberry Pi ile elektronik, kodlama ve küçük sunucu projeleri yapanlar.",
      "en": "Makers using Raspberry Pi for electronics, coding, and small server projects."
    },
    "highlights": [
      {
        "tr": "Raspberry Pi donanımına özel sürücü ve optimizasyonlar",
        "en": "Drivers and optimisations specific to Raspberry Pi hardware"
      },
      {
        "tr": "PIXEL masaüstü ve eğitim uygulamaları",
        "en": "PIXEL desktop and educational applications"
      },
      {
        "tr": "GPIO ve kamera için hazır araçlar",
        "en": "Ready tools for GPIO and the camera"
      }
    ],
    "releaseModel": {
      "tr": "Sabit sürüm (Debian tabanlı)",
      "en": "Fixed release (based on Debian)"
    },
    "releaseStyle": "stable",
    "desktops": [
      "lxde"
    ],
    "ease": 5,
    "purposes": [
      "everyday",
      "learning",
      "development"
    ],
    "hardware": [
      "low",
      "mid"
    ],
    "firstStep": {
      "tr": "raspberrypi.com/software adresinden Raspberry Pi Imager ile SD karta yazın; ilk açılışta kullanıcı ve ağ ayarlarını yapın.",
      "en": "Write the image to an SD card with Raspberry Pi Imager from raspberrypi.com/software; set up the user and network on first boot."
    },
    "website": "https://www.raspberrypi.com/software/",
    "atomic": false,
    "lts": true,
    "freeSoftware": "standard",
    "newHardware": false,
    "local": false,
    "init": ["systemd"],
    "initChoice": false
  },
  {
    "id": "steamos",
    "name": "SteamOS",
    "short": "St",
    "color": "#1d4ed8",
    "base": "arch",
    "basedOn": {
      "tr": "Arch Linux",
      "en": "Arch Linux"
    },
    "packageManager": "Pacman + Flatpak (salt okunur kök)",
    "tagline": {
      "tr": "Valve'ın Steam Deck ve oyun donanımları için geliştirdiği Arch tabanlı oyun sistemi.",
      "en": "Valve's Arch-based gaming system for Steam Deck and gaming hardware."
    },
    "description": {
      "tr": "SteamOS, Steam Deck'te kullanılan ve Arch Linux tabanlı, oyun odaklı bir işletim sistemidir. KDE Plasma tabanlı Masaüstü Modu ve salt okunur A/B güncelleme yapısıyla oyun ve medya tüketimine odaklanır.",
      "en": "SteamOS is the Arch-based, gaming-focused operating system used on the Steam Deck. It centres on gaming and media through a KDE Plasma-based Desktop Mode and a read-only A/B update scheme."
    },
    "forWho": {
      "tr": "Steam Deck veya benzeri taşınabilir oyun bilgisayarı kullanan, ek kurulumla uğraşmak istemeyen oyuncular.",
      "en": "Players on Steam Deck or similar handhelds who prefer gaming without extra setup."
    },
    "highlights": [
      {
        "tr": "Steam Deck için optimize edilmiş oyun modu",
        "en": "A gaming mode optimised for Steam Deck"
      },
      {
        "tr": "KDE Plasma ile masaüstü geçişi",
        "en": "Desktop Mode powered by KDE Plasma"
      },
      {
        "tr": "Flatpak ile ek uygulama kurulumu",
        "en": "Extra apps via Flatpak"
      }
    ],
    "releaseModel": {
      "tr": "Sabit sürüm (A/B imaj güncellemesi)",
      "en": "Fixed release (A/B image updates)"
    },
    "releaseStyle": "stable",
    "desktops": [
      "kde"
    ],
    "ease": 4,
    "purposes": [
      "gaming",
      "everyday"
    ],
    "hardware": [
      "mid",
      "high"
    ],
    "firstStep": {
      "tr": "Steam Deck'te güncellemeleri Ayarlar > Sistem'den yapın; Masaüstü Modu'na güç menüsünden geçebilirsiniz.",
      "en": "On a Steam Deck, update from Settings > System; switch to Desktop Mode from the power menu."
    },
    "website": "https://store.steampowered.com/steamos/",
    "atomic": true,
    "lts": false,
    "freeSoftware": "standard",
    "newHardware": true,
    "local": false,
    "init": ["systemd"],
    "initChoice": false
  },
  {
    "id": "tails",
    "name": "Tails",
    "short": "Ta",
    "color": "#56347c",
    "base": "debian",
    "basedOn": {
      "tr": "Debian",
      "en": "Debian"
    },
    "packageManager": "APT (kalıcı depolama ile)",
    "tagline": {
      "tr": "İz bırakmadan çalışmak için Tor ağıyla bütünleşik, canlı USB dağıtımı.",
      "en": "A live USB distribution with Tor built in for leaving no trace."
    },
    "description": {
      "tr": "Tails (The Amnesic Incognito Live System), USB bellekten çalışan ve tüm internet trafiğini Tor ağı üzerinden yönlendiren Debian tabanlı bir gizlilik dağıtımıdır. Kapatıldığında yerel iz bırakmaz; kalıcılık isteğe bağlı ve şifrelidir.",
      "en": "Tails (The Amnesic Incognito Live System) is a Debian-based privacy distribution that runs from a USB stick and routes all internet traffic through Tor. It leaves no local trace on shutdown, and persistence is optional and encrypted."
    },
    "forWho": {
      "tr": "Gözetim veya sansür riski altında güvenli iletişim kurması gereken, yüksek gizlilik isteyen kullanıcılar.",
      "en": "Users with high privacy needs who must communicate safely under surveillance or censorship risk."
    },
    "highlights": [
      {
        "tr": "Tor ve Tor Browser kutudan çıkarılmış gelir",
        "en": "Tor and Tor Browser included out of the box"
      },
      {
        "tr": "Kapatınca tüm oturum verisi silinir",
        "en": "All session data is erased on shutdown"
      },
      {
        "tr": "Şifreli kalıcı depolama seçeneği",
        "en": "Optional encrypted persistent storage"
      }
    ],
    "releaseModel": {
      "tr": "Sabit sürüm (düzenli güvenlik sürümleri)",
      "en": "Fixed release (regular security releases)"
    },
    "releaseStyle": "stable",
    "desktops": [
      "gnome"
    ],
    "ease": 4,
    "purposes": [
      "privacy"
    ],
    "hardware": [
      "mid",
      "high"
    ],
    "firstStep": {
      "tr": "tails.net adresinden imajı indirip resmî yönergedeki gibi USB'ye yazın; ilk açılışta Tor bağlantısını kurmasını bekleyin.",
      "en": "Download the image from tails.net and write it to a USB drive as described in the official instructions; wait for Tor to connect on first boot."
    },
    "website": "https://tails.net/",
    "atomic": false,
    "lts": false,
    "freeSoftware": "important",
    "newHardware": false,
    "local": false,
    "init": ["systemd"],
    "initChoice": false
  },
  {
    "id": "qubes",
    "name": "Qubes OS",
    "short": "Q",
    "color": "#3b6ea5",
    "base": "independent",
    "basedOn": {
      "tr": "Xen (bağımsız)",
      "en": "Xen (independent)"
    },
    "packageManager": "RPM/APT (şablon sistemleriyle)",
    "tagline": {
      "tr": "Her iş akışını ayrı sanal makinede izole eden güvenlik odaklı masaüstü sistemi.",
      "en": "A security-focused desktop that isolates each workflow in its own virtual machine."
    },
    "description": {
      "tr": "Qubes OS, Xen sanallaştırma üzerinde her görevi (tarayıcı, e-posta, iş belgeleri) ayrı ve izole konteyner ya da sanal makinelerde çalıştıran güvenlik odaklı bir işletim sistemidir. Bir bileşen ele geçirilse bile diğer alanlar korunur.",
      "en": "Qubes OS is a security-focused operating system that runs each task (browsing, email, work documents) in a separate isolated container or virtual machine on Xen. If one component is compromised, the other domains stay protected."
    },
    "forWho": {
      "tr": "Yüksek tehdit modeline sahip gazeteciler, araştırmacılar ve güvenlik profesyonelleri.",
      "en": "Journalists, researchers, and security professionals with a high threat model."
    },
    "highlights": [
      {
        "tr": "Xen tabanlı güçlü izolasyon",
        "en": "Strong isolation based on Xen"
      },
      {
        "tr": "Fedora, Debian ve Whonix şablon sistemleri",
        "en": "Fedora, Debian, and Whonix template systems"
      },
      {
        "tr": "Tek tıkla bağlanan Whonix Tor alanları",
        "en": "One-click Whonix Tor domains"
      }
    ],
    "releaseModel": {
      "tr": "Sabit sürüm",
      "en": "Fixed release"
    },
    "releaseStyle": "stable",
    "desktops": [
      "xfce"
    ],
    "ease": 1,
    "purposes": [
      "privacy"
    ],
    "hardware": [
      "high"
    ],
    "firstStep": {
      "tr": "qubes-os.org/downloads adresinden imajı indirin; 16 GB ve üzeri RAM ile sanallaştırma desteğinin açık olduğundan emin olun.",
      "en": "Download the image from qubes-os.org/downloads; make sure you have 16 GB or more RAM and virtualization enabled."
    },
    "website": "https://www.qubes-os.org/",
    "atomic": false,
    "lts": false,
    "freeSoftware": "important",
    "newHardware": false,
    "local": false,
    "init": ["systemd"],
    "initChoice": false
  },
  {
    "id": "antix",
    "name": "antiX",
    "short": "aX",
    "color": "#0e7490",
    "base": "debian",
    "basedOn": {
      "tr": "Debian Stable",
      "en": "Debian Stable"
    },
    "packageManager": "APT (deb)",
    "tagline": {
      "tr": "Eski bilgisayarları canlandıran, systemd'siz hafif Debian tabanlı dağıtım.",
      "en": "A lightweight, systemd-free Debian-based distribution that revives old computers."
    },
    "description": {
      "tr": "antiX, Debian Stable tabanlı olup IceWM ve Fluxbox gibi hafif pencere yöneticileriyle çok eski donanımlarda bile akıcı çalışır. systemd yerine sysvinit veya runit kullanır; kalıcı canlı USB desteğiyle tanınır.",
      "en": "antiX is based on Debian Stable and runs smoothly even on very old hardware thanks to lightweight window managers such as IceWM and Fluxbox. It uses sysvinit or runit instead of systemd and is known for its persistent live USB support."
    },
    "forWho": {
      "tr": "Eski dizüstü ve masaüstü bilgisayarları yeniden kullanmak isteyen, hafifliği önceleyen kullanıcılar.",
      "en": "Users who prioritise lightness and want to reuse old laptops and desktops."
    },
    "highlights": [
      {
        "tr": "Çok düşük RAM ve eski CPU'larda akıcı çalışma",
        "en": "Smooth operation on very low RAM and old CPUs"
      },
      {
        "tr": "Sysvinit veya runit ile systemd'siz yapı",
        "en": "A systemd-free setup with sysvinit or runit"
      },
      {
        "tr": "Kalıcı USB kurulumu ve canlı kip araçları",
        "en": "Persistent USB installs and live-mode tools"
      }
    ],
    "releaseModel": {
      "tr": "Sabit sürüm (Debian Stable tabanlı)",
      "en": "Fixed release (based on Debian Stable)"
    },
    "releaseStyle": "stable",
    "desktops": [
      "icewm",
      "fluxbox",
      "xfce"
    ],
    "ease": 3,
    "purposes": [
      "oldPc",
      "everyday",
      "learning"
    ],
    "hardware": [
      "low",
      "mid",
      "high"
    ],
    "firstStep": {
      "tr": "antixlinux.com adresinden mimarinize uygun imajı indirin; kurulumda önyükleme seçeneklerini sisteme göre belirleyin.",
      "en": "Download the image matching your architecture from antixlinux.com; choose boot options appropriate for your machine during setup."
    },
    "website": "https://antixlinux.com/",
    "atomic": false,
    "lts": false,
    "freeSoftware": "standard",
    "newHardware": false,
    "local": false,
    "init": ["sysvinit", "runit"],
    "initChoice": true
  },
  {
    "id": "lubuntu",
    "name": "Lubuntu",
    "short": "Lu",
    "color": "#0a7c9e",
    "base": "ubuntu",
    "basedOn": {
      "tr": "Ubuntu LTS",
      "en": "Ubuntu LTS"
    },
    "packageManager": "APT (deb) + Snap + Flatpak",
    "tagline": {
      "tr": "Ubuntu LTS tabanlı, LXQt ile hafif ve sade masaüstü.",
      "en": "A lightweight, simple desktop built on Ubuntu LTS with LXQt."
    },
    "description": {
      "tr": "Lubuntu, Ubuntu'nun resmî sürümü olarak LXQt masaüstüyle gelir ve eski ya da düşük donanımlı bilgisayarlarda akıcı bir deneyim sunar. Ubuntu depolarına, Snap'e ve Flatpak'a erişebilir.",
      "en": "Lubuntu is an official Ubuntu edition featuring the LXQt desktop, delivering a responsive experience on older or low-spec hardware. It can use Ubuntu repositories, Snap, and Flatpak."
    },
    "forWho": {
      "tr": "Ubuntu sadeliğini hafif donanımda isteyen yeni başlayanlar ve eski dizüstü sahipleri.",
      "en": "Beginners and owners of older laptops who want Ubuntu simplicity on light hardware."
    },
    "highlights": [
      {
        "tr": "LXQt ile düşük RAM tüketimi",
        "en": "Low RAM usage with LXQt"
      },
      {
        "tr": "Ubuntu LTS'nin 3 yıllık destek döngüsü",
        "en": "Ubuntu LTS with a 3-year support cycle"
      },
      {
        "tr": "APT, Snap ve Flatpak erişimi",
        "en": "Access to APT, Snap, and Flatpak"
      }
    ],
    "releaseModel": {
      "tr": "LTS her 2 yılda bir (3 yıl destek)",
      "en": "LTS every 2 years (3 years support)"
    },
    "releaseStyle": "stable",
    "desktops": [
      "lxqt"
    ],
    "ease": 5,
    "purposes": [
      "oldPc",
      "everyday",
      "office",
      "learning"
    ],
    "hardware": [
      "low",
      "mid",
      "high"
    ],
    "firstStep": {
      "tr": "lubuntu.me/downloads adresinden LTS sürümünü indirin; kurulum sihirbazı ek kodlayıcıları isteyip istemediğinizi sorar.",
      "en": "Download the LTS release from lubuntu.me/downloads; the installer asks whether you want extra media codecs."
    },
    "website": "https://lubuntu.me/",
    "atomic": false,
    "lts": true,
    "freeSoftware": "standard",
    "newHardware": false,
    "local": false,
    "init": ["systemd"],
    "initChoice": false
  },
  {
    "id": "cachyos",
    "name": "CachyOS",
    "short": "CA",
    "color": "#0ea5e9",
    "base": "arch",
    "basedOn": {
      "tr": "Arch Linux",
      "en": "Arch Linux"
    },
    "packageManager": "Pacman + AUR (+ Flatpak)",
    "tagline": {
      "tr": "Arch tabanlı, performans için optimize edilmiş çekirdek ve paketlerle gelen hızlı dağıtım.",
      "en": "A fast Arch-based distribution shipping performance-optimised kernels and packages."
    },
    "description": {
      "tr": "CachyOS, Arch Linux üzerine kurulan ve x86-64-v3/v4 optimizasyonları, özel derlenmiş çekirdekler ve hazır gelen Btrfs anlık görüntü araçlarıyla öne çıkan bir dağıtımdır. KDE Plasma varsayılan olarak gelir; Xfce, GNOME ve Hyprland gibi masaüstü seçenekleri de sunulur. Arch depolarına ve AUR’a erişim sayesinde yazılım yelpazesi oldukça geniştir.",
      "en": "CachyOS is built on Arch Linux and stands out with x86-64-v3/v4 optimisations, custom-compiled kernels, and ready-to-use Btrfs snapshot tools. KDE Plasma is the default, with Xfce, GNOME, and Hyprland options available. Access to the Arch repositories and the AUR keeps its software catalogue broad."
    },
    "forWho": {
      "tr": "Arch ekosistemini tanıyan, güncel yazılım ve yüksek performans isteyen orta ve ileri düzey kullanıcılar için.",
      "en": "For intermediate and advanced users who know the Arch ecosystem and want current software with high performance."
    },
    "highlights": [
      {
        "tr": "x86-64 optimizasyonlu çekirdek ve paket deposu",
        "en": "x86-64 optimised kernel and package repository"
      },
      {
        "tr": "KDE Plasma varsayılan, çoklu masaüstü seçeneği",
        "en": "KDE Plasma by default with multiple desktop options"
      },
      {
        "tr": "Hazır Btrfs anlık görüntü ve geri alma araçları",
        "en": "Ready-made Btrfs snapshot and rollback tools"
      }
    ],
    "releaseModel": {
      "tr": "Yuvarlanan sürüm",
      "en": "Rolling release"
    },
    "releaseStyle": "rolling",
    "desktops": [
      "kde",
      "xfce",
      "gnome",
      "other"
    ],
    "ease": 3,
    "purposes": [
      "everyday",
      "gaming",
      "development",
      "design",
      "learning"
    ],
    "hardware": [
      "low",
      "mid",
      "high"
    ],
    "firstStep": {
      "tr": "cachyos.org adresinden imajı indirip USB’ye yazın; canlı ortamda Calamares kurulumunu başlatın.",
      "en": "Download the image from cachyos.org and write it to a USB drive, then launch the Calamares installer from the live session."
    },
    "website": "https://cachyos.org/",
    "atomic": false,
    "lts": false,
    "freeSoftware": "standard",
    "newHardware": true,
    "local": false,
    "init": ["systemd"],
    "initChoice": false
  },
  {
    "id": "kubuntu",
    "name": "Kubuntu",
    "short": "KU",
    "color": "#0079c1",
    "base": "ubuntu",
    "basedOn": {
      "tr": "Ubuntu",
      "en": "Ubuntu"
    },
    "packageManager": "APT (deb) + Snap + Flatpak",
    "tagline": {
      "tr": "Ubuntu tabanlı, KDE Plasma masaüstüyle gelen resmî Ubuntu türevi.",
      "en": "Official Ubuntu flavour built on Ubuntu and shipping the KDE Plasma desktop."
    },
    "description": {
      "tr": "Kubuntu, Ubuntu’nun sağlam depo ve destek yapısını KDE Plasma’nın esnek arayüzüyle birleştirir. LTS sürümleri uzun süreli güncelleme alır; Dolphin dosya yöneticisi, KDE PIM ve KDE uygulamaları kutudan çıkar. Windows’tan geçenler için tanıdık düzeni ve geniş özelleştirme seçenekleriyle dengeli bir masaüstü sunar.",
      "en": "Kubuntu combines Ubuntu’s solid repositories and support with the flexible KDE Plasma interface. LTS releases receive long-term updates, and Dolphin, KDE PIM, and KDE applications come out of the box. It offers a balanced desktop with a familiar layout and deep customisation for Windows switchers."
    },
    "forWho": {
      "tr": "Ubuntu tabanını ve KDE Plasma masaüstünü birlikte isteyen yeni başlayanlar ile kurumsal kullanıcılar için.",
      "en": "For beginners and institutional users who want the Ubuntu base and the KDE Plasma desktop together."
    },
    "highlights": [
      {
        "tr": "Ubuntu LTS tabanı ve geniş paket uyumluluğu",
        "en": "Ubuntu LTS base with broad package compatibility"
      },
      {
        "tr": "KDE Plasma ile gelişmiş görünüm ayarları",
        "en": "Extensive visual customisation with KDE Plasma"
      },
      {
        "tr": "KDE uygulama ailesi ve Dolphin dosya yöneticisi",
        "en": "KDE application suite and Dolphin file manager"
      }
    ],
    "releaseModel": {
      "tr": "LTS her 2 yılda bir + 6 aylık ara sürümler",
      "en": "LTS every 2 years + 6-month interim releases"
    },
    "releaseStyle": "stable",
    "desktops": [
      "kde"
    ],
    "ease": 5,
    "purposes": [
      "everyday",
      "office",
      "development",
      "design",
      "gaming",
      "learning"
    ],
    "hardware": [
      "mid",
      "high"
    ],
    "firstStep": {
      "tr": "kubuntu.org adresinden LTS imajını indirip USB’ye yazın; kurulumda dil, klavye ve disk bölümlerini seçin.",
      "en": "Download the LTS image from kubuntu.org and write it to a USB drive; choose language, keyboard, and disk layout during setup."
    },
    "website": "https://kubuntu.org/",
    "atomic": false,
    "lts": true,
    "freeSoftware": "standard",
    "newHardware": false,
    "local": false,
    "init": ["systemd"],
    "initChoice": false
  },
  {
    "id": "xubuntu",
    "name": "Xubuntu",
    "short": "XU",
    "color": "#1b7fb8",
    "base": "ubuntu",
    "basedOn": {
      "tr": "Ubuntu",
      "en": "Ubuntu"
    },
    "packageManager": "APT (deb) + Snap + Flatpak",
    "tagline": {
      "tr": "Ubuntu tabanlı, hafif ve klasik Xfce masaüstüyle gelen resmî türev.",
      "en": "Official Ubuntu flavour featuring the lightweight, classic Xfce desktop."
    },
    "description": {
      "tr": "Xubuntu, Ubuntu depolarını ve LTS destek döngüsünü hafif bir Xfce masaüstüyle sunar. Az kaynak tüketen yapısı sayesinde eski dizüstü ve masaüstü bilgisayarları yeniden kullanışlı hâle getirir; yine de modern uygulamalar, Flatpak ve Snap erişimi korunur. Basit, öngörülebilir ve hızlı bir günlük masaüstü arayanlar için idealdir.",
      "en": "Xubuntu delivers Ubuntu repositories and LTS support with a lightweight Xfce desktop. Its low resource use brings older laptops and desktops back to life while retaining access to modern apps, Flatpak, and Snap. It is ideal for those seeking a simple, predictable, and fast everyday desktop."
    },
    "forWho": {
      "tr": "Eski veya düşük donanımlı bilgisayarda hızlı, sade ve destekli bir masaüstü isteyenler için.",
      "en": "For anyone wanting a fast, simple, supported desktop on older or low-spec hardware."
    },
    "highlights": [
      {
        "tr": "Xfce ile düşük RAM ve CPU kullanımı",
        "en": "Low RAM and CPU usage with Xfce"
      },
      {
        "tr": "Ubuntu LTS tabanı ve depo uyumluluğu",
        "en": "Ubuntu LTS base and repository compatibility"
      },
      {
        "tr": "Sade, klasik ve öğrenmesi kolay arayüz",
        "en": "Clean, classic, easy-to-learn interface"
      }
    ],
    "releaseModel": {
      "tr": "LTS her 2 yılda bir + 6 aylık ara sürümler",
      "en": "LTS every 2 years + 6-month interim releases"
    },
    "releaseStyle": "stable",
    "desktops": [
      "xfce"
    ],
    "ease": 5,
    "purposes": [
      "everyday",
      "office",
      "oldPc",
      "learning",
      "public"
    ],
    "hardware": [
      "low",
      "mid",
      "high"
    ],
    "firstStep": {
      "tr": "xubuntu.org adresinden imajı indirin; USB’ye yazdıktan sonra canlı masaüstünden kurulumu başlatın.",
      "en": "Download the image from xubuntu.org, write it to a USB drive, and start the installer from the live desktop."
    },
    "website": "https://xubuntu.org/",
    "atomic": false,
    "lts": true,
    "freeSoftware": "standard",
    "newHardware": false,
    "local": false,
    "init": ["systemd"],
    "initChoice": false
  },
  {
    "id": "centos-stream",
    "name": "CentOS Stream",
    "short": "CS",
    "color": "#932279",
    "base": "rhel",
    "basedOn": {
      "tr": "Fedora / RHEL",
      "en": "Fedora / RHEL"
    },
    "packageManager": "DNF (rpm)",
    "tagline": {
      "tr": "RHEL’in bir sonraki sürümüne zemin hazırlayan, sürekli güncellenen kurumsal dağıtım.",
      "en": "A continuously updated enterprise distribution that previews the next RHEL release."
    },
    "description": {
      "tr": "CentOS Stream, Red Hat Enterprise Linux’un gelecek sürümünün açık geliştirme hattıdır. Kurumsal Linux ekosistemiyle tam uyumlu paketler, SELinux, Podman ve uzun ömürlü güvenlik akışı sağlar. Üretim sunucularından çok geliştirme, test ve RHEL uyumluluğu doğrulama ortamları için tercih edilir; GNOME masaüstü kurulumu da mümkündür.",
      "en": "CentOS Stream is the open development branch for the next Red Hat Enterprise Linux release. It provides packages fully compatible with the enterprise Linux ecosystem, SELinux, Podman, and a steady security stream. It is aimed more at development, testing, and RHEL compatibility validation than production servers, and a GNOME desktop install is also available."
    },
    "forWho": {
      "tr": "RHEL uyumluluğunu test edecek geliştiriciler, sistem yöneticileri ve kurumsal laboratuvarlar için.",
      "en": "For developers, sysadmins, and enterprise labs that need to validate RHEL compatibility."
    },
    "highlights": [
      {
        "tr": "RHEL ile birebir uyumlu paket ve araç zinciri",
        "en": "Package and toolchain compatibility with RHEL"
      },
      {
        "tr": "SELinux, Podman ve systemd tabanlı kurumsal yapı",
        "en": "Enterprise stack built on SELinux, Podman, and systemd"
      },
      {
        "tr": "Sürekli akan güvenlik ve hata düzeltme güncellemeleri",
        "en": "Continuous stream of security and bug-fix updates"
      }
    ],
    "releaseModel": {
      "tr": "Sürekli akış (RHEL sonraki sürümünün önizlemesi)",
      "en": "Continuous stream (preview of the next RHEL)"
    },
    "releaseStyle": "rolling",
    "desktops": [
      "gnome"
    ],
    "ease": 3,
    "purposes": [
      "server",
      "public",
      "development"
    ],
    "hardware": [
      "mid",
      "high"
    ],
    "firstStep": {
      "tr": "centos.org/centos-stream adresinden imajı indirip sunucuya veya sanal makineye kurun; ilk açılışta dnf update ile güncelleyin.",
      "en": "Download the image from centos.org/centos-stream and install it on a server or virtual machine; run dnf update after first boot."
    },
    "website": "https://www.centos.org/centos-stream/",
    "atomic": false,
    "lts": false,
    "freeSoftware": "standard",
    "newHardware": false,
    "local": false,
    "init": ["systemd"],
    "initChoice": false
  },
  {
    "id": "deepin",
    "name": "Deepin",
    "short": "DE",
    "color": "#1a7cf5",
    "base": "debian",
    "basedOn": {
      "tr": "Debian (Deepin depoları)",
      "en": "Debian (Deepin repositories)"
    },
    "packageManager": "APT (deb) + Flatpak",
    "tagline": {
      "tr": "Şık Deepin Masaüstü Ortamı ve kendi uygulama mağazasıyla gelen Çin merkezli dağıtım.",
      "en": "A Chinese-origin distribution known for the polished Deepin Desktop Environment and its own app store."
    },
    "description": {
      "tr": "Deepin, görsel tasarımı ön planda tutan Deepin Masaüstü Ortamı (DDE) ile tanınır. Kendi uygulama mağazası, kontrol merkezi, dosya yöneticisi ve sistem araçları tek bir tutarlı arayüzde toplanır. Debian tabanlı paket altyapısı sayesinde APT ve Flatpak uygulamalarını kullanabilir; modern ve zarif bir masaüstü deneyimi sunar.",
      "en": "Deepin is known for its visually refined Deepin Desktop Environment (DDE). Its own app store, control centre, file manager, and system tools are unified into a consistent interface. Thanks to its Debian-based package foundation it can use APT and Flatpak apps while offering a modern, elegant desktop experience."
    },
    "forWho": {
      "tr": "Görsel olarak özenli, tek elden yönetilen bir mağaza ve masaüstü deneyimi arayan kullanıcılar için.",
      "en": "For users who value a polished, centrally managed app store and desktop experience."
    },
    "highlights": [
      {
        "tr": "Deepin Masaüstü Ortamı ile modern ve akıcı arayüz",
        "en": "Modern, fluid interface with the Deepin Desktop Environment"
      },
      {
        "tr": "Deepin App Store ile tek tıkla uygulama kurulumu",
        "en": "One-click app installation through Deepin App Store"
      },
      {
        "tr": "Debian tabanlı APT ve Flatpak uyumluluğu",
        "en": "Debian-based APT and Flatpak compatibility"
      }
    ],
    "releaseModel": {
      "tr": "Sabit sürüm + düzenli bakım güncellemeleri",
      "en": "Fixed release with regular maintenance updates"
    },
    "releaseStyle": "stable",
    "desktops": [
      "dde"
    ],
    "ease": 5,
    "purposes": [
      "everyday",
      "office",
      "design",
      "learning"
    ],
    "hardware": [
      "low",
      "mid",
      "high"
    ],
    "firstStep": {
      "tr": "deepin.org adresinden imajı indirip USB’ye yazın; kurulum sihirbazında dil, saat dilimi ve disk seçimini yapın.",
      "en": "Download the image from deepin.org and write it to a USB drive; choose language, time zone, and disk during setup."
    },
    "website": "https://www.deepin.org/",
    "atomic": false,
    "lts": false,
    "freeSoftware": "standard",
    "newHardware": false,
    "local": false,
    "init": ["systemd"],
    "initChoice": false
  },
  {
    "id": "puppy-linux",
    "name": "Puppy Linux",
    "short": "PL",
    "color": "#c78a16",
    "base": "independent",
    "basedOn": {
      "tr": "Bağımsız (Puppy/woof-CE)",
      "en": "Independent (Puppy/woof-CE)"
    },
    "packageManager": "PPM + APT/DNF/Pacman (sürüme göre)",
    "tagline": {
      "tr": "Çok hafif, RAM üzerinden çalışabilen ve eski bilgisayarları canlandıran mini dağıtım.",
      "en": "An ultra-lightweight mini distribution that can run from RAM and revive old computers."
    },
    "description": {
      "tr": "Puppy Linux, küçük boyutlu imajı ve RAM içinde çalışabilen yapısıyla tanınır. Eski bilgisayarlarda USB veya optik diskten başlatılabilir; oturumlar diske kaydedilebilir. Farklı sürümlerinde JWM, ROX, Xfce veya farklı masaüstleri bulunur; temel araçlar ve hafif tarayıcılar kutudan çıkar. Kurtarma, test ve düşük kaynaklı kullanım için pratiktir.",
      "en": "Puppy Linux is known for its small image and ability to run entirely in RAM. It can boot from USB or optical media on old computers, with sessions saved back to disk. Different builds ship JWM, ROX, Xfce, or other desktops along with essential tools and lightweight browsers. It is practical for rescue work, testing, and low-resource use."
    },
    "forWho": {
      "tr": "Çok eski veya kısıtlı donanımlı bilgisayarı hızlıca kullanılır hâle getirmek isteyenler için.",
      "en": "For those who want to quickly make very old or constrained computers usable again."
    },
    "highlights": [
      {
        "tr": "RAM içinde çalışabilen çok hafif yapı",
        "en": "Very lightweight system that can run in RAM"
      },
      {
        "tr": "USB veya optik diskten canlı başlatma",
        "en": "Live boot from USB or optical media"
      },
      {
        "tr": "Oturum kaydetme ve kurtarma araçları",
        "en": "Session saving and rescue tools"
      }
    ],
    "releaseModel": {
      "tr": "Sürüm bazlı sabit imajlar (düzenli güncellemeler)",
      "en": "Fixed release images (regular updates)"
    },
    "releaseStyle": "stable",
    "desktops": [
      "other",
      "xfce",
      "jwm"
    ],
    "ease": 3,
    "purposes": [
      "oldPc",
      "everyday",
      "learning"
    ],
    "hardware": [
      "low",
      "mid"
    ],
    "firstStep": {
      "tr": "puppylinux-woof-ce.github.io adresinden bir sürüm indirip USB’ye yazın; açılışta RAM modunu seçin.",
      "en": "Download a build from puppylinux-woof-ce.github.io and write it to a USB drive; choose RAM mode at boot."
    },
    "website": "https://puppylinux-woof-ce.github.io/",
    "atomic": false,
    "lts": false,
    "freeSoftware": "standard",
    "newHardware": false,
    "local": false,
    "init": ["busybox"],
    "initChoice": false
  },
  {
    "id": "slackware",
    "name": "Slackware",
    "short": "SL",
    "color": "#0f5e9c",
    "base": "independent",
    "basedOn": {
      "tr": "Bağımsız",
      "en": "Independent"
    },
    "packageManager": "pkgtools + Slackpkg",
    "tagline": {
      "tr": "Linux tarihinin en eski ve sade felsefesini sürdüren kaynak dostu dağıtım.",
      "en": "One of the oldest Linux distributions, continuing a minimal and hands-on philosophy."
    },
    "description": {
      "tr": "Slackware, 1993’ten bu yana geliştirilen en eski aktif Linux dağıtımıdır. Paket yöneticisi yerine anlaşılır paket arşivleri ve basit betikler kullanır; sistem yapılandırması metin dosyaları üzerinden yapılır. KDE Plasma ve Xfce masaüstü seçenekleri sunar. Sistemi alttaki katmanlarına kadar tanımak ve tam denetim isteyenler için öğretici bir ortamdır.",
      "en": "Slackware, in development since 1993, is the oldest active Linux distribution. Instead of a dependency-resolving package manager it uses straightforward package tarballs and simple scripts, with configuration handled through text files. It offers KDE Plasma and Xfce desktops. It is an educational environment for people who want to understand and fully control every layer of their system."
    },
    "forWho": {
      "tr": "Sade araçları, metin tabanlı yapılandırmayı ve sistem üzerinde tam denetimi seven deneyimli kullanıcılar için.",
      "en": "For experienced users who appreciate minimal tools, text-based configuration, and complete control."
    },
    "highlights": [
      {
        "tr": "1993’ten beri süren köklü ve sade yapı",
        "en": "Long-standing, minimal design dating back to 1993"
      },
      {
        "tr": "KDE Plasma ve Xfce masaüstü seçenekleri",
        "en": "KDE Plasma and Xfce desktop options"
      },
      {
        "tr": "Metin dosyalarıyla şeffaf sistem yönetimi",
        "en": "Transparent system management through text files"
      }
    ],
    "releaseModel": {
      "tr": "Sabit sürüm (yaklaşık yıllık)",
      "en": "Fixed release (roughly annual)"
    },
    "releaseStyle": "stable",
    "desktops": [
      "kde",
      "xfce",
      "other"
    ],
    "ease": 1,
    "purposes": [
      "server",
      "development",
      "learning",
      "everyday"
    ],
    "hardware": [
      "low",
      "mid",
      "high"
    ],
    "firstStep": {
      "tr": "slackware.com adresinden ISO’yu indirip USB’ye yazın; kurulumda paket gruplarını ve önyükleyiciyi seçin.",
      "en": "Download the ISO from slackware.com and write it to a USB drive; select package groups and the bootloader during setup."
    },
    "website": "http://www.slackware.com/",
    "atomic": false,
    "lts": false,
    "freeSoftware": "important",
    "newHardware": false,
    "local": false,
    "init": ["sysvinit"],
    "initChoice": false
  },
  {
    "id": "solus",
    "name": "Solus",
    "short": "SO",
    "color": "#4c8bf5",
    "base": "independent",
    "basedOn": {
      "tr": "Bağımsız",
      "en": "Independent"
    },
    "packageManager": "eopkg + Flatpak",
    "tagline": {
      "tr": "Bağımsız olarak geliştirilen, Budgie masaüstüyle ünlü kullanıcı dostu dağıtım.",
      "en": "An independently developed, user-friendly distribution famous for its Budgie desktop."
    },
    "description": {
      "tr": "Solus, kendi eopkg paket yöneticisi ve bağımsız depolarıyla geliştirilen bir masaüstü dağıtımıdır. Özgün Budgie masaüstünü doğuran projedir; KDE Plasma, GNOME ve MATE seçenekleri de sunar. Hazır gelen sürücüler, oyun araçları ve temiz arayüzüyle günlük kullanım için cilalı bir deneyim hedefler. Yuvarlanan sürüm modeliyle güncel yazılımı kısa aralıklarla ulaştırır.",
      "en": "Solus is a desktop distribution developed with its own eopkg package manager and independent repositories. It is the project that originated the Budgie desktop and also offers KDE Plasma, GNOME, and MATE. With bundled drivers, gaming tools, and a clean interface, it aims for a polished everyday experience and delivers current software through a rolling release model."
    },
    "forWho": {
      "tr": "Bağımsız, şık ve hazır kurulumlu bir masaüstü dağıtımı denemek isteyenler için.",
      "en": "For users who want to try an independent, polished desktop distribution that works out of the box."
    },
    "highlights": [
      {
        "tr": "Budgie masaüstünün doğduğu proje",
        "en": "The project where the Budgie desktop originated"
      },
      {
        "tr": "Kendi eopkg paket yöneticisi ve bağımsız depolar",
        "en": "Its own eopkg package manager and independent repositories"
      },
      {
        "tr": "Hazır sürücüler ve oyun odaklı araçlar",
        "en": "Bundled drivers and gaming-focused tools"
      }
    ],
    "releaseModel": {
      "tr": "Yuvarlanan sürüm",
      "en": "Rolling release"
    },
    "releaseStyle": "rolling",
    "desktops": [
      "budgie",
      "kde",
      "gnome",
      "mate"
    ],
    "ease": 4,
    "purposes": [
      "everyday",
      "office",
      "design",
      "gaming",
      "learning"
    ],
    "hardware": [
      "low",
      "mid",
      "high"
    ],
    "firstStep": {
      "tr": "getsol.us adresinden imajı indirip USB’ye yazın; canlı ortamdan Budgie veya tercih ettiğiniz masaüstünü kurun.",
      "en": "Download the image from getsol.us and write it to a USB drive; install Budgie or your preferred desktop from the live session."
    },
    "website": "https://getsol.us/",
    "atomic": false,
    "lts": false,
    "freeSoftware": "standard",
    "newHardware": true,
    "local": false,
    "init": ["systemd"],
    "initChoice": false
  },
  {
    "id": "devuan",
    "name": "Devuan",
    "short": "DV",
    "color": "#2f6db3",
    "base": "debian",
    "basedOn": {
      "tr": "Debian",
      "en": "Debian"
    },
    "packageManager": "APT (deb)",
    "tagline": {
      "tr": "systemd olmadan, SysVinit veya OpenRC ile çalışan Debian türevi.",
      "en": "A Debian derivative that runs without systemd, using SysVinit or OpenRC."
    },
    "description": {
      "tr": "Devuan, Debian’ı temel alır ancak init sistemi olarak systemd yerine SysVinit veya OpenRC kullanır. Bu sayede daha yalın bir başlangıç süreci ve geleneksel Unix yapısına yakın bir yönetim sunar. Debian depolarıyla büyük ölçüde uyumludur; Xfce başta olmak üzere KDE, GNOME, Cinnamon, MATE ve LXQt masaüstleriyle gelir. Eski donanımlarda ve minimalist sunucularda da rahat çalışır.",
      "en": "Devuan is based on Debian but uses SysVinit or OpenRC instead of systemd as its init system. This provides a simpler boot process and administration closer to traditional Unix. It is largely compatible with Debian repositories and is available with Xfce as well as KDE, GNOME, Cinnamon, MATE, and LXQt. It also runs comfortably on old hardware and minimal servers."
    },
    "forWho": {
      "tr": "systemd’den bağımsız, geleneksel init yapısını ve Debian uyumluluğunu önemseyen kullanıcılar için.",
      "en": "For users who value a traditional init system without systemd while keeping Debian compatibility."
    },
    "highlights": [
      {
        "tr": "SysVinit veya OpenRC ile systemd’siz başlangıç",
        "en": "systemd-free boot with SysVinit or OpenRC"
      },
      {
        "tr": "Debian depolarıyla geniş uyumluluk",
        "en": "Broad compatibility with Debian repositories"
      },
      {
        "tr": "Eski donanım ve sunucular için hafif seçenekler",
        "en": "Lightweight options for old hardware and servers"
      }
    ],
    "releaseModel": {
      "tr": "Sabit sürüm (Debian tabanlı)",
      "en": "Fixed release (Debian-based)"
    },
    "releaseStyle": "stable",
    "desktops": [
      "xfce",
      "kde",
      "gnome",
      "cinnamon",
      "mate",
      "lxqt"
    ],
    "ease": 3,
    "purposes": [
      "everyday",
      "office",
      "server",
      "privacy",
      "oldPc",
      "learning"
    ],
    "hardware": [
      "low",
      "mid",
      "high"
    ],
    "firstStep": {
      "tr": "devuan.org adresinden imajı indirip USB’ye yazın; kurulumda init sistemini ve masaüstünü seçin.",
      "en": "Download the image from devuan.org and write it to a USB drive; choose the init system and desktop during setup."
    },
    "website": "https://www.devuan.org/",
    "atomic": false,
    "lts": false,
    "freeSoftware": "important",
    "newHardware": false,
    "local": false,
    "init": ["sysvinit", "runit", "openrc"],
    "initChoice": true
  },
  {
    "id": "bazzite",
    "name": "Bazzite",
    "short": "BZ",
    "color": "#7c3aed",
    "base": "fedora",
    "basedOn": {
      "tr": "Fedora Atomic (ublue)",
      "en": "Fedora Atomic (ublue)"
    },
    "packageManager": "rpm-ostree + Flatpak + Distrobox",
    "tagline": {
      "tr": "Oyun konsolu deneyimini masaüstüne taşıyan, imaja dayalı Fedora oyun dağıtımı.",
      "en": "An image-based Fedora gaming distribution that brings a console-like experience to the desktop."
    },
    "description": {
      "tr": "Bazzite, Fedora Atomic teknolojisi üzerine kurulan ve oyun için hazır ayarlanmış bir dağıtımdır. Steam, Proton, Gamescope, MangoHud ve sürücüler gibi bileşenler önceden yapılandırılır; el konsolu ve HTPC görünümü de sunulur. Kök dosya sistemi imaja dayalıdır ve güncellemeler geri alınabilir. KDE Plasma veya GNOME ile gelebilir; Distrobox sayesinde diğer dağıtımların uygulamaları da çalıştırılabilir.",
      "en": "Bazzite is built on Fedora Atomic technology and preconfigured for gaming. Components such as Steam, Proton, Gamescope, MangoHud, and drivers are set up out of the box, with handheld and HTPC modes available. Its root filesystem is image-based and updates are rollback-capable. It ships with KDE Plasma or GNOME, and Distrobox lets you run apps from other distributions too."
    },
    "forWho": {
      "tr": "Kurulumla uğraşmadan oyun odaklı, güncel ve geri alınabilir bir Linux masaüstü isteyen oyuncular için.",
      "en": "For gamers who want a current, rollback-capable Linux desktop tuned for gaming without manual setup."
    },
    "highlights": [
      {
        "tr": "Steam, Proton ve Gamescope önceden yapılandırılmış",
        "en": "Steam, Proton, and Gamescope preconfigured"
      },
      {
        "tr": "İmaja dayalı, geri alınabilir güncellemeler",
        "en": "Image-based updates with rollback"
      },
      {
        "tr": "KDE Plasma veya GNOME ile el konsolu/HTPC modu",
        "en": "KDE Plasma or GNOME with handheld/HTPC modes"
      }
    ],
    "releaseModel": {
      "tr": "İmaja dayalı sürekli güncellemeler (Fedora Atomic)",
      "en": "Continuous image-based updates (Fedora Atomic)"
    },
    "releaseStyle": "stable",
    "desktops": [
      "kde",
      "gnome"
    ],
    "ease": 4,
    "purposes": [
      "gaming",
      "everyday",
      "design",
      "development"
    ],
    "hardware": [
      "mid",
      "high"
    ],
    "firstStep": {
      "tr": "bazzite.gg adresinden masaüstü veya el konsolu imajını indirip USB’ye yazın; kurulumda tercih ettiğiniz masaüstünü seçin.",
      "en": "Download the desktop or handheld image from bazzite.gg and write it to a USB drive; select your preferred desktop during setup."
    },
    "website": "https://bazzite.gg/",
    "atomic": true,
    "lts": false,
    "freeSoftware": "standard",
    "newHardware": true,
    "local": false,
    "init": ["systemd"],
    "initChoice": false
  },
  {
    "id": "parrot-os",
    "name": "Parrot OS",
    "short": "PA",
    "color": "#16a394",
    "base": "debian",
    "basedOn": {
      "tr": "Debian",
      "en": "Debian"
    },
    "packageManager": "APT (deb) + Flatpak",
    "tagline": {
      "tr": "Gizlilik, güvenlik ve sızma testi araçlarını günlük kullanımla birleştiren Debian türevi.",
      "en": "A Debian derivative combining privacy, security, and penetration-testing tools with everyday use."
    },
    "description": {
      "tr": "Parrot OS, gizlilik ve güvenlik odaklı bir Debian tabanlı dağıtımdır. Sızma testi, adli bilişim ve kurtarma araçlarını içeren Security sürümünün yanı sıra günlük kullanım için Home ve HackTheBox gibi özel sürümler sunar. MATE başta olmak üzere KDE, Xfce ve GNOME seçenekleri vardır. Anonimlik araçları ve güncel güvenlik paketleriyle hem öğrenme hem profesyonel test ortamları için uygundur.",
      "en": "Parrot OS is a Debian-based distribution focused on privacy and security. Alongside its Security edition with penetration-testing, forensics, and recovery tools, it offers Home and specialised editions for everyday use and platforms like HackTheBox. MATE is the flagship desktop, with KDE, Xfce, and GNOME also available. Anonymity tools and current security packages make it suitable for both learning and professional testing."
    },
    "forWho": {
      "tr": "Sızma testi, güvenlik araştırması ve gizlilik odaklı günlük kullanım için Debian tabanlı bir ortam arayanlar için.",
      "en": "For those seeking a Debian-based environment for pentesting, security research, and privacy-conscious daily use."
    },
    "highlights": [
      {
        "tr": "Sızma testi ve adli bilişim araçları hazır",
        "en": "Penetration-testing and forensics tools ready to use"
      },
      {
        "tr": "Gizlilik ve anonimlik araçlarıyla birlikte gelir",
        "en": "Ships with privacy and anonymity tools"
      },
      {
        "tr": "Home ve Security sürümleriyle çok amaçlı kullanım",
        "en": "Versatile use through Home and Security editions"
      }
    ],
    "releaseModel": {
      "tr": "Yuvarlanan sürüm",
      "en": "Rolling release"
    },
    "releaseStyle": "rolling",
    "desktops": [
      "mate",
      "kde",
      "xfce",
      "gnome"
    ],
    "ease": 3,
    "purposes": [
      "privacy",
      "cybersecurity",
      "development",
      "learning",
      "everyday"
    ],
    "hardware": [
      "mid",
      "high"
    ],
    "firstStep": {
      "tr": "parrotsec.org adresinden Home veya Security imajını indirip USB’ye yazın; canlı ortamda kurulumu başlatın.",
      "en": "Download the Home or Security image from parrotsec.org, write it to a USB drive, and start the installer from the live session."
    },
    "website": "https://www.parrotsec.org/",
    "atomic": false,
    "lts": false,
    "freeSoftware": "standard",
    "newHardware": false,
    "local": false,
    "init": ["systemd"],
    "initChoice": false
  },
  {
    "id": "vanilla-os",
    "name": "Vanilla OS",
    "short": "VO",
    "color": "#7c3aed",
    "base": "debian",
    "basedOn": {
      "tr": "Debian (bağımsız imaj)",
      "en": "Debian (independent image)"
    },
    "packageManager": "apx + APT (konteyner) + Flatpak",
    "tagline": {
      "tr": "İmaja dayalı güncellemeler ve apx konteynerleriyle yenilikçi, sade bir masaüstü.",
      "en": "An innovative, simple desktop built around image-based updates and apx containers."
    },
    "description": {
      "tr": "Vanilla OS, Debian tabanlı imaja dayalı bir işletim sistemidir. Kök sistemi değiştirilmez; güncellemeler yeni bir imaja geçilerek uygulanır ve sorun çıkarsa önceki sürüme dönülebilir. apx aracı, farklı dağıtımların paketlerini konteyner içinde kurabilmenizi sağlar. GNOME tabanlı temiz masaüstü, Flatpak mağazası ve ilk açılış sihirbazıyla yeni kullanıcılara da hitap eder.",
      "en": "Vanilla OS is a Debian-based, image-based operating system. The root system is not modified in place; updates switch to a new image and can be rolled back if something goes wrong. The apx tool lets you install packages from other distributions inside containers. Its clean GNOME desktop, Flatpak store, and first-run wizard make it approachable for newcomers too."
    },
    "forWho": {
      "tr": "Güncellemelerde güvenlik ve geri dönüş isteyen, modern ve sade bir masaüstü arayan kullanıcılar için.",
      "en": "For users who want safety and rollback in updates and a modern, clean desktop."
    },
    "highlights": [
      {
        "tr": "ABRoot ile geri alınabilir imaja dayalı güncellemeler",
        "en": "Rollback-capable image-based updates via ABRoot"
      },
      {
        "tr": "apx ile farklı dağıtım paketlerini konteynerde kullanma",
        "en": "Run packages from other distributions in containers with apx"
      },
      {
        "tr": "Sade GNOME masaüstü ve Flatpak mağazası",
        "en": "Clean GNOME desktop and Flatpak store"
      }
    ],
    "releaseModel": {
      "tr": "İmaja dayalı sabit sürümler (atomik güncelleme)",
      "en": "Image-based fixed releases (atomic updates)"
    },
    "releaseStyle": "stable",
    "desktops": [
      "gnome"
    ],
    "ease": 4,
    "purposes": [
      "everyday",
      "office",
      "learning",
      "development"
    ],
    "hardware": [
      "mid",
      "high"
    ],
    "firstStep": {
      "tr": "vanillaos.org adresinden Orchid imajını indirip USB’ye yazın; ilk açılış sihirbazını takip edin.",
      "en": "Download the Orchid image from vanillaos.org and write it to a USB drive, then follow the first-run wizard."
    },
    "website": "https://vanillaos.org/",
    "atomic": true,
    "lts": false,
    "freeSoftware": "standard",
    "newHardware": false,
    "local": false,
    "init": ["systemd"],
    "initChoice": false
  },
  {
    "id": "ubuntu-budgie",
    "name": "Ubuntu Budgie",
    "short": "UB",
    "color": "#2f72c4",
    "base": "ubuntu",
    "basedOn": {
      "tr": "Ubuntu",
      "en": "Ubuntu"
    },
    "packageManager": "APT (deb) + Snap + Flatpak",
    "tagline": {
      "tr": "Ubuntu tabanlı, zarif ve hafif Budgie masaüstüyle gelen resmî türev.",
      "en": "Official Ubuntu flavour featuring the elegant, lightweight Budgie desktop."
    },
    "description": {
      "tr": "Ubuntu Budgie, Ubuntu’nun güçlü altyapısını Budgie masaüstüyle birleştirir. Budgie, modern görünümü düşük kaynak tüketimiyle dengeler ve panelini kolayca özelleştirmeye izin verir. GNOME uygulamaları, Ubuntu depoları, Snap ve Flatpak desteğiyle birlikte gelir. Özellikle düzenli, şık ve hafif bir masaüstü arayan yeni başlayanlar için iyi bir seçimdir.",
      "en": "Ubuntu Budgie pairs Ubuntu’s solid foundation with the Budgie desktop. Budgie balances a modern look with low resource usage and makes its panel easy to customise. It includes GNOME apps alongside Ubuntu repositories, Snap, and Flatpak support. It is a strong choice for beginners who want an orderly, attractive, and light desktop."
    },
    "forWho": {
      "tr": "Ubuntu uyumluluğu ile şık ve hafif bir masaüstünü bir arada isteyen yeni başlayanlar için.",
      "en": "For beginners who want Ubuntu compatibility together with an elegant, lightweight desktop."
    },
    "highlights": [
      {
        "tr": "Budgie masaüstü ile düzenli ve şık arayüz",
        "en": "Tidy, stylish interface with the Budgie desktop"
      },
      {
        "tr": "Ubuntu LTS tabanı ve geniş uygulama desteği",
        "en": "Ubuntu LTS base and broad app support"
      },
      {
        "tr": "Düşük kaynak kullanımı ve kolay panel özelleştirme",
        "en": "Low resource use and easy panel customisation"
      }
    ],
    "releaseModel": {
      "tr": "LTS her 2 yılda bir + 6 aylık ara sürümler",
      "en": "LTS every 2 years + 6-month interim releases"
    },
    "releaseStyle": "stable",
    "desktops": [
      "budgie"
    ],
    "ease": 5,
    "purposes": [
      "everyday",
      "office",
      "design",
      "learning",
      "oldPc"
    ],
    "hardware": [
      "low",
      "mid",
      "high"
    ],
    "firstStep": {
      "tr": "ubuntubudgie.org adresinden LTS imajını indirip USB’ye yazın; kurulumda dil ve disk seçimini yapın.",
      "en": "Download the LTS image from ubuntubudgie.org and write it to a USB drive; pick language and disk during setup."
    },
    "website": "https://ubuntubudgie.org/",
    "atomic": false,
    "lts": true,
    "freeSoftware": "standard",
    "newHardware": false,
    "local": false,
    "init": ["systemd"],
    "initChoice": false
  },
  {
    "id": "ubuntu-mate",
    "name": "Ubuntu MATE",
    "short": "UM",
    "color": "#5b8f3a",
    "base": "ubuntu",
    "basedOn": {
      "tr": "Ubuntu",
      "en": "Ubuntu"
    },
    "packageManager": "APT (deb) + Snap + Flatpak",
    "tagline": {
      "tr": "Klasik masaüstü düzenini sevenler için Ubuntu tabanlı MATE türevi.",
      "en": "An Ubuntu-based MATE flavour for those who prefer a classic desktop layout."
    },
    "description": {
      "tr": "Ubuntu MATE, sadeliği ve klasik masaüstü anlayışını seven kullanıcılar için Ubuntu tabanlı bir türevdir. MATE masaüstü, düşük kaynak tüketimiyle eski bilgisayarlarda akıcı çalışır; üst/alt paneller, masaüstü simgeleri ve bildirim alanı tanıdık bir kullanım sunar. Ubuntu depoları ve LTS desteğiyle birlikte gelir; Flatpak ve Snap uygulamaları da kullanılabilir.",
      "en": "Ubuntu MATE is an Ubuntu-based flavour for users who appreciate simplicity and a classic desktop paradigm. The MATE desktop runs smoothly on older machines with low resource use; top/bottom panels, desktop icons, and a notification area provide a familiar experience. It comes with Ubuntu repositories and LTS support, and Flatpak and Snap apps are available."
    },
    "forWho": {
      "tr": "Klasik panelli, hafif ve uzun süreli destekli bir masaüstü arayan yeni başlayanlar ve eski bilgisayar sahipleri için.",
      "en": "For beginners and owners of older computers seeking a classic panel-based, light, long-supported desktop."
    },
    "highlights": [
      {
        "tr": "Klasik panelli MATE masaüstü düzeni",
        "en": "Classic panel-based MATE desktop layout"
      },
      {
        "tr": "Eski bilgisayarlarda düşük kaynak kullanımı",
        "en": "Low resource usage on older computers"
      },
      {
        "tr": "Ubuntu LTS tabanı ve uzun süreli destek",
        "en": "Ubuntu LTS base with long-term support"
      }
    ],
    "releaseModel": {
      "tr": "LTS her 2 yılda bir + 6 aylık ara sürümler",
      "en": "LTS every 2 years + 6-month interim releases"
    },
    "releaseStyle": "stable",
    "desktops": [
      "mate"
    ],
    "ease": 5,
    "purposes": [
      "everyday",
      "office",
      "oldPc",
      "learning",
      "public"
    ],
    "hardware": [
      "low",
      "mid",
      "high"
    ],
    "firstStep": {
      "tr": "ubuntu-mate.org adresinden LTS imajını indirip USB’ye yazın; canlı masaüstünden kurulumu başlatın.",
      "en": "Download the LTS image from ubuntu-mate.org, write it to a USB drive, and launch the installer from the live desktop."
    },
    "website": "https://ubuntu-mate.org/",
    "atomic": false,
    "lts": true,
    "freeSoftware": "standard",
    "newHardware": false,
    "local": false,
    "init": ["systemd"],
    "initChoice": false
  },
  {
    "id": "artix",
    "name": "Artix Linux",
    "short": "AR",
    "color": "#2589c7",
    "base": "arch",
    "basedOn": {
      "tr": "Arch Linux (systemd’siz)",
      "en": "Arch Linux (without systemd)"
    },
    "packageManager": "Pacman + AUR (+ Flatpak)",
    "tagline": {
      "tr": "Arch tabanlı, systemd yerine OpenRC, runit, s6 veya dinit kullanan dağıtım.",
      "en": "An Arch-based distribution using OpenRC, runit, s6, or dinit instead of systemd."
    },
    "description": {
      "tr": "Artix Linux, Arch Linux paketlerini ve Pacman altyapısını systemd olmadan sunar. OpenRC, runit, s6 veya dinit init sistemlerinden birini seçebilirsiniz. Arch depolarına ve AUR’a erişim sayesinde yazılım çeşitliliği yüksektir; Xfce, KDE Plasma, MATE, Cinnamon ve hafif pencere yöneticileriyle gelir. Geleneksel init yapısını seven orta ve ileri düzey kullanıcılara yöneliktir.",
      "en": "Artix Linux offers Arch Linux packages and the Pacman toolchain without systemd. You can choose OpenRC, runit, s6, or dinit as the init system. Access to Arch repositories and the AUR provides broad software choice, and it ships with Xfce, KDE Plasma, MATE, Cinnamon, and lightweight window managers. It targets intermediate and advanced users who prefer a traditional init system."
    },
    "forWho": {
      "tr": "Arch’ın güncelliğini systemd’siz bir yapıyla birleştirmek isteyen orta ve ileri düzey kullanıcılar için.",
      "en": "For intermediate and advanced users who want Arch freshness without systemd."
    },
    "highlights": [
      {
        "tr": "OpenRC, runit, s6 veya dinit seçenekleri",
        "en": "OpenRC, runit, s6, or dinit options"
      },
      {
        "tr": "Arch depoları ve AUR ile güncel yazılım",
        "en": "Current software via Arch repositories and the AUR"
      },
      {
        "tr": "Hafif masaüstleri ve pencere yöneticileri",
        "en": "Lightweight desktops and window managers"
      }
    ],
    "releaseModel": {
      "tr": "Yuvarlanan sürüm",
      "en": "Rolling release"
    },
    "releaseStyle": "rolling",
    "desktops": [
      "xfce",
      "kde",
      "mate",
      "cinnamon",
      "other"
    ],
    "ease": 2,
    "purposes": [
      "everyday",
      "gaming",
      "development",
      "learning",
      "server"
    ],
    "hardware": [
      "low",
      "mid",
      "high"
    ],
    "firstStep": {
      "tr": "artixlinux.org adresinden init sistemine uygun imajı indirip USB’ye yazın; açılışta OpenRC veya runit seçin.",
      "en": "Download the image matching your preferred init from artixlinux.org, write it to a USB drive, and choose OpenRC or runit at boot."
    },
    "website": "https://artixlinux.org/",
    "atomic": false,
    "lts": false,
    "freeSoftware": "standard",
    "newHardware": true,
    "local": false,
    "init": ["openrc", "runit", "s6", "dinit"],
    "initChoice": true
  },
  {
    "id": "ubuntu-studio",
    "name": "Ubuntu Studio",
    "short": "US",
    "color": "#1e5b94",
    "base": "ubuntu",
    "basedOn": {
      "tr": "Ubuntu",
      "en": "Ubuntu"
    },
    "packageManager": "APT (deb) + Snap + Flatpak",
    "tagline": {
      "tr": "Ses, video, grafik ve yayıncılık üretimi için önceden donatılmış Ubuntu türevi.",
      "en": "An Ubuntu flavour preloaded for audio, video, graphics, and publishing production."
    },
    "description": {
      "tr": "Ubuntu Studio, içerik üreticileri için hazırlanmış resmî Ubuntu türevi. KDE Plasma masaüstü ve özel olarak yapılandırılmış düşük gecikmeli çekirdek ile gelir. Ardour, Blender, Krita, Inkscape, Kdenlive, OBS Studio ve ses altyapı araçları gibi yaratıcı uygulamalar önceden kuruludur. Grafik sürücüleri, JACK/PipeWire ayarları ve performans profilleri üretim iş akışına göre düzenlenmiştir.",
      "en": "Ubuntu Studio is an official Ubuntu flavour tailored for content creators. It ships with KDE Plasma and a specially configured low-latency kernel. Creative applications such as Ardour, Blender, Krita, Inkscape, Kdenlive, OBS Studio, and audio infrastructure tools come preinstalled. Graphics drivers, JACK/PipeWire settings, and performance profiles are tuned for production workflows."
    },
    "forWho": {
      "tr": "Video, ses, grafik ve yayın işleriyle uğraşan, hazır kurulumlu bir üretim ortamı arayanlar için.",
      "en": "For people working in video, audio, graphics, and streaming who want a ready-built production environment."
    },
    "highlights": [
      {
        "tr": "Ses, video ve grafik uygulamaları önceden kurulu",
        "en": "Audio, video, and graphics apps preinstalled"
      },
      {
        "tr": "Düşük gecikmeli çekirdek ve medya performans ayarları",
        "en": "Low-latency kernel and media performance tuning"
      },
      {
        "tr": "KDE Plasma ile düzenli üretim masaüstü",
        "en": "Organised production desktop with KDE Plasma"
      }
    ],
    "releaseModel": {
      "tr": "LTS her 2 yılda bir + 6 aylık ara sürümler",
      "en": "LTS every 2 years + 6-month interim releases"
    },
    "releaseStyle": "stable",
    "desktops": [
      "kde"
    ],
    "ease": 4,
    "purposes": [
      "design",
      "everyday",
      "office",
      "learning"
    ],
    "hardware": [
      "mid",
      "high"
    ],
    "firstStep": {
      "tr": "ubuntustudio.org adresinden imajı indirip USB’ye yazın; kurulumda ses grubuna kullanıcı eklemeyi unutmayın.",
      "en": "Download the image from ubuntustudio.org and write it to a USB drive; remember to add your user to the audio group during setup."
    },
    "website": "https://ubuntustudio.org/",
    "atomic": false,
    "lts": true,
    "freeSoftware": "standard",
    "newHardware": false,
    "local": false,
    "init": ["systemd"],
    "initChoice": false
  },
  {
    "id": "trisquel",
    "name": "Trisquel",
    "short": "TR",
    "color": "#2f6da8",
    "base": "ubuntu",
    "basedOn": {
      "tr": "Ubuntu (tamamen özgür)",
      "en": "Ubuntu (fully free)"
    },
    "packageManager": "APT (deb)",
    "tagline": {
      "tr": "FSF tarafından onaylanan, yalnızca özgür yazılım içeren Ubuntu türevi.",
      "en": "An Ubuntu derivative endorsed by the FSF that includes only free software."
    },
    "description": {
      "tr": "Trisquel, Free Software Foundation tarafından tamamen özgür yazılım dağıtımı olarak onaylanan ilk Ubuntu türevlerinden biridir. Çekirdek, sürücüler ve varsayılan uygulamalar özgür lisanslarla sınırlıdır; özel mülk blobs içermez. MATE masaüstü ve özgür uygulamalarla gelir; Abrowser ve IceCat gibi tarayıcılar sunar. Özgürlük ilkelerine sıkı bağlı kullanıcılar, okullar ve kurumlar için tasarlanmıştır.",
      "en": "Trisquel is one of the first Ubuntu derivatives endorsed by the Free Software Foundation as a fully free distribution. The kernel, drivers, and default applications are limited to free licences and contain no proprietary blobs. It ships with the MATE desktop and free applications, including browsers such as Abrowser and IceCat. It is designed for users, schools, and institutions committed to software freedom."
    },
    "forWho": {
      "tr": "Tamamen özgür yazılım ilkesini tavizsiz uygulayan, Ubuntu tabanlı bir sistem arayanlar için.",
      "en": "For users seeking an Ubuntu-based system with an uncompromising commitment to fully free software."
    },
    "highlights": [
      {
        "tr": "FSF onaylı tamamen özgür dağıtım",
        "en": "FSF-endorsed fully free distribution"
      },
      {
        "tr": "Özel mülk sürücü ve blobs içermez",
        "en": "Contains no proprietary drivers or blobs"
      },
      {
        "tr": "MATE masaüstü ve özgür uygulama seti",
        "en": "MATE desktop and a free application suite"
      }
    ],
    "releaseModel": {
      "tr": "Sabit sürüm (Ubuntu LTS tabanlı)",
      "en": "Fixed release (Ubuntu LTS-based)"
    },
    "releaseStyle": "stable",
    "desktops": [
      "mate"
    ],
    "ease": 4,
    "purposes": [
      "everyday",
      "office",
      "learning",
      "privacy",
      "oldPc"
    ],
    "hardware": [
      "low",
      "mid",
      "high"
    ],
    "firstStep": {
      "tr": "trisquel.net adresinden imajı indirip USB’ye yazın; özgür donanım uyumluluğunu önceden kontrol edin.",
      "en": "Download the image from trisquel.net and write it to a USB drive; check free-hardware compatibility beforehand."
    },
    "website": "https://trisquel.net/",
    "atomic": false,
    "lts": true,
    "freeSoftware": "strict",
    "newHardware": false,
    "local": false,
    "init": ["systemd"],
    "initChoice": false
  },
  {
    "id": "pureos",
    "name": "PureOS",
    "short": "PU",
    "color": "#4b5563",
    "base": "debian",
    "basedOn": {
      "tr": "Debian",
      "en": "Debian"
    },
    "packageManager": "APT (deb)",
    "tagline": {
      "tr": "Purism’in gizlilik ve özgürlük odaklı, Debian tabanlı masaüstü dağıtımı.",
      "en": "Purism’s privacy- and freedom-focused Debian-based desktop distribution."
    },
    "description": {
      "tr": "PureOS, Purism tarafından geliştirilen ve özgür yazılım ilkelerini merkeze alan Debian tabanlı bir dağıtımdır. Varsayılan olarak GNOME masaüstü gelir; Librem dizüstüleri ve telefonlarla uyumlu araçlar sunar. PureOS Store, Flatpak ve GNOME uygulamalarıyla günlük kullanım için hazırlanır. Gizlilik odaklı varsayılan ayarlar, FSF onaylı özgür yazılım yapısı ve sade arayüzüyle öne çıkar.",
      "en": "PureOS is a Debian-based distribution developed by Purism with free-software principles at its centre. GNOME is the default desktop, with tools tailored for Librem laptops and phones. It is prepared for daily use with PureOS Store, Flatpak, and GNOME applications. Privacy-focused defaults, an FSF-endorsed free-software foundation, and a clean interface set it apart."
    },
    "forWho": {
      "tr": "Gizlilik, özgür yazılım ve sade bir GNOME deneyimi isteyen günlük kullanıcılar ile Purism donanımı sahipleri için.",
      "en": "For everyday users who want privacy, free software, and a clean GNOME experience, as well as Purism hardware owners."
    },
    "highlights": [
      {
        "tr": "FSF onaylı özgür yazılım temeli",
        "en": "FSF-endorsed free-software foundation"
      },
      {
        "tr": "Gizlilik odaklı varsayılan ayarlar",
        "en": "Privacy-focused default settings"
      },
      {
        "tr": "Purism cihazlarıyla uyumlu araçlar",
        "en": "Tools tuned for Purism devices"
      }
    ],
    "releaseModel": {
      "tr": "Sabit sürüm (Debian tabanlı)",
      "en": "Fixed release (Debian-based)"
    },
    "releaseStyle": "stable",
    "desktops": [
      "gnome",
      "other"
    ],
    "ease": 4,
    "purposes": [
      "everyday",
      "office",
      "privacy",
      "learning",
      "development"
    ],
    "hardware": [
      "mid",
      "high"
    ],
    "firstStep": {
      "tr": "pureos.net adresinden imajı indirip USB’ye yazın; GNOME ilk açılış sihirbazını tamamlayın.",
      "en": "Download the image from pureos.net, write it to a USB drive, and complete the GNOME first-run wizard."
    },
    "website": "https://pureos.net/",
    "atomic": false,
    "lts": false,
    "freeSoftware": "strict",
    "newHardware": false,
    "local": false,
    "init": ["systemd"],
    "initChoice": false
  },
  {
    "id": "whonix",
    "name": "Whonix",
    "short": "WH",
    "color": "#2563eb",
    "base": "debian",
    "basedOn": {
      "tr": "Debian (Kicksecure/Whonix)",
      "en": "Debian (Kicksecure/Whonix)"
    },
    "packageManager": "APT (deb)",
    "tagline": {
      "tr": "Tor üzerinden tüm trafiği yönlendiren, iki sanal makineden oluşan gizlilik dağıtımı.",
      "en": "A privacy distribution made of two virtual machines that routes all traffic through Tor."
    },
    "description": {
      "tr": "Whonix, kullanıcı etkinliğini ağ bağlantısından izole etmek için Gateway ve Workstation adlı iki ayrı sanal makine kullanır. Workstation tüm trafiğini Gateway üzerinden Tor ağına gönderir; böylece uygulamalar gerçek IP adresinizi göremez. KDE Plasma veya Xfce masaüstüyle gelir; Kicksecure tabanlı güvenlik sertleştirmeleri ve Tor araçları içerir. Gizlilik ve anonimlik araştırmaları için güçlü bir ortamdır.",
      "en": "Whonix isolates user activity from the network by using two separate virtual machines, Gateway and Workstation. Workstation sends all traffic through Gateway to the Tor network so applications never see your real IP address. It ships with KDE Plasma or Xfce, includes Kicksecure-based security hardening and Tor tools, and provides a strong environment for privacy and anonymity research."
    },
    "forWho": {
      "tr": "Kimliğini ve IP adresini uygulamalardan yalıtmak isteyen gazeteciler, araştırmacılar ve gizlilik odaklı kullanıcılar için.",
      "en": "For journalists, researchers, and privacy-focused users who want to isolate their identity and IP from applications."
    },
    "highlights": [
      {
        "tr": "Gateway ve Workstation sanal makineleriyle ağ izolasyonu",
        "en": "Network isolation via Gateway and Workstation virtual machines"
      },
      {
        "tr": "Tüm trafik Tor üzerinden yönlendirilir",
        "en": "All traffic is routed through Tor"
      },
      {
        "tr": "Kicksecure tabanlı güvenlik sertleştirmeleri",
        "en": "Kicksecure-based security hardening"
      }
    ],
    "releaseModel": {
      "tr": "Sabit sürüm (Debian tabanlı)",
      "en": "Fixed release (Debian-based)"
    },
    "releaseStyle": "stable",
    "desktops": [
      "kde",
      "xfce"
    ],
    "ease": 3,
    "purposes": [
      "privacy"
    ],
    "hardware": [
      "mid",
      "high"
    ],
    "firstStep": {
      "tr": "whonix.org adresinden sanal makine imajlarını indirip VirtualBox veya KVM ile içe aktarın; önce Gateway’i başlatın.",
      "en": "Download the VM images from whonix.org and import them into VirtualBox or KVM; start Gateway first."
    },
    "website": "https://www.whonix.org/",
    "atomic": false,
    "lts": false,
    "freeSoftware": "strict",
    "newHardware": false,
    "local": false,
    "init": ["systemd"],
    "initChoice": false
  },
  {
    "id": "guix-system",
    "name": "Guix System",
    "short": "GX",
    "color": "#e0a100",
    "base": "independent",
    "basedOn": {
      "tr": "GNU Guix (bağımsız)",
      "en": "GNU Guix (independent)"
    },
    "packageManager": "Guix",
    "tagline": {
      "tr": "GNU Guix ile bildirimsel ve tamamen özgür sistem yönetimi sunan dağıtım.",
      "en": "A distribution offering declarative, fully free system management through GNU Guix."
    },
    "description": {
      "tr": "Guix System, GNU Guix paket yöneticisi üzerine kurulu bildirimsel bir GNU/Linux dağıtımıdır. Sistem yapılandırması Scheme dilindeki tek bir dosyada tanımlanır; bu sayede kurulum tekrarlanabilir ve geri alınabilir. Sistem nesilleri arasında geçiş yapılarak güncellemeler güvenle geri çevrilebilir. GNOME, Xfce ve diğer hafif masaüstleriyle gelir; özgür yazılım ilkelerine sıkı biçimde bağlıdır.",
      "en": "Guix System is a declarative GNU/Linux distribution built on the GNU Guix package manager. System configuration is defined in a single Scheme file, making deployments reproducible and reversible. You can switch between system generations to safely roll back updates. It ships with GNOME, Xfce, and other lightweight desktops and adheres strictly to free-software principles."
    },
    "forWho": {
      "tr": "Bildirimsel yapılandırma, tekrarlanabilir sistemler ve özgür yazılım isteyen geliştiriciler ile ileri düzey kullanıcılar için.",
      "en": "For developers and advanced users who want declarative configuration, reproducible systems, and free software."
    },
    "highlights": [
      {
        "tr": "Scheme ile bildirimsel sistem yapılandırması",
        "en": "Declarative system configuration in Scheme"
      },
      {
        "tr": "Sistem nesilleri arasında geri alma",
        "en": "Rollback between system generations"
      },
      {
        "tr": "Tamamen özgür yazılım odaklı depo",
        "en": "Repository focused entirely on free software"
      }
    ],
    "releaseModel": {
      "tr": "Yuvarlanan sürüm (Guix)",
      "en": "Rolling release (Guix rolling)"
    },
    "releaseStyle": "rolling",
    "desktops": [
      "gnome",
      "xfce",
      "other"
    ],
    "ease": 1,
    "purposes": [
      "development",
      "learning",
      "privacy",
      "server",
      "everyday"
    ],
    "hardware": [
      "low",
      "mid",
      "high"
    ],
    "firstStep": {
      "tr": "guix.gnu.org adresindeki kurulum imajını indirip USB’ye yazın; kurulumda sistem yapılandırma dosyanızı oluşturun.",
      "en": "Download the installation image from guix.gnu.org and write it to a USB drive; create your system configuration during installation."
    },
    "website": "https://guix.gnu.org/",
    "atomic": true,
    "lts": false,
    "freeSoftware": "strict",
    "newHardware": false,
    "local": false,
    "init": ["shepherd"],
    "initChoice": false
  },
  {
    "id": "bedrock-linux",
    "name": "Bedrock Linux",
    "short": "BR",
    "color": "#475569",
    "base": "independent",
    "basedOn": {
      "tr": "Bağımsız (meta dağıtım)",
      "en": "Independent (meta distribution)"
    },
    "packageManager": "Brs + APT/Pacman/XBPS/DNF…",
    "tagline": {
      "tr": "Farklı dağıtımların parçalarını tek sistemde birleştiren meta dağıtım.",
      "en": "A meta distribution that combines components from different distributions in one system."
    },
    "description": {
      "tr": "Bedrock Linux, birden fazla dağıtımın parçalarını aynı sistemde çalıştırmanızı sağlayan bir meta dağıtımdır. Örneğin Debian’ın kararlı çekirdek araçlarını, Arch’ın güncel çekirdeğini ve Void’in runit init sistemini birlikte kullanabilirsiniz. \"Strat\" adı verilen katmanlarla her dağıtımın paket yöneticisi kendi alanında çalışır. Minimal bir taban üzerine kurulur ve deneyimli kullanıcılara olağanüstü esneklik sunar.",
      "en": "Bedrock Linux is a meta distribution that lets you run components from multiple distributions within one system. For example, you can combine Debian’s stable coreutils, Arch’s current kernel, and Void’s runit init system. Named strata keep each distribution’s package manager working in its own area. It installs over a minimal base and offers extraordinary flexibility to experienced users."
    },
    "forWho": {
      "tr": "Birden fazla dağıtımın araçlarını aynı sistemde denemek ve karıştırmak isteyen ileri düzey kullanıcılar için.",
      "en": "For advanced users who want to experiment with and mix tools from multiple distributions on one system."
    },
    "highlights": [
      {
        "tr": "Birden fazla dağıtımı tek sistemde birleştirme",
        "en": "Combine multiple distributions in one system"
      },
      {
        "tr": "Strat katmanlarıyla bağımsız paket yöneticileri",
        "en": "Independent package managers through strata"
      },
      {
        "tr": "Minimal taban ve tam denetim",
        "en": "Minimal base and full control"
      }
    ],
    "releaseModel": {
      "tr": "Yuvarlanan sürüm",
      "en": "Rolling release"
    },
    "releaseStyle": "rolling",
    "desktops": [
      "other",
      "xfce",
      "kde"
    ],
    "ease": 1,
    "purposes": [
      "development",
      "learning",
      "server"
    ],
    "hardware": [
      "low",
      "mid",
      "high"
    ],
    "firstStep": {
      "tr": "bedrocklinux.org adresindeki kılavuzu izleyerek bir dağıtım üzerine veya boş diske kurun; ardından brs ile strat ekleyin.",
      "en": "Follow the guide at bedrocklinux.org to install over an existing distribution or a blank disk, then add strata with brs."
    },
    "website": "https://bedrocklinux.org/",
    "atomic": true,
    "lts": false,
    "freeSoftware": "standard",
    "newHardware": false,
    "local": false,
    "init": ["systemd", "openrc", "runit", "sysvinit", "s6", "dinit", "shepherd"],
    "initChoice": true
  },
  {
    "id": "kaisen-linux",
    "name": "Kaisen Linux",
    "short": "KA",
    "color": "#91130b",
    "base": "debian",
    "basedOn": {
      "tr": "Debian",
      "en": "Debian"
    },
    "packageManager": "APT (deb)",
    "tagline": {
      "tr": "BT profesyonelleri için tanılama, kurtarma ve ağ araçlarıyla dolu Debian dağıtımı.",
      "en": "A Debian distribution packed with diagnostics, rescue, and networking tools for IT professionals."
    },
    "description": {
      "tr": "Kaisen Linux, sistem yöneticileri ve BT profesyonelleri için tasarlanmış Debian tabanlı bir dağıtımdır. Ağ tanılama, veri kurtarma, sanallaştırma, güvenlik testleri ve sistem onarımı için yüzlerce araç önceden kuruludur. KDE Plasma masaüstüyle gelen sistem, canlı kurtarma modu ve kapsamlı komut satırı araçları sunar. Klasik masaüstü kullanımından sunucu bakımına kadar geniş bir yelpazede iş görür.",
      "en": "Kaisen Linux is a Debian-based distribution designed for sysadmins and IT professionals. Hundreds of tools for network diagnostics, data recovery, virtualisation, security testing, and system repair come preinstalled. It uses the KDE Plasma desktop and offers a live rescue mode along with comprehensive command-line utilities. It is useful across a wide range from classic desktop use to server maintenance."
    },
    "forWho": {
      "tr": "Tanılama, kurtarma ve ağ araçlarını hazır bir Debian sistemde isteyen sistem yöneticileri ve BT uzmanları için.",
      "en": "For sysadmins and IT specialists who want ready-to-use diagnostics, rescue, and networking tools on a Debian system."
    },
    "highlights": [
      {
        "tr": "Yüzlerce tanılama ve kurtarma aracı önceden kurulu",
        "en": "Hundreds of diagnostic and rescue tools preinstalled"
      },
      {
        "tr": "Canlı kurtarma ve bakım modu",
        "en": "Live rescue and maintenance mode"
      },
      {
        "tr": "KDE Plasma ile profesyonel masaüstü",
        "en": "Professional desktop with KDE Plasma"
      }
    ],
    "releaseModel": {
      "tr": "Sabit sürüm (Debian tabanlı)",
      "en": "Fixed release (Debian-based)"
    },
    "releaseStyle": "stable",
    "desktops": [
      "kde"
    ],
    "ease": 3,
    "purposes": [
      "server",
      "development",
      "privacy",
      "everyday",
      "learning"
    ],
    "hardware": [
      "mid",
      "high"
    ],
    "firstStep": {
      "tr": "kaisenlinux.org adresinden imajı indirip USB’ye yazın; açılış menüsünden canlı kurtarma veya kurulum seçeneğini seçin.",
      "en": "Download the image from kaisenlinux.org, write it to a USB drive, and choose live rescue or installation from the boot menu."
    },
    "website": "https://kaisenlinux.org/",
    "atomic": false,
    "lts": false,
    "freeSoftware": "standard",
    "newHardware": false,
    "local": false,
    "init": ["systemd"],
    "initChoice": false
  },
  {
    "id": "athena-os",
    "name": "Athena OS",
    "short": "AT",
    "color": "#5b21b6",
    "base": "arch",
    "basedOn": {
      "tr": "Arch Linux",
      "en": "Arch Linux"
    },
    "packageManager": "Pacman + AUR (+ Flatpak)",
    "tagline": {
      "tr": "Siber güvenlik ve sızma testine odaklanan, modern görünümlü Arch tabanlı dağıtım.",
      "en": "A modern-looking Arch-based distribution focused on cybersecurity and penetration testing."
    },
    "description": {
      "tr": "Athena OS, Arch Linux tabanlı ve siber güvenlik odaklı bir dağıtımdır. Sızma testi, kızıl takım ve güvenlik araştırması için araçlar içerir; bunun yanında öğrenciler ve günlük kullanıcılar için de hazırlanmıştır. Hyprland, KDE Plasma ve GNOME gibi modern masaüstü ortamlarıyla gelir. Arch depoları ve AUR sayesinde güncel yazılım çeşitliliği sunar; etik hacking öğrenimi için görsel olarak çekici bir ortam sağlar.",
      "en": "Athena OS is an Arch-based distribution focused on cybersecurity. It includes tools for penetration testing, red teaming, and security research while also being usable by students and everyday users. It ships with modern desktops such as Hyprland, KDE Plasma, and GNOME. Arch repositories and the AUR provide current software, making it an attractive environment for learning ethical hacking."
    },
    "forWho": {
      "tr": "Siber güvenlik öğrenmek ve modern bir Arch masaüstünde güvenlik araçları kullanmak isteyenler için.",
      "en": "For those learning cybersecurity or wanting security tools on a modern Arch desktop."
    },
    "highlights": [
      {
        "tr": "Siber güvenlik ve sızma testi araçları hazır",
        "en": "Cybersecurity and pentesting tools ready to use"
      },
      {
        "tr": "Hyprland, KDE Plasma ve GNOME seçenekleri",
        "en": "Hyprland, KDE Plasma, and GNOME options"
      },
      {
        "tr": "Arch depoları ve AUR ile güncel paketler",
        "en": "Current packages via Arch repositories and the AUR"
      }
    ],
    "releaseModel": {
      "tr": "Yuvarlanan sürüm",
      "en": "Rolling release"
    },
    "releaseStyle": "rolling",
    "desktops": [
      "hyprland",
      "kde",
      "gnome"
    ],
    "ease": 2,
    "purposes": [
      "cybersecurity"
    ],
    "hardware": [
      "mid",
      "high"
    ],
    "firstStep": {
      "tr": "athenaos.org adresinden imajı indirip USB’ye yazın; açılışta tercih ettiğiniz masaüstünü seçin.",
      "en": "Download the image from athenaos.org and write it to a USB drive; choose your preferred desktop at boot."
    },
    "website": "https://athenaos.org/",
    "atomic": false,
    "lts": false,
    "freeSoftware": "standard",
    "newHardware": true,
    "local": false,
    "init": ["systemd"],
    "initChoice": false
  },
  {
    "id": "blackarch",
    "name": "BlackArch",
    "short": "BA",
    "color": "#991b1b",
    "base": "arch",
    "basedOn": {
      "tr": "Arch Linux",
      "en": "Arch Linux"
    },
    "packageManager": "Pacman + BlackArch deposu (+ AUR)",
    "tagline": {
      "tr": "2.800’den fazla sızma testi aracı içeren Arch tabanlı güvenlik dağıtımı.",
      "en": "An Arch-based security distribution containing more than 2,800 penetration-testing tools."
    },
    "description": {
      "tr": "BlackArch, Arch Linux üzerine kurulu ve güvenlik araştırmacılarına yönelik devasa bir araç deposuna sahip dağıtımdır. BlackArch deposu 2.800’den fazla sızma testi, tersine mühendislik, kablosuz ağ ve adli bilişim aracı sunar. İstenirse mevcut bir Arch kurulumuna depo eklenerek de kullanılabilir. Xfce, KDE Plasma, GNOME ve pencere yöneticili hafif imajlar mevcuttur. İleri düzey güvenlik uzmanları ve araştırmacılar için tasarlanmıştır.",
      "en": "BlackArch is built on Arch Linux and provides a vast repository of tools for security researchers. The BlackArch repository offers over 2,800 penetration-testing, reverse-engineering, wireless, and forensics tools. It can also be added to an existing Arch installation. Xfce, KDE Plasma, GNOME, and lightweight window-manager images are available. It is designed for advanced security professionals and researchers."
    },
    "forWho": {
      "tr": "Geniş bir sızma testi araç setini Arch üzerinde isteyen güvenlik uzmanları ve ileri düzey öğrenciler için.",
      "en": "For security professionals and advanced students who want a broad pentesting toolkit on Arch."
    },
    "highlights": [
      {
        "tr": "2.800’den fazla güvenlik aracı içeren depo",
        "en": "Repository with more than 2,800 security tools"
      },
      {
        "tr": "Arch Linux tabanı ve AUR erişimi",
        "en": "Arch Linux base and AUR access"
      },
      {
        "tr": "Mevcut Arch kurulumuna eklenebilme",
        "en": "Can be added to an existing Arch installation"
      }
    ],
    "releaseModel": {
      "tr": "Yuvarlanan sürüm",
      "en": "Rolling release"
    },
    "releaseStyle": "rolling",
    "desktops": [
      "xfce",
      "kde",
      "gnome",
      "other"
    ],
    "ease": 1,
    "purposes": [
      "cybersecurity"
    ],
    "hardware": [
      "mid",
      "high"
    ],
    "firstStep": {
      "tr": "blackarch.org/downloads.html adresinden imajı indirip USB’ye yazın veya Arch kurulumunuza blackarch-keyring ve depoyu ekleyin.",
      "en": "Download an image from blackarch.org/downloads.html and write it to a USB drive, or add blackarch-keyring and the repository to your Arch install."
    },
    "website": "https://blackarch.org/",
    "atomic": false,
    "lts": false,
    "freeSoftware": "standard",
    "newHardware": true,
    "local": false,
    "init": ["systemd"],
    "initChoice": false
  },
  {
    "id": "oracle-linux",
    "name": "Oracle Linux",
    "short": "OL",
    "color": "#c74634",
    "base": "rhel",
    "basedOn": {
      "tr": "RHEL uyumlu",
      "en": "RHEL-compatible"
    },
    "packageManager": "DNF (rpm)",
    "tagline": {
      "tr": "Oracle destekli, RHEL uyumlu kurumsal sunucu ve masaüstü dağıtımı.",
      "en": "Oracle-backed, RHEL-compatible enterprise server and desktop distribution."
    },
    "description": {
      "tr": "Oracle Linux, Red Hat Enterprise Linux ile ikili uyumlu olacak şekilde geliştirilen kurumsal bir dağıtımdır. Oracle veritabanları ve kurumsal iş yükleri için optimize edilmiş çekirdek seçenekleri sunar; uzun süreli destek ve güvenlik güncellemeleri sağlar. UEK (Unbreakable Enterprise Kernel) ve RHCK çekirdekleri arasında seçim yapılabilir. DNF paket yönetimi, Podman, systemd ve GNOME masaüstüyle gelir; veri merkezleri ve kurumsal masaüstleri için idealdir.",
      "en": "Oracle Linux is an enterprise distribution built to be binary-compatible with Red Hat Enterprise Linux. It offers kernel options optimised for Oracle databases and enterprise workloads, along with long-term support and security updates. Users can choose between the UEK (Unbreakable Enterprise Kernel) and RHCK kernels. It ships with DNF package management, Podman, systemd, and the GNOME desktop, making it suitable for data centres and enterprise desktops."
    },
    "forWho": {
      "tr": "RHEL uyumluluğu, uzun süreli kurumsal destek ve Oracle iş yükleri isteyen kurumlar için.",
      "en": "For organisations needing RHEL compatibility, long-term enterprise support, and Oracle workloads."
    },
    "highlights": [
      {
        "tr": "RHEL ile ikili uyumluluk",
        "en": "Binary compatibility with RHEL"
      },
      {
        "tr": "UEK ve RHCK çekirdek seçenekleri",
        "en": "UEK and RHCK kernel options"
      },
      {
        "tr": "Uzun süreli kurumsal destek ve güncellemeler",
        "en": "Long-term enterprise support and updates"
      }
    ],
    "releaseModel": {
      "tr": "Sabit sürüm + uzun süreli kurumsal destek",
      "en": "Fixed release + long-term enterprise support"
    },
    "releaseStyle": "stable",
    "desktops": [
      "gnome"
    ],
    "ease": 3,
    "purposes": [
      "server",
      "public",
      "development"
    ],
    "hardware": [
      "mid",
      "high"
    ],
    "firstStep": {
      "tr": "oracle.com/linux adresinden kurulum imajını indirip sunucuya veya sanal makineye kurun; kurumsal destek seçeneklerini inceleyin.",
      "en": "Download the installation image from oracle.com/linux and install it on a server or virtual machine; review the enterprise support options."
    },
    "website": "https://www.oracle.com/linux/",
    "atomic": false,
    "lts": true,
    "freeSoftware": "standard",
    "newHardware": false,
    "local": false,
    "init": ["systemd"],
    "initChoice": false
  },
  {
    "id": "clear-linux",
    "name": "Clear Linux OS",
    "short": "CL",
    "color": "#0071c5",
    "base": "independent",
    "basedOn": {
      "tr": "Bağımsız (Intel)",
      "en": "Independent (Intel)"
    },
    "packageManager": "swupd (rpm tabanlı)",
    "tagline": {
      "tr": "Intel tarafından geliştirilen, performans ve bulut için optimize edilmiş dağıtım.",
      "en": "An Intel-developed distribution optimised for performance and cloud workloads."
    },
    "description": {
      "tr": "Clear Linux OS, Intel tarafından geliştirilen ve performans ile güvenlik güncellemelerine odaklanan bir dağıtımdır. Yığın hâlinde (bundle) paket yapısı ve swupd ile hızlı, atomik güncellemeler sunar. Bulut, konteyner ve sunucu iş yüklerinde yüksek verim hedefler; GNOME veya KDE masaüstüyle masaüstü kullanımı da mümkündür. Yuvarlanan sürüm yapısı sayesinde güncel kütüphaneler ve çekirdek hızlıca gelir.",
      "en": "Clear Linux OS is an Intel-developed distribution focused on performance and security updates. Its bundle-based packaging and swupd provide fast, atomic updates. It targets high efficiency in cloud, container, and server workloads, while GNOME or KDE desktops make desktop use possible too. Its rolling release model brings current libraries and kernels quickly."
    },
    "forWho": {
      "tr": "Performans, atomik güncellemeler ve bulut/sunucu verimliliği ön planda olan geliştiriciler ve sistem yöneticileri için.",
      "en": "For developers and sysadmins prioritising performance, atomic updates, and cloud/server efficiency."
    },
    "highlights": [
      {
        "tr": "swupd ile atomik ve hızlı güncellemeler",
        "en": "Atomic, fast updates with swupd"
      },
      {
        "tr": "Performans için optimize edilmiş paketler",
        "en": "Packages optimised for performance"
      },
      {
        "tr": "Bulut, konteyner ve sunucu odaklı yapı",
        "en": "Cloud, container, and server-oriented design"
      }
    ],
    "releaseModel": {
      "tr": "Yuvarlanan sürüm",
      "en": "Rolling release"
    },
    "releaseStyle": "rolling",
    "desktops": [
      "gnome",
      "kde"
    ],
    "ease": 2,
    "purposes": [
      "server",
      "development",
      "gaming",
      "everyday"
    ],
    "hardware": [
      "mid",
      "high"
    ],
    "firstStep": {
      "tr": "clearlinux.org adresinden canlı veya kurulum imajını indirip USB’ye yazın; kurulumda masaüstü paket grubunu seçin.",
      "en": "Download the live or installer image from clearlinux.org and write it to a USB drive; select the desktop bundle during setup."
    },
    "website": "https://www.clearlinux.org/",
    "atomic": false,
    "lts": false,
    "freeSoftware": "standard",
    "newHardware": true,
    "local": false,
    "init": ["systemd"],
    "initChoice": false
  },
  {
    "id": "chimera-linux",
    "name": "Chimera Linux",
    "short": "CH",
    "color": "#dc2626",
    "base": "independent",
    "basedOn": {
      "tr": "Bağımsız",
      "en": "Independent"
    },
    "packageManager": "apk + cports",
    "tagline": {
      "tr": "Linux dışı araçlarla (BSD userland, musl) sıfırdan kurulan bağımsız dağıtım.",
      "en": "An independent distribution built from scratch with non-GNU tools (BSD userland, musl)."
    },
    "description": {
      "tr": "Chimera Linux, GNU araçları yerine LLVM/Clang, musl libc ve FreeBSD kökenli userland kullanan bağımsız bir dağıtımdır. apk paket yöneticisi ve cports derleme sistemiyle sade, güncel ve denetlenebilir bir yapı sunar. systemd yerine dinit kullanır; GNOME, KDE Plasma, Xfce ve pencere yöneticisi seçenekleri vardır. x86_64, aarch64 ve riscv64 mimarilerini destekler; meraklı ve deneyimli kullanıcılara yöneliktir.",
      "en": "Chimera Linux is an independent distribution using LLVM/Clang, musl libc, and a FreeBSD-derived userland instead of GNU tools. It combines the apk package manager with the cports build system for a clean, current, auditable system. It uses dinit instead of systemd and offers GNOME, KDE Plasma, Xfce, and window-manager options. It supports x86_64, aarch64, and riscv64 architectures and targets curious, experienced users."
    },
    "forWho": {
      "tr": "Yeni nesil bağımsız bir Linux yapısını denemek isteyen geliştiriciler ve deneyimli kullanıcılar için.",
      "en": "For developers and experienced users who want to try a fresh, independent Linux design."
    },
    "highlights": [
      {
        "tr": "musl libc, LLVM/Clang ve BSD userland",
        "en": "musl libc, LLVM/Clang, and BSD userland"
      },
      {
        "tr": "apk ve cports ile sade paket yönetimi",
        "en": "Simple package management with apk and cports"
      },
      {
        "tr": "dinit ile systemd'siz başlangıç",
        "en": "systemd-free boot with dinit"
      }
    ],
    "releaseModel": {
      "tr": "Yuvarlanan sürüm",
      "en": "Rolling release"
    },
    "releaseStyle": "rolling",
    "desktops": [
      "gnome",
      "kde",
      "xfce",
      "other"
    ],
    "ease": 2,
    "purposes": [
      "everyday",
      "development",
      "server",
      "learning"
    ],
    "hardware": [
      "mid",
      "high"
    ],
    "firstStep": {
      "tr": "chimera-linux.org adresinden mimarinize uygun imajı indirip USB’ye yazın; canlı ortamdan kurulumu başlatın.",
      "en": "Download the image for your architecture from chimera-linux.org, write it to a USB drive, and start the installer from the live environment."
    },
    "website": "https://chimera-linux.org/",
    "atomic": false,
    "lts": false,
    "freeSoftware": "standard",
    "newHardware": true,
    "local": false,
    "init": ["dinit"],
    "initChoice": false
  },
  {
    "id": "aurora",
    "name": "Aurora",
    "short": "AU",
    "color": "#8b5cf6",
    "base": "fedora",
    "basedOn": {
      "tr": "Fedora Atomic (ublue)",
      "en": "Fedora Atomic (ublue)"
    },
    "packageManager": "rpm-ostree + Flatpak + Distrobox",
    "tagline": {
      "tr": "KDE Plasma odaklı, imaja dayalı ve kullanıma hazır Fedora Atomic sürümü.",
      "en": "A KDE Plasma-focused, image-based, ready-to-use Fedora Atomic variant."
    },
    "description": {
      "tr": "Aurora, Fedora Atomic tabanlı ve KDE Plasma masaüstünü ön plana çıkaran bir ublue projesidir. İmaja dayalı güncellemeler, geri alma ve güvenli deneme imkânı sunar. Flatpak uygulama mağazası, Distrobox ve geliştirici araçlarıyla günlük kullanıma hazır gelir. Tasarımı sade ve özelleştirilebilir bir KDE deneyimi arayanlar için düşük bakımlı, güvenilir bir masaüstü hedefler.",
      "en": "Aurora is a ublue project based on Fedora Atomic that highlights the KDE Plasma desktop. It offers image-based updates, rollback, and safe experimentation. It arrives ready for daily use with the Flatpak app store, Distrobox, and developer tools. It targets a low-maintenance, reliable desktop for users seeking a clean and customisable KDE experience."
    },
    "forWho": {
      "tr": "KDE Plasma seven, güncellemelerde geri alma ve imaja dayalı güvenlik isteyen kullanıcılar için.",
      "en": "For KDE Plasma fans who want rollback in updates and image-based safety."
    },
    "highlights": [
      {
        "tr": "KDE Plasma ile cilalı ve özelleştirilebilir masaüstü",
        "en": "Polished, customisable desktop with KDE Plasma"
      },
      {
        "tr": "rpm-ostree ile imaja dayalı geri alınabilir güncellemeler",
        "en": "Image-based rollback updates via rpm-ostree"
      },
      {
        "tr": "Flatpak, Distrobox ve geliştirici araçları hazır",
        "en": "Flatpak, Distrobox, and developer tools ready"
      }
    ],
    "releaseModel": {
      "tr": "İmaja dayalı sürekli güncellemeler (Fedora Atomic)",
      "en": "Continuous image-based updates (Fedora Atomic)"
    },
    "releaseStyle": "stable",
    "desktops": [
      "kde"
    ],
    "ease": 4,
    "purposes": [
      "everyday",
      "development",
      "design",
      "gaming",
      "learning"
    ],
    "hardware": [
      "mid",
      "high"
    ],
    "firstStep": {
      "tr": "getaurora.dev adresinden imajı indirip USB’ye yazın; ilk açılışta kullanıcı ve Flatpak mağazasını yapılandırın.",
      "en": "Download the image from getaurora.dev and write it to a USB drive; configure your user and Flatpak store on first boot."
    },
    "website": "https://getaurora.dev/",
    "atomic": true,
    "lts": false,
    "freeSoftware": "standard",
    "newHardware": true,
    "local": false,
    "init": ["systemd"],
    "initChoice": false
  },
  {
    "id": "bluefin",
    "name": "Bluefin",
    "short": "BL",
    "color": "#2563eb",
    "base": "fedora",
    "basedOn": {
      "tr": "Fedora Atomic (ublue)",
      "en": "Fedora Atomic (ublue)"
    },
    "packageManager": "rpm-ostree + Flatpak + Distrobox",
    "tagline": {
      "tr": "GNOME masaüstüyle gelen, günlük kullanıma hazır imaja dayalı Fedora sürümü.",
      "en": "An image-based Fedora variant with GNOME, ready for everyday use."
    },
    "description": {
      "tr": "Bluefin, Fedora Atomic Silverblue tabanını alıp günlük kullanıcılar için hazır bir GNOME masaüstüne dönüştüren bir projedir. İmaja dayalı güncellemeler geri alınabilir; kök sistem kırılmaz. Flatpak uygulamaları, Distrobox, geliştirici araçları ve kullanışlı varsayılan ayarlar kutudan çıkar. Özellikle Linux’a yeni geçenler ve düşük bakımlı, güvenilir bir sistem isteyenler için tasarlanmıştır.",
      "en": "Bluefin takes the Fedora Atomic Silverblue base and turns it into a ready-to-use GNOME desktop for everyday users. Image-based updates can be rolled back, keeping the root system safe. Flatpak apps, Distrobox, developer tools, and sensible defaults come out of the box. It is designed especially for newcomers to Linux and anyone wanting a low-maintenance, reliable system."
    },
    "forWho": {
      "tr": "Kurulumdan sonra uğraşmadan çalışan, güncel ve güvenli bir GNOME masaüstü isteyen yeni başlayanlar için.",
      "en": "For newcomers who want an up-to-date, secure GNOME desktop that works without fuss after installation."
    },
    "highlights": [
      {
        "tr": "İmaja dayalı, geri alınabilir güncellemeler",
        "en": "Image-based, rollback-capable updates"
      },
      {
        "tr": "Kullanıma hazır GNOME ve Flatpak ayarları",
        "en": "Ready-to-use GNOME and Flatpak defaults"
      },
      {
        "tr": "Distrobox ile esnek uygulama kurulumu",
        "en": "Flexible app installation via Distrobox"
      }
    ],
    "releaseModel": {
      "tr": "İmaja dayalı sürekli güncellemeler (Fedora Atomic)",
      "en": "Continuous image-based updates (Fedora Atomic)"
    },
    "releaseStyle": "stable",
    "desktops": [
      "gnome"
    ],
    "ease": 5,
    "purposes": [
      "everyday",
      "office",
      "development",
      "design",
      "learning"
    ],
    "hardware": [
      "mid",
      "high"
    ],
    "firstStep": {
      "tr": "projectbluefin.io adresinden imajı indirip USB’ye yazın; ilk açılışta kullanıcı hesabınızı oluşturun.",
      "en": "Download the image from projectbluefin.io and write it to a USB drive; create your user account on first boot."
    },
    "website": "https://projectbluefin.io/",
    "atomic": true,
    "lts": false,
    "freeSoftware": "standard",
    "newHardware": true,
    "local": false,
    "init": ["systemd"],
    "initChoice": false
  },
  {
    "id": "kodachi",
    "name": "Kodachi Linux",
    "short": "KO",
    "color": "#374151",
    "base": "debian",
    "basedOn": {
      "tr": "Debian",
      "en": "Debian"
    },
    "packageManager": "APT (deb)",
    "tagline": {
      "tr": "Gizlilik, anonimlik ve güvenlik araçlarını Xfce masaüstünde toplayan dağıtım.",
      "en": "A distribution gathering privacy, anonymity, and security tools on an Xfce desktop."
    },
    "description": {
      "tr": "Kodachi Linux, gizliliği ve anonimliği ön planda tutan Debian tabanlı bir dağıtımdır. Xfce masaüstüyle hafif bir arayüz sunar; Tor, VPN, şifreleme ve güvenlik araçları önceden yapılandırılmıştır. Canlı USB veya kalıcı kurulum olarak çalışabilir. Günlük kullanımdan çok gizlilik odaklı araştırma, güvenli iletişim ve güvenlik testleri için tasarlanmıştır; varsayılan ayarları öğrenmek için belgelerini incelemek önemlidir.",
      "en": "Kodachi Linux is a Debian-based distribution that puts privacy and anonymity first. It offers a light Xfce desktop with preconfigured Tor, VPN, encryption, and security tools. It can run as a live USB or a persistent installation. It is designed more for privacy-focused research, secure communication, and security testing than everyday use; reviewing its documentation is important to understand the defaults."
    },
    "forWho": {
      "tr": "Gizlilik ve anonimlik odaklı, hazır araçlarla dolu hafif bir sistem arayan kullanıcılar için.",
      "en": "For users seeking a lightweight system packed with ready tools for privacy and anonymity."
    },
    "highlights": [
      {
        "tr": "Tor, VPN ve şifreleme araçları önceden yapılandırılmış",
        "en": "Tor, VPN, and encryption tools preconfigured"
      },
      {
        "tr": "Xfce ile hafif masaüstü deneyimi",
        "en": "Lightweight desktop experience with Xfce"
      },
      {
        "tr": "Canlı USB veya kalıcı kurulum desteği",
        "en": "Live USB or persistent installation support"
      }
    ],
    "releaseModel": {
      "tr": "Sabit sürüm (Debian tabanlı)",
      "en": "Fixed release (Debian-based)"
    },
    "releaseStyle": "stable",
    "desktops": [
      "xfce"
    ],
    "ease": 4,
    "purposes": [
      "privacy"
    ],
    "hardware": [
      "low",
      "mid"
    ],
    "firstStep": {
      "tr": "kodachi.com adresinden imajı indirip USB’ye yazın; canlı oturumda ağ ve anonimlik ayarlarını gözden geçirin.",
      "en": "Download the image from kodachi.com and write it to a USB drive; review network and anonymity settings in the live session."
    },
    "website": "https://www.kodachi.com/",
    "atomic": false,
    "lts": false,
    "freeSoftware": "standard",
    "newHardware": false,
    "local": false,
    "init": ["systemd"],
    "initChoice": false
  }
]);
