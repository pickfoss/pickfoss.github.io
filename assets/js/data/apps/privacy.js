window.LP.data.addApps([
  {
    "id": "bitwarden",
    "categoryId": "privacy",
    "subcategoryId": "passwords",
    "name": "Bitwarden",
    "icon": "bitwarden",
    "license": "GPL-3.0",
    "url": "https://bitwarden.com/",
    "tags": [
      "Password Manager",
      "E2EE",
      "Cross-Platform"
    ],
    "summary": {
      "tr": "Uçtan uca şifreli, açık kaynak ve kendi sunucunuzda barındırılabilen parola yöneticisi.",
      "en": "Open-source, cross-platform password manager with end-to-end encryption and self-hosting."
    },
    "description": {
      "tr": "Bitwarden, tüm cihazlarınız arasında parolalarınızı, geçiş anahtarlarınızı (passkeys) ve güvenli notlarınızı sıfır bilgi (zero-knowledge) şifrelemesiyle eşitler.",
      "en": "Bitwarden secures passwords, passkeys, and sensitive notes with audited zero-knowledge encryption across desktop, mobile, and browsers."
    },
    "install": [
      {
        "label": "Pardus (APT)",
        "cmd": "# Resmi APT deposunda yoktur; Flatpak ile kurun:\nflatpak install flathub com.bitwarden.desktop",
        "hint": "apt"
      },
      {
        "label": "Ubuntu",
        "cmd": "# Resmi .deb veya Flatpak ile kurun:\nflatpak install flathub com.bitwarden.desktop",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "flatpak install flathub com.bitwarden.desktop",
        "hint": "dnf"
      },
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub com.bitwarden.desktop",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://bitwarden.com/help/",
    "usage": {
      "tr": {
        "steps": [
          "Bitwarden hesabınızla oturum açın veya kendi Vaultwarden sunucunuzu bağlayın.",
          "Güçlü ve benzersiz bir Ana Parola belirleyin ve iki aşamalı doğrulamayı (2FA) açın.",
          "Tarayıcı eklentisini de kurarak web sitelerinde otomatik parola doldurmayı kullanın."
        ],
        "tips": [
          {
            "cmd": "Ctrl + Shift + L",
            "desc": "Tarayıcı eklentisinde eşleşen oturum bilgisini otomatik doldurur"
          },
          {
            "cmd": "Ctrl + Shift + 9",
            "desc": "Yeni güçlü parola oluşturma aracını açar"
          },
          {
            "cmd": "Kasa Kilidi",
            "desc": "Ayarlar > Güvenlik altından otomatik kilit süresini kısaltın"
          }
        ]
      },
      "en": {
        "steps": [
          "Sign in with your Bitwarden account or point to a self-hosted Vaultwarden server.",
          "Protect your vault with a strong Master Password and enable 2FA.",
          "Install the browser extension for seamless autofill."
        ],
        "tips": [
          {
            "cmd": "Ctrl + Shift + L",
            "desc": "Autofill credentials in the browser extension"
          },
          {
            "cmd": "Ctrl + Shift + 9",
            "desc": "Generate a new random password"
          },
          {
            "cmd": "Vault Timeout",
            "desc": "Configure auto-lock timeout under Settings > Security"
          }
        ]
      }
    }
  },
  {
    "id": "keepassxc",
    "categoryId": "privacy",
    "subcategoryId": "passwords",
    "name": "KeePassXC",
    "icon": "keepassxc",
    "license": "GPL-3.0",
    "url": "https://keepassxc.org/",
    "tags": [
      "Offline",
      "KDBX",
      "Local-First"
    ],
    "summary": {
      "tr": "Parolalarınızı bulut yerine yerel .kdbx kasalarında şifreli saklayan çevrimdışı yönetici.",
      "en": "Offline, local-first password manager storing vaults in strongly encrypted .kdbx files."
    },
    "description": {
      "tr": "KeePassXC, internet bağlantısına ihtiyaç duymadan AES-256 ve Argon2 ile korunan tek bir yerel veritabanı dosyasında tüm kimlik bilgilerinizi ve TOTP kodlarınızı saklar.",
      "en": "KeePassXC keeps your credentials strictly local in encrypted .kdbx databases with built-in TOTP generation and browser integration."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install keepassxc",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install keepassxc",
        "hint": "dnf"
      },
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.keepassxc.KeePassXC",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://keepassxc.org/docs/",
    "usage": {
      "tr": {
        "steps": [
          "Yeni Veritabanı Oluştur diyerek güçlü bir ana parola ile `.kdbx` dosyası oluşturun.",
          "Yeni Girdi Ekle (Ctrl+N) ile site/uygulama parolalarınızı ve zarlı üreteç parolalarını ekleyin.",
          "Veritabanı dosyanızı güvenli bir harici diske veya Syncthing ile diğer cihazlarınıza yedekleyin."
        ],
        "tips": [
          {
            "cmd": "Ctrl + N",
            "desc": "Kasaya yeni bir kullanıcı adı/parola kaydı ekler"
          },
          {
            "cmd": "Ctrl + C / Ctrl + B",
            "desc": "Kullanıcı adını (B) veya parolayı (C) geçici panoya kopyalar"
          },
          {
            "cmd": "Ctrl + T",
            "desc": "Girdi için zaman tabanlı 2FA (TOTP) kodu üretir"
          }
        ]
      },
      "en": {
        "steps": [
          "Click Create New Database to save an encrypted `.kdbx` vault file.",
          "Add entries (Ctrl+N) using the built-in random password generator.",
          "Back up your `.kdbx` file regularly to an external drive or encrypted sync."
        ],
        "tips": [
          {
            "cmd": "Ctrl + N",
            "desc": "Create a new credential entry in the vault"
          },
          {
            "cmd": "Ctrl + C / Ctrl + B",
            "desc": "Copy password (C) or username (B) to clipboard temporarily"
          },
          {
            "cmd": "Ctrl + T",
            "desc": "Copy or view the TOTP 2FA code for an entry"
          }
        ]
      }
    }
  },
  {
    "id": "proton-vpn",
    "categoryId": "privacy",
    "subcategoryId": "network-vpn",
    "name": "Proton VPN",
    "icon": "protonvpn",
    "license": "GPL-3.0",
    "url": "https://protonvpn.com/",
    "tags": [
      "VPN",
      "No-Logs",
      "Audited"
    ],
    "summary": {
      "tr": "Bağımsız denetimden geçmiş, açık kaynaklı ve yerel Linux istemcisine sahip VPN hizmeti.",
      "en": "Open-source, independently audited VPN offering a native Linux client and strict no-logs policy."
    },
    "description": {
      "tr": "Proton VPN, İsviçre gizlilik yasaları altında çalışan, kaynak kodu açık ve WireGuard/OpenVPN protokollerini destekleyen güvenli bir VPN istemcisi sunar.",
      "en": "Proton VPN provides an open-source Linux desktop client with Kill Switch, NetShield blocking, and WireGuard support."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "# Resmi Proton deposu (.deb) veya Flatpak ile kurun:\nflatpak install flathub com.protonvpn.www",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "flatpak install flathub com.protonvpn.www",
        "hint": "dnf"
      },
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub com.protonvpn.www",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://protonvpn.com/support/linux-vpn-setup/",
    "usage": {
      "tr": {
        "steps": [
          "Proton VPN istemcisini açın ve Proton hesabınızla giriş yapın.",
          "Hızlı Bağlan (Quick Connect) düğmesiyle en yakın ve hızlı sunucuya bağlanın.",
          "İsterseniz Ayarlar altından Kill Switch ve NetShield reklam/izleyici engelleyiciyi açın."
        ],
        "tips": [
          {
            "cmd": "Quick Connect",
            "desc": "Tek tıkla en düşük gecikmeli güvenli sunucuya bağlanır"
          },
          {
            "cmd": "Kill Switch",
            "desc": "VPN bağlantısı koparsa internet trafiğini durdurarak IP sızıntısını önler"
          },
          {
            "cmd": "NetShield",
            "desc": "DNS düzeyinde zararlı yazılım ve izleyici engellemesi sağlar"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the Proton VPN desktop client and sign in to your account.",
          "Click Quick Connect to route traffic through the fastest nearby server.",
          "Enable Kill Switch and NetShield in Settings for extra protection."
        ],
        "tips": [
          {
            "cmd": "Quick Connect",
            "desc": "Connect automatically to the fastest available server"
          },
          {
            "cmd": "Kill Switch",
            "desc": "Blocks all traffic if the VPN tunnel drops unexpectedly"
          },
          {
            "cmd": "NetShield",
            "desc": "DNS-level blocker for trackers and malware domains"
          }
        ]
      }
    }
  },
  {
    "id": "gufw",
    "categoryId": "privacy",
    "subcategoryId": "network-vpn",
    "name": "UFW / GUFW",
    "license": "GPL-3.0",
    "url": "https://costales.github.io/projects/gufw/",
    "tags": [
      "Firewall",
      "GUI",
      "Netfilter"
    ],
    "summary": {
      "tr": "Linux güvenlik duvarı kurallarını tek tıkla yönetmenizi sağlayan sade UFW arayüzü.",
      "en": "Clean graphical frontend for UFW to manage Linux firewall rules effortlessly."
    },
    "description": {
      "tr": "UFW (Uncomplicated Firewall) ve grafik arayüzü GUFW, gelen/giden ağ bağlantılarını profil bazlı kurallarla kolayca denetim altında tutmanızı sağlar.",
      "en": "GUFW wraps Linux's Uncomplicated Firewall (UFW) in an intuitive interface for managing incoming and outgoing network rules."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install gufw",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "# Fedora varsayılan olarak firewall-config (firewalld) kullanır:\nsudo dnf install firewall-config",
        "hint": "dnf"
      }
    ],
    "type": "GUI",
    "usage": {
      "tr": {
        "steps": [
          "Uygulama menüsünden Güvenlik Duvarı Yapılandırması (GUFW) aracını açın.",
          "Durum (Status) anahtarını açarak güvenlik duvarını etkinleştirin.",
          "Gelen bağlantıları 'Deny', giden bağlantıları 'Allow' olarak bırakın; gerekirse Rules sekmesinden port açın."
        ],
        "tips": [
          {
            "cmd": "Ev / Ofis / Herkese Açık",
            "desc": "Ağ ortamınıza göre hazır güvenlik profilleri seçebilirsiniz"
          },
          {
            "cmd": "sudo ufw status verbose",
            "desc": "Uçbirimden aktif güvenlik duvarı kurallarını denetler"
          },
          {
            "cmd": "Kurallar +",
            "desc": "KDE Connect veya SSH için yalnızca belirli portlara izin verin"
          }
        ]
      },
      "en": {
        "steps": [
          "Open Firewall Configuration (GUFW) from your application menu.",
          "Toggle the Status switch ON to activate UFW.",
          "Keep Incoming set to Deny and Outgoing to Allow; add exceptions in Rules if needed."
        ],
        "tips": [
          {
            "cmd": "Profile Selector",
            "desc": "Switch between Home, Office, and Public network profiles"
          },
          {
            "cmd": "sudo ufw status verbose",
            "desc": "Verify active firewall rules from the terminal"
          },
          {
            "cmd": "Rules +",
            "desc": "Allow specific ports like SSH or KDE Connect cleanly"
          }
        ]
      }
    }
  },
  {
    "id": "wireguard",
    "categoryId": "privacy",
    "subcategoryId": "network-vpn",
    "name": "WireGuard",
    "icon": "wireguard",
    "license": "GPL-2.0",
    "url": "https://www.wireguard.com/",
    "tags": [
      "VPN",
      "Kernel",
      "Cryptography"
    ],
    "summary": {
      "tr": "Doğrudan Linux çekirdeğinde çalışan hızlı, modern ve sade kodlu VPN protokolü.",
      "en": "Fast, modern VPN protocol built directly into the Linux kernel using concise cryptography."
    },
    "description": {
      "tr": "WireGuard, geleneksel VPN protokollerine kıyasla çok daha az kod satırı, yüksek bağlantı hızı ve modern şifreleme standartlarıyla güvenli ağ tünelleri kurar.",
      "en": "WireGuard delivers high-speed, low-overhead encrypted VPN tunnels using state-of-the-art cryptography inside the Linux kernel."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install wireguard",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install wireguard-tools",
        "hint": "dnf"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://www.wireguard.com/quickstart/",
    "usage": {
      "tr": {
        "steps": [
          "VPN sağlayıcınızdan veya sunucunuzdan aldığınız `.conf` dosyasını `/etc/wireguard/wg0.conf` içine koyun.",
          "`sudo wg-quick up wg0` komutuyla VPN tünelini başlatın.",
          "Bağlantı durumunu `sudo wg show` ile doğrulayın."
        ],
        "tips": [
          {
            "cmd": "sudo wg-quick up wg0",
            "desc": "wg0 yapılandırmasıyla WireGuard VPN tünelini açar"
          },
          {
            "cmd": "sudo wg-quick down wg0",
            "desc": "Aktif WireGuard tünelini güvenli biçimde kapatır"
          },
          {
            "cmd": "sudo wg show",
            "desc": "Aktif arayüzleri, eşleri ve veri aktarımını gösterir"
          }
        ]
      },
      "en": {
        "steps": [
          "Place your `.conf` tunnel file into `/etc/wireguard/wg0.conf`.",
          "Bring up the VPN interface with `sudo wg-quick up wg0`.",
          "Verify handshake and transfer stats using `sudo wg show`."
        ],
        "tips": [
          {
            "cmd": "sudo wg-quick up wg0",
            "desc": "Start the wg0 WireGuard tunnel"
          },
          {
            "cmd": "sudo wg-quick down wg0",
            "desc": "Shut down the wg0 WireGuard tunnel"
          },
          {
            "cmd": "sudo wg show",
            "desc": "Inspect active peers and handshake status"
          }
        ]
      }
    }
  },
  {
    "id": "bleachbit",
    "categoryId": "privacy",
    "subcategoryId": "encryption-privacy",
    "name": "BleachBit",
    "license": "GPL-3.0",
    "url": "https://www.bleachbit.org/",
    "tags": [
      "Cleaner",
      "Shredder",
      "Disk Space"
    ],
    "summary": {
      "tr": "Önbellek ve günlükleri temizlerken hassas dosyaları güvenli biçimde yok eden sistem aracı.",
      "en": "System cleaner that clears caches and logs while securely shredding sensitive files."
    },
    "description": {
      "tr": "BleachBit, tarayıcı geçmişini, uygulama önbelleklerini ve geçici dosyaları temizleyerek hem disk alanı açar hem de silinen dosyaların kurtarılmasını önler.",
      "en": "BleachBit frees disk space and protects privacy by wiping caches, cookies, temporary files, and shredding deleted data."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install bleachbit",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install bleachbit",
        "hint": "dnf"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://docs.bleachbit.org/",
    "usage": {
      "tr": {
        "steps": [
          "BleachBit'i açın ve sol listeden temizlemek istediğiniz önbellekleri işaretleyin.",
          "Silinecek dosyaları görmek için mutlaka önce Preview (Önizleme) düğmesine basın.",
          "Listeyi onayladıktan sonra Clean (Temizle) düğmesine tıklayın."
        ],
        "tips": [
          {
            "cmd": "Önce Preview",
            "desc": "Hiçbir şey silmeden ne kadar alan açılacağını güvenle gösterir"
          },
          {
            "cmd": "File > Shred Files",
            "desc": "Seçilen hassas dosyaları geri döndürülemez biçimde siler"
          },
          {
            "cmd": "APT Önbelleği",
            "desc": "Sistem temizliğinde eski .deb önbelleklerini temizleyip yer açar"
          }
        ]
      },
      "en": {
        "steps": [
          "Open BleachBit and check the caches or logs you want to clear.",
          "Click Preview first to inspect exactly which files will be removed.",
          "Click Clean once you have reviewed the preview list."
        ],
        "tips": [
          {
            "cmd": "Preview First",
            "desc": "Safely calculate freed space before deleting anything"
          },
          {
            "cmd": "File > Shred Files",
            "desc": "Overwrite and delete sensitive files permanently"
          },
          {
            "cmd": "APT Cache",
            "desc": "Clear old downloaded package archives to reclaim disk space"
          }
        ]
      }
    }
  },
  {
    "id": "gnupg",
    "categoryId": "privacy",
    "subcategoryId": "encryption-privacy",
    "name": "GnuPG (GPG)",
    "license": "GPL-3.0",
    "url": "https://gnupg.org/",
    "tags": [
      "OpenPGP",
      "Signing",
      "Encryption"
    ],
    "summary": {
      "tr": "Dosya, yazılım paketi ve e-posta imzalama/şifreleme için OpenPGP standardı uygulaması.",
      "en": "Complete free implementation of the OpenPGP standard for encrypting and signing data."
    },
    "description": {
      "tr": "GnuPG, açık/gizli anahtar çiftleriyle dosyaları şifrelemek, Git commit'lerini doğrulamak ve yazılım kaynaklarının bütünlüğünü kanıtlamak için temel araçtır.",
      "en": "GnuPG enables cryptographic signing and encryption for files, emails, software packages, and Git commits using OpenPGP keys."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install gnupg",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install gnupg2",
        "hint": "dnf"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://www.gnupg.org/documentation/",
    "usage": {
      "tr": {
        "steps": [
          "`gpg --full-generate-key` komutuyla kendi açık/gizli anahtar çiftinizi oluşturun.",
          "Bir dosyayı kendi anahtarınızla veya alıcının açık anahtarıyla şifreleyin.",
          "Git commit'lerini imzalamak veya indirilen ISO imzalarını doğrulamak için kullanın."
        ],
        "tips": [
          {
            "cmd": "gpg --full-generate-key",
            "desc": "Yeni bir OpenPGP anahtar çifti oluşturur"
          },
          {
            "cmd": "gpg -c gizli.txt",
            "desc": "Dosyayı yalnızca parola kullanarak simetrik şifreler"
          },
          {
            "cmd": "gpg --verify dosya.sig dosya.iso",
            "desc": "İndirilen dosyanın kriptografik imzasını doğrular"
          }
        ]
      },
      "en": {
        "steps": [
          "Generate your key pair with `gpg --full-generate-key`.",
          "Encrypt files symmetrically with a passphrase or using a recipient's public key.",
          "Verify downloaded software signatures and sign Git commits."
        ],
        "tips": [
          {
            "cmd": "gpg --full-generate-key",
            "desc": "Create a new OpenPGP public/private key pair"
          },
          {
            "cmd": "gpg -c secret.txt",
            "desc": "Encrypt a file symmetrically with a passphrase"
          },
          {
            "cmd": "gpg --verify file.sig file.iso",
            "desc": "Verify the cryptographic signature of a download"
          }
        ]
      }
    }
  },
  {
    "id": "tor-browser",
    "categoryId": "privacy",
    "subcategoryId": "encryption-privacy",
    "name": "Tor Browser",
    "icon": "torbrowser",
    "license": "BSD-3-Clause",
    "url": "https://www.torproject.org/",
    "tags": [
      "Privacy",
      "Browser",
      "Anonymity"
    ],
    "summary": {
      "tr": "Ağ trafiğini çok katmanlı yönlendirerek izlemeyi engelleyen gizlilik odaklı tarayıcı.",
      "en": "Privacy-focused web browser routing traffic over the Tor network to prevent tracking."
    },
    "description": {
      "tr": "Tor Browser, parmak izi (fingerprinting) takibini en aza indirir, çerezleri oturum sonunda temizler ve bağlantınızı şifreli aktarıcılar üzerinden yönlendirir.",
      "en": "Tor Browser isolates each site, resists browser fingerprinting, and routes your connection through three encrypted Tor relays."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install torbrowser-launcher",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install torbrowser-launcher",
        "hint": "dnf"
      },
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.torproject.torbrowser-launcher",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://tb-manual.torproject.org/",
    "usage": {
      "tr": {
        "steps": [
          "Kurulumdan sonra Tor Browser Launcher'ı başlatarak güncel tarayıcıyı indirin.",
          "Açılan pencerede Connect düğmesine basarak Tor ağına bağlanın.",
          "Güvenlik düzeyini sağ üstteki kalkan simgesinden Safer veya Safest yapabilirsiniz."
        ],
        "tips": [
          {
            "cmd": "Ctrl + Shift + L",
            "desc": "Aktif site için yeni bir Tor devresi (yeni çıkış IP'si) oluşturur"
          },
          {
            "cmd": "Ctrl + Shift + U",
            "desc": "Yeni Kimlik: Tüm sekmeleri ve çerezleri sıfırlayıp yeniden başlar"
          },
          {
            "cmd": "Güvenlik Kalkanı",
            "desc": "Maksimum koruma için Güvenlik Düzeyini 'Safest' olarak ayarlayın"
          }
        ]
      },
      "en": {
        "steps": [
          "Run Tor Browser Launcher to download and verify the latest Tor Browser.",
          "Click Connect to establish a circuit over the Tor network.",
          "Adjust the Security Level via the shield icon (Standard, Safer, or Safest)."
        ],
        "tips": [
          {
            "cmd": "Ctrl + Shift + L",
            "desc": "Request a New Tor Circuit for the current site"
          },
          {
            "cmd": "Ctrl + Shift + U",
            "desc": "New Identity: clears tabs, cookies, and restarts cleanly"
          },
          {
            "cmd": "Shield Icon",
            "desc": "Switch to 'Safest' mode to disable risky web features"
          }
        ]
      }
    }
  },
  {
    "id": "veracrypt",
    "categoryId": "privacy",
    "subcategoryId": "encryption-privacy",
    "name": "VeraCrypt",
    "license": "Apache-2.0",
    "url": "https://veracrypt.fr/",
    "tags": [
      "Disk Encryption",
      "Volumes",
      "AES"
    ],
    "summary": {
      "tr": "Şifreli sanal disk kasaları oluşturmak ve USB/disk sürücülerini korumak için şifreleme aracı.",
      "en": "Free disk encryption utility for creating encrypted virtual volumes or securing drives."
    },
    "description": {
      "tr": "VeraCrypt, hassas belgelerinizi parola veya anahtar dosyasıyla korunan şifreli dosya konteynerleri içinde saklamanızı ve anında bağlamanızı sağlar.",
      "en": "VeraCrypt creates on-the-fly encrypted containers and secures whole partitions or USB drives with strong algorithms."
    },
    "install": [
      {
        "label": "Pardus (APT)",
        "cmd": "# Resmi APT deposunda yoktur; veracrypt.fr üzerinden .deb paketi indirilir:\n# https://veracrypt.fr/en/Downloads.html",
        "hint": "apt"
      },
      {
        "label": "Ubuntu",
        "cmd": "# veracrypt.fr üzerinden Ubuntu .deb paketi indirilir:\n# https://veracrypt.fr/en/Downloads.html",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "# veracrypt.fr üzerinden RPM paketi indirilir:\n# https://veracrypt.fr/en/Downloads.html",
        "hint": "dnf"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://www.veracrypt.fr/en/Documentation.html",
    "usage": {
      "tr": {
        "steps": [
          "Create Volume düğmesiyle şifreli bir dosya konteyneri (Encrypted File Container) oluşturun.",
          "AES şifrelemesi, boyut ve güçlü bir parola belirleyerek biçimlendirin.",
          "Ana ekrandan bir yuva seçin, Select File ile dosyayı gösterip Mount (Bağla) deyin."
        ],
        "tips": [
          {
            "cmd": "Create Volume",
            "desc": "Taşınabilir, tek dosya halinde şifreli kasa oluşturur"
          },
          {
            "cmd": "Mount / Dismount",
            "desc": "Kullanım bitince Dismount diyerek kasayı kilitleyin"
          },
          {
            "cmd": "exFAT / ext4",
            "desc": "Farklı işletim sistemlerinde açılacaksa exFAT biçimini seçin"
          }
        ]
      },
      "en": {
        "steps": [
          "Click Create Volume to build a portable encrypted file container.",
          "Choose AES encryption, container size, and a strong passphrase.",
          "Pick a slot, click Select File, and press Mount to access your vault."
        ],
        "tips": [
          {
            "cmd": "Create Volume",
            "desc": "Wizard for creating encrypted containers or USB drives"
          },
          {
            "cmd": "Dismount",
            "desc": "Always dismount the volume when finished to lock it"
          },
          {
            "cmd": "exFAT / ext4",
            "desc": "Use exFAT if the container must open on Linux, macOS, and Windows"
          }
        ]
      }
    }
  },
  {
    "id": "openvpn",
    "categoryId": "privacy",
    "subcategoryId": "network-vpn",
    "name": "OpenVPN",
    "license": "GPL-2.0",
    "url": "https://openvpn.net/community/",
    "tags": [
      "VPN",
      "TLS",
      "Tünel"
    ],
    "summary": {
      "tr": "Kişisel ve kurumsal VPN bağlantıları için yaygın kullanılan açık kaynak tünel çözümü.",
      "en": "The widely used open-source tunnelling solution for personal and organisational VPN connections."
    },
    "description": {
      "tr": "OpenVPN, TLS üzerinden şifreli tüneller kuran olgun bir VPN çözümüdür. İstemci ve sunucu bileşenleri açık kaynak lisanslıdır; sertifika tabanlı kimlik doğrulama, farklı protokoller ve esnek yönlendirme desteği sunar.",
      "en": "OpenVPN is a mature VPN solution that builds encrypted tunnels over TLS. Its client and server components are open source and support certificate-based authentication, multiple protocols, and flexible routing."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install openvpn",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install openvpn",
        "hint": "dnf"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://openvpn.net/community-resources/reference-manual-for-openvpn-2-6/",
    "usage": {
      "tr": {
        "steps": [
          "Sağlayıcınızdan aldığınız .ovpn yapılandırma dosyasını bir klasöre kopyalayın.",
          "Uçbirimde sudo openvpn --config dosya.ovpn komutunu çalıştırın.",
          "Bağlantı kurulduktan sonra IP adresinizi kontrol edin.",
          "Bağlantıyı sonlandırmak için Ctrl+C tuşlarına basın."
        ],
        "tips": [
          {
            "cmd": "sudo openvpn --config dosya.ovpn --daemon",
            "desc": "Bağlantıyı arka planda başlatır"
          },
          {
            "cmd": "ip addr show tun0",
            "desc": "Tünel arayüzünü ve adresini gösterir"
          }
        ]
      },
      "en": {
        "steps": [
          "Copy the .ovpn configuration file from your provider into a folder.",
          "Run sudo openvpn --config file.ovpn in a terminal.",
          "Check your IP address once the connection is established.",
          "Press Ctrl+C to close the connection."
        ],
        "tips": [
          {
            "cmd": "sudo openvpn --config file.ovpn --daemon",
            "desc": "Start the connection in the background"
          },
          {
            "cmd": "ip addr show tun0",
            "desc": "Show the tunnel interface and address"
          }
        ]
      }
    }
  },
  {
    "id": "cryptomator",
    "categoryId": "privacy",
    "subcategoryId": "encryption-privacy",
    "name": "Cryptomator",
    "license": "GPL-3.0",
    "url": "https://cryptomator.org/",
    "tags": [
      "Şifreleme",
      "Bulut",
      "Kasa"
    ],
    "summary": {
      "tr": "Bulut klasörlerindeki dosyaları cihazınızda şifreleyen kasa tabanlı dosya koruma aracı.",
      "en": "Vault-based file protection that encrypts files before they reach cloud storage."
    },
    "description": {
      "tr": "Cryptomator, bulut senkronizasyon klasörlerinde şifreli kasalar oluşturur. Dosyalar cihazdan çıkmadan önce şifrelenir; kilit açıldığında kasa normal bir sürücü gibi görünür, kilitlendiğinde bulut sağlayıcısı yalnızca şifreli dosyaları görür.",
      "en": "Cryptomator creates encrypted vaults inside cloud sync folders. Files are encrypted before they leave the device; an unlocked vault appears as a normal drive, while the cloud provider only ever sees encrypted files."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.cryptomator.Cryptomator",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://docs.cryptomator.org/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı açın ve Create Vault düğmesine basın.",
          "Kasa klasörünü ve parolayı belirleyin.",
          "Kasayı kilit açma düğmesiyle bağlayın.",
          "Dosyaları açılan sürücü üzerinden düzenleyin, işiniz bitince kilitleyin."
        ],
        "tips": [
          {
            "cmd": "Kurtarma anahtarı",
            "desc": "Kasa oluşturulurken verilen anahtarı güvenli bir yerde saklayın"
          },
          {
            "cmd": "Otomatik kilitleme",
            "desc": "Belli süre kullanılmayan kasaları kilitlemek için ayarları kullanın"
          }
        ]
      },
      "en": {
        "steps": [
          "Open the app and press Create Vault.",
          "Choose the vault folder and set a passphrase.",
          "Unlock the vault to mount it.",
          "Edit files through the mounted drive and lock the vault when finished."
        ],
        "tips": [
          {
            "cmd": "Recovery key",
            "desc": "Store the key shown during vault creation somewhere safe"
          },
          {
            "cmd": "Auto-lock",
            "desc": "Use the settings to lock idle vaults automatically"
          }
        ]
      }
    }
  },
  {
    "id": "onionshare",
    "categoryId": "privacy",
    "subcategoryId": "encryption-privacy",
    "name": "OnionShare",
    "license": "GPL-3.0",
    "url": "https://onionshare.org/",
    "tags": [
      "Tor",
      "Dosya paylaşımı",
      "Sohbet"
    ],
    "summary": {
      "tr": "Tor ağı üzerinden anonim dosya paylaşma, sohbet ve geçici site yayınlama.",
      "en": "Share files, chat, and host temporary sites anonymously over the Tor network."
    },
    "description": {
      "tr": "OnionShare, bilgisayarınızdaki bir servisi Tor üzerinden geçici bir .onion adresine açar. Dosya gönderip alabilir, sohbet odası başlatabilir veya küçük bir web sitesi yayınlayabilirsiniz; karşı taraf yalnızca Tor Browser ile bağlanır.",
      "en": "OnionShare exposes a local service as a temporary .onion address over Tor. You can send and receive files, host a chat room, or publish a small website; the other side only needs Tor Browser."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install onionshare",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install onionshare",
        "hint": "dnf"
      },
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.onionshare.OnionShare",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://docs.onionshare.org/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı açın ve dosya, sohbet veya site modlarından birini seçin.",
          "Paylaşılacak içeriği ekleyip Start sharing düğmesine basın.",
          "Oluşan .onion adresini karşı tarafa iletin.",
          "İş bitince Stop sharing ile servisi kapatın."
        ],
        "tips": [
          {
            "cmd": "Tor Browser",
            "desc": "Alıcı taraf .onion adresine yalnızca Tor Browser ile erişebilir"
          },
          {
            "cmd": "İlk indirmeden sonra durdur",
            "desc": "Dosya modunda tek seferlik paylaşım için bu seçeneği işaretleyin"
          }
        ]
      },
      "en": {
        "steps": [
          "Open the app and pick file, chat, or website mode.",
          "Add the content to share and press Start sharing.",
          "Send the generated .onion address to the recipient.",
          "Press Stop sharing to close the service when finished."
        ],
        "tips": [
          {
            "cmd": "Tor Browser",
            "desc": "Recipients can only open the .onion address in Tor Browser"
          },
          {
            "cmd": "Stop after first download",
            "desc": "Enable one-off sharing in file mode"
          }
        ]
      }
    }
  },
  {
    "id": "clamav",
    "categoryId": "privacy",
    "subcategoryId": "encryption-privacy",
    "name": "ClamAV",
    "license": "GPL-2.0",
    "url": "https://www.clamav.net/",
    "tags": [
      "Antivirüs",
      "Zararlı yazılım",
      "İmza"
    ],
    "summary": {
      "tr": "İmza tabanlı zararlı yazılım taraması yapan açık kaynak antivirüs araç seti.",
      "en": "An open-source signature-based antivirus toolkit for scanning malware."
    },
    "description": {
      "tr": "ClamAV; truva atı, virüs ve zararlı betikleri imza veritabanıyla tarar. clamscan ile tek seferlik tarama, clamd servisiyle sürekli koruma ve freshclam ile imza güncellemesi yapılabilir; özellikle e-posta ve dosya sunucularında yaygın kullanılır.",
      "en": "ClamAV scans for trojans, viruses, and malicious scripts using a signature database. clamscan performs one-off scans, clamd provides an on-access daemon, and freshclam updates signatures; it is widely used on mail and file servers."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install clamav clamav-daemon",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install clamav clamd clamav-update",
        "hint": "dnf"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://docs.clamav.net/",
    "usage": {
      "tr": {
        "steps": [
          "Kurulumdan sonra sudo freshclam ile imza veritabanını indirin.",
          "clamscan -r ~/İndirilenler komutuyla bir klasörü tarayın.",
          "Şüpheli dosyaları karantinaya almak için --move seçeneğini kullanın.",
          "Sürekli koruma için clamav-daemon servisini etkinleştirin."
        ],
        "tips": [
          {
            "cmd": "clamscan -r --infected ~",
            "desc": "Yalnızca zararlı bulunan dosyaları listeler"
          },
          {
            "cmd": "sudo systemctl status clamav-freshclam",
            "desc": "İmza güncelleme servisinin durumunu gösterir"
          }
        ]
      },
      "en": {
        "steps": [
          "Download the signature database after installing with sudo freshclam.",
          "Scan a folder with clamscan -r ~/Downloads.",
          "Use the --move option to quarantine suspicious files.",
          "Enable the clamav-daemon service for continuous scanning."
        ],
        "tips": [
          {
            "cmd": "clamscan -r --infected ~",
            "desc": "Print only files where malware was found"
          },
          {
            "cmd": "sudo systemctl status clamav-freshclam",
            "desc": "Show the signature updater service status"
          }
        ]
      }
    }
  },
  {
    "id": "gopass",
    "categoryId": "privacy",
    "subcategoryId": "passwords",
    "name": "gopass",
    "license": "MIT",
    "url": "https://www.gopass.pw/",
    "tags": [
      "Parola",
      "GPG",
      "Git"
    ],
    "summary": {
      "tr": "pass formatını temel alan, takım desteği ve Git senkronizasyonu ekleyen parola yöneticisi.",
      "en": "A password manager built on the pass format with team support and Git synchronisation."
    },
    "description": {
      "tr": "gopass, parolaları GPG ile şifreleyerek Git depolarda saklar; sekmeli otomatik tamamlama, parola üretme, TOTP ve tarayıcı entegrasyonu sunar. Birden fazla cihaz ve ekip arkadaşıyla çalışmayı kolaylaştırır.",
      "en": "gopass stores passwords encrypted with GPG in Git repositories and adds shell completion, password generation, TOTP, and browser integration. It makes multi-device and team workflows practical."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install gopass",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install gopass",
        "hint": "dnf"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://www.gopass.pw/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı uygulama menüsünden veya `gopass` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin; güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "gopass init",
            "desc": "Yeni bir depo ve GPG anahtarı oluşturur"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app from your application menu or with the `gopass` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "gopass init",
            "desc": "Initialise a new store and GPG key"
          }
        ]
      }
    }
  },
  {
    "id": "pass",
    "categoryId": "privacy",
    "subcategoryId": "passwords",
    "name": "pass",
    "license": "GPL-2.0",
    "url": "https://www.passwordstore.org/",
    "tags": [
      "Parola",
      "GPG",
      "Unix"
    ],
    "summary": {
      "tr": "Parolaları GPG ile şifreleyip basit dizin yapısında saklayan klasik Unix aracı.",
      "en": "The classic Unix password store that keeps GPG-encrypted secrets as plain files in a directory."
    },
    "description": {
      "tr": "pass her parolayı kendi GPG anahtarınızla şifreleyerek bir Git deposunda tutar; git entegrasyonu ve düşük karmaşıklığı sayesinde denetlenmesi kolaydır. Eklentilerle otomatik tamamlama, tarayıcı danışmanı ve OTP desteği kazanır.",
      "en": "pass keeps each password encrypted with your GPG key inside a Git repository. Its low complexity makes it easy to audit, and extensions add completion, browser integration, and OTP support."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install pass",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install pass",
        "hint": "dnf"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://www.passwordstore.org/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı uygulama menüsünden veya `pass` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin; güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "pass insert eposta/hesap",
            "desc": "Yeni bir parola kaydı ekler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app from your application menu or with the `pass` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "pass insert eposta/hesap",
            "desc": "Add a new password entry"
          }
        ]
      }
    }
  },
  {
    "id": "seahorse",
    "categoryId": "privacy",
    "subcategoryId": "passwords",
    "name": "Seahorse",
    "license": "GPL-2.0",
    "url": "https://wiki.gnome.org/Apps/Seahorse",
    "tags": [
      "GPG",
      "Anahtar",
      "GNOME"
    ],
    "summary": {
      "tr": "GPG anahtarlarını ve parola kasalarını yönetmek için GNOME arayüzü.",
      "en": "A GNOME front end for managing GPG keys and the system keyring."
    },
    "description": {
      "tr": "Seahorse, OpenSSH ve GPG anahtarlarını oluşturmanıza, içe/dışa aktarmanıza ve parola dizilerini (keyring) düzenlemenize yardımcı olur. E-posta şifreleme ve imzalama anahtarları için görsel bir yönetim ortamı sunar.",
      "en": "Seahorse helps you create, import, and export OpenSSH and GPG keys and manage system keyrings. It provides a visual environment for email encryption and signing keys."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install seahorse",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install seahorse",
        "hint": "dnf"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://wiki.gnome.org/Apps/Seahorse",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı uygulama menüsünden veya `seahorse` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin; güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "seahorse",
            "desc": "Seahorse uygulamasını komut satırından başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app from your application menu or with the `seahorse` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "seahorse",
            "desc": "Launch Seahorse from the command line"
          }
        ]
      }
    }
  },
  {
    "id": "pwgen",
    "categoryId": "privacy",
    "subcategoryId": "passwords",
    "name": "pwgen",
    "license": "GPL-2.0",
    "url": "https://github.com/tytso/pwgen",
    "tags": [
      "Parola",
      "Rastgele",
      "CLI"
    ],
    "summary": {
      "tr": "Anlaşılır ve güçlü rastgele parolalar üreten küçük komut satırı aracı.",
      "en": "A small command-line utility that generates secure but pronounceable random passwords."
    },
    "description": {
      "tr": "pwgen, akılda kalıcı ya da tamamen rastgele parolaları uzunluk ve karakter seti seçenekleriyle üretir. Özellikle -s seçeneğiyle kriptografik olarak güvenli rastgele parolalar oluşturmak için kullanılır.",
      "en": "pwgen generates memorable or fully random passwords with options for length and character sets. The -s flag produces cryptographically secure random passwords."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install pwgen",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install pwgen",
        "hint": "dnf"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://github.com/tytso/pwgen",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı uygulama menüsünden veya `pwgen` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin; güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "pwgen -s 20 5",
            "desc": "20 karakterlik 5 güçlü parola üretir"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app from your application menu or with the `pwgen` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "pwgen -s 20 5",
            "desc": "Generate five 20-character strong passwords"
          }
        ]
      }
    }
  },
  {
    "id": "openconnect",
    "categoryId": "privacy",
    "subcategoryId": "network-vpn",
    "name": "OpenConnect",
    "license": "LGPL-2.1",
    "url": "https://www.infradead.org/openconnect/",
    "tags": [
      "VPN",
      "AnyConnect",
      "SSL"
    ],
    "summary": {
      "tr": "Cisco AnyConnect, Pulse ve GlobalProtect uyumlu SSL VPN istemcisi.",
      "en": "An SSL VPN client compatible with Cisco AnyConnect, Pulse, and GlobalProtect gateways."
    },
    "description": {
      "tr": "OpenConnect, kurumsal SSL VPN ağ geçitlerine Linux'tan bağlanmanızı sağlar; hem komut satırı hem de NetworkManager eklentisiyle kullanılabilir. FIDO2 anahtar desteği ve çoklu protokol seçenekleri sunar.",
      "en": "OpenConnect connects Linux clients to enterprise SSL VPN gateways and works both from the command line and through a NetworkManager plugin. It supports FIDO2 keys and multiple gateway protocols."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install openconnect",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install openconnect",
        "hint": "dnf"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://www.infradead.org/openconnect/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı uygulama menüsünden veya `openconnect` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin; güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "sudo openconnect vpn.ornek.com",
            "desc": "VPN ağ geçidine bağlanır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app from your application menu or with the `openconnect` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "sudo openconnect vpn.ornek.com",
            "desc": "Connect to a VPN gateway"
          }
        ]
      }
    }
  },
  {
    "id": "sshuttle",
    "categoryId": "privacy",
    "subcategoryId": "network-vpn",
    "name": "sshuttle",
    "license": "LGPL-2.1",
    "url": "https://github.com/sshuttle/sshuttle",
    "tags": [
      "VPN",
      "SSH",
      "Proxy"
    ],
    "summary": {
      "tr": "Yönetici yetkisi gerektirmeyen uzak makine üzerinden SSH tüneli kuran VPN benzeri araç.",
      "en": "A user-space VPN-like tunnel that routes traffic through any SSH server without special server setup."
    },
    "description": {
      "tr": "sshuttle, erişebildiğiniz herhangi bir SSH sunucusu üzerinden TCP trafiğini ve DNS isteklerini tüneller. Sunucuda ek yazılım kurmaya gerek kalmadan yalnızca belirli alt ağları veya tüm interneti güvenli biçimde yönlendirebilirsiniz.",
      "en": "sshuttle tunnels TCP traffic and DNS requests through any SSH server you can access. Without installing software on the server, you can route specific subnets or all internet traffic securely."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install sshuttle",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install sshuttle",
        "hint": "dnf"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://github.com/sshuttle/sshuttle",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı uygulama menüsünden veya `sshuttle` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin; güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "sshuttle -r kullanici@sunucu 0.0.0.0/0",
            "desc": "Tüm trafiği SSH sunucusu üzerinden yönlendirir"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app from your application menu or with the `sshuttle` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "sshuttle -r kullanici@sunucu 0.0.0.0/0",
            "desc": "Route all traffic through the SSH server"
          }
        ]
      }
    }
  },
  {
    "id": "mullvad-vpn",
    "categoryId": "privacy",
    "subcategoryId": "network-vpn",
    "name": "Mullvad VPN",
    "icon": "mullvad",
    "license": "GPL-3.0",
    "url": "https://mullvad.net/",
    "tags": [
      "VPN",
      "Gizlilik",
      "WireGuard"
    ],
    "summary": {
      "tr": "Hesap numarasıyla anonim ödeme kabul eden, denetlenmiş gizlilik odaklı VPN hizmetinin istemcisi.",
      "en": "The client for the privacy-focused VPN service that accepts anonymous account numbers and publishes audits."
    },
    "description": {
      "tr": "Mullvad istemcisi WireGuard ve OpenVPN tünellerini yönetir; kill switch, DNS sızıntı koruması ve bölünmüş tünel özellikleri sunar. Abonelikler e-posta gerektirmeden rastgele bir hesap numarasıyla yönetilir.",
      "en": "The Mullvad client manages WireGuard and OpenVPN tunnels with a kill switch, DNS leak protection, and split tunnelling. Subscriptions use a random account number without requiring an email address."
    },
    "install": [
      {
        "label": "Mullvad deposu",
        "cmd": "curl -fsSL https://repository.mullvad.net/deb/mullvad-keyring.asc | sudo tee /usr/share/keyrings/mullvad-keyring.asc >/dev/null && echo \"deb [signed-by=/usr/share/keyrings/mullvad-keyring.asc] https://repository.mullvad.net/deb/stable stable main\" | sudo tee /etc/apt/sources.list.d/mullvad.list && sudo apt update && sudo apt install mullvad-vpn",
        "hint": "script"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://mullvad.net/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı uygulama menüsünden veya `mullvad-vpn` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin; güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "mullvad status",
            "desc": "Bağlantı durumunu gösterir"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app from your application menu or with the `mullvad-vpn` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "mullvad status",
            "desc": "Show connection status"
          }
        ]
      }
    }
  },
  {
    "id": "age",
    "categoryId": "privacy",
    "subcategoryId": "encryption-privacy",
    "name": "age",
    "license": "BSD-3-Clause",
    "url": "https://age-encryption.org/",
    "tags": [
      "Şifreleme",
      "Dosya",
      "Modern"
    ],
    "summary": {
      "tr": "Basit komutları ve modern kriptografisiyle dosya şifrelemeyi kolaylaştıran araç.",
      "en": "A simple, modern file encryption tool with intentionally small and composable commands."
    },
    "description": {
      "tr": "age, X25519 anahtarları ve parolalarla dosya şifreler; karmaşık GPG yapılandırması olmadan güvenli paylaşım sağlar. SSH anahtarlarını doğrudan alıcı olarak kullanabilir ve küçük metinler için şifreli mesaj üretebilir.",
      "en": "age encrypts files with X25519 keys or passphrases, offering secure sharing without complex GPG configuration. It can use SSH keys directly as recipients and produce encrypted messages for short texts."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install age",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install age",
        "hint": "dnf"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://age-encryption.org/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı uygulama menüsünden veya `age` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin; güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "age-keygen -o anahtar.txt",
            "desc": "Yeni bir kimlik/anahtar çifti üretir"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app from your application menu or with the `age` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "age-keygen -o anahtar.txt",
            "desc": "Generate a new identity key pair"
          }
        ]
      }
    }
  },
  {
    "id": "gocryptfs",
    "categoryId": "privacy",
    "subcategoryId": "encryption-privacy",
    "name": "gocryptfs",
    "license": "MIT",
    "url": "https://nuetzlich.net/gocryptfs/",
    "tags": [
      "Şifreli dosya sistemi",
      "FUSE",
      "Klasör"
    ],
    "summary": {
      "tr": "Klasörleri FUSE üzerinden şifreli sanal dosya sistemine dönüştüren araç.",
      "en": "An encrypted overlay filesystem for FUSE that mounts encrypted directories as a virtual filesystem."
    },
    "description": {
      "tr": "gocryptfs, bulut depolamaya yedeklenebilen şifreli dosyaları yerel olarak şeffaf biçimde kullanmanızı sağlar. Dosya adları ve içerikleri şifrelenir; yalnızca bağlandığında normal klasör gibi görünür.",
      "en": "gocryptfs lets you transparently use encrypted files that can be synced to cloud storage. Both file names and contents are encrypted and only appear as a normal folder when mounted."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install gocryptfs",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install gocryptfs",
        "hint": "dnf"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://nuetzlich.net/gocryptfs/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı uygulama menüsünden veya `gocryptfs` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin; güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "gocryptfs -init sifreli",
            "desc": "Yeni bir şifreli klasör başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app from your application menu or with the `gocryptfs` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "gocryptfs -init sifreli",
            "desc": "Initialise a new encrypted directory"
          }
        ]
      }
    }
  },
  {
    "id": "kleopatra",
    "categoryId": "privacy",
    "subcategoryId": "encryption-privacy",
    "name": "Kleopatra",
    "license": "GPL-2.0",
    "url": "https://apps.kde.org/kleopatra/",
    "tags": [
      "GPG",
      "Sertifika",
      "Şifreleme"
    ],
    "summary": {
      "tr": "GPG anahtarlarını, sertifikaları ve şifreleme işlemlerini yöneten KDE arayüzü.",
      "en": "A KDE certificate and key manager for GnuPG with encrypt, decrypt, sign, and verify workflows."
    },
    "description": {
      "tr": "Kleopatra; S/MIME ve OpenPGP anahtarlarını oluşturma, içe aktarma, güven zincirini doğrulama ve dosya ile e-posta şifreleme işlemlerini grafik arayüzden yapmanızı sağlar. GnuPG komut satırına alışkın olmayan kullanıcılar için pratiktir.",
      "en": "Kleopatra creates and imports S/MIME and OpenPGP keys, verifies trust chains, and encrypts or signs files and emails through a graphical interface. It is handy for users not comfortable with the GnuPG command line."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install kleopatra",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install kleopatra",
        "hint": "dnf"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://apps.kde.org/kleopatra/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı uygulama menüsünden veya `kleopatra` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin; güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "kleopatra",
            "desc": "Kleopatra uygulamasını komut satırından başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app from your application menu or with the `kleopatra` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "kleopatra",
            "desc": "Launch Kleopatra from the command line"
          }
        ]
      }
    }
  },
  {
    "id": "mat2",
    "categoryId": "privacy",
    "subcategoryId": "encryption-privacy",
    "name": "MAT2",
    "license": "GPL-3.0",
    "url": "https://0xacab.org/jvoisin/mat2",
    "tags": [
      "Meta veri",
      "Temizleme",
      "Gizlilik"
    ],
    "summary": {
      "tr": "Belgelerden ve görsellerden gizli meta verileri temizleyen komut satırı aracı.",
      "en": "A command-line utility that strips metadata from documents, images, audio, and video files."
    },
    "description": {
      "tr": "MAT2, fotoğraflardaki GPS konumu, ofis belgelerindeki yazar adı ve düzenleme geçmişi gibi meta verileri kaldırır. Paylaşmadan önce dosyaları temizlemek ve kimlik bilgilerini sızdırmamak için kullanılır.",
      "en": "MAT2 removes metadata such as GPS location from photos and author names or revision history from office documents. It is useful for cleaning files before sharing them."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install mat2",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install mat2",
        "hint": "dnf"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://0xacab.org/jvoisin/mat2",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı uygulama menüsünden veya `mat2` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin; güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "mat2 foto.jpg",
            "desc": "Dosyayı temizler ve .cleaned kopyasını yazar"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app from your application menu or with the `mat2` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "mat2 foto.jpg",
            "desc": "Clean the file and write a .cleaned copy"
          }
        ]
      }
    }
  },
  {
    "id": "clamtk",
    "categoryId": "privacy",
    "subcategoryId": "encryption-privacy",
    "name": "ClamTk",
    "license": "GPL-2.0",
    "url": "https://gitlab.com/daviddenile/clamtk",
    "tags": [
      "Antivirüs",
      "ClamAV",
      "Tarama"
    ],
    "summary": {
      "tr": "ClamAV motorunu kullanan hafif ve sade masaüstü virüs tarayıcısı.",
      "en": "A lightweight graphical front end for the ClamAV open-source antivirus engine."
    },
    "description": {
      "tr": "ClamTk, dizinleri veya tek dosyaları ClamAV imza veritabanıyla taramanıza, karantina kayıtlarını yönetmenize ve zamanlanmış taramalar ayarlamanıza olanak tanır. Özellikle Windows bölümleriyle ortak kullanılan disklerde faydalıdır.",
      "en": "ClamTk scans folders or individual files with the ClamAV signature database, manages quarantine logs, and schedules scans. It is especially useful on disks shared with Windows."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install clamtk",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install clamtk",
        "hint": "dnf"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://gitlab.com/daviddenile/clamtk",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı uygulama menüsünden veya `clamtk` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin; güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "clamtk",
            "desc": "ClamTk uygulamasını komut satırından başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app from your application menu or with the `clamtk` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "clamtk",
            "desc": "Launch ClamTk from the command line"
          }
        ]
      }
    }
  }
]);

