window.LP = window.LP || {};

LP.data.addArticles([
{
    "id": "build-your-own-vpn-server",
    "category": "network-server",
    "order": 19,
    "icon": "lock",
    "tone": "ink",
    "published": "2026-12-26",
    "updated": "2026-12-26",
    "readingTime": 49,
    "level": {
      "tr": "Orta",
      "en": "Intermediate"
    },
    "title": {
      "tr": "Kendi VPN'ini Kur: WireGuard ile Sunucu, İstemci, DNS ve Güvenlik Rehberi",
      "en": "Build Your Own VPN: A WireGuard Server, Client, DNS and Security Guide"
    },
    "summary": {
      "tr": "Kendi VPN sunucunuzu sıfırdan kurup yönetmek için eksiksiz bir uygulama rehberi: sunucu seçimi ve hazırlığı, WireGuard anahtarları, wg0 ve istemci yapılandırmaları, NAT/yönlendirme, DNS sızıntıları, bölünmüş tünel, wg-easy, OpenVPN/PiVPN/Headscale alternatifleri, sertleştirme ve sorun giderme.",
      "en": "A complete hands-on guide to building and running your own VPN server: choosing and preparing a server, WireGuard keys, wg0 and client configurations, NAT/forwarding, DNS leaks, split tunnelling, wg-easy, OpenVPN/PiVPN/Headscale alternatives, hardening and troubleshooting."
    },
    "highlights": {
      "tr": [
        "VPS, ev sunucusu ve Raspberry Pi karşılaştırması; CGNAT ve yasal notlar",
        "WireGuard anahtar üretimi, eksiksiz wg0.conf, istemci profili ve QR kod",
        "Yönlendirme, NAT, güvenlik duvarı, DNS sızıntısı ve bölünmüş tünel",
        "wg-easy, OpenVPN, PiVPN, Headscale alternatifleri ve sorun giderme"
      ],
      "en": [
        "VPS, home server and Raspberry Pi compared; CGNAT and legal notes",
        "WireGuard key generation, a complete wg0.conf, client profile and QR code",
        "Forwarding, NAT, firewall, DNS leaks and split tunnelling",
        "wg-easy, OpenVPN, PiVPN, Headscale alternatives and troubleshooting"
      ]
    },
    "tags": {
      "tr": [
        "VPN",
        "WireGuard",
        "Ağ",
        "Gizlilik",
        "Linux",
        "Sunucu",
        "Güvenlik"
      ],
      "en": [
        "VPN",
        "WireGuard",
        "Networking",
        "Privacy",
        "Linux",
        "Server",
        "Security"
      ]
    },
    "sections": [
      {
        "id": "what-vpn-can-do",
        "icon": "circle-help",
        "title": {
          "tr": "Kendi VPN'inizi kurmadan önce: ne yapar, ne yapmaz?",
          "en": "Before building your own VPN: what it does and does not do"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "Kendi VPN sunucunuz, cihazınız ile sizin yönettiğiniz bir sunucu arasında şifreli bir tünel açar. Halka açık Wi-Fi'de yerel ağdan gelen dinlemeyi zorlaştırır, internet servis sağlayıcınızın (ISS) hedef siteleri görmesini engeller ve ev ağınıza dışarıdan güvenli erişim sağlar. Ancak bu, anonimlik demek değildir: trafiğiniz sonunda VPS'inizin çıkışından internete gider ve sunucu sağlayıcınız ile siz (sunucu sahibi olarak) hedef trafiği ve zaman damgalarını görebilir.",
              "en": "Your own VPN server creates an encrypted tunnel between your device and a server you control. It makes local-network snooping on public Wi-Fi harder, stops your ISP from seeing which sites you visit, and gives you secure remote access to your home network. But it is not anonymity: your traffic eventually exits from your VPS to the internet, and your hosting provider and you (as the server owner) can see destination traffic and timestamps."
            }
          },
          {
            "type": "table",
            "headers": {
              "tr": [
                "Senaryo",
                "Kendi WireGuard VPN'i",
                "Daha uygun alternatif"
              ],
              "en": [
                "Scenario",
                "Self-hosted WireGuard VPN",
                "Better alternative"
              ]
            },
            "rows": {
              "tr": [
                [
                  "Halka açık Wi-Fi'de güvenli gezinme",
                  "Uygundur; tek çıkış noktanız sizsiniz",
                  "VPN + HTTPS her zaman birlikte kullanılmalı"
                ],
                [
                  "Ev ağına dışarıdan erişim",
                  "Çok uygundur (bölünmüş tünel)",
                  "Tailscale/Headscale mesh ağı daha kolay olabilir"
                ],
                [
                  "ISS'den hedef site gizleme",
                  "Kısmen; VPS sağlayıcısı görür",
                  "Güvenilir ticari VPN veya Tor farklı tehdit modeli sunar"
                ],
                [
                  "Güçlü anonimlik / sansür aşma",
                  "Tek başına yeterli değildir",
                  "Tor veya kötüye kullanıma karşı dayanıklı araçlar gerekir"
                ],
                [
                  "Kurumsal uzaktan çalışma",
                  "Uygundur; erişim ve günlük yönetimi kontrol edilir",
                  "Kimlik doğrulama, MFA ve cihaz yönetimi eklenmeli"
                ]
              ],
              "en": [
                [
                  "Safer browsing on public Wi-Fi",
                  "Suitable; you control the exit point",
                  "Always combine with HTTPS"
                ],
                [
                  "Remote access to home network",
                  "Excellent fit (split tunnel)",
                  "A Tailscale/Headscale mesh may be easier"
                ],
                [
                  "Hiding destinations from ISP",
                  "Partially; the VPS provider sees them",
                  "A trusted commercial VPN or Tor addresses a different threat model"
                ],
                [
                  "Strong anonymity / censorship circumvention",
                  "Not sufficient alone",
                  "Consider Tor or resilient tools based on your threat model"
                ],
                [
                  "Corporate remote work",
                  "Suitable; you control access and audit logs",
                  "Add identity, MFA and device management"
                ]
              ]
            }
          },
          {
            "type": "callout",
            "tone": "warn",
            "title": {
              "tr": "Amaç ve hukuk çerçevesini netleştirin",
              "en": "Clarify purpose and legal boundaries"
            },
            "text": {
              "tr": "Kendi VPN'inizi yasa dışı erişim, başkalarının trafiğini gizleme veya kurum politikasını aşma amacıyla kullanmayın. Bulunduğunuz ülkenin ve sunucu sağlayıcınızın kurallarını, günlük saklama politikasını ve ödeme/abonelik kayıtlarını hesaba katın. VPN bir gizlilik aracıdır, dokunulmazlık kalkanı değildir.",
              "en": "Do not use your VPN for unlawful access, hiding someone else's traffic or bypassing organisational policy. Account for local law, your provider's rules, logging policy and billing records. A VPN is a privacy tool, not a shield of immunity."
            }
          }
        ]
      },
      {
        "id": "choose-server",
        "icon": "server",
        "title": {
          "tr": "Nerede barındırmalı? VPS, ev sunucusu veya Raspberry Pi",
          "en": "Where should it run? VPS, home server or Raspberry Pi"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "VPN sunucusunun internete giden bir genel IP adresine veya ona ulaşan bir port yönlendirmesine ihtiyacı vardır. Ev bağlantınızda CGNAT (taşıyıcı düzeyi NAT) varsa dışarıdan gelen bağlantılar doğrudan evinize ulaşamaz; bu durumda ya sağlayıcıdan genel IP isteyin ya da dışarıda küçük bir VPS kullanın. Ev sunucusu aynı ağdaki cihazlara erişim için idealdir; VPS ise her yerden erişim ve gizli çıkış IP'si için daha uygundur.",
              "en": "The VPN server needs a public IP address reachable from the internet or a forwarded port. If your home connection uses CGNAT (carrier-grade NAT), inbound connections cannot reach your home directly; ask your ISP for a public IP or use a small VPS outside. A home server is ideal for accessing devices on the same LAN; a VPS is better for access from anywhere and a private exit IP."
            }
          },
          {
            "type": "table",
            "headers": {
              "tr": [
                "Seçenek",
                "Avantaj",
                "Dikkat etmeniz gerekenler"
              ],
              "en": [
                "Option",
                "Advantage",
                "What to watch for"
              ]
            },
            "rows": {
              "tr": [
                [
                  "Küçük VPS (Debian/Ubuntu)",
                  "Her yerden erişim, genel IP, düşük başlangıç maliyeti",
                  "Sağlayıcınız trafik metadatasını ve çıkış trafiğini görebilir; ödeme/kimlik izi kalır"
                ],
                [
                  "Ev sunucusu / mini PC",
                  "Aynı ağdaki cihazlara doğrudan erişim, tam kontrol",
                  "Genel IP/CGNAT, elektrik, donanım arızası ve güvenlik güncellemeleri size ait"
                ],
                [
                  "Raspberry Pi",
                  "Düşük güç, sessiz, öğrenmeye uygun",
                  "SD kart aşınması, sınırlı şifreleme hızı, yedek ve güncelleme disiplini"
                ],
                [
                  "Kendi router'ınızda VPN",
                  "Ayrı cihaz gerekmez",
                  "Router yazılımı eskiyebilir; paravan arkasındaki tüm ağı açabilir"
                ]
              ],
              "en": [
                [
                  "Small VPS (Debian/Ubuntu)",
                  "Access anywhere, public IP, low entry cost",
                  "Provider can see traffic metadata and egress; billing/identity trail exists"
                ],
                [
                  "Home server / mini PC",
                  "Direct access to LAN devices, full control",
                  "Public IP/CGNAT, power, hardware failure and security updates are on you"
                ],
                [
                  "Raspberry Pi",
                  "Low power, quiet, good for learning",
                  "SD card wear, limited crypto throughput, backup and update discipline"
                ],
                [
                  "VPN on your own router",
                  "No extra device needed",
                  "Router firmware may age; can expose the whole LAN behind it"
                ]
              ]
            }
          },
          {
            "type": "checklist",
            "items": [
              {
                "tr": "Dağıtım olarak güncel Debian Stable veya Ubuntu LTS seçtim ve güncellemeleri açtım.",
                "en": "I chose a current Debian Stable or Ubuntu LTS and enabled updates."
              },
              {
                "tr": "Sunucu için SSH anahtarı oluşturup parola girişini kapatmaya hazırım.",
                "en": "I created an SSH key for the server and am ready to disable password login."
              },
              {
                "tr": "Sağlayıcının yedek, anlık görüntü ve kurtarma konsolu seçeneklerini biliyorum.",
                "en": "I know the provider's backup, snapshot and console recovery options."
              },
              {
                "tr": "VPN için ayrı bir DNS/çıkış politikası ve günlük saklama kararı verdim.",
                "en": "I decided on a DNS/egress policy and log retention for the VPN."
              },
              {
                "tr": "Sunucunun saat dilimi ve saat senkronizasyonunu (NTP) doğruladım.",
                "en": "I verified the server's time zone and clock synchronisation (NTP)."
              }
            ]
          },
          {
            "type": "callout",
            "tone": "info",
            "title": {
              "tr": "Küçük bir VPS çoğu kişiye yeter",
              "en": "A small VPS is enough for most people"
            },
            "text": {
              "tr": "1 vCPU ve 1 GB RAM, birkaç kullanıcılı WireGuard için fazlasıyla yeterlidir. Yüksek trafik veya video akışı düşünüyorsanız aylık veri aktarım kotasını ve çıkış bant genişliğini kontrol edin.",
              "en": "1 vCPU and 1 GB RAM is more than enough for WireGuard with a few users. If you expect heavy traffic or video streaming, check the monthly transfer quota and egress bandwidth."
            }
          }
        ]
      },
      {
        "id": "prepare-server",
        "icon": "terminal",
        "title": {
          "tr": "Sunucuyu ilk açılışta güvenli hale getirmek",
          "en": "Securing the server on first boot"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "Bulut sunucusunu ilk açtığınızda genellikle root parolası veya root SSH anahtarı verilir. İlk işler: sistemi güncellemek, ayrıcalıklı olmayan bir yönetici kullanıcı oluşturmak, SSH anahtarını bu kullanıcıya kopyalamak ve parola ile root girişini kapatmaktır. Bu adımları mevcut oturumunuzu kapatmadan ve ikinci bir terminalden giriş yapmayı test etmeden uygulamayın.",
              "en": "When you create a cloud server, you usually receive a root password or root SSH key. The first tasks are updating the system, creating a non-root administrator, copying your SSH key to that user, and disabling password and root login. Do not perform these steps without testing a second login session."
            }
          },
          {
            "type": "code",
            "label": {
              "tr": "Debian/Ubuntu sunucu hazırlığı",
              "en": "Debian/Ubuntu server preparation"
            },
            "text": "# Run as root on a fresh Debian 12 or Ubuntu 24.04 LTS server\napt update && apt full-upgrade -y\napt install -y sudo curl ca-certificates wireguard qrencode unattended-upgrades\n\n# Create an administrator account (interactive prompts ask for a password)\nadduser kullanici\nusermod -aG sudo kullanici\n\n# Copy the SSH public key from root to the new user\ninstall -d -m 700 -o kullanici -g kullanici /home/kullanici/.ssh\ncp /root/.ssh/authorized_keys /home/kullanici/.ssh/authorized_keys\nchown kullanici:kullanici /home/kullanici/.ssh/authorized_keys\nchmod 600 /home/kullanici/.ssh/authorized_keys\n\n# From your laptop, verify key-based login in a SECOND terminal:\n# ssh kullanici@SERVER_IP",
            "note": {
              "tr": "`adduser` etkileşimli çalışır; güçlü bir parola belirleyin. Yeni kullanıcıyla giriş yapabildiğinizi doğrulamadan `sshd_config` değişikliklerini kaydetmeyin.",
              "en": "`adduser` is interactive; set a strong password. Do not commit `sshd_config` changes until you have confirmed login as the new user."
            }
          },
          {
            "type": "code",
            "label": {
              "tr": "SSH sertleştirme ve otomatik güncellemeler",
              "en": "SSH hardening and automatic updates"
            },
            "text": "# Create a drop-in SSH hardening file (test with sshd -t first)\nsudo tee /etc/ssh/sshd_config.d/99-hardening.conf >/dev/null <<'EOF'\nPermitRootLogin no\nPasswordAuthentication no\nKbdInteractiveAuthentication no\nPubkeyAuthentication yes\nX11Forwarding no\nMaxAuthTries 3\nEOF\n\n# Validate the configuration before reloading the service\nsudo sshd -t\nsudo systemctl reload ssh\n\n# Enable unattended security updates (Debian/Ubuntu)\nsudo dpkg-reconfigure -plow unattended-upgrades",
            "note": {
              "tr": "`KbdInteractiveAuthentication` ve `PasswordAuthentication` kapatıldıktan sonra anahtarınız yoksa giriş yapamazsınız. Bulut konsolundan erişim yolunuzu açık tutun. Ubuntu'da servis adı `ssh`, bazı sistemlerde `sshd` olabilir.",
              "en": "If you disable `PasswordAuthentication` and `KbdInteractiveAuthentication` without a working key, you will be locked out. Keep console access available. On Ubuntu the service is `ssh`; some systems use `sshd`."
            }
          },
          {
            "type": "p",
            "text": {
              "tr": "Ayrıca kullanılmayan servisleri kapatın, disk alanını ve saati kontrol edin (`timedatectl`), günlüklerin dönmesini (`logrotate`) sağlayın. Sunucu sağlayıcınızın panelindeki güncelleme/reboot bildirimlerini takip edin. Bu temel adımlar VPN'e özel değildir; internete açık her sunucu için gereklidir.",
              "en": "Also stop unused services, check disk space and time (`timedatectl`), and ensure logs rotate (`logrotate`). Watch your provider's update/reboot notices. These baseline steps are not VPN-specific; they are required for any internet-facing server."
            }
          }
        ]
      },
      {
        "id": "wireguard-concepts",
        "icon": "key",
        "title": {
          "tr": "WireGuard kavramları: anahtar, peer, AllowedIPs ve el sıkışma",
          "en": "WireGuard concepts: keys, peers, AllowedIPs and handshakes"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "WireGuard, çekirdek içinde çalışan modern ve küçük kod tabanlı bir VPN protokolüdür. Her cihaz bir özel/ortak anahtar çiftine sahiptir; taraflar birbirlerini bu ortak anahtarlarla tanır. Sunucu ve istemci yapılandırmalarında aynı kavramlar geçerlidir; tek fark `ListenPort` ve `Endpoint` alanlarının rolüdür.",
              "en": "WireGuard is a modern, small-codebase VPN protocol that runs in the kernel. Every device has a private/public key pair; parties identify each other by these public keys. Server and client configurations share the same concepts; the difference is the role of `ListenPort` and `Endpoint`."
            }
          },
          {
            "type": "table",
            "headers": {
              "tr": [
                "Alan",
                "Anlamı",
                "Güvenlik notu"
              ],
              "en": [
                "Field",
                "Meaning",
                "Security note"
              ]
            },
            "rows": {
              "tr": [
                [
                  "`PrivateKey`",
                  "Cihazın gizli anahtarı; asla paylaşılmaz",
                  "Dosya izinleri 600 olmalı; yedekleri şifreleyin"
                ],
                [
                  "`PublicKey`",
                  "Karşı tarafı tanımlayan anahtar",
                  "Yanlış anahtar el sıkışmayı engeller"
                ],
                [
                  "`AllowedIPs`",
                  "Bu peer'ın hangi adreslere gidebileceği/alabileceği",
                  "Çok geniş yazmak yönlendirme ve yalıtım hatalarına yol açar"
                ],
                [
                  "`Endpoint`",
                  "İstemcinin bağlanacağı sunucu IP/port bilgisi",
                  "UDP 51820'nin açık olması gerekir"
                ],
                [
                  "`PersistentKeepalive`",
                  "NAT arkasındaki istemcinin bağlantıyı canlı tutması",
                  "Genellikle 25 saniye; mobilde pil tüketimini etkiler"
                ],
                [
                  "`PresharedKey`",
                  "İsteğe bağlı ek simetrik katman",
                  "Post-kuantum ek koruma için opsiyonel kullanılabilir"
                ]
              ],
              "en": [
                [
                  "`PrivateKey`",
                  "The device's secret key; never shared",
                  "File permissions must be 600; encrypt backups"
                ],
                [
                  "`PublicKey`",
                  "Key identifying the other side",
                  "A wrong key prevents the handshake"
                ],
                [
                  "`AllowedIPs`",
                  "Which addresses this peer may send to/receive from",
                  "Overly broad values cause routing and isolation mistakes"
                ],
                [
                  "`Endpoint`",
                  "Server IP/port the client connects to",
                  "UDP 51820 must be reachable"
                ],
                [
                  "`PersistentKeepalive`",
                  "Keeps a NATed client connection alive",
                  "Usually 25 seconds; affects mobile battery"
                ],
                [
                  "`PresharedKey`",
                  "Optional extra symmetric layer",
                  "Can be used for additional post-quantum protection"
                ]
              ]
            }
          },
          {
            "type": "p",
            "text": {
              "tr": "WireGuard'da her peer için `AllowedIPs` hem yönlendirme tablosu hem de kriptografik erişim listesi gibi çalışır (cryptokey routing). İstemcide `AllowedIPs = 0.0.0.0/0, ::/0` tüm internet trafiğini tünele sokar; `AllowedIPs = 10.8.0.0/24` yalnızca VPN ağına gider. Sunucuda ise her istemciye yalnızca kendi tünel IP'sini (`/32`) vermek en temiz yaklaşımdır.",
              "en": "In WireGuard, `AllowedIPs` acts both as the routing table and a cryptographic access list (cryptokey routing). On a client, `AllowedIPs = 0.0.0.0/0, ::/0` sends all internet traffic through the tunnel; `AllowedIPs = 10.8.0.0/24` only reaches the VPN network. On the server, assigning each client only its own tunnel IP (`/32`) is the cleanest approach."
            }
          },
          {
            "type": "callout",
            "tone": "info",
            "title": {
              "tr": "WireGuard sizin için DNS veya kullanıcı yönetimi yapmaz",
              "en": "WireGuard does not manage DNS or users for you"
            },
            "text": {
              "tr": "DNS sunucusu, istemci ekleme/çıkarma, QR kod, izleme ve yedekleme ayrı işlerdir. Bu rehberde bunları ayrı ayrı ele alıyoruz; hazır yönetim paneli istiyorsanız wg-easy veya PiVPN bölümlerine bakın.",
              "en": "DNS, adding/removing clients, QR codes, monitoring and backups are separate concerns. We cover them individually here; if you prefer a management UI, see the wg-easy or PiVPN sections."
            }
          }
        ]
      },
      {
        "id": "install-wireguard",
        "icon": "download",
        "title": {
          "tr": "WireGuard kurulumu: sunucu ve istemciler",
          "en": "Installing WireGuard: server and clients"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "Sunucuda `wireguard-tools` paketi `wg` ve `wg-quick` komutlarını sağlar; çekirdek modülü genellikle ana çekirdekle birlikte gelir. İstemcilerde resmî uygulamalar Android, iOS, Windows ve macOS'ta yapılandırmayı QR kod veya `.conf` dosyasıyla içe aktarmayı kolaylaştırır. Linux istemcilerinde aynı `wireguard-tools` paketi kullanılır.",
              "en": "On the server, the `wireguard-tools` package provides `wg` and `wg-quick`; the kernel module is usually shipped with the kernel. Official clients on Android, iOS, Windows and macOS make importing a configuration via QR code or `.conf` file easy. Linux clients use the same `wireguard-tools` package."
            }
          },
          {
            "type": "code",
            "label": {
              "tr": "Sunucu ve Linux istemci kurulumu",
              "en": "Server and Linux client installation"
            },
            "text": "# Debian / Ubuntu\nsudo apt update && sudo apt install -y wireguard qrencode\n\n# Fedora / RHEL family\nsudo dnf install -y wireguard-tools qrencode\n\n# Arch Linux\nsudo pacman -S --needed wireguard-tools qrencode\n\n# Verify tools and kernel module\nwg --version\nsudo modprobe wireguard\nlsmod | grep wireguard",
            "note": {
              "tr": "Eski veya kısıtlanmış çekirdeklerde `wireguard` modülü bulunmayabilir; bu durumda çekirdeği güncelleyin veya kullanıcı alanı `wireguard-go` seçeneğini değerlendirin.",
              "en": "Older or restricted kernels may lack the `wireguard` module; update the kernel or consider the userspace `wireguard-go` fallback."
            }
          },
          {
            "type": "table",
            "headers": {
              "tr": [
                "Platform",
                "İstemci",
                "İçe aktarma"
              ],
              "en": [
                "Platform",
                "Client",
                "Import method"
              ]
            },
            "rows": {
              "tr": [
                [
                  "Android",
                  "Resmî WireGuard uygulaması (Play Store/F-Droid)",
                  "QR kod tara veya `.conf` içe aktar"
                ],
                [
                  "iOS / iPadOS",
                  "Resmî WireGuard uygulaması (App Store)",
                  "QR kod tara veya dosya içe aktar"
                ],
                [
                  "Windows / macOS",
                  "Resmî WireGuard istemcisi",
                  "`.conf` dosyasını içe aktar"
                ],
                [
                  "Linux masaüstü",
                  "`wireguard-tools` + ağ yöneticisi",
                  "`wg-quick up wg0` veya NetworkManager"
                ]
              ],
              "en": [
                [
                  "Android",
                  "Official WireGuard app (Play Store/F-Droid)",
                  "Scan the QR code or import `.conf`"
                ],
                [
                  "iOS / iPadOS",
                  "Official WireGuard app (App Store)",
                  "Scan the QR code or import a file"
                ],
                [
                  "Windows / macOS",
                  "Official WireGuard client",
                  "Import the `.conf` file"
                ],
                [
                  "Linux desktop",
                  "`wireguard-tools` + network manager",
                  "`wg-quick up wg0` or NetworkManager"
                ]
              ]
            }
          }
        ]
      },
      {
        "id": "keys",
        "icon": "key",
        "title": {
          "tr": "Anahtarları güvenli biçimde üretmek",
          "en": "Generating keys safely"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "Her cihaz için ayrı bir anahtar çifti üretin. Aynı özel anahtarı telefon ve dizüstü bilgisayarda paylaşmak, bir cihaz kaybolduğunda diğerinin güvenliğini de riske atar ve tek tek erişim iptalini zorlaştırır. Özel anahtarları yalnızca root okuyabilmeli; `/etc/wireguard` dizini `700`, anahtar dosyaları `600` izinlerine sahip olmalıdır.",
              "en": "Generate a separate key pair for every device. Reusing one private key on a phone and a laptop risks both when one device is lost and makes per-device revocation harder. Only root should read private keys; `/etc/wireguard` should be `700` and key files `600`."
            }
          },
          {
            "type": "code",
            "label": {
              "tr": "Sunucu ve istemci anahtarları",
              "en": "Server and client keys"
            },
            "text": "# Run these commands as root in a private directory\nsudo -i\ninstall -d -m 700 /etc/wireguard/keys\ncd /etc/wireguard/keys\numask 077\n\n# Server key pair\nwg genkey > server.key\nwg pubkey < server.key > server.pub\n\n# One key pair per client (use a unique name per device)\nwg genkey > laptop.key\nwg pubkey < laptop.key > laptop.pub\n\n# Optional preshared key for extra protection\nwg genpsk > laptop.psk\n\n# Restrict permissions again and inspect\nchmod 600 ./*.key ./*.psk\nls -l\nexit",
            "note": {
              "tr": "Bu dosyaları sohbet, e-posta veya git deposuna koymayın. Yedek alacaksanız şifreli bir arşiv kullanın; sunucu ele geçirilirse tüm istemci anahtarlarını da yenileyin.",
              "en": "Never put these files in chat, email or a git repository. If you back them up, use an encrypted archive; if the server is compromised, rotate all client keys too."
            }
          },
          {
            "type": "p",
            "text": {
              "tr": "Anahtarları yapılandırmaya yazarken özel anahtarları dosya yolundan okumak yerine kopyalayabilirsiniz. Bir istemciyi kaldırmak için sunucudaki `[Peer]` bloğunu silip `wg syncconf` veya servis yeniden yüklemesi yeterlidir; istemcinin kopyası artık el sıkışamaz. Kayıp bir cihazda bu işlemi hemen yapın.",
              "en": "When writing configurations you can paste private keys rather than reading from file paths. To remove a client, delete its `[Peer]` block on the server and reload with `wg syncconf` or a service restart; the client copy can no longer handshake. Do this immediately for a lost device."
            }
          }
        ]
      },
      {
        "id": "server-config",
        "icon": "file-text",
        "title": {
          "tr": "Sunucu yapılandırması: /etc/wireguard/wg0.conf",
          "en": "Server configuration: /etc/wireguard/wg0.conf"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "Aşağıdaki örnek, tek bir istemci (dizüstü) ve tam tünel NAT'ı için tipik bir sunucu yapılandırmasıdır. `eth0` yerine kendi çıkış arayüzünüzün adını yazın (`ip route show default`). `PostUp` satırları IP yönlendirmeyi açar ve `wg0` üzerinden gelen trafiğin internete çıkması için masquerade kuralını ekler; `PostDown` kapanışta bunları temizler.",
              "en": "The example below is a typical server configuration for one client (a laptop) with full-tunnel NAT. Replace `eth0` with your egress interface name (`ip route show default`). The `PostUp` lines enable IP forwarding and add a masquerade rule so traffic from `wg0` can exit to the internet; `PostDown` cleans them up on shutdown."
            }
          },
          {
            "type": "code",
            "label": {
              "tr": "Tam örnek /etc/wireguard/wg0.conf",
              "en": "Complete /etc/wireguard/wg0.conf example"
            },
            "text": "# /etc/wireguard/wg0.conf\n[Interface]\nAddress = 10.8.0.1/24\nListenPort = 51820\nPrivateKey = <SERVER_PRIVATE_KEY>\nSaveConfig = false\n\n# Enable forwarding and NAT for full-tunnel clients\nPostUp = sysctl -w net.ipv4.ip_forward=1\nPostUp = iptables -A FORWARD -i wg0 -j ACCEPT\nPostUp = iptables -t nat -A POSTROUTING -o eth0 -j MASQUERADE\nPostDown = iptables -D FORWARD -i wg0 -j ACCEPT\nPostDown = iptables -t nat -D POSTROUTING -o eth0 -j MASQUERADE\n\n[Peer]\n# Laptop\nPublicKey = <LAPTOP_PUBLIC_KEY>\nPresharedKey = <LAPTOP_PRESHARED_KEY>\nAllowedIPs = 10.8.0.2/32",
            "note": {
              "tr": "Bu örnek iptables komutlarını kullanır. Sisteminizde yalnızca nftables varsa `iptables-nft` paketini kullanın veya Güvenlik Duvarı rehberindeki nftables NAT tablosunu tercih edin. `SaveConfig = false` yapılandırmanın elle yönetilmesini sağlar.",
              "en": "This example uses iptables commands. If your system only has nftables, use the `iptables-nft` package or prefer the nftables NAT table from the firewall guide. `SaveConfig = false` keeps the configuration managed manually."
            }
          },
          {
            "type": "code",
            "label": {
              "tr": "Servisi etkinleştirme ve doğrulama",
              "en": "Enable and verify the service"
            },
            "text": "# Protect the configuration file and start WireGuard at boot\nsudo chmod 600 /etc/wireguard/wg0.conf\nsudo systemctl enable --now wg-quick@wg0\n\n# Check status, interface address, peers and handshake\nsudo systemctl status wg-quick@wg0 --no-pager\nip -br address show wg0\nsudo wg show",
            "note": {
              "tr": "`wg show` çıktısında istemci bağlandığında `latest handshake` ve `transfer` satırları görünür. Hiç el sıkışma yoksa önce güvenlik duvarında UDP 51820'nin açık olduğundan ve istemci yapılandırmasının doğru olduğundan emin olun.",
              "en": "When a client connects, `wg show` shows `latest handshake` and `transfer`. Without a handshake, first confirm UDP 51820 is open in the firewall and the client configuration is correct."
            }
          }
        ]
      },
      {
        "id": "client-config",
        "icon": "smartphone",
        "title": {
          "tr": "İstemci yapılandırması, QR kod ve bölünmüş tünel",
          "en": "Client configuration, QR codes and split tunnelling"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "İstemci yapılandırmasındaki `PrivateKey` cihaza ait özel anahtardır; `Peer` bölümündeki `PublicKey` ise sunucunun ortak anahtarıdır. `Endpoint` sunucunun genel IP'si ve UDP portudur. `AllowedIPs = 0.0.0.0/0, ::/0` tam tünel; yalnızca `10.8.0.0/24` veya ev alt ağınız ise bölünmüş tüneldir. `DNS` satırı yalnızca tünel içinden erişilebilen bir çözümleyiciye işaret ediyorsa anlamlıdır.",
              "en": "The client configuration's `PrivateKey` is the device's private key; `PublicKey` under `Peer` is the server's public key. `Endpoint` is the server's public IP and UDP port. `AllowedIPs = 0.0.0.0/0, ::/0` is a full tunnel; only `10.8.0.0/24` or your home subnet is a split tunnel. The `DNS` line only makes sense if it points to a resolver reachable through the tunnel."
            }
          },
          {
            "type": "code",
            "label": {
              "tr": "İstemci profili: laptop veya telefon",
              "en": "Client profile: laptop or phone"
            },
            "text": "# laptop.conf or phone.conf\n[Interface]\nPrivateKey = <LAPTOP_PRIVATE_KEY>\nAddress = 10.8.0.2/32\n\n# Only use 10.8.0.1 if you run a DNS resolver on the server;\n# otherwise use a trusted resolver such as 9.9.9.9.\nDNS = 10.8.0.1\n\n[Peer]\nPublicKey = <SERVER_PUBLIC_KEY>\nPresharedKey = <LAPTOP_PRESHARED_KEY>\nEndpoint = SERVER_PUBLIC_IP:51820\n\n# Full tunnel (all traffic). For split tunnel use only 10.8.0.0/24\nAllowedIPs = 0.0.0.0/0, ::/0\nPersistentKeepalive = 25",
            "note": {
              "tr": "`DNS = 10.8.0.1` yazıp sunucuda çözümleyici çalıştırmıyorsanız internet adları çözülmez. Sunucuda Unbound/AdGuard yoksa önce `9.9.9.9` veya `1.1.1.1` gibi bir DNS kullanın, sonra kendi çözümleyicinizi kurun.",
              "en": "If you set `DNS = 10.8.0.1` without running a resolver on the server, names will not resolve. Without Unbound/AdGuard on the server, use a DNS such as `9.9.9.9` or `1.1.1.1` first, then deploy your own resolver."
            }
          },
          {
            "type": "code",
            "label": {
              "tr": "QR kodu üretme ve Linux istemciyi başlatma",
              "en": "Generating a QR code and starting a Linux client"
            },
            "text": "# On the server: show a QR code for the WireGuard mobile app\nqrencode -t ansiutf8 < /etc/wireguard/clients/phone.conf\n\n# On a Linux laptop with NetworkManager or wg-quick:\nsudo install -d -m 700 /etc/wireguard\nsudo cp laptop.conf /etc/wireguard/wg0.conf\nsudo chmod 600 /etc/wireguard/wg0.conf\nsudo wg-quick up wg0\nsudo wg show",
            "note": {
              "tr": "QR kodu ekran görüntüsüne alıp paylaşmayın; içinde cihazın özel anahtarı vardır. Profil dosyasını da yalnızca güvenli kanaldan aktarın.",
              "en": "Do not screenshot and share the QR code; it contains the device's private key. Transfer the profile file only over a secure channel."
            }
          },
          {
            "type": "table",
            "headers": {
              "tr": [
                "İhtiyaç",
                "AllowedIPs",
                "Sonuç"
              ],
              "en": [
                "Need",
                "AllowedIPs",
                "Result"
              ]
            },
            "rows": {
              "tr": [
                [
                  "Tüm internet trafiği sunucudan çıksın",
                  "`0.0.0.0/0, ::/0`",
                  "Tam tünel; yerel ağ erişimi kesilir"
                ],
                [
                  "Yalnızca VPN ağına erişim",
                  "`10.8.0.0/24`",
                  "Bölünmüş tünel; normal internete doğrudan çıkış"
                ],
                [
                  "VPN + ev ağı (192.168.1.0/24)",
                  "`10.8.0.0/24, 192.168.1.0/24`",
                  "Ev cihazlarına erişim; yalnızca bu ağlar tünelden geçer"
                ]
              ],
              "en": [
                [
                  "Route all internet traffic through the server",
                  "`0.0.0.0/0, ::/0`",
                  "Full tunnel; local LAN access stops"
                ],
                [
                  "Reach only the VPN subnet",
                  "`10.8.0.0/24`",
                  "Split tunnel; normal internet goes direct"
                ],
                [
                  "VPN + home LAN (192.168.1.0/24)",
                  "`10.8.0.0/24, 192.168.1.0/24`",
                  "Access home devices; only these networks use the tunnel"
                ]
              ]
            }
          }
        ]
      },
      {
        "id": "firewall-nat",
        "icon": "shield-check",
        "title": {
          "tr": "Güvenlik duvarı, yönlendirme ve NAT ayarları",
          "en": "Firewall, forwarding and NAT settings"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "Sunucuda yalnızca WireGuard UDP portu ve yönetim için SSH açık olmalıdır. Web paneli, veritabanı veya başka servisler doğrudan internete açılmamalıdır. Tam tünel istemcilerin internete çıkabilmesi için IP yönlendirme kalıcı olarak açılmalı ve `wg0` arayüzünden çıkan trafiğe NAT uygulanmalıdır. Bu ayarları yaptıktan sonra istemciyle `wg handshake` ve internet erişimini ayrı ayrı test edin.",
              "en": "Only the WireGuard UDP port and SSH for administration should be open on the server. Web panels, databases and other services should not face the internet directly. Full-tunnel clients need persistent IP forwarding and NAT for traffic leaving `wg0`. After applying these settings, test the client handshake and internet access separately."
            }
          },
          {
            "type": "code",
            "label": {
              "tr": "UFW / firewalld ile port açma ve yönlendirme",
              "en": "Opening the port and forwarding with UFW / firewalld"
            },
            "text": "# Persistent IPv4 forwarding\necho 'net.ipv4.ip_forward=1' | sudo tee /etc/sysctl.d/99-wireguard.conf\nsudo sysctl --system\n\n# UFW example: allow UDP 51820 and route wg0 clients to WAN\nsudo ufw allow 51820/udp\nsudo ufw route allow in on wg0 out on eth0\n# On UFW, also check /etc/default/ufw: DEFAULT_FORWARD_POLICY=\"ACCEPT\"\n# only if you rely on UFW for forwarding; review before changing it.\n\n# firewalld example: open WireGuard and enable masquerade\nsudo firewall-cmd --permanent --add-port=51820/udp\nsudo firewall-cmd --permanent --add-masquerade\nsudo firewall-cmd --reload\nsudo firewall-cmd --list-all",
            "note": {
              "tr": "`eth0` yerine gerçek çıkış arayüzünüzü yazın. UFW ve firewalld kuralları ile WireGuard `PostUp` satırlarındaki iptables kurallarını aynı anda karıştırmamaya çalışın; mevcut ayarları `ss -lunp` ve `nft list ruleset` ile doğrulayın.",
              "en": "Replace `eth0` with your actual egress interface. Avoid mixing UFW/firewalld rules and the iptables rules in WireGuard `PostUp` blindly; verify with `ss -lunp` and `nft list ruleset`."
            }
          },
          {
            "type": "p",
            "text": {
              "tr": "Yalnızca nftables kullanan bir sistemde `wg0` için ayrı bir NAT tablosu tanımlayabilirsiniz: `table ip nat` içinde `postrouting` zinciri `oifname \"eth0\" ip saddr 10.8.0.0/24 masquerade` kuralıyla çalışır. Yönlendirme politikası için `inet filter forward` zincirinde `iifname \"wg0\" oifname \"eth0\" accept` ve dönüş trafiği için `ct state established,related accept` kullanın. Ayrıntılı sözdizimi için güvenlik duvarı rehberine bakın.",
              "en": "On an nftables-only system you can define a separate NAT table for `wg0`: an `ip nat` `postrouting` chain with `oifname \"eth0\" ip saddr 10.8.0.0/24 masquerade`. For forwarding policy, use an `inet filter forward` chain with `iifname \"wg0\" oifname \"eth0\" accept` and `ct state established,related accept` for return traffic. See the firewall guide for detailed syntax."
            }
          },
          {
            "type": "callout",
            "tone": "warn",
            "title": {
              "tr": "Yönetim portlarını VPN'e taşıyın",
              "en": "Move management ports behind the VPN"
            },
            "text": {
              "tr": "Sunucuya SSH erişimini yalnızca güvenli bir yönetim ağından veya ikinci bir VPN üzerinden almak daha güvenlidir. En azından SSH için anahtar tabanlı giriş, root girişinin kapatılması ve gerekirse `fail2ban`/`crowdsec` gibi bir katman uygulayın.",
              "en": "Restricting SSH to a management network or a second VPN is stronger. At minimum require SSH keys, disable root login and add a layer such as `fail2ban` or `crowdsec` if appropriate."
            }
          }
        ]
      },
      {
        "id": "dns-leaks",
        "icon": "globe",
        "title": {
          "tr": "DNS sızıntıları, IPv6 ve çıkış güvenliği",
          "en": "DNS leaks, IPv6 and egress security"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "Birçok kullanıcı VPN bağladıktan sonra DNS isteklerinin hâlâ yerel ağa veya ISS'ye gittiğini fark etmez. WireGuard istemcisinde `DNS` satırı tünel içindeki bir çözümleyiciyi gösteriyorsa ve `AllowedIPs` tüm trafiği kapsıyorsa DNS de tünelden gider. Aksi halde işletim sisteminin DNS ayarlarını, tarayıcıdaki Güvenli DNS/DoH özelliğini ve IPv6 yönlendirmesini kontrol edin.",
              "en": "Many users do not notice that DNS queries still go to the local network or ISP after connecting a VPN. If the WireGuard client's `DNS` line points to a resolver inside the tunnel and `AllowedIPs` covers all traffic, DNS also goes through the tunnel. Otherwise check the OS DNS settings, browser Secure DNS/DoH and IPv6 routing."
            }
          },
          {
            "type": "table",
            "headers": {
              "tr": [
                "DNS seçeneği",
                "Avantaj",
                "Dikkat"
              ],
              "en": [
                "DNS option",
                "Advantage",
                "Caveat"
              ]
            },
            "rows": {
              "tr": [
                [
                  "Sunucuda Unbound/AdGuard Home (10.8.0.1)",
                  "Sorgular sizin kontrolünüzde; filtreleme/önbellek",
                  "Sunucu günlükleri gizlilik riski olabilir; minimal log tutun"
                ],
                [
                  "Genel çözümleyici (9.9.9.9, 1.1.1.1)",
                  "Kurulumu kolay, genellikle hızlı",
                  "Sağlayıcı sorgularınızı görebilir; politika ve güvenilirlik değerlendirin"
                ],
                [
                  "Yerel ağ DNS'i",
                  "Ev cihaz adlarını çözebilir",
                  "VPN tam tünelde sızıntı yapabilir; bölünmüş tünelde bilinçli seçin"
                ]
              ],
              "en": [
                [
                  "Unbound/AdGuard Home on the server (10.8.0.1)",
                  "Queries under your control; filtering/caching",
                  "Server logs can be a privacy risk; keep minimal logs"
                ],
                [
                  "Public resolver (9.9.9.9, 1.1.1.1)",
                  "Easy setup, usually fast",
                  "The provider can see your queries; assess policy and trust"
                ],
                [
                  "Local LAN DNS",
                  "Can resolve home device names",
                  "May leak in a full tunnel; choose deliberately in split tunnel"
                ]
              ]
            }
          },
          {
            "type": "code",
            "label": {
              "tr": "Sunucuda basit bir DNS çözümleyici (Unbound)",
              "en": "A simple DNS resolver on the server (Unbound)"
            },
            "text": "# Install Unbound on Debian/Ubuntu\nsudo apt install -y unbound\n\n# Listen only on the WireGuard address and allow only VPN clients\nsudo tee /etc/unbound/unbound.conf.d/wireguard.conf >/dev/null <<'EOF'\nserver:\n    interface: 10.8.0.1\n    access-control: 10.8.0.0/24 allow\n    verbosity: 1\nEOF\n\nsudo systemctl restart unbound\n# Test from a connected client: dig example.com @10.8.0.1",
            "note": {
              "tr": "Sunucu üzerindeki DNS çözümleyici de düzenli güncellenmeli ve dışarıya açık olmamalıdır. Yalnızca `wg0` arayüzünde dinlediğini `ss -lunp` ile doğrulayın.",
              "en": "The resolver on the server must also be updated and must not be exposed externally. Verify with `ss -lunp` that it listens only on the `wg0` address."
            }
          },
          {
            "type": "p",
            "text": {
              "tr": "Sızıntı testi için tarayıcıdan bir DNS sızıntı testi çalıştırın ve görünen DNS sunucusunun VPS'inizin adresi olduğunu doğrulayın. IPv6'da `AllowedIPs` içinde `::/0` yoksa IPv6 trafiği tünel dışına çıkabilir; ya IPv6'yı tünelden geçirin ya da istemcide bilinçli olarak kapatın. Ayrıca çıkış IP'nizin sağlayıcıya ait olduğunu `curl -s https://ifconfig.me` gibi bir servisle kontrol edin.",
              "en": "To test for leaks, run a browser DNS leak test and confirm the visible DNS server is your VPS address. If `::/0` is missing from IPv6 `AllowedIPs`, IPv6 traffic may bypass the tunnel; either route IPv6 through it or disable IPv6 deliberately on the client. Also confirm the exit IP belongs to your provider with a service such as `curl -s https://ifconfig.me`."
            }
          }
        ]
      },
      {
        "id": "split-tunnel",
        "icon": "git-branch",
        "title": {
          "tr": "Bölünmüş tünel, ev ağına erişim ve site-to-site",
          "en": "Split tunnelling, home LAN access and site-to-site"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "Bölünmüş tünelde yalnızca belirli ağlar VPN üzerinden gider; diğer trafik doğrudan internete çıkar. Bu, ev sunucunuza veya ofis iç ağınıza erişirken internet hızınızı düşürmez. Ancak şirket ağınıza bağlanırken trafiğin bir kısmının VPN dışından çıkması politika ihlali olabilir; kurumsal kullanımda tam tünel tercih edin.",
              "en": "In split tunnelling only selected networks go through the VPN; other traffic goes directly to the internet. This preserves your internet speed while accessing a home server or office LAN. However, for corporate access, part of the traffic exiting outside the VPN may violate policy; prefer a full tunnel for work."
            }
          },
          {
            "type": "table",
            "headers": {
              "tr": [
                "Kullanım",
                "Önerilen mod",
                "Neden"
              ],
              "en": [
                "Use case",
                "Recommended mode",
                "Why"
              ]
            },
            "rows": {
              "tr": [
                [
                  "Halka açık Wi-Fi'de gezinme",
                  "Tam tünel",
                  "Tüm trafik sunucu üzerinden şifrelenir"
                ],
                [
                  "Ev sunucusuna dosya erişimi",
                  "Bölünmüş tünel",
                  "Yalnızca ev alt ağı tünele girer, hız düşmez"
                ],
                [
                  "Şirket içi kaynaklara erişim",
                  "Kurum politikasına göre",
                  "Kaynak erişimi ve cihaz uyumu birlikte değerlendirilmeli"
                ],
                [
                  "İki şube ağı arasında bağlantı",
                  "Site-to-site / routed",
                  "Sunucu iki ağı yönlendirir; erişim kuralları merkezi yönetilir"
                ]
              ],
              "en": [
                [
                  "Browsing on public Wi-Fi",
                  "Full tunnel",
                  "All traffic is encrypted through the server"
                ],
                [
                  "Accessing a home server",
                  "Split tunnel",
                  "Only the home subnet uses the tunnel; speed stays high"
                ],
                [
                  "Accessing internal company resources",
                  "According to policy",
                  "Weigh resource access and device compliance together"
                ],
                [
                  "Linking two branch networks",
                  "Site-to-site / routed",
                  "The server routes between networks; access rules are centrally managed"
                ]
              ]
            }
          },
          {
            "type": "p",
            "text": {
              "tr": "Ev ağına erişim için sunucunun ev alt ağına (`192.168.1.0/24`) rota bilmesi veya ev router'ının VPN sunucusuna giden trafiği yönlendirmesi gerekir. İki uçlu site-to-site kurulumda her iki tarafta `AllowedIPs` karşılıklı alt ağları içerir ve sunucuda `forward` zinciriyle yalnızca gerekli portlar açılır. Bu, ileri düzey bir ağ yapılandırmasıdır; önce laboratuvarda test edin.",
              "en": "For home LAN access, the server must know a route to the home subnet (`192.168.1.0/24`) or the home router must route traffic toward the VPN server. In a two-site setup, both sides' `AllowedIPs` include the peer subnets and only required ports are allowed in the server's `forward` chain. This is advanced networking; test it in a lab first."
            }
          }
        ]
      },
      {
        "id": "wg-easy",
        "icon": "layout-dashboard",
        "title": {
          "tr": "wg-easy: web arayüzüyle daha kolay yönetim",
          "en": "wg-easy: easier management through a web UI"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "Komut satırında birden fazla istemci yönetmek istemiyorsanız wg-easy, WireGuard'ı Docker konteyneri içinde web tabanlı bir yönetim paneliyle paketler. İstemci ekleme, QR kod üretme, süreli hesap ve istatistik gibi işleri kolaylaştırır. Karşılığında ek bir servis, panel güvenliği ve konteyner güncelleme yükü getirir; panel mutlaka bir ters vekil ve TLS arkasında tutulmalıdır.",
              "en": "If you do not want to manage multiple clients from the command line, wg-easy packages WireGuard in a Docker container with a web-based admin panel. It simplifies adding clients, generating QR codes, expiring accounts and statistics. In return it adds another service, panel security and container update overhead; keep the panel behind a reverse proxy and TLS."
            }
          },
          {
            "type": "code",
            "label": {
              "tr": "wg-easy resmî Docker Compose kurulumu",
              "en": "Official wg-easy Docker Compose installation"
            },
            "text": "# Create a directory for the compose file and configuration\nsudo mkdir -p /etc/docker/containers/wg-easy\n\n# Download the upstream example compose file (pin the image major version)\nsudo curl -o /etc/docker/containers/wg-easy/docker-compose.yml \\\n  https://raw.githubusercontent.com/wg-easy/wg-easy/master/docker-compose.yml\n\ncd /etc/docker/containers/wg-easy\nsudo docker compose up -d\n\n# Open only UDP 51820 to the internet; reach the web UI through a TLS proxy\nsudo ufw allow 51820/udp\nsudo docker compose ps",
            "note": {
              "tr": "Bu dosya `ghcr.io/wg-easy/wg-easy:15` imajını kullanır ve 51821/tcp yönetim panelini açar. Panel portunu internete doğrudan açmak yerine Caddy/Traefik/Nginx ile TLS arkasına alın; yönetim paneline güçlü parola ve mümkünse OIDC/2FA ekleyin.",
              "en": "This file uses the `ghcr.io/wg-easy/wg-easy:15` image and publishes 51821/tcp for the admin UI. Do not expose the admin port directly; put it behind Caddy/Traefik/Nginx with TLS, a strong password and OIDC/2FA if possible."
            }
          },
          {
            "type": "p",
            "text": {
              "tr": "wg-easy verileri `/etc/wireguard` biriminde (named volume veya bağlı dizin) tutar. Bu birimi düzenli olarak şifreli yedekleyin; panelin açık olduğu sürece güncellemeleri takip edin. Kurumsal ortamda tek yönetici hesabının ele geçirilmesi tüm VPN erişimini açar; bu yüzden yönetim paneline erişimi IP kısıtı veya ek kimlik doğrulama ile sınırlayın.",
              "en": "wg-easy stores data in a `/etc/wireguard` volume (named volume or bind mount). Back it up encrypted regularly and follow updates while the panel is exposed. In an organisation, compromise of the single admin account unlocks all VPN access; restrict panel access by IP or additional authentication."
            }
          }
        ]
      },
      {
        "id": "alternatives",
        "icon": "layers",
        "title": {
          "tr": "Alternatifler: OpenVPN, PiVPN, Headscale ve AmneziaWG",
          "en": "Alternatives: OpenVPN, PiVPN, Headscale and AmneziaWG"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "WireGuard çoğu kişisel ve küçük kurumsal senaryoda ilk tercihtir: hızlı, sade ve denetlenebilir kod. Ancak UDP engellenen ağlarda, merkezi yönetim gerektiren ekiplerde veya karmaşık kimlik doğrulama ihtiyaçlarında başka araçlar daha uygun olabilir. Seçimi yapmadan önce tehdit modelinizi ve ağ kısıtlarınızı yazılı hale getirin.",
              "en": "WireGuard is the first choice for most personal and small organisational scenarios: fast, simple and auditable code. However, tools differ for networks blocking UDP, teams needing central management or complex authentication requirements. Write down your threat model and network constraints before choosing."
            }
          },
          {
            "type": "table",
            "headers": {
              "tr": [
                "Araç",
                "Güçlü yanı",
                "Ne zaman tercih edilir?"
              ],
              "en": [
                "Tool",
                "Strength",
                "When to choose it"
              ]
            },
            "rows": {
              "tr": [
                [
                  "Elle WireGuard",
                  "Tam kontrol, minimum bağımlılık, şeffaf yapılandırma",
                  "Birkaç kullanıcı ve öğrenme/denetim isteyenler"
                ],
                [
                  "wg-easy",
                  "Web paneli, QR, kolay istemci yönetimi",
                  "Küçük ekip veya kendi panelinden hızlı yönetim isteyenler"
                ],
                [
                  "OpenVPN",
                  "TCP 443 desteği, olgun ekosistem, sertifika tabanlı PKI",
                  "UDP engelli ağlar veya eski istemci uyumluluğu"
                ],
                [
                  "PiVPN",
                  "WireGuard veya OpenVPN için etkileşimli kolay kurulum",
                  "Raspberry Pi/ev sunucusunda hızlı başlangıç"
                ],
                [
                  "Headscale / Tailscale",
                  "Mesh ağ, cihazlar arası erişim, merkezi kimlik (self-hosted Headscale)",
                  "Çok sayıda cihaz arasında esnek iç ağ"
                ],
                [
                  "AmneziaWG",
                  "WireGuard tabanlı gizleme (obfuscation)",
                  "DPI/engelleme yoğun ağlarda ek araştırma gerektirir"
                ]
              ],
              "en": [
                [
                  "Manual WireGuard",
                  "Full control, minimal dependencies, transparent config",
                  "A few users and those who want to learn/audit"
                ],
                [
                  "wg-easy",
                  "Web UI, QR codes, easy client management",
                  "Small teams or those wanting quick UI management"
                ],
                [
                  "OpenVPN",
                  "TCP 443 support, mature ecosystem, certificate-based PKI",
                  "UDP-blocked networks or legacy client compatibility"
                ],
                [
                  "PiVPN",
                  "Interactive easy setup for WireGuard or OpenVPN",
                  "Quick start on a Raspberry Pi/home server"
                ],
                [
                  "Headscale / Tailscale",
                  "Mesh networking, device-to-device access, central identity (self-hosted Headscale)",
                  "Flexible internal network across many devices"
                ],
                [
                  "AmneziaWG",
                  "WireGuard-based obfuscation",
                  "Networks with heavy DPI/blocking; requires extra research"
                ]
              ]
            }
          },
          {
            "type": "callout",
            "tone": "info",
            "title": {
              "tr": "OpenVPN'i TCP 443 üzerinde deneyin",
              "en": "Try OpenVPN on TCP 443"
            },
            "text": {
              "tr": "UDP 51820 engellenen bir ağdaysanız OpenVPN TCP 443 birçok güvenlik duvarını aşabilir; ancak gecikme artar. Aynı sunucuda ikisini birlikte çalıştırmak port ve güvenlik karmaşası yaratacağından önce tek çözümü düzgün kurun.",
              "en": "If UDP 51820 is blocked, OpenVPN over TCP 443 can pass many firewalls, at the cost of latency. Running both on the same host complicates ports and security; get one solution right first."
            }
          }
        ]
      },
      {
        "id": "hardening",
        "icon": "activity",
        "title": {
          "tr": "Sunucu sertleştirme, izleme, yedek ve anahtar rotasyonu",
          "en": "Server hardening, monitoring, backup and key rotation"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "VPN sunucusu internete açık bir makinedir; güvenlik duvarı ve WireGuard tek başına yeterli değildir. İşletim sistemi güncellemelerini otomatikleştirin, yalnızca gerekli paketleri kurun, SSH erişimini kısıtlayın ve günlükleri düzenli inceleyin. Sunucunun ele geçirilmesi tüm VPN trafiğinizin ve istemci anahtarlarınızın açığa çıkması anlamına gelir; bu yüzden yedekleri şifreli tutun ve erişim yetkilerini sınırlayın.",
              "en": "A VPN server is an internet-facing machine; a firewall and WireGuard alone are not enough. Automate OS updates, install only required packages, restrict SSH access and review logs regularly. Compromise of the server exposes all VPN traffic and client keys, so keep backups encrypted and limit access."
            }
          },
          {
            "type": "code",
            "label": {
              "tr": "İzleme, yedek ve istemci iptali",
              "en": "Monitoring, backups and client revocation"
            },
            "text": "# Show connected peers, transfer counters and latest handshakes\nsudo wg show\n\n# Check the WireGuard service and recent logs\nsudo systemctl status wg-quick@wg0 --no-pager\nsudo journalctl -u wg-quick@wg0 -n 100 --no-pager\n\n# Encrypted backup of /etc/wireguard (includes private keys)\nsudo tar -C /etc -czf - wireguard | gpg -c -o /root/wireguard-backup-$(date +%F).tar.gz.gpg\n\n# Remove a lost client: delete its [Peer] block, then reload\nsudo wg syncconf wg0 <(sudo wg-quick strip wg0)",
            "note": {
              "tr": "`gpg -c` parola sorar; parolayı ayrı ve güvenli bir yerde saklayın. İstemci iptalinden sonra `sudo wg show` çıktısında peer'ın kalmadığını doğrulayın.",
              "en": "`gpg -c` prompts for a passphrase; store it separately and safely. After revoking a client, confirm the peer is gone in `sudo wg show`."
            }
          },
          {
            "type": "list",
            "items": [
              {
                "tr": "Her istemci için ayrı anahtar kullanın; kullanılmayanları silin.",
                "en": "Use a separate key per client and remove unused peers."
              },
              {
                "tr": "SSH'ta parola girişini kapatın, sudo'yu sınırlayın ve yönetim erişimini VPN veya kısıtlı IP'lere daraltın.",
                "en": "Disable SSH password login, limit sudo and restrict admin access to the VPN or allowlisted IPs."
              },
              {
                "tr": "Sunucu saatini NTP ile senkronize tutun; WireGuard ve sertifika tabanlı sistemlerde saat kayması sorun çıkarır.",
                "en": "Keep the clock synced via NTP; time skew breaks WireGuard handshakes and certificate-based systems."
              },
              {
                "tr": "Günlüklerde kimlik bilgisi veya tam URL tutmayın; saklama süresini belirleyin.",
                "en": "Do not log credentials or full URLs; define a retention period."
              },
              {
                "tr": "Acil durumda VPS sağlayıcısı panelinden sunucuyu izole edebileceğiniz bir prosedür yazın.",
                "en": "Write a procedure to isolate the server from the VPS control panel in an emergency."
              }
            ]
          }
        ]
      },
      {
        "id": "troubleshooting",
        "icon": "bug",
        "title": {
          "tr": "Sorun giderme: el sıkışma, DNS, MTU ve engellenen UDP",
          "en": "Troubleshooting: handshake, DNS, MTU and blocked UDP"
        },
        "blocks": [
          {
            "type": "table",
            "headers": {
              "tr": [
                "Belirti",
                "Kontrol edilecekler",
                "Çözüm"
              ],
              "en": [
                "Symptom",
                "What to check",
                "Fix"
              ]
            },
            "rows": {
              "tr": [
                [
                  "`wg show` el sıkışma göstermiyor",
                  "UDP 51820 açık mı, Endpoint doğru mu, anahtarlar eşleşiyor mu?",
                  "Güvenlik duvarı, sağlayıcı güvenlik grubu ve `Endpoint` alanını düzeltin"
                ],
                [
                  "El sıkışma var, internet yok",
                  "IP forwarding, NAT, `AllowedIPs`, istemci routu",
                  "`sysctl net.ipv4.ip_forward`, `PostUp` ve NAT kurallarını doğrulayın"
                ],
                [
                  "Adlar çözülmüyor, IP çalışıyor",
                  "`DNS` satırı, sunucuda çözümleyici, AllowedIPs",
                  "Sunucuda Unbound/AdGuard kurun veya geçici olarak `9.9.9.9` kullanın"
                ],
                [
                  "Bağlantı kuruluyor ama ağır/kesik",
                  "MTU ve PMTU, ICMP engeli, IPv6",
                  "WireGuard `[Interface]` altına `MTU = 1380` deneyin; IPv6 yönlendirmesini kontrol edin"
                ],
                [
                  "Wi-Fi'de çalışıyor, mobilde çalışmıyor",
                  "UDP engeli, operatör NAT'ı",
                  "Farklı UDP portu veya OpenVPN TCP 443 deneyin"
                ],
                [
                  "Yeni peer bağlanmıyor",
                  "Sunucuda `[Peer]` var mı, istemci IP'si çakışıyor mu?",
                  "Benzersiz `/32` adres atayıp servisi yeniden yükleyin"
                ]
              ],
              "en": [
                [
                  "`wg show` shows no handshake",
                  "Is UDP 51820 open, is Endpoint correct, do keys match?",
                  "Fix the firewall, provider security group and `Endpoint`"
                ],
                [
                  "Handshake works, no internet",
                  "IP forwarding, NAT, `AllowedIPs`, client route",
                  "Verify `sysctl net.ipv4.ip_forward`, `PostUp` and NAT rules"
                ],
                [
                  "Names fail, IP works",
                  "`DNS` line, resolver on server, AllowedIPs",
                  "Run Unbound/AdGuard or temporarily use `9.9.9.9`"
                ],
                [
                  "Connected but slow/stalling",
                  "MTU/PMTU, ICMP blocking, IPv6",
                  "Try `MTU = 1380` under WireGuard `[Interface]`; check IPv6 routing"
                ],
                [
                  "Works on Wi-Fi, not on mobile",
                  "UDP blocking, carrier NAT",
                  "Try another UDP port or OpenVPN TCP 443"
                ],
                [
                  "New peer cannot connect",
                  "Is the `[Peer]` on the server, is the client IP unique?",
                  "Assign a unique `/32` and reload the service"
                ]
              ]
            }
          },
          {
            "type": "code",
            "label": {
              "tr": "Hızlı tanılama komutları",
              "en": "Quick diagnostic commands"
            },
            "text": "# On the server: is WireGuard listening and are handshakes happening?\nsudo wg show\nsudo ss -lunp | grep 51820\nsudo tcpdump -ni any udp port 51820 -c 20\n\n# Check forwarding and kernel counters\nsysctl net.ipv4.ip_forward\nsudo nft list ruleset | grep -E 'wg0|masquerade' || sudo iptables -t nat -S\n\n# On the client: inspect routes, DNS and test the tunnel gateway\nip route\nresolvectl status\nping -c 3 10.8.0.1",
            "note": {
              "tr": "`tcpdump` çıktısında sunucuya hiç paket gelmiyorsa sorun ağ/güvenlik duvarındadır; paket gelip el sıkışma yoksa anahtarları ve `Endpoint` alanını kontrol edin.",
              "en": "If `tcpdump` shows no packets arriving at the server, the problem is network/firewall; if packets arrive but no handshake completes, check keys and `Endpoint`."
            }
          },
          {
            "type": "callout",
            "tone": "warn",
            "title": {
              "tr": "Kurumsal ağlarda VPN kullanımı",
              "en": "VPN use on corporate networks"
            },
            "text": {
              "tr": "İşyeri veya okul ağlarında izinsiz VPN tünelleri politika ihlali sayılabilir ve güvenlik duvarı tarafından engellenebilir. Kurumsal cihazlarda yalnızca onaylı çözümleri kullanın; kişisel sunucunuzda şirket verisi taşıyacaksanız kurumunuzun güvenlik ekibiyle görüşün.",
              "en": "Unauthorised VPN tunnels on work or school networks may violate policy and be blocked by the firewall. Use approved solutions on corporate devices; if you will carry company data through a personal server, consult your security team."
            }
          }
        ]
      },
      {
        "id": "checklist",
        "icon": "list",
        "title": {
          "tr": "Kurulum sonrası kontrol listesi ve sonraki adımlar",
          "en": "Post-setup checklist and next steps"
        },
        "blocks": [
          {
            "type": "checklist",
            "items": [
              {
                "tr": "Sunucu güncellendi, root ve parola SSH girişi kapatıldı, ikinci oturumla test edildi.",
                "en": "The server is updated, root and password SSH login are disabled, and a second session was tested."
              },
              {
                "tr": "Her cihaz için ayrı anahtar üretildi; `/etc/wireguard` izinleri 700/600.",
                "en": "Separate keys were generated per device; `/etc/wireguard` permissions are 700/600."
              },
              {
                "tr": "`wg0.conf` içinde çıkış arayüzü doğru yazıldı; servis açılışta etkin.",
                "en": "The egress interface is correct in `wg0.conf`; the service starts at boot."
              },
              {
                "tr": "Güvenlik duvarında yalnızca UDP 51820 ve yönetim erişimi açık.",
                "en": "Only UDP 51820 and administrative access are open in the firewall."
              },
              {
                "tr": "IP yönlendirme kalıcı; NAT/forward kuralları istemcide test edildi.",
                "en": "IP forwarding is persistent; NAT/forward rules were tested from a client."
              },
              {
                "tr": "Tam tünel ve bölünmüş tünel profilleri ayrı ayrı denendi.",
                "en": "Full-tunnel and split-tunnel profiles were tested separately."
              },
              {
                "tr": "DNS sızıntısı testi yapıldı; `DNS` satırı çalışan bir çözümleyiciyi gösteriyor.",
                "en": "A DNS leak test was performed; the `DNS` line points to a working resolver."
              },
              {
                "tr": "İstemci QR kodu ve özel anahtarlar güvenli saklandı; yedek şifreli.",
                "en": "Client QR codes and private keys are stored securely; backups are encrypted."
              },
              {
                "tr": "Kayıp cihaz için peer silme adımı ve güncelleme rutini belirlendi.",
                "en": "A peer-revocation step and update routine are defined for lost devices."
              },
              {
                "tr": "Kullanım amacı, günlük politikası ve yasal sınırlar yazılı hale getirildi.",
                "en": "Purpose, logging policy and legal boundaries are documented."
              }
            ]
          },
          {
            "type": "cta",
            "title": {
              "tr": "Ağ ve sunucu güvenliğini derinleştirin",
              "en": "Deepen your network and server security"
            },
            "text": {
              "tr": "VPN sunucunuzu yayına aldıktan sonra güvenlik duvarı kurallarını sıkılaştırmak ve ev sunucusuyla birlikte çalıştırmak için ilgili rehberlere göz atın.",
              "en": "After putting your VPN server online, review the related guides to tighten firewall rules and run it alongside a home server."
            },
            "actions": [
              {
                "href": "article.html?id=linux-firewall-and-networking-basics",
                "icon": "shield-check",
                "label": {
                  "tr": "Güvenlik duvarı ve ağ temelleri",
                  "en": "Firewall and networking basics"
                }
              },
              {
                "href": "article.html?id=privacy-and-security-guide",
                "kind": "secondary",
                "icon": "lock",
                "label": {
                  "tr": "Gizlilik ve güvenlik rehberi",
                  "en": "Privacy and security guide"
                }
              }
            ]
          }
        ]
      },
      {
        "id": "video-resources",
        "icon": "clapperboard",
        "title": {
          "tr": "Videolu kaynaklar ve rehberler",
          "en": "Video sources and guides"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "Yazılı adımları görsel olarak takip etmek isterseniz aşağıdaki iki videoyu kullanabilirsiniz. İlk video İngilizce olarak kendi WireGuard VPN sunucunuzu kurmayı ve neden VPN şirketlerine güvenmek yerine kendi sunucunuzu yönetebileceğinizi anlatır; ikinci video Türkçe olarak evde kendi VPN'inizi kurma sürecini 2025 itibarıyla güncel adımlarla gösterir.",
              "en": "Use the two videos below to follow the written steps visually. The first explains how to host your own WireGuard VPN server and why you might own it rather than trust VPN companies, in English; the second is a 2025 Turkish walkthrough of building your own VPN at home."
            }
          },
          {
            "type": "videos",
            "items": [
              {
                "id": "O2mxQSqvsaM",
                "url": "https://www.youtube.com/watch?v=O2mxQSqvsaM",
                "title": {
                  "tr": "Is it time to Stop Trusting VPN Companies? Host Your Own (WireGuard getting started guide)",
                  "en": "Is it time to Stop Trusting VPN Companies? Host Your Own (WireGuard getting started guide)"
                },
                "source": {
                  "tr": "David Bombal (İngilizce)",
                  "en": "David Bombal (English)"
                },
                "description": {
                  "tr": "Kendi WireGuard VPN sunucunuzu kurmaya başlangıç rehberi; neden kendi sunucunuzu yönetebileceğinizi ve temel adımları ele alır.",
                  "en": "A getting-started guide to hosting your own WireGuard VPN server, covering why self-hosting matters and the core setup steps."
                }
              },
              {
                "id": "YFIUYxDiIzE",
                "url": "https://www.youtube.com/watch?v=YFIUYxDiIzE",
                "title": {
                  "tr": "Evde Kendi VPN'ini Yap! - 2025 Tam Rehber",
                  "en": "Evde Kendi VPN'ini Yap! - 2025 Tam Rehber"
                },
                "source": {
                  "tr": "Yusuf İpek (Türkçe)",
                  "en": "Yusuf İpek (Turkish)"
                },
                "description": {
                  "tr": "Türkçe anlatımla evde kendi VPN sunucunuzu kurma ve kullanma sürecini adım adım gösterir.",
                  "en": "A Turkish step-by-step walkthrough of building and using your own VPN server at home."
                }
              }
            ]
          },
          {
            "type": "videos",
            "title": {
              "tr": "Ek videolar",
              "en": "Extra videos"
            },
            "text": {
              "tr": "İki ek kaynak: ilki İngilizce olarak WireGuard VPN'i kendi sunucunuzda kurmayı sade bir anlatımla gösterir; ikincisi Türkçe olarak 13 dakikada VPN sunucusu kurmayı anlatır.",
              "en": "Two extras: the first shows building your own WireGuard VPN server in English in a concise walkthrough; the second explains setting up a VPN server in 13 minutes in Turkish."
            },
            "items": [
              {
                "id": "5NJ6V8i1Xd8",
                "url": "https://www.youtube.com/watch?v=5NJ6V8i1Xd8",
                "title": {
                  "tr": "Build your OWN WireGuard VPN! Here's how",
                  "en": "Build your OWN WireGuard VPN! Here's how"
                },
                "source": {
                  "tr": "Jeff Geerling (İngilizce)",
                  "en": "Jeff Geerling (English)"
                },
                "description": {
                  "tr": "WireGuard sunucusu ve istemcisini kurup bağlantıyı test etmeyi uygulamalı gösterir.",
                  "en": "A hands-on demonstration of setting up a WireGuard server and client and testing the connection."
                }
              },
              {
                "id": "X06u5AM_2F0",
                "url": "https://www.youtube.com/watch?v=X06u5AM_2F0",
                "title": {
                  "tr": "13 Dakikada VPN Sunucusu Kur (tecrübeye gerek yok)",
                  "en": "13 Dakikada VPN Sunucusu Kur (tecrübeye gerek yok)"
                },
                "source": {
                  "tr": "Yusuf İpek (Türkçe)",
                  "en": "Yusuf İpek (Turkish)"
                },
                "description": {
                  "tr": "Sıfırdan VPN sunucusu kurulumunu kısa ve anlaşılır adımlarla anlatır.",
                  "en": "Explains setting up a VPN server from scratch in short, clear steps."
                }
              }
            ]
          }
        ]
      },
      {
        "id": "additional-resources",
        "icon": "link",
        "title": {
          "tr": "Ek kaynaklar ve güvenilir bağlantılar",
          "en": "Additional resources and trusted links"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "WireGuard ve alternatiflerini resmî belgelerden öğrenmek, kurulum adımlarını doğrulamak ve güvenlik kararlarınızı sağlam kaynaklara dayandırmak için aşağıdaki sekiz güvenilir bağlantıyı kullanabilirsiniz.",
              "en": "Use the eight trusted links below to learn WireGuard and its alternatives from official documentation, verify installation steps and ground your security decisions in reliable sources."
            }
          },
          {
            "type": "links",
            "items": [
              {
                "href": "https://www.wireguard.com/quickstart/",
                "external": true,
                "label": "WireGuard — Quick Start",
                "text": {
                  "tr": "Resmî hızlı başlangıç: anahtar üretimi, sunucu ve istemci yapılandırması.",
                  "en": "Official quick start: key generation, server and client configuration."
                }
              },
              {
                "href": "https://www.wireguard.com/protocol/",
                "external": true,
                "label": "WireGuard — Protocol",
                "text": {
                  "tr": "WireGuard protokolünün tasarımı, kriptografik yapı taşları ve teknik belgesi.",
                  "en": "The design, cryptographic building blocks and technical documentation of the WireGuard protocol."
                }
              },
              {
                "href": "https://wiki.archlinux.org/title/WireGuard",
                "external": true,
                "label": "Arch Wiki — WireGuard",
                "text": {
                  "tr": "Linux üzerinde WireGuard kurulumu, yönlendirme, NAT ve sorun giderme örnekleri.",
                  "en": "WireGuard setup, routing, NAT and troubleshooting examples on Linux."
                }
              },
              {
                "href": "https://github.com/wg-easy/wg-easy",
                "external": true,
                "label": "wg-easy (GitHub)",
                "text": {
                  "tr": "WireGuard için web arayüzlü açık kaynak yönetim aracı; Docker kurulumu ve belgeleri.",
                  "en": "Open-source web UI management tool for WireGuard; Docker setup and documentation."
                }
              },
              {
                "href": "https://openvpn.net/community-docs/how-to/",
                "external": true,
                "label": "OpenVPN Community — How-To",
                "text": {
                  "tr": "OpenVPN Community Edition için resmî kurulum ve yapılandırma rehberi.",
                  "en": "Official installation and configuration guide for OpenVPN Community Edition."
                }
              },
              {
                "href": "https://docs.pivpn.io/",
                "external": true,
                "label": "PiVPN Documentation",
                "text": {
                  "tr": "Raspberry Pi veya Linux sunucuda WireGuard/OpenVPN kurulumunu kolaylaştıran PiVPN belgeleri.",
                  "en": "Documentation for PiVPN, which simplifies WireGuard/OpenVPN setup on Raspberry Pi or Linux servers."
                }
              },
              {
                "href": "https://headscale.net/stable/",
                "external": true,
                "label": "Headscale Documentation",
                "text": {
                  "tr": "Tailscale istemcileriyle kullanılan kendi sunucunuzda barındırılan mesh kontrol düzlemi.",
                  "en": "Self-hosted mesh control plane for use with Tailscale clients."
                }
              },
              {
                "href": "https://ssd.eff.org/module/choosing-vpn-thats-right-you",
                "external": true,
                "label": "EFF — Choosing the VPN That's Right for You",
                "text": {
                  "tr": "VPN seçerken tehdit modeli, günlük politikası ve güvenilirlik sorularını değerlendiren rehber.",
                  "en": "A guide to evaluating threat model, logging policy and trust when choosing a VPN."
                }
              }
            ]
          }
        ]
      }
    ]
  }
]);
