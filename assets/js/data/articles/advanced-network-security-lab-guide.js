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

  var guideNetworkLab = {
    id: "advanced-network-security-lab-guide",
    category: "network-server",
    order: 8.5,
    icon: "network",
    tone: "teal",
    published: "2026-12-27",
    updated: "2026-12-27",
    readingTime: 78,
    level: L("İleri", "Advanced"),
    title: L(
      "İleri Ağ Güvenliği ve Segmentasyon Laboratuvarı: Proxmox, OPNsense, VLAN, IDS/IPS ve Zero Trust",
      "Advanced Network Security and Segmentation Lab: Proxmox, OPNsense, VLAN, IDS/IPS and Zero Trust"
    ),
    summary: L(
      "Kendi donanımınızda gerçek bir savunma laboratuvarı kurun: Proxmox sanallaştırma, OPNsense güvenlik duvarı, VLAN segmentasyonu, yönetilen switch ve erişim noktası yapılandırması, Suricata/Zeek ile IDS/IPS, WireGuard/Tailscale ile Zero Trust erişim, izole servis ağları, DNS filtreleme, izleme, yedekleme, sıkılaştırma ve yetkili saldırı-savunma alıştırmaları.",
      "Build a real defensive lab on your own hardware: Proxmox virtualisation, the OPNsense firewall, VLAN segmentation, managed switch and access-point configuration, IDS/IPS with Suricata/Zeek, Zero Trust access with WireGuard/Tailscale, isolated service networks, DNS filtering, monitoring, backup, hardening and authorised attack-and-defence exercises."
    ),
    highlights: L(
      [
        "Proxmox, OPNsense, yönetilen switch ve AP ile gerçekçi ağ topolojisi",
        "VLAN planı, güvenlik duvarı kural matrisi ve inter-VLAN yönlendirme",
        "Suricata IDS/IPS, Zeek ve merkezi günlükleme ile görünürlük",
        "WireGuard/Tailscale, Zero Trust ilkeleri ve en az ayrıcalık erişimi",
        "İzole servis ağı, yedekleme, sertleştirme, saldırı-savunma testleri"
      ],
      [
        "A realistic network topology with Proxmox, OPNsense, a managed switch and an AP",
        "VLAN plan, firewall rule matrix and inter-VLAN routing",
        "Visibility with Suricata IDS/IPS, Zeek and centralised logging",
        "WireGuard/Tailscale, Zero Trust principles and least-privilege access",
        "Isolated service network, backup, hardening and attack-defence tests"
      ]
    ),
    tags: L(
      ["Proxmox", "OPNsense", "VLAN", "Segmentasyon", "Suricata", "Zeek", "Zero Trust", "WireGuard", "Ağ güvenliği"],
      ["Proxmox", "OPNsense", "VLAN", "Segmentation", "Suricata", "Zeek", "Zero Trust", "WireGuard", "Network security"]
    ),
    sections: [
      section(
        "scope",
        "circle-help",
        "Bu laboratuvar ne kurar, neden gerekli ve yasal sınırı nedir?",
        "What this lab builds, why it matters and where the legal line is",
        [
          p(
            `Düz (flat) bir ev veya ofis ağında telefon, akıllı priz, NAS, oyuncu bilgisayarı, misafir Wi-Fi'si ve yönetim arayüzleri aynı yayın alanını paylaşır. Bir IoT cihazı ele geçirildiğinde saldırgan aynı ağdaki diğer cihazları doğrudan görebilir, tarayabilir ve yatay hareket edebilir. Segmentasyon, ağı mantıksal bölümlere ayırıp bölümler arasındaki trafiği güvenlik duvarından geçirmeye zorlar; Zero Trust ise “iç ağdaysa güvenilirdir” varsayımını kaldırıp her erişimi kimlik, cihaz ve politika ile doğrular.`,
            `In a flat home or office network, phones, smart plugs, a NAS, a gaming PC, guest Wi-Fi and management interfaces share one broadcast domain. If an IoT device is compromised, an attacker can directly see, scan and move laterally to other devices on the same network. Segmentation splits the network into logical zones and forces traffic between them through a firewall; Zero Trust removes the assumption that “inside the network means trusted” and verifies every access by identity, device and policy.`
          ),
          p(
            `Bu rehber, tek bir fiziksel makinede veya küçük bir mini PC üzerinde Proxmox VE, sanal OPNsense güvenlik duvarı, VLAN destekli yönetilen switch, VLAN yayan bir erişim noktası ve izole test makinelerinden oluşan bir laboratuvar kurar. Amaç yalnızca komut ezberletmek değil; bir paketin VLAN etiketinden geçerek güvenlik duvarı kuralına, IDS imzasına, günlüğe ve alarm zincirine kadar izini sürebilmektir.`,
            `This guide builds a lab on a single physical machine or small mini PC consisting of Proxmox VE, a virtual OPNsense firewall, a VLAN-capable managed switch, an access point that trunks VLANs and isolated test machines. The goal is not memorising commands but tracing a packet from its VLAN tag through the firewall rule, IDS signature, log and alert chain.`
          ),
          p(
            `Hedef kitle ağ ve Linux temellerini bilen, sanallaştırma ve güvenlik duvarı deneyimi olan orta-ileri seviye bir okuyucudur. Daha önce ev sunucusu, Linux güvenlik duvarı veya ağ pentest temelleri rehberlerini okuduysanız bu laboratuvar onların bir üst seviyesidir. Yalnızca kendi donanımınızda, kendi ağınızda ve izinli olduğunuz kapsamda çalışın; komşu ağlara, okul/iş ağlarına veya başkasının Wi-Fi'sine dokunmayın.`,
            `The target reader is an intermediate-to-advanced user who knows networking and Linux basics and has some virtualisation and firewall experience. If you have read the home server, Linux firewall or network pentest basics guides, this lab is their next level. Work only on your own hardware, your own network and within a scope you are authorised for; do not touch neighbours' networks, school/work networks or anyone else's Wi-Fi.`
          ),
          callout(
            "warn",
            "Kendi ağınızı kilitleyebilirsiniz",
            "You can lock yourself out of your own network",
            `VLAN veya güvenlik duvarı kuralını yanlış yapılandırmak yönetim erişimini kesebilir. İlk denemeleri fiziksel klavye/monitör erişimi olan bir cihazda yapın, her değişiklikten önce OPNsense yapılandırmasını dışa aktarın ve ev ağınızı bu laboratuvardan ayrı tutun.`,
            `Misconfiguring a VLAN or firewall rule can cut off management access. Do your first experiments on a device with physical keyboard/monitor access, export the OPNsense configuration before every change and keep your home network separate from this lab.`
          ),
          links("Sitedeki ilgili rehberler", "Related guides on the site", [
            pageLink(
              "article",
              "build-your-own-home-server",
              "Kendi ev sunucunu kur",
              "Build your own home server",
              "Proxmox veya Raspberry Pi üzerinde Docker, Pi-hole ve servis yönetimi temelleri.",
              "Docker, Pi-hole and service management basics on Proxmox or a Raspberry Pi."
            ),
            pageLink(
              "article",
              "network-security-and-pentest-basics",
              "Ağ güvenliği ve pentest temelleri",
              "Network security and pentest basics",
              "Yetkili test kapsamı, Nmap, Wireshark ve savunma tarafı.",
              "Authorised test scope, Nmap, Wireshark and the defensive side."
            ),
            pageLink(
              "article",
              "linux-firewall-and-networking-basics",
              "Linux güvenlik duvarı ve ağ temelleri",
              "Linux firewall and networking basics",
              "TCP/IP, yönlendirme, DNS, nftables ve UFW komutları.",
              "TCP/IP, routing, DNS, nftables and UFW commands."
            ),
            pageLink(
              "article",
              "digital-forensics-incident-response-guide",
              "Dijital adli inceleme ve olay müdahalesi",
              "Digital forensics and incident response",
              "Bu laboratuvarda hazırladığınız günlükleri ve PCAP dosyalarını incelemek için.",
              "For examining the logs and PCAP files you produced in this lab."
            )
          ])
        ]
      ),
      section(
        "topology",
        "layers",
        "Topoloji ve IP/VLAN planı: kabloya dokunmadan önce kağıt üzerinde tasarlayın",
        "Topology and IP/VLAN plan: design on paper before touching a cable",
        [
          p(
            `Sağlam bir laboratuvar, cihaz satın almadan önce çizilen bir planla başlar. Aşağıdaki tasarım tek bir Proxmox sunucusu, tek bir OPNsense sanal makinesi, VLAN destekli bir yönetilen switch ve VLAN yayabilen bir erişim noktası varsayar. Fiziksel WAN, mevcut modeminizin LAN'ından gelen ayrı bir ağ (örneğin 192.168.1.0/24 üzerinde 192.168.1.200/29) olabilir; laboratuvar ağı bu WAN'ın arkasında kendi özel adres aralıklarını kullanır.`,
            `A solid lab starts with a plan drawn before buying hardware. The design below assumes one Proxmox server, one virtual OPNsense machine, a VLAN-capable managed switch and an access point that can trunk VLANs. The physical WAN can be a separate segment from your existing modem's LAN (for example 192.168.1.200/29 on 192.168.1.0/24); the lab network uses its own private ranges behind that WAN.`
          ),
          table(
            ["VLAN", "Amaç", "Alt ağ", "DHCP aralığı", "Güven seviyesi"],
            ["VLAN", "Purpose", "Subnet", "DHCP range", "Trust level"],
            [
              ["10", "Yönetim (Proxmox, OPNsense, switch, AP)", "10.10.10.0/24", "10.10.10.100-199 (veya statik)", "En yüksek; yalnızca yönetim"],
              ["20", "Güvenilen kullanıcı cihazları (laptop, telefon)", "10.20.20.0/24", "10.20.20.100-249", "Yüksek; kısıtlı çıkış"],
              ["30", "IoT ve akıllı ev cihazları", "10.30.30.0/24", "10.30.30.100-249", "Düşük; internet + seçili hedefler"],
              ["40", "Misafir Wi-Fi", "10.40.40.0/24", "10.40.40.100-249", "Düşük; yalnızca internet"],
              ["50", "Sunucular / DMZ (web, DNS, dosya)", "10.50.50.0/24", "Statik", "Orta; yalnızca gerekli portlar"],
              ["60", "Güvenlik test laboratuvarı (Kali, zafiyetli VM'ler)", "10.60.60.0/24", "10.60.60.100-249", "Düşük; dışarıya sınırlı"],
              ["70", "Yedek ve izleme (PBS, log sunucusu)", "10.70.70.0/24", "Statik", "Yüksek; yalnızca çekirdek"],
              ["99", "WAN / yukarı bağlantı", "192.168.1.200/29 (örnek)", "Yok", "Güvenilmez"]
            ],
            [
              ["10", "Management (Proxmox, OPNsense, switch, AP)", "10.10.10.0/24", "10.10.10.100-199 (or static)", "Highest; management only"],
              ["20", "Trusted user devices (laptop, phone)", "10.20.20.0/24", "10.20.20.100-249", "High; restricted egress"],
              ["30", "IoT and smart-home devices", "10.30.30.0/24", "10.30.30.100-249", "Low; Internet + selected targets"],
              ["40", "Guest Wi-Fi", "10.40.40.0/24", "10.40.40.100-249", "Low; Internet only"],
              ["50", "Servers / DMZ (web, DNS, file)", "10.50.50.0/24", "Static", "Medium; only required ports"],
              ["60", "Security test lab (Kali, vulnerable VMs)", "10.60.60.0/24", "10.60.60.100-249", "Low; limited egress"],
              ["70", "Backup and monitoring (PBS, log server)", "10.70.70.0/24", "Static", "High; core only"],
              ["99", "WAN / uplink", "192.168.1.200/29 (example)", "None", "Untrusted"]
            ]
          ),
          p(
            `IP planında yönetim arayüzlerini DHCP ile değil statik olarak veya DHCP rezervasyonuyla verin. Her VLAN'ın ağ geçidi OPNsense üzerindeki ilgili arayüz olur (.1 veya .254). Proxmox host'unun yönetim adresi, switch'in yönetim adresi ve AP'nin yönetim adresi VLAN 10'da olmalı; günlük kullanıcı cihazları VLAN 20'de yaşamalı ve VLAN 10'a yalnızca yönetim portları açık olmalıdır.`,
            `Assign management interfaces statically or via DHCP reservations, not from the general pool. Each VLAN's gateway is the corresponding OPNsense interface (.1 or .254). The Proxmox host's management address, the switch management address and the AP management address belong in VLAN 10; daily user devices live in VLAN 20 and only management ports are allowed into VLAN 10.`
          ),
          table(
            ["Kaynak → Hedef", "20 Güvenilen", "30 IoT", "40 Misafir", "50 Sunucu", "60 Test", "10 Yönetim", "İnternet"],
            ["Source → Destination", "20 Trusted", "30 IoT", "40 Guest", "50 Server", "60 Test", "10 Management", "Internet"],
            [
              ["20 Güvenilen", "Tam", "Sadece gerekli", "Hayır", "Gerekli portlar", "Yetkili testte", "HTTPS/SSH yönetim", "Evet"],
              ["30 IoT", "Hayır", "Aynı VLAN içi sınırlı", "Hayır", "Sadece MQTT/NTP/DNS", "Hayır", "Hayır", "Gerekli alan adları"],
              ["40 Misafir", "Hayır", "Hayır", "Client isolation", "Hayır", "Hayır", "Hayır", "Evet (DNS dahil)"],
              ["50 Sunucu", "Yanıt trafiği", "Sadece yanıt", "Hayır", "Aynı VLAN'da kural", "Hayır", "Sadece yönetim", "Güncellemeler / gerekli"],
              ["60 Test", "Yetkili testte", "Yetkili testte", "Hayır", "Yetkili testte", "İzole", "Hayır", "Sadece paketler"],
              ["10 Yönetim", "Yönetim portları", "Hayır", "Hayır", "Yönetim portları", "Hayır", "Tam", "Güncellemeler"],
              ["İnternet", "Yalnızca yanıt", "Yalnızca yanıt", "Yanıt", "Yayınlanan servisler", "Hayır", "Hayır (VPN ile)", "—"]
            ],
            [
              ["20 Trusted", "Full", "Only required", "No", "Required ports", "In authorised tests", "HTTPS/SSH management", "Yes"],
              ["30 IoT", "No", "Limited within VLAN", "No", "Only MQTT/NTP/DNS", "No", "No", "Required domains"],
              ["40 Guest", "No", "No", "Client isolation", "No", "No", "No", "Yes (including DNS)"],
              ["50 Server", "Return traffic", "Replies only", "No", "Rule within VLAN", "No", "Management only", "Updates / required"],
              ["60 Test", "In authorised tests", "In authorised tests", "No", "In authorised tests", "Isolated", "No", "Packages only"],
              ["10 Management", "Management ports", "No", "No", "Management ports", "No", "Full", "Updates"],
              ["Internet", "Replies only", "Replies only", "Replies", "Published services", "No", "No (via VPN)", "—"]
            ]
          ),
          callout(
            "tip",
            "Önce virtual laboratuvarla başlayın",
            "Start with a virtual lab",
            `Fiziksel switch ve AP almadan önce Proxmox üzerinde yalnızca sanal ağlarla (Linux bridge + VLAN tag) OPNsense, bir istemci VM'i ve bir test VM'i kurup kural matrisini deneyebilirsiniz. Fiziksel donanımı sonra eklemek öğrenmeyi hızlandırır ve bütçeyi korur.`,
            `Before buying a physical switch and AP, you can build OPNsense, a client VM and a test VM on Proxmox using only virtual networks (Linux bridge + VLAN tag) and test the rule matrix. Adding physical hardware later speeds up learning and saves budget.`
          )
        ]
      ),
      section(
        "hardware",
        "hard-drive",
        "Donanım ve fiziksel katman: Proxmox, switch ve erişim noktası",
        "Hardware and physical layer: Proxmox, switch and access point",
        [
          p(
            `Bu laboratuvar için minimum donanım: 4 çekirdekli bir işlemci, 16 GB RAM (32 GB daha rahat), iki Ethernet portu olan bir mini PC veya eski masaüstü, 256 GB SSD, VLAN destekli yönetilen switch (802.1Q, trunk, access port, PVID) ve VLAN yayan bir erişim noktasıdır. Tek Ethernet portlu bir makinede OPNsense'i router-on-a-stick olarak çalıştırabilirsiniz; ancak iki port (WAN + trunk/LAN) hem daha anlaşılır hem daha güvenlidir.`,
            `Minimum hardware for this lab: a 4-core CPU, 16 GB RAM (32 GB is more comfortable), a mini PC or old desktop with two Ethernet ports, a 256 GB SSD, a VLAN-capable managed switch (802.1Q, trunk, access port, PVID) and an access point that trunks VLANs. On a machine with one Ethernet port you can run OPNsense as router-on-a-stick, but two ports (WAN + trunk/LAN) are clearer and safer.`
          ),
          p(
            `Switch ve AP'de port tanımları şöyle olmalıdır: OPNsense'in LAN/trunk portu switch'te tagged (trunk) port olarak VLAN 10, 20, 30, 40, 50, 60, 70'i taşır; AP portu da tagged trunk'tur ve AP her SSID'yi bir VLAN'a eşler (örneğin Trusted → 20, IoT → 30, Guest → 40). Son kullanıcı bilgisayarı bağlanan port access port olarak VLAN 20'ye, yazıcı veya test cihazı VLAN 60'a atanır. Kullanılmayan portlar kapatılır veya erişilemeyen bir VLAN'a alınır.`,
            `Switch and AP port definitions should be: the OPNsense LAN/trunk port is a tagged (trunk) port carrying VLANs 10, 20, 30, 40, 50, 60 and 70; the AP port is also a tagged trunk and the AP maps each SSID to a VLAN (for example Trusted → 20, IoT → 30, Guest → 40). An end-user computer port is an access port in VLAN 20; a printer or test machine goes to VLAN 60. Unused ports are disabled or placed in an unusable VLAN.`
          ),
          code(
            "Proxmox: VLAN etiketli köprü ve sanal makine ağ arayüzü",
            "Proxmox: VLAN-tagged bridge and virtual machine network interface",
            `# /etc/network/interfaces on the Proxmox host (example with two physical NICs)
# eno1 = WAN/uplink, eno2 = trunk to the managed switch
auto lo
iface lo inet loopback

auto eno1
iface eno1 inet manual

auto eno2
iface eno2 inet manual

# Management bridge uses VLAN 10 on the trunk port
auto vmbr0.10
iface vmbr0.10 inet static
    address 10.10.10.2/24
    gateway 10.10.10.1
    bridge-ports eno2
    bridge-stp off
    bridge-fd 0
    bridge-vlan-aware yes
    bridge-vids 10 20 30 40 50 60 70

# Trunk bridge for VMs and the OPNsense LAN side (no host IP)
auto vmbr1
iface vmbr1 inet manual
    bridge-ports eno2
    bridge-stp off
    bridge-fd 0
    bridge-vlan-aware yes
    bridge-vids 10 20 30 40 50 60 70

# Apply carefully over the Proxmox console (not SSH) to avoid lockout
ifreload -a
ip -br link show type bridge
bridge vlan show

# Attach a VM NIC to VLAN 50 (tag=50) on the VLAN-aware bridge
qm set 200 --net0 virtio=AA:BB:CC:DD:EE:FF,bridge=vmbr1,tag=50,firewall=1`,
            `Köprü adlarını ve fiziksel arayüz isimlerini kendi sisteminizde ip link ile doğrulayın. Bu değişikliği SSH üzerinden yaparken bağlantınız kesilebilir; fiziksel konsol veya Proxmox web konsolu kullanın.`,
            `Verify bridge names and physical interface names with ip link on your system. Applying this over SSH can cut your connection; use the physical console or the Proxmox web console.`
          ),
          p(
            `Yönetilen switch'te trunk portunda 'native VLAN' olarak VLAN 1 bırakmayın; kullanılmayan bir VLAN'ı (örneğin 999) native olarak atayın ve PVID'yi buna göre ayarlayın. Böylece etiketsiz çerçeveler yönetim VLAN'ına sızmaz. Erişim noktasında misafir ağı için istemci izolasyonu (client isolation) açın, yönetim arayüzünü ayrı bir yönetim SSID'sinden veya VLAN'dan yönetin ve AP yönetim parolasını varsayılan bırakmayın.`,
            `On the managed switch do not leave VLAN 1 as the native VLAN on trunk ports; assign an unused VLAN (for example 999) as native and set PVID accordingly so untagged frames cannot leak into the management VLAN. On the access point enable client isolation for the guest network, manage the AP from a separate management SSID or VLAN and never leave the default admin password.`
          ),
          callout(
            "warn",
            "VLAN tek başına güvenlik duvarı değildir",
            "A VLAN is not a firewall",
            `Aynı VLAN içindeki cihazlar switch üzerinden birbirleriyle konuşabilir. Segmentasyonun güvenlik değeri, VLAN'lar arası trafiğin yönetilen bir güvenlik duvarından geçmesinden ve aynı VLAN içinde de host firewall/istemci izolasyonu uygulanmasından gelir. VLAN hopping saldırılarına karşı trunk portlarını fiziksel olarak koruyun ve DTP gibi otomatik trunk protokollerini kapatın.`,
            `Devices in the same VLAN can still talk to each other through the switch. Segmentation's security value comes from inter-VLAN traffic passing through a managed firewall and from host firewalls/client isolation within the same VLAN. Protect trunk ports physically against VLAN hopping and disable automatic trunk protocols such as DTP.`
          )
        ]
      ),
      section(
        "proxmox",
        "server",
        "Proxmox VE: sanallaştırma, sanal ağlar, yedekleme ve erişim",
        "Proxmox VE: virtualisation, virtual networks, backup and access",
        [
          p(
            `Proxmox VE, KVM sanal makineleri ve LXC konteynerlerini yöneten açık kaynaklı bir sanallaştırma platformudur. Kurulumdan sonra web arayüzü 8006 portunda çalışır; bu arayüze yalnızca VLAN 10'dan veya VPN üzerinden erişin, WAN'a açmayın. Kurumsal depoyu etkinleştirmek veya topluluk deposunu kullanmak sürüm tercihinize bağlıdır; güncellemeleri test ettikten sonra uygulayın.`,
            `Proxmox VE is an open-source virtualisation platform for KVM virtual machines and LXC containers. After installation its web UI listens on port 8006; reach it only from VLAN 10 or over a VPN, never expose it to the WAN. Enabling the enterprise repository or using the community repository is your version choice; apply updates after testing.`
          ),
          code(
            "Proxmox: kullanıcı, API anahtarı, depolama ve yedekleme iskeleti",
            "Proxmox: users, API token, storage and backup skeleton",
            `# Inspect bridge VLAN configuration and VM list from the host shell
pveversion
bridge vlan show
qm list

# Create a dedicated automation user and API token (least privilege)
pveum user add automation@pve --comment "Lab automation"
pveum role add LabVMOperator -privs "VM.Audit VM.PowerMgmt VM.Console"
pveum acl modify /vms --users automation@pve --roles LabVMOperator
pveum user token add automation@pve lab-token --privsep 1

# Example: create an Ubuntu test VM with cloud-init on VLAN 60
qm create 601 --name seclab-ubuntu --memory 2048 --cores 2 \\
  --net0 virtio,bridge=vmbr1,tag=60,firewall=1 \\
  --scsihw virtio-scsi-pci --scsi0 local-lvm:32 \\
  --ide2 local:iso/ubuntu-24.04-live-server-amd64.iso,media=cdrom \\
  --boot order=scsi0 --agent enabled=1
qm start 601

# Schedule weekly backups to a separate PBS or NFS target
# (configure the storage first in Datacenter > Storage, then:)
pvesh create /cluster/backup --vmid 601 --storage backup-store \\
  --schedule "sun 03:00" --mode snapshot --compress zstd --prune-backups keep-last=4

# Verify tasks and logs
journalctl -u pveproxy --no-pager -n 50`,
            `API anahtarını ve otomasyon kullanıcısını yalnızca gerekli yetkilerle oluşturun; root@pam parolasını günlük kullanmayın. Yedekleri Proxmox host'un aynı diskinde tutmak yeterli değildir; ayrı bir NAS/PBS veya çevrimdışı hedef kullanın.`,
            `Create API tokens and automation users with only the required privileges; do not use the root@pam password daily. Keeping backups on the same Proxmox host disk is not enough; use a separate NAS/PBS or offline target.`
          ),
          p(
            `Sanal makinelerde VirtIO sürücüleri, QEMU guest agent, cloud-init ve ayrı VLAN etiketi kullanın. Her VM'in nic bileşenine doğru tag'i (10, 20, 30...) verdiğinizden emin olun; etiket yanlışsa VM yanlış VLAN'dan IP alır ve güvenlik duvarı kuralınız beklenmedik şekilde çalışır. Proxmox firewall'unu host seviyesinde ikinci bir katman olarak değerlendirin, ancak asıl segmentasyon politikasını OPNsense'te tutun.`,
            `Use VirtIO drivers, the QEMU guest agent, cloud-init and an explicit VLAN tag on each VM. Verify that every VM NIC carries the correct tag (10, 20, 30...) ; a wrong tag gives the VM an IP from the wrong VLAN and your firewall rule behaves unexpectedly. Treat the Proxmox firewall as a second host-level layer, but keep the main segmentation policy in OPNsense.`
          ),
          links("Proxmox üzerindeki servisler", "Services on Proxmox", [
            pageLink(
              "article",
              "build-your-own-home-server",
              "Ev sunucusu ve Docker servisleri",
              "Home server and Docker services",
              "Nextcloud, Pi-hole, Jellyfin ve yedekleme düzeni.",
              "Nextcloud, Pi-hole, Jellyfin and backup layout."
            ),
            pageLink(
              "article",
              "virtual-machines-kvm-qemu-gpu-passthrough",
              "KVM/QEMU ve sanallaştırma rehberi",
              "KVM/QEMU and virtualisation guide",
              "Ağ köprüleri, depolama, anlık görüntü ve performans ayarları.",
              "Network bridges, storage, snapshots and performance tuning."
            )
          ])
        ]
      ),
      section(
        "opnsense",
        "shield-check",
        "OPNsense kurulumu: arayüzler, DHCP, DNS ve kural temeli",
        "Installing OPNsense: interfaces, DHCP, DNS and rule basics",
        [
          p(
            `OPNsense, FreeBSD tabanlı açık kaynaklı bir güvenlik duvarı ve yönlendiricidir; web arayüzü, Suricata, Zenarmor (ek paket), WireGuard, OpenVPN, Unbound DNS, DHCPv4/v6 ve günlükleme içerir. OPNsense'i Proxmox'ta iki ağ arayüzüyle kurun: WAN (vmbr0 veya yukarı bağlantı) ve LAN/trunk (vmbr1, VLAN'lı). Kurulumdan sonra konsoldan arayüz atamalarını yapın, LAN'a geçici bir IP verin ve web arayüzüne yalnızca LAN/trunk tarafından erişin.`,
            `OPNsense is a FreeBSD-based open-source firewall and router with a web UI, Suricata, Zenarmor (optional package), WireGuard, OpenVPN, Unbound DNS, DHCPv4/v6 and logging. Install OPNsense on Proxmox with two network interfaces: WAN (vmbr0 or the uplink) and LAN/trunk (vmbr1, VLAN-capable). After installation assign interfaces from the console, give LAN a temporary IP and reach the web UI only from the LAN/trunk side.`
          ),
          steps([
            [`Konsolda WAN ve LAN arayüzlerini atayın; VLAN'ları OPNsense içinde 'Interfaces > Other Types > VLAN' altında oluşturup ilgili ebeveyn arayüze bağlayın.`, `Assign WAN and LAN interfaces in the console; create VLANs under Interfaces > Other Types > VLAN and attach them to the correct parent interface.`],
            [`Her VLAN arayüzünü etkinleştirin, statik IPv4 adresi (10.X.0.1/24), ağ geçidi (WAN) ve DNS sunucusunu ayarlayın.`, `Enable each VLAN interface, set a static IPv4 address (10.X.0.1/24), gateway (WAN) and DNS server.`],
            [`Her VLAN için DHCPv4 sunucusunu etkinleştirin; DNS sunucusu olarak OPNsense/Unbound veya Pi-hole adresini verin, statik rezervasyonları ekleyin.`, `Enable DHCPv4 on each VLAN; hand out OPNsense/Unbound or Pi-hole as DNS and add static reservations.`],
            [`Firewall > Rules altında her arayüz için önce 'default deny' mantığını koruyun; yalnızca açıkça gereken pass kurallarını ekleyin.`, `In Firewall > Rules keep default-deny on each interface; add only explicitly required pass rules.`],
            [`System > Settings > Administration bölümünde web arayüzünün yalnızca HTTPS ve VLAN 10'dan erişilebilir olmasını sağlayın, WAN yönetimini kapatın.`, `In System > Settings > Administration make the web UI HTTPS-only and reachable from VLAN 10, and disable WAN management.`],
            [`System > Configuration > Backups bölümünde her değişiklikten sonra yapılandırma yedeğini dışa aktarın veya şifreli bir sunucuya yedekleyin.`, `In System > Configuration > Backups export the configuration after every change or back it up encrypted to a server.`]
          ]),
          code(
            "OPNsense: DHCP, DNS ve güvenlik duvarı kurallarını doğrulama (SSH/konsol)",
            "OPNsense: verifying DHCP, DNS and firewall rules (SSH/console)",
            `# From the OPNsense console or SSH (enable SSH only from VLAN 10)
# Show interface addresses and status
ifconfig -a
netstat -rn

# Check the running pf rules (labels make them readable in the GUI)
pfctl -sr | head -n 80
pfctl -si

# Check DHCP leases and DNS resolver status
grep -E "^lease|^  binding|^  hardware|^  client-hostname" /var/dhcpd/var/db/dhcpd.leases | tail -n 40
unbound-control status

# Test DNS resolution from OPNsense
drill @10.10.10.1 example.com
drill @10.10.10.1 -t TXT o-o.myaddr.l.google.com

# Follow firewall logs live (or use GUI: Firewall > Log Files > Live View)
clog -f /var/log/filter.log | head -n 50`,
            `OPNsense'te her kuralın açıklaması ve etiketi olsun; böylece loglarda 5 numaralı kural yerine "ALLOW-20-TO-50-HTTPS" görürsünüz. Yönetim arayüzüne erişimi yanlışlıkla kapatmamak için değişiklik öncesi yedek alın.`,
            `Give every OPNsense rule a description and label so logs show "ALLOW-20-TO-50-HTTPS" instead of rule number 5. Back up before changes so you do not accidentally lock yourself out of the admin UI.`
          ),
          p(
            `Kural yazarken en az ayrıcalık ilkesini uygulayın: kaynak ve hedef ağları alias (takma ad) olarak tanımlayın, port ve protokolü belirtin, loglamayı açın ve yalnızca gerekli trafiğe izin verin. Örneğin VLAN 30 IoT'den yalnızca VLAN 50'deki MQTT sunucusunun 8883/TLS portuna izin verin; DNS için OPNsense/Pi-hole dışındaki DNS çıkışını engelleyin. Kural sırası yukarıdan aşağıya değerlendirilir; ilk eşleşen kural kazanır.`,
            `Apply least privilege when writing rules: define source and destination networks as aliases, specify port and protocol, enable logging and allow only required traffic. For example, allow VLAN 30 IoT to reach only the MQTT server on VLAN 50 at 8883/TLS, and block DNS egress to anything except OPNsense/Pi-hole. Rules evaluate top to bottom; the first match wins.`
          ),
          callout(
            "warn",
            "Yanlış kural tüm ağı erişilemez yapar",
            "A wrong rule makes the whole network unreachable",
            `OPNsense'te 'LAN' arayüzünden gelen kurallar o arayüzün ağını temsil eder; VLAN arayüzleri için ayrı sekmede kural yazılır. Yeni bir VLAN'a hiç kural yazmazsanız varsayılan olarak bloklanır. Önce gerekli DHCP/DNS/İnternet çıkışını test edin, sonra segmentler arası erişimi açın.`,
            `In OPNsense rules on the LAN interface apply to that interface's network; rules for VLAN interfaces go on their own tabs. A new VLAN with no rules is blocked by default. Test DHCP/DNS/Internet egress first, then open inter-segment access.`
          )
        ]
      ),
      section(
        "vlan",
        "layers",
        "VLAN, trunk ve inter-VLAN yönlendirme: paketin etiketini takip etmek",
        "VLAN, trunk and inter-VLAN routing: following the packet tag",
        [
          p(
            `802.1Q standardı Ethernet çerçevesine 12 bitlik bir VLAN kimliği ekler. Access port, tek bir VLAN'a ait etiketsiz çerçeveleri son kullanıcı cihazına iletir; trunk port ise birden fazla VLAN'ı etiketli olarak taşır. Aynı VLAN'daki cihazlar switch üzerinden doğrudan konuşur; farklı VLAN'lardaki cihazların konuşabilmesi için OPNsense üzerindeki ilgili VLAN arayüzleri arasında yönlendirme ve güvenlik duvarı kuralı gerekir.`,
            `The 802.1Q standard adds a 12-bit VLAN ID to an Ethernet frame. An access port delivers untagged frames for a single VLAN to an end device; a trunk port carries several VLANs with tags. Devices in the same VLAN communicate directly through the switch; devices in different VLANs need routing between OPNsense's VLAN interfaces and a firewall rule.`
          ),
          table(
            ["Kavram", "Anlamı", "Pratik sonuç"],
            ["Concept", "Meaning", "Practical result"],
            [
              ["VLAN ID", "12 bit, 1-4094 arası mantıksal ağ kimliği", "Aynı fiziksel switch'te yüzlerce izole ağ"],
              ["Access port", "Tek VLAN, etiketsiz çerçeve", "Bilgisayar, yazıcı, kamera bağlantısı"],
              ["Trunk port", "Birden fazla VLAN, etiketli çerçeve", "OPNsense, switch-switch, switch-AP bağlantısı"],
              ["PVID / native VLAN", "Etiketsiz çerçevenin atandığı VLAN", "Trunk'ta kullanılmayan VLAN seçin; VLAN 1'e bırakmayın"],
              ["Router-on-a-stick", "Tek trunk üzerinden VLAN'lar arası yönlendirme", "Tek NIC'li OPNsense kurulumu; bant genişliği sınırı"],
              ["Inter-VLAN routing", "VLAN'lar arası paketlerin güvenlik duvarından geçmesi", "Varsayılan olarak blok, istisna olarak izin"]
            ],
            [
              ["VLAN ID", "12-bit logical network ID from 1 to 4094", "Hundreds of isolated networks on one physical switch"],
              ["Access port", "Single VLAN, untagged frames", "PC, printer or camera connection"],
              ["Trunk port", "Multiple VLANs, tagged frames", "OPNsense, switch-to-switch, switch-to-AP links"],
              ["PVID / native VLAN", "VLAN assigned to untagged frames", "Use an unused VLAN on trunks; never leave VLAN 1"],
              ["Router-on-a-stick", "Inter-VLAN routing over one trunk", "Single-NIC OPNsense setup; throughput limit"],
              ["Inter-VLAN routing", "Traffic between VLANs passing the firewall", "Block by default, allow by exception"]
            ]
          ),
          code(
            "VLAN'ları test etme: bağlantı, rota, DNS ve paket izleme",
            "Testing VLANs: connectivity, route, DNS and packet tracing",
            `# From a client in VLAN 20 (10.20.20.0/24)
ip -br addr
ip route
cat /etc/resolv.conf

# Gateway and DNS reachability
ping -c 3 10.20.20.1
ping -c 3 10.30.30.1
traceroute -n 10.50.50.10

# Expected: VLAN 20 -> VLAN 30 blocked by default; VLAN 20 -> Internet works
curl -sS -m 5 https://example.com -o /dev/null -w "%{http_code}\\n"
dig +short example.com
# Test whether non-approved DNS is blocked (should time out or be refused)
dig @8.8.8.8 example.com +time=2 +tries=1

# From OPNsense or a Linux host with tcpdump: watch the ICMP request/response
sudo tcpdump -ni vmbr1 -e -c 10 'icmp or arp'
# -e shows VLAN tags in the Ethernet header

# On the switch (example syntax varies by vendor)
show vlan brief
show interfaces trunk
show mac address-table | include 10:20:20`,
            `Testleri tek tek yapın: önce aynı VLAN içi iletişim, sonra ağ geçidi, sonra dış çıkış, en son segmentler arası erişim. Her adımda hangi kuralın paketi kabul veya reddettiğini OPNsense canlı loglarından doğrulayın.`,
            `Test one thing at a time: first intra-VLAN traffic, then the gateway, then Internet egress and finally inter-segment access. At each step verify in OPNsense live logs which rule accepted or rejected the packet.`
          ),
          callout(
            "warn",
            "Asimetrik yönlendirme ve yanlış VLAN",
            "Asymmetric routing and wrong VLANs",
            `İki arayüz aynı alt ağdaysa veya bir VM yanlış VLAN etiketiyle başka bir segmentten IP alırsa OPNsense stateful güvenlik duvarı paketleri düşürebilir. Her VLAN'ın alt ağı benzersiz olsun, VM etiketlerini ve switch PVID'lerini çapraz kontrol edin.`,
            `If two interfaces share a subnet, or a VM with the wrong VLAN tag gets an IP from another segment, OPNsense's stateful firewall may drop packets. Keep every VLAN subnet unique and cross-check VM tags and switch PVIDs.`
          )
        ]
      ),
      section(
        "zero-trust",
        "lock",
        "Zero Trust ve uzaktan erişim: WireGuard, Tailscale ve en az ayrıcalık",
        "Zero Trust and remote access: WireGuard, Tailscale and least privilege",
        [
          p(
            `Zero Trust, ağ konumuna güvenmek yerine her erişim isteğini doğrulamayı, en az ayrıcalık vermeyi ve ihlal varsayımıyla çalışmayı önerir. Laboratuvarda bunu pratikte şöyle uygularız: yönetim arayüzleri İnternet'e kapalıdır, uzaktan erişim yalnızca VPN üzerinden olur, her kullanıcının yalnızca kendi cihazına ve gerekli servise erişimi vardır, servis hesapları ayrıdır ve günlükler merkezi olarak izlenir.`,
            `Zero Trust recommends verifying every access request instead of trusting network location, granting least privilege and assuming breach. In the lab we apply this as: management interfaces are closed to the Internet, remote access only over VPN, each user reaches only their own device and required service, service accounts are separate and logs are centrally monitored.`
          ),
          code(
            "WireGuard sunucusu: anahtar üretimi ve sunucu yapılandırması",
            "WireGuard server: key generation and server configuration",
            `# On the OPNsense box (or a dedicated Linux VM in VLAN 50)
sudo apt install wireguard
umask 077
wg genkey | tee server.key | wg pubkey > server.pub
wg genkey | tee client1.key | wg pubkey > client1.pub

# /etc/wireguard/wg0.conf on the server (example)
cat > /etc/wireguard/wg0.conf <<'EOF'
[Interface]
Address = 10.99.0.1/24
ListenPort = 51820
PrivateKey = <SERVER_PRIVATE_KEY>
PostUp = sysctl -w net.ipv4.ip_forward=1
PostUp = iptables -A FORWARD -i wg0 -j ACCEPT
PostUp = iptables -t nat -A POSTROUTING -o eth0 -j MASQUERADE
PostDown = iptables -D FORWARD -i wg0 -j ACCEPT
PostDown = iptables -t nat -D POSTROUTING -o eth0 -j MASQUERADE

[Peer]
# Client: laptop
PublicKey = <CLIENT1_PUBLIC_KEY>
AllowedIPs = 10.99.0.2/32
EOF

sudo systemctl enable --now wg-quick@wg0
sudo wg show
sudo ufw allow 51820/udp`,
            `Bu örnek switch/router değil doğrudan Linux sunucusu içindir; OPNsense kullanıyorsanız VPN > WireGuard menüsünden aynı mantıkla yapılandırın ve firewall kurallarını WAN'da yalnızca 51820/UDP'ye izin verecek şekilde yazın. Anahtarları asla sohbete veya git deposuna koymayın.`,
            `This example targets a Linux server, not a switch/router; on OPNsense configure the same logic under VPN > WireGuard and allow only 51820/UDP on WAN. Never put private keys in chat or a git repository.`
          ),
          code(
            "Tailscale ACL: cihaz ve kullanıcı bazlı en az ayrıcalık örneği",
            "Tailscale ACL: per-device and per-user least-privilege example",
            `{
  "acls": [
    {
      "action": "accept",
      "src": ["group:admins"],
      "dst": ["tag:management:*"]
    },
    {
      "action": "accept",
      "src": ["group:admins"],
      "dst": ["tag:servers:22,443"]
    },
    {
      "action": "accept",
      "src": ["autogroup:member"],
      "dst": ["tag:diagnostics:443,8080"]
    },
    {
      "action": "accept",
      "src": ["group:admins"],
      "dst": ["tag:iot:1883,8883"]
    }
  ],
  "tagOwners": {
    "tag:management": ["group:admins"],
    "tag:servers": ["group:admins"],
    "tag:iot": ["group:admins"],
    "tag:diagnostics": ["group:admins"]
  },
  "groups": {
    "group:admins": ["you@example.com"]
  }
}`,
            `Tailscale, cihazları aynı sanal ağa bağlar; bu örnekte ACL'ler varsayılan olarak her şeyi değil yalnızca açıkça yazılan kaynak-hedef-port üçlülerini kabul eder. Kendi alan adınızı ve kullanıcı adresinizi yazın; ACL'yi değiştirmeden önce test ortamında doğrulayın.`,
            `Tailscale connects devices into a virtual network; in this example ACLs accept only explicitly listed source-destination-port triples rather than everything by default. Use your own domain and user address and test ACL changes in a staging environment first.`
          ),
          p(
            `Zero Trust'ın en sık atlanan parçası kimlik ve sertifika yönetimidir. Yönetim hesaplarında çok faktörlü doğrulama kullanın, servisler arası erişimde uzun ömürlü parolalar yerine kısa ömürlü token veya sertifika kullanın, ayrıcalıklı hesapları günlük hesaplardan ayırın ve erişim günlüklerini (Tailscale/WireGuard bağlantıları, OPNsense kural logları) düzenli inceleyin.`,
            `The most commonly skipped part of Zero Trust is identity and certificate management. Use multi-factor authentication for admin accounts, short-lived tokens or certificates instead of long-lived passwords between services, separate privileged accounts from daily accounts and regularly review access logs (Tailscale/WireGuard connections, OPNsense rule logs).`
          )
        ]
      ),
      section(
        "ids",
        "activity",
        "IDS/IPS ve ağ görünürlüğü: Suricata, Zeek ve alarm yönetimi",
        "IDS/IPS and network visibility: Suricata, Zeek and alert management",
        [
          p(
            `Güvenlik duvarı kuralları “neye izin var?” sorusuna yanıt verir; IDS/IPS ise “izin verilen trafiğin içinde şüpheli bir şey var mı?” sorusunu yanıtlar. Suricata imza tabanlı IDS/IPS ve ağ güvenliği izleme motorudur; OPNsense üzerinde paket olarak veya ayrı bir VM'de SPAN/mirror porttan gelen trafiği izleyecek şekilde kurulabilir. IPS modu (engelleme) yanlış yapılandırmada meşru trafiği kesebilir; önce IDS modunda başlayın.`,
            `Firewall rules answer “what is allowed?”; IDS/IPS answers “is there something suspicious inside the allowed traffic?”. Suricata is a signature-based IDS/IPS and network security monitoring engine; it can run as a package on OPNsense or on a separate VM monitoring a SPAN/mirror port. IPS mode (blocking) can drop legitimate traffic if misconfigured; start in IDS mode.`
          ),
          table(
            ["Mod", "Ne yapar?", "Risk", "Ne zaman?"],
            ["Mode", "What it does", "Risk", "When"],
            [
              ["IDS (alert)", "Trafiği kopyalar, imza eşleşmesinde alarm üretir", "Düşük; trafiği kesmez", "İlk kurulum, kural testi, öğrenme"],
              ["IPS (inline/drop)", "Eşleşen paketi düşürür veya bağlantıyı keser", "Yüksek; yanlış pozitif hizmet kesintisi yapabilir", "Kurallar test edildikten sonra seçili imzalarda"],
              ["NSM (Zeek)", "Protokol günlükleri (conn, dns, http, tls, files)", "Depolama ve gizlilik", "Adli inceleme ve tehdit avcılığı"],
              ["Full packet capture", "PCAP olarak ham trafik", "Disk ve gizlilik", "Kısa süreli olay incelemesi"]
            ],
            [
              ["IDS (alert)", "Copies traffic and raises an alert on signature match", "Low; does not block traffic", "Initial setup, rule testing, learning"],
              ["IPS (inline/drop)", "Drops matching packets or resets connections", "High; false positives can cause outages", "After testing, for selected signatures"],
              ["NSM (Zeek)", "Protocol logs (conn, dns, http, tls, files)", "Storage and privacy", "Forensics and threat hunting"],
              ["Full packet capture", "Raw traffic as PCAP", "Disk and privacy", "Short-term incident investigation"]
            ]
          ),
          code(
            "Suricata: IDS modunda kurulum, kural testi ve özel imza",
            "Suricata: install in IDS mode, test rules and a custom signature",
            `# Ubuntu/Debian (dedicated monitoring VM on a SPAN port or OPNsense package)
sudo apt update
sudo apt install suricata jq

# Enable Emerging Threats Open ruleset (set rule source in /etc/suricata/suricata.yaml)
sudo suricata-update

# Test configuration and list enabled sources
sudo suricata -T -c /etc/suricata/suricata.yaml -v
sudo suricata-update list-sources | head -n 20

# Run in IDS mode on eth1 (replace with your monitor interface)
sudo systemctl stop suricata
sudo suricata -c /etc/suricata/suricata.yaml -i eth1 -D

# Custom rule file: /var/lib/suricata/rules/local.rules
# Alert on a test HTTP user-agent from the security lab VLAN
# alert http any any -> any any (msg:"LAB test curl user agent"; \\
#   http.user_agent; content:"lab-probe"; sid:1000001; rev:1;)

# Reload and inspect alerts as JSON
sudo suricatasc -c reload-rules
sudo tail -f /var/log/suricata/eve.json | jq 'select(.event_type=="alert")'

# Generate a controlled test from VLAN 60 to a web server in VLAN 50
curl -A "lab-probe" -s http://10.50.50.10/ -o /dev/null`,
            `Kuralları üretim ağında test etmeden önce laboratuvarda doğrulayın. Alarm gürültüsünü azaltmak için imzaları susturmadan önce nedenini anlayın; her susturma için gerekçe ve süre kaydedin.`,
            `Test rules in the lab before production. Before suppressing noisy alerts, understand why they fire; record a reason and expiry for every suppression.`
          ),
          p(
            `Zeek, ham paketleri protokol seviyesinde anlamlı günlüklere çevirir: bağlantılar (conn.log), DNS sorguları (dns.log), HTTP istekleri (http.log), TLS sertifika/SNI bilgileri (ssl.log) ve dosya özetleri. Suricata alarmları “şüpheli” der; Zeek günlükleri ise olayı kanıtla açıklamayı kolaylaştırır. İkisini birlikte kullanmak, alarm üreten bir olayın öncesini ve sonrasını anlamayı sağlar.`,
            `Zeek converts raw packets into meaningful protocol logs: connections (conn.log), DNS queries (dns.log), HTTP requests (http.log), TLS certificate/SNI details (ssl.log) and file hashes. Suricata alerts say “suspicious”; Zeek logs make it easier to explain the event with evidence. Using both lets you understand what happened before and after an alert.`
          ),
          code(
            "Zeek: PCAP veya canlı arayüzden protokol günlükleri",
            "Zeek: protocol logs from a PCAP or live interface",
            `# Install Zeek from the official repository or package; run on a capture interface
sudo zeek -i eth1 local

# Or process an existing PCAP offline
zeek -r capture.pcap local

# The logs are written to the current directory
ls -lh *.log
head -n 5 conn.log dns.log http.log ssl.log 2>/dev/null

# Quick summaries with zeek-cut (bundled with Zeek)
cat dns.log | zeek-cut query answers | sort | uniq -c | sort -rn | head
cat conn.log | zeek-cut id.orig_h id.resp_h id.resp_p duration orig_bytes | head
cat ssl.log | zeek-cut server_name issuer | sort | uniq -c | sort -rn | head`,
            `Zeek günlükleri kullanıcı verisi ve iç IP adresleri içerebilir; saklama süresini ve erişim izinlerini belirleyin. Üretimde günlükleri döndürmek için logrotate veya Zeek'in kendi rotasyon ayarlarını kullanın.`,
            `Zeek logs can contain user data and internal IP addresses; define retention and access controls. In production rotate logs with logrotate or Zeek's built-in rotation settings.`
          )
        ]
      ),
      section(
        "dns",
        "globe",
        "DNS filtreleme, şifreli DNS ve DNS sızıntısını engelleme",
        "DNS filtering, encrypted DNS and preventing DNS leaks",
        [
          p(
            `DNS, ağdaki neredeyse tüm etkinliğin başlangıcıdır; bu yüzden hem görünürlük hem filtreleme için kritik bir kontrol noktasıdır. OPNsense'te Unbound DNS çözümleyicisini kullanarak yerel önbellek, DNSSEC doğrulaması ve DNS-over-TLS (DoT) yapılandırabilirsiniz. Pi-hole veya AdGuard Home'u ayrı bir VM'de çalıştırıp tüm VLAN'ların DNS'ini oraya yönlendirebilirsiniz.`,
            `DNS is the start of almost every activity on the network, making it a critical control point for both visibility and filtering. On OPNsense you can use the Unbound DNS resolver for local caching, DNSSEC validation and DNS-over-TLS (DoT). You can also run Pi-hole or AdGuard Home on a separate VM and direct all VLANs' DNS there.`
          ),
          table(
            ["Araç", "Rol", "Avantaj", "Dikkat"],
            ["Tool", "Role", "Advantage", "Watch out"],
            [
              ["Unbound (OPNsense)", "Yerel çözümleyici, DNSSEC, DoT", "Güvenlik duvarıyla bütünleşik, düşük gecikme", "Arayüz ve erişim kurallarını yanlış yapmayın"],
              ["Pi-hole", "DNS sinkhole, reklam/izleyici engelleme, arayüz", "Ayrıntılı istatistik ve engel listeleri", "Tek arıza noktası olmasın; yönetici arayüzünü dışarıya açmayın"],
              ["AdGuard Home", "Filtreleme, DoH/DoT sunucusu", "Kullanıcı dostu arayüz, üst DNS seçenekleri", "Aynı şekilde güncelleme ve yedek gerektirir"],
              ["Blocky", "Hafif DNS proxy, çoklu motor", "Konteyner dostu, ekosistemi sade", "Belge ve topluluk Pi-hole kadar geniş değil"]
            ],
            [
              ["Unbound (OPNsense)", "Local resolver, DNSSEC, DoT", "Integrated with firewall, low latency", "Do not misconfigure interface and access rules"],
              ["Pi-hole", "DNS sinkhole, ad/tracker blocking, UI", "Detailed stats and blocklists", "Avoid a single point of failure; do not expose admin UI"],
              ["AdGuard Home", "Filtering, DoH/DoT server", "User-friendly UI, upstream options", "Still needs updates and backups"],
              ["Blocky", "Lightweight DNS proxy, multiple engines", "Container-friendly, simple ecosystem", "Documentation and community smaller than Pi-hole"]
            ]
          ),
          code(
            "DNS'i zorunlu kılmak: yalnızca yerel çözümleyiciye izin verme testi",
            "Enforcing DNS: test that only the local resolver is allowed",
            `# From a client in VLAN 20: the local resolver should work
dig @10.50.50.2 example.com +short

# Direct external DNS should be blocked or redirected by the firewall
dig @1.1.1.1 example.com +time=2 +tries=1
# Expected: timeout / connection refused if NAT redirect is configured

# On OPNsense, add a NAT port-forward (redirect) rule for each VLAN:
# Interface: VLAN20, Protocol: TCP/UDP, Source: VLAN20 net,
# Destination: any, Destination port: 53
# Redirect target: 10.50.50.2, Redirect port: 53
# Then add a firewall block rule for DNS (port 53) to non-local destinations
# so clients cannot bypass the redirect with DoT/DoH on port 853/443.
# NOTE: Blocking all 443 to force DoH off breaks websites; use DNS blocklists
# and monitor DoH endpoints instead, or apply it only to the IoT VLAN.

# Check DNS-over-TLS (DoT) from OPNsense/Unbound
drill @10.50.50.2 -t HTTPS example.com
openssl s_client -connect 1.1.1.1:853 -servername cloudflare-dns.com </dev/null 2>/dev/null | head -n 5

# Inspect DNS query logs (path depends on resolver)
tail -n 50 /var/log/unbound.log 2>/dev/null || true
sudo tcpdump -ni vmbr1 -c 20 'udp port 53 or tcp port 853'`,
            `DNS'i 53 portunda engellemek, uygulamaların kendi DoH/DoT istemcileriyle (tarayıcılar, Android Private DNS) DNS'i atlamasını engellemez. Yüksek güvenlik gereken IoT VLAN'ında 443/853'te bilinen DoH uç noktalarını engelleyebilirsiniz; ancak kullanıcı VLAN'ında bu çok fazla kırılma yaratabilir.`,
            `Blocking port 53 does not stop apps using their own DoH/DoT clients (browsers, Android Private DNS). On a high-security IoT VLAN you can block known DoH endpoints on 443/853, but on a user VLAN this can break too much.`
          ),
          p(
            `DNS günlüklerini merkezi bir günlük sunucusuna gönderin, kişisel verileri (hangi kullanıcı hangi siteye gitti) saklama süresini belirleyin ve yönetim arayüzlerine yalnızca VLAN 10'dan erişim verin. Pi-hole veya AdGuard'ı DMZ VLAN'ına koyun; onun yönetim portunu (80/443) yalnızca yönetim VLAN'ından açın.`,
            `Send DNS logs to a central log server, define retention for personal data (which user visited which site) and allow admin UIs only from VLAN 10. Place Pi-hole or AdGuard in the server/DMZ VLAN and open its admin port (80/443) only to the management VLAN.`
          )
        ]
      ),
      section(
        "services",
        "server",
        "İzole servis ağı: Docker, ters vekil, veritabanı ve yedekleme",
        "Isolated service network: Docker, reverse proxy, database and backup",
        [
          p(
            `Servisleri kullanıcı cihazlarıyla aynı ağa koymak, bir web uygulaması açığı olduğunda iç ağın tamamını riske atar. DMZ/servis VLAN'ında (VLAN 50) her servisi kendi VM'inde veya konteynerinde çalıştırın; dışarıya yalnızca ters vekil (Caddy, Traefik, Nginx) üzerinden HTTPS açın. Veritabanı ve iç servisler yalnızca uygulama katmanından erişilebilir olsun; yönetim portları (SSH, veritabanı, Docker API) yalnızca VLAN 10'dan erişilebilir olsun.`,
            `Putting services on the same network as user devices puts the whole LAN at risk when a web app has a vulnerability. Run each service in its own VM or container on the server/DMZ VLAN (VLAN 50); expose only HTTPS through a reverse proxy (Caddy, Traefik, Nginx). Databases and internal services should be reachable only from the application layer, and management ports (SSH, database, Docker API) only from VLAN 10.`
          ),
          table(
            ["Katman", "Konum", "Kaynak", "Hedef", "Kural"],
            ["Layer", "Location", "Source", "Destination", "Rule"],
            [
              ["Ters vekil", "VLAN 50, 10.50.50.10", "İnternet / VLAN 20", "443", "HTTPS yayını; TLS sertifikası ve WAF/rate limit"],
              ["Uygulama", "VLAN 50, 10.50.50.20", "10.50.50.10", "8080", "Yalnızca ters vekilden uygulamaya"],
              ["Veritabanı", "VLAN 50, 10.50.50.30", "10.50.50.20", "5432/3306", "Yalnızca uygulamadan; yönetim yok"],
              ["Yedekleme (PBS)", "VLAN 70, 10.70.70.10", "VLAN 50 makineleri", "8007", "Yalnızca yedekleme trafiği; geri yükleme testi"],
              ["İzleme/log", "VLAN 70, 10.70.70.20", "Tüm VLAN'lar", "Syslog/OTLP", "Tek yönlü günlük akışı; erişim kısıtlı"],
              ["Yönetim SSH", "VLAN 50 makineleri", "VLAN 10", "22", "Yalnızca yönetim ağı, anahtar tabanlı giriş"]
            ],
            [
              ["Reverse proxy", "VLAN 50, 10.50.50.10", "Internet / VLAN 20", "443", "HTTPS publishing; TLS certificate and WAF/rate limit"],
              ["Application", "VLAN 50, 10.50.50.20", "10.50.50.10", "8080", "Only from reverse proxy to application"],
              ["Database", "VLAN 50, 10.50.50.30", "10.50.50.20", "5432/3306", "Only from application; no management"],
              ["Backup (PBS)", "VLAN 70, 10.70.70.10", "VLAN 50 machines", "8007", "Backup traffic only; restore test"],
              ["Monitoring/log", "VLAN 70, 10.70.70.20", "All VLANs", "Syslog/OTLP", "One-way log flow; restricted access"],
              ["Management SSH", "VLAN 50 machines", "VLAN 10", "22", "Management network only, key-based login"]
            ]
          ),
          code(
            "Docker servisi: yalnızca iç ağda dinleme ve yerel ters vekil örneği",
            "Docker service: listen only on internal network and a local reverse proxy example",
            `# /srv/app/docker-compose.yml (server in VLAN 50)
services:
  app:
    image: ghcr.io/example/app:1.2.3
    restart: unless-stopped
    environment:
      - DATABASE_URL=postgres://app:\${DB_PASSWORD}@db:5432/app
    expose:
      - "8080"          # NOT published to 0.0.0.0
    depends_on:
      - db

  db:
    image: postgres:16
    restart: unless-stopped
    environment:
      - POSTGRES_USER=app
      - POSTGRES_PASSWORD=\${DB_PASSWORD}
      - POSTGRES_DB=app
    volumes:
      - db-data:/var/lib/postgresql/data
    # no ports section: database reaches only the compose network

  proxy:
    image: caddy:2
    restart: unless-stopped
    ports:
      - "10.50.50.10:443:443"
    volumes:
      - ./Caddyfile:/etc/caddy/Caddyfile:ro
    depends_on:
      - app

volumes:
  db-data:

# Caddyfile: only the reverse proxy is published on the LAN/Internet
# app.example.lab {
#   reverse_proxy app:8080
#   encode zstd gzip
# }

# Validate and start
docker compose config
docker compose up -d
docker compose ps
docker compose logs --tail=50 proxy`,
            `Docker'da 'ports: 8080:8080' yazmak portu tüm arayüzlerde (0.0.0.0) açar ve OPNsense kuralınızı atlatır. Yalnızca ters vekilde dışa açılan portu publish edin, diğer servislerde expose kullanın.`,
            `In Docker, ports: 8080:8080 publishes on all interfaces (0.0.0.0) and bypasses your OPNsense rule. Publish only the reverse proxy port and use expose for other services.`
          ),
          p(
            `Yedekleme olmadan segmentasyon eksiktir. Proxmox yedeklerini VLAN 70'teki Proxmox Backup Server veya ayrı bir NAS'a gönderin; servis verilerini uygulama tutarlı yöntemlerle (veritabanı dump'ı, volume snapshot) yedekleyin. 3-2-1 kuralını uygulayın, yedekleri şifreleyin ve düzenli geri yükleme testi yapın. Yedek sunucusuna erişim yalnızca yedekleme portlarıyla sınırlı olsun; fidye yazılımı senaryosunda çevrimdışı kopya hayat kurtarır.`,
            `Segmentation is incomplete without backups. Send Proxmox backups to a Proxmox Backup Server or separate NAS in VLAN 70; back up service data with application-consistent methods (database dump, volume snapshot). Follow the 3-2-1 rule, encrypt backups and test restores regularly. Limit access to the backup server to backup ports only; an offline copy saves the day in a ransomware scenario.`
          ),
          links("Yedekleme ve servis rehberleri", "Backup and service guides", [
            pageLink(
              "article",
              "linux-backup-and-data-recovery",
              "Linux yedekleme ve veri kurtarma",
              "Linux backup and data recovery",
              "3-2-1 kuralı, restic/borg, anlık görüntü ve geri yükleme testi.",
              "3-2-1 rule, restic/borg, snapshots and restore testing."
            ),
            pageLink(
              "article",
              "docker-and-containers-guide",
              "Docker ve konteynerler",
              "Docker and containers",
              "İmaj, ağ, volume, güvenlik ve compose temelleri.",
              "Images, networks, volumes, security and compose basics."
            )
          ])
        ]
      ),
      section(
        "monitoring",
        "activity",
        "Merkezi günlükleme, izleme ve temel oluşturma",
        "Centralised logging, monitoring and baselining",
        [
          p(
            `Bir saldırıyı fark etmenin ilk şartı normalin neye benzediğini bilmektir. OPNsense firewall loglarını, Suricata eve.json alarmlarını, Zeek protokol günlüklerini, sistem günlüklerini ve kimlik doğrulama olaylarını tek bir yerde toplayın; zaman damgalarını NTP ile senkronize edin. Küçük bir laboratuvarda Loki + Promtail + Grafana veya Wazuh tek başına yeterli olabilir; üretimde Wazuh/ELK/OpenSearch gibi çözümler ölçek ve korelasyon sağlar.`,
            `The first requirement for noticing an attack is knowing what normal looks like. Collect OPNsense firewall logs, Suricata eve.json alerts, Zeek protocol logs, system logs and authentication events in one place; synchronise timestamps with NTP. In a small lab, Loki + Promtail + Grafana or Wazuh alone may be enough; in production, solutions such as Wazuh/ELK/OpenSearch provide scale and correlation.`
          ),
          code(
            "Merkezi günlük: OPNsense syslog, Suricata eve ve sistem günlüklerini toplama",
            "Central logging: collect OPNsense syslog, Suricata eve and system logs",
            `# On the log server (VLAN 70, 10.70.70.20)
# 1) Allow syslog only from the firewall/server VLANs on the firewall
sudo mkdir -p /srv/logs/opnsense /srv/logs/suricata /srv/logs/hosts

# 2) Minimal rsyslog receiver for OPNsense remote syslog
sudo tee /etc/rsyslog.d/10-lab-remote.conf >/dev/null <<'EOF'
module(load="imudp")
input(type="imudp" port="514" ruleset="remote")
module(load="imtcp")
input(type="imtcp" port="514" ruleset="remote")
template(name="labRemote" type="string"
  string="/srv/logs/opnsense/%HOSTNAME%/%$YEAR%-%$MONTH%-%$DAY%.log")
ruleset(name="remote") {
  action(type="omfile" dynaFile="labRemote")
}
EOF
sudo systemctl restart rsyslog
sudo ss -lunp | grep ':514'

# 3) Ship Suricata eve.json from the monitoring VM with Promtail (Loki example)
# /etc/promtail/config.yml
# server:
#   http_listen_port: 9080
# clients:
#   - url: http://10.70.70.20:3100/loki/api/v1/push
# scrape_configs:
#   - job_name: suricata
#     static_configs:
#       - targets: [localhost]
#         labels:
#           job: suricata
#           __path__: /var/log/suricata/eve.json
# pipeline_stages:
#   - json:
#       expressions:
#         event_type: event_type
#         src_ip: src_ip
#         dest_ip: dest_ip
#         alert: alert.signature
#   - labels:
#       event_type:
#       alert:

# 4) Test time synchronisation from every host
timedatectl status
chronyc tracking 2>/dev/null || true`,
            `Günlük toplama trafiği de bir saldırı yüzeyidir; syslog portunu yalnızca gerekli kaynak VLAN'lara açın ve günlük sunucusunu yönetim ağından erişilebilir tutun. Günlüklerde parola, token veya kişisel veri bulunmadığından emin olun; saklama süresini belirleyin.`,
            `Log collection traffic is itself an attack surface; open the syslog port only to required source VLANs and keep the log server reachable from the management network. Ensure logs contain no passwords, tokens or personal data, and define retention.`
          ),
          table(
            ["Sinyal", "Kaynak", "Neden önemli?"],
            ["Signal", "Source", "Why it matters"],
            [
              ["Yeni cihaz / MAC", "DHCP lease, switch MAC tablosu", "Yetkisiz cihaz veya yanlış VLAN"],
              ["Port taraması", "OPNsense log, Suricata", "Keşif aşaması, yetkisiz test"],
              ["DNS sorgu artışı / NXDOMAIN", "Unbound/Pi-hole", "Zararlı yazılım veya tünel denemesi"],
              ["Başarısız SSH/giriş denemeleri", "auth.log, OPNsense", "Kaba kuvvet saldırısı"],
              ["İnternete açık yeni port", "OPNsense NAT/firewall", "Yanlış yapılandırma veya arka kapı"],
              ["Yüksek bant genişliği / gece trafiği", "Suricata, iftop, Zeek", "Sızıntı veya yanlış yapılandırılmış yedekleme"]
            ],
            [
              ["New device / MAC", "DHCP lease, switch MAC table", "Unauthorised device or wrong VLAN"],
              ["Port scan", "OPNsense log, Suricata", "Reconnaissance, unauthorised test"],
              ["DNS query spike / NXDOMAIN", "Unbound/Pi-hole", "Malware or tunnel attempt"],
              ["Failed SSH/login attempts", "auth.log, OPNsense", "Brute-force attack"],
              ["New Internet-exposed port", "OPNsense NAT/firewall", "Misconfiguration or backdoor"],
              ["High bandwidth / night traffic", "Suricata, iftop, Zeek", "Exfiltration or misconfigured backup"]
            ]
          ),
          p(
            `İzleme için yalnızca araç kurmak yetmez; alarm eşiklerini ve sahiplikleri tanımlayın. Kritik alarmlar (yeni yönetim erişimi, WAN'da yeni port, IDS yüksek önemli imza, yedekleme hatası) için bildirim yolu olsun; diğer olaylar günlük inceleme listesine düşsün. Ayda bir alarmları gözden geçirip yanlış pozitifleri azaltın.`,
            `Installing tools is not enough; define alert thresholds and ownership. Critical alerts (new admin access, new WAN port, high-severity IDS signature, backup failure) need a notification path; other events go to a daily review queue. Review alerts monthly to reduce false positives.`
          )
        ]
      ),
      section(
        "attack-defense",
        "bug",
        "Yetkili saldırı-savunma alıştırmaları: segmentasyonu kanıtlamak",
        "Authorised attack-defence exercises: proving segmentation works",
        [
          p(
            `İyi bir laboratuvar, kurduğunuz kontrollerin gerçekten çalışıp çalışmadığını kanıtlar. VLAN 60'taki izole bir test makinesinden (Kali Linux veya benzeri) yalnızca kendi laboratuvarınızdaki hedeflere karşı kontrollü testler yapın. Amaç tam kapsamlı bir sızma testi değil; kural matrisinin, IDS alarmlarının ve günlüklerin beklenen davranışı verdiğini doğrulamaktır. Her testi önceden yazılı kapsam ve hedef listesiyle kaydedin.`,
            `A good lab proves whether the controls you built actually work. From an isolated test machine in VLAN 60 (Kali Linux or similar), run controlled tests only against targets in your own lab. The goal is not a full penetration test but verifying that the rule matrix, IDS alerts and logs behave as expected. Record every test with a written scope and target list in advance.`
          ),
          code(
            "Segmentasyon testleri: erişim matrisi ve kontrollü keşif",
            "Segmentation tests: access matrix and controlled discovery",
            `# All commands below run ONLY from VLAN 60 (10.60.60.0/24) in your lab.
# 1) Confirm your own interface and subnet
ip -br addr
ip route

# 2) Host discovery on adjacent segments (expected: limited by firewall)
sudo nmap -sn 10.20.20.0/24 10.30.30.0/24 10.40.40.0/24 10.50.50.0/24

# 3) Check which management ports are reachable (expected: mostly filtered)
sudo nmap -Pn -T3 -p 22,80,443,8006,8443 10.10.10.1 10.10.10.2 10.50.50.20

# 4) Verify that VLAN 60 cannot reach the Internet except allowed updates
curl -sS -m 5 https://example.com -o /dev/null -w "internet: %{http_code}\\n"
# Expected: blocked by policy (or allowed only via a proxy if you configured one)

# 5) Check if the test machine can reach IoT MQTT (expected: blocked)
nc -vz -w 3 10.30.30.10 8883 || true

# 6) From the web server in VLAN 50, verify it cannot reach the DB port
#    from the wrong source (run on a different host in VLAN 50 if available)
nc -vz -w 3 10.50.50.30 5432 || true

# 7) Record results with timestamps for the report
printf "%s\\n" "Scope: VLAN60 lab only" "Date: $(date -u +%FT%TZ)" > lab-test-results.txt
sudo nmap -Pn -oN nmap-mgmt.txt -p 22,80,443,8006,8443 10.10.10.1 10.10.10.2 >> lab-test-results.txt`,
            `Testleri laboratuvar dışına taşırmayın. Özellikle nmap -sn gibi taramaları yalnızca kendi alt ağlarınızda çalıştırın; üretim ağınızda çalıştıracaksanız önce yazılı izin alın ve zaman aralığını bildirin.`,
            `Keep tests inside the lab. Run scans such as nmap -sn only on your own subnets; if you run them on a production network, get written authorisation and announce the time window first.`
          ),
          table(
            ["Test", "Beklenen sonuç (doğru tasarımda)", "Nereden doğrulanır?"],
            ["Test", "Expected result (in a correct design)", "Where to verify"],
            [
              ["VLAN 60 → VLAN 10 yönetim", "Filtreli; yalnızca açıkça izin verilen portlar", "OPNsense canlı log, test çıktısı"],
              ["VLAN 40 misafir → VLAN 20/30/50", "Tamamen blok", "OPNsense log, curl/nc testi"],
              ["VLAN 30 IoT → İnternet", "Yalnızca gerekli alan adları/portlar", "DNS log, firewall log"],
              ["VLAN 30 IoT → VLAN 50 MQTT", "Sadece 8883/TLS", "Suricata/OPNsense log"],
              ["VLAN 20 → VLAN 50 web", "Yalnızca 443 (ters vekil)", "Kural log, nmap"],
              ["VLAN 60 → WAN", "Varsayılan block; paket güncellemeleri istisna", "OPNsense log"],
              ["Test taraması sonrası", "Suricata/Zeek günlüklerinde kayıt", "eve.json, conn.log"]
            ],
            [
              ["VLAN 60 → VLAN 10 management", "Filtered; only explicitly allowed ports", "OPNsense live log, test output"],
              ["VLAN 40 guest → VLAN 20/30/50", "Fully blocked", "OPNsense log, curl/nc test"],
              ["VLAN 30 IoT → Internet", "Only required domains/ports", "DNS log, firewall log"],
              ["VLAN 30 IoT → VLAN 50 MQTT", "Only 8883/TLS", "Suricata/OPNsense log"],
              ["VLAN 20 → VLAN 50 web", "Only 443 (reverse proxy)", "Rule log, nmap"],
              ["VLAN 60 → WAN", "Default block; package updates excepted", "OPNsense log"],
              ["After test scan", "Record in Suricata/Zeek logs", "eve.json, conn.log"]
            ]
          ),
          callout(
            "warn",
            "Saldırı alıştırmaları yalnızca kendi laboratuvarınızda",
            "Attack exercises only in your own lab",
            `Deauthentication, ARP spoofing, port taraması ve exploit denemeleri hedef sistemleri ve kullanıcıları etkiler. Yalnızca sahibi olduğunuz VM'lerde, izole VLAN'da ve yazılı kapsam içinde çalışın; test sonrası her şeyi anlık görüntüye geri döndürün.`,
            `Deauthentication, ARP spoofing, port scanning and exploit attempts affect target systems and users. Work only on VMs you own, in an isolated VLAN and within a written scope; restore snapshots after testing.`
          )
        ]
      ),
      section(
        "hardening",
        "shield-check",
        "Sertleştirme, yedekleme ve işletim: laboratuvarı üretime yaklaştırmak",
        "Hardening, backup and operations: bringing the lab closer to production",
        [
          p(
            `Laboratuvar çalıştıktan sonra onu sürdürülebilir kılmak gerekir. Varsayılan parolaları değiştirin, yönetim arayüzlerini yalnızca VLAN 10 veya VPN üzerinden erişilebilir yapın, mümkünse MFA kullanın, SSH'ta parola girişini kapatıp anahtar kullanın, kullanılmayan servisleri kapatın ve güncellemeleri düzenli uygulayın. Her cihazın yapılandırmasını yedekleyin ve yedekten geri dönmeyi en az bir kez test edin.`,
            `Once the lab works, it must be sustainable. Change default passwords, make admin UIs reachable only from VLAN 10 or over VPN, use MFA where possible, disable SSH password login in favour of keys, turn off unused services and apply updates regularly. Back up every device's configuration and test restoring from backup at least once.`
          ),
          checklist([
            [`OPNsense, Proxmox, switch ve AP varsayılan parolaları değiştirildi; yönetim erişimi VLAN 10/VPN ile sınırlı.`, `Default passwords on OPNsense, Proxmox, switch and AP are changed; admin access is limited to VLAN 10/VPN.`],
            [`WAN üzerinde yönetim portu yok; yalnızca gerekli yayınlanan servisler var (varsa).`, `No management ports on WAN; only required published services exist (if any).`],
            [`SSH anahtar tabanlı, parola girişi kapalı; gereksiz servisler kapatıldı.`, `SSH is key-based with password login disabled; unnecessary services are off.`],
            [`OPNsense ve switch yapılandırmaları düzenli olarak dışa aktarılıyor ve şifreli saklanıyor.`, `OPNsense and switch configurations are exported regularly and stored encrypted.`],
            [`Proxmox yedekleri ayrı hedefte; geri yükleme testi başarılı.`, `Proxmox backups are on a separate target; restore test succeeded.`],
            [`Tüm cihazlarda NTP senkronizasyonu açık; günlükler merkezi sunucuda.`, `NTP sync is on for all devices; logs are on the central server.`],
            [`VLAN 1 trunk'larda kullanılmıyor; kullanılmayan switch portları kapalı.`, `VLAN 1 is not used on trunks; unused switch ports are disabled.`],
            [`AP misafir ağında client isolation açık; yönetim SSID'si ayrı ve güçlü parolalı.`, `Client isolation is on for the guest network; the management SSID is separate with a strong password.`],
            [`Kritik güncellemeler test edilip uygulanıyor; değişiklikler not ediliyor.`, `Critical updates are tested and applied; changes are documented.`],
            [`Olay müdahale ve geri dönüş planı yazılı; fiziksel konsol erişimi mevcut.`, `Incident response and rollback plan are written; physical console access exists.`]
          ]),
          p(
            `Yedekleme ve geri dönüş planı olmadan yapılan her değişiklik risklidir. OPNsense yapılandırmasını değişiklik öncesi dışa aktarın, Proxmox VM anlık görüntüsü alın, switch/AP yapılandırmasını dosyaya kaydedin. Kritik bir değişiklikten sonra en az bir test yapın: VLAN 20'den İnternet, VLAN 40'tan izolasyon, yönetim erişimi ve VPN bağlantısı.`,
            `Every change without a backup and rollback plan is risky. Export the OPNsense configuration before changes, snapshot Proxmox VMs and save switch/AP configs to a file. After any critical change run at least one test: Internet from VLAN 20, isolation from VLAN 40, management access and VPN connectivity.`
          )
        ]
      ),
      section(
        "troubleshooting",
        "alert-circle",
        "Sorun giderme: VLAN, DHCP, güvenlik duvarı ve VPN hataları",
        "Troubleshooting: VLAN, DHCP, firewall and VPN failures",
        [
          p(
            `Ağ laboratuvarında sorunlar genellikle katman katman ilerleyerek bulunur: fiziksel bağlantı (link), VLAN etiketi, IP adresi, ağ geçidi, DNS, güvenlik duvarı kuralı, uygulama. Her katmanda ölçüm yapmadan sonraki katmana geçmeyin. Aşağıdaki tablo en sık karşılaşılan belirtileri ve ilk kontrolleri listeler.`,
            `Network lab problems are usually found by moving layer by layer: physical link, VLAN tag, IP address, gateway, DNS, firewall rule, application. Do not move to the next layer without measuring the current one. The table below lists the most common symptoms and first checks.`
          ),
          table(
            ["Belirti", "Olası neden", "İlk kontrol"],
            ["Symptom", "Likely cause", "First check"],
            [
              ["İstemci DHCP'den IP almıyor", "Access port yanlış VLAN/PVID, trunk eksik, DHCP kapalı", "Switch VLAN/PVID, OPNsense DHCP servisi ve lease logları"],
              ["IP alıyor ama İnternet yok", "Ağ geçidi yanlış, NAT yok, kural blokluyor", "ip route, ping gateway, OPNsense canlı log"],
              ["DNS çalışmıyor", "DHCP DNS seçeneği yanlış, resolver dinlemiyor, 53 bloklu", "resolv.conf, dig @gateway, Unbound/Pi-hole log"],
              ["VLAN'lar arası erişim yok", "Kural yok, sıra yanlış, alias yanlış, yönlendirme kapalı", "OPNsense kural sırası ve canlı log, alias içerikleri"],
              ["VPN el sıkışmıyor", "Anahtar/port/WAN IP yanlış, NAT veya firewall engelliyor", "wg show, UDP 51820, WAN kuralı, sunucu logu"],
              ["Proxmox VM yanlış ağda", "NIC'te tag yok/yanlış, bridge VLAN-aware değil", "qm config, bridge vlan show, VM içi ip addr"],
              ["Suricata alarm üretmiyor", "Yanlış arayüz, kural seti yüklenmemiş, trafik görünmüyor", "suricata -T, eve.json, SPAN port aynalama"],
              ["Yönetim arayüzüne erişim kesildi", "Yanlış kural veya VLAN değişikliği", "Fiziksel konsol, OPNsense kurtarma/yedek, Proxmox konsolu"]
            ],
            [
              ["Client gets no DHCP IP", "Wrong access VLAN/PVID, missing trunk, DHCP off", "Switch VLAN/PVID, OPNsense DHCP service and lease logs"],
              ["Has IP but no Internet", "Wrong gateway, no NAT, rule blocks", "ip route, ping gateway, OPNsense live log"],
              ["DNS fails", "Wrong DHCP DNS option, resolver not listening, 53 blocked", "resolv.conf, dig @gateway, Unbound/Pi-hole log"],
              ["No inter-VLAN access", "Missing rule, wrong order, wrong alias, routing off", "OPNsense rule order and live log, alias contents"],
              ["VPN handshake fails", "Wrong key/port/WAN IP, NAT or firewall blocks", "wg show, UDP 51820, WAN rule, server log"],
              ["Proxmox VM on wrong network", "NIC has no/wrong tag, bridge not VLAN-aware", "qm config, bridge vlan show, ip addr inside VM"],
              ["Suricata produces no alerts", "Wrong interface, ruleset not loaded, traffic not visible", "suricata -T, eve.json, SPAN port mirroring"],
              ["Locked out of admin UI", "Wrong rule or VLAN change", "Physical console, OPNsense recovery/backup, Proxmox console"]
            ]
          ),
          code(
            "Temel tanılama komutları: link, VLAN, DHCP, DNS ve rota",
            "Basic diagnostic commands: link, VLAN, DHCP, DNS and route",
            `# From the Proxmox host: check interfaces, bridges and VLAN filtering
ip -br link
ip -br addr
bridge link
bridge vlan show

# From OPNsense: check interface status and firewall states
ifconfig -a
pfctl -ss | head -n 30
pfctl -sr | head -n 40

# Capture only ARP/DHCP/DNS traffic while a client boots
sudo tcpdump -ni vmbr1 -e -c 30 'arp or (udp port 67 or udp port 68) or port 53'

# From a Linux client: trace the path and DNS resolution
ip route get 10.50.50.10
tracepath -n 10.50.50.10
dig +trace example.com
resolvectl status 2>/dev/null || cat /etc/resolv.conf

# Check switch MAC learning and port VLANs (syntax varies by vendor)
show vlan brief
show interfaces status
show mac address-table | include <client-mac>`,
            `Tanılama sırasında kural değiştirmeyin; önce kanıt toplayın. OPNsense canlı log, tcpdump ve switch sayaçları üçlüsü çoğu sorunu birkaç dakikada bulur.`,
            `Do not change rules while diagnosing; collect evidence first. OPNsense live log, tcpdump and switch counters find most problems within minutes.`
          ),
          callout(
            "tip",
            "Desteklenmeyen tekrar denemelerden kaçının",
            "Avoid blind retries",
            `"Çalışmıyor" diye aynı kuralı tekrar tekrar eklemek sorunu büyütür. Her değişiklikte tek bir değişken değiştirin, değişikliği yazın ve test edin. Bir değişiklik işe yaramazsa geri alın.`,
            `Adding the same rule over and over because "it does not work" makes things worse. Change one variable at a time, write down the change and test it. If it does not work, roll it back.`
          )
        ]
      ),
      section(
        "video-resources",
        "clapperboard",
        "Videolu kaynaklar ve rehberler",
        "Video sources and guides",
        [
          p(
            `Aşağıdaki iki ana video laboratuvarın iki temel parçasını gösterir: ilki İngilizce olarak Proxmox, OPNsense, VLAN ve Tailscale ile izole bir ağ oyun alanı kurmayı anlatır; ikincisi Türkçe olarak OPNsense güvenlik duvarını, arayüzleri, kuralları ve IDS/IPS ihtiyacını ele alır. Ek videolarda İngilizce olarak OPNsense + Proxmox + switch üzerinde sıfırdan VLAN kurulumu, Türkçe olarak pfSense VLAN topolojisi anlatılır. Videolardaki arayüz isimleri ve menü konumları sürüme göre değişebilir; kendi sürümünüzün resmi belgesini esas alın.`,
            `The two main videos show two core parts of the lab: the first demonstrates an isolated network playground with Proxmox, OPNsense, VLANs and Tailscale in English; the second discusses the OPNsense firewall, interfaces, rules and the need for IDS/IPS in Turkish. The extras cover a from-scratch VLAN setup on OPNsense + Proxmox + switch in English and a pfSense VLAN topology in Turkish. Interface names and menu locations vary by version; use your release's official documentation.`
          ),
          videos("", "", "", "", [
            video(
              "XXx7NDgDaRU",
              "A Homelabbers Networking Playground with Opnsense, Proxmox, VLANs and Tailscale",
              "A Homelabbers Networking Playground with Opnsense, Proxmox, VLANs and Tailscale",
              "Tailscale (İngilizce)",
              "Tailscale (English)",
              "Proxmox üzerinde OPNsense, VLAN etiketli sanal ağlar, izole Ubuntu test VM'i ve Tailscale ile güvenli erişimi adım adım gösterir.",
              "Walks through OPNsense on Proxmox, VLAN-tagged virtual networks, an isolated Ubuntu test VM and secure access with Tailscale."
            ),
            video(
              "9V0siL-YTI4",
              "Firewall - Opnsense",
              "Firewall - Opnsense",
              "Emin CAN (Türkçe)",
              "Emin CAN (Turkish)",
              "OPNsense güvenlik duvarının laboratuvara eklenmesini, ağ segmentasyonu ihtiyacını, NAT ve filtre kurallarını Türkçe anlatır.",
              "Explains adding the OPNsense firewall to a lab, the need for network segmentation, NAT and filter rules in Turkish."
            )
          ]),
          videos(
            "Ek videolar",
            "Extra videos",
            `İki ek kaynak: ilki İngilizce olarak OPNsense, Proxmox ve yönetilen switch üzerinde VLAN planlaması, arayüz oluşturma, Proxmox VLAN-aware bridge ve trunk yapılandırmasını gösterir; ikincisi Türkçe olarak pfSense üzerinde VLAN topolojisi oluşturma ve yönetmeyi anlatır.`,
            `Two extras: the first shows VLAN planning, interface creation, Proxmox VLAN-aware bridge and trunk configuration on OPNsense, Proxmox and a managed switch in English; the second explains building and managing a VLAN topology on pfSense in Turkish.`,
            [
              video(
                "Dw8OYJtexUE",
                "VLAN Setup from Scratch: OPNsense + Proxmox + Switch (Complete Guide)",
                "VLAN Setup from Scratch: OPNsense + Proxmox + Switch (Complete Guide)",
                "Koroma Tech (İngilizce)",
                "Koroma Tech (English)",
                "VLAN planı, OPNsense arayüzleri, DHCP/DNS, firewall kuralları, switch trunk/access portları ve Proxmox VLAN-aware bridge kurulumunu gösterir.",
                "Shows VLAN planning, OPNsense interfaces, DHCP/DNS, firewall rules, switch trunk/access ports and Proxmox VLAN-aware bridge setup."
              ),
              video(
                "oI9nMNR2G5o",
                "PfSense VLAN Topolojisi: Yapılandırma ve Uygulama",
                "PfSense VLAN Topolojisi: Yapılandırma ve Uygulama",
                "CB Academy (Türkçe)",
                "CB Academy (Turkish)",
                "pfSense üzerinde VLAN topolojisi oluşturma, arayüz ve kural yapılandırmasını Türkçe olarak anlatır.",
                "Explains creating a VLAN topology on pfSense, interface and rule configuration in Turkish."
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
            `Aşağıdaki sekiz resmi kaynak; Proxmox, OPNsense, Suricata, Zeek, WireGuard, Tailscale ve Zero Trust hakkında birincil belge kaynağınızdır. Sürüm notlarını ve güvenlik duyurularını düzenli takip edin; üçüncü taraf betikleri çalıştırmadan önce inceleyin.`,
            `The eight official resources below are your primary documentation for Proxmox, OPNsense, Suricata, Zeek, WireGuard, Tailscale and Zero Trust. Follow release notes and security advisories regularly; review third-party scripts before running them.`
          ),
          links("", "", [
            ext("https://pve.proxmox.com/pve-docs/", "Proxmox VE Documentation", "Proxmox kurulumu, sanal ağlar, depolama, yedekleme ve API belgeleri.", "Proxmox installation, virtual networks, storage, backup and API documentation."),
            ext("https://docs.opnsense.org/", "OPNsense Documentation", "Güvenlik duvarı, VLAN, DHCP, VPN, IDS ve güncelleme belgeleri.", "Firewall, VLAN, DHCP, VPN, IDS and update documentation."),
            ext("https://docs.suricata.io/en/latest/", "Suricata Documentation", "Suricata IDS/IPS kurulumu, kural yazımı ve yapılandırma referansı.", "Suricata IDS/IPS installation, rule writing and configuration reference."),
            ext("https://docs.zeek.org/en/master/", "Zeek Documentation", "Zeek protokol analizi, günlükler ve script referansı.", "Zeek protocol analysis, logs and script reference."),
            ext("https://www.wireguard.com/quickstart/", "WireGuard Quick Start", "WireGuard anahtar üretimi, yapılandırma ve temel kavramlar.", "WireGuard key generation, configuration and core concepts."),
            ext("https://tailscale.com/kb/", "Tailscale Documentation", "Tailscale kurulumu, ACL'ler, subnet router ve güvenlik belgeleri.", "Tailscale setup, ACLs, subnet routers and security documentation."),
            ext("https://csrc.nist.gov/pubs/sp/800/207/final", "NIST SP 800-207: Zero Trust Architecture", "Zero Trust mimarisinin resmi ilkeleri ve referans modeli.", "Official Zero Trust architecture principles and reference model."),
            ext("https://opnsense.org/", "OPNsense", "Resmi indirme, sürüm notları ve topluluk bağlantıları.", "Official downloads, release notes and community links.")
          ])
        ]
      )
    ]
  };

  LP.data.addArticles([guideNetworkLab]);
})();
