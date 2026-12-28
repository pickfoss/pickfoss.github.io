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

  var guideCloud = {
    id: "self-hosted-cloud-photos-nextcloud-immich",
    category: "network-server",
    order: 36,
    icon: "cloud",
    tone: "teal",
    published: "2026-12-27",
    updated: "2026-12-27",
    readingTime: 61,
    level: L("İleri", "Advanced"),
    title: L(
      "Kendi Bulut ve Fotoğraf Sunucun: Nextcloud ve Immich ile Google Drive ve Photos'un Yerini Almak",
      "Self-Hosted Cloud & Photos: Replacing Google Drive and Photos with Nextcloud & Immich"
    ),
    summary: L(
      "Eski bir bilgisayar, mini PC veya VPS üzerinde Nextcloud AIO/Compose ve Immich kurarak Google Drive, Photos ve yıllık aboneliklerden bağımsız, kendi yönettiğiniz bir bulut kurun: donanım planı, Docker ve Caddy ters proxy, TLS, Google Takeout göçü, mobil yedekleme, güvenlik sertleştirme, 3-2-1 yedekleme, performans ayarı ve sorun giderme.",
      "Build your own cloud on an old PC, mini PC or VPS with Nextcloud AIO/Compose and Immich, free from Google Drive, Photos and yearly subscriptions: hardware planning, Docker and Caddy reverse proxy, TLS, Google Takeout migration, mobile backup, security hardening, 3-2-1 backups, performance tuning and troubleshooting."
    ),
    highlights: L(
      [
        "Nextcloud ve Immich'in görev dağılımı; hangi işi hangisi yapmalı?",
        "Donanım, depolama, RAM, GPU hızlandırma ve 3-2-1 yedek planı",
        "Nextcloud AIO ve manuel Docker Compose kurulumu",
        "Immich resmi Docker Compose dağıtımı ve güvenli .env yapılandırması",
        "Caddy ile otomatik HTTPS, Google Takeout göçü, sertleştirme ve yedekleme"
      ],
      [
        "Division of labour between Nextcloud and Immich; which should do what?",
        "Hardware, storage, RAM, GPU acceleration and a 3-2-1 backup plan",
        "Nextcloud All-in-One and manual Docker Compose deployment",
        "Official Immich Docker Compose deployment and secure .env configuration",
        "Automatic HTTPS with Caddy, Google Takeout migration, hardening and backups"
      ]
    ),
    tags: L(
      ["Nextcloud", "Immich", "Kendi sunucun", "Docker", "Caddy", "Google Drive", "Google Photos", "Yedekleme", "Gizlilik"],
      ["Nextcloud", "Immich", "Self-hosting", "Docker", "Caddy", "Google Drive", "Google Photos", "Backup", "Privacy"]
    ),
    sections: [
      section(
        "scope",
        "circle-help",
        "Neden kendi bulutunuz ve Nextcloud ile Immich neden birlikte?",
        "Why self-host and why Nextcloud and Immich together?",
        [
          p(
            `Bulut depolama ve fotoğraf hizmetleri günlük hayatın merkezinde; ancak ücretsiz planların kotaları, fiyat artışları, hesap kapatma riskleri ve verilerin yurt dışındaki sunucularda işlenmesi birçok kullanıcı ve kurum için yeterli değil. Kendi sunucunuzda barındırdığınız çözüm veriyi sizin kontrolünüze verir, aboneliği ortadan kaldırır ve aileyi/küçük ekibi tek yerde toplar. Karşılığında güncelleme, yedekleme, güvenlik ve kesintisizlik sorumluluğu size geçer.`,
            `Cloud storage and photo services sit at the centre of daily life, but free-tier quotas, price increases, account closure risks and data being processed on foreign servers are not acceptable for many users and organisations. A solution hosted on your own server puts data under your control, removes subscriptions and gathers family or a small team in one place. In return, responsibility for updates, backups, security and availability moves to you.`
          ),
          p(
            `Nextcloud bir dosya senkronizasyonu, WebDAV, takvim, kişiler, görevler, sohbet ve işbirliği platformudur; Immich ise Google Photos benzeri, mobil yedekleme, yüz tanıma, arama, albümler ve zaman çizelgesi odaklı modern bir fotoğraf/video kütüphanesidir. İkisini aynı sunucuda ayrı konteyner yığınları olarak çalıştırmak en sağlıklı yoldur: Nextcloud dosya ve takvim işini, Immich fotoğraf deneyimini üstlenir.`,
            `Nextcloud is a file sync, WebDAV, calendar, contacts, tasks, chat and collaboration platform; Immich is a modern photo/video library focused on mobile backup, face recognition, search, albums and a timeline, much like Google Photos. Running them as separate container stacks on the same server is the healthiest path: Nextcloud handles files and calendars, Immich handles the photo experience.`
          ),
          table(
            ["İhtiyaç", "Nextcloud", "Immich"],
            ["Need", "Nextcloud", "Immich"],
            [
              ["Dosya senkronizasyonu", "Çok güçlü, masaüstü ve mobil istemciler", "Sınırlı; fotoğraf/video odaklı"],
              ["Fotoğraf zaman çizelgesi ve arama", "Temel galeri, yüz/nesne araması zayıf", "Çok güçlü, yüz ve semantik arama, harita"],
              ["Takvim, kişiler, görevler", "CalDAV/CardDAV ile tam destek", "Yok"],
              ["Ofis ve işbirliği", "Collabora/OnlyOffice, Talk, Deck, Forms", "Yok"],
              ["Mobil otomatik fotoğraf yedeği", "Destekler ama deneyim sınırlı", "Birinci sınıf, arka plan yedekleme"],
              ["Kaynak tüketimi", "Daha ağır (PHP, veritabanı, cron)", "Orta-yüksek; ML için ek RAM/CPU"],
              ["Lisans", "AGPL-3.0", "AGPL-3.0"]
            ],
            [
              ["File synchronisation", "Very strong with desktop and mobile clients", "Limited; photo/video focused"],
              ["Photo timeline and search", "Basic gallery, weak face/object search", "Very strong: face and semantic search, map"],
              ["Calendar, contacts, tasks", "Full CalDAV/CardDAV support", "None"],
              ["Office and collaboration", "Collabora/OnlyOffice, Talk, Deck, Forms", "None"],
              ["Mobile automatic photo backup", "Supported but limited experience", "First-class background backup"],
              ["Resource use", "Heavier (PHP, database, cron)", "Medium-high; extra RAM/CPU for ML"],
              ["Licence", "AGPL-3.0", "AGPL-3.0"]
            ]
          ),
          callout(
            "warn",
            "Kendi sunucunuz internet'e açılan bir servistir",
            "Your self-hosted server is an internet-facing service",
            `Yanlış yapılandırılmış bir sunucu, verinizi bulut sağlayıcısından daha kötü koruyabilir. Port yönlendirmesi yapmadan önce güncelleme, güçlü parola/2FA, TLS, güvenlik duvarı ve yedekleme planını tamamlayın; mümkünse ilk aşamada yalnızca yerel ağ veya VPN/Tailscale üzerinden erişin.`,
            `A misconfigured server can protect your data worse than a cloud provider. Complete updates, strong passwords/2FA, TLS, firewall and a backup plan before forwarding ports; in the first stage expose it only on the local network or through a VPN/Tailscale.`
          ),
          links("Bu rehberle birlikte okuyun", "Read together with this guide", [
            pageLink(
              "article",
              "build-your-own-home-server",
              "Kendi ev sunucunu kur",
              "Build your own home server",
              "Donanım seçimi, Docker Compose ve servis yönetimi.",
              "Hardware choice, Docker Compose and service management."
            ),
            pageLink(
              "article",
              "linux-backup-and-data-recovery",
              "Linux yedekleme ve veri kurtarma",
              "Linux backup and data recovery",
              "Restic, Borg, SnapRAID ve 3-2-1 yedekleme.",
              "Restic, Borg, SnapRAID and 3-2-1 backups."
            ),
            pageLink(
              "article",
              "privacy-and-security-guide",
              "Gizlilik ve güvenlik rehberi",
              "Privacy and security guide",
              "Parola yöneticisi, 2FA, VPN ve cihaz güvenliği.",
              "Password manager, 2FA, VPN and device security."
            ),
            pageLink(
              "article",
              "docker-and-containers-guide",
              "Docker ve konteyner rehberi",
              "Docker and containers guide",
              "İmajlar, ağlar, volume'lar ve Compose temelleri.",
              "Images, networks, volumes and Compose fundamentals."
            )
          ])
        ]
      ),
      section(
        "hardware",
        "server",
        "Donanım ve kapasite planı: ne kadar RAM, disk ve CPU?",
        "Hardware and capacity planning: how much RAM, disk and CPU?",
        [
          p(
            `Küçük bir aile veya kişisel kurulumda 4 çekirdekli eski bir masaüstü, 8-16 GB RAM ve iki diskli bir depolama yeterli olabilir. Immich'in makine öğrenmesi (yüz/nesne tanıma) ve video kodlama işlemleri RAM ve CPU tüketir; Nextcloud PHP ve veritabanı tarafı ise disk gecikmesine duyarlıdır. Kullanıcı sayısı, fotoğraf/video hacmi ve eşzamanlı yedekleme sayısını ölçmeden donanım almak pahalıya mal olur.`,
            `For a small family or personal setup an old 4-core desktop, 8-16 GB RAM and two-disk storage may be enough. Immich machine learning (face/object recognition) and video transcoding consume RAM and CPU, while the Nextcloud PHP and database side is sensitive to disk latency. Buying hardware without measuring user count, photo/video volume and concurrent backups gets expensive.`
          ),
          table(
            ["Kullanım", "CPU", "RAM", "Depolama", "Not"],
            ["Use", "CPU", "RAM", "Storage", "Note"],
            [
              ["1-2 kişi, hafif kullanım", "2-4 çekirdek", "4-8 GB", "Veri + %30 boş alan", "Immich ML devre dışı bırakılabilir"],
              ["Aile (3-6 kişi)", "4-6 çekirdek", "16 GB", "2 disk aynalı veya RAID1", "Immich + Nextcloud birlikte rahat"],
              ["Küçük ekip (10-25)", "6-8 çekirdek", "32 GB", "RAID/ZFS + ayrı yedek", "GPU hızlandırma ve izleme önerilir"],
              ["Video ağırlıklı arşiv", "GPU/Quick Sync", "32 GB+", "Yüksek hızlı SSD + HDD arşiv", "Transcode ve thumbnail CPU'yu zorlar"]
            ],
            [
              ["1-2 users, light use", "2-4 cores", "4-8 GB", "Data + 30% free space", "Immich ML can be disabled"],
              ["Family (3-6 users)", "4-6 cores", "16 GB", "2 mirrored disks or RAID1", "Immich + Nextcloud together comfortable"],
              ["Small team (10-25)", "6-8 cores", "32 GB", "RAID/ZFS + separate backup", "GPU acceleration and monitoring recommended"],
              ["Video-heavy archive", "GPU/Quick Sync", "32 GB+", "Fast SSD + HDD archive", "Transcoding and thumbnails strain the CPU"]
            ]
          ),
          bulletList([
            ["Sistem ve veritabanı için SSD, fotoğraf/video arşivi için ayrı HDD veya NAS kullanın", "Use an SSD for the system and database and a separate HDD or NAS for the photo/video archive"],
            ["Yedekleme diski ana sunucudan ayrı olmalı; mümkünse çevrimdışı veya farklı konumda bir kopya tutun", "The backup disk must be separate from the server; keep an offline or off-site copy if possible"],
            ["Elektrik kesintisine karşı UPS ve düzenli geri yükleme testi, RAID'den daha önemlidir", "A UPS against power loss and regular restore tests matter more than RAID"],
            ["Immich yüz tanıma için CPU/GPU ister; 4 GB RAM'li sistemde ML özelliklerini kapatın veya yükseltin", "Immich face recognition needs CPU/GPU; disable ML features on a 4 GB system or upgrade"],
            ["Yükleme hızınız (upload) uzaktan erişim deneyimini belirler; 100 Mbit simetrik internet yoksa erişimi VPN ile sınırlayın", "Your upload speed determines remote access quality; without symmetric internet, limit access to VPN"]
          ]),
          callout(
            "tip",
            "Depolamayı asla %100 doldurmayın",
            "Never fill storage to 100%",
            `Btrfs, ZFS, ext4 ve Immich veritabanı dolduğunda yazma işlemleri durabilir, snapshot'lar bozulabilir ve güncellemeler başarısız olur. Veri diskinde en az %20-30 boş alan, kök diskte en az %15 boş alan bırakın ve doluluk uyarısı kurun.`,
            `When Btrfs, ZFS, ext4 or the Immich database fills up, writes stop, snapshots can break and updates fail. Leave at least 20-30% free on the data disk and 15% on the root disk, and set capacity alerts.`
          )
        ]
      ),
      section(
        "architecture",
        "layers",
        "Önerilen mimari: ters proxy, ayrı yığınlar ve ağ izolasyonu",
        "Recommended architecture: reverse proxy, separate stacks and network isolation",
        [
          p(
            `Dışarıya yalnızca 80/443 portlarını açan bir ters proxy (Caddy) kullanmak, uygulamaların kendi portlarını internete açmaktan çok daha güvenlidir. Caddy otomatik Let's Encrypt sertifikası alır, HTTP'yi HTTPS'e yönlendirir ve her alt alan adını ilgili iç porta iletir. Nextcloud ve Immich farklı alt alan adlarına sahip olmalıdır: örneğin cloud.example.com ve photos.example.com. Nextcloud AIO bir alt klasör altında çalışmayı desteklemez.`,
            `Using a reverse proxy (Caddy) that exposes only ports 80/443 to the outside is far safer than opening application ports directly to the internet. Caddy obtains Let's Encrypt certificates automatically, redirects HTTP to HTTPS and forwards each subdomain to the relevant internal port. Nextcloud and Immich should have different subdomains, for example cloud.example.com and photos.example.com. Nextcloud AIO does not support running under a subfolder.`
          ),
          table(
            ["Bileşen", "Dinleme adresi", "Dışa açık mı?", "Görev"],
            ["Component", "Listen address", "Externally exposed?", "Role"],
            [
              ["Caddy", "0.0.0.0:80, 0.0.0.0:443", "Evet", "TLS, yönlendirme, güvenlik başlıkları"],
              ["Nextcloud AIO Apache", "127.0.0.1:11000", "Hayır", "Nextcloud HTTP arka ucu"],
              ["Nextcloud AIO arayüzü", "8080 (kurulumdan sonra kapatın)", "Geçici", "AIO kontrol paneli"],
              ["Immich server", "127.0.0.1:2283", "Hayır", "Web ve API"],
              ["PostgreSQL / MariaDB", "Yalnızca Docker iç ağı", "Asla", "Uygulama veritabanı"],
              ["Redis / Valkey", "Yalnızca Docker iç ağı", "Asla", "Önbellek ve kuyruk"],
              ["SSH", "22 veya özel port", "Anahtar ile", "Yönetim"]
            ],
            [
              ["Caddy", "0.0.0.0:80, 0.0.0.0:443", "Yes", "TLS, redirects, security headers"],
              ["Nextcloud AIO Apache", "127.0.0.1:11000", "No", "Nextcloud HTTP backend"],
              ["Nextcloud AIO interface", "8080 (close after setup)", "Temporary", "AIO control panel"],
              ["Immich server", "127.0.0.1:2283", "No", "Web and API"],
              ["PostgreSQL / MariaDB", "Docker internal network only", "Never", "Application database"],
              ["Redis / Valkey", "Docker internal network only", "Never", "Cache and queue"],
              ["SSH", "22 or custom port", "Key only", "Administration"]
            ]
          ),
          bulletList([
            ["Her uygulama kendi veritabanı ve önbelleğiyle ayrı Compose projesi olarak çalışsın", "Run each app as a separate Compose project with its own database and cache"],
            ["Veritabanı ve Redis portlarını host'a publish etmeyin; yalnızca iç Docker ağında kalsın", "Do not publish database and Redis ports to the host; keep them on the internal Docker network"],
            ["Uygulama portlarını 127.0.0.1'e bağlayın, dışarıya yalnızca Caddy 80/443 açılsın", "Bind app ports to 127.0.0.1 and expose only Caddy 80/443 externally"],
            ["Docker socket'i yalnızca AIO gibi zorunlu konteynerlere ve salt okunur bağlayın", "Mount the Docker socket only into containers that require it, such as AIO, and read-only"],
            ["Alt alan adlarını ve sertifikaları otomatikleştirin, yönetim panellerini IP kısıtı veya VPN arkasına alın", "Automate subdomains and certificates and put admin panels behind IP restrictions or a VPN"]
          ]),
          callout(
            "warn",
            "Veritabanı portunu internete açmak felaket davetiyesidir",
            "Exposing a database port to the internet is an invitation to disaster",
            `5432 (PostgreSQL), 3306 (MariaDB) ve 6379 (Redis) portlarını internete açmak, zayıf parola veya yapılandırma hatası olduğunda verilerinizin dakikalar içinde ele geçirilmesine yol açar. Compose dosyalarında ports satırının yalnızca 127.0.0.1 veya hiç olmadığından emin olun.`,
            `Opening ports 5432 (PostgreSQL), 3306 (MariaDB) and 6379 (Redis) to the internet lets attackers take over your data within minutes if there is a weak password or misconfiguration. Make sure ports lines in Compose files either bind to 127.0.0.1 or are absent.`
          )
        ]
      ),
      section(
        "preparation",
        "terminal",
        "Sunucu hazırlığı: işletim sistemi, Docker, güvenlik duvarı ve dizinler",
        "Server preparation: operating system, Docker, firewall and directories",
        [
          p(
            `Debian 12/13 veya Ubuntu 24.04 LTS gibi uzun destekli bir sunucu sürümü kurun. Kurulumdan sonra tüm paketleri güncelleyin, saat dilimini ve NTP senkronizasyonunu ayarlayın, SSH anahtar tabanlı erişime geçin ve yalnızca gerekli portları açın. Docker'ı dağıtımın depolarından değil, resmi Docker deposundan kurmak güncel Compose eklentisini garanti eder.`,
            `Install a long-support server release such as Debian 12/13 or Ubuntu 24.04 LTS. After installation update all packages, set timezone and NTP synchronisation, move SSH to key-based access and open only required ports. Installing Docker from the official Docker repository instead of distribution packages guarantees the current Compose plugin.`
          ),
          code(
            "Ubuntu 24.04 üzerinde Docker Engine ve Compose eklentisini resmi depodan kurma",
            "Installing Docker Engine and the Compose plugin from the official repository on Ubuntu 24.04",
            `sudo apt update
sudo apt upgrade -y
sudo timedatectl set-timezone Europe/Istanbul
sudo apt install -y ca-certificates curl gnupg ufw fail2ban unattended-upgrades
sudo install -m 0755 -d /etc/apt/keyrings
curl -fsSL https://download.docker.com/linux/ubuntu/gpg | sudo gpg --dearmor -o /etc/apt/keyrings/docker.gpg
sudo chmod a+r /etc/apt/keyrings/docker.gpg
echo "deb [arch=amd64 signed-by=/etc/apt/keyrings/docker.gpg] https://download.docker.com/linux/ubuntu noble stable" | sudo tee /etc/apt/sources.list.d/docker.list >/dev/null
sudo apt update
sudo apt install -y docker-ce docker-ce-cli containerd.io docker-buildx-plugin docker-compose-plugin
sudo systemctl enable --now docker
docker --version
docker compose version`,
            `Debian'da depo satırındaki ubuntu ve noble yerine debian ve bookworm/test adını kullanın. Docker grubuna kullanıcı eklemek yerine sudo docker kullanmak veya grubu bilinçli olarak yapılandırmak daha güvenlidir; docker grubu root yetkisine yakındır.`,
            `On Debian use debian and the appropriate codename instead of ubuntu and noble in the repository line. Using sudo docker instead of adding your user to the docker group, or configuring the group deliberately, is safer; the docker group is close to root privileges.`
          ),
          code(
            "Dizin yapısı, güvenlik duvarı ve temel SSH sertleştirmesi",
            "Directory layout, firewall and basic SSH hardening",
            `sudo mkdir -p /srv/nextcloud /srv/immich /srv/backup /etc/caddy
sudo chmod 750 /srv/nextcloud /srv/immich /srv/backup
sudo ufw default deny incoming
sudo ufw default allow outgoing
sudo ufw allow OpenSSH
sudo ufw allow 80/tcp
sudo ufw allow 443/tcp
sudo ufw allow 8080/tcp
sudo ufw enable
sudo ufw status verbose
sudo systemctl enable --now fail2ban
sudo sshd -T | grep -E "permitrootlogin|passwordauthentication|pubkeyauthentication"
sudo journalctl -u fail2ban -n 20 --no-pager`,
            `SSH portunu değiştirdiyseniz ufw allow OpenSSH yerine o portu açın; aksi halde bağlantınızı kesebilirsiniz. SSH yapılandırmasını değiştirmeden önce ikinci bir oturum açık tutun ve yeni ayarları sshd -t ile doğrulayın. Port 8080'i yalnızca kurulum sırasında geçici açın.`,
            `If you changed the SSH port, allow that port instead of OpenSSH in ufw; otherwise you can lock yourself out. Keep a second session open before changing SSH configuration and validate with sshd -t. Open port 8080 only temporarily during setup.`
          ),
          p(
            `Dosya izinlerini uygulama beklentilerine göre ayarlayın: Nextcloud AIO veri dizinini kendi yönetir; manuel Compose kurulumunda veri dizini web kullanıcısına (genellikle 33:33, yani www-data) yazılabilir olmalıdır. Immich ise UPLOAD_LOCATION ve DB_DATA_LOCATION dizinlerini kendi oluşturur; bu nedenle üst dizini root veya docker kullanıcısına bırakıp yalnızca gerekli izinleri vermek yeterlidir.`,
            `Set file permissions to application expectations: Nextcloud AIO manages its data directory itself; in a manual Compose install the data directory must be writable by the web user (usually 33:33, www-data). Immich creates UPLOAD_LOCATION and DB_DATA_LOCATION itself, so leaving the parent directory owned by root or the docker user with only necessary permissions is enough.`
          )
        ]
      ),
      section(
        "nextcloud-aio",
        "cloud",
        "Nextcloud All-in-One: tek komutla sertifikalı ve bakımlı kurulum",
        "Nextcloud All-in-One: a certified and maintained install in one command",
        [
          p(
            `Nextcloud'ın resmi All-in-One (AIO) dağıtımı; Nextcloud, veritabanı, Redis, güncelleme, yedekleme ve isteğe bağlı Talk/Collabora konteynerlerini tek bir yönetici konteyneri üzerinden yönetir. Çoğu kişisel ve küçük ekip kurulumu için en kolay ve en az hata yapılan yoldur. AIO'nun entegre HTTPS'i yerine kendi Caddy ters proxy'mizi kullanacağımız için Apache portunu 11000'e ve yalnızca yerel arayüze bağlayacağız.`,
            `Nextcloud's official All-in-One (AIO) deployment manages Nextcloud, the database, Redis, updates, backups and optional Talk/Collabora containers through a single master container. For most personal and small-team installs it is the easiest and least error-prone path. Because we will use our own Caddy reverse proxy instead of AIO's built-in HTTPS, we bind the Apache port to 11000 on localhost only.`
          ),
          code(
            "Nextcloud AIO mastercontainer'ı ters proxy arkasında başlatma",
            "Starting the Nextcloud AIO mastercontainer behind a reverse proxy",
            `sudo docker run --init --sig-proxy=false \
  --name nextcloud-aio-mastercontainer \
  --restart always \
  --publish 8080:8080 \
  --env APACHE_PORT=11000 \
  --env APACHE_IP_BINDING=127.0.0.1 \
  --env APACHE_ADDITIONAL_NETWORK="" \
  --env NEXTCLOUD_DATADIR="/srv/nextcloud/data" \
  --volume nextcloud_aio_mastercontainer:/mnt/docker-aio-config \
  --volume /var/run/docker.sock:/var/run/docker.sock:ro \
  ghcr.io/nextcloud-releases/all-in-one:latest
sudo docker ps --filter name=nextcloud-aio
sudo docker logs -f nextcloud-aio-mastercontainer`,
            `Nextcloud AIO resmi belgelerinde mastercontainer adı, volume adı ve docker.sock bağlantısı sabittir; değiştirmeyin. NEXTCLOUD_DATADIR yalnızca ilk başlatmada dikkate alınır; daha sonra değiştirmek ek adımlar gerektirir. Caddy ile aynı makinede çalıştığımız için APACHE_IP_BINDING=127.0.0.1 yeterlidir; farklı makineden ters proxy kullanacaksanız güvenlik duvarıyla sınırlayın.`,
            `In the official Nextcloud AIO documentation the mastercontainer name, volume name and docker.sock mount are fixed; do not change them. NEXTCLOUD_DATADIR is only honoured on first start; changing it later requires extra steps. Since Caddy runs on the same machine APACHE_IP_BINDING=127.0.0.1 is sufficient; if the reverse proxy is on another machine restrict access with the firewall.`
          ),
          steps([
            ["Tarayıcıda https://sunucu-ip:8080 adresine gidin ve otomatik imzalı sertifikayı kabul edin; adres olarak alan adı değil IP kullanın", "Open https://server-ip:8080 in a browser and accept the self-signed certificate; use the IP, not the domain"],
            ["AIO arayüzünde alan adınızı (cloud.example.com) girin ve alan adı doğrulamasını tamamlayın", "Enter your domain (cloud.example.com) in the AIO interface and complete domain validation"],
            ["Veritabanı olarak PostgreSQL'i seçin; parolayı AIO'nun ürettiği güçlü değerle koruyun", "Choose PostgreSQL as the database and keep the strong password generated by AIO"],
            ["İsteğe bağlı olarak Collabora, Talk veya ClamAV'ı yalnızca ihtiyacınız varsa etkinleştirin", "Optionally enable Collabora, Talk or ClamAV only if you need them"],
            ["Kurulum tamamlandıktan sonra sudo ufw delete allow 8080/tcp ile 8080 portunu kapatın ve Caddy'yi etkinleştirin", "After setup close port 8080 with sudo ufw delete allow 8080/tcp and enable Caddy"]
          ]),
          callout(
            "tip",
            "AIO'nun kendi yedekleme özelliğini kullanmayı ihmal etmeyin",
            "Do not neglect AIO's built-in backup feature",
            `AIO arayüzündeki Backup bölümünden düzenli, şifreli ve harici bir hedefe yedek alabilirsiniz. Bu yedek Nextcloud verisini ve yapılandırmasını kapsar; yine de Immich ve diğer servislerin yedeklerini ayrı planlayın ve geri yükleme testi yapın.`,
            `From the Backup section in the AIO interface you can take regular encrypted backups to an external target. That backup covers Nextcloud data and configuration; still plan backups for Immich and other services separately and test restores.`
          )
        ]
      ),
      section(
        "nextcloud-compose",
        "box",
        "Manuel Docker Compose alternatifi: tam kontrol isteyenler için",
        "Manual Docker Compose alternative: for those who want full control",
        [
          p(
            `AIO'yu tercih etmiyorsanız veya kurumsal nedenlerle konteynerleri tek tek yönetmek istiyorsanız resmi Nextcloud imajıyla manuel Compose yığını kurabilirsiniz. Bu yöntemde veritabanı, Redis, uygulama ve cron konteynerini siz yönetirsiniz; güncellemeler ve yedekler de sizin sorumluluğunuzdadır. Aşağıdaki örnek MariaDB + Redis + Apache + cron içerir; parolaları ve alan adını değiştirmeden çalıştırmayın.`,
            `If you do not prefer AIO or want to manage containers individually for organisational reasons, you can run a manual Compose stack with the official Nextcloud image. In this method you manage the database, Redis, app and cron containers yourself; updates and backups are also your responsibility. The example below contains MariaDB + Redis + Apache + cron; do not run it without changing the passwords and domain.`
          ),
          code(
            "Manuel Nextcloud Docker Compose yığını",
            "Manual Nextcloud Docker Compose stack",
            `mkdir -p /srv/nextcloud/html /srv/nextcloud/db
cd /srv/nextcloud
cat > compose.yaml <<'YAML'
services:
  db:
    image: mariadb:11.4
    restart: unless-stopped
    command: --transaction-isolation=READ-COMMITTED --binlog-format=ROW
    environment:
      MARIADB_ROOT_PASSWORD: CHANGE_ME_ROOT_PASSWORD
      MARIADB_DATABASE: nextcloud
      MARIADB_USER: nextcloud
      MARIADB_PASSWORD: CHANGE_ME_DB_PASSWORD
    volumes:
      - /srv/nextcloud/db:/var/lib/mysql

  redis:
    image: redis:7-alpine
    restart: unless-stopped

  app:
    image: nextcloud:apache
    restart: unless-stopped
    depends_on:
      - db
      - redis
    ports:
      - "127.0.0.1:8081:80"
    environment:
      MYSQL_HOST: db
      MYSQL_DATABASE: nextcloud
      MYSQL_USER: nextcloud
      MYSQL_PASSWORD: CHANGE_ME_DB_PASSWORD
      REDIS_HOST: redis
      NEXTCLOUD_ADMIN_USER: admin
      NEXTCLOUD_ADMIN_PASSWORD: CHANGE_ME_ADMIN_PASSWORD
      NEXTCLOUD_TRUSTED_DOMAINS: cloud.example.com
      OVERWRITEPROTOCOL: https
      OVERWRITECLIENTPROTO: "true"
    volumes:
      - /srv/nextcloud/html:/var/www/html

  cron:
    image: nextcloud:apache
    restart: unless-stopped
    entrypoint: /cron.sh
    depends_on:
      - db
      - redis
    volumes:
      - /srv/nextcloud/html:/var/www/html
YAML
sudo docker compose pull
sudo docker compose up -d
sudo docker compose ps
sudo docker compose logs -f app`,
            `Bu yığını ters proxy arkasında 127.0.0.1:8081 portundan yayınlıyoruz; Caddy'de hedef bu port olur. trusted_proxies ve forwarded_for_headers ayarlarını Caddy'nin Docker ağındaki IP'sine göre occ configure komutlarıyla ayrıca yapılandırın; yanlış değer istemci IP'sinin taklit edilmesine izin verir.`,
            `This stack is published on 127.0.0.1:8081 behind the reverse proxy; that is the Caddy upstream. Configure trusted_proxies and forwarded_for_headers separately with occ commands using Caddy's IP on the Docker network; a wrong value allows client IP spoofing.`
          ),
          p(
            `Manuel kurulumda Nextcloud cron yerine arka plan görevleri için AJAX kullanıyorsanız yedekleme ve dosya tarama işleri gecikir. Cron konteynerinin çalıştığını docker compose logs cron çıktısından doğrulayın. Ayrıca php.ini bellek limiti, upload boyutu ve opcache ayarlarını ihtiyaç halinde özelleştirmeniz gerekebilir.`,
            `In a manual install, if Nextcloud uses AJAX instead of cron for background jobs, backups and file scans are delayed. Verify the cron container is running from docker compose logs cron. You may also need to customise php.ini memory limit, upload size and opcache settings as needed.`
          )
        ]
      ),
      section(
        "immich",
        "image",
        "Immich kurulumu: resmi Docker Compose ve güvenli .env",
        "Immich deployment: official Docker Compose and a secure .env",
        [
          p(
            `Immich, resmi sürümlerde docker-compose.yml ve example.env dosyalarını GitHub sürüm sayfasından indirmenizi önerir; main dalındaki dosya son sürümle uyumlu olmayabilir. Kurulumda UPLOAD_LOCATION fotoğraf/video arşivini, DB_DATA_LOCATION PostgreSQL verisini tutar. Veritabanı SSD üzerinde olmalıdır; ağ paylaşımı (NFS/SMB) veritabanı için desteklenmez.`,
            `In official releases Immich recommends downloading docker-compose.yml and example.env from the GitHub release page; the file on the main branch may not match the latest release. During setup UPLOAD_LOCATION holds the photo/video archive and DB_DATA_LOCATION holds the PostgreSQL data. The database should live on an SSD; network shares (NFS/SMB) are not supported for the database.`
          ),
          code(
            "Immich resmi Compose dosyalarını indirme ve servisi başlatma",
            "Downloading the official Immich Compose files and starting the service",
            `sudo mkdir -p /srv/immich
cd /srv/immich
sudo wget -O docker-compose.yml https://github.com/immich-app/immich/releases/latest/download/docker-compose.yml
sudo wget -O .env https://github.com/immich-app/immich/releases/latest/download/example.env
sudo nano .env
sudo grep -n "2283" docker-compose.yml
sudo docker compose pull
sudo docker compose up -d
sudo docker compose ps
sudo docker compose logs -f immich-server
curl -I http://127.0.0.1:2283`,
            `Compose dosyasındaki 2283 portunu yalnızca 127.0.0.1'e bağlamak için '2283:2283' satırını '127.0.0.1:2283:2283' yapın; böylece Immich'e dışarıdan yalnızca Caddy erişir. İlk açılış birkaç dakika sürebilir; veritabanı ve model indirme işlemleri bitene kadar logları izleyin.`,
            `To bind port 2283 to 127.0.0.1 only, change the '2283:2283' line in the Compose file to '127.0.0.1:2283:2283' so only Caddy reaches Immich from outside. First start can take several minutes; watch logs until database and model downloads finish.`
          ),
          code(
            "Immich .env dosyasındaki kritik değerleri düzenleme",
            "Editing the critical values in Immich .env",
            `UPLOAD_LOCATION=/srv/immich/library
DB_DATA_LOCATION=/srv/immich/postgres
TZ=Europe/Istanbul
IMMICH_VERSION=v4
DB_PASSWORD=CHANGE_ME_TO_A_LONG_RANDOM_PASSWORD
DB_USERNAME=postgres
DB_DATABASE_NAME=immich
sudo grep -E "UPLOAD_LOCATION|DB_DATA_LOCATION|TZ|IMMICH_VERSION|DB_PASSWORD" /srv/immich/.env`,
            `DB_PASSWORD yalnızca harf ve rakamlardan oluşan uzun, rastgele bir değer olmalıdır; özel karakterler bazı sürümlerde sorun çıkarabilir. IMMICH_VERSION değerini test ettiğiniz sürüme sabitleyin ve güncelleme öncesi sürüm notlarını okuyun; Immich veritabanı geçişleri geriye dönük olmayabilir.`,
            `DB_PASSWORD must be a long random value using only letters and digits; special characters can cause issues in some releases. Pin IMMICH_VERSION to the release you tested and read release notes before updating; Immich database migrations may not be reversible.`
          ),
          steps([
            ["Tarayıcıda http://sunucu-ip:2283 adresini açın ve ilk yönetici hesabını oluşturun", "Open http://server-ip:2283 and create the first administrator account"],
            ["Yönetici ayarlarından gerekiyorsa yeni kullanıcı kaydını kapatın ve kullanıcıları davet edin", "If needed disable new user registration in admin settings and invite users"],
            ["Her kullanıcı için mobil uygulamadan otomatik yedeklemeyi test edin", "Test automatic backup from the mobile app for each user"],
            ["immich-go gibi araçlar için yalnızca gerekli izinlere sahip bir API anahtarı oluşturun", "Create an API key with only necessary permissions for tools such as immich-go"],
            ["İlk senkronizasyon bittikten sonra veritabanı ve UPLOAD_LOCATION için yedekleme kuralını devreye alın", "After the first sync completes enable the backup policy for the database and UPLOAD_LOCATION"]
          ]),
          callout(
            "warn",
            "Immich veritabanı yedeği fotoğrafları içermez",
            "An Immich database backup does not contain photos",
            `Immich her gün UPLOAD_LOCATION/backups altına veritabanı dökümü alır (varsayılan olarak son 14 kayıt), ancak bu yalnızca meta veridir. Fotoğraf ve videolar UPLOAD_LOCATION/library, encoded-video, upload, thumbs ve profile klasörlerindedir; yedeği bu klasörlerle birlikte harici ortama kopyalayın.`,
            `Immich takes a daily database dump under UPLOAD_LOCATION/backups (keeping the last 14 by default), but that is only metadata. Photos and videos live in UPLOAD_LOCATION/library, encoded-video, upload, thumbs and profile folders; copy the backup to external media together with these folders.`
          )
        ]
      ),
      section(
        "reverse-proxy",
        "globe",
        "Caddy ile otomatik HTTPS ve alan adı yönlendirmesi",
        "Automatic HTTPS and domain routing with Caddy",
        [
          p(
            `Caddy, Caddyfile içindeki alan adları için Let's Encrypt sertifikasını otomatik alır ve yeniler, HTTP/2 ve HTTP/3 desteği sunar. DNS sağlayıcınızda cloud.example.com ve photos.example.com için A/AAAA kayıtlarını sunucunuzun herkese açık IP'sine yönlendirin; Caddy başlamadan önce 80 ve 443 portlarının yönlendiriciden sunucuya geldiğinden emin olun.`,
            `Caddy automatically obtains and renews Let's Encrypt certificates for the domains in its Caddyfile and supports HTTP/2 and HTTP/3. Point the A/AAAA records for cloud.example.com and photos.example.com to your server's public IP at your DNS provider; ensure ports 80 and 443 are forwarded from the router to the server before starting Caddy.`
          ),
          code(
            "Caddy kurulumu ve Nextcloud/Immich için Caddyfile yapılandırması",
            "Installing Caddy and configuring the Caddyfile for Nextcloud/Immich",
            `sudo apt install -y caddy
sudo tee /etc/caddy/Caddyfile >/dev/null <<'CADDY'
cloud.example.com {
    reverse_proxy 127.0.0.1:11000
}

photos.example.com {
    reverse_proxy 127.0.0.1:2283
}
CADDY
sudo caddy validate --config /etc/caddy/Caddyfile
sudo systemctl enable --now caddy
sudo systemctl reload caddy
journalctl -u caddy -n 80 --no-pager
sudo ss -tlnp | grep -E ":80|:443"
curl -I https://cloud.example.com
curl -I https://photos.example.com`,
            `Caddyfile içindeki alan adlarını kendi alan adlarınızla değiştirin. Nextcloud AIO'nun Apache portu 127.0.0.1:11000, Immich'in yayını 127.0.0.1:2283 olmalıdır. Manuel Nextcloud Compose kullanıyorsanız cloud.example.com için hedefi 127.0.0.1:8081 yapın.`,
            `Replace the domains in the Caddyfile with your own. Nextcloud AIO's Apache port must be 127.0.0.1:11000 and Immich's publish 127.0.0.1:2283. If using the manual Nextcloud Compose stack point cloud.example.com to 127.0.0.1:8081.`
          ),
          table(
            ["Erişim senaryosu", "Yöntem", "Not"],
            ["Access scenario", "Method", "Note"],
            [
              ["Herkese açık IP ve alan adı", "Port 80/443 yönlendirme + Caddy otomatik TLS", "En yaygın; güvenlik duvarı yalnızca 80/443 ve SSH açık"],
              ["CGNAT / port yönlendirme yok", "Tailscale Serve/Funnel veya Cloudflare Tunnel", "Dış port açmadan şifreli tünel"],
              ["Yalnızca aile/ekip", "WireGuard veya Tailscale VPN", "Uygulamalar internete hiç açılmaz"],
              ["Yerel ağ", "LAN IP + DNS veya hosts", "Sertifika için Caddy internal CA kullanılabilir"]
            ],
            [
              ["Public IP and domain", "Port 80/443 forwarding + Caddy automatic TLS", "Most common; firewall allows only 80/443 and SSH"],
              ["CGNAT / no port forwarding", "Tailscale Serve/Funnel or Cloudflare Tunnel", "Encrypted tunnel without exposing ports"],
              ["Family/team only", "WireGuard or Tailscale VPN", "Apps are never exposed to the internet"],
              ["Local network", "LAN IP + DNS or hosts", "Caddy internal CA can be used for certificates"]
            ]
          ),
          callout(
            "warn",
            "Yönetim arayüzünü açık bırakmayın",
            "Do not leave the admin interface open",
            `Nextcloud AIO arayüzü 8080 portundadır ve kurulum sonrası kapatılmalı veya güvenlik duvarıyla yalnızca yerel ağa sınırlanmalıdır. Caddy vhost'larında admin path'lerini IP kısıtı, HTTP Basic Auth veya VPN arkasına alın; hata ayıklama için geçici olarak dışarıya açtığınız her portu iş bitince kapatın.`,
            `The Nextcloud AIO interface is on port 8080 and should be closed after setup or limited to the local network with the firewall. Put admin paths behind IP restrictions, HTTP Basic Auth or a VPN in Caddy vhosts; close any port you temporarily expose for debugging when done.`
          )
        ]
      ),
      section(
        "migration",
        "download",
        "Google Drive ve Photos'tan göç: Takeout, rclone ve immich-go",
        "Migrating from Google Drive and Photos: Takeout, rclone and immich-go",
        [
          p(
            `Google verilerinizi indirmek için takeout.google.com üzerinden Drive ve Photos seçeneklerini işaretleyerek dışa aktarma isteyin. Büyük arşivler birden fazla ZIP dosyasına bölünür ve hazırlanması saatler sürebilir. Arşivi şifreli bir diske indirin, boyut ve parça sayısını kontrol edin ve yeni sistemde doğrulama tamamlanana kadar Google hesabınızdaki verileri silmeyin.`,
            `To download your Google data, request an export from takeout.google.com by selecting Drive and Photos. Large archives are split into multiple ZIP files and can take hours to prepare. Download the archive to an encrypted disk, check size and part count and do not delete data from your Google account until verification on the new system is complete.`
          ),
          steps([
            ["Takeout'ta yalnızca ihtiyacınız olan servisleri seçin ve arşiv boyutunu sınırlayın", "Select only the services you need in Takeout and limit archive size"],
            ["İndirilen ZIP dosyalarının tamamlandığını ve liste dosyasıyla eşleştiğini doğrulayın", "Verify all downloaded ZIP files are complete and match the index file"],
            ["Drive dosyalarını önce yerel bir geçici diske, sonra Nextcloud'a kopyalayın", "Copy Drive files first to a local staging disk, then to Nextcloud"],
            ["Photos arşivini küçük bir test grubuyla immich-go'ya verin, sonuçları kontrol edip tüm arşivi yükleyin", "Feed a small test batch to immich-go, check results, then upload the full archive"],
            ["Albüm, tarih, konum ve favori bilgilerini doğrulayıp ardından Google'da temizliğe başlayın", "Verify albums, dates, locations and favourites before cleaning up Google"]
          ]),
          code(
            "rclone ile Google Drive'dan Nextcloud WebDAV'a dosya taşıma",
            "Moving files from Google Drive to Nextcloud WebDAV with rclone",
            `sudo apt install -y rclone
rclone config
rclone lsd gdrive:
rclone copy gdrive: /srv/migrate/gdrive --progress --transfers 4 --checkers 8
rclone config
rclone lsd nextcloud:
rclone copy /srv/migrate/gdrive nextcloud: --progress --transfers 4 --checkers 8
rclone check /srv/migrate/gdrive nextcloud: --one-way
sudo df -h /srv/migrate`,
            `rclone config sihirbazında gdrive için Google Drive, nextcloud için WebDAV türünü seçin; Nextcloud tarafında URL https://cloud.example.com/remote.php/dav/files/KULLANICI/ ve parola olarak uygulama şifresi girin. Geçici diskte yeterli alan yoksa doğrudan sunucudan sunucuya kopyalamayı deneyin; yavaş bağlantıda gece saatlerinde çalıştırın.`,
            `In the rclone config wizard choose Google Drive for gdrive and WebDAV for nextcloud; on the Nextcloud side enter URL https://cloud.example.com/remote.php/dav/files/USERNAME/ and an app password. If the staging disk lacks space try server-to-server copy; run during off-hours on slow links.`
          ),
          code(
            "immich-go ile Google Photos Takeout arşivini Immich'e yükleme",
            "Uploading a Google Photos Takeout archive to Immich with immich-go",
            `mkdir -p /srv/migrate/takeout
cd /srv/migrate/takeout
unzip -q /mnt/transfer/takeout-*.zip
ls -lh
immich-go upload from-google-photos --server=https://photos.example.com --api-key=CHANGE_ME_API_KEY /mnt/transfer/takeout-*.zip
immich-go upload from-google-photos --help
sudo docker compose -f /srv/immich/docker-compose.yml logs --tail=80 immich-server`,
            `immich-go'yu GitHub sürümlerinden indirin ve API anahtarını Immich kullanıcı ayarlarından oluşturun. Çok büyük arşivlerde önce tek bir ZIP ile deneme yapın; albüm ve JSON eşleştirme sonuçlarını web arayüzünden kontrol edin. İşlem sırasında Immich arka plan görevlerini duraklatmak hız kazandırabilir.`,
            `Download immich-go from GitHub releases and create the API key in Immich user settings. On very large archives test with a single ZIP first; verify album and JSON matching results in the web UI. Pausing Immich background jobs during the import can speed things up.`
          ),
          callout(
            "warn",
            "Google hesabını hemen kapatmayın",
            "Do not close your Google account immediately",
            `Takeout bazı meta verileri JSON yan dosyalarında tutar; e-posta, takvim ve kişiler ayrı aktarılmalıdır. Yeni sistemde birkaç hafta sorunsuz çalıştığını, tüm albümlerin ve önemli dosyaların açıldığını doğruladıktan sonra Google verilerini silmeye başlayın.`,
            `Takeout keeps some metadata in JSON sidecar files; email, calendars and contacts must be migrated separately. Only start deleting Google data after verifying for a few weeks that the new system works and every album and important file opens.`
          )
        ]
      ),
      section(
        "clients",
        "users",
        "İstemciler, kullanıcı yönetimi ve mobil yedekleme",
        "Clients, user management and mobile backup",
        [
          p(
            `Nextcloud için masaüstü istemcisi seçici senkronizasyon sunar; büyük arşivlerin tamamını dizüstü diskinize indirmek yerine yalnızca seçtiğiniz klasörleri eşitleyin. Mobil uygulamalar fotoğraf yedeği ve dosya erişimi sağlar; takvim ve kişiler CalDAV/CardDAV üzerinden herhangi bir istemciyle eşitlenebilir. Immich mobil uygulaması arka planda yalnızca Wi-Fi veya mobil veri seçenekleriyle yedekleme yapar; pil optimizasyonu izinlerini doğru ayarlamak gerekir.`,
            `The Nextcloud desktop client offers selective sync; instead of downloading an entire large archive to your laptop, sync only the folders you choose. Mobile apps provide photo backup and file access; calendars and contacts sync through CalDAV/CardDAV with any client. The Immich mobile app backs up in the background with Wi-Fi-only or mobile-data options; battery optimisation permissions must be set correctly.`
          ),
          code(
            "Nextcloud kullanıcı ekleme ve durum kontrolü",
            "Adding a Nextcloud user and checking status",
            `sudo docker exec -u www-data nextcloud-aio-nextcloud php occ status
sudo docker exec -u www-data nextcloud-aio-nextcloud php occ user:list
sudo docker exec -u www-data nextcloud-aio-nextcloud php occ user:add --password-from-env alice
sudo docker exec -u www-data nextcloud-aio-nextcloud php occ user:setting alice settings email alice@example.com
sudo docker exec -u www-data nextcloud-aio-nextcloud php occ user:info alice
sudo docker exec -u www-data nextcloud-aio-nextcloud php occ group:list`,
            `AIO kullanıyorsanız yönetim işlemlerini arayüzden yapmak daha kolaydır; occ komutları ileri düzey yönetim ve sorun giderme içindir. --password-from-env seçeneği parolayı komut satırında bırakmamak için OC_PASS ortam değişkenini okur; parolayı ortamda paylaşmadan önce dikkatli olun.`,
            `If you use AIO the UI is easier for administration; occ commands are for advanced management and troubleshooting. --password-from-env reads the OC_PASS environment variable to keep the password off the command line; be careful before sharing the value in the environment.`
          ),
          table(
            ["İstemci", "Platform", "Kullanım", "Not"],
            ["Client", "Platform", "Use", "Note"],
            [
              ["Nextcloud Desktop", "Windows, macOS, Linux", "Dosya senkronizasyonu, seçici senkronizasyon", "Sanal dosya desteği disk tasarrufu sağlar"],
              ["Nextcloud Android/iOS", "Mobil", "Dosya, otomatik fotoğraf yükleme, takvim", "Uygulama şifresi ve bildirim izinleri"],
              ["Immich Mobile", "Android/iOS", "Otomatik fotoğraf/video yedeği, albümler", "Arka plan yedeklemesi için pil izni"],
              ["Thunderbird/DAVx5", "Masaüstü/mobil", "CalDAV/CardDAV takvim ve kişiler", "WebDAV URL'si ve uygulama şifresi"],
              ["rclone", "Masaüstü/sunucu", "Toplu göç ve yedekleme", "WebDAV uzak hedefi"]
            ],
            [
              ["Nextcloud Desktop", "Windows, macOS, Linux", "File sync, selective sync", "Virtual file support saves disk space"],
              ["Nextcloud Android/iOS", "Mobile", "Files, auto photo upload, calendar", "App password and notification permissions"],
              ["Immich Mobile", "Android/iOS", "Automatic photo/video backup, albums", "Battery permission for background backup"],
              ["Thunderbird/DAVx5", "Desktop/mobile", "CalDAV/CardDAV calendar and contacts", "WebDAV URL and app password"],
              ["rclone", "Desktop/server", "Bulk migration and backup", "WebDAV remote"]
            ]
          ),
          p(
            `CalDAV ve CardDAV adreslerini istemciye girerken kullanıcı adı ve normal parola yerine uygulama şifresi kullanın. Nextcloud web arayüzünde Ayarlar > Güvenlik > Uygulama şifreleri bölümünden cihaz başına ayrı şifre oluşturun; cihaz kaybolduğunda yalnızca o şifreyi iptal edin.`,
            `When entering CalDAV and CardDAV addresses in a client use an app password instead of your username and main password. In Nextcloud web settings under Security > App passwords create a separate password per device; if a device is lost, revoke only that password.`
          )
        ]
      ),
      section(
        "security",
        "shield-check",
        "Güvenlik sertleştirme: erişim, sırlar ve güncellemeler",
        "Security hardening: access, secrets and updates",
        [
          p(
            `İnternete açılan bir kişisel bulut, saldırganların otomatik taramalarına hedef olur. SSH'de parola girişini kapatıp anahtar kullanın, root girişini sınırlayın, fail2ban veya CrowdSec ile tekrarlayan başarısız girişleri engelleyin, güvenlik güncellemelerini otomatikleştirin ve yönetim hesaplarında 2FA kullanın. Nextcloud ve Immich sürümlerini sabitleyin; güncellemeden önce sürüm notlarını ve yedeklerinizi kontrol edin.`,
            `A personal cloud exposed to the internet is a target for automated scans. Disable SSH password login and use keys, limit root login, block repeated failed attempts with fail2ban or CrowdSec, automate security updates and use 2FA on admin accounts. Pin Nextcloud and Immich versions and check release notes and backups before updating.`
          ),
          code(
            "Nextcloud ters proxy ve güvenlik ayarlarını doğrulama",
            "Verifying Nextcloud reverse proxy and security settings",
            `sudo docker network ls
sudo docker network inspect nextcloud-aio | grep -A 5 "Containers"
sudo docker exec -u www-data nextcloud-aio-nextcloud php occ config:system:get trusted_domains
sudo docker exec -u www-data nextcloud-aio-nextcloud php occ config:system:get trusted_proxies
sudo docker exec -u www-data nextcloud-aio-nextcloud php occ config:system:get overwrite.cli.url
sudo docker exec -u www-data nextcloud-aio-nextcloud php occ security:routes
sudo docker exec -u www-data nextcloud-aio-nextcloud php occ maintenance:repair
sudo docker exec -u www-data nextcloud-aio-nextcloud php occ app:list | grep -E "disabled|enabled" | head -n 30`,
            `trusted_proxies değeri yalnızca Caddy/Apache'in gerçek IP'si veya Docker ağ alt ağı olmalıdır; tüm ağ aralığını güvenilir saymak istemci IP taklidini mümkün kılar. AIO dış ters proxy kullanıyorsa Nextcloud tarafında overwrite.cli.url ve trusted_domains değerlerini kontrol edin; hatalı değerler paylaşım bağlantılarını veya giriş yönlendirmelerini bozar.`,
            `trusted_proxies should contain only the real IP or Docker network subnet of Caddy/Apache; trusting too broad a range allows client IP spoofing. If AIO uses an external reverse proxy check overwrite.cli.url and trusted_domains; wrong values break share links or login redirects.`
          ),
          bulletList([
            ["SSH için yalnızca anahtar doğrulaması, root için PermitRootLogin prohibit-password kullanın", "Use key-only SSH authentication and PermitRootLogin prohibit-password for root"],
            ["Nextcloud ve Immich yönetici hesaplarında güçlü, benzersiz parola ve mümkünse 2FA/OIDC kullanın", "Use strong unique passwords and where possible 2FA/OIDC on Nextcloud and Immich admin accounts"],
            ["API anahtarlarını ve uygulama şifrelerini en az ayrıcalıkla oluşturun, kullanmadıklarınızı iptal edin", "Create API keys and app passwords with least privilege and revoke unused ones"],
            ["Docker socket bağlantısını yalnızca gerekli konteynerlere verin ve rootless Docker seçeneğini değerlendirin", "Mount the Docker socket only into required containers and consider rootless Docker"],
            ["Yedekleri şifreli tutun, parolaları depodan ayrı saklayın ve erişim günlüklerini izleyin", "Keep backups encrypted, store passwords separately from the repository and monitor access logs"],
            ["Gereksiz portları kapatın, güvenlik duvarında yalnızca 22, 80 ve 443'ü açın", "Close unused ports and allow only 22, 80 and 443 in the firewall"]
          ]),
          callout(
            "warn",
            "Otomatik güncelleme her zaman dost değildir",
            "Automatic updates are not always your friend",
            `Kritik veri tutan bir sunucuda Watchtower gibi araçların uygulamaları habersiz yükseltmesi, veritabanı geçişiyle uyumsuzluk veya kesinti doğurabilir. Güvenlik güncellemelerini otomatikleştirin ama Immich ve Nextcloud sürüm yükseltmelerini planlı, yedekli ve test edilmiş biçimde yapın.`,
            `On a server holding critical data, letting tools such as Watchtower upgrade apps without warning can cause database incompatibility or downtime. Automate security updates but perform Immich and Nextcloud version upgrades in a planned, backed-up and tested way.`
          )
        ]
      ),
      section(
        "backup",
        "archive",
        "3-2-1 yedekleme: veritabanı, arşiv ve yapılandırmayı birlikte korumak",
        "3-2-1 backups: protecting database, archive and configuration together",
        [
          p(
            `Kendi bulutunuzda en değerli varlık veridir; uygulama konteynerleri her zaman yeniden kurulabilir. Bu nedenle yedek planı üç parçayı kapsamalıdır: uygulama veritabanı, kullanıcı dosyaları/fotoğraflar ve yapılandırma dosyaları (compose, .env, Caddyfile, AIO verisi). 3-2-1 kuralına göre en az üç kopya, iki farklı ortam ve bir çevrimdışı/uzak kopya tutun. Aynı diskteki snapshot veya RAID yedek değildir.`,
            `In your own cloud the most valuable asset is data; application containers can always be recreated. The backup plan must therefore cover three parts: the application database, user files/photos and configuration files (compose, .env, Caddyfile, AIO data). Follow the 3-2-1 rule with at least three copies, two different media and one offline/remote copy. Snapshots or RAID on the same disk are not backups.`
          ),
          table(
            ["Bileşen", "Nerede?", "Nasıl yedeklenir?"],
            ["Component", "Where?", "How to back it up?"],
            [
              ["Nextcloud AIO", "AIO volume, /srv/nextcloud/data", "AIO arayüzü Backup özelliği + ayrıca /srv/nextcloud/data kopyası"],
              ["Nextcloud manuel", "/srv/nextcloud/db, /srv/nextcloud/html", "mariadb-dump + html/data dosyaları; config.php ayrıca"],
              ["Immich veritabanı", "UPLOAD_LOCATION/backups, DB_DATA_LOCATION", "Otomatik günlük dump + pg_dumpall ile ek döküm"],
              ["Immich medya", "/srv/immich/library, upload, thumbs, profile", "restic/rsync ile harici ve çevrimdışı kopya"],
              ["Ters proxy ve sırlar", "/etc/caddy/Caddyfile, .env, compose", "Şifreli yedek; parolaları ayrı parola yöneticisinde tutun"],
              ["AIO mastercontainer", "nextcloud_aio_mastercontainer volume", "AIO Backup kapsar; ikinci kopya için volume yedeği alın"]
            ],
            [
              ["Nextcloud AIO", "AIO volume, /srv/nextcloud/data", "AIO interface Backup feature + separate copy of /srv/nextcloud/data"],
              ["Nextcloud manual", "/srv/nextcloud/db, /srv/nextcloud/html", "mariadb-dump + html/data files; config.php separately"],
              ["Immich database", "UPLOAD_LOCATION/backups, DB_DATA_LOCATION", "Automatic daily dump + extra pg_dumpall dump"],
              ["Immich media", "/srv/immich/library, upload, thumbs, profile", "External and offline copy with restic/rsync"],
              ["Reverse proxy and secrets", "/etc/caddy/Caddyfile, .env, compose", "Encrypted backup; keep passwords in a separate password manager"],
              ["AIO mastercontainer", "nextcloud_aio_mastercontainer volume", "Covered by AIO Backup; take a volume backup for a second copy"]
            ]
          ),
          code(
            "Veritabanı dökümlerini alma ve restic ile harici ortama şifreli yedekleme",
            "Taking database dumps and backing up encrypted to external media with restic",
            `sudo mkdir -p /srv/backup/dumps
sudo docker compose -f /srv/immich/docker-compose.yml exec -T database pg_dumpall -U postgres | gzip | sudo tee /srv/backup/dumps/immich-db-$(date +%F).sql.gz >/dev/null
sudo docker compose -f /srv/nextcloud/compose.yaml exec -T db mariadb-dump --all-databases --single-transaction -uroot -pCHANGE_ME_ROOT_PASSWORD | gzip | sudo tee /srv/backup/dumps/nextcloud-db-$(date +%F).sql.gz >/dev/null
sudo install -d -m 700 /root/.config/restic
openssl rand -base64 32 | sudo tee /root/.config/restic/password >/dev/null
sudo chmod 600 /root/.config/restic/password
export RESTIC_REPOSITORY=/mnt/backup/restic
export RESTIC_PASSWORD_FILE=/root/.config/restic/password
sudo -E restic init
sudo -E restic backup /srv/nextcloud /srv/immich /srv/backup/dumps /etc/caddy --exclude-caches --tag cloud
sudo -E restic check --read-data-subset=5%
sudo -E restic forget --keep-daily 14 --keep-weekly 8 --keep-monthly 12 --prune
sudo -E restic restore latest --target /srv/restore-test --include /srv/backup/dumps`,
            `Immich otomatik dump'ları UPLOAD_LOCATION/backups içindedir; yine de veritabanını ayrıca dışa aktarmak ve yedek setini medya klasörleriyle birlikte taşımak önemlidir. AIO kullanıyorsanız AIO arayüzündeki Backup özelliğini etkinleştirin ve yedeği sunucudan farklı bir hedefe yönlendirin.`,
            `Immich automatic dumps live under UPLOAD_LOCATION/backups; still export the database separately and carry the backup set together with media folders. If you use AIO, enable the Backup feature in the AIO interface and point the backup at a target other than the server.`
          ),
          callout(
            "warn",
            "Immich sürümleri arasında geri yükleme uyumluluğu",
            "Restore compatibility across Immich versions",
            `Immich veritabanı yedeğini yalnızca aynı veya uyumlu sürümde geri yükleyin; daha eski bir yedekle yeni kod çalıştırmak veya tersini yapmak şema uyumsuzluğu doğurur. Ayda bir kez ayrı bir sanal makinede yedekten tam geri yükleme yapıp giriş, albüm ve fotoğraf açılışını doğrulayın.`,
            `Restore an Immich database backup only into the same or a compatible version; running new code with an older backup or vice versa causes schema incompatibility. Once a month restore the full backup in a separate VM and verify login, albums and photo opening.`
          )
        ]
      ),
      section(
        "performance",
        "activity",
        "Performans ve kaynak kullanımı: darboğazı ölçerek bulun",
        "Performance and resource use: find the bottleneck by measuring",
        [
          p(
            `Kendi bulutunuzun yavaşlaması çoğu zaman üç nedenden birine indirgenir: bellek yetersizliği, yavaş disk (özellikle veritabanı HDD üzerindeyse) veya CPU'yu doyuran transcode/ML işleri. docker stats ve iostat çıktılarıyla hangi konteynerin kaynağı tükettiğini görün; körlemesine RAM eklemek veya sınırsız konteyner açmak yerine ölçüme dayalı ayar yapın.`,
            `Slowness in a self-hosted cloud usually comes down to one of three causes: insufficient memory, slow disk (especially if the database lives on an HDD) or CPU-saturating transcoding/ML jobs. Use docker stats and iostat output to see which container consumes resources; tune based on measurements rather than blindly adding RAM or unlimited containers.`
          ),
          table(
            ["Bileşen", "Tipik darboğaz", "Etkili ayar"],
            ["Component", "Typical bottleneck", "Effective tuning"],
            [
              ["Nextcloud PHP", "Küçük memory_limit, opcache kapalı", "PHP memory_limit ve opcache yükseltin, APCu/Redis kullanın"],
              ["Nextcloud arka plan", "AJAX cron nedeniyle geciken işler", "Cron konteyneri veya systemd cron ile 5 dakikada bir çalıştırın"],
              ["Nextcloud önizlemeler", "İlk yüklemede CPU/disk yükü", "Önizlemeleri kademeli üretin, gece saatlerine planlayın"],
              ["Immich ML", "RAM ve CPU tüketimi", "Gerekmiyorsa yüz tanımayı kapatın, GPU/Quick Sync kullanın"],
              ["Immich transcode", "Yazılım kodlama CPU'yu doyurur", "Donanım hızlandırmayı açın, özgün kaliteyi koruyun"],
              ["Veritabanı", "HDD gecikmesi ve yetersiz paylaşılan bellek", "SSD kullanın, docker stats ve sorgu sürelerini izleyin"]
            ],
            [
              ["Nextcloud PHP", "Low memory_limit, opcache off", "Raise PHP memory_limit and opcache, use APCu/Redis"],
              ["Nextcloud background", "Delayed jobs due to AJAX cron", "Run the cron container or systemd cron every 5 minutes"],
              ["Nextcloud previews", "CPU/disk load on first upload", "Generate previews gradually, schedule for off-hours"],
              ["Immich ML", "RAM and CPU consumption", "Disable face recognition if not needed, use GPU/Quick Sync"],
              ["Immich transcoding", "Software encoding saturates CPU", "Enable hardware acceleration, preserve original quality"],
              ["Database", "HDD latency and insufficient shared memory", "Use SSD, monitor docker stats and query times"]
            ]
          ),
          code(
            "Konteyner kaynak kullanımı, disk doluluğu ve yanıt süresini ölçme",
            "Measuring container resource use, disk usage and response time",
            `sudo docker stats --no-stream
sudo docker system df
sudo docker compose -f /srv/immich/docker-compose.yml ps
sudo docker compose -f /srv/nextcloud/compose.yaml ps
df -hT
free -h
curl -o /dev/null -s -w "cloud %{http_code} %{time_total}\n" https://cloud.example.com
curl -o /dev/null -s -w "photos %{http_code} %{time_total}\n" https://photos.example.com
sudo journalctl -u caddy -n 20 --no-pager
sudo iostat -xz 1 3 2>/dev/null || true`,
            `Immich ilk yüklemede thumbnail ve ML işleri nedeniyle normalden fazla CPU kullanır; bu geçici yükü kalıcı sanmayın. Kalıcı yavaşlıkta veritabanı diskini ve bellek kullanımını kontrol edin; swap kullanımı artıyorsa RAM yetersiz veya belleği çok konteyner var demektir.`,
            `Immich uses more CPU than usual during initial imports because of thumbnails and ML jobs; do not mistake this temporary load for a permanent issue. For persistent slowness check the database disk and memory usage; if swap grows, RAM is insufficient or too many containers are running.`
          )
        ]
      ),
      section(
        "troubleshooting",
        "alert-circle",
        "Sorun giderme: yaygın hatalar ve günlük okuma",
        "Troubleshooting: common errors and reading logs",
        [
          table(
            ["Belirti", "Olası neden", "Çözüm"],
            ["Symptom", "Likely cause", "Fix"],
            [
              ["Nextcloud'da “Access through untrusted domain”", "trusted_domains listesinde alan adı yok", "occ config:system:set trusted_domains ile alan adını ekleyin"],
              ["Caddy 502 Bad Gateway", "Hedef port kapalı veya AIO/Immich başlamamış", "docker ps, ss -tlnp ve journalctl -u caddy çıktılarını kontrol edin"],
              ["Sertifika alınamıyor", "DNS yanlış veya 80/443 kapalı", "DNS A/AAAA ve yönlendirici portlarını doğrulayın, Caddy loglarına bakın"],
              ["Immich mobil yedekleme duruyor", "Pil optimizasyonu veya API erişimi", "Uygulama pil iznini kaldırın, HTTPS sertifikasını ve API URL'sini kontrol edin"],
              ["Immich ML OOM", "Yetersiz RAM veya model boyutu", "RAM artırın, ML'yi kapatın veya GPU'ya taşıyın"],
              ["Dosya yükleme boyutu reddediliyor", "Ters proxy veya PHP upload limiti", "Caddy/PHP upload_max_filesize ve post_max_size değerlerini artırın"],
              ["Disk doldu", "Eski yedekler, loglar veya thumbnail'lar", "docker system df, du ve UPLOAD_LOCATION/backups kullanımını inceleyin"],
              ["Konteyner sürekli yeniden başlıyor", "Yanlış .env, izin veya veritabanı parolası", "docker compose logs çıktısını okuyun, .env ve volume izinlerini düzeltin"]
            ],
            [
              ["Nextcloud says “Access through untrusted domain”", "Domain missing from trusted_domains", "Add the domain with occ config:system:set trusted_domains"],
              ["Caddy 502 Bad Gateway", "Target port closed or AIO/Immich not started", "Check docker ps, ss -tlnp and journalctl -u caddy"],
              ["Certificate cannot be issued", "Wrong DNS or ports 80/443 closed", "Verify DNS A/AAAA and router ports, inspect Caddy logs"],
              ["Immich mobile backup stops", "Battery optimisation or API access", "Remove battery restriction, verify HTTPS certificate and API URL"],
              ["Immich ML OOM", "Insufficient RAM or model size", "Increase RAM, disable ML or move it to a GPU"],
              ["Upload size rejected", "Reverse proxy or PHP upload limit", "Raise Caddy/PHP upload_max_filesize and post_max_size values"],
              ["Disk full", "Old backups, logs or thumbnails", "Inspect docker system df, du and UPLOAD_LOCATION/backups usage"],
              ["Container restarts continuously", "Wrong .env, permissions or database password", "Read docker compose logs, fix .env and volume permissions"]
            ]
          ),
          code(
            "Nextcloud ve Immich sorunlarında toplanacak tanılama çıktıları",
            "Diagnostic output to collect for Nextcloud and Immich issues",
            `sudo docker ps -a
sudo docker compose -f /srv/immich/docker-compose.yml ps
sudo docker compose -f /srv/immich/docker-compose.yml logs --tail=120
sudo docker logs nextcloud-aio-mastercontainer --tail=120
journalctl -u caddy -b --no-pager | tail -n 80
sudo ss -tlnp | grep -E ":80|:443|:2283|:11000"
curl -I http://127.0.0.1:11000
curl -I http://127.0.0.1:2283
sudo df -hT
free -h
sudo dmesg --level=err,warn | tail -n 60`,
            `Bu çıktıları bir sorun kaydına eklerken parola, token ve .env içeriğini maskeleyin. Ters proxy arkasındaki uygulamalarda sorunu izole etmek için önce doğrudan 127.0.0.1 portuna, sonra Caddy üzerinden alan adına istek atarak hangi katmanın bozulduğunu belirleyin.`,
            `Mask passwords, tokens and .env contents before attaching this output to a report. To isolate issues behind the reverse proxy, request the 127.0.0.1 port directly first, then the domain through Caddy, to identify which layer is broken.`
          ),
          callout(
            "tip",
            "Untrusted domain hatasını kalıcı düzeltin",
            "Fix the untrusted domain error permanently",
            `Nextcloud yönetim komutuyla alan adını trusted_domains listesine eklemek için docker exec -u www-data nextcloud-aio-nextcloud php occ config:system:set trusted_domains 1 --value=cloud.example.com komutunu kullanın; mevcut indeksleri occ config:system:get trusted_domains ile kontrol edin ve AIO güncellemelerinden sonra ayarların korunduğunu doğrulayın.`,
            `To add the domain to trusted_domains with the Nextcloud admin command use docker exec -u www-data nextcloud-aio-nextcloud php occ config:system:set trusted_domains 1 --value=cloud.example.com; inspect existing indexes with occ config:system:get trusted_domains and verify settings survive AIO updates.`
          )
        ]
      ),
      section(
        "checklist",
        "list",
        "Son kontrol listesi",
        "Final checklist",
        [
          checklist([
            ["Donanım, disk doluluğu ve yedekleme kapasitesi planlandı", "Planned hardware, disk headroom and backup capacity"],
            ["Sunucu güncel, SSH anahtar tabanlı ve güvenlik duvarı yalnızca gerekli portlara açık", "Server updated, SSH key-based and firewall open only to required ports"],
            ["Docker resmi depodan kuruldu; AIO veya manuel Compose yığını sağlıklı çalışıyor", "Docker installed from the official repository; AIO or manual Compose stack is healthy"],
            ["Immich resmi sürüm Compose dosyasıyla kuruldu ve sürüm sabitlendi", "Immich installed from the official release Compose file and version pinned"],
            ["Caddy ters proxy otomatik HTTPS ile iki alan adını yönlendiriyor", "Caddy reverse proxy routes both domains with automatic HTTPS"],
            ["8080, 2283 ve veritabanı portları internete kapalı; yalnızca 80/443 açık", "Ports 8080, 2283 and database ports are not public; only 80/443 open"],
            ["Nextcloud ve Immich kullanıcıları için güçlü parola/2FA ve uygulama şifreleri ayarlandı", "Strong passwords/2FA and app passwords set for Nextcloud and Immich users"],
            ["Google Takeout göçü doğrulandı; albümler, tarihler ve dosya sayıları kontrol edildi", "Google Takeout migration verified; albums, dates and file counts checked"],
            ["3-2-1 kuralına uygun şifreli yedek ve geri yükleme testi yapıldı", "Encrypted 3-2-1 backup and restore test completed"],
            ["SMART/disk doluluk uyarıları ve güncelleme planı tanımlandı", "SMART/disk capacity alerts and an update plan defined"]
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
            `Aşağıdaki iki ana video konuyu iki dilde ele alır: ilki İngilizce olarak Immich'in Google Photos'un yerini gerçekten alıp alamayacağını deneyimler; ikincisi Türkçe olarak Nextcloud'u adım adım kurmayı gösterir. Ek videolar, İngilizce olarak Immich'in kapsamlı kurulum rehberini, Türkçe olarak ise evde Immich ile fotoğraf yedekleme sunucusu kurulumunu gösterir.`,
            `The two main videos cover the topic in two languages: the first shares real experience on whether Immich can truly replace Google Photos in English; the second demonstrates installing Nextcloud step by step in Turkish. The extras show a comprehensive Immich setup guide in English and building a home photo backup server with Immich in Turkish.`
          ),
          videos("", "", "", "", [
            video(
              "h5tdK10CRFE",
              "I Moved to Immich… Can It Really Replace Google Photos?",
              "I Moved to Immich… Can It Really Replace Google Photos?",
              "Lawrence Systems (İngilizce)",
              "Lawrence Systems (English)",
              "Immich'e geçiş deneyimini, özelliklerini ve Google Photos'a kıyasla güçlü/zayıf yönlerini gerçek kullanım üzerinden değerlendirir.",
              "Evaluates the move to Immich, its features and strengths/weaknesses compared with Google Photos through real use."
            ),
            video(
              "LZ4BNB2pQjk",
              "Adım Adım Nextcloud Kurulum Rehberi",
              "Adım Adım Nextcloud Kurulum Rehberi",
              "Hosting Dünyam (Türkçe)",
              "Hosting Dünyam (Turkish)",
              "Nextcloud kurulumunu ve temel yapılandırmasını Türkçe olarak adım adım gösterir.",
              "Shows Nextcloud installation and basic configuration step by step in Turkish."
            )
          ]),
          videos(
            "Ek videolar",
            "Extra videos",
            `İki ek kaynak: ilki İngilizce olarak Immich'in kapsamlı kurulumunu ve Google/Amazon Photos'tan taşınmayı gösterir; ikincisi Türkçe olarak evde Immich ile fotoğraf yedekleme sunucusu kurulumunu anlatır.`,
            `Two extras: the first shows the comprehensive Immich setup and moving away from Google/Amazon Photos in English; the second explains building a home photo backup server with Immich in Turkish.`,
            [
              video(
                "lJAGKnudZ8A",
                "ULTIMATE Immich Guide - DITCH Google/Amazon Photos",
                "ULTIMATE Immich Guide - DITCH Google/Amazon Photos",
                "TechHut (İngilizce)",
                "TechHut (English)",
                "Immich'in Docker Compose ile kurulumu, yapılandırması ve Google/Amazon Photos alışkanlığından geçiş için kapsamlı bir rehber sunar.",
                "Provides a comprehensive guide to installing Immich with Docker Compose, configuring it and moving away from Google/Amazon Photos."
              ),
              video(
                "HWtDp1mHKYc",
                "Google Fotoğraflar'dan Daha Hızlı! | Evde Immich ile Fotoğraf Yedekleme Sunucusu Kurulum Rehberi!",
                "Google Fotoğraflar'dan Daha Hızlı! | Evde Immich ile Fotoğraf Yedekleme Sunucusu Kurulum Rehberi!",
                "3 Çeyrek Derslik (Türkçe)",
                "3 Çeyrek Derslik (Turkish)",
                "Evdeki bir bilgisayarda Immich kurarak telefon fotoğraflarını kendi sunucunuza yedeklemeyi Türkçe gösterir.",
                "Shows installing Immich on a home computer to back up phone photos to your own server in Turkish."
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
            `Aşağıdaki sekiz resmi kaynak Nextcloud, Immich ve Caddy hakkında birincil teknik belgelerdir. Kurulum komutlarını ve sürüm notlarını resmi belgelerden doğrulayın; özellikle Immich Docker Compose dosyasını her sürümde GitHub sürüm sayfasından indirin.`,
            `The eight official resources below are primary technical documentation for Nextcloud, Immich and Caddy. Verify installation commands and release notes from official docs; in particular download the Immich Docker Compose file from the GitHub release page for each version.`
          ),
          links("", "", [
            ext("https://docs.nextcloud.com/server/latest/admin_manual/", "Nextcloud Admin Manual", "Nextcloud yönetici belgeleri: kurulum, yapılandırma, güvenlik, kullanıcı yönetimi ve sorun giderme.", "Nextcloud administrator documentation: installation, configuration, security, user management and troubleshooting."),
            ext("https://docs.nextcloud.com/server/latest/user_manual/", "Nextcloud User Manual", "Dosya senkronizasyonu, paylaşım, takvim, kişiler ve istemci kullanımı.", "File sync, sharing, calendar, contacts and client usage."),
            ext("https://github.com/nextcloud/all-in-one", "Nextcloud All-in-One (GitHub)", "AIO kurulum belgeleri, Docker Compose örnekleri, yedekleme ve ters proxy notları.", "AIO installation docs, Docker Compose examples, backup and reverse proxy notes."),
            ext("https://github.com/nextcloud/docker", "Nextcloud Docker Image (GitHub)", "Resmi Nextcloud Docker imajı, ortam değişkenleri ve manuel kurulum örnekleri.", "Official Nextcloud Docker image, environment variables and manual install examples."),
            ext("https://immich.app/", "Immich", "Immich projesinin resmi sitesi, özellikler ve indirme bağlantıları.", "Official Immich project site with features and download links."),
            ext("https://docs.immich.app/overview/quick-start/", "Immich Quick Start", "Immich'e hızlı başlangıç, temel kavramlar ve ilk kurulum adımları.", "Immich quick start, core concepts and first installation steps."),
            ext("https://docs.immich.app/install/docker-compose/", "Immich Docker Compose Installation", "Immich resmi Docker Compose kurulumu, .env değişkenleri ve güncelleme notları.", "Official Immich Docker Compose installation, .env variables and update notes."),
            ext("https://caddyserver.com/docs/", "Caddy Documentation", "Caddyfile sözdizimi, otomatik HTTPS, ters proxy ve güvenlik başlıkları belgeleri.", "Caddyfile syntax, automatic HTTPS, reverse proxy and security header documentation.")
          ])
        ]
      )
    ]
  };

  LP.data.addArticles([guideCloud]);
})();
