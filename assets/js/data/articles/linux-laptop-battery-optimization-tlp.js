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


  var guideBattery = {
    id: "linux-laptop-battery-optimization-tlp",
    category: "install-hardware",
    order: 15.5,
    icon: "zap",
    tone: "amber",
    published: "2027-01-01",
    updated: "2027-01-01",
    readingTime: 39,
    level: L("Başlangıç", "Beginner"),
    title: L(
      "Dizüstü Bilgisayar Pil Optimizasyonu: TLP, PowerTOP ve Çekirdek Parametreleriyle Linux Pil Ömrünü Uzatma",
      "Laptop Battery Optimization: Extending Linux Battery Life with TLP, PowerTOP and Kernel Parameters"
    ),
    summary: L(
      "Linux dizüstünde pil tüketimini ölçün, TLP ve PowerTOP ile analiz edin, CPU, GPU, USB, Wi-Fi ve disk güç yönetimini yapılandırın, şarj eşiklerini ayarlayın, askıya alma sorunlarını çözün ve pil sağlığını uzun vadede koruyun.",
      "Measure power consumption on a Linux laptop, analyse it with TLP and PowerTOP, configure CPU, GPU, USB, Wi-Fi and disk power management, set charge thresholds, fix suspend issues and protect battery health over time."
    ),
    highlights: L(
      [
        "Lityum iyon pil yaşlanması, şarj döngüleri ve sıcaklığın gerçek etkisi",
        "TLP kurulumu, çakışmaları önleme ve AC/pil profilleriyle ayrıntılı ayarlar",
        "PowerTOP ile tüketim analizi, sertleştirme ve kalıcı çekirdek parametreleri",
        "CPU/GPU güç yönetimi, şarj eşiği, uyku modu ve pil sağlığı izleme"
      ],
      [
        "Lithium-ion battery ageing, charge cycles and the real impact of temperature",
        "TLP installation, avoiding conflicts and detailed AC/battery profiles",
        "Consumption analysis with PowerTOP, hardening and persistent kernel parameters",
        "CPU/GPU power management, charge thresholds, suspend mode and battery health monitoring"
      ]
    ),
    tags: L(
      ["Linux", "Pil", "TLP", "PowerTOP", "Dizüstü", "Enerji Yönetimi", "Çekirdek"],
      ["Linux", "Battery", "TLP", "PowerTOP", "Laptop", "Power Management", "Kernel"]
    ),
    sections: [
      section(
        "battery-basics",
        "circle-help",
        "Lityum iyon pil fiziği ve Linux'ta neden daha fazla tüketim olur?",
        "Lithium-ion battery physics and why Linux consumes more power",
        [
          p(
            `Modern dizüstülerde lityum iyon veya lityum polimer piller kullanılır. Bu piller yüksek voltajda ve yüksek sıcaklıkta daha hızlı yaşlanır. Sürekli %100'de tutulan bir pil, %50 civarında tutulan pile göre belirgin biçimde daha hızlı kapasite kaybeder. Bu nedenle pil ömrünü uzatmanın iki ayağı vardır: günlük kullanımda watt tüketimini azaltmak ve uzun vadede hücrenin kimyasal yaşlanmasını yavaşlatmak.`,
            `Modern laptops use lithium-ion or lithium-polymer batteries. These cells age faster at high voltage and high temperature. A battery kept at 100 percent loses capacity noticeably faster than one kept around 50 percent. Extending battery life therefore has two legs: reducing watt consumption during daily use and slowing the cell's chemical ageing over the long term.`
          ),
          p(
            `Linux'ta varsayılan güç yönetimi her donanımda optimum değildir. Üreticiler Windows için özel sürücüler, güç planları ve gömülü denetleyici ayarları gönderir; Linux çekirdeği ise standart ACPI ve çekirdek sürücüleriyle çalışır. Bazı bileşenler varsayılan olarak yüksek güç durumunda kalabilir, PCIe bağlantıları boşta düşük güce geçmeyebilir veya USB aygıtları sürekli uyanık tutulabilir. TLP, PowerTOP ve çekirdek parametreleri bu boşlukları kapatmak için kullanılır.`,
            `Default power management on Linux is not optimal on every machine. Vendors ship proprietary drivers, power plans and embedded controller settings for Windows, while the Linux kernel relies on standard ACPI and kernel drivers. Some components may stay in a high-power state by default, PCIe links may not enter low power when idle or USB devices may be kept awake. TLP, PowerTOP and kernel parameters are used to close these gaps.`
          ),
          table(
            ["Tüketim kaynağı", "Tipik pay", "Ana ayar", "Beklenen etki"],
            ["Consumption source", "Typical share", "Main setting", "Expected impact"],
            [
              ["Ekran ve arka ışık", "En yüksek tekil pay", "Parlaklık, yenileme hızı", "Çok yüksek"],
              ["CPU", "Boşta ve yükte değişir", "Governor, turbo, C-state", "Yüksek"],
              ["GPU", "Boşta sürücüye bağlı", "Runtime PM, PRIME offload", "Yüksek"],
              ["Wi-Fi ve radyo", "Orta", "Power save, Bluetooth kapatma", "Orta"],
              ["Disk ve USB", "Düşük-orta", "APM, autosuspend, ASPM", "Orta"],
              ["Arka plan uygulamaları", "Değişken", "Gereksiz servisleri kapatma", "Değişken"]
            ],
            [
              ["Screen and backlight", "Largest single share", "Brightness, refresh rate", "Very high"],
              ["CPU", "Varies idle and load", "Governor, turbo, C-states", "High"],
              ["GPU", "Vendor dependent at idle", "Runtime PM, PRIME offload", "High"],
              ["Wi-Fi and radios", "Medium", "Power save, disable Bluetooth", "Medium"],
              ["Disk and USB", "Low-medium", "APM, autosuspend, ASPM", "Medium"],
              ["Background applications", "Variable", "Disable unnecessary services", "Variable"]
            ]
          ),
          callout(
            "warn",
            "Pil ömrü yalnızca watt değil, kullanım alışkanlığıdır",
            "Battery life is not only about watts but usage habits",
            "Sürekli fişte kalan, sıcak ortamda çalışan ve %100'de tutulan bir pil için yazılım ayarları sınırlı fayda sağlar. Şarj eşiği destekleyen bir dizüstünde %75-80 üst sınırı belirlemek, sıcak havada serin tutmak ve uzun süre kullanılmayacaksa pili yaklaşık %50'de bırakmak kapasite kaybını belirgin biçimde yavaşlatır.",
            "For a battery kept plugged in, running hot and held at 100 percent, software settings offer limited benefit. Setting an upper limit of 75-80 percent on a laptop that supports charge thresholds, keeping it cool and leaving the battery near 50 percent during long storage noticeably slows capacity loss."
          )
        ]
      ),
      section(
        "measure-baseline",
        "activity",
        "Ölçüm ve başlangıç durumunu kaydetme",
        "Measurement and recording the baseline",
        [
          p(
            `Herhangi bir ayarı değiştirmeden önce mevcut tüketimi ölçmek gerekir. Pilin energy_now ve power_now dosyaları anlık watt değerini verir. upower ve powerstat daha okunabilir özetler sunar. Ölçümü sabit parlaklıkta, sabit arka plan uygulamalarında ve aynı görevde yapın; aksi halde elde edilen farkın ayardan mı yoksa kullanımdan mı kaynaklandığını bilemezsiniz.`,
            `Before changing any setting you must measure current consumption. The battery's energy_now and power_now files provide instant watt values. upower and powerstat offer more readable summaries. Measure at fixed brightness, with the same background applications and the same workload; otherwise you cannot tell whether a difference comes from the setting or from usage.`
          ),
          code(
            "Anlık güç tüketimi ve pil sağlığı",
            "Instant power consumption and battery health",
            `upower -e
upower -i /org/freedesktop/UPower/devices/battery_BAT0
cat /sys/class/power_supply/BAT0/energy_now
cat /sys/class/power_supply/BAT0/power_now
cat /sys/class/power_supply/BAT0/charge_full
cat /sys/class/power_supply/BAT0/charge_full_design
cat /sys/class/power_supply/BAT0/cycle_count
watch -n 2 cat /sys/class/power_supply/BAT0/power_now`,
            "power_now değeri mikrowatt cinsindendir; 10000000 değeri 10 watt demektir. charge_full değerini charge_full_design değerine bölerek sağlık yüzdesini hesaplayabilirsiniz. Bazı dizüstülerde cycle_count görünmez; bu durumda üretici aracı veya BIOS pili raporlar. Ölçüm sırasında fişi çıkarın ve en az iki dakika bekleyin.",
            "power_now is in microwatts; a value of 10000000 means 10 watts. Dividing charge_full by charge_full_design gives the health percentage. On some laptops cycle_count is unavailable; in that case the vendor tool or BIOS reports it. During measurement unplug the charger and wait at least two minutes."
          ),
          code(
            "PowerTOP ile tüketim analizi",
            "Consumption analysis with PowerTOP",
            `sudo apt install powertop
sudo powertop --calibrate
sudo powertop --html=/tmp/powertop-report.html
sudo powertop --time=60
sudo powertop --auto-tune
grep -i "Package" /sys/devices/system/cpu/cpu0/cpufreq/scaling_cur_freq 2>/dev/null
cat /sys/devices/system/cpu/intel_pstate/no_turbo 2>/dev/null`,
            "powertop --calibrate ekran parlaklığı, Wi-Fi ve USB gibi aygıtları sırayla açıp kapatarak güç ölçümünü kalibre eder; yaklaşık 10-20 dakika sürer. --html raporu tüketim sıralamasını, uyandırma kaynaklarını ve ayarlanabilir parametreleri kaydeder. --auto-tune tüm önerilen ayarları hemen uygular; ancak bu geçicidir ve TLP ile çakışabilir.",
            "powertop --calibrate calibrates measurements by toggling screen brightness, Wi-Fi and USB devices in turn; it takes about 10-20 minutes. The --html report records consumption ranking, wakeup sources and tunable parameters. --auto-tune applies all recommended settings immediately, but this is temporary and may conflict with TLP."
          )
        ]
      ),
      section(
        "tlp-install",
        "download",
        "TLP kurulumu ve power-profiles-daemon çakışması",
        "Installing TLP and the power-profiles-daemon conflict",
        [
          p(
            `TLP, dizüstü bilgisayarlar için otomatik güç yönetimi sağlayan bir servistir. AC ve pil durumuna göre ayrı profiller uygular; CPU frekans yöneticisi, turbo, PCIe güç yönetimi, USB otomatik askıya alma, Wi-Fi tasarrufu ve şarj eşikleri gibi birçok ayarı yönetir. Masaüstü ortamlarının sunduğu power-profiles-daemon ile aynı anda çalıştığında ikisi aynı çekirdek ayarlarını değiştirmeye çalışır; bu yüzden birini seçmek gerekir.`,
            `TLP is a service providing automatic power management for laptops. It applies separate profiles for AC and battery and manages many settings including CPU frequency governor, turbo, PCIe power management, USB autosuspend, Wi-Fi power saving and charge thresholds. When run alongside the power-profiles-daemon offered by desktop environments both try to change the same kernel settings, so you must choose one.`
          ),
          code(
            "TLP kurma ve servisi etkinleştirme",
            "Installing TLP and enabling the service",
            `sudo apt install tlp tlp-rdw
sudo systemctl disable --now power-profiles-daemon
sudo systemctl enable --now tlp
sudo tlp-stat -s
sudo tlp-stat -b
sudo tlp-stat -p
sudo tlp start
systemctl status tlp --no-pager`,
            "Fedora'da sudo dnf install tlp tlp-rdw, Arch'ta sudo pacman -S tlp tlp-rdw kullanın. tlp-rdw radyo aygıtlarının açma kapama kurallarını yönetir; kullanmıyorsanız ayrıca kurmak zorunda değilsiniz. tlp-stat -s servis durumunu ve etkin güç profilini, -b pil bilgisini, -p işlemci ayarlarını gösterir.",
            "On Fedora use sudo dnf install tlp tlp-rdw and on Arch sudo pacman -S tlp tlp-rdw. tlp-rdw manages radio device switching rules; you do not have to install it if you do not use it. tlp-stat -s shows service status and active power profile, -b battery details and -p processor settings."
          ),
          callout(
            "info",
            "GNOME güç modu düğmesi TLP ile çalışmaz",
            "The GNOME power mode switch does not work with TLP",
            "power-profiles-daemon devre dışı bırakıldığında GNOME üst panelindeki Güç Tasarrufu, Dengeli ve Performans seçenekleri işlevsiz kalır. Bu durumda profilleri tlpctl veya TLP ayar dosyası üzerinden yönetin. Masaüstü güç modu düğmesini kullanmak istiyorsanız TLP yerine power-profiles-daemon ile çekirdek parametrelerini birlikte kullanmayı değerlendirin.",
            "When power-profiles-daemon is disabled the Power Saver, Balanced and Performance entries in the GNOME top panel stop working. In that case manage profiles through tlpctl or the TLP configuration file. If you want to keep the desktop power mode switch, consider using power-profiles-daemon together with kernel parameters instead of TLP."
          )
        ]
      ),
      section(
        "tlp-config",
        "file-text",
        "TLP ayarlarını ayrıntılı yapılandırma",
        "Detailed TLP configuration",
        [
          p(
            `TLP'nin varsayılan ayarları birçok dizüstünde iyi çalışır; ancak donanıma özel ince ayar için /etc/tlp.d/ altında kendi dosyanızı oluşturmak en temiz yöntemdir. Bu dizindeki dosyalar alfabetik sırayla okunur ve /etc/tlp.conf içeriğini geçersiz kılar. Ayarları değiştirdikten sonra sudo tlp start komutuyla profili yeniden uygulayın ve tlp-stat çıktısıyla gerçekten etkinleştiğini doğrulayın.`,
            `TLP's default settings work well on many laptops, but for hardware-specific tuning creating your own file under /etc/tlp.d/ is the cleanest approach. Files in this directory are read in alphabetical order and override /etc/tlp.conf. After changing settings reapply the profile with sudo tlp start and verify with tlp-stat output that they actually took effect.`
          ),
          code(
            "Özel TLP profili",
            "Custom TLP profile",
            `sudo tee /etc/tlp.d/00-custom.conf >/dev/null <<'EOF'
TLP_ENABLE=1
CPU_SCALING_GOVERNOR_ON_AC=performance
CPU_SCALING_GOVERNOR_ON_BAT=powersave
CPU_ENERGY_PERF_POLICY_ON_AC=balance_performance
CPU_ENERGY_PERF_POLICY_ON_BAT=power
CPU_BOOST_ON_AC=1
CPU_BOOST_ON_BAT=0
PLATFORM_PROFILE_ON_AC=balanced
PLATFORM_PROFILE_ON_BAT=low-power
PCIE_ASPM_ON_AC=default
PCIE_ASPM_ON_BAT=powersupersave
RUNTIME_PM_ON_AC=on
RUNTIME_PM_ON_BAT=auto
USB_AUTOSUSPEND=1
WIFI_PWR_ON_AC=off
WIFI_PWR_ON_BAT=on
SATA_LINKPWR_ON_BAT=med_power_with_dipm
START_CHARGE_THRESH_BAT0=75
STOP_CHARGE_THRESH_BAT0=80
EOF
sudo tlp start
sudo tlp-stat -s
sudo tlp-stat -p | head -n 60`,
            "PLATFORM_PROFILE ve START_CHARGE_THRESH ayarları her cihazda desteklenmez; tlp-stat çıktısında desteklenen değerleri kontrol edin. NVIDIA veya AMD harici ekran kartı olan dizüstülerde PCIe ASPM bazı sürücülerle uyumsuzluk yaratabilir; kararsızlık görürseniz powersupersave yerine default deneyin. Şarj eşiği desteklenmiyorsa satırları kaldırın.",
            "PLATFORM_PROFILE and START_CHARGE_THRESH settings are not supported on every device; check the supported values in tlp-stat output. On laptops with a discrete NVIDIA or AMD GPU, PCIe ASPM may be incompatible with some drivers; if instability appears try default instead of powersupersave. Remove the charge threshold lines if they are unsupported."
          ),
          p(
            `TLP ayarlarında aşırı agresif değerlerden kaçının. Örneğin pilde CPU'yu sürekli en düşük frekansta tutmak arayüzün takılmasına, turbo'yu tamamen kapatmak ise derleme ve oyun gibi yüklerde belirgin yavaşlamaya yol açar. Pil modunda web'de gezinme ve ofis işleri için powersave genellikle yeterlidir; ağır iş yaparken geçici olarak AC profiline dönmek veya platform profilini balanced yapmak daha dengeli bir deneyim sunar.`,
            `Avoid overly aggressive values in TLP settings. For example keeping the CPU at its lowest frequency on battery makes the interface stutter, while disabling turbo completely causes noticeable slowdown in workloads such as compiling and gaming. On battery the powersave governor is usually enough for browsing and office work; for heavy tasks temporarily returning to the AC profile or setting the platform profile to balanced offers a more balanced experience.`
          )
        ]
      ),
      section(
        "powertop",
        "search",
        "PowerTOP ile tanılama ve ayarları kalıcı hale getirme",
        "Diagnosing with PowerTOP and making settings persistent",
        [
          p(
            `PowerTOP, Intel tarafından geliştirilen ve Linux sistemlerde güç tüketimini süreç, aygıt, kesme ve çekirdek etkinliği düzeyinde inceleyen bir tanılama aracıdır. Özellikle pil modunda hangi sürecin veya aygıtın işlemciyi uyanık tuttuğunu görmek için değerlidir. Ancak PowerTOP'un Tunables sekmesindeki ayarları --auto-tune ile uygulamak geçicidir; kalıcı olması için aynı ayarların TLP veya udev kurallarına taşınması gerekir.`,
            `PowerTOP is a diagnostic tool developed by Intel that analyses power consumption on Linux at the process, device, interrupt and kernel activity level. It is valuable for seeing which process or device keeps the CPU awake on battery. However applying settings from PowerTOP's Tunables tab with --auto-tune is temporary; for persistence the same settings must be moved into TLP or udev rules.`
          ),
          table(
            ["Sekme", "Ne gösterir?", "Nasıl kullanılır?"],
            ["Tab", "What does it show?", "How to use it?"],
            [
              ["Overview", "Toplam tüketim ve uyandırma sıklığı", "Kalibrasyondan sonra ilk bakış"],
              ["Idle Stats", "CPU C-state ve paket durumları", "Derin uykuya girmeyen çekirdekleri bulma"],
              ["Frequency Stats", "P-state ve frekans dağılımı", "CPU'nun boşta yüksek frekansta kalması"],
              ["Device Stats", "Aygıt bazında uyandırma ve tüketim", "USB, Wi-Fi ve disk etkisini ölçme"],
              ["Tunables", "İyi ve kötü ayarlanmış çekirdek parametreleri", "Kalıcı TLP ayarına aday bulma"],
              ["Wakeups", "Saniyedeki uyandırma sayısı", "Arka plan süreçlerini tespit etme"]
            ],
            [
              ["Overview", "Total consumption and wakeup rate", "First look after calibration"],
              ["Idle Stats", "CPU C-state and package states", "Finding cores not entering deep sleep"],
              ["Frequency Stats", "P-state and frequency distribution", "CPU staying at high frequency while idle"],
              ["Device Stats", "Per-device wakeups and consumption", "Measuring USB, Wi-Fi and disk impact"],
              ["Tunables", "Good and bad kernel parameters", "Finding candidates for persistent TLP settings"],
              ["Wakeups", "Wakeups per second", "Identifying background processes"]
            ]
          ),
          code(
            "Uyandırma kaynaklarını inceleme",
            "Inspecting wakeup sources",
            `sudo powertop --time=30
cat /proc/interrupts | sort -k2 -nr | head -n 20
grep . /sys/bus/usb/devices/*/power/wakeup 2>/dev/null
grep . /sys/class/net/*/device/power/wakeup 2>/dev/null
sudo lsof -i -P -n | head -n 40
systemd-analyze blame | head -n 30`,
            "Yüksek uyandırma sayısına sahip kesmeler ve USB aygıtları pil tüketimini artırır. lsusb ile hangi aygıtın hangi yolda olduğunu eşleştirin. Bluetooth, web kamerası ve harici disk gibi kullanmadığınız aygıtları çıkarın veya TLP'de autosuspend'e bırakın. systemd-analyze blame açılışta yavaş servisleri gösterir; sürekli çalışan arka plan servislerini systemctl list-units ile inceleyin.",
            "Interrupts and USB devices with high wakeup counts increase battery drain. Use lsusb to map which device is on which path. Remove unused devices such as Bluetooth dongles, webcams and external disks or leave them to autosuspend in TLP. systemd-analyze blame shows slow services at boot; inspect always-running background services with systemctl list-units."
          )
        ]
      ),
      section(
        "kernel-params",
        "terminal",
        "Çekirdek parametreleri, CPU yöneticisi ve disk yazma davranışı",
        "Kernel parameters, CPU governor and disk write behaviour",
        [
          p(
            `Çekirdek parametreleri TLP'nin kapsamadığı bazı davranışları etkiler. vm.laptop_mode disk yazmalarını geciktirerek diskin daha uzun süre uyku durumunda kalmasını sağlar; ancak beklenmedik güç kesintisinde veri kaybı riskini artırır. kernel.nmi_watchdog kapatmak boşta uyandırmaları azaltır. Bu ayarları /etc/sysctl.d/ altında kalıcı hale getirin ve her birini tek tek ölçerek ekleyin.`,
            `Kernel parameters affect some behaviour not covered by TLP. vm.laptop_mode delays disk writes so the disk can stay in sleep longer, but it increases data loss risk on an unexpected power loss. Disabling kernel.nmi_watchdog reduces idle wakeups. Make these settings persistent under /etc/sysctl.d/ and add them one at a time while measuring.`
          ),
          code(
            "Kalıcı çekirdek parametreleri",
            "Persistent kernel parameters",
            `sudo tee /etc/sysctl.d/99-power.conf >/dev/null <<'EOF'
vm.laptop_mode=5
vm.dirty_writeback_centisecs=6000
vm.dirty_expire_centisecs=12000
kernel.nmi_watchdog=0
kernel.sched_autogroup_enabled=1
EOF
sudo sysctl --system
cat /sys/devices/system/cpu/cpu0/cpufreq/scaling_driver
cat /sys/devices/system/cpu/cpu0/cpufreq/scaling_available_governors
cat /sys/devices/system/cpu/intel_pstate/no_turbo 2>/dev/null
cat /sys/devices/system/cpu/amd_pstate/status 2>/dev/null
sudo cpupower frequency-info`,
            "scaling_driver intel_pstate, amd-pstate-epp veya acpi-cpufreq gibi değerler döndürür. amd_pstate=active çekirdek parametresi modern AMD işlemcilerde daha iyi güç yönetimi sağlar; GRUB ayarlarında GRUB_CMDLINE_LINUX_DEFAULT satırına eklenir. Bu değişikliklerden sonra yeniden başlatma gerekir ve önceki ayarlara dönüş için GRUB yedeği alın.",
            "scaling_driver returns values such as intel_pstate, amd-pstate-epp or acpi-cpufreq. The amd_pstate=active kernel parameter provides better power management on modern AMD processors; add it to GRUB_CMDLINE_LINUX_DEFAULT in the GRUB configuration. These changes require a reboot and you should back up the GRUB configuration to roll back."
          ),
          p(
            `CPU turbo davranışı pil süresini en çok etkileyen ayarlardan biridir. Pil modunda turbo'yu kapatmak sıcaklığı ve tüketimi düşürürken ağır işlerde performansı da düşürür. Intel işlemcilerde intel_pstate/no_turbo dosyası, AMD işlemcilerde amd_pstate veya acpi-cpufreq altında boost ayarı kullanılır. TLP üzerinden CPU_BOOST_ON_BAT=0 ayarı bu işi otomatikleştirir; elle dosyaya yazmak yerine TLP'yi tercih etmek ayarların tutarlı kalmasını sağlar.`,
            `CPU turbo behaviour is one of the settings that most affects battery life. Disabling turbo on battery lowers temperature and consumption but also reduces performance in heavy tasks. On Intel processors the intel_pstate/no_turbo file is used, on AMD processors the boost setting under amd_pstate or acpi-cpufreq. The CPU_BOOST_ON_BAT=0 setting in TLP automates this; preferring TLP over writing files manually keeps settings consistent.`
          )
        ]
      ),
      section(
        "graphics",
        "monitor",
        "Ekran, arka ışık ve GPU güç yönetimi",
        "Display, backlight and GPU power management",
        [
          p(
            `Ekran bir dizüstünün en büyük tekil tüketicisidir. Parlaklığı ortam ışığına göre ayarlamak, kullanılmadığında ekranı kısa sürede kapatmak ve yüksek yenileme hızını pilde düşürmek belirgin tasarruf sağlar. Harici bir NVIDIA veya AMD ekran kartı varsa boşta mümkün olduğunca uykuya girmesi gerekir. NVIDIA açık kaynak çekirdek modülleriyle runtime power management desteklenir; ancak sürücü sürümüne ve PRIME yapılandırmasına dikkat edilmelidir.`,
            `The display is the largest single consumer in a laptop. Matching brightness to ambient light, turning off the screen quickly when idle and lowering the refresh rate on battery provide noticeable savings. If a discrete NVIDIA or AMD GPU is present it must enter sleep whenever idle. NVIDIA supports runtime power management with open kernel modules, but driver version and PRIME configuration matter.`
          ),
          code(
            "Ekran ve GPU güç durumunu inceleme",
            "Inspecting display and GPU power state",
            `cat /sys/class/backlight/*/brightness
cat /sys/class/backlight/*/max_brightness
ls /sys/class/drm/*/status
for d in /sys/class/drm/*/status; do echo "$d $(cat $d)"; done
cat /sys/bus/pci/devices/*/power/runtime_status 2>/dev/null
nvidia-smi
prime-run glxinfo -B
cat /sys/module/i915/parameters/enable_psr 2>/dev/null
xrandr --query`,
            "runtime_status değeri suspended ise aygıt uykuya girmiş demektir. NVIDIA için prime-run komutu uygulamayı harici kartta çalıştırır; günlük masaüstü kullanımında harici kartın uykuya girmesini engelleyen uygulamaları tespit etmek için nvidia-smi çıktısına bakın. Firefox gibi uygulamalarda donanım hızlandırmayı harici karta zorlamak yerine entegre karta bırakmak pilde daha verimlidir.",
            "If runtime_status is suspended the device is asleep. For NVIDIA the prime-run command runs an application on the discrete card; check nvidia-smi output to find applications preventing the discrete card from sleeping during normal desktop use. In applications such as Firefox leaving hardware acceleration on the integrated GPU rather than forcing the discrete card is more efficient on battery."
          ),
          p(
            `Parlaklık yönetimi için masaüstü ortamının güç ayarlarını kullanın. GNOME'da boşta ekranı kapatma süresini gsettings ile, KDE'de Güç Yönetimi ayarlarından yapılandırabilirsiniz. Gece ışığı veya mavi ışık filtresi tüketimi doğrudan azaltmaz; ancak uyku düzenini destekler. Parlaklık eğrisi için laptop-mode-tools yerine doğrudan /sys/class/backlight üzerindeki ambiant ışık sensörünü kullanan araçlar tercih edilebilir.`,
            `Use the desktop environment's power settings to manage brightness. In GNOME configure the idle screen-off timeout with gsettings and in KDE through Power Management settings. Night light or blue light filters do not directly reduce consumption but support sleep hygiene. For brightness curves, tools that use the ambient light sensor directly through /sys/class/backlight can be preferred over laptop-mode-tools.`
          )
        ]
      ),
      section(
        "charge-thresholds",
        "zap",
        "Şarj eşikleri, pil kalibrasyonu ve uzun vadeli koruma",
        "Charge thresholds, battery calibration and long-term protection",
        [
          p(
            `Sürekli fişte kalan dizüstülerde pili %75-80 aralığında tutmak, hücre voltajını düşük tutarak yaşlanmayı yavaşlatır. Lenovo ThinkPad, Dell, ASUS, MSI ve bazı System76 modelleri şarj eşiklerini Linux üzerinden destekler. TLP ile tlp setcharge komutu veya ayar dosyasındaki START_CHARGE_THRESH_BAT0 ve STOP_CHARGE_THRESH_BAT0 satırları kullanılabilir. Desteklenmeyen cihazlarda üretici BIOS ayarına veya gömülü denetleyici arayüzüne bakmak gerekir.`,
            `Keeping the battery between 75 and 80 percent on a laptop that stays plugged in slows ageing by keeping cell voltage lower. Lenovo ThinkPad, Dell, ASUS, MSI and some System76 models support charge thresholds from Linux. With TLP use the tlp setcharge command or the START_CHARGE_THRESH_BAT0 and STOP_CHARGE_THRESH_BAT0 lines in the configuration file. On unsupported devices check the vendor BIOS setting or embedded controller interface.`
          ),
          code(
            "Şarj eşiğini okuma ve ayarlama",
            "Reading and setting charge thresholds",
            `sudo tlp-stat -b
sudo tlp setcharge 75 80 BAT0
cat /sys/class/power_supply/BAT0/charge_control_start_threshold 2>/dev/null
cat /sys/class/power_supply/BAT0/charge_control_end_threshold 2>/dev/null
ls /sys/class/power_supply/
cat /sys/class/power_supply/AC/online 2>/dev/null
sudo tlp setcharge 0 100 BAT0`,
            "Değerler sırasıyla alt ve üst eşiktir. Alt eşik pilin şarj işlemine başlayacağı seviyedir; genellikle üst eşiğin 5 puan altı seçilir. Tümüyle dolu bir pil gerektiğinde geçici olarak 0 100 ayarına dönüp şarj tamamlandıktan sonra eski eşiğe alabilirsiniz. Kalıcı ayar için TLP yapılandırma dosyasındaki eşik satırlarını kullanın.",
            "The values are the lower and upper thresholds. The lower threshold is where charging resumes, usually chosen 5 points below the upper threshold. When you need a full battery temporarily switch to 0 100, let it charge and then restore the previous threshold. For a persistent setting use the threshold lines in the TLP configuration file."
          ),
          p(
            `Pil kalibrasyonu, yakıt göstergesinin doğru okunması için gereken nadir bir işlemdir. Modern lityum pillerde her ay kalibrasyon yapmak pil için iyi değildir; gösterge belirgin sapmaya başladığında üretici talimatına göre tam şarj ve kontrollü deşarj yapılır. Pil uzun süre kullanılmayacaksa yaklaşık %50 şarjla serin ve kuru bir yerde saklanmalıdır. Sıfır şarjda bırakılan pil derin deşarjla kalıcı hasar görebilir.`,
            `Battery calibration is an occasional procedure needed for an accurate fuel gauge. On modern lithium batteries calibrating every month is not good for the cell; when the gauge clearly drifts perform a full charge and controlled discharge according to the vendor instructions. If the battery will not be used for a long time store it at around 50 percent in a cool, dry place. A battery left at zero can suffer permanent damage from deep discharge.`
          )
        ]
      ),
      section(
        "suspend-hibernate",
        "moon",
        "Uyku, hazırda bekletme ve uyandırma sorunları",
        "Suspend, hibernation and wakeup issues",
        [
          p(
            `Modern dizüstülerde askıya alma iki biçimde çalışır: s2idle düşük güçte uyanık kalır ve daha hızlı uyanır, deep ise belleği RAM'de tutarak işlemciyi neredeyse tamamen kapatır ve daha az enerji tüketir. Çekirdek hangi modu desteklediğini /sys/power/mem_sleep dosyasında gösterir. Askıya alma sonrası pil belirgin biçimde azalıyorsa s2idle yerine deep modu veya hazırda bekletme için yeterli swap alanı ve uygun çekirdek parametreleri gerekir.`,
            `On modern laptops suspend works in two modes: s2idle stays awake at low power and resumes faster, while deep keeps memory in RAM, turns the processor almost completely off and uses less energy. The kernel shows supported modes in /sys/power/mem_sleep. If the battery drains noticeably after suspend, try deep mode instead of s2idle or configure hibernation with enough swap space and appropriate kernel parameters.`
          ),
          code(
            "Uyku modları ve günlükleri inceleme",
            "Inspecting suspend modes and logs",
            `cat /sys/power/mem_sleep
cat /proc/cmdline
sudo systemctl status systemd-suspend --no-pager
journalctl -b -u systemd-suspend --no-pager
journalctl -b -k | grep -i -E 'suspend|resume|wakeup' | tail -n 50
cat /proc/acpi/wakeup
sudo dmesg | grep -i -E 'firmware|acpi|s0ix'
systemctl list-timers --all`,
            "mem_sleep dosyasındaki köşeli parantez etkin modu gösterir. deep modunu seçmek için çekirdek komut satırına mem_sleep_default=deep eklenir. Uyandıktan sonra pil azalıyorsa /proc/acpi/wakeup listesindeki gereksiz uyandırma aygıtlarını devre dışı bırakın; ancak klavye veya güç düğmesini kapatmamaya dikkat edin.",
            "The brackets in mem_sleep show the active mode. To select deep mode add mem_sleep_default=deep to the kernel command line. If battery drains after resume disable unnecessary wakeup devices in /proc/acpi/wakeup, but be careful not to disable the keyboard or power button."
          )
        ]
      ),
      section(
        "troubleshooting",
        "alert-circle",
        "Sorun giderme: pil algılanmıyor, ayarlar uygulanmıyor veya ısınma var",
        "Troubleshooting: battery not detected, settings not applied or overheating",
        [
          p(
            `Pil algılanmıyor veya sağlık bilgisi görünmüyorsa önce çekirdek günlüklerinde ACPI ve batarya hatalarına bakın. Bazı dizüstülerde batarya sürücüsü için çekirdek parametresi gerekir; bazılarında ise gömülü denetleyici firmware güncellemesi gerekir. TLP ayarları uygulanmıyorsa power-profiles-daemon gibi başka bir servisin çakışıp çakışmadığını, tlp-stat çıktısında ilgili ayarın desteklenip desteklenmediğini kontrol edin. Aşırı ısınma pil ömrünü hızla düşürür; fan ve termal macun bakımı yazılımdan önce gelir.`,
            `If the battery is not detected or health information is missing, first look for ACPI and battery errors in the kernel log. Some laptops require a kernel parameter for the battery driver; others need an embedded controller firmware update. If TLP settings are not applied, check whether another service such as power-profiles-daemon conflicts and whether the setting is supported in tlp-stat output. Overheating rapidly reduces battery life; fan and thermal paste maintenance comes before software.`
          ),
          table(
            ["Belirti", "Olası neden", "Çözüm"],
            ["Symptom", "Likely cause", "Fix"],
            [
              ["Pil görünmüyor", "ACPI hatası veya eksik modül", "dmesg, acpi, BIOS güncellemesi"],
              ["TLP ayarları uygulanmıyor", "power-profiles-daemon çakışması", "Servisi devre dışı bırakın, tlp-stat kontrol edin"],
              ["Şarj eşiği desteklenmiyor", "Donanım veya firmware desteği yok", "BIOS ayarı veya üretici aracı"],
              ["Uyandıktan sonra hızlı tüketim", "s2idle veya uyandırma aygıtı", "mem_sleep_default=deep, wakeup listesi"],
              ["Sıcaklık yüksek", "Fan tozu, termal macun, turbo", "Temizlik, bakım, turbo sınırı"],
              ["Wi-Fi sürekli bağlantı kopuyor", "Aşırı agresif güç tasarrufu", "WIFI_PWR_ON_BAT=off deneyin"],
              ["Ses cihazı kayboluyor", "USB autosuspend uyumsuzluğu", "Belirli aygıt için autosuspend kuralı"],
              ["Uyku sonrası donma", "Sürücü veya BIOS uyumsuzluğu", "Günlük inceleme, çekirdek sürümü, BIOS güncellemesi"]
            ],
            [
              ["Battery not visible", "ACPI error or missing module", "dmesg, acpi, BIOS update"],
              ["TLP settings not applied", "power-profiles-daemon conflict", "Disable the service, check tlp-stat"],
              ["Charge threshold unsupported", "No hardware or firmware support", "BIOS setting or vendor tool"],
              ["Fast drain after resume", "s2idle or wakeup device", "mem_sleep_default=deep, wakeup list"],
              ["High temperature", "Fan dust, thermal paste, turbo", "Cleaning, maintenance, turbo limit"],
              ["Wi-Fi disconnects repeatedly", "Overly aggressive power saving", "Try WIFI_PWR_ON_BAT=off"],
              ["Audio device disappears", "USB autosuspend incompatibility", "Autosuspend rule for the specific device"],
              ["Freeze after suspend", "Driver or BIOS incompatibility", "Inspect logs, kernel version, BIOS update"]
            ]
          ),
          code(
            "Pil ve güç yönetimi tanılama",
            "Battery and power management diagnostics",
            `sudo tlp-stat --verbose
journalctl -b -p err --no-pager | tail -n 50
journalctl -b -k | grep -i -E 'battery|acpi|thermal|throttle' | tail -n 50
sensors
sudo smartctl -a /dev/nvme0 2>/dev/null | head -n 40
systemctl list-units --type=service --state=running --no-pager
sudo powertop --time=20`,
            "tlp-stat --verbose desteklenen ve desteklenmeyen tüm ayarları gösterir. journalctl -p err son önyüklemedeki hataları listeler. sensors sıcaklıkları, smartctl NVMe sıcaklık ve sağlık bilgisini verir. Çalışan servisler arasında gereksiz olanları devre dışı bırakmadan önce ne işe yaradıklarını kontrol edin.",
            "tlp-stat --verbose shows all supported and unsupported settings. journalctl -p err lists errors from the last boot. sensors shows temperatures and smartctl provides NVMe temperature and health information. Before disabling unnecessary running services check what they do."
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
            ["Değişiklik öncesi pil tüketimini ve sağlığını ölçüp kaydettim", "I measured and recorded battery consumption and health before changes"],
            ["PowerTOP ile kalibrasyon yapıp uyandırma kaynaklarını inceledim", "I calibrated with PowerTOP and inspected wakeup sources"],
            ["power-profiles-daemon çakışmasını giderip TLP'yi etkinleştirdim", "I resolved the power-profiles-daemon conflict and enabled TLP"],
            ["TLP ayarlarını /etc/tlp.d altında belgeleyerek yapılandırdım", "I configured TLP settings in a documented file under /etc/tlp.d"],
            ["Pil modunda CPU, platform profili ve PCIe ayarlarını test ettim", "I tested CPU, platform profile and PCIe settings on battery"],
            ["Gereksiz çekirdek parametrelerini ölçerek /etc/sysctl.d altına ekledim", "I added only measured kernel parameters under /etc/sysctl.d"],
            ["Ekran parlaklığı, yenileme hızı ve GPU uyku durumunu kontrol ettim", "I checked screen brightness, refresh rate and GPU sleep state"],
            ["Destekleniyorsa şarj eşiklerini ayarladım ve doğruladım", "I set and verified charge thresholds where supported"],
            ["Uyku ve hazırda bekletme davranışını test ettim", "I tested suspend and hibernation behaviour"],
            ["Isınma, fan ve pil sağlığı için düzenli kontrol planı oluşturdum", "I created a regular check plan for heat, fans and battery health"]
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
            `Aşağıdaki iki ana video konuyu iki dilde ele alır: ilki İngilizce olarak TLP ve PowerTOP ile güç yönetimini gösterir; ikincisi Türkçe olarak TLP arayüzüyle dizüstü pil ömrünü uzatmayı anlatır. Ek videolar İngilizce olarak PowerTOP kullanımını, Türkçe olarak Linux'ta dizüstü pil tasarrufunu ele alır.`,
            `The two main videos cover the topic in two languages: the first demonstrates power management with TLP and PowerTOP in English; the second explains extending laptop battery life with the TLP interface in Turkish. The extras cover using PowerTOP in English and laptop power saving on Linux in Turkish.`
          ),
          videos("", "", "", "", [
            video(
              "Ku0491LfhR4",
              "Linux Power Management & Monitoring with TLP & Powertop",
              "Linux Power Management & Monitoring with TLP & Powertop",
              "DorianDotSlash (İngilizce)",
              "DorianDotSlash (English)",
              "TLP kurulumu, etkinleştirme, tlp-stat ile izleme ve PowerTOP tüketim takibini uygulamalı gösterir.",
              "Practically demonstrates TLP installation, enabling, monitoring with tlp-stat and PowerTOP consumption tracking."
            ),
            video(
              "cLf1LrvinQw",
              "CachyOS Linux TLP UI Rehberi: Laptop Pil Ömrünü Uzatın ve Sıcaklığı Düşürün Kurulumu ve Güç Ayarları",
              "CachyOS Linux TLP UI Rehberi: Laptop Pil Ömrünü Uzatın ve Sıcaklığı Düşürün Kurulumu ve Güç Ayarları",
              "Cihan Aygün (Türkçe)",
              "Cihan Aygün (Turkish)",
              "Linux üzerinde TLP arayüzünü kurmayı ve pil ömrünü uzatacak güç ayarlarını Türkçe olarak anlatır.",
              "Explains installing the TLP interface and configuring power settings to extend battery life on Linux in Turkish."
            )
          ]),
          videos(
            "Ek videolar",
            "Extra videos",
            `İki ek kaynak: ilki İngilizce olarak PowerTOP ile pil tüketimini analiz etmeyi ve ayarları kalıcı yapmayı gösterir; ikincisi Türkçe olarak Linux dizüstüde pil tasarrufu yaklaşımını ele alır.`,
            `Two extras: the first shows analysing battery consumption with PowerTOP and making settings persistent in English; the second covers the laptop power saving approach on Linux in Turkish.`,
            [
              video(
                "kqT5yJ9SSmw",
                "PowerTOP Explained — Optimize Linux Battery Life",
                "PowerTOP Explained — Optimize Linux Battery Life",
                "CorpIT (İngilizce)",
                "CorpIT (English)",
                "PowerTOP kurulumu, kalibrasyon, sekmelerin anlamı, otomatik ayar ve TLP ile karşılaştırmasını anlatır.",
                "Explains PowerTOP installation, calibration, the meaning of its tabs, auto-tuning and comparison with TLP."
              ),
              video(
                "W51HStJmna8",
                "Linux Kurulumu Sonrası 14 ÖNERİ",
                "Linux Kurulumu Sonrası 14 ÖNERİ",
                "Yusuf İpek (Türkçe)",
                "Yusuf İpek (Turkish)",
                "Linux kurulumundan sonra yapılması gereken adımlar arasında TLP-UI kurulumunu, güç yönetimini ve pil ömrüne etki eden önerileri Türkçe olarak anlatır.",
                "Explains steps to take after installing Linux including TLP-UI installation, power management and tips affecting battery life in Turkish."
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
            `Aşağıdaki sekiz resmî kaynak TLP, PowerTOP, Linux çekirdek güç yönetimi ve dizüstü donanım ayarları konusunda birincil başvuru noktalarıdır. Sürüm farklarını ve donanımınıza özel desteği kendi ortamınızda doğrulayın.`,
            `The eight official resources below are primary references for TLP, PowerTOP, Linux kernel power management and laptop hardware settings. Verify version differences and hardware-specific support in your own environment.`
          ),
          links("", "", [
            ext("https://linrunner.de/tlp/", "TLP", "TLP'nin resmî sitesi, kurulum, ayarlar ve sorun giderme belgeleri.", "Official TLP site, installation, settings and troubleshooting documentation."),
            ext("https://linrunner.de/tlp/faq.html", "TLP FAQ", "TLP ile ilgili sık sorulan sorular ve donanım uyumluluk notları.", "Frequently asked questions about TLP and hardware compatibility notes."),
            ext("https://wiki.archlinux.org/title/Power_management", "Arch Wiki: Power Management", "Çekirdek, CPU, GPU ve aygıt düzeyinde güç yönetimi rehberi.", "Power management guide at kernel, CPU, GPU and device level."),
            ext("https://wiki.archlinux.org/title/TLP", "Arch Wiki: TLP", "TLP kurulumu, ayar dosyaları ve diğer araçlarla karşılaştırması.", "TLP installation, configuration files and comparison with other tools."),
            ext("https://docs.kernel.org/admin-guide/pm/index.html", "Linux Kernel Power Management", "Çekirdek güç yönetimi alt sistemi ve sürücü belgeleri.", "Kernel power management subsystem and driver documentation."),
            ext("https://docs.kernel.org/admin-guide/pm/intel_pstate.html", "Intel P-state Driver", "Intel işlemcilerde güç ve performans durumu yönetimi belgeleri.", "Documentation on power and performance state management on Intel processors."),
            ext("https://github.com/fenrus75/powertop", "PowerTOP Repository", "PowerTOP kaynak kodu, sürüm notları ve sorun takibi.", "PowerTOP source code, release notes and issue tracker."),
            ext("https://docs.kernel.org/admin-guide/acpi/index.html", "Linux ACPI Documentation", "ACPI, uyku durumları ve platform aygıtları hakkında çekirdek belgeleri.", "Kernel documentation on ACPI, sleep states and platform devices.")
          ])
        ]
      )
    ]
  };

  LP.data.addArticles([guideBattery]);

})();
