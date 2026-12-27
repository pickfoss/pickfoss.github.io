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

  var guideRevive = {
    id: "reviving-old-low-spec-pcs",
    category: "install-hardware",
    order: 39,
    icon: "zap",
    tone: "amber",
    published: "2026-12-27",
    updated: "2026-12-27",
    readingTime: 29,
    level: L("Başlangıç", "Beginner"),
    title: L(
      "Eski ve Düşük Donanımlı Bilgisayarları Linux ile Canlandırmak: ZRAM, Hafif Masaüstleri ve Çekirdek Ayarları",
      "Reviving Old & Low-Spec PCs with Linux: ZRAM, Lightweight Desktops & Kernel Tweaks"
    ),
    summary: L(
      "Tek yapraklı bilgisayardan 2010 model dizüstüne kadar düşük donanımlı makineleri güvenli ve ölçülebilir biçimde ayağa kaldırmak için darboğaz analizi, hafif dağıtım ve masaüstü seçimi, zram/zswap, sysctl ayarları, çekirdek parametreleri, gereksiz servislerin temizlenmesi, SSD/RAM yükseltmesi ve güvenlikten ödün vermeyen bir yol haritası.",
      "A measurable and safe roadmap for bringing low-spec machines from single-board computers to 2010 laptops back to life: bottleneck analysis, lightweight distribution and desktop choices, zram/zswap, sysctl tuning, kernel parameters, removing unnecessary services, SSD/RAM upgrades and keeping security intact."
    ),
    highlights: L(
      [
        "Değişiklikten önce ölçüm: CPU, RAM, disk ve açılış süresi darboğazını bulma",
        "XFCE, LXQt, Debian ve hafif dağıtım seçimleri; 32-bit ve canlı USB notları",
        "zram, zswap ve disk takası arasındaki fark; güvenli yapılandırma",
        "Gereksiz servisleri kapatma, tarayıcı ve masaüstü bellek ayarları",
        "SSD, RAM ve termal bakım; güvenlikten ödün vermeyen optimizasyon"
      ],
      [
        "Measure before changing: identify CPU, RAM, disk and boot bottlenecks",
        "XFCE, LXQt, Debian and lightweight distribution choices; 32-bit and live USB notes",
        "Difference between zram, zswap and disk swap; safe configuration",
        "Disabling unnecessary services, browser and desktop memory settings",
        "SSD, RAM and thermal maintenance; optimisation without sacrificing security"
      ]
    ),
    tags: L(
      ["Eski bilgisayar", "Düşük donanım", "ZRAM", "Swap", "XFCE", "LXQt", "Linux Mint", "Performans", "Geri dönüşüm"],
      ["Old computers", "Low-spec", "ZRAM", "Swap", "XFCE", "LXQt", "Linux Mint", "Performance", "Upcycling"]
    ),
    sections: [
      section(
        "kapsam",
        "circle-help",
        "Eski bir bilgisayardan ne beklenir, bu rehber neyi vaat eder?",
        "What to expect from an old computer and what this guide promises",
        [
          p(
            `Eski bir dizüstü veya masaüstü bilgisayar çöpe gitmek zorunda değildir; ancak sihirli bir komutla yeni bir makineye dönüşmez. Gerçekçi hedef, makineyi günlük işler için kullanılabilir hale getirmektir: belge yazmak, e-posta ve tarayıcı kullanmak, müzik dinlemek, uzaktan ders veya toplantıya katılmak, hafif geliştirme yapmak ve medya oynatmak. Ağır video düzenleme, modern oyunlar veya çok sekmeli sanallaştırma gibi işler donanım sınırına takılır.`,
            `An old laptop or desktop does not have to go to waste, but no magic command turns it into a new machine. The realistic goal is to make it usable for everyday work: writing documents, email and browsing, listening to music, joining remote classes or meetings, light development and media playback. Heavy video editing, modern games or multi-VM virtualisation will hit hardware limits.`
          ),
          p(
            `Bu rehber önce ölçüm yapmayı, sonra en yüksek etkili ve geri alınabilir değişiklikleri sırayla uygulamayı öğretir. Her adımda güvenlik, veri kaybı ve sistem kararlılığı önceliklidir; işe yaramayan “hızlandırma” komutlarını körü körüne uygulamak yerine darboğazın gerçekten nerede olduğunu görürsünüz.`,
            `This guide teaches measurement first, then applying the highest-impact and reversible changes in order. At every step, security, data safety and system stability come first; instead of blindly running “speed-up” commands that may not help, you see where the bottleneck actually is.`
          ),
          callout(
            "warn",
            "Önce verinizi yedekleyin",
            "Back up your data first",
            `Kurulum, bölümleme, SSD değişimi veya dosya sistemi ayarları öncesinde önemli dosyalarınızı harici bir diske veya güvenilir bir yedeğe kopyalayın. Eski diskler arızalanmaya yatkındır; yedek almadan yapılan ilk işlem veri kaybıyla sonuçlanabilir.`,
            `Before installation, partitioning, an SSD swap or filesystem changes, copy important files to an external disk or reliable backup. Old drives fail more often; the first operation without a backup can end in data loss.`
          ),
          links("Bu rehberle birlikte okuyun", "Read together with this guide", [
            pageLink(
              "article",
              "revive-old-laptop-linux-guide",
              "Eski dizüstü bilgisayarları Linux ile canlandırmak",
              "Reviving old laptops with Linux",
              "Donanım değerlendirmesi, dağıtım seçimi ve ilk kurulum adımları.",
              "Hardware assessment, distribution choice and first installation steps."
            ),
            pageLink(
              "article",
              "linux-installation-guide",
              "Linux kurulumuna detaylı başlangıç",
              "A detailed guide to installing Linux",
              "USB hazırlama, Secure Boot, dual boot ve disk adları.",
              "USB preparation, Secure Boot, dual boot and disk names."
            ),
            pageLink(
              "article",
              "linux-post-install-first-10-steps",
              "Linux kurulumundan sonra ilk 10 adım",
              "The first 10 steps after installing Linux",
              "Güncelleme, sürücü, dil ve temel uygulama kurulumları.",
              "Updates, drivers, language and essential application setup."
            ),
            pageLink(
              "article",
              "linux-hardware-drivers-troubleshooting",
              "Linux donanım, sürücü ve sorun giderme",
              "Linux hardware, drivers and troubleshooting",
              "Wi-Fi, ekran kartı, ses ve çevre birimi sorunları için.",
              "For Wi-Fi, graphics, audio and peripheral issues."
            )
          ])
        ]
      ),
      section(
        "olcum",
        "activity",
        "Değişiklikten önce ölçüm: darboğaz nerede?",
        "Measure before changing: where is the bottleneck?",
        [
          p(
            `Bir sistem yavaşladığında nedenini tahmin etmek yerine ölçmek gerekir. Düşük RAM yüzünden takas kullanımı artıyorsa çözüm zram veya RAM yükseltmesidir; eski 5400 rpm sabit disk okuma sürelerinde darboğazsa en etkili yükseltme SSD'dir; tek çekirdekli eski CPU sürekli %100'deyse hafif masaüstü ve tarayıcı optimizasyonu öne çıkar. Termal macun kurumuşsa işlemci sıcaklığa ulaşınca frekans düşürür ve sistem yavaşlar.`,
            `When a system slows down, measure the cause instead of guessing. If swap usage grows due to low RAM, the fix is zram or a RAM upgrade; if an old 5400 rpm hard drive bottlenecks read latency, the highest-impact upgrade is an SSD; if an old single-core CPU sits at 100%, a lightweight desktop and browser tuning matter most. If thermal paste has dried out, the CPU throttles at high temperature and the system slows down.`
          ),
          code(
            "Donanım, bellek, disk ve açılış darboğazını kaydetme",
            "Recording hardware, memory, disk and boot bottlenecks",
            `lscpu
free -h
swapon --show --bytes
lsblk -o NAME,SIZE,TYPE,FSTYPE,MOUNTPOINTS,ROTA,MODEL
df -hT
cat /proc/sys/vm/swappiness
cat /proc/sys/vm/vfs_cache_pressure
cat /proc/sys/vm/page-cluster
systemd-analyze
systemd-analyze blame | head -n 25
systemd-analyze critical-chain
dmesg --level=err,warn | tail -n 40`,
            `Çıktıları bir dosyaya kaydedin ve her değişiklikten sonra aynı komutlarla karşılaştırın. Böylece hangi ayarın gerçekten işe yaradığını ölçersiniz.`,
            `Save the output and compare it with the same commands after each change. That way you know which setting actually helped.`
          ),
          p(
            `Disk sağlığını ve sıcaklığı da kontrol edin. SMART verileri bozulmaya başlayan bir diski önceden gösterir; CPU sıcaklığı sürekli 90 derecenin üzerindeyse fan ve termal bakım gerekir. `,
            `Check disk health and temperatures as well. SMART data reveals a failing drive early; if CPU temperature stays above 90 degrees, fan and thermal maintenance is needed.`
          ),
          code(
            "Disk sağlığı, sıcaklık ve bellek baskısını izleme",
            "Monitoring disk health, temperature and memory pressure",
            `sudo apt install smartmontools lm-sensors
sudo smartctl -a /dev/sda | grep -E "Model|Health|Temperature|Reallocated|Pending"
sensors
cat /proc/pressure/memory
cat /proc/pressure/cpu
cat /proc/pressure/io
ps -eo pid,comm,%mem,%cpu --sort=-%mem | head -n 15`,
            `NVMe disklerde aygıt adı /dev/nvme0n1 olur. Sanal makinede veya RAID denetleyicisi arkasında bazı SMART alanları görünmeyebilir; yine de sıcaklık ve yeniden atanan sektör sayıları erken uyarı verir.`,
            `On NVMe drives the device name is /dev/nvme0n1. Behind a VM or RAID controller some SMART fields may be hidden; temperature and reallocated sector counts still provide early warning.`
          ),
          table(
            ["Belirti", "Olası darboğaz", "İlk ölçüm", "Öncelikli çözüm"],
            ["Symptom", "Likely bottleneck", "First measurement", "Priority fix"],
            [
              ["Açılış dakikalarca sürüyor", "Eski HDD veya gereksiz servisler", "systemd-analyze blame", "SSD yükseltmesi, gereksiz servisleri kapatma"],
              ["Sekme açınca sistem donuyor", "Yetersiz RAM, yavaş takas", "free -h, /proc/pressure/memory", "ZRAM, hafif tarayıcı, RAM yükseltmesi"],
              ["İşlemci sürekli %100", "Tek çekirdek veya ağır masaüstü", "top, ps --sort=-%cpu", "Hafif masaüstü, watcher servislerini kapatma"],
              ["CPU sıcaklığı yüksek, frekans düşüyor", "Termal macun, toz, fan", "sensors", "Temizlik, macun yenileme, güç profili"],
              ["Dosya kopyalama çok yavaş", "HDD, SMR disk veya bozuk sektör", "smartctl, dd testi", "SSD veya disk değişimi, yedekleme"]
            ],
            [
              ["Boot takes minutes", "Old HDD or unnecessary services", "systemd-analyze blame", "SSD upgrade, disable unnecessary services"],
              ["System freezes when opening tabs", "Insufficient RAM, slow swap", "free -h, /proc/pressure/memory", "ZRAM, lightweight browser, RAM upgrade"],
              ["CPU stays at 100%", "Single core or heavy desktop", "top, ps --sort=-%cpu", "Lightweight desktop, disable watcher services"],
              ["High CPU temperature, throttling", "Thermal paste, dust, fan", "sensors", "Cleaning, repasting, power profile"],
              ["File copies are very slow", "HDD, SMR drive or bad sectors", "smartctl, dd test", "SSD or drive replacement, backup"]
            ]
          )
        ]
      ),
      section(
        "dagitim",
        "download",
        "Hafif dağıtım ve masaüstü seçimi",
        "Choosing a lightweight distribution and desktop",
        [
          p(
            `Düşük donanımda en belirleyici seçim masaüstü ortamıdır. GNOME ve tam KDE Plasma modern donanımda güzeldir; 2 GB RAM'li bir makinede XFCE, LXQt, MATE veya IceWM gibi hafif seçenekler çok daha akıcı çalışır. Dağıtım seçerken yalnızca RAM kullanımına değil, güncelleme desteğine, 32-bit desteğine, sürücü erişimine ve topluluk belgelerine de bakın.`,
            `On low-spec hardware the desktop environment is the most decisive choice. GNOME and full KDE Plasma are pleasant on modern hardware; on a 2 GB RAM machine, lightweight options such as XFCE, LXQt, MATE or IceWM run much more smoothly. When choosing a distribution, look not only at RAM use but also at support lifecycle, 32-bit support, driver availability and community documentation.`
          ),
          table(
            ["Seçenek", "Taban / masaüstü", "Yaklaşık boşta RAM", "Kimin için?"],
            ["Option", "Base / desktop", "Approx. idle RAM", "Who is it for?"],
            [
              ["Lubuntu", "Ubuntu / LXQt", "500-800 MB", "Az RAM, tanıdık Ubuntu deposu ve kolay kurulum"],
              ["Xubuntu", "Ubuntu / XFCE", "700-1000 MB", "Dengeli hafif masaüstü, geniş topluluk"],
              ["Linux Mint XFCE", "Ubuntu / XFCE", "700-1000 MB", "Windows'tan geçiş yapan kullanıcılar"],
              ["Debian XFCE minimal", "Debian / XFCE", "400-700 MB", "Kararlı, uzun destekli, gereksiz paket istemeyenler"],
              ["MX Linux", "Debian / XFCE", "500-800 MB", "Eski donanım için hazır araçlar ve hafif ayarlar"],
              ["antiX / BunsenLabs", "Debian / IceWM veya Openbox", "200-450 MB", "Çok eski veya 32-bit makineler"],
              ["Alpine Linux", "musl / isteğe bağlı", "100-250 MB", "Deneyimli kullanıcı, uç düzey hafiflik"]
            ],
            [
              ["Lubuntu", "Ubuntu / LXQt", "500-800 MB", "Low RAM, familiar Ubuntu archive and easy installation"],
              ["Xubuntu", "Ubuntu / XFCE", "700-1000 MB", "Balanced lightweight desktop with a large community"],
              ["Linux Mint XFCE", "Ubuntu / XFCE", "700-1000 MB", "Users coming from Windows"],
              ["Debian XFCE minimal", "Debian / XFCE", "400-700 MB", "Stable, long support, no unnecessary packages"],
              ["MX Linux", "Debian / XFCE", "500-800 MB", "Ready-made tools and light defaults for old hardware"],
              ["antiX / BunsenLabs", "Debian / IceWM or Openbox", "200-450 MB", "Very old or 32-bit machines"],
              ["Alpine Linux", "musl / optional", "100-250 MB", "Experienced users wanting extreme lightness"]
            ]
          ),
          p(
            `Kurulum medyasını hazırlamadan önce canlı USB üzerinden ağı, Wi-Fi'yi, sesi ve ekranı test edin. Canlı oturumda belleği 'free -h' komutuyla izlemek dağıtımın gerçek tüketimini gösterir. Kurulum sırasında ağır paket setleri, gereksiz dil paketleri ve kullanmadığınız ofis bileşenlerini seçmeyin; temel araçları ve bir tarayıcıyı yükleyip gerisini ihtiyaca göre ekleyin.`,
            `Before preparing installation media, test networking, Wi-Fi, audio and display from a live USB. Watching memory with 'free -h' during the live session shows the distribution's real footprint. During installation, avoid heavy package sets, unneeded language packs and office components you will not use; install the basics and a browser, then add the rest as needed.`
          ),
          callout(
            "tip",
            "32-bit UEFI ve 32-bit CPU kontrolü",
            "Check 32-bit UEFI and 32-bit CPU",
            `Eski tabletlerde 64-bit CPU ama 32-bit UEFI firmware olabilir. Kurulum öncesi canlı ortamda 'lscpu' çıktısını ve firmware bitliğini kontrol edin; gerekirse 32-bit UEFI destekli bir dağıtım veya özel önyükleyici seçin.`,
            `Some old tablets have a 64-bit CPU but 32-bit UEFI firmware. Before installation, check 'lscpu' and your firmware bitness in a live session; choose a distribution with 32-bit UEFI support or a custom bootloader if needed.`
          ),
          steps([
            ["Hasarlı veya eski diski kurulumdan önce SMART ile kontrol edin ve önemli verileri yedekleyin", "Check the old or failing drive with SMART before installation and back up important data"],
            ["Canlı USB'de ağ, ses, ekran çözünürlüğü ve askıya alma özelliklerini test edin", "Test networking, audio, screen resolution and suspend from the live USB"],
            ["Kurulumda yalnızca gerekli paketleri seçin, ek dil paketlerini sonradan ekleyin", "Select only necessary packages during installation and add language packs later"],
            ["İlk açılışta güncellemeleri yükleyin ve zram yapılandırmasını ölçümle birlikte uygulayın", "Install updates on first boot and apply zram configuration alongside measurements"],
            ["Her değişiklikten sonra bellek, açılış süresi ve sıcaklık değerlerini yeniden ölçün", "Re-measure memory, boot time and temperatures after every change"]
          ])
        ]
      ),
      section(
        "zram",
        "layers",
        "ZRAM, zswap ve disk takası: doğru aracı seçmek",
        "ZRAM, zswap and disk swap: choosing the right tool",
        [
          p(
            `Takas (swap), RAM dolduğunda kullanılmayan bellek sayfalarını başka bir yere taşımaktır. Disk takası bu sayfaları HDD veya SSD'ye yazar; eski HDD'de bu işlem saniyeler süren takılmalara yol açar. ZRAM ise RAM içinde sıkıştırılmış bir blok aygıt oluşturur: sayfalar disk yerine sıkıştırılarak tekrar RAM'de tutulur. Zswap ise disk takasının önüne sıkıştırmalı bir önbellek koyar; sayfalar sıkıştırılmış olarak RAM'de kalır, sığmazsa diske yazılır.`,
            `Swap moves unused memory pages elsewhere when RAM fills up. Disk swap writes these pages to an HDD or SSD; on an old HDD this causes multi-second stalls. ZRAM creates a compressed block device inside RAM: pages are compressed and kept in memory instead of going to disk. Zswap places a compressed cache in front of disk swap; pages stay compressed in RAM and spill to disk only when they do not fit.`
          ),
          table(
            ["Yöntem", "Mantık", "En uygun durum", "Dikkat"],
            ["Method", "How it works", "Best case", "Caution"],
            [
              ["ZRAM", "RAM içinde sıkıştırılmış takas aygıtı", "1-4 GB RAM, SSD/HDD fark etmez, hızlı tepki", "CPU zayıfsa zstd yerine lz4 daha hızlı olabilir"],
              ["Zswap", "Disk takasının önünde sıkıştırma önbelleği", "Zaten disk takası olan sistemlerde erken takılmayı azaltır", "ZRAM ile birlikte kullanmak genelde gereksizdir"],
              ["Disk takası (swapfile/partition)", "Sayfaları diske yazma", "Çok RAM tüketen işlerde son çare, hibernation", "HDD'de yavaş; SSD'de yazma ömrünü etkiler"],
              ["Takas yok", "Yalnızca RAM", "Yeterli RAM varsa veya OOM riski kabul ediliyorsa", "Bellek biterse süreçler öldürülür veya sistem donar"]
            ],
            [
              ["ZRAM", "Compressed swap device in RAM", "1-4 GB RAM, any disk, fast response", "On weak CPUs lz4 may be faster than zstd"],
              ["Zswap", "Compressed cache in front of disk swap", "Reduces early stalling on systems already using disk swap", "Usually unnecessary together with ZRAM"],
              ["Disk swap (swapfile/partition)", "Writes pages to disk", "Last resort for heavy workloads, hibernation", "Slow on HDD; affects SSD write endurance"],
              ["No swap", "RAM only", "When RAM is sufficient or OOM risk is accepted", "When memory runs out processes are killed or the system freezes"]
            ]
          ),
          p(
            `Çoğu düşük donanımlı sistem için en pratik çözüm zram'dir. modern dağıtımlarda zram-generator paketi bir systemd birimi oluşturur. Boyutu RAM'in yarısı ile 4 GB arasında sınırlamak, hem sıkıştırma oranından yararlanır hem de aşırı agresif takası önler. Sıkıştırma algoritması olarak lz4 düşük CPU'lu makinelerde daha hızlı, zstd daha yüksek oran sağlar; ikisini karşılaştırmak için ölçüm yapın.`,
            `For most low-spec systems the most practical solution is zram. On modern distributions the zram-generator package creates a systemd unit. Limiting its size to half of RAM up to 4 GB both benefits from compression and avoids overly aggressive swapping. As compression algorithm, lz4 is faster on low-power CPUs while zstd achieves a higher ratio; measure to compare both.`
          ),
          code(
            "zram-generator ile sıkıştırılmış takas yapılandırma",
            "Configuring compressed swap with zram-generator",
            `sudo apt update
sudo apt install systemd-zram-generator earlyoom
sudo tee /etc/systemd/zram-generator.conf >/dev/null <<'CONF'
[zram0]
zram-size = min(ram / 2, 4096)
compression-algorithm = zstd
CONF
sudo systemctl daemon-reload
sudo systemctl restart systemd-zram-setup@zram0.service
zramctl
swapon --show
free -h`,
            `Paket adı dağıtıma göre değişir: Fedora ve Arch'ta zram-generator, Debian ve Ubuntu'da systemd-zram-generator olabilir. Kurulumdan sonra zramctl çıktısında algoritma ve sıkıştırma oranını kontrol edin.`,
            `Package names vary by distribution: zram-generator on Fedora and Arch, possibly systemd-zram-generator on Debian and Ubuntu. After setup, check the algorithm and compression ratio in zramctl output.`
          ),
          code(
            "Bellek yöneticisi sysctl ayarlarını düşük bellek profiline göre uygulama",
            "Applying memory manager sysctl settings for a low-memory profile",
            `sudo tee /etc/sysctl.d/99-low-memory.conf >/dev/null <<'CONF'
vm.swappiness = 100
vm.vfs_cache_pressure = 50
vm.page-cluster = 0
CONF
sudo sysctl --system
sysctl vm.swappiness vm.vfs_cache_pressure vm.page-cluster
cat /proc/pressure/memory`,
            `Zram kullanırken swappiness değerini yükseltmek sayfaların erken sıkıştırılmasını sağlar; disk takasında ise aynı değer gereksiz takas üretebilir. page-cluster ise rastgele okumada tek seferde getirilen sayfa sayısını belirler; zram için 0 daha uygundur. Bu değerleri kaydettikten sonra günlük kullanımda takılma testi yapın.`,
            `With zram, raising swappiness compresses pages earlier; with disk swap the same value can create unnecessary swapping. page-cluster controls how many pages are read at once on random access; 0 is better suited to zram. Record these values and test for stalls in daily use.`
          ),
          callout(
            "warn",
            "ZRAM'i aşırı büyütmek sistemi daha da yavaşlatabilir",
            "Oversizing ZRAM can make the system slower",
            `RAM'in tamamını veya büyük kısmını zram yapmak, sıkıştırma maliyeti yüzünden CPU'yu daha çok meşgul eder ve gerçek RAM alanını azaltır. 1 GB RAM'li bir makinede 512 MB-1 GB arası zram makul bir başlangıçtır; swap yoksa bile en az birkaç yüz MB disk takas alanı olağanüstü durumlar için bulunsun.`,
            `Assigning all or most of RAM to zram consumes more CPU for compression and reduces real RAM headroom. On a 1 GB machine, 512 MB to 1 GB of zram is a reasonable start; even without a swap partition, keep at least a few hundred MB of disk swap for emergencies.`
          )
        ]
      ),
      section(
        "masaustu",
        "monitor",
        "Masaüstü, servisler ve tarayıcı: gereksiz yükü kaldırmak",
        "Desktop, services and browser: removing unnecessary load",
        [
          p(
            `Hafif bir masaüstünde bile arka planda çalışan servisler, arama indeksleyicileri, otomatik güncelleme araçları ve çok sayıda başlangıç uygulaması bellek ve diski meşgul edebilir. Önce hangi servislerin gerçekten çalıştığını ve ne kadar kaynak tükettiğini görün; ardından kullanmadığınız ve güvenli olduğundan emin olduğunuz servisleri kapatın.`,
            `Even on a lightweight desktop, background services, search indexers, automatic update helpers and many startup applications can keep memory and disk busy. First see which services actually run and how much they consume; then disable the ones you do not use and are sure are safe to stop.`
          ),
          code(
            "Açılışı yavaşlatan servisleri ve belleği en çok kullanan süreçleri bulma",
            "Finding services that slow boot and processes using the most memory",
            `systemctl list-unit-files --state=enabled --no-pager
systemd-analyze blame | head -n 30
systemd-analyze critical-chain
ps -eo pid,ppid,comm,%cpu,%mem --sort=-%mem | head -n 20
systemctl --user list-unit-files --state=enabled --no-pager
du -xh ~/.cache 2>/dev/null | sort -h | tail -n 15`,
            `Chrome/Chromium, Firefox, Electron uygulamaları, tracker3, baloo, snapd ve bazı yazıcı servisleri düşük donanımda en çok kaynak tüketenler arasındadır. Yazıcı veya Bluetooth kullanmıyorsanız kapatabilirsiniz; ancak ağ yönetimi ve güvenlik güncellemeleri gibi servisleri kapatmayın.`,
            `Chrome/Chromium, Firefox, Electron apps, tracker3, baloo, snapd and some printing services are among the heaviest consumers on low-spec hardware. You can disable printing or Bluetooth if unused; do not disable networking or security update services.`
          ),
          code(
            "Kullanılmayan servisleri güvenle devre dışı bırakma örneği",
            "Example of safely disabling unused services",
            `systemctl status bluetooth --no-pager
sudo systemctl disable --now bluetooth
systemctl status cups --no-pager
sudo systemctl disable --now cups
sudo systemctl disable --now avahi-daemon
systemctl mask snapd.service snapd.socket
sudo apt autoremove --purge
sudo journalctl --vacuum-size=100M`,
            `Bu komutlar yalnızca ilgili özelliği kullanmıyorsanız uygulanmalıdır. Özellikle Ubuntu'da snapd kapatmak Snap paketlerini ve bazı tarayıcı kurulumlarını etkileyebilir; önce 'snap list' ile bağımlılıkları kontrol edin.`,
            `Apply these commands only if you do not use the feature. On Ubuntu in particular, disabling snapd affects Snap packages and some browser installs; check dependencies with 'snap list' first.`
          ),
          p(
            `Tarayıcı, modern web'de en fazla belleği tüketen uygulamadır. Aynı anda onlarca sekme açmak 2 GB RAM'li bir makinede takasa yüklenmek demektir. Sekme uyutma, reklam engelleyici, gereksiz eklentileri kaldırma ve ağır web uygulamaları yerine hafif alternatifler kullanmak daha büyük fark yaratır. `,
            `The browser is the biggest memory consumer on the modern web. Keeping dozens of tabs open means thrashing swap on a 2 GB machine. Tab suspension, an ad blocker, removing unneeded extensions and using lightweight alternatives to heavy web apps make a bigger difference.`
          ),
          bulletList([
            ["Aynı anda açık sekme sayısını sınırlayın, kullanmadığınız sekmeleri kapatın veya uyutun", "Limit open tabs, close or suspend tabs you are not using"],
            ["YouTube gibi ağır sitelerde video kalitesini düşürün ve donanım hızlandırmayı test edin", "Lower video quality on heavy sites like YouTube and test hardware acceleration"],
            ["Yalnızca güvendiğiniz birkaç tarayıcı eklentisi kullanın, reklam engelleyiciyi açık tutun", "Use only a few trusted browser extensions and keep an ad blocker enabled"],
            ["Masaüstü efektlerini, pencere animasyonlarını ve gereksiz panel eklentilerini kapatın", "Turn off desktop effects, window animations and unnecessary panel plugins"],
            ["Günlük kullanmadığınız uygulamaları otomatik başlangıçtan kaldırın", "Remove applications you do not use daily from autostart"]
          ])
        ]
      ),
      section(
        "cekirdek",
        "zap",
        "Çekirdek, önyükleme ve güç ayarları",
        "Kernel, boot and power settings",
        [
          p(
            `Çekirdek ayarları sihirli bir hızlanma sağlamaz; ama yanlış yapılandırılmış takas, dosya erişim zamanı damgaları, güç profili ve bellek aşımı davranışı günlük kullanımda hissedilir fark yaratır. Amaç güvenlik önlemlerini kapatmak değil, kaynakları doğru yönetmektir. Örneğin işlemci güvenlik mitigasyonlarını kapatmak performansı bir miktar artırabilir ama saldırı yüzeyini büyütür; bunu yalnızca izole ve amaca özel makinelerde bilinçli olarak yapın.`,
            `Kernel settings do not magically speed up a system, but correctly configured swap, file access timestamps, power profile and out-of-memory behaviour make a noticeable difference in daily use. The goal is not turning off security mitigations but managing resources properly. For example, disabling CPU security mitigations can gain some performance but expands the attack surface; do that only deliberately on isolated, purpose-specific machines.`
          ),
          code(
            "Dosya sistemi erişim zamanını azaltma ve takas kullanımını izleme",
            "Reducing filesystem access time updates and monitoring swap use",
            `findmnt -no SOURCE,FSTYPE,OPTIONS /
sudo tune2fs -l $(findmnt -no SOURCE /) | grep -E "Filesystem features|Mount options"
sudo sysctl vm.swappiness
sudo sysctl vm.vfs_cache_pressure
cat /proc/swaps
vmstat 1 5
iostat -xz 1 5`,
            `noatime bağlama seçeneği her dosya okumasında erişim zamanı güncellemesini engeller ve özellikle eski disklerde gereksiz yazmayı azaltır. fstab dosyasında kök bölümün seçeneklerine noatime ekleyebilirsiniz; değişiklikten önce yedek alın ve 'mount -o remount /' ile test edin.`,
            `The noatime mount option prevents access-time updates on every file read and reduces unnecessary writes, especially on old drives. You can add noatime to the root entry in fstab; back up before changing and test with 'mount -o remount /'.`
          ),
          code(
            "İşlemci güç profilini ve sıcaklık kaynaklı frekans düşüşünü kontrol etme",
            "Checking CPU power profile and thermal throttling",
            `cat /sys/devices/system/cpu/cpu0/cpufreq/scaling_available_governors
sudo apt install linux-cpupower tlp
cpupower frequency-info
sudo cpupower frequency-set -g schedutil
cat /sys/devices/system/cpu/cpu0/cpufreq/scaling_cur_freq
sensors
sudo systemctl enable --now tlp
sudo tlp-stat -s`,
            `Sürücü listesinde schedutil yoksa ondemand veya powersave gibi desteklenen birini seçin. Dizüstülerde TLP güç yönetimini iyileştirir; sabit masaüstünde genellikle gerekmez. Termal macun ve fan temizliği her yazılım ayarından daha etkilidir.`,
            `If schedutil is not listed, choose a supported governor such as ondemand or powersave. On laptops TLP improves power management; desktop systems usually do not need it. Thermal paste and fan cleaning matter more than any software setting.`
          ),
          p(
            `Bellek tükendiğinde Linux'un OOM killer davranışı, bazen rastgele bir süreci öldürmek yerine sistemi uzun süre dondurabilir. earlyoom veya systemd-oomd gibi araçlar bellek baskısını erken görüp en uygun süreci sonlandırır. Düşük RAM'li masaüstlerinde earlyoom kurmak, tarayıcı veya masaüstü çökmesi yerine kontrollü bir kurtarma sağlar.`,
            `When memory runs out, Linux OOM behaviour can sometimes freeze the system for a long time instead of killing a process. Tools such as earlyoom or systemd-oomd detect memory pressure early and terminate a suitable process. Installing earlyoom on low-RAM desktops provides controlled recovery instead of a browser or desktop freeze.`
          ),
          code(
            "Erken bellek korumasını etkinleştirme ve test etme",
            "Enabling and testing early memory protection",
            `sudo apt install earlyoom
sudo systemctl enable --now earlyoom
systemctl status earlyoom --no-pager
journalctl -u earlyoom -n 30 --no-pager
cat /proc/pressure/memory
cat /etc/default/earlyoom`,
            `earlyoom, bellek ve takas eşiklerini aştığında en yüksek puanlı süreci sonlandırır. Yapılandırmasını /etc/default/earlyoom dosyasından değiştirebilirsiniz; kritik süreçleri koruyacak desenleri ekleyin ve değişiklikten sonra servisi yeniden başlatın.`,
            `earlyoom terminates the highest-scoring process when memory and swap thresholds are exceeded. You can change its configuration in /etc/default/earlyoom; add patterns to protect critical processes and restart the service after changes.`
          ),
          callout(
            "warn",
            "Çekirdek güvenlik önlemlerini kapatmayın",
            "Do not turn off kernel security mitigations",
            `mitigations=off veya Spectre/Meltdown korumalarını kapatmak kısa vadede biraz hız kazandırabilir; ancak tarayıcıda dolaşan bir makinede ciddi risk oluşturur. Bunun yerine hafif dağıtım, zram ve gereksiz servis temizliği ile ilerleyin.`,
            `Disabling mitigations or Spectre/Meltdown protections with mitigations=off may gain a little speed in the short term but creates serious risk on a browsing machine. Progress with a lightweight distribution, zram and service cleanup instead.`
          )
        ]
      ),
      section(
        "donanim",
        "hard-drive",
        "Donanım tarafı: SSD, RAM, batarya ve termal bakım",
        "Hardware side: SSD, RAM, battery and thermal maintenance",
        [
          p(
            `Yazılım ayarları bir yere kadar yardımcı olur; asıl büyük sıçrama genellikle donanımdadır. 5400 rpm bir HDD yerine küçük bir SATA SSD takmak açılışı ve uygulama açılışını kat kat hızlandırır. RAM yuvası boşsa veya modül değiştirilebiliyorsa 2 GB'dan 4 GB'a çıkmak modern tarayıcıda yaşanan donmaları büyük ölçüde azaltır. Bu yükseltmelerin maliyeti yeni bir bilgisayara göre çok düşüktür.`,
            `Software tuning helps up to a point; the big leap is usually hardware. Replacing a 5400 rpm HDD with a small SATA SSD makes boot and application launch dramatically faster. If there is a free RAM slot or the module is replaceable, moving from 2 GB to 4 GB greatly reduces browser freezes. These upgrades cost far less than a new computer.`
          ),
          bulletList([
            ["SSD seçerken SATA arayüzünü ve fiziksel kalınlığı kontrol edin; NVMe eski makinelerde genelde uyumlu değildir", "Check the SATA interface and physical thickness when choosing an SSD; NVMe usually does not fit old machines"],
            ["RAM yükseltmesinde anakartın desteklediği tip, hız ve maksimum kapasiteyi kılavuzdan doğrulayın", "For a RAM upgrade, verify the supported type, speed and maximum capacity in the motherboard manual"],
            ["Termal macunu yenilemek ve fanı temizlemek throttling kaynaklı yavaşlamayı azaltır", "Renewing thermal paste and cleaning the fan reduce throttling-related slowdowns"],
            ["Batarya ömrü bittiyse güç kablosuyla kullanın; şişmiş bataryayı güvenlik için değiştirin", "If battery life is gone, use it on mains power; replace a swollen battery for safety"],
            ["Diski değiştirmeden önce Clonezilla veya ddrescue ile imaj alın ve verileri doğrulayın", "Before replacing the drive, image it with Clonezilla or ddrescue and verify your data"]
          ]),
          code(
            "Disk türünü, TRIM desteğini ve dosya sistemi durumunu kontrol etme",
            "Checking drive type, TRIM support and filesystem state",
            `lsblk -d -o NAME,ROTA,SIZE,MODEL
sudo hdparm -I /dev/sda | grep -i -A1 "rotation rate"
sudo smartctl -a /dev/sda | grep -E "Rotation Rate|Solid State|Health|Power_On_Hours"
sudo fstrim --verbose --all
systemctl status fstrim.timer --no-pager
sudo btrfs scrub start -B / 2>/dev/null || true
sudo tune2fs -l /dev/sda1 | grep -E "state|Last checked"`,
            `ROTA değeri 0 ise aygıt SSD, 1 ise döner disk görünür; bazı USB köprüleri bu bilgiyi doğru raporlamaz. SSD'lerde fstrim.timer etkin olmalıdır. Eski HDD'lerde dosya sistemi bütünlüğünü düzenli kontrol edin ve bozuk sektörler artıyorsa diski değiştirmeyi planlayın.`,
            `ROTA 0 indicates an SSD and 1 a rotating disk; some USB bridges report this incorrectly. On SSDs fstrim.timer should be enabled. On old HDDs check filesystem integrity regularly and plan a replacement if bad sectors increase.`
          ),
          callout(
            "tip",
            "Donanım yükseltmeden önce maliyet-fayda hesabı",
            "Cost-benefit check before upgrading hardware",
            `10 yıllık bir dizüstünde SSD ve RAM yükseltmesi genellikle anlamlıdır; ancak tek çekirdekli çok eski bir CPU, bozuk ekran veya kırık menteşe varsa şasenin durumu da önemlidir. İkinci el bir mini PC fiyatına yaklaşan bir yükseltme yerine seçenekleri karşılaştırın.`,
            `On a 10-year-old laptop an SSD and RAM upgrade usually makes sense; but if the CPU is ancient and single-core, the screen is broken or hinges are cracked, chassis condition matters too. Compare options if the upgrade approaches the price of a used mini PC.`
          )
        ]
      ),
      section(
        "guvenlik",
        "shield-check",
        "Güvenlikten ödün vermeyen optimizasyon",
        "Optimisation without sacrificing security",
        [
          p(
            `Eski bilgisayarlarda sık yapılan hata, performans için güncellemeleri, güvenlik duvarını veya tarayıcı korumalarını kapatmaktır. Destek süresi bitmiş bir dağıtım kullanmak, güncelleme yapılmaması ve güvenilmeyen depolar eklemek düşük donanım kadar ciddi bir risk yaratır. Hafif bir sistem seçerken güvenlik güncellemelerini almaya devam eden bir dağıtım seçin ve düzenli güncelleme alışkanlığını koruyun.`,
            `A common mistake on old computers is disabling updates, the firewall or browser protections for performance. Using an end-of-life distribution, skipping updates or adding untrusted repositories creates risks as serious as low hardware. When choosing a lightweight system, pick one that still receives security updates and keep a regular update habit.`
          ),
          bulletList([
            ["Destek süresi devam eden dağıtım sürümleri kullanın, EOL sürümlerde kalmayın", "Use distribution releases with current support; do not stay on EOL versions"],
            ["Güvenlik güncellemelerini yalnızca geciktirin, tamamen kapatmayın", "Delay security updates if needed, never disable them"],
            ["Tarayıcıyı güncel tutun, kaynağı bilinmeyen eklenti ve kurulum paketlerinden kaçının", "Keep the browser updated and avoid extensions and installers from unknown sources"],
            ["Gelen bağlantıları kapatmak için güvenlik duvarını etkin tutun", "Keep the firewall enabled to block inbound connections"],
            ["Kritik işlerde ayrı kullanıcı hesabı kullanın ve admin yetkisini yalnızca gerektiğinde kullanın", "Use a standard user account and elevate privileges only when needed"]
          ]),
          callout(
            "warn",
            "Üçüncü taraf 'hızlandırıcı' betiklerine dikkat",
            "Beware third-party 'booster' scripts",
            `İnternette bulunan tek satırlık hızlandırma betikleri çekirdek parametrelerini, dosya sistemi seçeneklerini veya güvenlik servislerini sessizce değiştirebilir. Uygulamadan önce betiği satır satır okuyun, kaynağını doğrulayın ve değişiklikleri geri alma planı hazırlayın.`,
            `One-line speed-up scripts found online can silently change kernel parameters, filesystem options or security services. Read the script line by line, verify its source and prepare a rollback plan before applying it.`
          )
        ]
      ),
      section(
        "sorun-giderme",
        "alert-circle",
        "Sık görülen sorunlar ve çözümleri",
        "Common problems and fixes",
        [
          table(
            ["Sorun", "Neden", "Çözüm"],
            ["Problem", "Cause", "Fix"],
            [
              ["Açılıştan sonra sistem donuyor", "Bellek doluyor, zram çok büyük veya earlyoom yok", "zram boyutunu düşürün, earlyoom kurun, tarayıcı sekmelerini azaltın"],
              ["Uygulamalar çok yavaş açılıyor", "Eski HDD veya yavaş okuma", "SMART kontrolü, SSD yükseltmesi, gereksiz servisleri kapatma"],
              ["Wi-Fi çalışmıyor", "Kapalı kaynak firmware eksik", "linux-firmware paketini kurun, dmesg ve lspci çıktısını inceleyin"],
              ["Ses yok", "PipeWire/PulseAudio profili veya sessize alınmış kanal", "pactl info, wpctl status, alsamixer çıktılarını kontrol edin"],
              ["Kurulum USB'den başlamıyor", "Secure Boot, 32-bit UEFI veya bozuk yazım", "BIOS ayarlarını, imajı ve checksum değerini doğrulayın"],
              ["Tarayıcı çöküyor", "Yetersiz RAM veya bozuk profil", "Donanım hızlandırmayı test edin, yeni profille açın, bellek kullanımını azaltın"],
              ["CPU sıcak ve yavaş", "Toz, kurumuş macun veya güç profili", "Fan temizliği, macun yenileme, TLP ve cpupower ayarı"],
              ["Güncelleme sonrası açılmıyor", "Disk dolu veya yarım kalan güncelleme", "Kurtarma modunda disk alanını ve günlükleri kontrol edin"]
            ],
            [
              ["System freezes after boot", "Memory fills, zram too large or no earlyoom", "Reduce zram size, install earlyoom, use fewer browser tabs"],
              ["Applications open very slowly", "Old HDD or slow reads", "Check SMART, upgrade to SSD, disable unnecessary services"],
              ["Wi-Fi does not work", "Missing proprietary firmware", "Install linux-firmware, inspect dmesg and lspci output"],
              ["No sound", "PipeWire/PulseAudio profile or muted channel", "Check pactl info, wpctl status and alsamixer output"],
              ["Install USB does not boot", "Secure Boot, 32-bit UEFI or bad write", "Check BIOS settings, image and checksum"],
              ["Browser crashes", "Low RAM or corrupt profile", "Test hardware acceleration, start with a fresh profile, reduce memory use"],
              ["CPU hot and slow", "Dust, dried paste or power profile", "Clean fan, repaste, tune TLP and cpupower"],
              ["Does not boot after update", "Disk full or interrupted update", "Check disk space and logs from recovery mode"]
            ]
          ),
          code(
            "Bir sorunu raporlamadan önce toplanacak tanı bilgileri",
            "Diagnostic information to collect before reporting a problem",
            `uname -a
cat /etc/os-release
lscpu | head -n 20
free -h
lsblk -f
dmesg --level=err,warn | tail -n 50
journalctl -b -p 3 --no-pager | tail -n 80
systemd-analyze blame | head -n 20
sensors`,
            `Bu çıktıları bir metin dosyasına kaydedip destek forumlarında veya hata kaydında paylaşabilirsiniz. Kişisel bilgileri (kullanıcı adı, Wi-Fi SSID, dosya yolları) paylaşmadan önce gözden geçirin.`,
            `Save this output to a text file and share it on support forums or in a bug report. Review it for personal data such as usernames, Wi-Fi SSIDs and file paths before sharing.`
          )
        ]
      ),
      section(
        "kontrol-listesi",
        "list",
        "Son kontrol listesi",
        "Final checklist",
        [
          checklist([
            ["Önemli veriler yedeklendi ve disk SMART değerleri kontrol edildi", "Important data is backed up and drive SMART values were checked"],
            ["Canlı USB'de ağ, ses, ekran ve askıya alma test edildi", "Networking, audio, display and suspend were tested from a live USB"],
            ["Hafif dağıtım ve masaüstü kuruldu, gereksiz paketler eklenmedi", "A lightweight distribution and desktop were installed without unnecessary packages"],
            ["zram veya zswap yapılandırıldı ve zramctl/swapon çıktısı doğrulandı", "zram or zswap was configured and zramctl/swapon output verified"],
            ["sysctl ve noatime gibi ayarlar ölçümle birlikte uygulandı", "Settings such as sysctl and noatime were applied with measurements"],
            ["Gereksiz servisler kapatıldı, earlyoom veya systemd-oomd etkinleştirildi", "Unnecessary services were disabled and earlyoom or systemd-oomd enabled"],
            ["Güvenlik güncellemeleri, güvenlik duvarı ve tarayıcı korumaları açık", "Security updates, firewall and browser protections remain enabled"],
            ["SSD/RAM/termal bakım ihtiyacı değerlendirildi", "SSD/RAM/thermal maintenance needs were assessed"]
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
            `Aşağıdaki iki ana video konuyu iki dilde ele alır: ilki İngilizce olarak eski bilgisayarlar için hafif Linux dağıtımlarını ve gerçek kurulum deneyimlerini gösterir; ikincisi Türkçe olarak düşük donanımlı makineler için üç hafif dağıtımı karşılaştırır. Ek videolar, İngilizce olarak zram ve zswap kullanımını anlatır; Türkçe olarak eski bir bilgisayarı Linux Mint kurulumu ve ince ayarlarla hızlandırmayı gösterir.`,
            `The two main videos cover the topic in two languages: the first demonstrates lightweight Linux distributions and real installation experience for old computers in English; the second compares three lightweight distributions for low-spec machines in Turkish. The extras explain using zram and zswap in English, and show speeding up an old computer with Linux Mint and fine-tuning in Turkish.`
          ),
          videos("", "", "", "", [
            video(
              "sJGf8zVt3MI",
              "Lightweight Linux for Older Computers",
              "Lightweight Linux for Older Computers",
              "ExplainingComputers (İngilizce)",
              "ExplainingComputers (English)",
              "Eski bilgisayarlarda hafif Linux dağıtımlarını kurup karşılaştırır, arayüz ve günlük kullanım deneyimini gösterir.",
              "Installs and compares lightweight Linux distributions on older computers, showing the interface and everyday experience."
            ),
            video(
              "GVfAL1PwXC0",
              "Patates Bilgisayarın İçin 3 Linux Dağıtımı",
              "Patates Bilgisayarın İçin 3 Linux Dağıtımı",
              "Yusuf İpek (Türkçe)",
              "Yusuf İpek (Turkish)",
              "Çok düşük donanımlı bilgisayarlar için üç hafif Linux dağıtımını Türkçe olarak tanıtır ve karşılaştırır.",
              "Introduces and compares three lightweight Linux distributions for very low-spec computers in Turkish."
            )
          ]),
          videos(
            "Ek videolar",
            "Extra videos",
            `İki ek kaynak: ilki İngilizce olarak zram ve zswap mekanizmalarını, bellek baskısı altında nasıl çalıştıklarını ve nasıl yapılandırıldıklarını anlatır; ikincisi Türkçe olarak eski bir bilgisayarda Linux Mint kurulumu ve ince ayarlarla hızlandırma adımlarını gösterir.`,
            `Two extras: the first explains zram and zswap mechanisms, how they behave under memory pressure and how to configure them in English; the second shows Linux Mint installation and fine-tuning steps to speed up an old computer in Turkish.`,
            [
              video(
                "RGVt16xiERc",
                "Using zram and zswap in Linux",
                "Using zram and zswap in Linux",
                "SecureRandom (İngilizce)",
                "SecureRandom (English)",
                "Zram ve zswap'in bellek yönetimindeki farkını, kullanım durumlarını ve yapılandırma örneklerini teknik olarak ele alır.",
                "Technically explains the difference between zram and zswap in memory management, their use cases and configuration examples."
              ),
              video(
                "FWrBASV0FqU",
                "Eski Bilgisayarı Hızlandırma | Linux Mint Kurulumu ve İnce Ayarları",
                "Eski Bilgisayarı Hızlandırma | Linux Mint Kurulumu ve İnce Ayarları",
                "Feyyaz Durmuş (Türkçe)",
                "Feyyaz Durmuş (Turkish)",
                "Eski bir bilgisayara Linux Mint kurulumu, hafif ayarlar ve hızlandırma ipuçlarını Türkçe olarak gösterir.",
                "Shows Linux Mint installation, lightweight settings and speed-up tips on an old computer in Turkish."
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
            `Aşağıdaki sekiz resmi kaynak; zram, zswap, bellek sysctl ayarları, zram-generator ve hafif masaüstleri hakkında birincil teknik başvuru kaynağınızdır. Çekirdek belgeleri sürüm farklarını net gösterir; masaüstü projelerinin siteleri ise güncel sürüm ve gereksinim bilgisi verir.`,
            `The eight official resources below are your primary technical references for zram, zswap, memory sysctl settings, zram-generator and lightweight desktops. Kernel documentation shows version differences clearly, while desktop project sites provide current release and requirement information.`
          ),
          links("", "", [
            ext("https://docs.kernel.org/admin-guide/blockdev/zram.html", "Linux Kernel: zram", "Zram aygıtı, sıkıştırma algoritmaları, sysfs parametreleri ve kullanım notları.", "The zram device, compression algorithms, sysfs parameters and usage notes."),
            ext("https://docs.kernel.org/admin-guide/mm/zswap.html", "Linux Kernel: zswap", "Zswap'in disk takası önünde nasıl çalıştığı, sınırları ve yapılandırması.", "How zswap works in front of disk swap, its limits and configuration."),
            ext("https://docs.kernel.org/admin-guide/sysctl/vm.html", "Linux Kernel: VM sysctl", "swappiness, vfs_cache_pressure, page-cluster ve diğer sanal bellek ayarları.", "swappiness, vfs_cache_pressure, page-cluster and other virtual memory settings."),
            ext("https://wiki.archlinux.org/title/Zram", "Arch Wiki: zram", "Dağıtım bağımsız pratik zram kurulumu, boyutlandırma ve sorun giderme notları.", "Distribution-independent practical zram setup, sizing and troubleshooting notes."),
            ext("https://github.com/systemd/zram-generator", "zram-generator (GitHub)", "systemd tabanlı zram birimlerini oluşturan aracın belgeleri ve yapılandırma seçenekleri.", "Documentation and configuration options for the tool that creates systemd zram units."),
            ext("https://www.xfce.org/", "XFCE", "Düşük kaynak kullanımıyla bilinen XFCE masaüstü ortamının resmi sitesi.", "Official site of the XFCE desktop environment known for low resource use."),
            ext("https://lxqt-project.org/", "LXQt", "Qt tabanlı hafif masaüstü ortamı ve bileşenleri hakkında resmi bilgiler.", "Official information about the Qt-based lightweight LXQt desktop environment and components."),
            ext("https://wiki.archlinux.org/title/Improving_performance", "Arch Wiki: Improving performance", "Sistem performansını ölçme, darboğaz analizi, zamanlayıcılar ve bellek ayarları için kapsamlı topluluk rehberi.", "Comprehensive community guide to measuring performance, bottleneck analysis, schedulers and memory tuning.")
          ])
        ]
      )
    ]
  };

  LP.data.addArticles([guideRevive]);
})();
