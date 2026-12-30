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

  var guideNetwork = {
    id: "network-latency-online-gaming-optimization-guide",
    category: "network-server",
    order: 18.5,
    icon: "network",
    tone: "ink",
    published: "2026-12-30",
    updated: "2026-12-30",
    readingTime: 55,
    level: L("İleri", "Advanced"),
    title: L(
      "Ağ Gecikmesi ve Çevrimiçi Oyun Optimizasyonu: Ping, Jitter, Bufferbloat, QoS ve Yönlendirme",
      "Network Latency and Online Gaming Optimization: Ping, Jitter, Bufferbloat, QoS and Routing"
    ),
    summary: L(
      "Çevrimiçi oyunlarda gecikmeyi uçtan uca ölçün ve azaltın: ping, jitter ve paket kaybını ayırt edin, bufferbloat'ı SQM ve CAKE ile kontrol altına alın, QoS, Wi-Fi, yönlendirme, NAT, IPv6 ve VPN ayarlarını teknik olarak yapılandırın.",
      "Measure and reduce latency end to end in online games: distinguish ping, jitter and packet loss, bring bufferbloat under control with SQM and CAKE, and configure QoS, Wi-Fi, routing, NAT, IPv6 and VPN settings with technical precision."
    ),
    highlights: L(
      [
        "Ping, jitter, kayıp, RTT, tick rate ve netcode arasındaki ilişki",
        "mtr, iperf3, Flent ve bufferbloat testleriyle doğru ölçüm",
        "Bufferbloat, fq_codel/CAKE, SQM ve QoS'yi doğru yapılandırma",
        "Yerel ağ, Wi-Fi, NIC, yönlendirme, NAT ve IPv6 optimizasyonu",
        "VPN, paket kaybı teşhisi, ISP'ye bildirim ve sorun giderme"
      ],
      [
        "The relationship between ping, jitter, loss, RTT, tick rate and netcode",
        "Correct measurement with mtr, iperf3, Flent and bufferbloat tests",
        "Configuring bufferbloat, fq_codel/CAKE, SQM and QoS properly",
        "Local network, Wi-Fi, NIC, routing, NAT and IPv6 optimisation",
        "VPN, packet loss diagnosis, ISP escalation and troubleshooting"
      ]
    ),
    tags: L(
      ["Ağ", "Ping", "Jitter", "Bufferbloat", "QoS", "SQM", "CAKE", "Yönlendirme", "Çevrimiçi Oyun"],
      ["Network", "Ping", "Jitter", "Bufferbloat", "QoS", "SQM", "CAKE", "Routing", "Online Gaming"]
    ),
    sections: [
      section(
        "latency-components",
        "activity",
        "Gecikme bileşenleri: ping, jitter, kayıp ve netcode",
        "Latency components: ping, jitter, loss and netcode",
        [
          p(
            `Çevrimiçi oyunda "ping yüksek" şikâyeti çoğu zaman tek bir sayıyı değil, birkaç farklı sorunu ifade eder. Ping genellikle gidiş-dönüş süresidir (RTT) ve ICMP yanıtıyla ölçülür; oyunlar ise UDP üzerinden kendi paketlerini gönderir ve sunucu güncelleme hızları (tick rate) farklıdır. Jitter, ardışık ping değerleri arasındaki dalgalanmadır: ortalama 30 ms olsa bile 15 ile 80 ms arasında zıplayan bir bağlantı oyunda düzensizlik yaratır. Paket kaybı ise gönderilen paketlerin bir kısmının hiç ulaşmamasıdır ve yeniden gönderim (TCP) veya tahmin (UDP) mekanizmalarını tetikler.`,
            `In online gaming, a "high ping" complaint usually describes several different problems rather than one number. Ping is generally the round-trip time (RTT) measured by an ICMP reply; games send their own packets over UDP and servers use different update rates (tick rate). Jitter is the variation between consecutive ping values: even with a 30 ms average, a connection jumping between 15 and 80 ms causes inconsistency in-game. Packet loss means some packets never arrive and triggers retransmission (TCP) or prediction (UDP) mechanisms.`
          ),
          table(
            ["Ölçüt", "Tanım", "Oyun etkisi", "Tolerans"],
            ["Metric", "Definition", "Game impact", "Tolerance"],
            [
              ["RTT / ping", "Gidiş-dönüş süresi", "Girdi ve çekim gecikmesi", "Bölgeye göre 10-60 ms"],
              ["Jitter", "Ping dalgalanması", "Düzensiz hareket, ışınlanma", "10 ms altı"],
              ["Paket kaybı", "Ulaşmayan paket oranı", "Sıçrama, yeniden gönderim", "%0-1"],
              ["Tick rate", "Sunucu güncelleme sıklığı", "Gecikme ve isabet tutarlılığı", "Oyunun tasarımına bağlı"],
              ["Bant genişliği", "Saniyedeki veri", "Nadiren doğrudan gecikme", "Oyun için 1-5 Mbps yeterli"],
              ["Yüklü gecikme", "Hat doluyken oluşan RTT", "Bufferbloat kaynaklı sıçrama", "Boş ve yüklü arası fark < 20 ms"]
            ],
            [
              ["RTT / ping", "Round-trip time", "Input and shooting latency", "10-60 ms depending on region"],
              ["Jitter", "Ping variation", "Erratic movement, teleporting", "Below 10 ms"],
              ["Packet loss", "Percentage of lost packets", "Spikes, retransmission", "0-1%"],
              ["Tick rate", "Server update frequency", "Latency and hit consistency", "Depends on game design"],
              ["Bandwidth", "Data per second", "Rarely direct latency", "1-5 Mbps is enough for gaming"],
              ["Loaded latency", "RTT while the link is busy", "Bufferbloat-induced spikes", "Idle vs loaded difference < 20 ms"]
            ]
          ),
          p(
            `Oyun motorları istemci-sunucu modelinde girdiyi tahmin eder (client-side prediction), diğer oyuncuların hareketini ise geçmiş anlık görüntülerden yorumlar. Bu nedenle yüksek kayıp veya jitter, düşük ping'ten daha kötü sonuç doğurabilir: kaybolan paketler yeniden gönderilene kadar oyuncu yerinde sayar veya ışınlanır. Ayrıca yüksek tick rate'li bir sunucuda düşük kayıplı bir bağlantı, düşük tick rate'li bir sunucuda yüksek ping'ten daha az hissedilir. Optimizasyonda amaç yalnızca ping sayısını düşürmek değil, gecikmeyi istikrarlı ve öngörülebilir kılmaktır.`,
            `Game engines predict input on the client and interpret other players' movement from past snapshots. Therefore high loss or jitter can hurt more than low ping: until lost packets are resent, a player stays put or teleports. Also, a low-loss connection to a high tick rate server feels less problematic than high ping to a low tick rate server. The goal of optimisation is not just to lower the ping number but to make latency stable and predictable.`
          ),
          callout(
            "warn",
            "Ping testleri oyun trafiğini birebir temsil etmez",
            "Ping tests do not exactly represent game traffic",
            "ICMP paketleri yönlendiricilerde düşük öncelik alabilir ve yanıt hızı CPU'ya bağlıdır. Oyunun kendi sunucusuna yaptığınız UDP testi veya oyun içi ağ istatistikleri daha doğrudur. Yine de ping ve mtr, sorunun yerel ağda mı yoksa ISP'de mi olduğunu ayırmak için değerlidir.",
            "ICMP packets may get low priority on routers and reply speed depends on CPU. A UDP test to the game's own server or in-game network statistics is more accurate. Still, ping and mtr are valuable for separating local network problems from ISP problems."
          )
        ]
      ),
      section(
        "measurement",
        "search",
        "Ölçüm: hangi araç, hangi senaryo?",
        "Measurement: which tool, which scenario?",
        [
          p(
            `Ölçüme başlamadan önce neyi ölçmek istediğinizi netleştirin: boş hat gecikmesi, yüklü hat gecikmesi (bufferbloat), yerel ağ kaybı, Wi-Fi kalitesi veya dış ağ rotası. Testleri hem kabloyla hem Wi-Fi ile, hem boş hem de hat doluyken yapın. Hat doluyken test için arka planda büyük bir indirme veya yükleme başlatın; 30 saniye sabit yükte gecikmeyi artırın. Aynı testi tekrarlanabilir yapmak için sunucuyu ve zamanı not alın; farklı saatlerde ISP yoğunluğu değişebilir.`,
            `Before measuring, clarify what you want to measure: idle latency, loaded latency (bufferbloat), local network loss, Wi-Fi quality or external route. Run tests both over Ethernet and Wi-Fi, both idle and while the link is saturated. To test under load, start a large download or upload in the background and raise latency for 30 seconds. Keep the test repeatable by recording the server and time; ISP congestion varies at different hours.`
          ),
          code(
            "Temel ping, rota ve bant genişliği testleri",
            "Basic ping, route and bandwidth tests",
            `# Repeat ping tests to a public anycast address
ping -c 100 -i 0.2 -s 64 1.1.1.1 | tail -n 5
# Linux: detailed route with mtr
mtr -rwzbc 100 1.1.1.1
# TCP route test to a specific port (requires privilege for some modes)
mtr --tcp --port 443 -c 100 --report-wide example.com
# Bandwidth and jitter with iperf3 against a server you control
iperf3 -c speed.example.net -t 30 -P 4
iperf3 -c speed.example.net -u -b 10M -t 30
# Check local link errors and drops
ip -s link show
ethtool -S eth0 | grep -i -E 'err|drop|crc|fifo'`,
            "mtr, hangi atlamada gecikme veya kayıp başladığını gösterir; rapor çıktısında Loss% sütununda yalnızca belirli bir atlamada veya sonrasındaki tüm atlamalarda artış olması anlamlıdır. Tek bir atlamadaki izole kayıp çoğu zaman o yönlendiricinin ICMP'yi yavaş işlemesinden kaynaklanır. iperf3 ile hem TCP hem UDP testi yaparak jitter ölçebilirsiniz; UDP testi için sunucunuzun olması gerekir. ip -s link ve ethtool -S yerel NIC hatalarını gösterir; CRC hataları kablo veya port sorununa işaret eder.",
            "mtr shows at which hop latency or loss starts; in the report output an increase in Loss% only at one hop or at all subsequent hops is meaningful. Isolated loss at a single hop is usually that router processing ICMP slowly. With iperf3 you can measure jitter over both TCP and UDP; UDP testing requires a server you control. ip -s link and ethtool -S show local NIC errors; CRC errors point to a cable or port problem."
          ),
          table(
            ["Araç", "Ne ölçer?", "Sınırı", "Kullanım"],
            ["Tool", "What it measures", "Limitation", "Use"],
            [
              ["ping", "RTT, kayıp, jitter", "ICMP önceliklendirmesi", "Hızlı ilk test"],
              ["mtr", "Atma bazlı rota ve kayıp", "ICMP yönlendirici yanıtı", "Sorunun yerini bulma"],
              ["traceroute", "Yol ve atlama", "Tek seferlik, kayıp göstermez", "Rota değişimi kontrolü"],
              ["iperf3", "Bant genişliği, UDP jitter", "Sunucu gerektirir", "Hat kapasitesi ve doygunluk"],
              ["Flent", "Yüklü gecikme ve dağılım", "Sunucu gerektirir", "Bufferbloat ve SQM doğrulama"],
              ["Waveform Bufferbloat", "Tarayıcıdan yüklü gecikme", "Tek noktadan ölçüm", "Hızlı A/B karşılaştırması"],
              ["Oyun içi istatistik", "Gerçek oyun trafiği", "Oyuna göre değişir", "Son kullanıcı deneyimi"]
            ],
            [
              ["ping", "RTT, loss, jitter", "ICMP prioritisation", "Quick first test"],
              ["mtr", "Per-hop route and loss", "Router ICMP replies", "Locating the problem"],
              ["traceroute", "Path and hops", "One shot, no loss stats", "Checking route changes"],
              ["iperf3", "Bandwidth, UDP jitter", "Needs a server", "Link capacity and saturation"],
              ["Flent", "Loaded latency and distribution", "Needs a server", "Bufferbloat and SQM validation"],
              ["Waveform Bufferbloat", "Loaded latency from the browser", "Single vantage point", "Quick A/B comparison"],
              ["In-game stats", "Real game traffic", "Varies by game", "End-user experience"]
            ]
          ),
          p(
            `Bufferbloat testini yalnızca boş hatta değil, gerçek kullanım senaryosunda yapın: bir cihaz 4K video akışı başlatırken veya büyük bir dosya indirirken oyun oynayın. Eğer boşta ping 12 ms iken indirme sırasında 250 ms'e çıkıyorsa sorun bant genişliği değil, kuyruk yönetimidir. Bu durumda yapılacak işlem hattı hızlandırmak değil, router'da SQM/CAKE veya QoS ile kuyruğu kontrol etmektir.`,
            `Run the bufferbloat test not only on an idle link but in a real usage scenario: play while another device streams 4K video or downloads a large file. If ping is 12 ms idle and rises to 250 ms during a download, the problem is queue management, not bandwidth. In that case the fix is not to boost the line but to control the queue on the router with SQM/CAKE or QoS.`
          ),
          callout(
            "tip",
            "Ölçümlerinizi kaydedin",
            "Record your measurements",
            "Tarih, saat, sunucu, kablolu/kablosuz durum, boş/yüklü koşul ve ayar değişikliklerini not edin. Aynı koşulları tekrarlamadan önce ve sonra karşılaştırma yapmak imkânsızdır.",
            "Note the date, time, server, wired/wireless state, idle/loaded condition and setting changes. Without repeating identical conditions, before-and-after comparison is impossible."
          )
        ]
      ),
      section(
        "local-network",
        "terminal",
        "Yerel ağ: Ethernet, NIC, kablo ve Linux ağ yığını",
        "Local network: Ethernet, NIC, cabling and the Linux network stack",
        [
          p(
            `Oyun bilgisayarını mümkünse Ethernet ile router'a bağlayın. Kablosuz bağlantı, özellikle kalabalık 2,4 GHz ortamında, gecikme ve jitter'ın en sık kaynağıdır. Kablo kategorisi (Cat5e veya üstü), port hızı (100 Mbps yerine 1 Gbps) ve duplex ayarı doğrulanmalıdır. Eski veya hasarlı kablolar CRC hatalarına, kopmalara ve yeniden aktarıma yol açar. Anahtar (switch) veya powerline adaptör kullanıyorsanız bunların da gecikme ve kuyruk oluşturabileceğini unutmayın.`,
            `Connect the gaming PC to the router over Ethernet where possible. Wireless, especially in a crowded 2.4 GHz band, is the most common source of latency and jitter. Verify the cable category (Cat5e or higher), port speed (1 Gbps rather than 100 Mbps) and duplex setting. Old or damaged cables cause CRC errors, disconnects and retransmissions. If you use a switch or powerline adapters, remember they can also introduce latency and queueing.`
          ),
          code(
            "NIC hızı, hata sayacı ve güç ayarları",
            "NIC speed, error counters and power settings",
            `# Link speed, duplex and carrier state
ethtool eth0 | grep -E 'Speed|Duplex|Link detected'
# Error and drop counters
ip -s link show eth0
ethtool -S eth0 | grep -i -E 'err|drop|crc|miss|fifo'
# Offload features (test changes one at a time)
ethtool -k eth0 | grep -E 'tso|gso|gro|rx-checksum|tx-checksum'
# Disable Wake-on-LAN and power saving if they cause latency spikes
sudo ethtool -s eth0 wol d
# Check NetworkManager connection details
nmcli -f GENERAL,IP4,ETHTOOL device show eth0`,
            "Bağlantı 100 Mbps görünüyorsa kablo, port veya anahtar 1 Gbps desteklemiyor olabilir. CRC, rx_missed veya fifo hataları artıyorsa kabloyu ve portu değiştirin. TSO/GSO/GRO gibi offload'lar CPU yükünü azaltır ancak bazı sürücülerde gecikmeyi artırabilir; kapatmadan önce aynı sahnede A/B test yapın. ethtool -s ile Wake-on-LAN kapatmak, uyku sonrası bağlantı sorunlarını ve gereksiz uyanmaları azaltır.",
            "If the link shows 100 Mbps, the cable, port or switch may not support 1 Gbps. If CRC, rx_missed or fifo errors increase, replace the cable and port. Offloads such as TSO/GSO/GRO reduce CPU load but can add latency on some drivers; do an A/B test in the same scene before disabling them. Disabling Wake-on-LAN with ethtool -s reduces post-sleep link issues and unnecessary wake-ups."
          ),
          p(
            `Linux'ta ağ yığını ayarlarını körü körüne değiştirmek çoğu zaman zarar verir. TCP congestion control (BBR), rmem/wmem tamponları ve net.core ayarları sunucu ve yüksek gecikmeli hatlar için önemlidir; oyun trafiği çoğunlukla UDP olduğu için bu ayarların etkisi sınırlıdır. Yine de yerel router'da tampon şişmesini (bufferbloat) azaltmak için fq_codel/CAKE kullanmak, uç noktadaki tamponları büyütmekten çok daha etkilidir.`,
            `Blindly changing network stack settings on Linux often makes things worse. TCP congestion control (BBR), rmem/wmem buffers and net.core settings matter for servers and high-latency links; game traffic is mostly UDP so their impact is limited. Still, using fq_codel/CAKE on the local router to reduce bufferbloat is far more effective than enlarging endpoint buffers.`
          ),
          code(
            "Mevcut qdisc ve arayüz durumunu inceleme",
            "Inspecting current qdiscs and interface state",
            `# Which qdisc is active on the WAN interface?
tc qdisc show dev eth0
tc -s qdisc show dev eth0
# Interface addresses and routes
ip -br addr
ip route get 1.1.1.1
# Check for retransmits and drops
nstat -az | grep -E 'TcpRetransSegs|IpInDiscards|IpOutDiscards|Udp' | head -n 20
# Router (OpenWrt) interface status
ubus call network.interface.wan status | head -n 40`,
            "Varsayılan qdisc çoğu dağıtımda fq_codel veya pfifo_fast'tır. Oyun bilgisayarında qdisc'i değiştirmek yerine router'ın WAN çıkışında SQM kullanmak tüm cihazları korur. ip route get komutu hangi arayüz ve kaynak adresle çıkacağınızı gösterir; birden fazla ağ arayüzü varsa yanlış rotayı burada yakalayabilirsiniz.",
            "The default qdisc is fq_codel or pfifo_fast on most distributions. Instead of changing the qdisc on the gaming PC, use SQM on the router's WAN egress to protect all devices. ip route get shows which interface and source address will be used; if you have multiple interfaces you can catch the wrong route here."
          )
        ]
      ),
      section(
        "bufferbloat",
        "layers",
        "Bufferbloat, SQM ve CAKE: kuyruğu kontrol altına alın",
        "Bufferbloat, SQM and CAKE: bringing the queue under control",
        [
          p(
            `Bufferbloat, yönlendirici veya modem tamponlarının dolması ve paketlerin bu kuyrukta uzun süre beklemesidir. Hat hızına yakın bir indirme veya yükleme başladığında tamponlar dolar, oyun paketleri kuyruğun sonuna eklenir ve gecikme yüzlerce milisaniyeye çıkar. Bu sorun bant genişliği yetersizliği değildir; kuyruk yönetimi (queue management) eksikliğidir. Çözüm, router üzerinde akıllı kuyruk yönetimi (SQM) etkinleştirmek ve hattı gerçek hızın biraz altına sınırlamaktır.`,
            `Bufferbloat is the filling of router or modem buffers so that packets wait too long in the queue. When a download or upload runs near the line rate, buffers fill, game packets are appended to the end of the queue and latency rises to hundreds of milliseconds. This is not a bandwidth shortage; it is a lack of queue management. The fix is to enable smart queue management (SQM) on the router and shape the link slightly below its real rate.`
          ),
          table(
            ["Kavram", "Ne yapar?", "Nerede kullanılır?", "Not"],
            ["Concept", "What it does", "Where used", "Note"],
            [
              ["FIFO / pfifo_fast", "Basit kuyruk, öncelik yok", "Eski router ve NIC'ler", "Bufferbloat'a açık"],
              ["fq_codel", "Akışları ayırır, kuyruğu kısaltır", "Linux varsayılanı, SQM", "Hafif ve etkili"],
              ["CAKE", "Şekillendirme + kuyruk + diffserv", "OpenWrt SQM, Linux router", "İndirme ve yükleme birlikte"],
              ["QoS", "Trafiği sınıflandırır ve önceliklendirir", "Router arayüzleri", "Yanlış sınıflandırma riski"],
              ["policing", "Aşan trafiği düşürür", "ISP ve kurumsal", "Kayıp yaratır"],
              ["SQM", "Otomatik şekillendirme paketi", "OpenWrt, OPNsense", "Hat hızını doğru girin"]
            ],
            [
              ["FIFO / pfifo_fast", "Simple queue, no priority", "Old routers and NICs", "Prone to bufferbloat"],
              ["fq_codel", "Separates flows, shortens queue", "Linux default, SQM", "Light and effective"],
              ["CAKE", "Shaping + queueing + diffserv", "OpenWrt SQM, Linux router", "Handles upload and download"],
              ["QoS", "Classifies and prioritises traffic", "Router interfaces", "Misclassification risk"],
              ["Policing", "Drops excess traffic", "ISPs and enterprises", "Creates loss"],
              ["SQM", "Automated shaping bundle", "OpenWrt, OPNsense", "Enter the correct line rate"]
            ]
          ),
          p(
            `OpenWrt üzerinde SQM kurulumu için sqm-scripts ve isteğe bağlı LuCI arayüzü kurulur. Hız değerlerini speedtest sonucunun %90-95'i olarak girin; PPPoE, VLAN veya DSL hatlarında ek yük (overhead) ve bağlantı katmanı (linklayer) ayarları doğru seçilmelidir. CAKE'in piece_of_cake.qos betiği indirme ve yükleme yönlerini ayrı ayrı şekillendirir. Test sonrası yüklü gecikmede belirgin düşüş yoksa hız değerini daha da düşürün veya linklayer/overhead ayarını düzeltin.`,
            `On OpenWrt install sqm-scripts and optionally the LuCI interface. Enter the shaper rates as 90-95% of the speedtest result; on PPPoE, VLAN or DSL lines choose the correct overhead and linklayer settings. CAKE's piece_of_cake.qos script shapes upload and download separately. If loaded latency does not drop significantly after testing, lower the rates further or correct the linklayer/overhead setting.`
          ),
          code(
            "OpenWrt üzerinde SQM ve CAKE yapılandırması",
            "SQM and CAKE configuration on OpenWrt",
            `# OpenWrt 24.10+ uses apk; older releases use opkg
apk add sqm-scripts luci-app-sqm
# opkg update && opkg install sqm-scripts luci-app-sqm

# Inspect the existing queue section name
uci show sqm

# Example: WAN interface is eth1, line is 100/40 Mbps
uci set sqm.@queue[0].enabled='1'
uci set sqm.@queue[0].interface='eth1'
uci set sqm.@queue[0].download='95000'
uci set sqm.@queue[0].upload='38000'
uci set sqm.@queue[0].script='piece_of_cake.qos'
uci set sqm.@queue[0].qdisc='cake'
uci set sqm.@queue[0].linklayer='ethernet'
uci set sqm.@queue[0].overhead='0'
uci set sqm.@queue[0].ingress_ecn='ECN'
uci set sqm.@queue[0].egress_ecn='ECN'
uci commit sqm
/etc/init.d/sqm restart
sleep 5
tc -s qdisc show dev eth1 | head -n 30
# Runtime log for debugging
SQM_DEBUG=1 SQM_VERBOSITY_MAX=8 /etc/init.d/sqm restart`,
            "Hız değerleri kilobit cinsindendir (95000 = 95 Mbps). PPPoE bağlantılarda linklayer genellikle ethernet ve overhead 34 civarıdır; DSL'de atm/ptm ve sağlayıcınızın verdiği değerler kullanılır. tc çıktısında cake qdisc ve istatistikler görünmelidir. SQM_DEBUG çıktısı kurulumun neden başarısız olduğunu gösterir; işiniz bitince debug'ı kapatın.",
            "Rate values are in kilobits per second (95000 = 95 Mbps). On PPPoE connections linklayer is usually ethernet and overhead around 34; on DSL use atm/ptm and the values from your provider. The tc output should show the cake qdisc and statistics. SQM_DEBUG output shows why setup failed; turn debugging off when done."
          ),
          p(
            `OpenWrt kullanmıyorsanız SQM'ye benzer şekilde Linux tabanlı bir router'da tc ve CAKE kullanabilirsiniz. Aşağıdaki örnek yalnızca çıkış (egress) yönünü şekillendirir; indirme yönü için IFB cihazı ve ingress qdisc gerekir. Router donanımınızın NAT offload özelliği açıksa SQM yanlış çalışabilir veya devre dışı kalabilir; OpenWrt'de firewall ayarlarında software/hardware flow offloading seçeneklerini kapatmanız gerekebilir.`,
            `If you do not use OpenWrt you can use tc and CAKE on a Linux-based router similarly. The example below shapes egress only; download shaping needs an IFB device and ingress qdisc. If your router's NAT offload is enabled, SQM may work incorrectly or be bypassed; on OpenWrt you may need to disable software/hardware flow offloading in firewall settings.`
          ),
          code(
            "Linux router'da CAKE ile çıkış şekillendirme",
            "Egress shaping with CAKE on a Linux router",
            `# Replace 95mbit with 95% of the real upload rate
sudo tc qdisc replace dev eth0 root cake bandwidth 95mbit diffserv4 dual-srchost nat
sudo tc -s qdisc show dev eth0
# Example fq_codel queue on an interface
sudo tc qdisc replace dev eth0 root fq_codel limit 1024 ecn
# Remove shaping and return to default
sudo tc qdisc del dev eth0 root`,
            "CAKE'te bandwidth değeri gerçek çıkış hızının altında olmalıdır; yüksek girerseniz kuyruk şişmeye devam eder. diffserv4 dört öncelik seviyesi sunar; nat içeriden dışarıya yapılan bağlantılarda adil paylaşımı iyileştirir. Kapalı firmware kullanan router'larda bu komutlar çalışmaz; orada üreticinin QoS veya cihaz önceliklendirme ayarları kullanılır.",
            "The CAKE bandwidth value must be below the real egress rate; if set too high, the queue keeps growing. diffserv4 provides four priority levels; nat improves fair sharing for connections initiated from inside. These commands do not work on closed-firmware routers; there you use the vendor's QoS or device prioritisation settings."
          ),
          callout(
            "warn",
            "Hat hızını yüzde 100 yazmayın",
            "Do not enter 100% of the line rate",
            "Şekillendirici hız gerçek hattın altında olmalıdır; aksi halde modem veya ISP kuyruğu devreye girer ve bufferbloat geri döner. Test sonucunun %90-95'i iyi bir başlangıçtır; ölçümle ayarlayın.",
            "The shaper rate must be below the real line rate; otherwise the modem or ISP queue engages and bufferbloat returns. 90-95% of the speedtest result is a good start; tune it by measuring."
          )
        ]
      ),
      section(
        "qos",
        "filter",
        "QoS, DSCP ve trafik sınıflandırma",
        "QoS, DSCP and traffic classification",
        [
          p(
            `QoS (Quality of Service), trafiği sınıflarına ayırıp bazı paketlere öncelik veren mekanizmaların genel adıdır. Ev router'larında QoS genellikle cihaz veya uygulama önceliği olarak sunulur; kurumsal ağlarda DSCP işaretleme, sınıf tabanlı kuyruk (CBQ/HFSC) ve bant genişliği garantileri kullanılır. Oyun trafiği küçük UDP paketlerinden oluşur; asıl sorun bant genişliği değil, bu paketlerin büyük indirme paketlerinin arkasında beklemesidir. Bu nedenle QoS, SQM ile birlikte kullanıldığında daha anlamlıdır.`,
            `QoS (Quality of Service) is the umbrella term for mechanisms that classify traffic and prioritise some packets. On home routers QoS is usually presented as device or application priority; enterprise networks use DSCP marking, class-based queues (CBQ/HFSC) and bandwidth guarantees. Game traffic consists of small UDP packets; the problem is not bandwidth but these packets waiting behind large download packets. Therefore QoS makes more sense when combined with SQM.`
          ),
          table(
            ["Yaklaşım", "Avantaj", "Dezavantaj", "Uygun ortam"],
            ["Approach", "Advantage", "Disadvantage", "Suitable for"],
            [
              ["SQM / CAKE", "Tüm akışları adil ve düşük kuyrukla yönetir", "CPU kullanır, offload'u kapatabilir", "Ev ve küçük ofis router'ı"],
              ["Cihaz önceliği", "Basit, arayüzden yönetilir", "Oyun cihazı yoğunken her şeyi ezebilir", "Kolay çözüm arayanlar"],
              ["Port/protokol kuralı", "Oyun portlarını hedefler", "Oyun portları değişir, şifreli trafik görünmez", "Sabit sunuculu oyunlar"],
              ["DSCP işaretleme", "Standart, ölçeklenebilir", "Ev router'ları genelde yok sayar", "Kurumsal ağlar"],
              ["Bant genişliği sınırı", "Bufferbloat'ı dolaylı azaltır", "Tüm trafiği kısar", "Hızlı geçici çözüm"]
            ],
            [
              ["SQM / CAKE", "Fairly manages all flows with short queues", "Uses CPU, may require disabling offload", "Home and small office routers"],
              ["Device priority", "Simple, managed from UI", "Can starve everything when the gaming PC is busy", "Those wanting a simple fix"],
              ["Port/protocol rule", "Targets game ports", "Game ports change, encrypted traffic is invisible", "Games with fixed servers"],
              ["DSCP marking", "Standard, scalable", "Home routers usually ignore it", "Enterprise networks"],
              ["Bandwidth limit", "Indirectly reduces bufferbloat", "Throttles all traffic", "Quick workaround"]
            ]
          ),
          p(
            `Ev ağında en sağlam yaklaşım, router'da SQM'yi etkinleştirip hattı gerçek hızın biraz altına şekillendirmek, ardından oyun oynadığınız cihazı kabloyla bağlamak ve gerekirse o cihaz için basit bir öncelik kuralı eklemektir. Yalnızca "oyun modu" etiketli QoS'ye güvenmek, router üreticisinin kural setine ve trafik tanımasına bağımlıdır; bazı modellerde oyun trafiği yanlış sınıflandırılır veya indirme sırasında gecikme yine yükselir. Kural eklerken port numaralarını değil, mümkünse cihazın IP/MAC adresini veya yerel kullanıcı profilini hedefleyin; DHCP rezervasyonu ile cihaz IP'sini sabitleyin.`,
            `The most robust home approach is to enable SQM on the router, shape the line slightly below its real rate, connect the gaming device over Ethernet and add a simple priority rule for that device if needed. Relying only on a "game mode" QoS depends on the vendor's rule set and traffic detection; some models misclassify game traffic or latency still rises during downloads. When adding rules, target the device's IP/MAC address or a local user profile rather than port numbers; pin the device IP with a DHCP reservation.`
          ),
          code(
            "nftables ile basit DSCP işaretleme ve sayaç",
            "Simple DSCP marking and counters with nftables",
            `# Mark outbound game traffic from the gaming PC (example port rule)
sudo nft add table inet qos
sudo nft add chain inet qos mark '{ type route hook output priority mangle; policy accept; }'
sudo nft add rule inet qos mark ip saddr 192.168.1.50 udp dpt 27015 ip dscp set ef
sudo nft add rule inet qos mark ip saddr 192.168.1.50 tcp dport 443 ip dscp set af21
# Inspect rules and counters
sudo nft list chain inet qos mark
sudo nft -a list ruleset | head -n 60
# Wireshark capture of game traffic (replace interface)
sudo tcpdump -i eth0 -nn -s0 -w game.pcap 'udp and host 203.0.113.10'`,
            "DSCP işaretleme yalnızca ağdaki diğer cihazlar DSCP'ye saygı gösteriyorsa işe yarar; çoğu ev router'ı ve ISP bunu yok sayar. Yine de kendi Linux router'ınızda CAKE diffserv4 ile birlikte kullanabilirsiniz. Port tabanlı kurallar oyun güncellemeleriyle değişebilir; tcpdump ile gerçek oyun trafiğinin portlarını ve hedef adreslerini doğrulayın.",
            "DSCP marking only helps if other devices on the path honour DSCP; most home routers and ISPs ignore it. Still, you can combine it with CAKE diffserv4 on your own Linux router. Port-based rules can change with game updates; verify the real game traffic ports and destination addresses with tcpdump."
          ),
          callout(
            "info",
            "QoS tek başına sihirli değildir",
            "QoS is not magic on its own",
            "QoS öncelik sırasını değiştirir, kuyruğu kısaltmaz. Kuyruk şişmesi devam ediyorsa gecikme yine yükselir. Önce SQM/CAKE ile kuyruğu kontrol edin, QoS'yi ince ayar katmanı olarak kullanın.",
            "QoS changes priority order, it does not shorten the queue. If the queue keeps growing, latency still rises. Control the queue first with SQM/CAKE and use QoS as a fine-tuning layer."
          )
        ]
      ),
      section(
        "router-tuning",
        "wifi",
        "Router ve Wi-Fi: doğru mod, kanal ve ayarlar",
        "Router and Wi-Fi: correct mode, channel and settings",
        [
          p(
            `Ev router'ınızı mümkünse köprü (bridge) moduna alıp yönlendirmeyi kendi OpenWrt/OPNsense cihazınıza bırakın; çift NAT hem gecikmeyi hem de port yönlendirme karmaşıklığını artırır. Kullanılamıyorsa router'ın WAN'da NAT offload ayarını SQM ile birlikte test edin. Wi-Fi tarafında 5 GHz veya 6 GHz bandını tercih edin, 80 MHz kanal genişliği genellikle yeterlidir; 160 MHz kalabalık ortamda daha fazla girişime ve yeniden iletimlere yol açabilir. Kanal seçimini komşu ağlara göre yapın ve kanal otomatik seçimden mümkünse sabit kanala geçin.`,
            `If possible, put the ISP router into bridge mode and let your own OpenWrt/OPNsense device route; double NAT increases both latency and port forwarding complexity. If not possible, test the router's WAN NAT offload together with SQM. On Wi-Fi prefer 5 GHz or 6 GHz, 80 MHz channel width is usually enough; 160 MHz in crowded environments can cause more interference and retransmissions. Choose the channel based on neighbouring networks and prefer a fixed channel over auto selection where possible.`
          ),
          table(
            ["Ayar", "Düşük gecikme için öneri", "Neden?"],
            ["Setting", "Recommendation for low latency", "Why?"],
            [
              ["Bant", "5 GHz / 6 GHz", "Daha az girişim, daha yüksek kapasite"],
              ["Kanal genişliği", "80 MHz (veya 40 MHz kalabalıkta)", "Daha az girişim ve yeniden iletim"],
              ["Kanal", "Komşulara göre sabit", "Otomatik tarama kesintisi yapabilir"],
              ["Güç", "Orta-yüksek, gereksiz maksimum değil", "Aşırı güç girişim yaratır"],
              ["MU-MIMO / beamforming", "Açık (test edin)", "Çoklu istemcide faydalı"],
              ["WMM", "Açık", "Kablosuz QoS için gerekli"],
              ["AirTime fairness", "Açık", "Yavaş istemcilerin bandı doldurmasını önler"],
              ["Mesh backhaul", "Kablolu veya 6 GHz", "Kablosuz tek bant backhaul gecikme ekler"]
            ],
            [
              ["Band", "5 GHz / 6 GHz", "Less interference, higher capacity"],
              ["Channel width", "80 MHz (or 40 MHz in crowded areas)", "Less interference and retransmission"],
              ["Channel", "Fixed based on neighbours", "Auto scanning can cause dropouts"],
              ["Power", "Medium-high, not needlessly maximum", "Excessive power creates interference"],
              ["MU-MIMO / beamforming", "On (test it)", "Helpful with multiple clients"],
              ["WMM", "On", "Required for wireless QoS"],
              ["AirTime fairness", "On", "Prevents slow clients from hogging airtime"],
              ["Mesh backhaul", "Wired or 6 GHz", "Single-band wireless backhaul adds latency"]
            ]
          ),
          code(
            "Wi-Fi analizi ve güç tasarrufunu kapatma",
            "Wi-Fi analysis and disabling power saving",
            `# List visible networks (Linux)
nmcli -f IN-USE,SSID,CHAN,FREQ,SIGNAL,RATE,SECURITY dev wifi list
# Current link quality
iw dev wlan0 link
# Disable Wi-Fi power saving for the current session
sudo iw dev wlan0 set power_save off
# Check available channels and congestion (2.4/5 GHz)
sudo iw dev wlan0 scan | grep -E 'DS Parameter set|frequency:|SSID:' | head -n 40
# Router side: OpenWrt wireless status
iwinfo
iwinfo wlan0 info`,
            "iw list komutu adaptörün desteklediği bantları ve modları gösterir. Power save kapatmak özellikle dizüstülerde jitter'ı azaltabilir ancak pil tüketimini artırır; oyun sırasında prize takılıysanız kapatabilirsiniz. Kanal taramasında 5 GHz'de daha az komşu olan kanalı seçin; 149-165 gibi üst kanallar bazı bölgelerde daha az kullanılır. iwinfo OpenWrt üzerinde bağlı istemcilerin sinyal ve hızını gösterir.",
            "iw list shows the bands and modes supported by the adapter. Disabling power save can reduce jitter especially on laptops but increases battery use; if you are plugged in while gaming you can turn it off. In the channel scan choose a 5 GHz channel with fewer neighbours; upper channels such as 149-165 are less used in some regions. iwinfo on OpenWrt shows connected clients' signal and rate."
          ),
          p(
            `Kablosuz oyun oynamak zorundaysanız, bilgisayar ile router arasındaki mesafeyi kısaltın ve arada duvar, metal veya mikrodalga gibi engeller bırakmayın. Wi-Fi 6E/7 destekli cihazlarda 6 GHz bandı düşük gecikme için en iyi seçenektir ancak menzili daha kısadır. Mesh sistemlerde ana üniteye kablolu bağlanan uydu düğümler gecikmeyi belirgin biçimde azaltır; kablosuz tek bantlı tekrarlayıcılar (repeater) her paketi iki kez kablosuzdan geçirdiği için gecikmeyi ikiye katlayabilir.`,
            `If you must play wirelessly, shorten the distance between the PC and router and avoid walls, metal or microwaves in between. On Wi-Fi 6E/7 devices the 6 GHz band is the best choice for low latency but has shorter range. In mesh systems, satellite nodes wired to the main unit significantly reduce latency; single-band wireless repeaters send every packet over Wi-Fi twice and can double latency.`
          ),
          callout(
            "warn",
            "Kablosuz tekrarlayıcı ve powerline riski",
            "Wireless repeater and powerline risk",
            "Kablosuz tekrarlayıcılar ve powerline adaptörler bant genişliği reklamlarının vaat ettiği gibi düşük gecikme sunmaz. Oyun için mümkünse doğrudan Ethernet veya kablolu mesh backhaul kullanın.",
            "Wireless repeaters and powerline adapters do not deliver the low latency their bandwidth ads suggest. For gaming use direct Ethernet or wired mesh backhaul where possible."
          )
        ]
      ),
      section(
        "routing-peering",
        "globe",
        "Yönlendirme, peering ve oyun sunucusu seçimi",
        "Routing, peering and game server selection",
        [
          p(
            `İnternet bir dizi otonom sistemden (AS) oluşur ve trafiğiniz ISP'nizden oyun sunucusunun barındırıldığı ağa kadar birkaç ara noktadan geçer. Ping değerinizi belirleyen temel etken fiber/mesafe değil, trafiğin hangi peering noktalarından ve hangi veri merkezinden geçtiğidir. Aynı şehirdeki bir sunucuya 70 ms, başka bir ülkedeki sunucuya 35 ms gidebilir. Bu nedenle oyunlarda sunucu bölgesi seçimini, oyunun sunucu listesini veya sunucu tarayıcısını kontrol edin; mümkünse en yakın coğrafi bölgeyi değil, en düşük RTT veren bölgeyi seçin.`,
            `The Internet is a set of autonomous systems (AS) and your traffic passes through several hops from your ISP to the network hosting the game server. Your ping is determined not primarily by fibre or distance but by which peering points and data centre the traffic traverses. A server in the same city can be 70 ms away while a server in another country is 35 ms. So check server region selection, server lists or the server browser; where possible choose the region with the lowest RTT, not simply the nearest geography.`
          ),
          code(
            "Rota analizi ve peering kontrolü",
            "Route analysis and peering checks",
            `# Show the path and per-hop loss with AS numbers
mtr -rwzbc 50 1.1.1.1
# Test TCP 443 path to a game or platform endpoint
mtr --tcp --port 443 -c 50 --report-wide store.steampowered.com
# Inspect the first hop and local gateway
ip route
ping -c 5 192.168.1.1
# Compare routes at different times of day
mtr -n -c 100 --report 8.8.8.8 > mtr-evening.txt
# Check MTU and path MTU
ping -M do -s 1472 -c 3 1.1.1.1`,
            "mtr çıktısındaki AS numaraları trafiğin hangi ağlardan geçtiğini gösterir. Aynı atlamada süre gün içinde büyük değişim gösteriyorsa ISP yoğunluğu veya peering tıkanıklığı olabilir. ping -M do -s 1472 path MTU'nun en az 1500 bayt olduğunu sınar; başarısız olursa VPN, PPPoE veya tünel ayarlarında MTU sorunu olabilir. Yönlendirme üzerinde doğrudan kontrolünüz yoktur; ancak ISP seçimi, oyun sunucusu bölgesi ve VPN gibi araçlarla dolaylı etki edebilirsiniz.",
            "AS numbers in mtr output show which networks your traffic traverses. If latency at the same hop varies greatly during the day, it may be ISP congestion or peering saturation. ping -M do -s 1472 tests that path MTU is at least 1500 bytes; if it fails there may be an MTU issue with VPN, PPPoE or a tunnel. You have no direct control over routing; however you can influence it indirectly through ISP choice, game server region and tools such as VPNs."
          ),
          table(
            ["Durum", "Belirti", "Anlamı", "Aksiyon"],
            ["Situation", "Symptom", "Meaning", "Action"],
            [
              ["İlk atlamada gecikme", "Yerel router 5+ ms", "Router veya Wi-Fi sorunu", "Kablo, router CPU, SQM"],
              ["ISP atlamasında jitter", "Aynı atlamada dalgalanma", "Erişim ağı/yoğunluk", "ISP'ye bildirim, saat değiştirme"],
              ["Peering sonrası sıçrama", "Belirli bir atlamadan sonra artış", "Peering veya hedef ağ", "Sunucu bölgesi değiştirme"],
              ["Akşam saatlerinde artış", "Prime-time yükü", "Yerel yoğunluk", "SQM, QoS, farklı sağlayıcı"],
              ["Tek hedefte yüksek ping", "Diğer sunucular normal", "Hedef sunucu/rota", "Başka bölge veya sunucu seçin"],
              ["Tüm hedefler yüksek", "İlk atlamada yüksek", "Yerel ağ veya modem", "Yerel ağ teşhisi"]
            ],
            [
              ["Latency at first hop", "Local router 5+ ms", "Router or Wi-Fi issue", "Cable, router CPU, SQM"],
              ["Jitter at ISP hop", "Variation at the same hop", "Access network/congestion", "Report to ISP, change time"],
              ["Jump after peering", "Increase after a specific hop", "Peering or destination network", "Change server region"],
              ["Evening increase", "Prime-time load", "Local congestion", "SQM, QoS, different provider"],
              ["High ping to one host", "Other servers normal", "Destination server/route", "Choose another region or server"],
              ["All destinations high", "High at first hop", "Local network or modem", "Local network diagnosis"]
            ]
          ),
          callout(
            "info",
            "VPN ping'i düşürmez, rotayı değiştirir",
            "VPN does not lower ping, it changes the route",
            "VPN trafiğinizi farklı bir yola sokar. Daha iyi bir peering noktasına denk gelirse ping düşebilir; çoğu zaman şifreleme ve ek atlama nedeniyle ping artar. Aynı sunucuya VPN'li ve VPN'siz mtr ölçümü yapmadan karar vermeyin.",
            "A VPN sends your traffic along a different path. If it happens to reach a better peering point ping may drop; most of the time encryption and an extra hop increase it. Do not decide without an mtr comparison to the same server with and without the VPN."
          )
        ]
      ),
      section(
        "nat-ipv6",
        "network",
        "NAT, port yönlendirme, UPnP ve IPv6",
        "NAT, port forwarding, UPnP and IPv6",
        [
          p(
            `Ev ağlarında NAT, özel IP adreslerini tek bir genel IP arkasında paylaştırır. Oyunlarda NAT tipi (Açık, Orta, Sıkı) eşleştirme ve bağlantı kalitesini etkiler. Sıkı NAT'ta bazı oyunculara bağlanamazsınız, sesli sohbet veya lobi özellikleri çalışmayabilir. Çözüm için ya UPnP/NAT-PMP etkin olmalı ya da oyunun kullandığı portlar cihazınıza yönlendirilmelidir. CGNAT (taşıyıcı sınıfı NAT) kullanıyorsanız dışarıdan gelen bağlantılar hiç ulaşmaz; bu durumda IPv6, sağlayıcıdan genel IP talebi veya tünel çözümleri gerekir.`,
            `In home networks NAT shares a single public IP behind private addresses. In games NAT type (Open, Moderate, Strict) affects matchmaking and connection quality. With strict NAT you cannot connect to some players and voice chat or lobby features may fail. The fix is either to enable UPnP/NAT-PMP or forward the game's ports to your device. If you are behind CGNAT (carrier-grade NAT), inbound connections never arrive; in that case you need IPv6, a public IP request from the provider or tunnel solutions.`
          ),
          table(
            ["NAT durumu", "Belirti", "Kontrol", "Çözüm"],
            ["NAT state", "Symptom", "Check", "Fix"],
            [
              ["Açık NAT", "Tüm lobiler çalışır", "Oyun ağ testi", "Değişiklik gerekmez"],
              ["Orta NAT", "Bazı oyunculara bağlanamama", "UPnP kapalı olabilir", "UPnP veya port yönlendirme"],
              ["Sıkı NAT", "Lobi/ses sorunları", "Çift NAT veya CGNAT", "Köprü mod, port yönlendirme, genel IP"],
              ["CGNAT", "Port yönlendirme işe yaramaz", "WAN IP özel aralıkta", "IPv6, genel IP, tünel"],
              ["Çift NAT", "Port yönlendirme tutmuyor", "İki router zinciri", "Birini köprü moduna alın"],
              ["IPv6 kapalı", "Yeni oyunlarda bağlantı sorunu", "Test sitesi / router durumu", "IPv6 etkinleştir, güvenlik duvarı kuralları"]
            ],
            [
              ["Open NAT", "All lobbies work", "In-game network test", "No change needed"],
              ["Moderate NAT", "Cannot connect to some players", "UPnP may be off", "UPnP or port forwarding"],
              ["Strict NAT", "Lobby/voice problems", "Double NAT or CGNAT", "Bridge mode, port forwarding, public IP"],
              ["CGNAT", "Port forwarding does not work", "WAN IP in private range", "IPv6, public IP, tunnel"],
              ["Double NAT", "Port forwarding does not stick", "Two-router chain", "Put one in bridge mode"],
              ["IPv6 disabled", "Connection issues in newer games", "Test site / router state", "Enable IPv6, firewall rules"]
            ]
          ),
          code(
            "NAT, UPnP ve IPv6 kontrolü",
            "NAT, UPnP and IPv6 checks",
            `# Linux: check default route, addresses and IPv6
ip -6 addr show scope global
ip -6 route show default
# Check UPnP mappings if miniupnpc is installed
upnpc -s
upnpc -l
# Windows PowerShell
Get-NetIPAddress -AddressFamily IPv6 | Select-Object InterfaceAlias,IPAddress,PrefixOrigin
Get-NetRoute -DestinationPrefix ::/0
Test-NetConnection example.com -Port 443
# Router (OpenWrt): inspect WAN address and firewall
ubus call network.interface.wan status | grep -E 'address|ipv6|proto'
uci show firewall | grep -i -E 'forward|masq|synflood' | head -n 30`,
            "WAN IP adresiniz 100.64.0.0/10, 10.0.0.0/8, 172.16.0.0/12 veya 192.168.0.0/16 aralığındaysa CGNAT veya çift NAT olabilir. upnpc -l mevcut port eşlemelerini listeler. IPv6 genel adres ve varsayılan rota varsa çalışıyordur; ancak firewall'ın IPv6 bağlantılarını engellemediğinden emin olun. IPv6'da NAT yoktur; cihaz doğrudan internete açıktır, bu yüzden güvenlik duvarı kuralları önemlidir.",
            "If your WAN IP is in 100.64.0.0/10, 10.0.0.0/8, 172.16.0.0/12 or 192.168.0.0/16 you may be behind CGNAT or double NAT. upnpc -l lists existing port mappings. If you have a global IPv6 address and default route, IPv6 works; but make sure the firewall does not block IPv6 connections. There is no NAT in IPv6; devices are directly reachable from the Internet, so firewall rules matter."
          ),
          p(
            `Port yönlendirme yaparken yalnızca gereken portları ve yalnızca oyun cihazının sabit IP'sine yönlendirin. UPnP'yi etkinleştirmek kolaydır ancak ağdaki her uygulamanın port açmasına izin verir; güvenilir bir ev ağında kabul edilebilir, misafir ağında değildir. Yönlendirici arkasında birden fazla konsol varsa UPnP çakışmalarını veya oyunun farklı portları kullanmasını göz önünde bulundurun. IPv6'da port yönlendirme yerine firewall kuralıyla belirli cihaza izin verilir; gelen bağlantılar için bilinçli bir açık oluşturmadıkça varsayılan red politikası korunmalıdır.`,
            `When forwarding ports, forward only the required ports and only to the game device's static IP. Enabling UPnP is easy but lets any application on the network open ports; acceptable on a trusted home network, not on a guest network. If there are multiple consoles behind the router, consider UPnP conflicts or games using different ports. On IPv6, instead of port forwarding a firewall rule permits a specific device; unless you deliberately create an opening for inbound connections, keep the default deny policy.`
          ),
          callout(
            "warn",
            "Güvenlik: Port yönlendirmeyi minimumda tutun",
            "Security: keep port forwarding to a minimum",
            "Oyun için 1-3 port yönlendirmek yeterlidir. Tüm portları DMZ'ye açmak veya uzaktan yönetim portlarını dışarıya açmak cihazı internete doğrudan maruz bırakır. Yönlendirme kurallarını yılda bir gözden geçirin.",
            "Forwarding 1-3 ports for a game is enough. Opening all ports to a DMZ or exposing remote management ports exposes the device directly to the Internet. Review forwarding rules once a year."
          )
        ]
      ),
      section(
        "packet-loss",
        "alert-circle",
        "Paket kaybı, tcpdump ve Wireshark ile teşhis",
        "Packet loss diagnosis with tcpdump and Wireshark",
        [
          p(
            `Paket kaybı, oyun deneyimini ping'den daha sert etkileyebilir. Yerel ağda kayıp varsa önce kablodan, porttan, NIC sürücüsünden ve Wi-Fi bağlantısından şüphelenin. Dış ağda kayıp varsa mtr ile hangi atlamada başladığını bulun ve aynı anda hem oyun sunucusuna hem de 1.1.1.1 gibi bilinen bir hedefe test yaparak sorunun genel mi yoksa hedefe özgü mü olduğunu ayırın. Kayıp oranı yüksekse ve oyun içi istatistiklerde de görünüyorsa router, modem veya ISP tarafında müdahale gerekir.`,
            `Packet loss can affect the game experience more severely than ping. If there is loss on the local network, suspect the cable, port, NIC driver and Wi-Fi link first. If loss is on the external network, find the hop where it starts with mtr and test both the game server and a known target such as 1.1.1.1 at the same time to separate general from destination-specific issues. If the loss rate is high and also visible in in-game statistics, action is needed at the router, modem or ISP.`
          ),
          code(
            "Paket kaybı ve arayüz istatistikleri",
            "Packet loss and interface statistics",
            `# Interface error counters before and after a test
ip -s link show eth0
ethtool -S eth0 | grep -i -E 'err|drop|crc|fifo|miss'
# Capture only game traffic for analysis
sudo tcpdump -i eth0 -nn -s0 -w game.pcap 'udp and host 203.0.113.10'
# Quick statistics on a capture file
sudo tcpdump -nn -r game.pcap | wc -l
# Check ICMP and UDP errors on the host
nstat -az | grep -E 'Icmp|Udp|IpInDiscards|IpOutDiscards'
# Check Wi-Fi retries and signal (Linux)
iw dev wlan0 station dump | grep -E 'signal|tx failed|tx retries|rx drop'
# Router syslog for link flaps
logread | grep -i -E 'link|carrier|dsl|ppp' | tail -n 40`,
            "Bu yakalama dosyasını Wireshark'ta açarak kayıp paketleri, yeniden iletimleri, çift yönlü gecikmeyi ve protokol hatalarını inceleyebilirsiniz. Wi-Fi istasyon dökümünde tx retries ve tx failed değerleri yüksekse kablosuz bağlantı sorunludur; kanal değiştirmek veya kabloya geçmek gerekir. logread çıktısında link carrier düşüşleri modem/kablo sorununa işaret eder. Yakalama dosyaları kişisel veri içerebilir; paylaşmadan önce temizleyin.",
            "Open the capture file in Wireshark to inspect lost packets, retransmissions, round-trip delay and protocol errors. If tx retries and tx failed values are high in the Wi-Fi station dump, the wireless link is problematic; change channel or move to cable. Link carrier drops in logread point to a modem/cable issue. Capture files may contain personal data; sanitise them before sharing."
          ),
          p(
            `Kayıp tanısında izole edilmiş tek atlama kaybına aldanmayın: bir yönlendirici ICMP TTL süresi dolan paketlere yanıt veremiyor olabilir, ancak trafiği sorunsuz iletiyor olabilir. Gerçek kayıp, mtr çıktısında son hedefte veya bir atlamadan sonraki tüm atlamalarda görülür. Ayrıca TCP tabanlı hız testleri kaybı gizleyebilir; oyun trafiği UDP olduğu için UDP tabanlı ölçüm (iperf3 -u veya oyun içi istatistik) daha temsilidir.`,
            `Do not be fooled by isolated single-hop loss in diagnostics: a router may fail to answer ICMP TTL-expired packets while forwarding traffic fine. Real loss appears at the final target or at all hops after a given hop in mtr. Also TCP-based speed tests can hide loss; because game traffic is UDP, a UDP-based measurement (iperf3 -u or in-game stats) is more representative.`
          ),
          callout(
            "tip",
            "Kayıp ve gecikmeyi birlikte değerlendirin",
            "Evaluate loss and latency together",
            "Yüksek ping ama sıfır kayıp genellikle coğrafi mesafe veya yönlendirme sorunudur. Düşük ping ama yüksek kayıp ise yerel ağ, modem veya ISP'de paket düşürme olduğunu gösterir. İkisini birlikte yorumlayın.",
            "High ping with zero loss is usually distance or routing. Low ping with high loss indicates drops on the local network, modem or ISP. Interpret the two together."
          )
        ]
      ),
      section(
        "vpn-tunnels",
        "lock",
        "VPN, tüneller ve gecikme etkisi",
        "VPN, tunnels and the effect on latency",
        [
          p(
            `VPN, trafiğinizi şifreli bir tünelden geçirip farklı bir çıkış noktasından internete gönderir. Bu iki etki yaratır: ek bir atlama ve şifreleme/encapsulation gecikmesi (genellikle 1-10 ms) ekler, ancak bazen daha iyi bir peering veya daha kısa bir yol sunabilir. Oyun için VPN kullanacaksanız sunucu konumunu oyun sunucusuna yakın seçin, WireGuard gibi hafif bir protokol kullanın ve split tunneling ile yalnızca oyun trafiğini tünele yönlendirin. "Ping düşürücü VPN" iddialarını kendi ölçümünüzle doğrulayın.`,
            `A VPN sends your traffic through an encrypted tunnel and out from a different exit point. This has two effects: it adds an extra hop and encryption/encapsulation latency (usually 1-10 ms), but sometimes offers a better peering or shorter path. If you use a VPN for gaming, choose the server location close to the game server, use a lightweight protocol such as WireGuard and route only game traffic through the tunnel with split tunnelling. Verify "ping reducer VPN" claims with your own measurements.`
          ),
          table(
            ["Seçenek", "Gecikme etkisi", "Ne zaman kullanılır?", "Risk"],
            ["Option", "Latency effect", "When to use", "Risk"],
            [
              ["WireGuard", "Düşük ek yük", "Kendi sunucunuz veya güvenilir sağlayıcı", "Anahtar güvenliği"],
              ["OpenVPN (UDP)", "Orta ek yük", "Uyumluluk gerektiğinde", "Daha yüksek CPU"],
              ["Split tunnel", "Yalnızca seçili trafik etkilenir", "Oyun + yerel ağ erişimi", "Yanlış AllowedIPs yapılandırması"],
              ["Full tunnel", "Tüm trafik tünelden", "Gizlilik öncelikliyse", "Tüm gecikme artar"],
              ["Proxy / SOCKS", "Oyun UDP'sini desteklemeyebilir", "Tarayıcı ve TCP uygulamaları", "Oyun için uygun değil"],
              ["Game booster VPN", "Değişken", "Rota iyileştirmesi iddiası", "Pazarlama, ölçüm gerekli"]
            ],
            [
              ["WireGuard", "Low overhead", "Own server or trusted provider", "Key security"],
              ["OpenVPN (UDP)", "Medium overhead", "When compatibility is required", "Higher CPU use"],
              ["Split tunnel", "Only selected traffic affected", "Gaming + local network access", "Misconfigured AllowedIPs"],
              ["Full tunnel", "All traffic through tunnel", "When privacy is the priority", "All latency increases"],
              ["Proxy / SOCKS", "May not support game UDP", "Browser and TCP apps", "Not suitable for gaming"],
              ["Game booster VPN", "Variable", "Route improvement claim", "Marketing, measurement needed"]
            ]
          ),
          code(
            "WireGuard ile split tunneling ve gecikme testi",
            "Split tunnelling and latency test with WireGuard",
            `# /etc/wireguard/wg0.conf - split tunnel example
[Interface]
PrivateKey = <client-private-key>
Address = 10.8.0.2/32
DNS = 10.8.0.1
MTU = 1420

[Peer]
PublicKey = <server-public-key>
Endpoint = vpn.example.com:51820
AllowedIPs = 10.8.0.0/24, 203.0.113.0/24
PersistentKeepalive = 25

# Bring it up and compare latency
sudo wg-quick up wg0
mtr -rwzbc 50 203.0.113.10
mtr -rwzbc 50 1.1.1.1
sudo wg-quick down wg0
# Check handshake and transfer counters
sudo wg show`,
            "AllowedIPs yalnızca tünele gidecek ağları listeler; 0.0.0.0/0 yazarsanız tüm trafik tünellenir. MTU değerini PPPoE veya mobil ağlarda gerekirse düşürün; çok büyük MTU parçalanmaya ve gecikmeye yol açar. wg show güncel el sıkışma zamanını ve aktarılan baytları gösterir. Ölçümü VPN açık ve kapalı yaparak farkı karşılaştırın.",
            "AllowedIPs lists only the networks that go through the tunnel; 0.0.0.0/0 sends all traffic through it. Lower MTU if needed on PPPoE or mobile networks; too large an MTU causes fragmentation and latency. wg show displays the latest handshake time and transferred bytes. Compare measurements with the VPN on and off."
          ),
          callout(
            "warn",
            "VPN, gecikmeyi garanti etmez",
            "A VPN does not guarantee lower latency",
            "Aynı sunucuya VPN'li ve VPN'siz mtr ölçümü yapın. Ek atlama ve şifreleme nedeniyle ping genellikle artar; yalnızca rota belirgin biçimde iyileşiyorsa kazanç olur.",
            "Run mtr to the same server with and without the VPN. Ping usually increases due to the extra hop and encryption; you only gain if the route improves significantly."
          )
        ]
      ),
      section(
        "isp-escalation",
        "users",
        "ISP'ye bildirim ve hat kalitesi",
        "Reporting to the ISP and line quality",
        [
          p(
            `Sorun ISP'nin erişim ağında veya dış peering'inde ise yapabileceğiniz en etkili şey kanıtlı bir arıza kaydı açmaktır. Kayda tarih, saat, test komutları, mtr çıktısı, hat istatistikleri ve sorunun hangi oyun/sunucuda görüldüğünü ekleyin. DSL hattında SNR marjı, CRC/FEC hataları ve hat zayıflaması; fiberde optik seviye ve ONT alarmları; coax'ta downstream/upstream SNR ve düzeltilebilir hatalar önemlidir. "İnternetim yavaş" yerine "akşam 20:00-23:00 arasında 1.1.1.1'e ping 12 ms'den 80 ms'ye çıkıyor, yüklü gecikme 300 ms, mtr çıktısı ekte" demek çok daha etkilidir.`,
            `If the problem is in the ISP access network or external peering, the most effective thing you can do is open a documented fault ticket. Include the date, time, test commands, mtr output, line statistics and which game/server shows the issue. On DSL lines SNR margin, CRC/FEC errors and attenuation matter; on fibre optical levels and ONT alarms; on coax downstream/upstream SNR and corrected errors. Saying "ping to 1.1.1.1 rises from 12 ms to 80 ms between 20:00 and 23:00, loaded latency 300 ms, mtr attached" is far more effective than "my internet is slow".`
          ),
          bulletList([
            ["Hat istatistiklerini router arayüzünden not edin: SNR, CRC, FEC, attenuation, uptime.", "Record line statistics from the router UI: SNR, CRC, FEC, attenuation, uptime."],
            ["Aynı testi kablolu ve kablosuz, boş ve yüklü koşulda tekrarlayın.", "Repeat the same test wired and wireless, idle and loaded."],
            ["mtr çıktısını sayısal rapor olarak kaydedin ve ISP'ye ekleyin.", "Save mtr output as a numeric report and attach it to the ticket."],
            ["Modem/router firmware sürümünü ve kullanılan kabloyu belirtin.", "State the modem/router firmware version and the cable used."],
            ["Sorun düzeldi mi diye aynı testi onarım sonrası tekrarlayın.", "Repeat the same test after repair to check whether it is fixed."]
          ]),
          code(
            "ISP'ye gönderilecek kanıt paketi",
            "Evidence bundle to send to the ISP",
            `# Timestamped measurement files
date -u > isp-evidence.txt
mtr -rwzbc 100 1.1.1.1 >> isp-evidence.txt
ping -c 100 -i 0.2 1.1.1.1 >> isp-evidence.txt
traceroute -n -T -p 443 1.1.1.1 >> isp-evidence.txt
# Save line and interface statistics
ip -s link show >> isp-evidence.txt
ethtool -S eth0 | grep -i -E 'err|drop|crc|fifo' >> isp-evidence.txt
# Router side (OpenWrt): DSL stats if available
cat /tmp/dsl_status 2>/dev/null >> isp-evidence.txt
ubus call network.interface.wan status >> isp-evidence.txt
# Check the file before sharing
sed -n '1,120p' isp-evidence.txt`,
            "Bu paket ISP'ye hangi sorunun ne zaman ve hangi atlamada başladığını gösterir. Paylaşmadan önce dosyadan kişisel bilgileri (IP adresleri, Wi-Fi adları) temizleyin. Arıza kaydında onarım sonrası test talebini de belirtin; abonelik sözleşmenizdeki SLA ve hız taahhüdünü kontrol edin.",
            "This bundle shows the ISP when the issue occurs and at which hop it starts. Remove personal information (IP addresses, Wi-Fi names) before sharing. Ask for a post-repair test in the ticket; check the SLA and speed commitment in your subscription contract."
          )
        ]
      ),
      section(
        "troubleshooting",
        "circle-help",
        "Sorun giderme: belirti, neden ve aksiyon",
        "Troubleshooting: symptom, cause and action",
        [
          p(
            `Sorun giderme sırasında her seferinde tek bir değişkeni test edin ve önce yerel ağı, sonra router'ı, sonra ISP yolunu inceleyin. Aşağıdaki tablo yaygın belirtileri ve ilk aksiyonları özetler; her satırın altındaki komutlarla kanıt toplayabilirsiniz.`,
            `While troubleshooting, test one variable at a time and inspect the local network first, then the router, then the ISP path. The table below summarises common symptoms and first actions; collect evidence with the commands under each row.`
          ),
          table(
            ["Belirti", "Olası neden", "İlk aksiyon"],
            ["Symptom", "Likely cause", "First action"],
            [
              ["Sadece indirme sırasında ping yükseliyor", "Bufferbloat", "Router'da SQM/CAKE, hızı %90-95'e ayarla"],
              ["Oyun içi ışınlanma", "Paket kaybı", "mtr, kablo, NIC hataları, Wi-Fi"],
              ["Akşam saatlerinde düzenli yüksek ping", "ISP yoğunluğu", "mtr kaydı, ISP'ye ticket"],
              ["İlk atlamada 10+ ms", "Yerel router/Wi-Fi", "Kablo, router CPU, kanal"],
              ["Sadece oyunda yüksek ping", "Oyun sunucusu/rota", "Bölge değiştir, farklı sunucu test et"],
              ["Ses/oyun lobisi çalışmıyor", "Sıkı NAT/CGNAT", "UPnP, port yönlendirme, genel IP"],
              ["Wi-Fi'da jitter", "Kanal girişimi/retry", "5 GHz, kanal değişimi, kabloya geç"],
              ["VPN açıkken ping artıyor", "Ek atlama", "Split tunnel, yakın sunucu, VPN'siz test"],
              ["Router arayüzü yavaş", "CPU yükü/offload", "SQM CPU, offload kapat, eski donanım"]
            ],
            [
              ["Ping rises only during downloads", "Bufferbloat", "SQM/CAKE on router, set rates to 90-95%"],
              ["Teleporting in-game", "Packet loss", "mtr, cable, NIC errors, Wi-Fi"],
              ["Regularly high ping in the evening", "ISP congestion", "mtr record, ISP ticket"],
              ["10+ ms at the first hop", "Local router/Wi-Fi", "Cable, router CPU, channel"],
              ["High ping only in one game", "Game server/route", "Change region, test another server"],
              ["Lobby/voice fails", "Strict NAT/CGNAT", "UPnP, port forwarding, public IP"],
              ["Jitter on Wi-Fi", "Channel interference/retries", "5 GHz, change channel, use cable"],
              ["Ping higher with VPN", "Extra hop", "Split tunnel, closer server, test without VPN"],
              ["Router UI slow", "CPU load/offload", "SQM CPU, disable offload, old hardware"]
            ]
          ),
          code(
            "Hızlı teşhis paketi",
            "Quick diagnostic bundle",
            `# Local gateway, DNS and public path
ip route | head -n 5
ping -c 10 192.168.1.1
ping -c 10 1.1.1.1
mtr -rwzbc 30 1.1.1.1
# Interface errors
ip -s link show
# Wi-Fi details if applicable
iw dev wlan0 link
# Qdisc and shaping status on the router
tc -s qdisc show
# Router logs (OpenWrt)
logread | tail -n 60`,
            "Yerel ağ geçidine ping düşük ama 1.1.1.1'e yüksekse sorun router'dan dışarıya doğru başlıyordur. Yerel ağ geçidine ping yüksekse router veya kablosuz bağlantı sorunludur. Bu ayrımı yaptıktan sonra gereksiz değişikliklerden kaçınabilirsiniz.",
            "If ping to the local gateway is low but high to 1.1.1.1 the problem starts beyond the router. If ping to the local gateway is high the router or wireless link is the issue. After making this distinction you can avoid unnecessary changes."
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
            ["Oyun bilgisayarını Ethernet ile bağladım ve bağlantı hızını doğruladım", "I connected the gaming PC over Ethernet and verified the link speed"],
            ["Kablo ve portlarda CRC/drop hatası olmadığını kontrol ettim", "I checked that cables and ports show no CRC/drop errors"],
            ["Boş ve yüklü hat gecikmesini ölçtüm", "I measured idle and loaded latency"],
            ["Bufferbloat varsa router'da SQM/CAKE etkinleştirdim", "I enabled SQM/CAKE on the router if bufferbloat was present"],
            ["SQM hızını gerçek hattın %90-95'i olarak ayarladım", "I set the SQM rate to 90-95% of the real line"],
            ["NAT tipini kontrol ettim; UPnP veya gerekli portları yapılandırdım", "I checked NAT type and configured UPnP or required ports"],
            ["Wi-Fi kullanıyorsam 5/6 GHz ve düşük girişimli kanal seçtim", "If using Wi-Fi I chose 5/6 GHz and a low-interference channel"],
            ["Router'ın köprü modunu veya çift NAT durumunu kontrol ettim", "I checked router bridge mode or double NAT"],
            ["Oyunlarda en düşük RTT veren sunucu bölgesini seçtim", "I selected the server region with the lowest RTT in games"],
            ["VPN kullanıyorsam split tunnel ve yakın sunucu ile test ettim", "If using a VPN I tested with split tunnelling and a nearby server"],
            ["mtr ve ping çıktılarını zaman damgalı olarak sakladım", "I saved mtr and ping outputs with timestamps"],
            ["Sorun ISP kaynaklıysa kanıtlı arıza kaydı açtım", "I opened a documented fault ticket if the issue is ISP-side"]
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
            `Aşağıdaki iki ana video konuyu iki dilde ele alır: ilki İngilizce olarak bufferbloat sorununu ve QoS/SQM ile çözümünü anlatır; ikincisi Türkçe olarak oyunlardaki ping sorununu ve bufferbloat'ı ele alır. Ek videolar İngilizce olarak CAKE qdisc'ini Linux router üzerinde kurmayı, Türkçe olarak bufferbloat ve lag sorununun çözümünü inceler.`,
            `The two main videos cover the topic in two languages: the first explains the bufferbloat problem and its QoS/SQM fix in English; the second discusses game ping problems and bufferbloat in Turkish. The extras show installing the CAKE qdisc on a Linux router in English and examine bufferbloat and lag fixes in Turkish.`
          ),
          videos("", "", "", "", [
            video(
              "RAb1AWVFu3A",
              "Fix Bufferbloat! The Problem You Didn't Know You Had - Low Latency Gaming, VoIP, Web Browsing",
              "Fix Bufferbloat! The Problem You Didn't Know You Had - Low Latency Gaming, VoIP, Web Browsing",
              "Nater Tater (İngilizce)",
              "Nater Tater (English)",
              "Bufferbloat'ın neden oluştuğunu ve SQM/QoS ile yüklü gecikmeyi nasıl azaltabileceğinizi uygulamalı olarak gösterir.",
              "Shows in practice how bufferbloat occurs and how to reduce loaded latency with SQM/QoS."
            ),
            video(
              "bykFg9_28Ks",
              "Oyunlardaki Ping Sorununa Çözüm! Bufferbloat Nedir?",
              "Oyunlardaki Ping Sorununa Çözüm! Bufferbloat Nedir?",
              "Technopat (Türkçe)",
              "Technopat (Turkish)",
              "Türk Telekom altyapısı üzerinden yaşanan ping sorununu ve bufferbloat'ın nasıl teşhis edilip çözüleceğini anlatır.",
              "Discusses a ping problem on a Türk Telekom line and how bufferbloat is diagnosed and fixed."
            )
          ]),
          videos(
            "Ek videolar",
            "Extra videos",
            `İki ek kaynak: ilki İngilizce olarak Linux router üzerinde CAKE kurulumunu ve bufferbloat'ı nasıl çözdüğünü gösterir; ikincisi Türkçe olarak bufferbloat kaynaklı lag sorununu ve çözümünü inceler.`,
            `Two extras: the first demonstrates CAKE setup on a Linux router and how it fixes bufferbloat in English; the second examines bufferbloat-induced lag and its fix in Turkish.`,
            [
              video(
                "36v1aN999jo",
                "Your Internet Is Fast. Here's How to Fix the Lag. — CAKE (Part 2/2)",
                "Your Internet Is Fast. Here's How to Fix the Lag. — CAKE (Part 2/2)",
                "LinuxCloudHacks (İngilizce)",
                "LinuxCloudHacks (English)",
                "Linux router üzerinde CAKE qdisc'ini kurarak kuyruk şişmesini ve oyun gecikmesini azaltmayı gösterir.",
                "Shows installing the CAKE qdisc on a Linux router to reduce queue bloat and game latency."
              ),
              video(
                "wjFfY0XHb-g",
                "Kesin Lag Çözümü Bufferbloat Nedir?",
                "Kesin Lag Çözümü Bufferbloat Nedir?",
                "Yusuf İpek (Türkçe)",
                "Yusuf İpek (Turkish)",
                "Router QoS ayarları üzerinden bufferbloat'ın nasıl azaltılacağını Türkçe olarak anlatır.",
                "Explains in Turkish how to reduce bufferbloat through router QoS settings."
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
            `Aşağıdaki sekiz resmî kaynak bufferbloat, SQM, CAKE, kuyruk yönetimi ve ölçüm araçları konusunda birincil başvuru noktalarıdır. Router modelinize ve ISS politikanıza özel ayrıntıları kendi ortamınızda doğrulayın.`,
            `The eight official resources below are primary references for bufferbloat, SQM, CAKE, queue management and measurement tools. Verify router-specific and ISP-specific details in your own environment.`
          ),
          links("", "", [
            ext("https://www.bufferbloat.net/", "Bufferbloat.net", "Bufferbloat sorunu, aktif kuyruk yönetimi ve topluluk projeleri hakkında kapsamlı kaynak.", "Comprehensive resource on the bufferbloat problem, active queue management and community projects."),
            ext("https://openwrt.org/docs/guide-user/network/traffic-shaping/sqm", "OpenWrt SQM Documentation", "OpenWrt üzerinde SQM kurulumu, seçenekler ve hız ayarı için resmî belgeler.", "Official documentation for SQM installation, options and rate settings on OpenWrt."),
            ext("https://github.com/tohojo/sqm-scripts", "sqm-scripts", "SQM betikleri, CAKE/fq_codel yapılandırması ve hata ayıklama hakkında kaynak deposu.", "Source repository for SQM scripts, CAKE/fq_codel configuration and debugging."),
            ext("https://datatracker.ietf.org/doc/html/rfc8290", "RFC 8290: fq_codel", "Flow Queue CoDel kuyruk yönetimi algoritmasının IETF spesifikasyonu.", "IETF specification of the Flow Queue CoDel queue management algorithm."),
            ext("https://datatracker.ietf.org/doc/html/rfc8289", "RFC 8289: CoDel", "CoDel (Controlled Delay) aktif kuyruk yönetimi algoritmasının spesifikasyonu.", "Specification of the CoDel (Controlled Delay) active queue management algorithm."),
            ext("https://www.waveform.com/tools/bufferbloat", "Waveform Bufferbloat Test", "Tarayıcıdan boş ve yüklü gecikmeyi ölçen pratik bufferbloat testi.", "Practical browser-based bufferbloat test measuring idle and loaded latency."),
            ext("https://flent.org/", "Flent", "Ağ gecikmesi ve yüklü performans ölçümü için komut satırı aracı ve grafikler.", "Command-line tool and graphs for network latency and loaded performance testing."),
            ext("https://iperf.fr/", "iperf3", "Bant genişliği, UDP jitter ve kayıp ölçümü için standart ağ test aracı.", "Standard network testing tool for bandwidth, UDP jitter and loss measurement.")
          ])
        ]
      )
    ]
  };

  LP.data.addArticles([guideNetwork]);
})();
