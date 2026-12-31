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


  var guideHomeAssistant = {
    id: "home-assistant-docker-podman-old-pc",
    category: "network-server",
    order: 9.5,
    icon: "house",
    tone: "amber",
    published: "2027-01-01",
    updated: "2027-01-01",
    readingTime: 28,
    level: L("Başlangıç", "Beginner"),
    title: L(
      "Ev Otomasyonu: Home Assistant'ı Eski Bir Bilgisayarda Docker veya Podman ile Dağıtma",
      "Home Automation: Deploying Home Assistant on an Old PC with Docker or Podman"
    ),
    summary: L(
      "Atıl bir masaüstü veya dizüstünü Home Assistant sunucusuna dönüştürün: donanım ve işletim sistemi hazırlığı, Docker Compose ve Podman Quadlet, ilk kurulum, cihaz entegrasyonları, yedekleme, uzaktan erişim güvenliği ve sorun giderme.",
      "Turn an idle desktop or laptop into a Home Assistant server: hardware and operating system preparation, Docker Compose and Podman Quadlet, first-run setup, device integrations, backups, secure remote access and troubleshooting."
    ),
    highlights: L(
      [
        "Eski PC'de Home Assistant Container ile Home Assistant OS arasındaki farklar",
        "Debian/Ubuntu sunucu hazırlığı, Docker Compose ve Podman Quadlet dağıtımı",
        "Zigbee, Z-Wave, MQTT, ESPHome ve Matter entegrasyonlarının temelleri",
        "Yedekleme, HTTPS, Tailscale/WireGuard, güncelleme ve güvenli geri dönüş"
      ],
      [
        "Differences between Home Assistant Container and Home Assistant OS on an old PC",
        "Debian/Ubuntu server preparation and deployment with Docker Compose and Podman Quadlet",
        "Fundamentals of Zigbee, Z-Wave, MQTT, ESPHome and Matter integrations",
        "Backups, HTTPS, Tailscale/WireGuard, updates and safe rollback"
      ]
    ),
    tags: L(
      ["Home Assistant", "Docker", "Podman", "Ev Otomasyonu", "Sunucu", "MQTT", "Zigbee"],
      ["Home Assistant", "Docker", "Podman", "Home Automation", "Server", "MQTT", "Zigbee"]
    ),
    sections: [
      section(
        "why-home-assistant",
        "circle-help",
        "Neden Home Assistant ve hangi kurulum yöntemi?",
        "Why Home Assistant and which installation method?",
        [
          p(
            `Home Assistant, farklı üreticilerin akıllı ev cihazlarını tek bir yerel kontrol düzlemi altında toplayan açık kaynak bir ev otomasyon platformudur. Bulut hizmetine bağımlı kalmadan ışık, priz, sensör, termostat, kamera ve enerji ölçerleri yönetmenizi sağlar. Eski bir bilgisayar bu görev için fazlasıyla yeterlidir; çoğu ev kurulumu için 2 GB RAM, çift çekirdekli bir x86_64 işlemci ve 32 GB SSD başlangıç için yeterlidir.`,
            `Home Assistant is an open-source home automation platform that brings smart home devices from different vendors under one local control plane. It lets you manage lights, plugs, sensors, thermostats, cameras and energy meters without depending on a cloud service. An old computer is more than enough for this job; for most home setups 2 GB of RAM, a dual-core x86_64 CPU and a 32 GB SSD are sufficient to start.`
          ),
          p(
            `Home Assistant'ın dört kurulum yöntemi vardır: Home Assistant OS, Supervised, Container ve Core. Home Assistant OS, tüm sistemi kapsayan ve eklenti mağazası sunan hazır bir imajdır; kendi işletim sisteminizi kullanmak istemiyorsanız en kolay yoldur. Container yöntemi ise mevcut Linux sisteminizde yalnızca Home Assistant çekirdeğini çalıştırır; eklentiler ve bazı yönetici özellikleri bulunmaz. Bu rehberde Container yöntemini Docker veya Podman ile kurmayı ele alıyoruz; çünkü eski PC'yi başka işler için de kullanabilir, sistemin tamamını medya sunucusu veya NAS olarak değerlendirebilirsiniz.`,
            `Home Assistant has four installation methods: Home Assistant OS, Supervised, Container and Core. Home Assistant OS is a complete image with an add-on store and is the easiest path if you do not want to manage your own operating system. The Container method runs only the Home Assistant core on your existing Linux system and does not include add-ons or some supervisor features. This guide covers the Container method with Docker or Podman because it lets you reuse the old PC for other jobs and keep it as a media server or NAS.`
          ),
          table(
            ["Yöntem", "Avantaj", "Dezavantaj", "Kime uygun?"],
            ["Method", "Advantage", "Disadvantage", "Who is it for?"],
            [
              ["Home Assistant OS", "Tek tıkla güncelleme, eklentiler, yönetilen deneyim", "Tüm diski kaplar, kısıtlı sistem erişimi", "Yalnızca HA çalıştıracak özel cihaz"],
              ["Supervised", "Eklentiler ve tam kontrol", "Debian tabanlı sert gereksinimler, kırılgan", "İleri düzey kullanıcı"],
              ["Container", "Mevcut Linux ile birlikte çalışır, hafif, taşınabilir", "Eklenti yok, entegrasyonları ayrı kurmak gerekir", "Eski PC, NAS, mevcut sunucu"],
              ["Core", "En küçük kurulum, tam Python kontrolü", "Her şeyi elle yönetmek gerekir", "Geliştirici ve deneyimli kullanıcı"]
            ],
            [
              ["Home Assistant OS", "One-click updates, add-ons, managed experience", "Takes the whole disk, limited system access", "Dedicated device running only HA"],
              ["Supervised", "Add-ons and full control", "Strict Debian requirements, fragile", "Advanced user"],
              ["Container", "Runs alongside existing Linux, light, portable", "No add-ons, integrations installed separately", "Old PC, NAS, existing server"],
              ["Core", "Smallest install, full Python control", "Everything managed manually", "Developer and experienced user"]
            ]
          ),
          callout(
            "info",
            "Eklenti ihtiyacınızı önceden belirleyin",
            "Decide your add-on needs early",
            "Zigbee2MQTT, Mosquitto, ESPHome veya Node-RED gibi eklentileri kullanmak istiyorsanız Container kurulumunda bunları ayrı konteynerler olarak çalıştırmanız gerekir. Bu ekstra iş olsa da her bileşeni bağımsız güncelleyebilmek ve yedekleyebilmek uzun vadede daha esnek bir yapı sunar.",
            "If you want add-ons such as Zigbee2MQTT, Mosquitto, ESPHome or Node-RED, in a Container install you must run them as separate containers. Although this is extra work, updating and backing up each component independently provides a more flexible structure in the long run."
          )
        ]
      ),
      section(
        "hardware-os",
        "cpu",
        "Eski bilgisayarı hazırlama ve işletim sistemini kurma",
        "Preparing the old computer and installing the operating system",
        [
          p(
            `Kullanacağınız bilgisayarın 64 bit x86_64 mimarisini desteklediğini, en az 2 GB RAM'e ve tercihen SSD'ye sahip olduğunu doğrulayın. Kablolu Ethernet bağlantısı Wi-Fi'ye göre çok daha kararlıdır; mümkünse sunucuyu router'a kablo ile bağlayın. Eski dizüstü kullanacaksanız bataryanın şişmediğinden ve sürekli fişte kalacaksa şarj sınırının ayarlanabildiğinden emin olun.`,
            `Verify that the computer supports 64-bit x86_64, has at least 2 GB of RAM and preferably an SSD. A wired Ethernet connection is much more stable than Wi-Fi; if possible connect the server to the router with a cable. If you use an old laptop, check that the battery is not swollen and, if it will stay plugged in, that a charge limit can be configured.`
          ),
          code(
            "Donanım ve işletim sistemi kontrolleri",
            "Hardware and operating system checks",
            `uname -m
free -h
lsblk -o NAME,SIZE,MODEL
ip -brief address
sudo apt update
sudo apt install curl ca-certificates gnupg git htop curl
sudo timedatectl set-timezone Europe/Istanbul
sudo hostnamectl set-hostname homeassistant`,
            "uname -m x86_64 döndürmelidir. free -h bellek miktarını, lsblk diskleri, ip -brief address ağ adreslerini gösterir. Debian 12 veya Ubuntu Server 24.04 LTS gibi uzun destekli bir sürüm seçin. Saat dilimini ve ana bilgisayar adını ilk aşamada ayarlamak sonraki günlük ve zamanlanmış görevleri doğru çalıştırır.",
            "uname -m should return x86_64. free -h shows memory, lsblk lists disks and ip -brief address shows network addresses. Choose a long-support release such as Debian 12 or Ubuntu Server 24.04 LTS. Setting the timezone and hostname early keeps logs and scheduled tasks correct."
          ),
          p(
            `Sunucu kurulumunda SSH sunucusunu etkinleştirin, masaüstü ortamı kurmayın. Sabit bir IP adresi için router'da DHCP rezervasyonu tanımlayın ya da sunucuda netplan ile statik adres verin. Kurulumdan sonra güncellemeleri yükleyin ve otomatik güvenlik güncellemelerini etkinleştirin. SSH için parola yerine anahtar tabanlı kimlik doğrulamayı tercih edin ve yalnızca yerel ağdan erişim gerekiyorsa router'da 22 numaralı portu internete açmayın.`,
            `Enable the SSH server in the server installation and do not install a desktop environment. Define a DHCP reservation on the router or assign a static address with netplan for a stable IP address. After installation apply updates and enable automatic security updates. Prefer key-based authentication over passwords for SSH and do not expose port 22 to the internet unless remote access is required.`
          ),
          code(
            "SSH ve güvenlik duvarı hazırlığı",
            "SSH and firewall preparation",
            `sudo systemctl enable --now ssh
sudo ufw allow from 192.168.1.0/24 to any port 22 proto tcp
sudo ufw allow from 192.168.1.0/24 to any port 8123 proto tcp
sudo ufw enable
sudo ufw status verbose
ssh-keygen -t ed25519 -C homeassistant-admin
ssh-copy-id user@192.168.1.50`,
            "Kendi ağ aralığınızı ve sunucu IP adresinizi yazın. 8123 numaralı port Home Assistant web arayüzüdür; yalnızca yerel ağdan erişime izin vermek başlangıç için en güvenli yaklaşımdır. Uzak erişim için bu portu internete açmak yerine sonraki bölümlerde anlatılan VPN veya ters vekil sunucu yöntemini kullanın.",
            "Replace the network range and server IP with your own. Port 8123 is the Home Assistant web interface; allowing access only from the local network is the safest starting point. For remote access use the VPN or reverse proxy method described in later sections rather than exposing this port to the internet."
          )
        ]
      ),
      section(
        "docker-podman",
        "box",
        "Docker Engine veya Podman kurulumu",
        "Installing Docker Engine or Podman",
        [
          p(
            `Docker ve Podman aynı OCI imajlarını çalıştırabilir. Docker, geniş topluluk ve Compose araçlarıyla daha yaygındır; Podman ise daemon'suz çalışır ve rootless modu destekler. Home Assistant'ın host ağ moduna ve bazı cihazlara erişmesi gerektiğinden Podman'da rootless kullanımda ağ ve USB aygıt erişimi ek yapılandırma isteyebilir. İlk kurulumda Docker Compose en az sürprizle ilerlemenizi sağlar; daemon istemiyorsanız Podman Quadlet ile systemd birimleri oluşturabilirsiniz.`,
            `Docker and Podman can run the same OCI images. Docker is more common with a broad community and Compose tooling; Podman runs without a daemon and supports rootless mode. Because Home Assistant needs host networking and access to some devices, rootless Podman may require extra configuration for networking and USB devices. For a first deployment Docker Compose offers the fewest surprises; if you do not want a daemon, you can create systemd units with Podman Quadlet.`
          ),
          code(
            "Debian ve Ubuntu üzerinde Docker Engine kurma",
            "Installing Docker Engine on Debian and Ubuntu",
            `sudo install -m 0755 -d /etc/apt/keyrings
curl -fsSL https://download.docker.com/linux/ubuntu/gpg | sudo gpg --dearmor -o /etc/apt/keyrings/docker.gpg
echo "deb [arch=$(dpkg --print-architecture) signed-by=/etc/apt/keyrings/docker.gpg] https://download.docker.com/linux/ubuntu $(. /etc/os-release && echo $VERSION_CODENAME) stable" | sudo tee /etc/apt/sources.list.d/docker.list >/dev/null
sudo apt update
sudo apt install docker-ce docker-ce-cli containerd.io docker-buildx-plugin docker-compose-plugin
sudo systemctl enable --now docker
sudo usermod -aG docker $USER
newgrp docker
docker run --rm hello-world
docker compose version`,
            "Bu komutlar resmî Docker deposunu ekler. Debian kullanıyorsanız adres satırındaki ubuntu ifadesini debian ve gpg adresindeki ubuntu ifadesini debian ile değiştirin. Kullanıcıyı docker grubuna ekledikten sonra oturumu kapatıp açmak veya newgrp docker çalıştırmak gerekir. hello-world testi motorun çalıştığını doğrular.",
            "These commands add the official Docker repository. On Debian replace ubuntu in the repository line with debian and ubuntu in the gpg URL with debian. After adding the user to the docker group you must log out and back in or run newgrp docker. The hello-world test confirms the engine is working."
          ),
          code(
            "Fedora ve Arch üzerinde kurulum",
            "Installation on Fedora and Arch",
            `sudo dnf install dnf-plugins-core
sudo dnf config-manager addrepo --from-repofile https://download.docker.com/linux/fedora/docker-ce.repo
sudo dnf install docker-ce docker-ce-cli containerd.io docker-compose-plugin
sudo systemctl enable --now docker
sudo pacman -S docker docker-compose
sudo systemctl enable --now docker.service
sudo usermod -aG docker $USER`,
            "Fedora için Docker'ın resmî deposu güncel paketleri sağlar. Arch'ta docker ve docker-compose paketleri topluluk deposundadır. Podman kurmak isterseniz Debian/Ubuntu'da sudo apt install podman podman-compose, Fedora'da sudo dnf install podman podman-compose, Arch'ta sudo pacman -S podman podman-compose yeterlidir.",
            "On Fedora the official Docker repository provides current packages. On Arch the docker and docker-compose packages are in the community repository. To install Podman instead use sudo apt install podman podman-compose on Debian/Ubuntu, sudo dnf install podman podman-compose on Fedora and sudo pacman -S podman podman-compose on Arch."
          ),
          callout(
            "warn",
            "docker grubu root yetkisine yakındır",
            "The docker group is close to root privileges",
            "docker grubuna eklenen bir kullanıcı Docker daemon üzerinden host dosya sistemine erişebilir. Sunucuyu yalnızca güvendiğiniz kişilerle paylaşın. Daha sıkı izolasyon istiyorsanız rootless Podman veya rootless Docker kullanın; ancak Home Assistant'ta USB cihaz ve host ağ erişimi için ek adımlar gerekebilir.",
            "A user added to the docker group can access the host filesystem through the Docker daemon. Share the server only with people you trust. For stricter isolation use rootless Podman or rootless Docker, although USB device and host network access for Home Assistant may need extra steps."
          )
        ]
      ),
      section(
        "compose-setup",
        "file-text",
        "Docker Compose ile Home Assistant dağıtımı",
        "Deploying Home Assistant with Docker Compose",
        [
          p(
            `Home Assistant Container resmî imajı ghcr.io/home-assistant/home-assistant:stable adresindedir. Yapılandırma verilerini konteynerin dışında bir dizinde tutmak zorunludur; aksi halde konteyner silindiğinde tüm otomasyonlar kaybolur. network_mode: host, Home Assistant'ın mDNS, SSDP ve yerel ağ cihazlarını keşfetmesini sağlar. privileged: true ve dbus bağlaması Bluetooth gibi entegrasyonlar için gerekir; ihtiyacınız yoksa kaldırabilirsiniz.`,
            `The official Home Assistant Container image is ghcr.io/home-assistant/home-assistant:stable. Configuration data must live in a directory outside the container; otherwise all automations disappear when the container is removed. network_mode: host lets Home Assistant discover mDNS, SSDP and local network devices. privileged: true and the dbus bind mount are needed for integrations such as Bluetooth; remove them if you do not need them.`
          ),
          code(
            "Dizin yapısı ve Compose dosyası",
            "Directory layout and Compose file",
            `sudo mkdir -p /opt/homeassistant/config
sudo chown -R $USER:$USER /opt/homeassistant
cd /opt/homeassistant
nano compose.yaml
docker compose up -d
docker compose ps
docker compose logs -f --tail=100 homeassistant`,
            "compose.yaml dosyasına aşağıdaki içeriği yazın. TZ değerini kendi saat diliminizle değiştirin. docker compose up -d imajı indirip konteyneri arka planda başlatır. İlk indirme birkaç dakika sürebilir çünkü imaj büyüktür. Loglarda Home Assistant'ın 8123 portunda dinlemeye başladığını gördüğünüzde tarayıcıdan http://SUNUCU_IP:8123 adresine gidin.",
            "Write the following content into compose.yaml. Replace TZ with your timezone. docker compose up -d pulls the image and starts the container in the background. The first download can take a few minutes because the image is large. When the logs show Home Assistant listening on port 8123, open http://SERVER_IP:8123 in a browser."
          ),
          code(
            "compose.yaml",
            "compose.yaml",
            `services:
  homeassistant:
    container_name: homeassistant
    image: ghcr.io/home-assistant/home-assistant:stable
    restart: unless-stopped
    network_mode: host
    privileged: true
    environment:
      TZ: Europe/Istanbul
    volumes:
      - ./config:/config
      - /etc/localtime:/etc/localtime:ro
      - /run/dbus:/run/dbus:ro
    devices:
      - /dev/ttyUSB0:/dev/ttyUSB0`,
            "USB cihazı kullanmıyorsanız devices satırını kaldırın. Zigbee veya Z-Wave çubuğu takılıysa /dev/ttyUSB0 veya /dev/ttyACM0 yolunu ls -l /dev/serial/by-id/ çıktısıyla doğrulayın. Birden fazla çubuk varsa her birini ayrı satırda bağlayın veya /dev/serial/by-id altındaki kalıcı sembolik bağlantıyı kullanın.",
            "Remove the devices entry if you do not use a USB device. If a Zigbee or Z-Wave stick is attached, verify the /dev/ttyUSB0 or /dev/ttyACM0 path with ls -l /dev/serial/by-id/. With multiple sticks bind each one on a separate line or use the persistent symlink under /dev/serial/by-id/."
          )
        ]
      ),
      section(
        "podman-quadlet",
        "terminal",
        "Podman ve Quadlet ile daemon'suz dağıtım",
        "Daemonless deployment with Podman and Quadlet",
        [
          p(
            `Podman, konteynerleri systemd birimlerine dönüştüren Quadlet mekanizmasıyla gelir. Bu yaklaşımda ayrı bir Docker daemon çalışmaz; konteyner doğrudan systemd tarafından yönetilir ve sistem açılışında otomatik başlar. Rootful Podman ile başlamak Home Assistant'ın host ağ ve USB erişimi için en az sorun çıkarır. Kullanıcı birimi kullanacaksanız linger etkinleştirin ve oturum kapansa bile konteynerin çalışmaya devam ettiğini doğrulayın.`,
            `Podman ships with Quadlet, a mechanism that turns containers into systemd units. In this approach no separate Docker daemon runs; the container is managed directly by systemd and starts automatically at boot. Starting with rootful Podman causes the fewest problems for Home Assistant's host network and USB access. If you use user units, enable lingering and verify the container keeps running after logout.`
          ),
          code(
            "Podman Quadlet birimi oluşturma",
            "Creating a Podman Quadlet unit",
            `sudo mkdir -p /opt/homeassistant/config /etc/containers/systemd
sudo nano /etc/containers/systemd/homeassistant.container
sudo systemctl daemon-reload
sudo systemctl start homeassistant.service
sudo systemctl status homeassistant.service --no-pager
sudo journalctl -u homeassistant.service -f --lines=100
sudo podman ps`,
            "Birim dosyasına aşağıdaki içeriği yazın. Quadlet dosya adı .container uzantısıyla bitmelidir ve systemd servis adı dosya adından türetilir. daemon-reload sonrasında systemctl start komutu Birimi başlatır; enable gerekmez çünkü Quadlet birimleri varsayılan olarak açılışta etkinleştirilir. Güncelleme için önce image satırındaki imajı çekin, ardından servisi yeniden başlatın.",
            "Write the following content into the unit file. The Quadlet file name must end with .container and the systemd service name is derived from the file name. After daemon-reload, systemctl start starts the unit; enable is not required because Quadlet units are enabled at boot by default. To update, pull the image in the Image line first and then restart the service."
          ),
          code(
            "homeassistant.container",
            "homeassistant.container",
            `[Unit]
Description=Home Assistant Container
Wants=network-online.target
After=network-online.target

[Container]
Image=ghcr.io/home-assistant/home-assistant:stable
ContainerName=homeassistant
Network=host
Privileged=true
Environment=TZ=Europe/Istanbul
Volume=/opt/homeassistant/config:/config
Volume=/etc/localtime:/etc/localtime:ro
Volume=/run/dbus:/run/dbus:ro
Device=/dev/ttyUSB0:/dev/ttyUSB0

[Service]
Restart=always

[Install]
WantedBy=default.target`,
            "Rootless kullanıcı birimi için dosyayı ~/.config/containers/systemd/ altına koyun, loginctl enable-linger $USER çalıştırın ve systemctl --user komutlarını kullanın. Rootless ağ için pasta veya slirp4netns paketinin kurulu olması gerekir. USB aygıtına erişim kullanıcının ilgili cihaz iznine sahip olmasına bağlıdır.",
            "For a rootless user unit place the file under ~/.config/containers/systemd/, run loginctl enable-linger $USER and use systemctl --user commands. Rootless networking requires the pasta or slirp4netns package. USB device access depends on the user having permission for the relevant device."
          )
        ]
      ),
      section(
        "first-start",
        "sparkles",
        "İlk açılış, kullanıcı hesabı ve temel yapılandırma",
        "First launch, user account and basic configuration",
        [
          p(
            `Tarayıcıdan http://SUNUCU_IP:8123 adresine gittiğinizde Home Assistant ilk kurulum sihirbazını açar. Bir sahip hesabı oluşturun, güçlü bir parola belirleyin ve mümkünse parola yöneticinizde saklayın. Konum ve birim ayarlarını doğru girin; gün doğumu ve gün batımı tabanlı otomasyonlar bu bilgiye dayanır. Kurulum sonunda kullanıcı hesabınızı iki adımlı doğrulama ile korumak için profil ayarlarından TOTP uygulaması ekleyin.`,
            `When you open http://SERVER_IP:8123 in a browser, Home Assistant starts the onboarding wizard. Create an owner account, set a strong password and store it in your password manager if possible. Enter the correct location and unit settings; sunrise and sunset automations depend on this information. After setup protect your account with two-factor authentication by adding a TOTP application from the profile settings.`
          ),
          p(
            `İlk kurulumdan sonra Settings, System, Backups bölümünden bir yedek alın. Home Assistant'ın kendi yedekleme arayüzü yapılandırma dizinini ve veritabanını arşivler; bu arşivi ayrıca başka bir diske veya uzak depoya kopyalamak gerekir. Yerel bir otomasyon oluşturmadan önce cihazları ekleyin ve her entegrasyonu tek tek test edin. Böylece sorun çıktığında hangi bileşenin hatalı olduğunu daraltmak kolaylaşır.`,
            `After onboarding take a backup from Settings, System, Backups. Home Assistant's own backup interface archives the configuration directory and database; copy this archive to another disk or remote storage as well. Before creating a local automation, add devices and test each integration one at a time. This makes it easier to narrow down which component is failing when a problem appears.`
          ),
          code(
            "Yapılandırma dizinini ve günlükleri inceleme",
            "Inspecting the configuration directory and logs",
            `ls -la /opt/homeassistant/config
sudo tail -n 100 /opt/homeassistant/config/home-assistant.log
grep -i "error" /opt/homeassistant/config/home-assistant.log | tail -n 30
docker compose exec homeassistant ha core check
docker compose exec homeassistant ha core logs --lines 50`,
            "ha core check komutu yapılandırma dosyalarındaki sözdizimi hatalarını raporlar. Günlükte kart türü, entegrasyon veya otomasyon hataları için ilgili bileşenin adını arayın. Yapılandırmayı değiştirdikten sonra her zaman yedek alın ve geliştirici araçlarındaki YAML denetimi ile doğrulayın.",
            "The ha core check command reports syntax errors in configuration files. Search the log for the component name when investigating card, integration or automation errors. After changing configuration always take a backup and validate it with the YAML check in developer tools."
          )
        ]
      ),
      section(
        "integrations-devices",
        "wifi",
        "Cihaz entegrasyonları: Zigbee, Z-Wave, MQTT, ESPHome ve Matter",
        "Device integrations: Zigbee, Z-Wave, MQTT, ESPHome and Matter",
        [
          p(
            `Home Assistant'ın gücü entegrasyonlardan gelir; ancak her protokol farklı bir altyapı gerektirir. Zigbee için bir USB çubuk ve Zigbee2MQTT veya ZHA entegrasyonu gerekir. Z-Wave için Z-Wave JS ve uyumlu bir çubuk kullanılır. Wi-Fi tabanlı ürünler bulut bağımlılığı yerine ESPHome veya yerel MQTT üzerinden çalıştırılabilir. Matter ve Thread cihazları Thread sınır yönlendiricisi ister; Container kurulumda bu bileşenleri ayrıca kurmak gerekir.`,
            `Home Assistant's power comes from integrations, but each protocol needs different infrastructure. Zigbee requires a USB stick and Zigbee2MQTT or the ZHA integration. Z-Wave uses Z-Wave JS and a compatible stick. Wi-Fi products can be run through ESPHome or local MQTT instead of a cloud dependency. Matter and Thread devices need a Thread border router; in a Container install these components must be deployed separately.`
          ),
          table(
            ["Protokol", "Gerekli donanım", "Yazılım", "Yerel mi?", "Not"],
            ["Protocol", "Required hardware", "Software", "Local?", "Note"],
            [
              ["Zigbee", "USB çubuk, koordinatör", "ZHA veya Zigbee2MQTT", "Evet", "Kanal seçimi ve güçlü koordinatör önemli"],
              ["Z-Wave", "Z-Wave çubuk", "Z-Wave JS", "Evet", "Bölgesel frekans uyumluluğu"],
              ["MQTT", "Yok", "Mosquitto, Home Assistant MQTT", "Evet", "Yerel broker ve kimlik doğrulama"],
              ["ESPHome", "ESP32/ESP8266", "ESPHome, Home Assistant API", "Evet", "OTA güncellemesini güvenlikle yapın"],
              ["Matter/Thread", "Thread sınır yönlendiricisi", "Matter, Open Thread", "Evet", "Container'da ek kurulum"],
              ["Wi-Fi bulut", "Cihaz", "Üretici entegrasyonu", "Değişir", "Hesap ve bulut bağımlılığını değerlendirin"]
            ],
            [
              ["Zigbee", "USB stick, coordinator", "ZHA or Zigbee2MQTT", "Yes", "Channel choice and a strong coordinator matter"],
              ["Z-Wave", "Z-Wave stick", "Z-Wave JS", "Yes", "Regional frequency compliance"],
              ["MQTT", "None", "Mosquitto, Home Assistant MQTT", "Yes", "Local broker and authentication"],
              ["ESPHome", "ESP32/ESP8266", "ESPHome, Home Assistant API", "Yes", "Use secure OTA updates"],
              ["Matter/Thread", "Thread border router", "Matter, Open Thread", "Yes", "Requires extra setup in Container"],
              ["Wi-Fi cloud", "Device", "Vendor integration", "Varies", "Evaluate account and cloud dependency"]
            ]
          ),
          p(
            `Birden fazla USB çubuk kullanacaksanız her birini /dev/serial/by-id altındaki benzersiz yolla bağlayın; çünkü ttyUSB numaraları yeniden başlatmada değişebilir. Zigbee ve Wi-Fi aynı 2.4 GHz bandını paylaşır; Zigbee kanalını Wi-Fi kanalınızdan uzak seçmek paraziti azaltır. MQTT için Mosquitto'yu ayrı bir konteyner olarak çalıştırın, yalnızca yerel ağa açın ve kullanıcı adı ile parola zorunlu kılın.`,
            `If you use multiple USB sticks, bind each by its unique path under /dev/serial/by-id because ttyUSB numbers can change on reboot. Zigbee and Wi-Fi share the 2.4 GHz band; choosing a Zigbee channel away from your Wi-Fi channel reduces interference. Run Mosquitto as a separate container for MQTT, expose it only to the local network and require a username and password.`
          )
        ]
      ),
      section(
        "backup-security",
        "lock",
        "Yedekleme, uzaktan erişim ve güvenlik",
        "Backups, remote access and security",
        [
          p(
            `Home Assistant yapılandırması evinizin çalışma kurallarını içerir; kaybolması ciddi iş kaybına yol açar. 3-2-1 kuralına uyun: en az üç kopya, iki farklı ortam ve bir kopya ev dışında. /opt/homeassistant/config dizinini restic veya borg gibi şifreli bir araçla düzenli yedekleyin. Home Assistant'ın kendi yedek arşivlerini de aynı depoya kopyalamak, geri yükleme sırasında seçenek sunar.`,
            `Home Assistant configuration contains your home's operating rules; losing it causes serious operational loss. Follow the 3-2-1 rule: at least three copies, two different media and one copy off-site. Back up the /opt/homeassistant/config directory regularly with an encrypted tool such as restic or borg. Copying Home Assistant's own backup archives to the same repository provides options during restore.`
          ),
          code(
            "Şifreli yedekleme ve geri yükleme",
            "Encrypted backup and restore",
            `sudo apt install restic
restic init -r sftp:backup@backup.example.net:/homeassistant
restic -r sftp:backup@backup.example.net:/homeassistant backup /opt/homeassistant/config
restic -r sftp:backup@backup.example.net:/homeassistant snapshots
restic -r sftp:backup@backup.example.net:/homeassistant restore latest --target /tmp/restore-test
diff -qr /opt/homeassistant/config /tmp/restore-test/opt/homeassistant/config | head`,
            "Depo parolasını ayrı ve güvenli bir yerde saklayın; kaybedilirse yedek açılamaz. Geri yüklemeyi düzenli olarak deneme dizinine yapıp farkları incelemek, yedeğin gerçekten çalıştığını kanıtlar. Sunucuya erişim yoksa yedek dosyasını harici diske kopyalamak da bir kopya sağlar.",
            "Store the repository password separately and securely; if it is lost the backup cannot be opened. Periodically restoring to a temporary directory and inspecting differences proves the backup actually works. If the server is inaccessible, copying the backup file to an external disk also provides a copy."
          ),
          p(
            `Web arayüzünü doğrudan internete açmayın. Uzaktan erişim için en güvenli seçenek Tailscale veya WireGuard ile kendi VPN'inize bağlanıp yerel ağdaki Home Assistant adresine erişmektir. Alternatif olarak Caddy veya Nginx gibi bir ters vekil sunucu ile HTTPS ve kimlik doğrulama eklenebilir; ancak Home Assistant'ın HTTP entegrasyonunda trusted_proxies ayarının doğru yapılması ve yalnızca belirli adreslere güvenilmesi gerekir.`,
            `Do not expose the web interface directly to the internet. The safest remote access option is connecting to your own VPN with Tailscale or WireGuard and reaching the local Home Assistant address. Alternatively a reverse proxy such as Caddy or Nginx can add HTTPS and authentication, but the trusted_proxies setting in Home Assistant's HTTP integration must be configured correctly and only specific addresses trusted.`
          ),
          code(
            "Caddy ile ters vekil ve güvenilir vekil ayarı",
            "Reverse proxy with Caddy and trusted proxy configuration",
            `sudo apt install caddy
caddy validate --config /etc/caddy/Caddyfile
sudo systemctl reload caddy
grep -n "trusted_proxies" /opt/homeassistant/config/configuration.yaml
sudo tail -n 50 /var/log/caddy/access.log`,
            "Home Assistant configuration.yaml dosyasına http bölümü altında use_x_forwarded_for true ve trusted_proxies satırları eklenmelidir. Caddyfile içinde home.example.com adresi için reverse_proxy SUNUCU_IP:8123 tanımlanır. Port yönlendirmesi yapılacaksa yalnızca 80 ve 443 açılmalı, 8123 internete açılmamalıdır.",
            "In the Home Assistant configuration.yaml add use_x_forwarded_for true and trusted_proxies lines under the http section. In the Caddyfile define reverse_proxy SERVER_IP:8123 for home.example.com. If port forwarding is used, forward only 80 and 443 and never expose 8123 to the internet."
          )
        ]
      ),
      section(
        "updates-maintenance",
        "download",
        "Güncellemeler, izleme ve bakım",
        "Updates, monitoring and maintenance",
        [
          p(
            `Home Assistant ayda bir kez ana sürüm yayınlar. Güncellemeden önce yedek alın, sürüm notlarını okuyun ve bozucu değişiklikleri kontrol edin. Docker Compose kullanıyorsanız docker compose pull ve docker compose up -d komutları yeni imajı indirip konteyneri yeniden oluşturur. Sürümü sabitlemek istiyorsanız stable etiketi yerine belirli bir sürüm etiketi kullanın; böylece beklenmedik bir güncelleme otomasyonları bozmaz.`,
            `Home Assistant releases a major version once a month. Before updating, take a backup, read the release notes and check breaking changes. With Docker Compose, docker compose pull and docker compose up -d download the new image and recreate the container. To pin a version, use a specific version tag instead of stable so an unexpected update does not break automations.`
          ),
          code(
            "Güncelleme ve geri dönüş",
            "Updating and rolling back",
            `cd /opt/homeassistant
docker compose pull
docker compose up -d
docker compose logs --tail=100 homeassistant
docker image ls | grep home-assistant
docker compose down
docker compose up -d`,
            "Güncelleme sonrası sorun çıkarsa önceki imaj kimliğiyle geçici bir konteyner başlatıp test edebilir veya compose dosyasındaki etiketi önceki sürüme çevirip yeniden başlatabilirsiniz. Podman kullanıyorsanız podman pull ghcr.io/home-assistant/home-assistant:stable ve systemctl restart homeassistant.service yeterlidir.",
            "If a problem appears after an update you can start a temporary container with the previous image id or change the tag in the compose file to the previous version and restart. With Podman, podman pull ghcr.io/home-assistant/home-assistant:stable and systemctl restart homeassistant.service are sufficient."
          ),
          p(
            `Sunucunun sağlığını izlemek için disk doluluğu, bellek kullanımı, sıcaklık ve konteyner yeniden başlatma sayısına bakın. docker stats komutu anlık kaynak kullanımını gösterir. Uzun süreli izleme için aynı sunucuda Prometheus ve node_exporter çalıştırabilir veya basit bir cron betiğiyle disk doluluğunda uyarı alabilirsiniz. Günlüklerin sınırsız büyümesini engellemek için Docker'ın log rotation ayarlarını yapılandırın.`,
            `To monitor server health watch disk usage, memory use, temperature and container restart count. The docker stats command shows current resource usage. For long-term monitoring run Prometheus and node_exporter on the same server or use a simple cron script to warn about disk usage. Configure Docker log rotation to prevent logs from growing without limit.`
          )
        ]
      ),
      section(
        "troubleshooting",
        "alert-circle",
        "Sorun giderme: port, cihaz, bellek ve ağ hataları",
        "Troubleshooting: port, device, memory and network failures",
        [
          p(
            `En sık görülen sorun 8123 portunun dinlenmemesi veya başka bir servisin bu portu kullanmasıdır. ss -tulpn komutuyla portu hangi sürecin tuttuğunu kontrol edin. USB cihazı görünmüyorsa önce lsusb ve ls -l /dev/serial/by-id çıktısına bakın, ardından konteynerin devices listesinde doğru yolu olduğundan emin olun. Bellek yetersizliğinde Home Assistant yavaşlar veya çöker; free -h ve dmesg çıktısında OOM killer kaydı olup olmadığını kontrol edin.`,
            `The most common problem is port 8123 not listening or another service using it. Check which process owns the port with ss -tulpn. If a USB device is not visible, first inspect lsusb and ls -l /dev/serial/by-id and then confirm the container devices list contains the right path. With insufficient memory Home Assistant slows down or crashes; check free -h and look for OOM killer entries in dmesg.`
          ),
          table(
            ["Belirti", "Olası neden", "Çözüm"],
            ["Symptom", "Likely cause", "Fix"],
            [
              ["8123 açılmıyor", "Port çakışması veya konteyner çalışmıyor", "ss -tulpn, docker compose ps, loglar"],
              ["Cihazlar bulunamıyor", "Host ağ yok veya mDNS engelli", "network_mode host ve ağ ayarlarını doğrulayın"],
              ["USB çubuk yok", "Yanlış aygıt yolu veya izin", "by-id yolunu bağlayın, dialout grubunu kontrol edin"],
              ["Yavaşlık ve çökme", "RAM yetersiz veya veritabanı şişmiş", "Bellek artırın, recorder ayarlarını sınırlayın"],
              ["Yedek geri yüklenmiyor", "Sürüm uyumsuzluğu veya bozuk arşiv", "Aynı sürümde deneyin, arşiv bütünlüğünü kontrol edin"],
              ["Uzaktan erişim reddediliyor", "Ters vekil başlıkları veya güvenlik duvarı", "trusted_proxies, ufw ve Caddy loglarını kontrol edin"]
            ],
            [
              ["8123 not reachable", "Port conflict or container not running", "ss -tulpn, docker compose ps, logs"],
              ["Devices not discovered", "No host network or mDNS blocked", "Verify network_mode host and network settings"],
              ["USB stick missing", "Wrong device path or permission", "Bind the by-id path, check dialout group"],
              ["Slowness and crashes", "Insufficient RAM or bloated database", "Increase memory, limit recorder settings"],
              ["Backup restore fails", "Version mismatch or corrupt archive", "Try on the same version, check archive integrity"],
              ["Remote access denied", "Proxy headers or firewall", "Check trusted_proxies, ufw and Caddy logs"]
            ]
          ),
          code(
            "Konteyner ve ağ tanılama",
            "Container and network diagnostics",
            `docker compose ps
docker compose logs --tail=200 homeassistant
docker stats --no-stream
ss -tulpn | grep 8123
ls -l /dev/serial/by-id/
dmesg --ctime | grep -i -E 'oom|usb|tty' | tail -n 40
journalctl -u docker --no-pager -n 50`,
            "Bu çıktılar konteynerin çalışıp çalışmadığını, portu kimin dinlediğini ve çekirdek düzeyinde USB ya da bellek hatası olup olmadığını gösterir. Home Assistant günlüklerinde hassas bilgiler bulunabileceğinden günlük dosyalarını paylaşırken token ve parola satırlarını temizleyin.",
            "These outputs show whether the container is running, who is listening on the port and whether there are USB or memory errors at the kernel level. Because Home Assistant logs can contain sensitive information, remove token and password lines before sharing log files."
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
            ["Eski bilgisayarın 64 bit, yeterli RAM ve SSD ile çalıştığını doğruladım", "I verified the old computer is 64-bit and has enough RAM and an SSD"],
            ["Sunucuya uzun destekli Linux kurup SSH ve güncellemeleri etkinleştirdim", "I installed a long-support Linux and enabled SSH and updates"],
            ["Sunucuya sabit IP veya DHCP rezervasyonu tanımladım", "I assigned a static IP or DHCP reservation to the server"],
            ["Docker Compose veya Podman Quadlet ile Home Assistant'ı başlattım", "I started Home Assistant with Docker Compose or Podman Quadlet"],
            ["Yapılandırma dizinini konteyner dışında tutup yedekledim", "I kept the configuration directory outside the container and backed it up"],
            ["İlk kullanıcı hesabını güçlü parola ve iki adımlı doğrulama ile korudum", "I protected the initial user account with a strong password and two-factor authentication"],
            ["Kullanacağım cihaz entegrasyonlarını tek tek test ettim", "I tested the device integrations I plan to use one by one"],
            ["Uzaktan erişimi VPN veya güvenli ters vekil ile sınırladım", "I restricted remote access with a VPN or secure reverse proxy"],
            ["Yedekten geri yüklemeyi deneme dizininde test ettim", "I tested restoring the backup in a temporary directory"],
            ["Güncelleme, geri dönüş ve sorun giderme adımlarını belgeledim", "I documented update, rollback and troubleshooting steps"]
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
            `Aşağıdaki iki ana video konuyu iki dilde ele alır: ilki İngilizce olarak Docker ve Home Assistant Container kurulumunu adım adım gösterir; ikincisi Türkçe olarak PC üzerinde Home Assistant kurulumunu ayrıntılı anlatır. Ek videolar İngilizce olarak Docker Compose dosyasıyla Home Assistant kurulumunu, Türkçe olarak Home Assistant'ın ne olduğunu ve kurulum yaklaşımını ele alır.`,
            `The two main videos cover the topic in two languages: the first demonstrates installing Docker and the Home Assistant Container step by step in English; the second explains Home Assistant installation on a PC in detail in Turkish. The extras show a Home Assistant Docker Compose install in English and discuss what Home Assistant is and how to approach installation in Turkish.`
          ),
          videos("", "", "", "", [
            video(
              "S-itdbqwj4I",
              "Installing Docker and Home Assistant Container",
              "Installing Docker and Home Assistant Container",
              "Home Automation Guy (İngilizce)",
              "Home Automation Guy (English)",
              "Eski bir Linux bilgisayarda Docker Engine, Compose ve Home Assistant Container kurulumunu uçtan uca gösterir.",
              "Shows installing Docker Engine, Compose and the Home Assistant Container end to end on an old Linux computer."
            ),
            video(
              "eb3rHIWT-kc",
              "PC üzerine Home assistant kurulumu detaylı anlatım",
              "PC üzerine Home assistant kurulumu detaylı anlatım",
              "Gökhan'la teknoloji (Türkçe)",
              "Gökhan'la teknoloji (Turkish)",
              "Home Assistant'ın bir PC üzerinde nasıl kurulup ilk yapılandırmasının yapıldığını Türkçe olarak ayrıntılı anlatır.",
              "Explains in Turkish, in detail, how to install Home Assistant on a PC and complete the initial configuration."
            )
          ]),
          videos(
            "Ek videolar",
            "Extra videos",
            `İki ek kaynak: ilki İngilizce olarak Docker Compose ile Home Assistant kurulumunu adım adım gösterir; ikincisi Türkçe olarak Home Assistant'ın amacını ve kurulum seçeneklerini anlatır.`,
            `Two extras: the first shows a step-by-step Home Assistant Docker Compose install in English; the second explains the purpose of Home Assistant and its installation options in Turkish.`,
            [
              video(
                "uih14tSnw-g",
                "Home Assistant Docker Compose Install (Step by Step)",
                "Home Assistant Docker Compose Install (Step by Step)",
                "Dmitry Lambert (İngilizce)",
                "Dmitry Lambert (English)",
                "Ubuntu veya Debian üzerinde resmî Home Assistant imajını Compose ile çalıştırmayı ve ilk açılışı anlatır.",
                "Explains running the official Home Assistant image with Compose on Ubuntu or Debian and completing the first launch."
              ),
              video(
                "pdBY99sAUIw",
                "Hata yapma akıllı eve buradan başla! Home Assistant nedir? Home Assistant kurulumu nasıl?",
                "Hata yapma akıllı eve buradan başla! Home Assistant nedir? Home Assistant kurulumu nasıl?",
                "povodu (Türkçe)",
                "povodu (Turkish)",
                "Home Assistant'ın ne işe yaradığını, hangi kurulum yöntemlerinin bulunduğunu ve başlangıç için nelere dikkat edilmesi gerektiğini Türkçe anlatır.",
                "Explains in Turkish what Home Assistant does, which installation methods exist and what to watch out for when starting."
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
            `Aşağıdaki sekiz resmî kaynak Home Assistant kurulum yöntemleri, Docker ve Podman dağıtımı, MQTT, ESPHome ve güvenli erişim konularında birincil başvuru noktalarıdır. Sürüm farklarını ve cihazunuza özel ayrıntıları kendi ortamınızda doğrulayın.`,
            `The eight official resources below are primary references for Home Assistant installation methods, Docker and Podman deployment, MQTT, ESPHome and secure access. Verify version differences and device-specific details in your own environment.`
          ),
          links("", "", [
            ext("https://www.home-assistant.io/installation/", "Home Assistant Installation", "Resmî kurulum yöntemleri karşılaştırması ve başlangıç rehberi.", "Official comparison of installation methods and getting started guide."),
            ext("https://www.home-assistant.io/installation/linux/", "Home Assistant on Linux", "Linux üzerinde Container ve diğer kurulum seçenekleri.", "Container and other installation options on Linux."),
            ext("https://www.home-assistant.io/docs/installation/container/", "Home Assistant Container Docs", "Container kurulumunun gereksinimleri ve sınırlamaları.", "Requirements and limitations of the Container installation."),
            ext("https://docs.docker.com/engine/install/", "Docker Engine Installation", "Dağıtıma göre resmî Docker Engine kurulum adımları.", "Official Docker Engine installation steps by distribution."),
            ext("https://docs.podman.io/en/latest/markdown/podman-systemd.unit.5.html", "Podman Quadlet", "Podman konteynerlerini systemd birimlerine dönüştürme belgeleri.", "Documentation for turning Podman containers into systemd units."),
            ext("https://www.home-assistant.io/integrations/mqtt/", "Home Assistant MQTT", "MQTT entegrasyonu, broker bağlantısı ve keşif ayarları.", "MQTT integration, broker connection and discovery settings."),
            ext("https://esphome.io/", "ESPHome", "ESP32 ve ESP8266 cihazlarını yerel olarak yönetme belgeleri.", "Documentation for managing ESP32 and ESP8266 devices locally."),
            ext("https://caddyserver.com/docs/", "Caddy Documentation", "Otomatik HTTPS ve ters vekil yapılandırması için resmî belgeler.", "Official documentation for automatic HTTPS and reverse proxy configuration.")
          ])
        ]
      )
    ]
  };

  LP.data.addArticles([guideHomeAssistant]);

})();