window.LP.data.addApps([
  {
    "id": "gnome-secrets",
    "categoryId": "privacy",
    "subcategoryId": "passwords",
    "name": "Secrets",
    "license": "GPL-3.0",
    "url": "https://gitlab.gnome.org/GNOME/secrets",
    "tags": [
      "Parola",
      "Şifreli",
      "GNOME"
    ],
    "summary": {
      "tr": "KeePassXC uyumlu kasa dosyalarını yöneten, GNOME için modern ve sade parola yöneticisi.",
      "en": "A modern, simple GNOME password manager for KeePassXC-compatible vault files."
    },
    "description": {
      "tr": "Secrets; kdbx kasalarını açar, güçlü parola üretir, TOTP kodlarını saklar ve parolaları otomatik doldurur. Arayüzü GNOME tasarım diliyle uyumludur ve şifreli veritabanını yerelde tutar.",
      "en": "Secrets opens kdbx vaults, generates strong passwords, stores TOTP codes, and autofills credentials. Its interface follows GNOME design language and keeps the encrypted database local."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.gnome.World.Secrets",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://gitlab.gnome.org/GNOME/secrets",
    "usage": {
      "tr": {
        "steps": [
          "Secrets uygulamasını uygulama menüsünden veya `secrets` komutuyla başlatın.",
          "Ayarları kullanımınıza göre özelleştirin; güncellemeleri paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "secrets",
            "desc": "Secrets uygulamasını başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Secrets from your application menu or with the `secrets` command.",
          "Adjust the settings to match your workflow and keep updates coming through your package manager or the in-app updater."
        ],
        "tips": [
          {
            "cmd": "secrets",
            "desc": "Starts Secrets"
          }
        ]
      }
    }
  },
  {
    "id": "kwalletmanager",
    "categoryId": "privacy",
    "subcategoryId": "passwords",
    "name": "KWalletManager",
    "license": "GPL-2.0",
    "url": "https://apps.kde.org/kwalletmanager5/",
    "tags": [
      "Parola",
      "KDE",
      "Cüzdan"
    ],
    "summary": {
      "tr": "KDE uygulamalarının kullandığı KWallet cüzdanlarını görüntüleyip yönetmek için araç.",
      "en": "A tool for viewing and managing KWallet wallets used by KDE applications."
    },
    "description": {
      "tr": "KWalletManager; uygulama parolalarını ve web kimlik bilgilerini şifreli cüzdanlarda tutan KWallet altyapısını yönetir. Cüzdan oluşturma, parola değiştirme ve kayıtlı öğeleri görüntüleme imkânı sunar.",
      "en": "KWalletManager manages the KWallet infrastructure that stores application passwords and web credentials in encrypted wallets. It can create wallets, change passwords, and view saved entries."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install kwalletmanager",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install kwalletmanager",
        "hint": "dnf"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://apps.kde.org/kwalletmanager5/",
    "usage": {
      "tr": {
        "steps": [
          "KWalletManager uygulamasını uygulama menüsünden veya `kwalletmanager` komutuyla başlatın.",
          "Ayarları kullanımınıza göre özelleştirin; güncellemeleri paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "kwalletmanager",
            "desc": "KWalletManager uygulamasını başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch KWalletManager from your application menu or with the `kwalletmanager` command.",
          "Adjust the settings to match your workflow and keep updates coming through your package manager or the in-app updater."
        ],
        "tips": [
          {
            "cmd": "kwalletmanager",
            "desc": "Starts KWalletManager"
          }
        ]
      }
    }
  },
  {
    "id": "firewalld",
    "categoryId": "privacy",
    "subcategoryId": "network-vpn",
    "name": "firewalld",
    "license": "GPL-2.0",
    "url": "https://firewalld.org/",
    "tags": [
      "Güvenlik duvarı",
      "nftables",
      "Bölge"
    ],
    "summary": {
      "tr": "Bölge tabanlı kurallarla dinamik olarak yönetilebilen güvenlik duvarı servisi.",
      "en": "A firewall service managed dynamically through zone-based rules."
    },
    "description": {
      "tr": "firewalld; güvenilen ve güvenilmeyen ağ bölgeleri tanımlayarak port ve servis erişimini yönetir. Kuralları yeniden başlatmadan güncelleyebilir, nftables veya iptables arka uçlarını kullanabilir.",
      "en": "firewalld manages port and service access by defining trusted and untrusted network zones. Rules can be updated without restarting, using nftables or iptables backends."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install firewalld",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install firewalld",
        "hint": "dnf"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://firewalld.org/",
    "usage": {
      "tr": {
        "steps": [
          "firewalld aracını uçbirimde `sudo firewall-cmd --state` komutuyla başlatın.",
          "Komut seçeneklerini `--help` çıktısından inceleyip gereken parametreleri kendi ortamınıza göre uyarlayın."
        ],
        "tips": [
          {
            "cmd": "sudo firewall-cmd --state",
            "desc": "firewalld uygulamasını başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Run the firewalld tool in a terminal with the `sudo firewall-cmd --state` command.",
          "Review the available options with `--help` and adapt the parameters to your own environment."
        ],
        "tips": [
          {
            "cmd": "sudo firewall-cmd --state",
            "desc": "Starts firewalld"
          }
        ]
      }
    }
  },
  {
    "id": "nftables",
    "categoryId": "privacy",
    "subcategoryId": "network-vpn",
    "name": "nftables",
    "license": "GPL-2.0",
    "url": "https://netfilter.org/projects/nftables/",
    "tags": [
      "Güvenlik duvarı",
      "Paket filtresi",
      "CLI"
    ],
    "summary": {
      "tr": "Linux çekirdeğinin modern paket filtreleme çerçevesini yönetmek için komut satırı aracı.",
      "en": "The command-line tool for managing the Linux kernel's modern packet-filtering framework."
    },
    "description": {
      "tr": "nftables; tablo, zincir ve kural yapılarıyla filtreleme, NAT ve yönlendirme kuralları tanımlamanızı sağlar. Tek bir düzenli sözdizimiyle IPv4, IPv6 ve köprü trafiğini işleyebilir.",
      "en": "nftables lets you define filtering, NAT, and routing rules with tables, chains, and rules. A single consistent syntax handles IPv4, IPv6, and bridge traffic."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install nftables",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install nftables",
        "hint": "dnf"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://netfilter.org/projects/nftables/",
    "usage": {
      "tr": {
        "steps": [
          "nftables aracını uçbirimde `nft --version` komutuyla başlatın.",
          "Komut seçeneklerini `--help` çıktısından inceleyip gereken parametreleri kendi ortamınıza göre uyarlayın."
        ],
        "tips": [
          {
            "cmd": "nft --version",
            "desc": "nftables uygulamasını başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Run the nftables tool in a terminal with the `nft --version` command.",
          "Review the available options with `--help` and adapt the parameters to your own environment."
        ],
        "tips": [
          {
            "cmd": "nft --version",
            "desc": "Starts nftables"
          }
        ]
      }
    }
  },
  {
    "id": "pi-hole",
    "categoryId": "privacy",
    "subcategoryId": "network-vpn",
    "name": "Pi-hole",
    "license": "EUPL-1.2",
    "url": "https://pi-hole.net/",
    "tags": [
      "DNS",
      "Reklam engelleme",
      "Kendi sunucun"
    ],
    "summary": {
      "tr": "Ağ genelinde reklam ve izleyicileri DNS seviyesinde engelleyen kendi sunucunuzda çalışan DNS sunucusu.",
      "en": "A self-hosted DNS sinkhole that blocks ads and trackers network-wide at the DNS level."
    },
    "description": {
      "tr": "Pi-hole; DNS sorgularını yerel engelleme listelerine göre filtreler, istemci bazlı istatistik ve sorgu günlükleri sunar. Web arayüzünden kara listeleri ve yerel DNS kayıtlarını yönetebilirsiniz.",
      "en": "Pi-hole filters DNS queries against local blocklists and provides per-client statistics and query logs. Its web interface manages blocklists and local DNS records."
    },
    "install": [
      {
        "label": "Docker",
        "cmd": "docker run -d --name pihole -p 53:53/tcp -p 53:53/udp -p 80:80 -e TZ=Europe/Istanbul -e WEBPASSWORD=change-me pihole/pihole:latest",
        "hint": "docker"
      }
    ],
    "type": "Web",
    "docsUrl": "https://docs.pi-hole.net/",
    "usage": {
      "tr": {
        "steps": [
          "Pi-hole uygulamasını uygulama menüsünden veya `docker start pihole` komutuyla başlatın.",
          "Ayarları kullanımınıza göre özelleştirin; güncellemeleri paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "docker start pihole",
            "desc": "Pi-hole uygulamasını başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Pi-hole from your application menu or with the `docker start pihole` command.",
          "Adjust the settings to match your workflow and keep updates coming through your package manager or the in-app updater."
        ],
        "tips": [
          {
            "cmd": "docker start pihole",
            "desc": "Starts Pi-hole"
          }
        ]
      }
    }
  },
  {
    "id": "dnscrypt-proxy",
    "categoryId": "privacy",
    "subcategoryId": "network-vpn",
    "name": "dnscrypt-proxy",
    "license": "ISC",
    "url": "https://github.com/DNSCrypt/dnscrypt-proxy",
    "tags": [
      "DNS",
      "Şifreleme",
      "Gizlilik"
    ],
    "summary": {
      "tr": "DNS sorgularını şifreli DNSCrypt, DoH ve DoT protokolleriyle ileten yerel proxy.",
      "en": "A local proxy that forwards DNS queries over encrypted DNSCrypt, DoH, and DoT protocols."
    },
    "description": {
      "tr": "dnscrypt-proxy; DNS trafiğini şifreleyerek ağ dinleyicilerinin sorguları görmesini engeller, reklam ve zararlı alan adı filtrelemesi uygulayabilir. Yerel 53 portunda çalışarak tüm sisteme hizmet verir.",
      "en": "dnscrypt-proxy encrypts DNS traffic to keep queries hidden from network eavesdroppers and can apply ad and malware filtering. It listens locally on port 53 to serve the whole system."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install dnscrypt-proxy",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install dnscrypt-proxy",
        "hint": "dnf"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://github.com/DNSCrypt/dnscrypt-proxy",
    "usage": {
      "tr": {
        "steps": [
          "dnscrypt-proxy aracını uçbirimde `dnscrypt-proxy -version` komutuyla başlatın.",
          "Komut seçeneklerini `--help` çıktısından inceleyip gereken parametreleri kendi ortamınıza göre uyarlayın."
        ],
        "tips": [
          {
            "cmd": "dnscrypt-proxy -version",
            "desc": "dnscrypt-proxy uygulamasını başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Run the dnscrypt-proxy tool in a terminal with the `dnscrypt-proxy -version` command.",
          "Review the available options with `--help` and adapt the parameters to your own environment."
        ],
        "tips": [
          {
            "cmd": "dnscrypt-proxy -version",
            "desc": "Starts dnscrypt-proxy"
          }
        ]
      }
    }
  },
  {
    "id": "strongswan",
    "categoryId": "privacy",
    "subcategoryId": "network-vpn",
    "name": "strongSwan",
    "license": "GPL-2.0",
    "url": "https://www.strongswan.org/",
    "tags": [
      "IPsec",
      "VPN",
      "IKEv2"
    ],
    "summary": {
      "tr": "IPsec tabanlı site-to-site ve istemci VPN bağlantıları kurmak için açık kaynak çözüm.",
      "en": "An open-source solution for IPsec-based site-to-site and client VPN connections."
    },
    "description": {
      "tr": "strongSwan; IKEv2 ve IPsec protokolleriyle güvenli tüneller kurar, sertifika veya kimlik bilgileriyle kimlik doğrulama yapar. Kurumsal VPN altyapılarında ve mobil istemci bağlantılarında yaygın kullanılır.",
      "en": "strongSwan establishes secure tunnels with IKEv2 and IPsec, authenticating with certificates or credentials. It is widely used in enterprise VPN infrastructure and mobile client connections."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install strongswan",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install strongswan",
        "hint": "dnf"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://www.strongswan.org/",
    "usage": {
      "tr": {
        "steps": [
          "strongSwan aracını uçbirimde `ipsec version` komutuyla başlatın.",
          "Komut seçeneklerini `--help` çıktısından inceleyip gereken parametreleri kendi ortamınıza göre uyarlayın."
        ],
        "tips": [
          {
            "cmd": "ipsec version",
            "desc": "strongSwan uygulamasını başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Run the strongSwan tool in a terminal with the `ipsec version` command.",
          "Review the available options with `--help` and adapt the parameters to your own environment."
        ],
        "tips": [
          {
            "cmd": "ipsec version",
            "desc": "Starts strongSwan"
          }
        ]
      }
    }
  },
  {
    "id": "cryptsetup",
    "categoryId": "privacy",
    "subcategoryId": "encryption-privacy",
    "name": "cryptsetup",
    "license": "GPL-2.0",
    "url": "https://gitlab.com/cryptsetup/cryptsetup",
    "tags": [
      "Disk şifreleme",
      "LUKS",
      "CLI"
    ],
    "summary": {
      "tr": "LUKS tabanlı disk ve bölüm şifreleme işlemlerini yönetmek için temel komut satırı aracı.",
      "en": "The core command-line tool for managing LUKS-based disk and partition encryption."
    },
    "description": {
      "tr": "cryptsetup; LUKS birimleri oluşturur, açar, kapatır ve anahtar yönetimi yapar. Dosya tabanlı şifreli konteynerler ve yedek başlık işlemleri için de kullanılabilir.",
      "en": "cryptsetup creates, opens, and closes LUKS volumes and manages keys. It also handles file-based encrypted containers and header backups."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install cryptsetup",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install cryptsetup",
        "hint": "dnf"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://gitlab.com/cryptsetup/cryptsetup",
    "usage": {
      "tr": {
        "steps": [
          "cryptsetup aracını uçbirimde `cryptsetup --version` komutuyla başlatın.",
          "Komut seçeneklerini `--help` çıktısından inceleyip gereken parametreleri kendi ortamınıza göre uyarlayın."
        ],
        "tips": [
          {
            "cmd": "cryptsetup --version",
            "desc": "cryptsetup uygulamasını başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Run the cryptsetup tool in a terminal with the `cryptsetup --version` command.",
          "Review the available options with `--help` and adapt the parameters to your own environment."
        ],
        "tips": [
          {
            "cmd": "cryptsetup --version",
            "desc": "Starts cryptsetup"
          }
        ]
      }
    }
  },
  {
    "id": "zulucrypt",
    "categoryId": "privacy",
    "subcategoryId": "encryption-privacy",
    "name": "ZuluCrypt",
    "license": "GPL-2.0",
    "url": "https://mhogomchungu.github.io/zuluCrypt/",
    "tags": [
      "Disk şifreleme",
      "LUKS",
      "Arayüz"
    ],
    "summary": {
      "tr": "LUKS, VeraCrypt ve TrueCrypt birimlerini yönetmek için grafik ve komut satırı araçları sunan paket.",
      "en": "A suite offering graphical and command-line tools for managing LUKS, VeraCrypt, and TrueCrypt volumes."
    },
    "description": {
      "tr": "ZuluCrypt; şifreli bölümleri bağlama, oluşturma ve yönetme işlemlerini masaüstünden kolayca yapmanızı sağlar. Farklı şifreleme biçimlerini destekleyen zuluMount ve zuluCrypt araçlarını içerir.",
      "en": "ZuluCrypt makes mounting, creating, and managing encrypted partitions easy from the desktop. It includes zuluMount and zuluCrypt tools supporting several encryption formats."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install zulucrypt-gui",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install zulucrypt-gui",
        "hint": "dnf"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://mhogomchungu.github.io/zuluCrypt/",
    "usage": {
      "tr": {
        "steps": [
          "ZuluCrypt uygulamasını uygulama menüsünden veya `zuluCrypt-gui` komutuyla başlatın.",
          "Ayarları kullanımınıza göre özelleştirin; güncellemeleri paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "zuluCrypt-gui",
            "desc": "ZuluCrypt uygulamasını başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch ZuluCrypt from your application menu or with the `zuluCrypt-gui` command.",
          "Adjust the settings to match your workflow and keep updates coming through your package manager or the in-app updater."
        ],
        "tips": [
          {
            "cmd": "zuluCrypt-gui",
            "desc": "Starts ZuluCrypt"
          }
        ]
      }
    }
  },
  {
    "id": "firejail",
    "categoryId": "privacy",
    "subcategoryId": "encryption-privacy",
    "name": "Firejail",
    "license": "GPL-2.0",
    "url": "https://firejail.wordpress.com/",
    "tags": [
      "Sandbox",
      "İzolasyon",
      "Güvenlik"
    ],
    "summary": {
      "tr": "Uygulamaları dosya sistemi ve ağ erişimi kısıtlanmış sandbox ortamlarında çalıştıran araç.",
      "en": "A tool that runs applications in sandboxed environments with restricted file-system and network access."
    },
    "description": {
      "tr": "Firejail; Linux ad alanları ve seccomp filtreleriyle tarayıcı, ofis veya medya uygulamalarının erişimini sınırlar. Hazır profiller sayesinde tek komutla güvenlik katmanı eklenebilir.",
      "en": "Firejail restricts browser, office, or media applications using Linux namespaces and seccomp filters. Ready-made profiles add a security layer with a single command."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install firejail",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install firejail",
        "hint": "dnf"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://firejail.wordpress.com/",
    "usage": {
      "tr": {
        "steps": [
          "Firejail aracını uçbirimde `firejail --version` komutuyla başlatın.",
          "Komut seçeneklerini `--help` çıktısından inceleyip gereken parametreleri kendi ortamınıza göre uyarlayın."
        ],
        "tips": [
          {
            "cmd": "firejail --version",
            "desc": "Firejail uygulamasını başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Run the Firejail tool in a terminal with the `firejail --version` command.",
          "Review the available options with `--help` and adapt the parameters to your own environment."
        ],
        "tips": [
          {
            "cmd": "firejail --version",
            "desc": "Starts Firejail"
          }
        ]
      }
    }
  },
  {
    "id": "bubblewrap",
    "categoryId": "privacy",
    "subcategoryId": "encryption-privacy",
    "name": "Bubblewrap",
    "license": "LGPL-2.1",
    "url": "https://github.com/containers/bubblewrap",
    "tags": [
      "Sandbox",
      "Flatpak",
      "İzolasyon"
    ],
    "summary": {
      "tr": "Flatpak'in de kullandığı, ayrıcalıksız kullanıcı ad alanlarıyla hafif sandbox oluşturan araç.",
      "en": "A lightweight sandboxing tool using unprivileged user namespaces, also used by Flatpak."
    },
    "description": {
      "tr": "Bubblewrap; dosya sistemi görünümünü ve yetenekleri kısıtlayarak uygulamaları izole eder. Setuid gerektirmeyen yapısıyla güvenlik araştırmacıları ve masaüstü uygulamaları tarafından kullanılır.",
      "en": "Bubblewrap isolates applications by restricting the file-system view and capabilities. Its setuid-free design is used by security researchers and desktop applications."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install bubblewrap",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install bubblewrap",
        "hint": "dnf"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://github.com/containers/bubblewrap",
    "usage": {
      "tr": {
        "steps": [
          "Bubblewrap aracını uçbirimde `bwrap --version` komutuyla başlatın.",
          "Komut seçeneklerini `--help` çıktısından inceleyip gereken parametreleri kendi ortamınıza göre uyarlayın."
        ],
        "tips": [
          {
            "cmd": "bwrap --version",
            "desc": "Bubblewrap uygulamasını başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Run the Bubblewrap tool in a terminal with the `bwrap --version` command.",
          "Review the available options with `--help` and adapt the parameters to your own environment."
        ],
        "tips": [
          {
            "cmd": "bwrap --version",
            "desc": "Starts Bubblewrap"
          }
        ]
      }
    }
  },
  {
    "id": "wipe",
    "categoryId": "privacy",
    "subcategoryId": "encryption-privacy",
    "name": "wipe",
    "license": "GPL-2.0",
    "url": "https://github.com/berke/wipe",
    "tags": [
      "Güvenli silme",
      "Dosya",
      "CLI"
    ],
    "summary": {
      "tr": "Dosyaların içeriğini birden fazla geçişle üzerine yazarak güvenli biçimde silmek için araç.",
      "en": "A tool for securely deleting files by overwriting their contents multiple times."
    },
    "description": {
      "tr": "wipe; dosya ve dizinleri birçok kez rastgele veriyle üzerine yazar, sembolik bağlantıları ve özel dosyaları güvenle işler. Hassas belgeleri bırakmadan önce kalıntı riskini azaltır.",
      "en": "wipe overwrites files and directories with random data multiple times and handles symlinks and special files safely. It reduces residue risk before disposing of sensitive documents."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install wipe",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install wipe",
        "hint": "dnf"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://github.com/berke/wipe",
    "usage": {
      "tr": {
        "steps": [
          "wipe aracını uçbirimde `wipe -h` komutuyla başlatın.",
          "Komut seçeneklerini `--help` çıktısından inceleyip gereken parametreleri kendi ortamınıza göre uyarlayın."
        ],
        "tips": [
          {
            "cmd": "wipe -h",
            "desc": "wipe uygulamasını başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Run the wipe tool in a terminal with the `wipe -h` command.",
          "Review the available options with `--help` and adapt the parameters to your own environment."
        ],
        "tips": [
          {
            "cmd": "wipe -h",
            "desc": "Starts wipe"
          }
        ]
      }
    }
  },
  {
    "id": "lynis",
    "categoryId": "privacy",
    "subcategoryId": "encryption-privacy",
    "name": "Lynis",
    "license": "GPL-3.0",
    "url": "https://cisofy.com/lynis/",
    "tags": [
      "Denetim",
      "Sıkılaştırma",
      "Güvenlik"
    ],
    "summary": {
      "tr": "Linux sistemlerinin güvenlik durumunu denetleyip sıkılaştırma önerileri sunan araç.",
      "en": "A tool that audits Linux system security and provides hardening recommendations."
    },
    "description": {
      "tr": "Lynis; çekirdek ayarları, servisler, kullanıcı izinleri, güncelleme durumu ve yapılandırma dosyalarını kontrol ederek ayrıntılı bir rapor üretir. Sunucu ve masaüstlerinde düzenli güvenlik denetimi için kullanılır.",
      "en": "Lynis checks kernel settings, services, user permissions, update status, and configuration files to produce a detailed report. It is used for regular security audits on servers and desktops."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install lynis",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install lynis",
        "hint": "dnf"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://cisofy.com/lynis/",
    "usage": {
      "tr": {
        "steps": [
          "Lynis aracını uçbirimde `lynis --version` komutuyla başlatın.",
          "Komut seçeneklerini `--help` çıktısından inceleyip gereken parametreleri kendi ortamınıza göre uyarlayın."
        ],
        "tips": [
          {
            "cmd": "lynis --version",
            "desc": "Lynis uygulamasını başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Run the Lynis tool in a terminal with the `lynis --version` command.",
          "Review the available options with `--help` and adapt the parameters to your own environment."
        ],
        "tips": [
          {
            "cmd": "lynis --version",
            "desc": "Starts Lynis"
          }
        ]
      }
    }
  },
  {
    "id": "rkhunter",
    "categoryId": "privacy",
    "subcategoryId": "encryption-privacy",
    "name": "Rootkit Hunter",
    "license": "GPL-2.0",
    "url": "http://rkhunter.sourceforge.net/",
    "tags": [
      "Rootkit",
      "Tarama",
      "Güvenlik"
    ],
    "summary": {
      "tr": "Sistemde rootkit, arka kapı ve şüpheli ikili dosyaları arayan güvenlik tarayıcısı.",
      "en": "A security scanner that searches for rootkits, backdoors, and suspicious binaries on the system."
    },
    "description": {
      "tr": "rkhunter; kritik dosyaların özetlerini karşılaştırır, kötü amaçlı yazılım imzalarını arar ve yetkisiz değişiklikleri raporlar. Günlük taramalar için zamanlayıcıyla birlikte çalıştırılabilir.",
      "en": "rkhunter compares hashes of critical files, checks for malware signatures, and reports unauthorised changes. It can be scheduled for regular scans."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install rkhunter",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install rkhunter",
        "hint": "dnf"
      }
    ],
    "type": "CLI",
    "docsUrl": "http://rkhunter.sourceforge.net/",
    "usage": {
      "tr": {
        "steps": [
          "Rootkit Hunter aracını uçbirimde `rkhunter --version` komutuyla başlatın.",
          "Komut seçeneklerini `--help` çıktısından inceleyip gereken parametreleri kendi ortamınıza göre uyarlayın."
        ],
        "tips": [
          {
            "cmd": "rkhunter --version",
            "desc": "Rootkit Hunter uygulamasını başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Run the Rootkit Hunter tool in a terminal with the `rkhunter --version` command.",
          "Review the available options with `--help` and adapt the parameters to your own environment."
        ],
        "tips": [
          {
            "cmd": "rkhunter --version",
            "desc": "Starts Rootkit Hunter"
          }
        ]
      }
    }
  },
  {
    "id": "chkrootkit",
    "categoryId": "privacy",
    "subcategoryId": "encryption-privacy",
    "name": "chkrootkit",
    "license": "GPL-2.0",
    "url": "http://www.chkrootkit.org/",
    "tags": [
      "Rootkit",
      "Tarama",
      "CLI"
    ],
    "summary": {
      "tr": "Yerel sistemi bilinen rootkit izlerine karşı taramak için klasik komut satırı aracı.",
      "en": "A classic command-line tool for scanning the local system for known rootkit traces."
    },
    "description": {
      "tr": "chkrootkit; sistem ikililerini, günlük dosyalarını ve ağ arayüzlerini bilinen rootkit kalıplarına karşı inceler. Sonuçları ayrıntılı biçimde raporlayarak şüpheli durumları işaret eder.",
      "en": "chkrootkit inspects system binaries, log files, and network interfaces for known rootkit patterns. It reports findings in detail and flags suspicious conditions."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install chkrootkit",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install chkrootkit",
        "hint": "dnf"
      }
    ],
    "type": "CLI",
    "docsUrl": "http://www.chkrootkit.org/",
    "usage": {
      "tr": {
        "steps": [
          "chkrootkit aracını uçbirimde `chkrootkit -V` komutuyla başlatın.",
          "Komut seçeneklerini `--help` çıktısından inceleyip gereken parametreleri kendi ortamınıza göre uyarlayın."
        ],
        "tips": [
          {
            "cmd": "chkrootkit -V",
            "desc": "chkrootkit uygulamasını başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Run the chkrootkit tool in a terminal with the `chkrootkit -V` command.",
          "Review the available options with `--help` and adapt the parameters to your own environment."
        ],
        "tips": [
          {
            "cmd": "chkrootkit -V",
            "desc": "Starts chkrootkit"
          }
        ]
      }
    }
  }
]);

window.LP.data.addApps([
  {
    "id": "proton-pass",
    "categoryId": "privacy",
    "subcategoryId": "passwords",
    "name": "Proton Pass",
    "license": "GPL-3.0",
    "url": "https://proton.me/pass",
    "tags": [
      "Parola yöneticisi",
      "Geçiş anahtarı",
      "Gizlilik"
    ],
    "summary": {
      "tr": "Parolaları, geçiş anahtarlarını ve hassas bilgileri uçtan uca şifreleyen Proton'un açık kaynak parola yöneticisi.",
      "en": "Proton's open-source password manager with end-to-end encryption for passwords, passkeys and sensitive data."
    },
    "description": {
      "tr": "Proton Pass; parola kasası, geçiş anahtarı desteği, e-posta takma adları ve güvenli paylaşım özelliklerini tek uygulamada toplar. Masaüstü istemcisi tarayıcı eklentileriyle birlikte çalışır.",
      "en": "Proton Pass combines a password vault, passkey support, email aliases and secure sharing in one app. The desktop client works together with browser extensions."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub me.proton.Pass",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://proton.me/support/pass",
    "usage": {
      "tr": {
        "steps": [
          "Proton hesabınızla giriş yapıp kasanızı açın.",
          "Tarayıcı eklentisini ekleyerek otomatik doldurmayı etkinleştirin."
        ],
        "tips": [
          {
            "cmd": "flatpak run me.proton.Pass",
            "desc": "Proton Pass masaüstü uygulamasını başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Sign in with your Proton account and unlock your vault.",
          "Install the browser extension to enable autofill."
        ],
        "tips": [
          {
            "cmd": "flatpak run me.proton.Pass",
            "desc": "Starts the Proton Pass desktop app"
          }
        ]
      }
    }
  },
  {
    "id": "tor",
    "categoryId": "privacy",
    "subcategoryId": "encryption-privacy",
    "name": "Tor",
    "license": "BSD-3-Clause",
    "url": "https://www.torproject.org/",
    "tags": [
      "Anonimlik",
      "SOCKS",
      "Ağ"
    ],
    "summary": {
      "tr": "Trafiği Tor ağı üzerinden yönlendirerek anonim ve sansürsüz bağlantı sağlayan istemci.",
      "en": "A client that routes traffic through the Tor network for anonymous and censorship-resistant connections."
    },
    "description": {
      "tr": "Tor istemcisi, yerel bir SOCKS proxy sunarak uygulamaların trafiğini şifreli röleler üzerinden geçirir. Gizlilik ve sansür aşma amacıyla kullanılan açık kaynak anonimlik ağıdır.",
      "en": "The Tor client exposes a local SOCKS proxy and sends application traffic through encrypted relays. It is the open-source anonymity network used for privacy and circumvention."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install tor",
        "hint": "apt"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://community.torproject.org/",
    "usage": {
      "tr": {
        "steps": [
          "`sudo systemctl enable --now tor` komutuyla servisi başlatın.",
          "Uygulamaları `socks5h://127.0.0.1:9050` adresini kullanacak şekilde yapılandırın."
        ],
        "tips": [
          {
            "cmd": "systemctl status tor",
            "desc": "Servis durumunu gösterir"
          }
        ]
      },
      "en": {
        "steps": [
          "Start the service with `sudo systemctl enable --now tor`.",
          "Configure applications to use `socks5h://127.0.0.1:9050`."
        ],
        "tips": [
          {
            "cmd": "systemctl status tor",
            "desc": "Show service status"
          }
        ]
      }
    }
  },
  {
    "id": "opensnitch",
    "categoryId": "privacy",
    "subcategoryId": "network-vpn",
    "name": "OpenSnitch",
    "license": "GPL-3.0-only",
    "url": "https://github.com/evilsocket/opensnitch",
    "tags": [
      "Uygulama güvenlik duvarı",
      "Bağlantı izleme",
      "Güvenlik"
    ],
    "summary": {
      "tr": "Hangi uygulamanın hangi adrese bağlandığını gösteren ve kural yazmanızı sağlayan etkileşimli güvenlik duvarı.",
      "en": "An interactive application firewall that shows which app connects where and lets you write rules."
    },
    "description": {
      "tr": "OpenSnitch, her giden ağ bağlantısını uygulama bazında izler ve izin veya engelleme ister. Kullanıcılar bağlantıları kalıcı kurallara kaydedebilir ve etkinliği arayüzden takip edebilir.",
      "en": "OpenSnitch monitors every outgoing connection per application and asks you to allow or deny it. You can save decisions as persistent rules and track activity from the interface."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install opensnitch",
        "hint": "apt"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://github.com/evilsocket/opensnitch/wiki",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı kurduktan sonra oturumu kapatıp açarak arka plan servisinin etkinleşmesini sağlayın.",
          "Her yeni bağlantıda açılan pencerede erişime izin verin veya engelleyin."
        ],
        "tips": [
          {
            "cmd": "sudo systemctl status opensnitchd",
            "desc": "Arka plan servisinin durumunu gösterir"
          }
        ]
      },
      "en": {
        "steps": [
          "After installing, log out and back in so the background service becomes active.",
          "Allow or deny access in the prompt shown for each new connection."
        ],
        "tips": [
          {
            "cmd": "sudo systemctl status opensnitchd",
            "desc": "Show the status of the background service"
          }
        ]
      }
    }
  },
  {
    "id": "metadata-cleaner",
    "categoryId": "privacy",
    "subcategoryId": "encryption-privacy",
    "name": "Metadata Cleaner",
    "license": "GPL-3.0-or-later",
    "url": "https://metadatacleaner.romainvigier.fr/",
    "tags": [
      "Meta veri",
      "EXIF",
      "Gizlilik"
    ],
    "summary": {
      "tr": "Paylaşmadan önce dosyalardaki gizli meta verileri kaldıran grafik araç.",
      "en": "A graphical tool that removes hidden metadata from files before you share them."
    },
    "description": {
      "tr": "Metadata Cleaner, görsel, belge ve ses dosyalarındaki yazar, konum ve cihaz bilgisi gibi meta verileri MAT2 motoruyla temizler. Toplu işlem ve sürükle-bırak destekler.",
      "en": "Metadata Cleaner uses the MAT2 engine to strip author, location and device information from images, documents and audio files. It supports batch processing and drag and drop."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install metadata-cleaner",
        "hint": "apt"
      },
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub fr.romainvigier.MetadataCleaner",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://gitlab.com/rmnvgr/metadata-cleaner",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı açın ve temizlemek istediğiniz dosyaları pencereye sürükleyin.",
          "Dosya türüne göre kaldırılacak meta verileri seçip temizleme işlemini başlatın."
        ],
        "tips": [
          {
            "cmd": "metadata-cleaner",
            "desc": "Uygulamayı terminalden başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Open the app and drag the files you want to clean into the window.",
          "Choose which metadata to remove for each file type and start cleaning."
        ],
        "tips": [
          {
            "cmd": "metadata-cleaner",
            "desc": "Launch the app from a terminal"
          }
        ]
      }
    }
  },
  {
    "id": "picocrypt",
    "categoryId": "privacy",
    "subcategoryId": "encryption-privacy",
    "name": "Picocrypt",
    "license": "GPL-3.0",
    "url": "https://github.com/Picocrypt/Picocrypt",
    "tags": [
      "Şifreleme",
      "Dosya",
      "AES"
    ],
    "summary": {
      "tr": "Basit arayüzlü, güçlü ve denetlenebilir dosya şifreleme aracı.",
      "en": "A simple, strong and auditable file encryption tool."
    },
    "description": {
      "tr": "Picocrypt, dosya ve klasörleri XChaCha20 veya AES-256 ile şifreleyip parola korumalı kaplara dönüştürür. Şifreli kapları dilimleyerek yedekleme ve paylaşım için uygundur.",
      "en": "Picocrypt encrypts files and folders with XChaCha20 or AES-256 into password-protected volumes. It can split encrypted volumes for backup and sharing."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub io.github.picocrypt.Picocrypt",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://github.com/Picocrypt/Picocrypt",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı açıp şifrelenecek dosya veya klasörü seçin.",
          "Parolayı girin, şifreleme algoritmasını belirleyip işlemi başlatın."
        ],
        "tips": [
          {
            "cmd": "flatpak run io.github.picocrypt.Picocrypt",
            "desc": "Uygulamayı başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Open the app and choose the file or folder to encrypt.",
          "Enter a password, choose the encryption algorithm and start the operation."
        ],
        "tips": [
          {
            "cmd": "flatpak run io.github.picocrypt.Picocrypt",
            "desc": "Launch the app"
          }
        ]
      }
    }
  },
  {
    "id": "ente-auth",
    "categoryId": "privacy",
    "subcategoryId": "passwords",
    "name": "Ente Auth",
    "license": "AGPL-3.0-only",
    "url": "https://ente.com/auth",
    "tags": [
      "2FA",
      "TOTP",
      "Kimlik doğrulama"
    ],
    "summary": {
      "tr": "Uçtan uca şifreli yedekleme ve çok cihaz eşitleme sunan açık kaynak iki adımlı doğrulama uygulaması.",
      "en": "An open-source two-factor authenticator with end-to-end encrypted backup and multi-device sync."
    },
    "description": {
      "tr": "Ente Auth, TOTP kodlarını güvenli biçimde saklar ve isteğe bağlı olarak uçtan uca şifreli eşitleme ile cihazlar arasında taşır. Kodları dışa aktarma ve yedekleme seçenekleri sunar.",
      "en": "Ente Auth stores TOTP codes securely and optionally syncs them across devices with end-to-end encryption. It offers export and backup options for your tokens."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub io.ente.auth",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://ente.com/auth",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı açın ve hesap oluşturarak veya yerel kullanım seçerek başlayın.",
          "Hizmetlerin QR kodunu taratın ya da gizli anahtarı girerek doğrulayıcıyı ekleyin."
        ],
        "tips": [
          {
            "cmd": "flatpak run io.ente.auth",
            "desc": "Uygulamayı başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Open the app and start by creating an account or using it locally.",
          "Scan a service's QR code or enter its secret key to add an authenticator."
        ],
        "tips": [
          {
            "cmd": "flatpak run io.ente.auth",
            "desc": "Launch the app"
          }
        ]
      }
    }
  },
  {
    "id": "netbird",
    "categoryId": "privacy",
    "subcategoryId": "network-vpn",
    "name": "NetBird",
    "license": "BSD-3-Clause",
    "url": "https://netbird.io/",
    "tags": [
      "Mesh VPN",
      "WireGuard",
      "Uzak erişim"
    ],
    "summary": {
      "tr": "Cihaz ve sunucuları tek bir özel ağda birleştiren WireGuard tabanlı mesh VPN platformu.",
      "en": "A WireGuard-based mesh VPN platform that connects devices and servers in one private network."
    },
    "description": {
      "tr": "NetBird, WireGuard üzerine kurulu kendi kendini yöneten bir mesh ağ oluşturur. Cihazlar arasında doğrudan şifreli bağlantı sağlar ve erişim politikalarıyla yönetilir.",
      "en": "NetBird builds a self-hosted mesh network on top of WireGuard. It enables direct encrypted connections between peers and is managed through access policies."
    },
    "install": [
      {
        "label": "Kurulum betiği",
        "cmd": "curl -fsSL https://pkgs.netbird.io/install.sh | sh",
        "hint": "script"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://docs.netbird.io/",
    "usage": {
      "tr": {
        "steps": [
          "Kurulumdan sonra `sudo netbird up` komutuyla cihazı ağa katın.",
          "Tarayıcıda açılan bağlantı akışıyla cihazı hesabınıza kaydedin."
        ],
        "tips": [
          {
            "cmd": "netbird status",
            "desc": "Bağlantı durumunu gösterir"
          }
        ]
      },
      "en": {
        "steps": [
          "After installation, join the network with `sudo netbird up`.",
          "Register the device with your account through the browser flow that opens."
        ],
        "tips": [
          {
            "cmd": "netbird status",
            "desc": "Show connection status"
          }
        ]
      }
    }
  },
  {
    "id": "usbguard",
    "categoryId": "privacy",
    "subcategoryId": "encryption-privacy",
    "name": "USBGuard",
    "license": "GPL-2.0-or-later",
    "url": "https://usbguard.github.io/",
    "tags": [
      "USB",
      "Erişim denetimi",
      "Güvenlik"
    ],
    "summary": {
      "tr": "Yetkisiz USB cihazlarının sisteme erişimini engelleyen cihaz yetkilendirme çatısı.",
      "en": "A device authorisation framework that blocks unauthorised USB devices from accessing the system."
    },
    "description": {
      "tr": "USBGuard, bağlı USB aygıtlarını tanımlayıp kurallara göre izin verir veya engeller. BadUSB ve fiziksel erişim saldırılarına karşı ek koruma katmanı sağlar.",
      "en": "USBGuard identifies attached USB devices and allows or blocks them according to rules. It adds a protection layer against BadUSB and physical-access attacks."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install usbguard",
        "hint": "apt"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://usbguard.github.io/documentation/",
    "usage": {
      "tr": {
        "steps": [
          "Kurulumdan sonra `sudo usbguard list-rules` komutuyla geçerli kuralları inceleyin.",
          "`sudo usbguard generate-policy` çıktısını kural dosyanıza ekleyerek beyaz liste oluşturun."
        ],
        "tips": [
          {
            "cmd": "sudo usbguard list-devices",
            "desc": "Bağlı USB aygıtlarını listeler"
          }
        ]
      },
      "en": {
        "steps": [
          "After installation, inspect current rules with `sudo usbguard list-rules`.",
          "Add the output of `sudo usbguard generate-policy` to your rules to create an allowlist."
        ],
        "tips": [
          {
            "cmd": "sudo usbguard list-devices",
            "desc": "List attached USB devices"
          }
        ]
      }
    }
  },
  {
    "id": "spectre-meltdown-checker",
    "categoryId": "privacy",
    "subcategoryId": "encryption-privacy",
    "name": "Spectre & Meltdown Checker",
    "license": "GPL-3.0-only",
    "url": "https://github.com/speed47/spectre-meltdown-checker",
    "tags": [
      "Güvenlik",
      "CPU",
      "Denetim"
    ],
    "summary": {
      "tr": "İşlemcinin Spectre ve Meltdown gibi donanım açıklarına karşı durumunu denetleyen betik.",
      "en": "A script that checks whether your processor is protected against Spectre, Meltdown and similar flaws."
    },
    "description": {
      "tr": "Bu araç, çekirdek ve CPU mikrokodunun Spectre, Meltdown ve türevlerine karşı alınan önlemleri denetler. Çıktıda her açık için savunma durumunu açıklar.",
      "en": "This tool checks the kernel and CPU microcode mitigations for Spectre, Meltdown and their variants. Its report explains the protection status for each flaw."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install spectre-meltdown-checker",
        "hint": "apt"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://github.com/speed47/spectre-meltdown-checker",
    "usage": {
      "tr": {
        "steps": [
          "`sudo spectre-meltdown-checker` komutunu çalıştırın.",
          "Raporu inceleyip önerilen çekirdek veya mikrokod güncellemelerini uygulayın."
        ],
        "tips": [
          {
            "cmd": "spectre-meltdown-checker --version",
            "desc": "Sürümü gösterir"
          }
        ]
      },
      "en": {
        "steps": [
          "Run `sudo spectre-meltdown-checker`.",
          "Review the report and apply the recommended kernel or microcode updates."
        ],
        "tips": [
          {
            "cmd": "spectre-meltdown-checker --version",
            "desc": "Show the version"
          }
        ]
      }
    }
  },
  {
    "id": "key-rack",
    "categoryId": "privacy",
    "subcategoryId": "passwords",
    "name": "Key Rack",
    "icon": "app.drey.KeyRack",
    "license": "GPL-3.0",
    "url": "https://gitlab.gnome.org/World/key-rack",
    "tags": [
      "Gizlilik ve Güvenlik",
      "Parola Yöneticileri",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Parolaları görüntüle ve düzenle",
      "en": "View and edit passwords"
    },
    "description": {
      "tr": "Key Rack, uygulamalarca depolanan parolalar ya da jetonlar gibi gizleri görüntülemenizi, oluşturmanızı ve düzenlemenizi sağlar. Hem Flatpak gizlerini hem de sistem geneli anahtarlıklarını destekler.",
      "en": "Key Rack allows you to view, create and edit secrets, such as passwords or tokens, stored by apps. It supports both Flatpak secrets and system-wide keyrings."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub app.drey.KeyRack",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://gitlab.gnome.org/World/key-rack/",
    "usage": {
      "tr": {
        "steps": [
          "Key Rack uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run app.drey.KeyRack",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update app.drey.KeyRack",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Key Rack from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run app.drey.KeyRack",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update app.drey.KeyRack",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "authenticator",
    "categoryId": "privacy",
    "subcategoryId": "passwords",
    "name": "Authenticator",
    "icon": "com.belmoussaoui.Authenticator",
    "license": "GPL-3.0-or-later",
    "url": "https://gitlab.gnome.org/World/Authenticator",
    "tags": [
      "Gizlilik ve Güvenlik",
      "Parola Yöneticileri",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "İki aşamalı kodlar oluştur",
      "en": "Generate two-factor codes"
    },
    "description": {
      "tr": "İki Aşamalı Kimlik Doğrulama Kodları oluşturmak için basit bir uygulama. Özellikler: Zaman temelli/Sayaç Temelli/Akış yöntemleri desteği SHA-1/SHA-256/SHA-512 algoritmalarını destekler Kamera kullanarak veya ekran görüntüsünden QR kod tarayıcı Uygulamayı parolayla kilitle Mükemmel kullanıcı arayüzü GNOME Kabuk arama sağlayıcısı FreeOTP+, Aegis (şifreli / düz metin) ve andOTP, Google Authenticator gibi bilinen uygulamalardan Yedekle/Geri Yükle",
      "en": "Simple application for generating Two-Factor Authentication Codes. Features: Time-based/Counter-based/Steam methods support SHA-1/SHA-256/SHA-512 algorithms support QR code scanner using a camera or from a screenshot Lock the application with a password Beautiful UI GNOME Shell search provider Backup/Restore from/into known applications like FreeOTP+, Aegis (encrypted / plain-text), andOTP, Google Authenticator"
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub com.belmoussaoui.Authenticator",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://gitlab.gnome.org/World/Authenticator",
    "usage": {
      "tr": {
        "steps": [
          "Authenticator uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run com.belmoussaoui.Authenticator",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update com.belmoussaoui.Authenticator",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Authenticator from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run com.belmoussaoui.Authenticator",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update com.belmoussaoui.Authenticator",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "haguichi",
    "categoryId": "privacy",
    "subcategoryId": "network-vpn",
    "name": "Haguichi",
    "icon": "com.github.ztefn.haguichi",
    "license": "GPL-3.0-or-later",
    "url": "https://haguichi.net",
    "tags": [
      "Gizlilik ve Güvenlik",
      "Güvenlik Duvarı ve VPN",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Hamachi ağlarınızı yönetin",
      "en": "Manage your Hamachi networks"
    },
    "description": {
      "tr": "Haguichi, Hamachi ağlarına katılmayı, oluşturmayı ve yönetmeyi kolaylaştırır. Özellikler: Aranabilir, sıralanabilir ve daraltılabilir ağ listesi Ayrıntılara ve eylemlere kolay erişim için kenar çubuğu Birincil eylemlere hızlı erişim için gösterge desteği Ağ olaylarından haberdar olmak için masaüstü bildirimleri Tamamen özelleştirilebilen komutlar Hamachi yapılandırma klasörünüzün yedeklenmesi ve geri yüklenmesi <em>Lütfen dikkat: Kullanmak için sisteme Hamachiʼnin kurulması gerekir.</em>",
      "en": "Haguichi makes it a breeze to join, create and administer Hamachi networks. Features: Searchable, sortable and collapsible network list Sidebar for easy access to details and actions Indicator support for quick access to primary actions Desktop notifications to stay up to date of network events Commands that can be completely customized Backup and restore of your Hamachi configuration folder Please note: Requires installation of Hamachi on the system in order to use."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub com.github.ztefn.haguichi",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://haguichi.net/tips-and-tricks/",
    "usage": {
      "tr": {
        "steps": [
          "Haguichi uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run com.github.ztefn.haguichi",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update com.github.ztefn.haguichi",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Haguichi from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run com.github.ztefn.haguichi",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update com.github.ztefn.haguichi",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "carburetor",
    "categoryId": "privacy",
    "subcategoryId": "network-vpn",
    "name": "Carburetor",
    "icon": "io.frama.tractor.carburetor",
    "license": "GPL-3.0-or-later",
    "url": "https://tractor.frama.io/carburetor",
    "tags": [
      "Gizlilik ve Güvenlik",
      "Güvenlik Duvarı ve VPN",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Gizli şekilde gezinin",
      "en": "Browse anonymously"
    },
    "description": {
      "tr": "Telefonlarınızda ve bilgisayarlarınızda Carburetor ile gizli gezinmeyi keşfedin. GNOME için özel olarak tasarlanan bu ürün, çevrim içi maceralar için TOR tarafından desteklenen gizli süper kahramanınızdır. Carburetor, IP adresinizi gizleyen yerel bir TOR vekili sağlayarak internet hareketlerinizin şifreli, gizli ve izlenemez kalmasını sağlar. Artık sistem dosyalarıyla ellerinizi kirletmeyin - yalnızca uygulamaya dokunun, çevrim içi dünyanızı güvenli ve gizli tutun. İsterseniz ayarları özelleştirin, ancak yapmak zorunda değilsiniz. Carburetor Özgür Yazılımdır ve denetimi size verir.",
      "en": "Discover anonymous browsing with Carburetor on your phones and computers. Tailored for GNOME, it's your hidden superhero for online adventures, powered by TOR. Carburetor provides a local TOR proxy that hides your IP, ensuring your Internet activities remain encrypted, anonymized, and untraceable. Don't get your hands dirty with system files anymore – just tap into the app, keeping your online world safe and private. Customize settings if you want, but you don't have to. Carburetor is Free Software and puts you in control. No worries, just enjoy your anonymous browsing!"
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub io.frama.tractor.carburetor",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://framagit.org/tractor/carburetor",
    "usage": {
      "tr": {
        "steps": [
          "Carburetor uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run io.frama.tractor.carburetor",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update io.frama.tractor.carburetor",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Carburetor from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run io.frama.tractor.carburetor",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update io.frama.tractor.carburetor",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "vaults",
    "categoryId": "privacy",
    "subcategoryId": "encryption-privacy",
    "name": "Vaults",
    "icon": "io.github.mpobaschnig.Vaults",
    "license": "GPL-3.0+",
    "url": "https://github.com/mpobaschnig/vaults",
    "tags": [
      "Gizlilik ve Güvenlik",
      "Şifreleme ve Gizlilik",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Önemli dosyaları kasada ve güvende tutun",
      "en": "Keep important files safe"
    },
    "description": {
      "tr": "Vaults, dosyaları güvenle depolayabileceğiniz şifreli kasalar oluşturmanızı sağlar. Şifreleme için gocryptfs ve CryFS kullanır.",
      "en": "Vaults lets you create encrypted vaults in which you can safely store files. It uses gocryptfs and CryFS for encryption."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub io.github.mpobaschnig.Vaults",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://github.com/mpobaschnig/vaults",
    "usage": {
      "tr": {
        "steps": [
          "Vaults uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run io.github.mpobaschnig.Vaults",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update io.github.mpobaschnig.Vaults",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Vaults from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run io.github.mpobaschnig.Vaults",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update io.github.mpobaschnig.Vaults",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "keycord",
    "categoryId": "privacy",
    "subcategoryId": "passwords",
    "name": "Keycord",
    "icon": "io.github.noobping.keycord",
    "license": "GPL-3.0-only",
    "url": "https://github.com/noobping/keycord",
    "tags": [
      "Gizlilik ve Güvenlik",
      "Parola Yöneticileri",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Parola depolarına göz atın ve onları düzenleyin",
      "en": "Browse and edit password stores"
    },
    "description": {
      "tr": "Keycord, standart pass düzenini kullanan parola klasörleri için uyarlanabilir bir grafik istemcidir. Var olan depolar diskte olağan pass depoları olarak kalır; böylece pass ve diğer uyumlu araçlarla çalışmayı sürdürür.",
      "en": "Keycord is an adaptive graphical client for password folders that use the standard pass layout. Existing stores remain normal pass stores on disk, so they keep working with pass and other compatible tools."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub io.github.noobping.keycord",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://github.com/noobping/keycord",
    "usage": {
      "tr": {
        "steps": [
          "Keycord uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run io.github.noobping.keycord",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update io.github.noobping.keycord",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Keycord from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run io.github.noobping.keycord",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update io.github.noobping.keycord",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "keepsecret",
    "categoryId": "privacy",
    "subcategoryId": "passwords",
    "name": "KeepSecret",
    "icon": "org.kde.keepsecret",
    "license": "GPL-2.0-or-later",
    "url": "https://apps.kde.org/keepsecret/",
    "tags": [
      "Gizlilik ve Güvenlik",
      "Parola Yöneticileri",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Parolaları yönetin",
      "en": "Manage passwords"
    },
    "description": {
      "tr": "Hem masaüstü hem de taşınabilir platformlarda çalışması için uygun; parolalar oluşturmak ve onları düzenlemek, görüntülemek ve silmek için bir parola yöneticisi. KeepasXC, Gnome Keyring, oo7 veya “Secret Service” sistemiyle uyumlu herhangi bir parola arka ucuyla çalışabilir.",
      "en": "Password manager for viewing, editing, creating, or deleting passwords, suitable for both desktop and mobile platforms. Works with KeepassXC, KWallet, Gnome Keyring, oo7, and any other password backend that's compatible with the Secret Service system."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.kde.keepsecret",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://invent.kde.org/utilities/keepsecret",
    "usage": {
      "tr": {
        "steps": [
          "KeepSecret uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.kde.keepsecret",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update org.kde.keepsecret",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch KeepSecret from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.kde.keepsecret",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update org.kde.keepsecret",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "outline",
    "categoryId": "privacy",
    "subcategoryId": "network-vpn",
    "name": "Outline",
    "icon": "org.getoutline.OutlineClient",
    "license": "Apache-2.0",
    "url": "https://www.getoutline.org/",
    "tags": [
      "Gizlilik ve Güvenlik",
      "Güvenlik Duvarı ve VPN",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Sansüre ve engellere karşı açık kaynak VPN istemcisi.",
      "en": "Access to the free and open Internet"
    },
    "description": {
      "tr": "Sansüre ve engellere karşı açık kaynak VPN istemcisi. Bu açık kaynak uygulama Linux masaüstünde Flatpak üzerinden kolayca kurulabilir.",
      "en": "The Outline app allows users with access keys to connect to the Outline server and the open web through their connected devices. Connect to your server using your unique access key, generated by the Outline Manager. Since it’s primary function is to encrypt your device’s internet traffic, you must have an access key from an Outline server administrator in order to use it effectively. This access key contains an encryption code or password that allows your device to communicate with the Outline server."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.getoutline.OutlineClient",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://support.getoutline.org",
    "usage": {
      "tr": {
        "steps": [
          "Outline uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.getoutline.OutlineClient",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update org.getoutline.OutlineClient",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Outline from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run org.getoutline.OutlineClient",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update org.getoutline.OutlineClient",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "proton-authenticator",
    "categoryId": "privacy",
    "subcategoryId": "passwords",
    "name": "Proton Authenticator",
    "icon": "me.proton.Authenticator",
    "license": "GPL-3.0-only",
    "url": "https://proton.me/authenticator",
    "tags": [
      "Gizlilik ve Güvenlik",
      "Parola Yöneticileri",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Proton'un uçtan uca şifreli iki adımlı doğrulama kod yöneticisi.",
      "en": "End-to-end encrypted 2FA code manager by Proton"
    },
    "description": {
      "tr": "Proton'un uçtan uca şifreli iki adımlı doğrulama kod yöneticisi. Bu açık kaynak uygulama Linux masaüstünde Flatpak üzerinden kolayca kurulabilir.",
      "en": "Proton Authenticator is a free and open-source two-factor authentication (2FA) app from Proton, the company behind Proton Mail and Proton VPN. Features include: End-to-end encrypted 2FA code storage and sync across devices Automatic backup of your 2FA codes to your Proton account Supports TOTP (time-based one-time passwords) Works offline -- generates codes without an internet connection Import tokens from other authenticator apps Compatible with any website or service that supports 2FA A free Proton account is required to use the sync and backup features."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub me.proton.Authenticator",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://proton.me/support/authenticator",
    "usage": {
      "tr": {
        "steps": [
          "Proton Authenticator uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run me.proton.Authenticator",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update me.proton.Authenticator",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Proton Authenticator from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run me.proton.Authenticator",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update me.proton.Authenticator",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  },
  {
    "id": "fail2ban",
    "categoryId": "privacy",
    "subcategoryId": "network-vpn",
    "name": "Fail2ban",
    "icon": "",
    "license": "GPL-2.0-or-later",
    "url": "https://github.com/fail2ban/fail2ban",
    "summary": {
      "tr": "Günlük dosyalarındaki başarısız giriş denemelerini izleyip zararlı IP adreslerini geçici olarak engelleyen sunucu güvenlik aracı.",
      "en": "Server security tool that watches log files for failed login attempts and temporarily bans abusive IP addresses."
    },
    "description": {
      "tr": "Fail2ban; SSH, web sunucusu ve benzeri servislerin günlüklerini izleyerek tekrarlanan başarısız giriş denemelerini tespit eder ve yapılandırılan süre boyunca ilgili IP adresini güvenlik duvarı kurallarıyla engeller. Jail adı verilen filtreler ve eylemlerle servise özel politikalar tanımlanabilir.",
      "en": "Fail2ban monitors logs from SSH, web servers and similar services, detects repeated failed login attempts and blocks the offending IP address with firewall rules for a configured duration. Service-specific policies are defined through filters and actions called jails."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install fail2ban",
        "hint": "apt"
      },
      {
        "label": "DNF (Fedora/RHEL)",
        "cmd": "sudo dnf install fail2ban",
        "hint": "dnf"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://github.com/fail2ban/fail2ban/wiki",
    "usage": {
      "tr": {
        "steps": [
          "Kurulumdan sonra /etc/fail2ban/jail.local dosyasını oluşturup korunacak servisleri etkinleştirin.",
          "Yapılandırmayı fail2ban-client -t ile doğrulayın ve servisi yeniden başlatın.",
          "Engellenen adresleri ve jail durumlarını düzenli olarak izleyin."
        ],
        "tips": [
          {
            "cmd": "sudo fail2ban-client status",
            "desc": "Etkin jail listesini gösterir"
          },
          {
            "cmd": "sudo fail2ban-client status sshd",
            "desc": "SSH jail durumunu ve engellenen adresleri gösterir"
          }
        ]
      },
      "en": {
        "steps": [
          "After installation create /etc/fail2ban/jail.local and enable the services you want to protect.",
          "Validate the configuration with fail2ban-client -t and restart the service.",
          "Monitor banned addresses and jail status regularly."
        ],
        "tips": [
          {
            "cmd": "sudo fail2ban-client status",
            "desc": "Shows the list of active jails"
          },
          {
            "cmd": "sudo fail2ban-client status sshd",
            "desc": "Shows SSH jail status and banned addresses"
          }
        ]
      }
    },
    "tags": [
      "Gizlilik ve Güvenlik",
      "Güvenlik Duvarı ve VPN",
      "Açık kaynak"
    ]
  },
  {
    "id": "adguard-home",
    "categoryId": "privacy",
    "subcategoryId": "network-vpn",
    "name": "AdGuard Home",
    "icon": "",
    "license": "GPL-3.0-only",
    "url": "https://adguard.com/adguard-home/overview.html",
    "summary": {
      "tr": "Ağ genelinde DNS reklam ve izleyici engelleme sunan açık kaynak, kendi kendine barındırılan DNS sunucusu.",
      "en": "Self-hosted open-source DNS server that provides network-wide ad and tracker blocking."
    },
    "description": {
      "tr": "AdGuard Home, tüm ağınızdaki cihazlar için DNS sorgularını filtreler; reklamları, izleyicileri ve istenmeyen alan adlarını engeller. Web arayüzünden DNS ayarları, blok listeleri, istemci kuralları ve sorgu günlükleri yönetilebilir. Özellikle yönlendirici veya ev sunucusu üzerinde merkezî DNS olarak kullanılır.",
      "en": "AdGuard Home filters DNS queries for every device on your network, blocking ads, trackers and unwanted domains. DNS settings, blocklists, client rules and query logs are managed from its web interface. It is commonly deployed as a central DNS server on a router or home server."
    },
    "install": [
      {
        "label": "Resmî kurulum betiği",
        "cmd": "curl -s -S -L https://raw.githubusercontent.com/AdguardTeam/AdGuardHome/master/scripts/install.sh | sh -s -- -v",
        "hint": "script"
      },
      {
        "label": "Docker",
        "cmd": "docker run -d --name adguardhome --restart unless-stopped -p 53:53/tcp -p 53:53/udp -p 3000:3000/tcp -v adguardhome:/opt/adguardhome/work -v adguardhome_conf:/opt/adguardhome/conf/ adguard/adguardhome",
        "hint": "docker"
      }
    ],
    "type": "Web",
    "docsUrl": "https://github.com/AdguardTeam/AdGuardHome/wiki",
    "usage": {
      "tr": {
        "steps": [
          "Kurulumdan sonra 3000 portundaki yönetim arayüzüne tarayıcıdan bağlanıp kurulum sihirbazını tamamlayın.",
          "Yönlendiricinizde veya cihazlarda DNS sunucusu olarak sunucunuzun IP adresini tanımlayın.",
          "Blok listelerini ve sorgu günlüğünü düzenli olarak gözden geçirin."
        ],
        "tips": [
          {
            "cmd": "sudo systemctl status AdGuardHome",
            "desc": "Servisin durumunu gösterir"
          },
          {
            "cmd": "sudo journalctl -u AdGuardHome -n 50",
            "desc": "Son servis günlüklerini gösterir"
          }
        ]
      },
      "en": {
        "steps": [
          "After installation open the admin interface on port 3000 in a browser and complete the setup wizard.",
          "Configure your router or devices to use the server IP as their DNS server.",
          "Review blocklists and the query log regularly."
        ],
        "tips": [
          {
            "cmd": "sudo systemctl status AdGuardHome",
            "desc": "Shows the service status"
          },
          {
            "cmd": "sudo journalctl -u AdGuardHome -n 50",
            "desc": "Shows the latest service logs"
          }
        ]
      }
    },
    "tags": [
      "Gizlilik ve Güvenlik",
      "Güvenlik Duvarı ve VPN",
      "Açık kaynak"
    ]
  },
  {
    "id": "crowdsec",
    "categoryId": "privacy",
    "subcategoryId": "network-vpn",
    "name": "CrowdSec",
    "icon": "",
    "license": "MIT",
    "url": "https://www.crowdsec.net/",
    "summary": {
      "tr": "Davranış tabanlı saldırı tespiti ve topluluk imzalarıyla sunucuları koruyan açık kaynak güvenlik motoru.",
      "en": "Open-source security engine that protects servers with behaviour-based attack detection and community signatures."
    },
    "description": {
      "tr": "CrowdSec, sunucu günlüklerini ve sistem olaylarını analiz ederek saldırı kalıplarını tespit eder; yerel senaryolar ve topluluk tarafından paylaşılan imzalar sayesinde yeni tehditlere hızla uyum sağlar. Tespit edilen zararlı adresler yerel güvenlik duvarı, nginx veya bulut entegrasyonlarıyla engellenebilir.",
      "en": "CrowdSec analyses server logs and system events to detect attack patterns and adapts quickly to new threats through local scenarios and community-shared signatures. Detected malicious addresses can be blocked with local firewall, nginx or cloud integrations."
    },
    "install": [
      {
        "label": "Resmî kurulum betiği",
        "cmd": "curl -s https://install.crowdsec.net | sudo sh",
        "hint": "script"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://docs.crowdsec.net/",
    "usage": {
      "tr": {
        "steps": [
          "Resmî depoyu kurduktan sonra paket yöneticisiyle crowdsec ve isteğe bağlı bouncer paketlerini kurun.",
          "Korunacak servis günlüklerini ve senaryoları /etc/crowdsec yapılandırmasında denetleyin.",
          "cscli komutlarıyla kararları ve alarmları düzenli izleyin."
        ],
        "tips": [
          {
            "cmd": "sudo cscli decisions list",
            "desc": "Etkin engelleme kararlarını listeler"
          },
          {
            "cmd": "sudo cscli collections list",
            "desc": "Yüklü senaryo koleksiyonlarını gösterir"
          }
        ]
      },
      "en": {
        "steps": [
          "After installing the official repository install crowdsec and optional bouncer packages with your package manager.",
          "Review protected service logs and scenarios in the /etc/crowdsec configuration.",
          "Monitor decisions and alerts regularly with cscli commands."
        ],
        "tips": [
          {
            "cmd": "sudo cscli decisions list",
            "desc": "Lists active ban decisions"
          },
          {
            "cmd": "sudo cscli collections list",
            "desc": "Shows installed scenario collections"
          }
        ]
      }
    },
    "tags": [
      "Gizlilik ve Güvenlik",
      "Güvenlik Duvarı ve VPN",
      "Açık kaynak"
    ]
  }
]);
