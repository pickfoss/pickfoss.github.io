window.LP = window.LP || {};

LP.data.addArticles([
{
    id: "build-your-own-home-server",
    category: "network-server",
    order: 7,
    icon: "server",
    tone: "teal",
    published: "2026-12-23",
    updated: "2026-12-23",
    readingTime: 38,
    level: { tr: "Başlangıç", en: "Beginner" },
    title: {
      tr: "Kendi Sunucunu Kur: Eski Bilgisayar veya Raspberry Pi ile Açık Kaynak Ev Sunucusu",
      en: "Build Your Own Server: An Open-Source Home Server Guide with an Old PC or Raspberry Pi"
    },
    summary: {
      tr: "Eski bir bilgisayarı, mini PC'yi veya Raspberry Pi'yi kullanarak kendi bulut depolama, fotoğraf, DNS, medya ve parola servislerinizi barındırın. Donanım seçiminden Docker'a, Nextcloud, Immich, Pi-hole, Jellyfin ve Vaultwarden kurulumundan uzak erişim, yedekleme ve güvenliğe kadar adım adım uygulamalı rehber.",
      en: "Turn an old computer, a mini PC, or a Raspberry Pi into your own cloud storage, photo library, DNS filter, media server, and password vault. A step-by-step, hands-on guide from hardware choice and Docker to Nextcloud, Immich, Pi-hole, Jellyfin, and Vaultwarden, plus remote access, backups, and security."
    },
    highlights: {
      tr: [
        "Eski PC, mini PC ve Raspberry Pi karşılaştırması; ilk servis için doğru donanım",
        "Debian/Ubuntu üzerinde SSH güvenliği, Docker ve Docker Compose temelleri",
        "Nextcloud, Immich, Pi-hole, Jellyfin ve Vaultwarden için hazır Compose yapılandırmaları",
        "Port açmadan Tailscale/WireGuard ile erişim, Caddy ile HTTPS, 3-2-1 yedekleme ve sorun giderme"
      ],
      en: [
        "Old PC vs. mini PC vs. Raspberry Pi, and choosing the right hardware for your first service",
        "SSH hardening, Docker, and Docker Compose fundamentals on Debian/Ubuntu",
        "Ready-to-use Compose configurations for Nextcloud, Immich, Pi-hole, Jellyfin, and Vaultwarden",
        "Access without port forwarding via Tailscale/WireGuard, HTTPS with Caddy, 3-2-1 backups, and troubleshooting"
      ]
    },
    tags: {
      tr: ["Ev Sunucusu", "Kendi Sunucun", "Docker", "Nextcloud", "Immich", "Linux", "Gizlilik"],
      en: ["Home Server", "Self-Hosting", "Docker", "Nextcloud", "Immich", "Linux", "Privacy"]
    },
    sections: [
      {
        id: "why-self-host",
        icon: "server",
        title: {
          tr: "Neden kendi sunucun? Gizlilik, bağımsızlık ve gerçekçi beklentiler",
          en: "Why run your own server? Privacy, independence, and realistic expectations"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "Bulut hizmetleri kullanışlıdır; ancak aile fotoğrafları, belgeler, parolalar ve notlar başkasının diskinde ve başkasının kurallarıyla durur. Kendi sunucunu kurmak (self-hosting), kullanmadığınız bir bilgisayarı, mini PC'yi veya Raspberry Pi'yi sürekli açık bırakıp açık kaynak servisleri bu makinede çalıştırmak demektir. Nextcloud ile dosya ve takviminizi, Immich ile fotoğraf arşivinizi, Jellyfin ile medya kitaplığınızı, Vaultwarden ile parolalarınızı tek bir kutuda toplayabilirsiniz.",
              en: "Cloud services are convenient, but family photos, documents, passwords, and notes sit on someone else's disk under someone else's rules. Self-hosting means keeping an unused computer, a mini PC, or a Raspberry Pi always on and running open-source services on that machine. You can bring your files and calendar together with Nextcloud, your photo library with Immich, your media with Jellyfin, and your passwords with Vaultwarden — all in one box."
            }
          },
          {
            type: "checklist",
            items: [
              {
                tr: "Verileriniz sizin donanımınızda kalır; ev ağınızdan çıkmak zorunda değildir.",
                en: "Your data stays on your own hardware and never has to leave your home network."
              },
              {
                tr: "Aylık depolama aboneliği ve kota derdi ortadan kalkar; diski dolduğunda yeni disk eklersiniz.",
                en: "Monthly storage subscriptions and quotas disappear; when a disk fills up, you add another disk."
              },
              {
                tr: "İnternet kesildiğinde bile ev içinden dosyalarınıza, fotoğraflarınıza ve medyanıza erişebilirsiniz.",
                en: "Even when the internet drops, you can still reach your files, photos, and media from home."
              },
              {
                tr: "Hangi yazılımın hangi sürümle çalıştığını, hangi verinin nereye gittiğini siz belirlersiniz.",
                en: "You decide which software runs at which version and where every piece of data goes."
              },
              {
                tr: "Konteyner, ağ, yedekleme ve güvenlik konularında gerçek bir beceri kazanırsınız.",
                en: "You gain practical skills in containers, networking, backups, and security."
              }
            ]
          },
          {
            type: "callout",
            tone: "warn",
            title: {
              tr: "Kendi sunucun ücretsiz değildir",
              en: "Your own server is not free"
            },
            text: {
              tr: "Yaklaşık 5-15 W tüketen bir mini PC veya Raspberry Pi yıl boyunca elektrik harcar; eski masaüstü bunun birkaç katıdır. Ayrıca diskler zamanla arızalanır, yedek diski gerekir ve sistemin bakımı size düşer. Kendi sunucun, verinizin tek kopyası olmamalıdır: en az bir yedeği sunucunun dışında, tercihen çevrimdışı veya şifreli bir uzak konumda tutun.",
              en: "A mini PC or Raspberry Pi drawing 5-15 W costs electricity all year, and an old desktop uses several times more. Disks fail over time, you need backup disks, and upkeep falls on you. Your server must never be the only copy of your data: keep at least one backup off the machine, ideally offline or in an encrypted remote location."
            }
          },
          {
            type: "callout",
            tone: "tip",
            title: {
              tr: "Tek servisle başlayın",
              en: "Start with one service"
            },
            text: {
              tr: "Aynı hafta içinde beş servis kurmak yerine gerçekten her gün kullanacağınız bir tanesiyle başlayın; çoğu kişi için bu Nextcloud veya Immich olur. Kurulumu, yedeğini ve güncellemesini oturtmadan ikinci servise geçmeyin. Yeni bir konteyner yalnızca yeni bir kolaylık değil, aynı zamanda yeni bir güvenlik yüzeyi ve bakım işidir.",
              en: "Rather than installing five services in one week, start with the one you will genuinely use every day — for most people that is Nextcloud or Immich. Do not move to a second service until setup, backup, and updates feel routine. Every new container is not only a new convenience but also a new attack surface and maintenance task."
            }
          }
        ]
      },
      {
        id: "hardware",
        icon: "cpu",
        title: {
          tr: "Donanım seçimi: Eski bilgisayar, mini PC veya Raspberry Pi",
          en: "Choosing hardware: an old PC, mini PC, or Raspberry Pi"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "Ev sunucusunda asıl belirleyici güçlü bir işlemci değil; yeterli RAM, sağlıklı bir disk, kablolu ağ ve düşük güç tüketimidir. x86_64 donanım (eski masaüstü, dizüstü veya mini PC) neredeyse tüm konteyner imajlarıyla uyumludur. Raspberry Pi gibi ARM kartlar daha az elektrik harcar ve küçüktür; ancak bazı imajların ARM sürümü yoktur veya daha yavaş çalışır. Elinizde çalışan bir eski dizüstü veya masaüstü varsa ilk deneme için en ekonomik ve öğretici seçenektir.",
              en: "The deciding factors for a home server are not a powerful CPU but enough RAM, a healthy disk, wired networking, and low power draw. x86_64 hardware (an old desktop, laptop, or mini PC) is compatible with almost every container image. ARM boards such as the Raspberry Pi use less electricity and take little space, but some images lack ARM builds or run more slowly. If you already have a working old laptop or desktop, it is the cheapest and most educational way to start."
            }
          },
          {
            type: "table",
            headers: {
              tr: ["Senaryo", "Örnek donanım", "Önerilen bellek ve disk", "Dikkat edilecekler"],
              en: ["Scenario", "Example hardware", "Suggested RAM and storage", "Things to watch"]
            },
            rows: {
              tr: [
                ["İlk deneme, 1-2 servis", "Raspberry Pi 4/5 veya eski dizüstü", "4-8 GB RAM, 128 GB+ SSD", "Pi'de microSD yerine USB SSD veya NVMe kullanın; güç adaptörü ve soğutma önemli."],
                ["Nextcloud + birkaç servis", "Mini PC (Intel N100, i3, i5) veya eski masaüstü", "8-16 GB RAM, 256-512 GB SSD", "7/24 düşük tüketim ve sessizlik; fotoğraf arşivi için 1-2 TB ayrı disk düşünün."],
                ["Immich ve fotoğraf ağırlıklı kullanım", "Mini PC veya eski masaüstü", "En az 6 GB, önerilen 8 GB+ RAM; fotoğraf boyutu kadar disk", "Immich resmî belgeleri en az 6 GB RAM ve 2 çekirdek önerir; makine öğrenmesi ve yedekleme ek yük getirir."],
                ["Jellyfin ile medya akışı", "Mini PC veya eski masaüstü (Quick Sync/NVENC avantajlı)", "8-16 GB RAM, medya boyutuna göre HDD/SSD", "Video dönüştürme (transcoding) CPU'yu yorar; donanım hızlandırma büyük fark yaratır."],
                ["Aile veya küçük ekip", "Kule sunucu ya da güçlü mini PC", "16-32 GB RAM, RAID/ZFS + harici yedek", "RAID yedek değildir; mutlaka ayrı ve çevrimdışı bir yedek diski kullanın."]
              ],
              en: [
                ["First try, 1-2 services", "Raspberry Pi 4/5 or an old laptop", "4-8 GB RAM, 128 GB+ SSD", "On a Pi, use a USB SSD or NVMe instead of a microSD card; the power supply and cooling matter."],
                ["Nextcloud plus a few services", "Mini PC (Intel N100, i3, i5) or an old desktop", "8-16 GB RAM, 256-512 GB SSD", "Low 24/7 power draw and quiet operation; consider a separate 1-2 TB disk for photos."],
                ["Immich and photo-heavy use", "Mini PC or an old desktop", "At least 6 GB, 8 GB+ RAM recommended; storage to match your library", "Immich's official docs recommend at least 6 GB RAM and 2 cores; machine learning and backups add load."],
                ["Streaming with Jellyfin", "Mini PC or old desktop (Quick Sync/NVENC helps)", "8-16 GB RAM, HDD/SSD sized to your media", "Transcoding is CPU-heavy; hardware acceleration makes a big difference."],
                ["Family or small team", "Tower server or a capable mini PC", "16-32 GB RAM, RAID/ZFS plus an external backup", "RAID is not a backup; always keep a separate, offline backup disk."]
              ]
            }
          },
          {
            type: "checklist",
            items: [
              {
                tr: "Mümkünse Wi-Fi yerine Ethernet kablosu kullanın; kablosuz bağlantıdaki kopmalar servisleri erişilemez hâle getirir.",
                en: "Use an Ethernet cable rather than Wi-Fi where possible; wireless dropouts make services unreachable."
              },
              {
                tr: "Diskin sağlığını kontrol edin (örneğin smartmontools ile) ve mümkünse SSD kullanın; eski bir HDD'nin arızalanma riskini hesaba katın.",
                en: "Check disk health (for example with smartmontools) and prefer an SSD; factor in the failure risk of an old HDD."
              },
              {
                tr: "Kesintilerde veri kaybını önlemek için küçük bir UPS veya en azından ani güç kesintisine karşı bir plan edinin.",
                en: "Get a small UPS or at least a plan for sudden power cuts to avoid data loss during outages."
              },
              {
                tr: "Sunucuyu havalandırılan, tozsuz ve kablolarına takılmayacak bir yere koyun; 7/24 çalışacak bir cihazın ısınmasını takip edin.",
                en: "Place the server somewhere ventilated, dust-free, and out of the way of cables; keep an eye on temperatures for a machine running 24/7."
              }
            ]
          },
          {
            type: "callout",
            tone: "warn",
            title: {
              tr: "microSD kartlar kalıcı sunucu diski değildir",
              en: "microSD cards are not durable server disks"
            },
            text: {
              tr: "Raspberry Pi'nin microSD kartı sürekli yazma işlemleri altında zamanla yıpranır ve genellikle habersizce okunamaz hâle gelir. Kalıcı bir Pi sunucusunda USB SSD veya NVMe HAT kullanın, günlük yazımını azaltın ve yedeği asla karta güvenerek planlamayın. x86 donanımda da tek diskli kurulumda düzenli yedek şarttır.",
              en: "A Raspberry Pi's microSD card wears out under constant writes and often becomes unreadable without warning. On a permanent Pi server, use a USB SSD or an NVMe HAT, reduce logging, and never build your backup plan around the card. On x86 hardware with a single disk, regular backups are just as essential."
            }
          },
          {
            type: "p",
            text: {
              tr: "Bu rehberdeki komutlar Debian ve Ubuntu Server (LTS) üzerinde denenmiş akışı izler; Fedora, Pardus, Arch veya Raspberry Pi OS gibi dağıtımlarda paket adları ve bazı yollar değişebilir. Elinizde boşta duran bir bilgisayar yoksa sanal makine yazılımıyla (örneğin Proxmox veya VirtualBox) bu kurulumu önce bir sanal makinede deneyebilirsiniz; gerçek sunucuya geçtiğinizde neredeyse tüm adımlar aynı kalır.",
              en: "The commands in this guide follow a flow tested on Debian and Ubuntu Server (LTS); package names and some paths differ on distributions such as Fedora, Pardus, Arch, or Raspberry Pi OS. If you do not have a spare computer, you can first try this setup in a virtual machine (for example with Proxmox or VirtualBox); most steps stay the same when you move to real hardware."
            }
          }
        ]
      },
      {
        id: "system-setup",
        icon: "terminal",
        title: {
          tr: "Sunucu sistemini hazırla: dağıtım, SSH ve Docker",
          en: "Prepare the server OS: distribution, SSH, and Docker"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "Sunucuya grafik masaüstü kurmak zorunda değilsiniz; başsız (headless) bir Debian Stable veya Ubuntu Server LTS kurulumu daha az kaynak kullanır ve daha az güncelleme yüzeyi sunar. Kurulumdan sonra yönlendiricinizin DHCP ayarlarından sunucuya sabit bir IP ayırın; böylece adres değişmez ve erişim sorunları ortadan kalkar. Örneklerde sunucunun yerel adresinin 192.168.1.50 ve kullanıcı adının kullanici olduğunu varsayacağız.",
              en: "You do not need a graphical desktop on a server; a headless Debian Stable or Ubuntu Server LTS install uses fewer resources and offers a smaller update surface. After installation, reserve a fixed IP for the server in your router's DHCP settings so the address never changes and access problems disappear. The examples assume the server's LAN address is 192.168.1.50 and your username is kullanici."
            }
          },
          {
            type: "code",
            label: {
              tr: "1. Sistemi güncelleyin ve saat dilimini ayarlayın",
              en: "1. Update the system and set the timezone"
            },
            text: "sudo apt update && sudo apt full-upgrade -y\nsudo timedatectl set-timezone Europe/Istanbul\ntimedatectl",
            note: {
              tr: "Doğru saat dilimi log kayıtlarını ve zamanlanmış görevleri (cron) tutarlı kılar. Türkiye dışındaysanız kendi bölgenizi yazın; örneğin Almanya için Europe/Berlin.",
              en: "The correct timezone keeps log timestamps and scheduled jobs (cron) consistent. Outside Türkiye, use your own zone; for example Europe/Berlin for Germany."
            }
          },
          {
            type: "code",
            label: {
              tr: "2. SSH anahtarı oluşturup sunucuya kopyalayın (kendi bilgisayarınızda çalıştırın)",
              en: "2. Create an SSH key and copy it to the server (run this on your own computer)"
            },
            text: "ssh-keygen -t ed25519 -C \"ev-sunucu\"\nssh-copy-id kullanici@192.168.1.50\nssh kullanici@192.168.1.50",
            note: {
              tr: "Parola yerine SSH anahtarı kullanmak, İnternet'e açık olsun olmasın her sunucunun ilk güvenlik adımıdır. Anahtar oluştururken bir parola belirlemeniz, anahtar dosyanız çalınırsa onu da korur.",
              en: "Using an SSH key instead of a password is the first security step for any server, exposed or not. Setting a passphrase on the key protects it if the key file itself is stolen."
            }
          },
          {
            type: "checklist",
            items: [
              {
                tr: "Yeni bir terminalde ssh kullanici@192.168.1.50 komutunun parola sormadan çalıştığını doğruladınız.",
                en: "You confirmed in a new terminal that ssh kullanici@192.168.1.50 works without asking for a password."
              },
              {
                tr: "Sunucudaki /etc/ssh/sshd_config dosyasında (veya sshd_config.d altındaki bir dosyada) PasswordAuthentication no ve PermitRootLogin no ayarlarını yaptınız.",
                en: "In /etc/ssh/sshd_config (or a file under sshd_config.d) on the server, you set PasswordAuthentication no and PermitRootLogin no."
              },
              {
                tr: "Ayarları sudo sshd -t ile doğrulayıp sudo systemctl reload ssh ile yükledikten sonra yeni bir oturumun açıldığını test ettiniz; mevcut oturumu kapatmadan önce mutlaka ikinci bir terminalde deneyin.",
                en: "You validated the settings with sudo sshd -t, reloaded with sudo systemctl reload ssh, and tested that a new session opens; always test from a second terminal before closing your current one."
              },
              {
                tr: "Root hesabıyla doğrudan giriş yapmak yerine sudo kullanıyorsunuz.",
                en: "You use sudo instead of logging in directly as root."
              }
            ]
          },
          {
            type: "code",
            label: {
              tr: "3. Docker Engine ve Compose eklentisini kurun",
              en: "3. Install Docker Engine and the Compose plugin"
            },
            text: "sudo apt install docker.io docker-compose-v2\nsudo systemctl enable --now docker\nsudo usermod -aG docker \"$USER\"\n# Oturumu kapatıp yeniden açtıktan sonra:\ndocker --version && docker compose version\ndocker run --rm hello-world",
            note: {
              tr: "docker grubuna eklenme yalnızca yeni bir oturumda geçerli olur; oturumu kapatıp açın. Sürümünüzde docker-compose-v2 paketi yoksa Docker'ın resmî belgelerindeki depo kurulumunu veya dağıtımınızın compose eklentisi paketini kullanın. Fedora, Pardus ve Arch'ta paket adları farklıdır. Docker'ı root'suz çalıştırmak güvenlik açısından geniş yetki verir; bu sunucuyu yalnızca siz yönetiyorsanız kabul edilebilir.",
              en: "Group membership only takes effect in a new session, so log out and back in. If your release has no docker-compose-v2 package, use the repository instructions in Docker's official docs or your distribution's Compose plugin package. Package names differ on Fedora, Pardus, and Arch. Running Docker without root grants broad privileges; that is acceptable when you are the only administrator of this server."
            }
          }
        ]
      },
      {
        id: "network-security",
        icon: "network",
        title: {
          tr: "Ağ ve uzak erişim: Port açmadan güvenli bağlantı",
          en: "Networking and remote access: secure connections without opening ports"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "Ev sunucularında en sık yapılan hata, yönlendiricide port yönlendirme (port forwarding), DMZ veya UPnP açarak servisleri doğrudan İnternet'e sunmaktır. İnternete açılan her servis dakikalar içinde otomatik taramalarla karşılaşır; ev bağlantısının yükleme hızı ve CGNAT gibi kısıtlar da cabasıdır. Önce yalnızca yerel ağda çalışın; dışarıdan erişim gerektiğinde ise servisleri tek tek dışarı açmak yerine bir VPN tüneli kullanın.",
              en: "The most common home-server mistake is exposing services directly to the internet through router port forwarding, a DMZ, or UPnP. Anything reachable from the internet meets automated scans within minutes, and home upload speeds or carrier-grade NAT add further limits. Start on the local network only; when you need remote access, use a VPN tunnel instead of exposing each service."
            }
          },
          {
            type: "table",
            headers: {
              tr: ["Yöntem", "Kolaylık", "Ne zaman uygun?", "Not"],
              en: ["Method", "Ease", "When does it fit?", "Note"]
            },
            rows: {
              tr: [
                ["Yalnızca yerel ağ (LAN)", "Çok kolay", "Evde aynı ağdaki cihazlardan kullanım", "Hiçbir portu dışarı açmayın; en güvenli başlangıç."],
                ["Tailscale", "Kolay", "Dışarıdayken yalnızca kendi cihazlarınıza erişim", "İstemciler açık kaynaklıdır; eşleştirme için Tailscale'in koordinasyon hizmetini kullanır. Kurulumu en hızlı VPN çözümüdür."],
                ["WireGuard", "Orta", "Tam kontrol ve düşük gecikme isteyenler", "Tamamen açık kaynak; sunucuda VPN, yönlendiricide yalnızca WireGuard UDP portu açılır."],
                ["Headscale", "İleri", "Tailscale istemcilerini kendi sunucunuzdan yönetmek", "Tailscale'in açık kaynak, kendi barındırdığınız koordinasyon sunucusudur; ek bir servis ve bakım ister."],
                ["Caddy / Nginx Proxy Manager ile genel HTTPS", "Orta-İleri", "Tarayıcıdan her yerden erişim ve alan adı", "80/443 portları açılır; HTTPS, güçlü parola, iki adımlı doğrulama ve düzenli güncelleme şarttır."]
              ],
              en: [
                ["Local network only (LAN)", "Very easy", "Using services from devices at home on the same network", "Forward no ports at all; the safest starting point."],
                ["Tailscale", "Easy", "Reaching only your own devices while away", "Clients are open source; pairing uses Tailscale's coordination service. It is the quickest VPN setup."],
                ["WireGuard", "Moderate", "People wanting full control and low latency", "Fully open source; run the VPN on the server and forward only its UDP port on the router."],
                ["Headscale", "Advanced", "Managing Tailscale clients from your own server", "Tailscale's open-source, self-hosted coordination server; it adds another service to maintain."],
                ["Public HTTPS via Caddy / Nginx Proxy Manager", "Moderate-Advanced", "Browser access from anywhere with a domain name", "Ports 80/443 are opened; HTTPS, strong passwords, two-factor authentication, and regular updates are mandatory."]
              ]
            }
          },
          {
            type: "code",
            label: {
              tr: "Güvenlik duvarını açın ve dinlenen portları görün",
              en: "Enable the firewall and inspect listening ports"
            },
            text: "sudo apt install ufw\nsudo ufw default deny incoming\nsudo ufw default allow outgoing\nsudo ufw allow OpenSSH\nsudo ufw enable\nsudo ufw status verbose\nsudo ss -ltnp",
            note: {
              tr: "Önce SSH kuralını ekleyip sonra etkinleştirdiğinizden emin olun; aksi hâlde mevcut SSH oturumunuz dahil dışarıdan gelen her şey engellenir. ss -ltnp çıktısında bir servis 127.0.0.1 dışında bir adreste (0.0.0.0, *, :: veya Ethernet IP'si) dinliyorsa o port ağınıza açıktır. Docker'ın ports: satırları kendi iptables kurallarını yazdığı için UFW'yi tek başına atlatabilir; bu yüzden konteyner portlarını bilinçli bağlayın.",
              en: "Make sure the SSH rule is added before enabling the firewall; otherwise all incoming traffic, including your current SSH session, is blocked. In the ss -ltnp output, a service listening anywhere other than 127.0.0.1 (0.0.0.0, *, ::, or the Ethernet IP) is reachable on your network. Docker's ports: entries write their own iptables rules and can bypass UFW on their own, so bind container ports deliberately."
            }
          },
          {
            type: "code",
            label: {
              tr: "Tailscale kurulumu (VPN için)",
              en: "Install Tailscale (for VPN access)"
            },
            text: "curl -fsSL https://tailscale.com/install.sh | sh\nsudo tailscale up\nip -brief address show tailscale0",
            note: {
              tr: "Komut size bir giriş bağlantısı yazdırır; tarayıcıdan kendi hesabınızla onayladıktan sonra sunucu ve telefonunuz aynı özel ağda görünür. Betiği doğrudan çalıştırmak yerine önce indirip incelemek isterseniz curl -fsSL https://tailscale.com/install.sh -o tailscale.sh komutuyla kaydedip dosyayı bir düzenleyicide açın, ardından sudo sh tailscale.sh ile çalıştırın. Tailscale'i tercih etmiyorsanız WireGuard tamamen açık kaynak ve kendi kontrolünüzde bir VPN sunar; sunucu tarafındaki yapılandırma için WireGuard hızlı başlangıç belgesine bakın.",
              en: "The command prints a login link; after approving it in your browser with your account, the server and your phone appear on the same private network. If you prefer not to pipe a script into a shell, save it with curl -fsSL https://tailscale.com/install.sh -o tailscale.sh, open it in an editor, then run sudo sh tailscale.sh. If Tailscale is not for you, WireGuard provides a fully open-source VPN under your own control; see WireGuard's quickstart for the server-side setup."
            }
          },
          {
            type: "callout",
            tone: "warn",
            title: {
              tr: "Yönlendiricide UPnP ve DMZ kapalı olsun",
              en: "Keep UPnP and DMZ off on your router"
            },
            text: {
              tr: "Servislerin dışarıya açılmasına gerek yokken yönlendiricinin UPnP özelliğini kapatın, hiçbir cihazı DMZ'ye almayın ve yönetim arayüzü için güçlü bir yönetici parolası kullanın. Uzaktan erişim için yalnızca VPN veya bilinçli olarak yapılandırdığınız HTTPS tünelini kullanın; SSH portunu internete açmadan SSH anahtarı ve VPN yeterlidir.",
              en: "Turn off UPnP on the router when services do not need outward access, never place a device in the DMZ, and use a strong router admin password. For remote access, use only a VPN or an HTTPS tunnel you configured deliberately; with SSH keys and a VPN you never need to expose SSH to the internet."
            }
          }
        ]
      },
      {
        id: "docker-basics",
        icon: "box",
        title: {
          tr: "Docker ve Compose temelleri: bir kez öğren, her serviste kullan",
          en: "Docker and Compose basics: learn once, use for every service"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "Konteyner, uygulamayı kendi bağımlılıklarıyla birlikte paketlenmiş bir kutudur: imaj salt okunurdur, konteyner onun çalışan kopyasıdır, volume ya da bağlanmış klasör kalıcı veriyi tutar, ağ ise konteynerlerin birbirini servis adıyla bulmasını sağlar. Docker Compose, bir uygulamanın tüm parçalarını (uygulama, veritabanı, önbellek, zamanlanmış görev) tek bir YAML dosyasında tanımlamanızı ve tek komutla yönetmenizi sağlar. Her servis için /srv/docker altında ayrı bir klasör açın; böylece compose dosyası, .env sırları ve veri klasörleri bir arada durur.",
              en: "A container packages an application together with its dependencies: the image is read-only, the container is the running copy, a volume or bind-mounted directory holds persistent data, and networks let containers find each other by service name. Docker Compose lets you describe every part of an application (app, database, cache, scheduled tasks) in one YAML file and manage it with a few commands. Create one folder per service under /srv/docker; that way the compose file, .env secrets, and data folders stay together."
            }
          },
          {
            type: "table",
            headers: {
              tr: ["Komut", "Ne yapar?", "Not"],
              en: ["Command", "What it does", "Note"]
            },
            rows: {
              tr: [
                ["docker compose up -d", "Servisleri arka planda başlatır; ilk çalıştırmada imajları indirir", "Klasörün içinde çalıştırın; compose.yaml veya docker-compose.yml dosyasını otomatik bulur."],
                ["docker compose ps", "Servislerin durumunu ve sağlık bilgisini gösterir", "Restart döngüsündeki konteyneri hemen fark edersiniz."],
                ["docker compose logs -f app", "Bir servisin günlüklerini canlı izler", "Son satırları sonraki teşhislerde docker compose logs --tail=100 kullanın."],
                ["docker compose pull", "Daha yeni imaj sürümlerini indirir", "Güncellemeden önce yedeğinizi alın."],
                ["docker compose up -d", "Yeni imajlarla servisleri yeniden oluşturur", "Pull sonrası ikinci adım; veriler volume'larda kalır."],
                ["docker compose down", "Konteynerleri ve ağı durdurup kaldırır", "Veriler silinmez; -v eklerseniz volume'lar da silinir."],
                ["docker compose config", "Compose dosyasını doğrular ve birleştirilmiş hâlini gösterir", "Yazım hatalarını ve tanımsız değişkenleri yakalamak için birebir."]
              ],
              en: [
                ["docker compose up -d", "Starts services in the background and pulls images on first run", "Run it inside the project folder; it finds compose.yaml or docker-compose.yml automatically."],
                ["docker compose ps", "Shows service status and health", "You will immediately spot a container stuck in a restart loop."],
                ["docker compose logs -f app", "Follows one service's logs live", "For later diagnosis, use docker compose logs --tail=100."],
                ["docker compose pull", "Downloads newer image versions", "Take a backup before updating."],
                ["docker compose up -d", "Recreates services with the new images", "The second step after pull; data remains in volumes."],
                ["docker compose down", "Stops and removes containers and the network", "Data is kept; adding -v also deletes volumes."],
                ["docker compose config", "Validates the compose file and prints the merged result", "Ideal for catching typos and undefined variables."]
              ]
            }
          },
          {
            type: "code",
            label: {
              tr: "Günlük boyutunu sınırlayın (her servisin logging bölümüne ekleyin)",
              en: "Limit log size (add this logging section to each service)"
            },
            text: "logging:\n  driver: json-file\n  options:\n    max-size: \"10m\"\n    max-file: \"3\"",
            note: {
              tr: "Docker varsayılan olarak günlükleri sınırsız büyütür; aylar sonra küçük bir disk dolabilir. Yukarıdaki ayar her servis için en fazla 3 x 10 MB günlük tutar. Bunu her compose dosyasına ekleyebileceğiniz gibi /etc/docker/daemon.json içinde genel varsayılan olarak da tanımlayabilirsiniz; ancak daemon.json her uygulamada olduğu gibi dikkatle düzenlenmeli ve Docker yeniden başlatılmalıdır.",
              en: "By default Docker lets logs grow without limit, and a small disk can fill up months later. The setting above keeps at most 3 × 10 MB of logs per service. You can add it to every compose file or set it globally in /etc/docker/daemon.json, but edit that file carefully and restart Docker for changes to apply."
            }
          },
          {
            type: "callout",
            tone: "warn",
            title: {
              tr: "Veri silen iki komut: down -v ve system prune --volumes",
              en: "Two data-destroying commands: down -v and system prune --volumes"
            },
            text: {
              tr: "docker compose down -v, o projenin volume'larını, docker system prune -a --volumes ise kullanılmayan tüm imaj, ağ ve volume'ları siler. İnternette sorun çözmek için önerilen bu komutları tanımadan çalıştırmayın; bir konteyner verisini kaybettiğinizde geri gelmesi için yedeğiniz olması gerekir. Yalnızca kullanılmayan imajları temizlemek istiyorsanız önce docker system df ile neyin yer kapladığına bakın ve volume'suz komutları tercih edin.",
              en: "docker compose down -v deletes that project's volumes, while docker system prune -a --volumes deletes all unused images, networks, and volumes. Never run these commands without understanding them, even when forum posts suggest them as quick fixes; if a container's data is removed, only a backup can bring it back. To clean only unused images, first check what uses space with docker system df and prefer commands that leave volumes untouched."
            }
          }
        ]
      },
      {
        id: "nextcloud",
        icon: "cloud",
        title: {
          tr: "İlk servis: Nextcloud ile kendi bulut depolamanız",
          en: "First service: your own cloud storage with Nextcloud"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "Nextcloud; dosya senkronizasyonu, takvim, kişiler, yapılacaklar ve tarayıcıdan belge düzenleme sunar. Masaüstü ve mobil istemcileriyle Google Drive benzeri bir deneyim verir; veriler sizin diskinizde kalır. Aşağıdaki yapılandırma Nextcloud'un resmî Apache imajını MariaDB ve Redis ile birlikte çalıştırır; zamanlanmış görevler için de resmî cron konteynerini ekler. Veri klasörleri proje klasörünün içinde tutulduğu için yedeklemesi de kolaydır.",
              en: "Nextcloud provides file sync, calendars, contacts, tasks, and browser-based document editing. Its desktop and mobile clients deliver a Google Drive-like experience while your data stays on your disk. The configuration below runs Nextcloud's official Apache image with MariaDB and Redis, plus the official cron container for scheduled jobs. Because the data folders live inside the project directory, backups are straightforward too."
            }
          },
          {
            type: "code",
            label: {
              tr: "1. /srv/docker/nextcloud/.env dosyasını oluşturun",
              en: "1. Create /srv/docker/nextcloud/.env"
            },
            text: "DB_ROOT_PASSWORD=uzun-rastgele-bir-root-parolasi\nDB_PASSWORD=uzun-rastgele-bir-veritabani-parolasi\nNC_ADMIN_USER=admin\nNC_ADMIN_PASSWORD=uzun-rastgele-bir-yonetici-parolasi",
            note: {
              tr: "Bu değerleri kendiniz üretin; örneğin openssl rand -base64 24 komutu her çalıştırmada güçlü bir parola verir. Parolalarda boşluk kullanmayın ve .env dosyasını başkalarına okumayacak şekilde chmod 600 .env ile koruyun. Bu dosyayı Git gibi bir sürüm kontrol deposuna asla eklemeyin.",
              en: "Generate these values yourself; for example, openssl rand -base64 24 outputs a strong password on each run. Avoid spaces in the passwords and protect the file with chmod 600 .env. Never commit this file to version control such as Git."
            }
          },
          {
            type: "code",
            label: {
              tr: "2. /srv/docker/nextcloud/compose.yaml dosyasını oluşturun",
              en: "2. Create /srv/docker/nextcloud/compose.yaml"
            },
            text: "services:\n  db:\n    image: mariadb:lts\n    restart: unless-stopped\n    command: --transaction-isolation=READ-COMMITTED\n    environment:\n      MARIADB_ROOT_PASSWORD: ${DB_ROOT_PASSWORD}\n      MARIADB_DATABASE: nextcloud\n      MARIADB_USER: nextcloud\n      MARIADB_PASSWORD: ${DB_PASSWORD}\n      MARIADB_AUTO_UPGRADE: \"1\"\n    volumes:\n      - ./data/db:/var/lib/mysql\n\n  redis:\n    image: redis:alpine\n    restart: unless-stopped\n\n  app:\n    image: nextcloud:apache\n    restart: unless-stopped\n    ports:\n      - \"127.0.0.1:8080:80\"\n    environment:\n      MYSQL_HOST: db\n      MYSQL_DATABASE: nextcloud\n      MYSQL_USER: nextcloud\n      MYSQL_PASSWORD: ${DB_PASSWORD}\n      REDIS_HOST: redis\n      NEXTCLOUD_ADMIN_USER: ${NC_ADMIN_USER}\n      NEXTCLOUD_ADMIN_PASSWORD: ${NC_ADMIN_PASSWORD}\n      NEXTCLOUD_TRUSTED_DOMAINS: sunucu.ornek-alan.org localhost 192.168.1.50\n    volumes:\n      - ./data/nextcloud:/var/www/html\n    depends_on:\n      - db\n      - redis\n\n  cron:\n    image: nextcloud:apache\n    restart: unless-stopped\n    entrypoint: /cron.sh\n    volumes:\n      - ./data/nextcloud:/var/www/html\n    depends_on:\n      - db\n      - redis",
            note: {
              tr: "127.0.0.1:8080:80 bağlaması Nextcloud'u yalnızca sunucunun kendisine açar; aşağıdaki adımlarda Tailscale veya Caddy ile güvenli erişim ekleyeceğiz. NEXTCLOUD_TRUSTED_DOMAINS satırına Nextcloud'a hangi alan adı veya IP üzerinden erişecekseniz onları yazın; SSH tüneliyle localhost üzerinden bağlanacaksanız localhost da listede kalsın. Yanlış adresle açtığınızda \"güvenilmeyen alan adı\" uyarısı alırsınız. SELinux kullanan Fedora/RHEL tabanlı sistemlerde bağlama satırlarının sonuna :Z eklemeniz gerekir.",
              en: "Binding 127.0.0.1:8080:80 exposes Nextcloud only to the server itself; you will add secure access with Tailscale or Caddy below. In NEXTCLOUD_TRUSTED_DOMAINS, list the domain names or IPs you will use to reach Nextcloud; keep localhost in the list if you connect through an SSH tunnel. Opening it under an unlisted address triggers an \"untrusted domain\" warning. On SELinux systems such as Fedora/RHEL, append :Z to the bind-mount lines."
            }
          },
          {
            type: "code",
            label: {
              tr: "3. Klasörü hazırlayıp başlatın",
              en: "3. Prepare the folder and start it"
            },
            text: "sudo mkdir -p /srv/docker/nextcloud\nsudo chown -R \"$USER\":\"$USER\" /srv/docker\ncd /srv/docker/nextcloud\n# .env ve compose.yaml dosyalarını buraya kaydedin\nchmod 600 .env\ndocker compose up -d\ndocker compose ps\ndocker compose logs -f app",
            note: {
              tr: "İlk açılış veritabanının hazırlanmasıyla birlikte bir-iki dakika sürebilir. Sunucuda curl -I http://127.0.0.1:8080 komutuyla yanıt geldiğini gördükten sonra kendi bilgisayarınızdan SSH tüneli açabilirsiniz: ssh -L 8080:127.0.0.1:8080 kullanici@192.168.1.50 ve tarayıcıda http://localhost:8080 adresine gidin. Nextcloud'un yönetim ekranında güncelleme ve güvenlik uyarılarını kontrol edin.",
              en: "The first start can take a minute or two while the database initialises. Once curl -I http://127.0.0.1:8080 on the server returns a response, open an SSH tunnel from your own computer with ssh -L 8080:127.0.0.1:8080 kullanici@192.168.1.50 and browse to http://localhost:8080. Check Nextcloud's administration overview for update and security warnings."
            }
          },
          {
            type: "checklist",
            items: [
              {
                tr: "Tarayıcıda Nextcloud giriş ekranı açıldı ve .env dosyasındaki yönetici hesabıyla giriş yapıldı.",
                en: "The Nextcloud login page opens in the browser and you can sign in with the admin account from .env."
              },
              {
                tr: "Telefon veya masaüstü istemcisinden bir test dosyası yüklenip geri indirildi; senkronizasyon çalışıyor.",
                en: "A test file was uploaded and downloaded from the phone or desktop client; sync is working."
              },
              {
                tr: "Yönetim Ayarları > Genel Bakış ekranında cron ve güvenlik uyarıları kontrol edildi; cron konteyneri çalışıyor.",
                en: "The Administration Settings > Overview page was checked for cron and security warnings; the cron container is running."
              },
              {
                tr: "Veri klasörünün (/srv/docker/nextcloud/data) diskte yeterli alana sahip olduğu ve yedek planına dahil edildiği doğrulandı.",
                en: "The data folder (/srv/docker/nextcloud/data) has enough free space and is included in your backup plan."
              }
            ]
          },
          {
            type: "callout",
            tone: "tip",
            title: {
              tr: "Nextcloud'u güncellemeden önce yedek alın",
              en: "Back up Nextcloud before updating"
            },
            text: {
              tr: "Nextcloud büyük sürüm atlamalarında veritabanı şemasını değiştirebilir ve geri dönüş her zaman kolay değildir. Güncelleme öncesi hem veritabanı dökümünü hem de ./data klasörünü yedekleyin; güncellemeyi bakım penceresinde yapın ve sürüm notlarını okuyun. Nextcloud'u doğrudan İnternet'e açmak yerine Tailscale veya HTTPS'li bir ters vekil sunucu arkasında kullanın.",
              en: "Nextcloud can change its database schema across major versions, and rolling back is not always easy. Before updating, back up both a database dump and the ./data folder; update during a maintenance window and read the release notes. Rather than exposing Nextcloud directly to the internet, run it behind Tailscale or an HTTPS reverse proxy."
            }
          }
        ]
      },
      {
        id: "other-services",
        icon: "grid-2x2",
        title: {
          tr: "Diğer popüler servisler: Immich, Pi-hole, Jellyfin ve Vaultwarden",
          en: "Other popular services: Immich, Pi-hole, Jellyfin, and Vaultwarden"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "Nextcloud çalışmaya başladıktan sonra ikinci servisi seçin. Immich fotoğraf ve videolarınız için Google Photos benzeri bir arşiv, Pi-hole ağınızdaki reklamları engelleyen bir DNS filtresi, Jellyfin kendi medya kitaplığınızı yayınlayan bir sunucu, Vaultwarden ise Bitwarden istemcileriyle uyumlu bir parola kasasıdır. Aşağıdaki kaynak değerleri kaba tahminlerdir; her servisin bellek ve disk ihtiyacı kullanımınıza göre değişir.",
              en: "Once Nextcloud is running, pick a second service. Immich is a Google Photos-style library for your photos and videos, Pi-hole is a DNS filter that blocks ads across your network, Jellyfin streams your own media library, and Vaultwarden is a password vault compatible with Bitwarden clients. The resource figures below are rough estimates; each service's memory and disk use depends on your workload."
            }
          },
          {
            type: "table",
            headers: {
              tr: ["Servis", "Görev", "Yaklaşık kaynak", "Erişim önerisi"],
              en: ["Service", "Purpose", "Approximate resources", "Suggested access"]
            },
            rows: {
              tr: [
                ["Nextcloud", "Dosya, takvim, kişiler, belge düzenleme", "1-2 GB RAM + veri boyutu", "VPN veya HTTPS ters vekil"],
                ["Immich", "Fotoğraf ve video arşivi, mobil yedekleme", "En az 6 GB, önerilen 8 GB+ RAM; 2-4 çekirdek + kitaplık boyutu", "VPN veya HTTPS ters vekil"],
                ["Pi-hole", "Ağ geneli reklam ve izleyici engelleme (DNS)", "256-512 MB RAM, çok az disk", "Yerel ağ DNS'i; yönetim arayüzü VPN/LAN"],
                ["Jellyfin", "Film, dizi ve müzik akışı", "1-2 GB RAM + transcoding payı + medya boyutu", "VPN veya HTTPS ters vekil"],
                ["Vaultwarden", "Parola ve hassas not kasası", "256-512 MB RAM + veri boyutu", "Yalnızca HTTPS; asla çıplak HTTP değil"]
              ],
              en: [
                ["Nextcloud", "Files, calendar, contacts, document editing", "1-2 GB RAM + data size", "VPN or HTTPS reverse proxy"],
                ["Immich", "Photo and video library, mobile backup", "At least 6 GB, 8 GB+ RAM recommended; 2-4 cores + library size", "VPN or HTTPS reverse proxy"],
                ["Pi-hole", "Network-wide ad and tracker blocking (DNS)", "256-512 MB RAM, very little disk", "LAN DNS; admin UI via VPN/LAN"],
                ["Jellyfin", "Film, series, and music streaming", "1-2 GB RAM + transcoding headroom + media size", "VPN or HTTPS reverse proxy"],
                ["Vaultwarden", "Password and secret note vault", "256-512 MB RAM + data size", "HTTPS only; never plain HTTP"]
              ]
            }
          },
          {
            type: "code",
            label: {
              tr: "Immich: resmî sürüm dosyalarıyla kurulum",
              en: "Immich: install with the official release files"
            },
            text: "sudo mkdir -p /srv/docker/immich\nsudo chown -R \"$USER\":\"$USER\" /srv/docker/immich\ncd /srv/docker/immich\nwget -O docker-compose.yml https://github.com/immich-app/immich/releases/latest/download/docker-compose.yml\nwget -O .env https://github.com/immich-app/immich/releases/latest/download/example.env\n# .env içinde UPLOAD_LOCATION, DB_DATA_LOCATION, DB_PASSWORD ve TZ değerlerini düzenleyin\nchmod 600 .env\ndocker compose up -d\ndocker compose ps",
            note: {
              tr: "Immich hızlı geliştirilen bir projedir; compose dosyasını ve .env şablonunu mutlaka aynı sürümün resmî sürüm sayfasından indirin, ana daldan kopyalamayın. .env içindeki DB_PASSWORD yalnızca harf ve rakamlardan oluşmalıdır. Immich'in resmî belgeleri en az 6 GB RAM, önerilen 8 GB RAM ve 2-4 çekirdek bildirir; fotoğraf kitaplığınız büyükse UPLOAD_LOCATION'ı yeterli alana sahip ayrı bir diske yönlendirin. Büyük sürüm yükseltmelerinden önce sürüm notlarını okuyun ve hem veritabanını hem kütüphaneyi yedekleyin.",
              en: "Immich evolves quickly; always download the compose file and .env template from the same official release page, never copy them from the main branch. DB_PASSWORD in .env should contain only letters and numbers. Immich's official docs state at least 6 GB RAM, 8 GB RAM recommended, and 2-4 cores; if your photo library is large, point UPLOAD_LOCATION at a separate disk with enough space. Before major upgrades, read the release notes and back up both the database and the library."
            }
          },
          {
            type: "code",
            label: {
              tr: "Pi-hole: /srv/docker/pihole/compose.yaml",
              en: "Pi-hole: /srv/docker/pihole/compose.yaml"
            },
            text: "services:\n  pihole:\n    container_name: pihole\n    image: pihole/pihole:latest\n    restart: unless-stopped\n    ports:\n      - \"53:53/tcp\"\n      - \"53:53/udp\"\n      - \"127.0.0.1:8081:80/tcp\"\n    environment:\n      TZ: \"Europe/Istanbul\"\n      FTLCONF_webserver_api_password: \"${PIHOLE_PASSWORD}\"\n      FTLCONF_dns_listeningMode: \"ALL\"\n    volumes:\n      - ./etc-pihole:/etc/pihole",
            note: {
              tr: "Aynı klasördeki .env dosyasına PIHOLE_PASSWORD=uzun-rastgele-bir-parola yazın. Pi-hole 53 numaralı portu kullanır; sisteminizde systemd-resolved çalışıyorsa /etc/systemd/resolved.conf içinde DNSStubListener=no ayarlayıp sudo systemctl restart systemd-resolved komutunu çalıştırın, aksi hâlde 53 portu dolu olduğu için konteyner başlamaz. Çalıştıktan sonra yönlendiricinizin DHCP ayarlarında DNS adresi olarak sunucunun IP'sini (192.168.1.50) verin; yönetim arayüzüne http://127.0.0.1:8081 adresinden SSH tüneli veya Tailscale ile ulaşın. FTLCONF_dns_listeningMode: ALL, Docker köprüsünde gelen yerel ağ sorgularına izin vermek için gerekir.",
              en: "Add PIHOLE_PASSWORD=uzun-rastgele-bir-parola to the .env file in the same folder. Pi-hole uses port 53; if systemd-resolved is running, set DNSStubListener=no in /etc/systemd/resolved.conf and run sudo systemctl restart systemd-resolved, or the container will fail to start because port 53 is taken. Once it runs, set your router's DHCP DNS address to the server's IP (192.168.1.50); reach the admin UI at http://127.0.0.1:8081 through an SSH tunnel or Tailscale. FTLCONF_dns_listeningMode: ALL is needed to accept local-network queries arriving over Docker's bridge."
            }
          },
          {
            type: "code",
            label: {
              tr: "Jellyfin: /srv/docker/jellyfin/compose.yaml",
              en: "Jellyfin: /srv/docker/jellyfin/compose.yaml"
            },
            text: "services:\n  jellyfin:\n    container_name: jellyfin\n    image: jellyfin/jellyfin:latest\n    restart: unless-stopped\n    ports:\n      - \"127.0.0.1:8096:8096\"\n    environment:\n      - TZ=Europe/Istanbul\n    volumes:\n      - ./config:/config\n      - ./cache:/cache\n      - /srv/media:/media:ro",
            note: {
              tr: "/srv/media klasörünü film ve müzik dosyalarınızla doldurun; :ro eki Jellyfin'in medyanızı yanlışlıkla değiştirmesini veya silmesini engeller. Tarayıcıdan http://127.0.0.1:8096 adresine ilk girişte sihirbazı tamamlayıp kütüphanenizi ekleyin. Donanım hızlandırmalı video dönüştürme (Intel Quick Sync, AMD VA-API veya NVIDIA NVENC) için resmî Jellyfin belgelerindeki ek ayarları ve /dev/dri gibi aygıt geçişlerini uygulamanız gerekir; CPU üzerinde de çalışır ama daha gürültülüdür.",
              en: "Fill /srv/media with your films and music; the :ro suffix prevents Jellyfin from accidentally modifying or deleting your media. Complete the wizard at http://127.0.0.1:8096 in a browser and add your library. Hardware-accelerated transcoding (Intel Quick Sync, AMD VA-API, or NVIDIA NVENC) requires the extra settings and device mappings such as /dev/dri described in the official Jellyfin docs; CPU transcoding works too but is heavier."
            }
          },
          {
            type: "code",
            label: {
              tr: "Vaultwarden: /srv/docker/vaultwarden/compose.yaml",
              en: "Vaultwarden: /srv/docker/vaultwarden/compose.yaml"
            },
            text: "services:\n  vaultwarden:\n    container_name: vaultwarden\n    image: vaultwarden/server:latest\n    restart: unless-stopped\n    ports:\n      - \"127.0.0.1:8222:80\"\n    volumes:\n      - ./vw-data:/data\n    environment:\n      DOMAIN: \"https://vault.ornek-alan.org\"\n      SIGNUPS_ALLOWED: \"false\"",
            note: {
              tr: "Vaultwarden, Bitwarden istemcileriyle uyumlu açık kaynak bir sunucudur; resmî Bitwarden bulut hizmeti değildir. Tarayıcılar Web Crypto API'yi yalnızca HTTPS veya localhost üzerinde açtığı için web kasasına düz HTTP ile girmeyin; Caddy veya Tailscale Serve ile HTTPS sağlayın. SIGNUPS_ALLOWED: \"false\" yeni kayıtları kapatır; ilk hesabınızı oluşturmak için değeri geçici olarak \"true\" yapın, hesabınızı açtıktan sonra yeniden \"false\" yapıp docker compose up -d ile uygulayın. /srv/docker/vaultwarden/vw-data klasörü veritabanını ve ekleri tutar; yedekte bu klasörün tamamını alın.",
              en: "Vaultwarden is an open-source server compatible with Bitwarden clients; it is not the official Bitwarden cloud service. Because browsers only enable Web Crypto on HTTPS or localhost, never open the web vault over plain HTTP; provide HTTPS with Caddy or Tailscale Serve. SIGNUPS_ALLOWED: \"false\" disables new registrations; temporarily set it to \"true\" to create your first account, then switch it back to \"false\" and apply with docker compose up -d. The /srv/docker/vaultwarden/vw-data folder holds the database and attachments; back up the entire folder."
            }
          },
          {
            type: "links",
            title: {
              tr: "PickFOSS kataloğundaki ilgili uygulamalar",
              en: "Related apps in the PickFOSS catalogue"
            },
            items: [
              {
                href: "app.html?id=immich",
                label: "Immich",
                text: {
                  tr: "Kendi fotoğraf ve video yedekleme sunucunuz",
                  en: "Your own photo and video backup server"
                }
              },
              {
                href: "app.html?id=pi-hole",
                label: "Pi-hole",
                text: {
                  tr: "Ağ geneli reklam engelleme için DNS filtresi",
                  en: "A DNS filter for network-wide ad blocking"
                }
              },
              {
                href: "app.html?id=jellyfin",
                label: "Jellyfin",
                text: {
                  tr: "Kendi medya kitaplığınız için açık kaynak akış sunucusu",
                  en: "An open-source streaming server for your own media"
                }
              },
              {
                href: "app.html?id=vaultwarden",
                label: "Vaultwarden",
                text: {
                  tr: "Bitwarden istemcileriyle uyumlu kendi barındırdığınız parola kasası",
                  en: "A self-hosted password vault compatible with Bitwarden clients"
                }
              }
            ]
          },
          {
            type: "callout",
            tone: "warn",
            title: {
              tr: "Her yeni servis ayrı bir sorumluluk ister",
              en: "Every new service is another responsibility"
            },
            text: {
              tr: "Pi-hole, Jellyfin ve Vaultwarden gibi yönetim arayüzleri de bulunan servisleri doğrudan İnternet'e açmayın. Immich'in çalışan sürümlerine geçmeden önce mutlaka güncel yedek alın; Vaultwarden'ı güncellerken ana parolanızı ve kurtarma anahtarınızı başka bir yerde güvenceye alın. Aynı diskte tuttuğunuz tüm servislerin verileri tek bir disk arızasıyla tehlikeye gireceği için harici yedek şarttır.",
              en: "Do not expose services with admin interfaces, such as Pi-hole, Jellyfin, and Vaultwarden, directly to the internet. Always take a fresh backup before moving Immich to a new release, and while updating Vaultwarden keep your master password and recovery key safe elsewhere. Because data from every service on the same disk is endangered by a single drive failure, an external backup is essential."
            }
          }
        ]
      },
      {
        id: "remote-access",
        icon: "globe",
        title: {
          tr: "Dışarıdan güvenli erişim: Tailscale, WireGuard ve Caddy ile HTTPS",
          en: "Secure remote access: HTTPS with Tailscale, WireGuard, and Caddy"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "Servisler 127.0.0.1 adresine bağlıyken yalnızca sunucunun kendisinden erişilebilir; bu, kurulum sırasında bilinçli bir güvenlik tercihidir. Dışarıdan erişim için iki temel yol vardır: cihazlarınız arasında özel bir VPN ağı kurmak (Tailscale veya WireGuard) ya da bir alan adı ve ters vekil sunucu ile seçtiğiniz servisi HTTPS üzerinden yayınlamak. Çoğu ev kullanıcısı için ilk yol daha güvenli ve daha az bakım gerektirir.",
              en: "While services are bound to 127.0.0.1, they are reachable only from the server itself — a deliberate security choice during setup. For outside access there are two approaches: build a private VPN network among your devices (Tailscale or WireGuard), or publish selected services over HTTPS with a domain name and reverse proxy. For most home users, the first is safer and needs less upkeep."
            }
          },
          {
            type: "code",
            label: {
              tr: "Caddy ile otomatik HTTPS (yalnızca genel erişim istiyorsanız)",
              en: "Automatic HTTPS with Caddy (only if you need public access)"
            },
            text: "# /etc/caddy/Caddyfile\ncloud.ornek-alan.org {\n    reverse_proxy 127.0.0.1:8080\n}\n# Ardından:\nsudo caddy validate --config /etc/caddy/Caddyfile\nsudo systemctl reload caddy",
            note: {
              tr: "Bu yöntem için alan adınızın DNS kaydı evinizin genel IP'sine bakmalı, yönlendiricide 80 ve 443 portları Caddy'ye yönlendirilmeli ve Caddy'nin kurulu olması gerekir (Debian/Ubuntu'da sudo apt install caddy). Caddy Let's Encrypt sertifikasını otomatik alır ve yeniler. Nextcloud'u ters vekil arkasında kullanırken resmî belgelerdeki güvenilen vekil (trusted_proxies) ve protokol ayarlarını da uygulayın; yalnızca Tailscale kullanacaksanız port açmanıza gerek kalmaz, Tailscale Serve ile HTTPS yönlendirmesini inceleyin.",
              en: "For this method your domain's DNS record must point to your home's public IP, ports 80 and 443 must be forwarded to Caddy on the router, and Caddy must be installed (sudo apt install caddy on Debian/Ubuntu). Caddy obtains and renews the Let's Encrypt certificate automatically. When Nextcloud runs behind a reverse proxy, also apply the trusted-proxy and protocol settings in its official docs. If you only use Tailscale, you do not need to open ports; look into Tailscale Serve for HTTPS forwarding."
            }
          },
          {
            type: "checklist",
            items: [
              {
                tr: "Uzaktan erişim için önce Tailscale veya WireGuard denendi; servisler doğrudan İnternet'e açılmadı.",
                en: "Tailscale or WireGuard was tried first for remote access; services were not exposed directly to the internet."
              },
              {
                tr: "VPN üzerinden erişilemeyen bir servis gerekiyorsa yalnızca o servis HTTPS ile yayınlandı; yönetim panelleri dışarıya açılmadı.",
                en: "If a service must be reachable without the VPN, only that service is published over HTTPS; admin panels stay private."
              },
              {
                tr: "HTTPS kullanan her serviste güçlü ve tekil parolalar ile mümkünse iki adımlı doğrulama açık.",
                en: "Every HTTPS service uses strong, unique passwords and, where available, two-factor authentication."
              },
              {
                tr: "Caddy veya ters vekil sunucunun sertifika yenilemesini otomatik yaptığı doğrulandı ve günlükleri izleniyor.",
                en: "Caddy or the reverse proxy was confirmed to renew certificates automatically, and its logs are monitored."
              }
            ]
          },
          {
            type: "callout",
            tone: "warn",
            title: {
              tr: "HTTPS olmadan parola yöneticisi ve hassas veri göndermeyin",
              en: "Never send passwords or sensitive data without HTTPS"
            },
            text: {
              tr: "Düz HTTP üzerinden gönderilen parolalar aynı ağdaki cihazlar veya aradaki herhangi bir nokta tarafından görülebilir. Vaultwarden web kasası ve Nextcloud gibi servisleri yalnızca HTTPS veya VPN üzerinden kullanın; kendinden imzalı sertifikalara tarayıcıda istisna eklemek yerine Caddy, Tailscale Serve veya WireGuard gibi düzgün bir çözüm kurun. Genel yayın yapıyorsanız başarısız giriş denemelerini izleyin ve gerekirse fail2ban benzeri bir koruma ekleyin.",
              en: "Passwords sent over plain HTTP can be seen by devices on the same network or anywhere along the path. Use services such as the Vaultwarden web vault and Nextcloud only over HTTPS or a VPN; instead of adding browser exceptions for self-signed certificates, set up a proper solution such as Caddy, Tailscale Serve, or WireGuard. If you publish publicly, watch failed login attempts and add protection such as fail2ban when needed."
            }
          }
        ]
      },
      {
        id: "backups",
        icon: "archive",
        title: {
          tr: "Yedekleme: 3-2-1 kuralı, konteyner verisi ve geri yükleme provası",
          en: "Backup: the 3-2-1 rule, container data, and restore drills"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "Kendi sunucunuz verinizin tek kopyası olmamalıdır. RAID veya ZFS aynası yalnızca disk arızasına karşı dayanıklılık sağlar; yanlışlıkla silmeye, fidyeye, hatalı güncellemeye, yıldırıma veya hırsızlığa karşı korumaz. 3-2-1 kuralı basittir: verinin en az üç kopyası, iki farklı ortamda (örneğin sunucu diski ve harici disk) ve biri farklı bir konumda (ev dışı veya çevrimdışı) bulunmalıdır. Yedek, geri yüklenebildiğini test ettiğiniz güne kadar yalnızca bir umuttur.",
              en: "Your server must never be the only copy of your data. RAID or ZFS mirrors provide resilience against disk failure only; they do not protect against accidental deletion, ransomware, a bad update, lightning, or theft. The 3-2-1 rule is simple: keep at least three copies of the data, on two different media (for example the server disk and an external disk), with one in a different location (off-site or offline). A backup is only a hope until you have tested restoring it."
            }
          },
          {
            type: "table",
            headers: {
              tr: ["Ne yedeklenir?", "Neden?", "Nasıl?"],
              en: ["What to back up", "Why", "How"]
            },
            rows: {
              tr: [
                ["/srv/docker (compose dosyaları, .env, veri klasörleri)", "Kurulumu sıfırdan dakikalar içinde geri getirir", "Servisleri kısa süre durdurup klasörün tamamını şifreli yedekleyin"],
                ["Veritabanları (MariaDB, PostgreSQL)", "Çalışırken kopyalanan dosyalar bozuk olabilir", "Uygulamanın dump aracıyla (mariadb-dump, pg_dump) tutarlı döküm alın"],
                ["Immich kitaplığı ve veritabanı", "Yılların fotoğraf arşivi tek diskte", "Immich'in resmî yedekleme belgesindeki sırayı izleyin; UPLOAD_LOCATION ve DB dökümü birlikte"],
                ["Host ayarları (/etc, SSH anahtarları, firewall)", "Yeni diske veya makineye geçişi kolaylaştırır", "Restic veya Borg ile şifreli olarak /etc ve seçili klasörleri alın"],
                ["Çevrimdışı veya uzak kopya", "Hırsızlık, yangın, sel ve fidye yazılımı", "Dönüşümlü harici disk veya şifreli uzak depo (rclone, restic, Borg)"]
              ],
              en: [
                ["/srv/docker (compose files, .env, data folders)", "Brings the whole setup back from scratch in minutes", "Briefly stop services and back up the entire folder with encryption"],
                ["Databases (MariaDB, PostgreSQL)", "Files copied while running can be inconsistent", "Take a consistent dump with the app's tool (mariadb-dump, pg_dump)"],
                ["Immich library and database", "Years of photo archives live on one disk", "Follow the sequence in Immich's official backup docs; UPLOAD_LOCATION and the database dump together"],
                ["Host settings (/etc, SSH keys, firewall)", "Makes moving to a new disk or machine easier", "Use Restic or Borg to back up /etc and selected folders encrypted"],
                ["Offline or remote copy", "Theft, fire, flood, and ransomware", "Alternating external disks or encrypted remote storage (rclone, restic, Borg)"]
              ]
            }
          },
          {
            type: "code",
            label: {
              tr: "Restic ile şifreli yedek ve geri yükleme provası",
              en: "Encrypted backup and restore drill with Restic"
            },
            text: "sudo apt install restic\nexport RESTIC_PASSWORD=\"uzun-rastgele-bir-yedek-parolasi\"\nrestic -r /mnt/yedek/restic init\nrestic -r /mnt/yedek/restic backup /srv/docker /etc /home\nrestic -r /mnt/yedek/restic snapshots\nrestic -r /mnt/yedek/restic restore latest --target /tmp/geri-yukleme-testi",
            note: {
              tr: "/mnt/yedek, sunucudan ayrı fiziksel bir disk olmalıdır ve yedek bittikten sonra çıkarılabilir. RESTIC_PASSWORD'ü kabuk geçmişine yazmamak için parola dosyası kullanın (chmod 600) veya komut isteminde sorulmasını sağlayın; bu parolayı kaybederseniz yedeği açamazsınız. Gerçek yedeği almadan önce /srv/docker içindeki veritabanlarını durdurup dump alın ya da bakım penceresinde servisleri kısa süreli durdurun. Uzak kopya için restic'in SFTP, S3 veya rclone arka uçlarını kullanabilirsiniz; ayrıntılar resmî belgelerde.",
              en: "/mnt/yedek should be a separate physical disk that you can unplug after the backup. To keep RESTIC_PASSWORD out of shell history, use a password file (chmod 600) or let restic prompt you; if you lose this password, the backup cannot be opened. Before the real backup, dump the databases under /srv/docker or briefly stop services during a maintenance window. For off-site copies, restic supports SFTP, S3, and rclone backends; see the official docs for details."
            }
          },
          {
            type: "code",
            label: {
              tr: "Nextcloud veritabanı dökümü (çalışırken tutarlı kopya)",
              en: "Nextcloud database dump (a consistent copy while running)"
            },
            text: "cd /srv/docker/nextcloud\ndocker compose exec -T db sh -c 'mariadb-dump --single-transaction -uroot -p\"$MARIADB_ROOT_PASSWORD\" nextcloud' > nextcloud-db-$(date +%F).sql\nls -lh nextcloud-db-*.sql",
            note: {
              tr: "Bu döküm veritabanının tutarlı bir metin kopyasıdır; ./data/nextcloud klasöründeki dosyalarla birlikte yedeklenmelidir. Veritabanı ve dosyaları tam olarak eşleştirmek için bakım penceresinde docker compose stop komutuyla kısa süreliğine her şeyi durdurmak en kolay ve güvenilir yöntemdir. Yedeği geri yüklerken önce servisleri durdurun, dökümü MariaDB'ye geri yükleyin, dosyaları yerine koyun ve ardından docker compose up -d ile başlatın.",
              en: "This dump is a consistent text copy of the database; back it up together with the files in ./data/nextcloud. To keep the database and files exactly in step, the simplest reliable method is to stop everything briefly with docker compose stop during a maintenance window. When restoring, stop the services, import the dump into MariaDB, put the files back, then start with docker compose up -d."
            }
          },
          {
            type: "checklist",
            items: [
              {
                tr: "Yedeğin sunucudan ayrı bir diskte veya uzak konumda şifreli bir kopyası var.",
                en: "An encrypted copy of the backup exists on a disk separate from the server or in a remote location."
              },
              {
                tr: "Son yedeği yeni bir klasöre geri yükleyip dosya sayısını ve veritabanı açılışını kontrol ettiniz.",
                en: "You restored the latest backup into a fresh folder and checked the file count and that the database opens."
              },
              {
                tr: "Yedek parolası sunucunun dışında, güvenli bir parola yöneticisinde saklanıyor.",
                en: "The backup password is stored outside the server in a secure password manager."
              },
              {
                tr: "Geri yükleme adımlarını ve neyin nerede olduğunu bir notta kaydettiniz; yedeği üç ayda bir test etmeyi planladınız.",
                en: "You wrote down the restore steps and what lives where, and scheduled a backup test every three months."
              }
            ]
          },
          {
            type: "callout",
            tone: "warn",
            title: {
              tr: "Yedek diskini sürekli takılı bırakmayın",
              en: "Do not leave the backup disk permanently attached"
            },
            text: {
              tr: "Sunucuya sürekli bağlı duran yedek disk, fidye yazılımı veya yanlış bir komut kadar elektrik dalgalanmalarından da etkilenir. Dönüşümlü iki harici disk kullanıp birini ev dışında (güvendiğiniz bir yakınınızda veya kiralık bir kasada) saklamak 3-2-1 kuralını gerçekten uygular. Yedeği şifrelemek veri sızıntısına karşı korur; yalnızca şifreleme anahtarını ve parolayı kaybetmeyeceğinizden emin olun.",
              en: "A backup disk that stays plugged into the server is exposed to ransomware and bad commands as well as power surges. Truly applying the 3-2-1 rule means alternating two external disks and keeping one off-site — at a trusted relative's home or in a safe-deposit box. Encrypting backups protects against data leaks; just make sure you will not lose the encryption key and password."
            }
          }
        ]
      },
      {
        id: "updates-monitoring",
        icon: "activity",
        title: {
          tr: "Güncelleme, izleme ve bakım rutini",
          en: "Updates, monitoring, and a maintenance routine"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "Bir sunucuyu güvenli ve çalışır tutmak tek seferlik kurulumdan çok haftalık küçük rutinlere bağlıdır. Host işletim sisteminin güvenlik güncellemelerini otomatikleştirin; konteynerleri ise bilinçli olarak, yedek aldıktan sonra güncelleyin. Özellikle Nextcloud, Immich ve veritabanı imajları büyük sürüm atladığında geri dönüşü zorlaşabilir; etiketleri rastgele latest'ten güncellemek yerine sürüm notlarını okumak ve mümkünse belirli sürümlere sabitlemek daha güvenlidir.",
              en: "Keeping a server secure and running depends less on one-time setup and more on small weekly routines. Automate host security updates, but update containers deliberately after taking a backup. Major releases of Nextcloud, Immich, and database images can be hard to roll back; instead of blindly moving latest tags, read the release notes and pin specific versions where possible."
            }
          },
          {
            type: "code",
            label: {
              tr: "Host güvenlik güncellemelerini otomatikleştirin (Debian/Ubuntu)",
              en: "Automate host security updates (Debian/Ubuntu)"
            },
            text: "sudo apt install unattended-upgrades\nsudo dpkg-reconfigure --priority=low unattended-upgrades\nsudo unattended-upgrade --dry-run --debug",
            note: {
              tr: "Etkileşimli ekranda güvenlik güncellemelerini otomatik kurmayı onaylayın. Çekirdek güncellemeleri sonrası sunucunun yeniden başlatılması gerekebilir; bunu sizin kontrolünüzde bir zamanda yapmak için /var/run/reboot-required dosyasının varlığına bakın. Fedora tarafında dnf-automatic, Arch'ta ise düzenli olarak elle güncelleme alışkanlığı kullanılır.",
              en: "Confirm automatic security updates in the interactive screen. Kernel updates may need a reboot; check for /var/run/reboot-required and restart at a time that suits you. On Fedora look at dnf-automatic; on Arch, make a habit of updating regularly yourself."
            }
          },
          {
            type: "code",
            label: {
              tr: "Tek servisi güncelleme prosedürü",
              en: "Procedure for updating one service"
            },
            text: "cd /srv/docker/nextcloud\ndocker compose ps\ndocker compose pull\ndocker compose up -d\ndocker compose ps\ndocker compose logs --tail=50",
            note: {
              tr: "Bu komutlardan önce yedek alın ve sürüm notlarını okuyun. Büyük sürüm yükseltmelerinde önce image etiketini compose dosyasında bilinçli olarak değiştirin; örneğin rastgele latest yerine belirli bir sürüm etiketi kullanın. Güncelleme sonrası servisin sağlıklı göründüğünü ve günlüklerde hata olmadığını doğrulayın.",
              en: "Take a backup and read the release notes before these commands. For major upgrades, change the image tag deliberately in the compose file — for example a specific version tag rather than a rolling latest. After updating, confirm the service is healthy and that the logs show no errors."
            }
          },
          {
            type: "table",
            headers: {
              tr: ["Görev", "Sıklık", "Komut veya not"],
              en: ["Task", "Frequency", "Command or note"]
            },
            rows: {
              tr: [
                ["Disk, RAM ve konteyner durumu", "Haftalık", "df -h, free -h, docker stats --no-stream"],
                ["Günlüklerde hata kontrolü", "Haftalık", "docker compose logs --since 24h, journalctl -p err -b"],
                ["Konteyner ve host güncellemeleri", "Aylık veya güvenlik duyurusu çıkınca", "Önce yedek; sonra pull ve up -d; çekirdek için gerekirse yeniden başlatma"],
                ["Geri yükleme provası", "Üç ayda bir", "Yedeği boş bir klasöre geri yükleyip açılışı kontrol edin"],
                ["Kullanılmayan imaj temizliği", "İhtiyaç oldukça", "docker image prune; volume'lara dokunmayan komutları seçin"],
                ["Sertifika ve alan adı kontrolü", "Aylık", "Caddy günlüklerinde sertifika yenilemesini doğrulayın; Tailscale bağlantısını test edin"]
              ],
              en: [
                ["Disk, RAM, and container status", "Weekly", "df -h, free -h, docker stats --no-stream"],
                ["Error check in logs", "Weekly", "docker compose logs --since 24h, journalctl -p err -b"],
                ["Container and host updates", "Monthly or when a security advisory lands", "Back up first; then pull and up -d; reboot if a kernel update needs it"],
                ["Restore drill", "Every three months", "Restore a backup into an empty folder and check it opens"],
                ["Unused image cleanup", "When needed", "docker image prune; choose commands that leave volumes alone"],
                ["Certificate and domain check", "Monthly", "Confirm certificate renewal in Caddy logs; test the Tailscale connection"]
              ]
            }
          },
          {
            type: "code",
            label: {
              tr: "Haftalık hızlı kontrol",
              en: "Weekly quick check"
            },
            text: "docker compose ps\ndocker stats --no-stream\ndf -h\nsudo du -sh /srv/docker/*\ndocker system df",
            note: {
              tr: "Bu beş komut disk doluluğunu, konteyner sağlığını ve hangi servisin ne kadar kaynak kullandığını gösterir. Disk dolmaya başladıysa önce günlükleri ve kullanılmayan imajları kontrol edin; asla veri klasörlerini silerek yer açmaya çalışmayın. Yedeklerin de diskte yer kapladığını hatırlayın; /mnt/yedek ayrı bir diskte değilse 3-2-1 kuralı uygulanmıyor demektir.",
              en: "These five commands show disk usage, container health, and how much each service consumes. If the disk is filling up, check logs and unused images first; never free space by deleting data folders. Remember that backups take space too; if /mnt/yedek is not on a separate disk, you are not applying the 3-2-1 rule."
            }
          },
          {
            type: "callout",
            tone: "tip",
            title: {
              tr: "İzleme için Uptime Kuma yeterlidir",
              en: "Uptime Kuma is enough for monitoring"
            },
            text: {
              tr: "Servisleriniz çöktüğünde veya sertifika süresi dolmak üzereyken haber almak için Uptime Kuma gibi küçük bir izleme aracı kurup HTTP/TCP kontrolleri tanımlayabilirsiniz. Ev bağlantılarında 25 numaralı port genellikle kapalı olduğu için e-posta gönderimi sorun çıkarabilir; ntfy gibi bir bildirim uygulaması veya kendi barındırdığınız bir bildirim kanalı daha güvenilir çalışır. İzleme, yedeklemenin ve yedek diskinin yerini tutmaz; ayrı bir sistemden (telefon veya başka bir makine) erişilebilirliği test edin.",
              en: "To hear about crashed services or certificates about to expire, run a small monitoring tool such as Uptime Kuma and define HTTP/TCP checks. Home connections usually block port 25, so email delivery can be unreliable; a notification app such as ntfy or a self-hosted push channel works better. Monitoring does not replace backups or an offline backup disk; test reachability from a separate system (your phone or another machine)."
            }
          },
          {
            type: "callout",
            tone: "warn",
            title: {
              tr: "Otomatik güncelleyicilere körlemesine güvenmeyin",
              en: "Do not trust automatic updaters blindly"
            },
            text: {
              tr: "Watchtower benzeri araçlar konteynerleri otomatik güncelleyebilir; ancak veritabanı şeması değiştiren büyük sürümlerde habersiz güncelleme veri kaybına veya servisin çökmesine yol açabilir. Otomatik güncellemeyi yalnızca düşük riskli, sürüm sabitlenmiş ve önemsiz servislerde kullanın; Nextcloud, Immich ve veritabanı konteynerlerini her zaman elde, yedekle ve sürüm notlarıyla güncelleyin.",
              en: "Tools such as Watchtower can update containers automatically, but an unannounced major version with schema changes can lose data or break a service. Use automatic updates only for low-risk, pinned, unimportant services; always update Nextcloud, Immich, and database containers manually, with a backup and the release notes."
            }
          }
        ]
      },
      {
        id: "security",
        icon: "shield-check",
        title: {
          tr: "Güvenlik kontrol listesi: ev sunucusunu sağlam tutmak",
          en: "Security checklist: keeping the home server locked down"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "Bir sunucuyu İnternet'e açmasanız bile yanlış yapılandırma, eski bir imaj veya güvenilmeyen bir şablon bütün verilerinizi riske atabilir. Aşağıdaki liste kurulumdan sonra bir kez gözden geçirmek ve ayda bir hatırlamak için hazırlanmıştır. Amaç kusursuz olmak değil; en olası hataları baştan kapatmaktır.",
              en: "Even if you never expose a server to the internet, a misconfiguration, an outdated image, or an untrusted template can put all your data at risk. The list below is meant to be reviewed once after setup and recalled once a month. The goal is not perfection; it is closing the most likely mistakes up front."
            }
          },
          {
            type: "checklist",
            items: [
              {
                tr: "SSH'da yalnızca anahtarla giriş açık; parola ile giriş ve root girişi kapalı.",
                en: "SSH accepts key-only logins; password authentication and root login are disabled."
              },
              {
                tr: "Her servis ve yönetici hesabı için farklı, güçlü parolalar kullanılıyor; Nextcloud gibi servislerde iki adımlı doğrulama açık.",
                en: "Every service and admin account uses a unique, strong password; two-factor authentication is enabled where available, such as on Nextcloud."
              },
              {
                tr: ".env dosyaları chmod 600 ile korunuyor, sürüm kontrolüne eklenmiyor ve ekran görüntülerinde ya da sohbetlerde paylaşılmıyor.",
                en: ".env files are protected with chmod 600, excluded from version control, and never shared in screenshots or chats."
              },
              {
                tr: "Konteyner imajları yalnızca resmî kaynaklardan çekiliyor; mümkünse belirli sürümlere sabitleniyor ve düzenli güncelleniyor.",
                en: "Container images come only from official sources, are pinned to specific versions where practical, and are updated regularly."
              },
              {
                tr: "Yönetim panelleri (Portainer, Pi-hole, Jellyfin, Vaultwarden) VPN veya yerel ağ dışına açılmıyor; port 53, 80 ve 443 dışında gereksiz port açık değil.",
                en: "Admin panels (Portainer, Pi-hole, Jellyfin, Vaultwarden) are not exposed beyond the VPN or local network; no unnecessary ports beyond 53, 80, and 443 are open."
              },
              {
                tr: "Docker soketi (/var/run/docker.sock) yalnızca güvendiğiniz yönetim araçlarına ve asla dışarıya açık bir konteynere bağlanmıyor.",
                en: "The Docker socket (/var/run/docker.sock) is mounted only into trusted management tools and never into an internet-facing container."
              },
              {
                tr: "Yönlendiricide UPnP ve DMZ kapalı; yönetim parolası değiştirilmiş durumda.",
                en: "UPnP and DMZ are disabled on the router, and its admin password has been changed."
              },
              {
                tr: "Yedekler şifreli ve çevrimdışı/uzak bir kopyaya sahip; yedek parolası ayrı yerde saklanıyor.",
                en: "Backups are encrypted with an offline or remote copy, and the backup password is stored separately."
              },
              {
                tr: "Host güvenlik güncellemeleri otomatik; konteyner güncellemeleri aylık rutinde ve öncesinde yedek alınıyor.",
                en: "Host security updates are automatic; container updates follow a monthly routine and always start with a backup."
              },
              {
                tr: "Sunucu ve yedek diskleri fiziksel olarak güvenli bir yerde; ani elektrik kesintilerine karşı UPS veya önlem var.",
                en: "The server and backup disks are physically secure, and a UPS or other measure protects against sudden power cuts."
              }
            ]
          },
          {
            type: "callout",
            tone: "warn",
            title: {
              tr: "Docker soketi root yetkisi demektir",
              en: "The Docker socket equals root access"
            },
            text: {
              tr: "Bir konteynerin içine /var/run/docker.sock bağlamak, o konteynere sunucudaki neredeyse tüm yetkileri vermek gibidir: konteyner kolayca ayrıcalıklı başka bir konteyner başlatıp dosya sistemine erişebilir. Portainer, Watchtower veya otomatik güncelleyiciler gibi araçları bu soketi kullandığı için yalnızca yerel ağdan veya VPN üzerinden erişilebilir tutun; mümkünse soketi salt okunur (:ro) bağlayın ve bu araçların yönetim arayüzünü asla doğrudan İnternet'e açmayın.",
              en: "Mounting /var/run/docker.sock into a container is close to handing that container almost all privileges on the host: it can start a privileged container and reach the filesystem. Tools such as Portainer, Watchtower, or automatic updaters use this socket, so keep them reachable only from the local network or a VPN; mount the socket read-only (:ro) where possible, and never expose their admin UI directly to the internet."
            }
          },
          {
            type: "p",
            text: {
              tr: "Evinizde birden fazla kişi kullanıyorsa Nextcloud'da herkes için ayrı hesap açın ve yönetici hesabını günlük işler için kullanmayın. Çocuklar veya misafirler için ayrı bir Wi-Fi ağı ve DNS filtresi düşünebilirsiniz; ancak Pi-hole gibi bir DNS filtresini tek başına güvenlik önlemi saymayın, yalnızca reklam ve istenmeyen alan adlarını azaltan bir katman olarak görün.",
              en: "If several people share your home, create separate Nextcloud accounts for everyone and avoid using the admin account for daily work. For children or guests, consider a separate Wi-Fi network and DNS filter; but do not treat a DNS filter such as Pi-hole as a security control on its own — it is only a layer that reduces ads and unwanted domains."
            }
          }
        ]
      },
      {
        id: "troubleshooting",
        icon: "bug",
        title: {
          tr: "Sık karşılaşılan sorunlar ve hızlı teşhis",
          en: "Common problems and quick diagnostics"
        },
        blocks: [
          {
            type: "table",
            headers: {
              tr: ["Belirti", "Olası neden", "Çözüm"],
              en: ["Symptom", "Likely cause", "Fix"]
            },
            rows: {
              tr: [
                ["Pi-hole başlamıyor: 53 portu kullanılıyor", "systemd-resolved veya başka bir DNS servisi 53'ü dinliyor", "sudo ss -ltnp | grep :53 ile bakın; /etc/systemd/resolved.conf içinde DNSStubListener=no yapıp systemd-resolved'ı yeniden başlatın."],
                ["permission denied: /var/run/docker.sock", "Kullanıcı docker grubunda değil veya oturum yenilenmemiş", "sudo usermod -aG docker $USER yapıp oturumu kapatıp açın; hâlâ sürüyorsa id komutuyla grubu kontrol edin."],
                ["Konteyner sürekli yeniden başlıyor", "Eksik ortam değişkeni, yanlış yapılandırma veya dosya izni", "docker compose logs --tail=100 <servis> ile ilk hatayı okuyun; .env ve klasör izinlerini kontrol edin."],
                ["Caddy 502 Bad Gateway veriyor", "Yanlış hedef adres/port veya servis çalışmıyor", "Hedefin 127.0.0.1:8080 gibi yayınlanmış porta baktığından emin olun; docker compose ps ile servisi kontrol edin."],
                ["Başka cihazdan servise ulaşılamıyor", "Servis 127.0.0.1'e bağlı veya güvenlik duvarı engelliyor", "Bu çoğu zaman bilinçli bir güvenliktir; Tailscale/Caddy/SSH tüneli kullanın veya LAN IP'sine bağlayın. ss -ltnp ve ufw status ile doğrulayın."],
                ["Disk doldu veya veritabanı hata veriyor", "Günlükler, kullanılmayan imajlar veya yedekler diski doldurmuş", "df -h, docker system df ve du -sh /srv/docker/* çıktılarına bakın; günlük sınırı koyun, volume'suz temizlik yapın."],
                ["ARM kartta imaj bulunamıyor", "İmajın ARM64 sürümü yok (no matching manifest)", "Çok mimarili resmî imaj seçin veya x86_64 donanıma geçin; imaj sayfasında desteklenen mimarilere bakın."],
                ["Nextcloud güvenilmeyen alan adı uyarısı", "Farklı IP veya alan adıyla erişim", "NEXTCLOUD_TRUSTED_DOMAINS değerine eriştiğiniz adresi ekleyip docker compose up -d ile yeniden oluşturun."],
                ["Immich büyük güncellemeden sonra açılmıyor", "Sürüm atlanmış veya uyumsuz compose/veritabanı", "Yedeğe dönün; resmî sürüm notlarını izleyerek aynı sürümün compose dosyasıyla adım adım yükseltin."],
                ["Konteyner kapanınca veriler kayboluyor", "Kalıcı volume veya bağlanmış klasör tanımlanmamış", "Compose dosyasındaki volumes satırlarını kontrol edin; veriler konteyner katmanında değil, volume/bağlama klasöründe olmalı."]
              ],
              en: [
                ["Pi-hole will not start: port 53 is in use", "systemd-resolved or another DNS service is listening on 53", "Check with sudo ss -ltnp | grep :53; set DNSStubListener=no in /etc/systemd/resolved.conf and restart systemd-resolved."],
                ["permission denied: /var/run/docker.sock", "The user is not in the docker group or the session was not refreshed", "Run sudo usermod -aG docker $USER, log out and back in; if it persists, check the group with id."],
                ["A container keeps restarting", "Missing environment variable, wrong configuration, or file permissions", "Read the first error with docker compose logs --tail=100 <service>; check .env and folder ownership."],
                ["Caddy returns 502 Bad Gateway", "Wrong upstream address/port or the service is down", "Make sure the target points at the published port such as 127.0.0.1:8080, and check the service with docker compose ps."],
                ["A service is unreachable from other devices", "It is bound to 127.0.0.1 or the firewall blocks it", "This is often intentional; use Tailscale, Caddy, or an SSH tunnel, or bind to the LAN IP. Verify with ss -ltnp and ufw status."],
                ["The disk is full or the database errors", "Logs, unused images, or backups have filled the disk", "Inspect df -h, docker system df, and du -sh /srv/docker/*; set log limits and clean without touching volumes."],
                ["No image is found on an ARM board", "The image has no ARM64 build (no matching manifest)", "Choose an official multi-arch image or move to x86_64 hardware; check supported architectures on the image page."],
                ["Nextcloud warns about an untrusted domain", "You are using a different IP or domain name", "Add the address you use to NEXTCLOUD_TRUSTED_DOMAINS and recreate the container with docker compose up -d."],
                ["Immich will not start after a major update", "A release was skipped or the compose file and database are mismatched", "Restore the backup; follow the official release notes and upgrade step by step using the matching release's compose file."],
                ["Data disappears when a container stops", "No persistent volume or bind mount is defined", "Check the volumes lines in the compose file; data must live in a volume or bind-mounted folder, not in the container layer."]
              ]
            }
          },
          {
            type: "code",
            label: {
              tr: "Temel teşhis komutları",
              en: "Core diagnostic commands"
            },
            text: "docker compose ps\ndocker compose logs --tail=100\ndocker compose config\nsudo ss -ltnp\nsudo ufw status verbose\nsudo journalctl -u docker -n 50 --no-pager\ndf -h\nfree -h",
            note: {
              tr: "Sorunu daraltmak için aynı anda birden çok değişikliği değil, tek bir değişikliği deneyin. Önce konteynerin sağlık durumuna, sonra günlüklerine, ardından port ve güvenlik duvarına bakın. Yeni bir yapılandırma denedikten sonra docker compose config ile sözdizimini doğrulayın; işe yaramazsa değişikliği geri alın. Yedeği olmayan bir kurulumda deneysel komutlar çalıştırmayın.",
              en: "To narrow down a problem, change one variable at a time rather than several at once. Check container health first, then logs, then ports and the firewall. After editing configuration, validate the syntax with docker compose config; if the change does not help, revert it. Do not run experimental commands on a setup that has no backup."
            }
          },
          {
            type: "callout",
            tone: "tip",
            title: {
              tr: "Çalışan sistemi kopyalamadan denemeyin",
              en: "Do not experiment on your only working copy"
            },
            text: {
              tr: "Bir güncelleme veya yeni servis denemesi öncesi /srv/docker klasörünün yedeğini almak, çoğu hatadan dakikalar içinde geri dönmenizi sağlar. Bir sorunla karşılaştığınızda önce son değişikliği hatırlayın: yeni eklenen ortam değişkeni, değiştirilen port, güncellenen imaj etiketi veya değişen klasör izni. Günlüklerdeki ilk hata satırı neredeyse her zaman asıl nedeni söyler; sonraki satırlar çoğu zaman zincirleme sonuçtur.",
              en: "Backing up the /srv/docker folder before an update or a new service trial lets you roll back from most mistakes within minutes. When something breaks, first recall your last change: a new environment variable, a changed port, an updated image tag, or a different folder permission. The first error line in the logs almost always names the root cause; lines after it are usually knock-on effects."
            }
          }
        ]
      },
      {
        id: "advanced-checklist",
        icon: "list",
        title: {
          tr: "Kurulum sonrası kontrol listesi ve sonraki adımlar",
          en: "Post-setup checklist and next steps"
        },
        blocks: [
          {
            type: "checklist",
            items: [
              {
                tr: "Sunucuya sabit IP verdiniz, SSH anahtarıyla bağlanıyorsunuz ve parola ile giriş kapalı.",
                en: "The server has a fixed IP, you connect with an SSH key, and password logins are disabled."
              },
              {
                tr: "Docker ve Compose çalışıyor; en az bir servis (örneğin Nextcloud) sağlıklı biçimde ayakta.",
                en: "Docker and Compose work, and at least one service (for example Nextcloud) is healthy."
              },
              {
                tr: "Servise yalnızca güvenli yoldan (yerel ağ, SSH tüneli, Tailscale/WireGuard veya HTTPS) erişiyorsunuz.",
                en: "You reach the service only through a secure path (local network, SSH tunnel, Tailscale/WireGuard, or HTTPS)."
              },
              {
                tr: "Yönlendiricide gereksiz port açık değil; UPnP ve DMZ kapalı; güvenlik duvarı kuralları gözden geçirildi.",
                en: "No unnecessary ports are open on the router; UPnP and DMZ are off; firewall rules have been reviewed."
              },
              {
                tr: "Host için otomatik güvenlik güncellemeleri açık; konteyner güncellemeleri için aylık bakım rutini belirlendi.",
                en: "Automatic host security updates are enabled, and a monthly maintenance routine for container updates is set."
              },
              {
                tr: "Yedek alındı, farklı bir ortama kopyalandı ve en az bir kez geri yükleme provası yapıldı.",
                en: "A backup exists, has been copied to another medium, and has been restore-tested at least once."
              },
              {
                tr: "Ailenizden biri telefonundan veya bilgisayarından test ederek servise erişebildi; kullanım kolaylığı kontrol edildi.",
                en: "A family member has tested access from their phone or computer, confirming it is easy enough to use."
              },
              {
                tr: "Günlüklerde hata yok ve disk kullanımı beklenen aralıkta; izleme için Uptime Kuma gibi bir araç planlandı.",
                en: "Logs show no errors and disk usage is within expectations; monitoring such as Uptime Kuma is planned."
              }
            ]
          },
          {
            type: "p",
            text: {
              tr: "Bu noktadan sonra iki yol var. Birincisi yeni servisleri sırayla eklemek: Home Assistant ile akıllı ev cihazlarını yerelleştirmek, Gitea ile kendi Git depolarınızı barındırmak, Syncthing ile cihazlar arasında dosya senkronize etmek veya Uptime Kuma ile servisleri izlemek. İkincisi altyapıyı büyütmek: birden fazla sanal makine ve konteyner yönetmeye başladığınızda Proxmox gibi bir hipervizör, ayrı bir NAS veya ZFS havuzu düşünebilirsiniz. İlk aşamada bunlara gerek yoktur; tek bir Docker sunucusu yıllarca yeterlidir.",
              en: "From here you have two paths. The first is adding services one by one: local smart-home control with Home Assistant, your own Git repositories with Gitea, file sync between devices with Syncthing, or service monitoring with Uptime Kuma. The second is growing the infrastructure: once you manage several virtual machines and containers, consider a hypervisor such as Proxmox, or a dedicated NAS or ZFS pool. You do not need any of that at first; a single Docker server can serve you well for years."
            }
          },
          {
            type: "links",
            title: {
              tr: "PickFOSS'ta ilgili sayfalar ve rehberler",
              en: "Related pages and guides on PickFOSS"
            },
            items: [
              {
                href: "category.html?k=virtualization",
                label: {
                  tr: "Sanallaştırma ve Bulut kategorisi",
                  en: "Virtualization & Cloud category"
                },
                text: {
                  tr: "Kendi sunucunuzda barındırabileceğiniz bulut, konteyner ve sanal makine uygulamaları",
                  en: "Cloud, container, and virtual machine apps you can host on your own server"
                }
              },
              {
                href: "category.html?k=networking",
                label: {
                  tr: "Ağ ve Sunucular kategorisi",
                  en: "Networking & Servers category"
                },
                text: {
                  tr: "Ters vekil sunucular, VPN araçları, izleme ve DNS uygulamaları",
                  en: "Reverse proxies, VPN tools, monitoring, and DNS applications"
                }
              },
              {
                href: "category.html?k=privacy",
                label: {
                  tr: "Gizlilik ve Güvenlik kategorisi",
                  en: "Privacy & Security category"
                },
                text: {
                  tr: "Pi-hole, WireGuard, parola yöneticileri ve daha fazlası",
                  en: "Pi-hole, WireGuard, password managers, and more"
                }
              },
              {
                href: "article.html?id=run-open-source-ai-locally",
                label: {
                  tr: "Kendi bilgisayarınıza yapay zeka kurma rehberi",
                  en: "Running open-source AI on your own computer"
                },
                text: {
                  tr: "Sunucunuzda yerel LLM çalıştırmak için Ollama, Open WebUI ve model seçimi",
                  en: "Ollama, Open WebUI, and model selection for running local LLMs on your server"
                }
              },
              {
                href: "article.html?id=linux-post-install-first-10-steps",
                label: {
                  tr: "Linux kurulum sonrası ilk 10 adım",
                  en: "First 10 steps after installing Linux"
                },
                text: {
                  tr: "Temel araçlar, güncellemeler, yedekleme ve güvenlik alışkanlıkları",
                  en: "Essential tools, updates, backups, and security habits"
                }
              }
            ]
          },
          {
            type: "cta",
            title: {
              tr: "Bir sonraki servisi seçin",
              en: "Choose your next service"
            },
            text: {
              tr: "Kendi sunucunuzda çalıştırabileceğiniz daha fazla uygulamayı Sanallaştırma ve Bulut kategorisinde bulabilir, başka bir uygulamanın Linux'ta olup olmadığını Uygulama Ara sayfasında kontrol edebilirsiniz.",
              en: "Browse more applications you can run on your own server in the Virtualization & Cloud category, or check whether another app is available on Linux on the Find an App page."
            },
            actions: [
              {
                label: {
                  tr: "Sanallaştırma ve Bulut",
                  en: "Virtualization & Cloud"
                },
                href: "category.html?k=virtualization",
                kind: "primary",
                icon: "cloud"
              },
              {
                label: {
                  tr: "Uygulama Ara",
                  en: "Find an App"
                },
                href: "app-search.html",
                kind: "secondary",
                icon: "search"
              }
            ]
          }
        ]
      },
      {
        id: "video-resources",
        icon: "clapperboard",
        title: {
          tr: "Videolu kaynaklar ve resmî belgeler",
          en: "Video sources and official documentation"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "Yazılı adımları görsel olarak takip etmek isterseniz aşağıdaki iki videoyu kullanabilirsiniz. İlk video İngilizce ve bir sanal makinede Debian, Docker, Immich ve Nextcloud kurarak kendi kendine yeten bir ev laboratuvarı oluşturuyor; ikinci video Türkçe olarak sunucu seçimi, SSH, Runtipi ve Docker kurulumu, panel ayarları ve Cloudflare Tunnel ile alan adı bağlamayı 24 dakikada anlatıyor.",
              en: "If you want to follow the written steps visually, use the two videos below. The first is in English and builds a self-sufficient home lab on a virtual machine with Debian, Docker, Immich, and Nextcloud; the second is in Turkish and covers choosing a server, SSH, installing Runtipi and Docker, panel settings, and connecting a domain with Cloudflare Tunnel in 24 minutes."
            }
          },
          {
            type: "videos",
            items: [
              {
                id: "eaq8nkSYDs8",
                url: "https://www.youtube.com/watch?v=eaq8nkSYDs8",
                title: {
                  tr: "They Said Self-Hosting Was Hard!",
                  en: "They Said Self-Hosting Was Hard!"
                },
                source: {
                  tr: "arthurpizza (İngilizce)",
                  en: "arthurpizza (English)"
                },
                description: {
                  tr: "Debian, Docker, Immich ve Nextcloud ile küçük bir sanal makinede ev sunucusu kuran uygulamalı bir tur; kurulumun ne kadar erişilebilir olduğunu gösterir.",
                  en: "A hands-on walkthrough that sets up a tiny virtual-machine homelab with Debian, Docker, Immich, and Nextcloud, showing how approachable self-hosting can be."
                }
              },
              {
                id: "45e9ftDiUPI",
                url: "https://www.youtube.com/watch?v=45e9ftDiUPI",
                title: {
                  tr: "24 Dakikada Kendi Sunucunu Kur!",
                  en: "24 Dakikada Kendi Sunucunu Kur!"
                },
                source: {
                  tr: "Yusuf İpek (Türkçe)",
                  en: "Yusuf İpek (Turkish)"
                },
                description: {
                  tr: "Sunucu seçimi, SSH bağlantısı, Runtipi ve Docker kurulumu, panel erişimi ve Cloudflare Tunnel ile alan adı bağlamayı anlatan Türkçe rehber.",
                  en: "A Turkish walkthrough covering server selection, SSH access, Runtipi and Docker setup, panel access, and connecting a domain with Cloudflare Tunnel."
                }
              }
            ]
          },
          {
            type: "links",
            title: {
              tr: "Resmî belgeler ve topluluk kaynakları",
              en: "Official docs and community resources"
            },
            items: [
              {
                href: "https://docs.docker.com/",
                external: true,
                label: "Docker Docs",
                text: {
                  tr: "Docker Engine ve Compose kurulumu, komutlar ve sorun giderme",
                  en: "Docker Engine and Compose installation, commands, and troubleshooting"
                }
              },
              {
                href: "https://github.com/nextcloud/docker",
                external: true,
                label: "Nextcloud Docker",
                text: {
                  tr: "Resmî imaj değişkenleri, compose örnekleri ve yükseltme notları",
                  en: "Official image variables, compose examples, and upgrade notes"
                }
              },
              {
                href: "https://docs.immich.app/",
                external: true,
                label: "Immich Docs",
                text: {
                  tr: "Kurulum, yedekleme, donanım gereksinimleri ve mobil uygulama",
                  en: "Installation, backup, hardware requirements, and mobile apps"
                }
              },
              {
                href: "https://docs.pi-hole.net/",
                external: true,
                label: "Pi-hole Docs",
                text: {
                  tr: "Docker kurulumu, DNS yapılandırması ve sorun giderme",
                  en: "Docker installation, DNS configuration, and troubleshooting"
                }
              },
              {
                href: "https://jellyfin.org/docs/",
                external: true,
                label: "Jellyfin Docs",
                text: {
                  tr: "Kurulum, medya kütüphaneleri ve donanım hızlandırma",
                  en: "Installation, media libraries, and hardware acceleration"
                }
              },
              {
                href: "https://github.com/dani-garcia/vaultwarden/wiki",
                external: true,
                label: "Vaultwarden Wiki",
                text: {
                  tr: "Yapılandırma, HTTPS zorunluluğu ve yedekleme",
                  en: "Configuration, HTTPS requirements, and backups"
                }
              },
              {
                href: "https://caddyserver.com/docs/",
                external: true,
                label: "Caddy Docs",
                text: {
                  tr: "Caddyfile, otomatik HTTPS ve ters vekil ayarları",
                  en: "Caddyfile, automatic HTTPS, and reverse proxy settings"
                }
              },
              {
                href: "https://tailscale.com/kb/",
                external: true,
                label: "Tailscale Docs",
                text: {
                  tr: "Kurulum, Tailscale Serve ve cihaz paylaşımı",
                  en: "Installation, Tailscale Serve, and device sharing"
                }
              },
              {
                href: "https://www.wireguard.com/quickstart/",
                external: true,
                label: "WireGuard Quickstart",
                text: {
                  tr: "Kendi VPN'iniz için anahtar üretimi ve yapılandırma",
                  en: "Key generation and configuration for your own VPN"
                }
              },
              {
                href: "https://restic.readthedocs.io/",
                external: true,
                label: "Restic Docs",
                text: {
                  tr: "Şifreli yedekleme, uzak depo ve geri yükleme",
                  en: "Encrypted backups, remote repositories, and restore"
                }
              },
              {
                href: "https://github.com/awesome-selfhosted/awesome-selfhosted",
                external: true,
                label: "Awesome Selfhosted",
                text: {
                  tr: "Kendi sunucunuzda çalıştırabileceğiniz açık kaynak servislerin topluluk listesi",
                  en: "A community list of open-source services you can run on your own server"
                }
              }
            ]
          },
          {
            type: "videos",
            title: {
              tr: "Ek videolar",
              en: "Extra videos"
            },
            text: {
              tr: "Ev sunucusu kurulumunu derinleştiren iki ek video: ilki İngilizce olarak Docker Compose'un mantığını ve çok konteynerli servisleri, ikincisi Türkçe olarak Nextcloud ile kendi kişisel bulutunuzu adım adım kurmayı anlatıyor.",
              en: "Two extras that deepen the home-server setup: the first explains Docker Compose and multi-container services in English, the second shows setting up your own private cloud with Nextcloud in Turkish."
            },
            items: [
              {
                id: "DM65_JyGxCo",
                url: "https://www.youtube.com/watch?v=DM65_JyGxCo",
                title: {
                  tr: "Docker Compose will BLOW your MIND!! (a tutorial)",
                  en: "Docker Compose will BLOW your MIND!! (a tutorial)"
                },
                source: {
                  tr: "NetworkChuck (İngilizce)",
                  en: "NetworkChuck (English)"
                },
                description: {
                  tr: "Docker Compose dosyasıyla birden fazla konteyneri tek komutla çalıştırmayı eğlenceli bir dille anlatır.",
                  en: "Explains running multiple containers with a single Docker Compose file in an engaging style."
                }
              },
              {
                id: "kiXVK0b4F1Y",
                url: "https://www.youtube.com/watch?v=kiXVK0b4F1Y",
                title: {
                  tr: "Kendi Google Drive'ımızı Yaptık! Adım Adım Nextcloud Rehberi",
                  en: "We Built Our Own Google Drive! Step-by-Step Nextcloud Guide"
                },
                source: {
                  tr: "Techolay (Türkçe)",
                  en: "Techolay (Turkish)"
                },
                description: {
                  tr: "Nextcloud kurulumu ve kişisel bulut depolama için pratik yapılandırma adımları.",
                  en: "Nextcloud installation and practical configuration steps for personal cloud storage."
                }
              }
            ]
          }
        ]
      },
      {
        id: "additional-resources",
        icon: "link",
        title: {
          tr: "Ek kaynaklar ve güvenilir kaynaklar",
          en: "Extra resources and trusted sources"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "Ev sunucusu ve Docker servislerini güvenilir belgelerden kurmaya devam etmek için aşağıdaki resmî ve topluluk kaynaklarına göz atabilirsiniz.",
              en: "To continue building your home server and Docker services from trusted documentation, see the official and community resources below."
            }
          },
          {
            type: "links",
            items: [
              {
                href: "https://docs.docker.com/",
                external: true,
                label: "Docker Docs",
                text: {
                  tr: "Docker kurulumu, konteynerler ve ağ belgeleri",
                  en: "Docker installation, containers, and networking documentation"
                }
              },
              {
                href: "https://docs.docker.com/compose/",
                external: true,
                label: "Docker Compose Docs",
                text: {
                  tr: "Çok konteynerli servisleri tanımlama ve çalıştırma kılavuzu",
                  en: "Guide to defining and running multi-container services"
                }
              },
              {
                href: "https://github.com/awesome-selfhosted/awesome-selfhosted",
                external: true,
                label: "Awesome Selfhosted",
                text: {
                  tr: "Kendi sunucunuzda barındırabileceğiniz açık kaynak servisler listesi",
                  en: "List of open-source services you can self-host"
                }
              },
              {
                href: "https://docs.nextcloud.com/server/latest/admin_manual/",
                external: true,
                label: "Nextcloud Admin Manual",
                text: {
                  tr: "Nextcloud kurulumu, yedekleme ve güvenlik belgeleri",
                  en: "Nextcloud installation, backup, and security documentation"
                }
              },
              {
                href: "https://docs.immich.app/",
                external: true,
                label: "Immich belgeleri",
                text: {
                  tr: "Immich fotoğraf ve video arşivinin kurulumu",
                  en: "Installing the Immich photo and video library"
                }
              },
              {
                href: "https://docs.pi-hole.net/",
                external: true,
                label: "Pi-hole belgeleri",
                text: {
                  tr: "Ağ geneli DNS filtresi kurulumu ve yapılandırması",
                  en: "Installing and configuring a network-wide DNS filter"
                }
              },
              {
                href: "https://jellyfin.org/docs/",
                external: true,
                label: "Jellyfin belgeleri",
                text: {
                  tr: "Kendi medya sunucunuz için Jellyfin kılavuzları",
                  en: "Jellyfin guides for your own media server"
                }
              },
              {
                href: "https://github.com/dani-garcia/vaultwarden/wiki",
                external: true,
                label: "Vaultwarden Wiki",
                text: {
                  tr: "Hafif Bitwarden uyumlu parola sunucusu kurulumu",
                  en: "Setting up a lightweight Bitwarden-compatible password server"
                }
              }
            ]
          }
        ]
      }
    ]
  }
]);
