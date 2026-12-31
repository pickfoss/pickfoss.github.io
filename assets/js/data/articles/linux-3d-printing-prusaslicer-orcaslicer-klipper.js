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


  var guide3DPrinting = {
    id: "linux-3d-printing-prusaslicer-orcaslicer-klipper",
    category: "install-hardware",
    order: 24.5,
    icon: "printer",
    tone: "teal",
    published: "2027-01-01",
    updated: "2027-01-01",
    readingTime: 33,
    level: L("Orta", "Intermediate"),
    title: L(
      "Linux'ta 3D Baskı İş Akışı: PrusaSlicer veya OrcaSlicer ve Klipper ile Kendi Barındırma Baskı Sunucusu",
      "3D Printing Workflow on Linux: PrusaSlicer or OrcaSlicer and a Self-Hosted Klipper Print Server"
    ),
    summary: L(
      "Linux masaüstünde eksiksiz bir 3D baskı hattı kurun: dilimleyici seçimi ve profiller, Klipper, Moonraker, Mainsail veya Fluidd kurulumu, eksen ve termal kalibrasyon, uzaktan izleme, güvenlik, yedekleme ve sorun giderme.",
      "Build a complete 3D printing pipeline on the Linux desktop: slicer selection and profiles, Klipper, Moonraker, Mainsail or Fluidd installation, axis and thermal calibration, remote monitoring, security, backups and troubleshooting."
    ),
    highlights: L(
      [
        "CAD'den G-code'a iş akışı, Klipper ve Marlin arasındaki mimari fark",
        "PrusaSlicer ve OrcaSlicer kurulumu, profil, destek ve önizleme ayarları",
        "KIAUH ile Klipper, Moonraker, Mainsail veya Fluidd kurulumu ve yapılandırması",
        "Rotation distance, PID, flow, pressure advance, input shaping ve güvenli uzaktan erişim"
      ],
      [
        "CAD to G-code workflow and the architectural difference between Klipper and Marlin",
        "Installing PrusaSlicer and OrcaSlicer, profiles, supports and preview settings",
        "Installing and configuring Klipper, Moonraker, Mainsail or Fluidd with KIAUH",
        "Rotation distance, PID, flow, pressure advance, input shaping and secure remote access"
      ]
    ),
    tags: L(
      ["Linux", "3D Baskı", "Klipper", "PrusaSlicer", "OrcaSlicer", "Mainsail", "Donanım"],
      ["Linux", "3D Printing", "Klipper", "PrusaSlicer", "OrcaSlicer", "Mainsail", "Hardware"]
    ),
    sections: [
      section(
        "workflow-overview",
        "circle-help",
        "3D baskı iş akışı ve açık kaynak yazılım katmanları",
        "The 3D printing workflow and open-source software layers",
        [
          p(
            `3D baskı süreci tek bir uygulamadan oluşmaz. Önce bir CAD programında model tasarlanır veya hazır model indirilir, ardından dilimleyici bu modeli katman katman katı bir G-code talimatına dönüştürür. Baskı sunucusu G-code'u yazıcıya gönderir, yazıcı kontrol kartı da motorları, ısıtıcıları, fanları ve sensörleri çalıştırır. Linux masaüstü bu zincirin hem tasarım hem dilimleme hem de sunucu tarafını tamamen özgür yazılımla yürütebilir.`,
            `3D printing is not a single application. A model is first designed in CAD software or downloaded, then a slicer converts it into solid layer-by-layer G-code instructions. A print server sends the G-code to the printer, and the control board drives motors, heaters, fans and sensors. The Linux desktop can run the design, slicing and server sides of this chain entirely with free software.`
          ),
          table(
            ["Aşama", "Araç", "Çıktı", "Kontrol noktası"],
            ["Stage", "Tool", "Output", "Checkpoint"],
            [
              ["Tasarım", "FreeCAD, Blender, OpenSCAD", "STL, STEP, 3MF", "Ölçek, duvar kalınlığı, su geçirmezlik"],
              ["Dilimleme", "PrusaSlicer, OrcaSlicer", "G-code", "Katman, destek, sıcaklık, geri çekme"],
              ["Sunucu", "Klipper, Moonraker, Mainsail", "Yazıcı kontrolü", "Yapılandırma, bağlantı, güvenlik"],
              ["Ürün yazılımı", "Klipper MCU firmware", "Gerçek zamanlı hareket", "Kalibrasyon, limit, termal koruma"],
              ["İzleme", "Kamera, timelapse, bildirim", "Kayıt ve uyarı", "Gizlilik ve erişim"]
            ],
            [
              ["Design", "FreeCAD, Blender, OpenSCAD", "STL, STEP, 3MF", "Scale, wall thickness, watertightness"],
              ["Slicing", "PrusaSlicer, OrcaSlicer", "G-code", "Layer, supports, temperature, retraction"],
              ["Server", "Klipper, Moonraker, Mainsail", "Printer control", "Configuration, connection, security"],
              ["Firmware", "Klipper MCU firmware", "Real-time motion", "Calibration, limits, thermal protection"],
              ["Monitoring", "Camera, timelapse, notification", "Records and alerts", "Privacy and access"]
            ]
          ),
          p(
            `Klipper, geleneksel Marlin yazılımından farklı olarak hareket planlamasını ve G-code yorumlamayı harici bir Linux bilgisayarda yapar; yazıcı kartı yalnızca düşük seviyeli adım darbelerini üretir. Bu mimari eski bir dizüstü, Raspberry Pi veya mini PC ile güçlü hesaplama, gelişmiş girdi şekillendirme ve kolay yapılandırma sağlar. Karşılığında baskı sırasında host bilgisayarın açık ve yazıcıya bağlı kalması gerekir; bu nedenle host güvenilirliği ve yedeklenmesi kritiktir.`,
            `Unlike traditional Marlin firmware, Klipper performs motion planning and G-code interpretation on an external Linux computer; the printer board only generates low-level step pulses. This architecture provides powerful computation, advanced input shaping and easy configuration with an old laptop, Raspberry Pi or mini PC. In return the host computer must stay powered and connected to the printer during printing, so host reliability and backups are critical.`
          )
        ]
      ),
      section(
        "hardware-firmware",
        "cpu",
        "Yazıcı donanımı, kontrol kartı ve Klipper host seçimi",
        "Printer hardware, control board and Klipper host selection",
        [
          p(
            `Klipper kurulumuna başlamadan önce yazıcının kontrol kartını, ana işlemcisini ve anahtar bileşenlerini tanımlayın. Kart üzerindeki MCU modeli, bootloader durumu ve USB veya UART bağlantısı ürün yazılımının yüklenmesini doğrudan etkiler. Raspberry Pi 3 veya üzeri, eski bir x86 dizüstü ya da mini PC Klipper host olarak yeterlidir. Host ile yazıcı arasındaki USB kablosu kaliteli olmalı ve uzun mesafelerde CAN bus veya korumalı kablo tercih edilmelidir.`,
            `Before starting the Klipper installation identify the printer's control board, main processor and key components. The MCU model on the board, bootloader state and USB or UART connection directly affect firmware flashing. A Raspberry Pi 3 or newer, an old x86 laptop or a mini PC is sufficient as a Klipper host. The USB cable between host and printer must be high quality and CAN bus or shielded cabling should be preferred over long distances.`
          ),
          table(
            ["Donanım", "Klipper için değerlendirme", "Not"],
            ["Hardware", "Assessment for Klipper", "Note"],
            [
              ["8 bit MCU kart", "Sınırlı destek, yavaş", "Yeni kart tercih edin"],
              ["32 bit MCU kart", "Yaygın destek", "STM32, RP2040, LPC176x"],
              ["Raspberry Pi 3/4/5", "İyi host", "SD kart yerine SSD kullanın"],
              ["Eski dizüstü", "Çok iyi host", "Ekran ve klavye gerekmez"],
              ["ADXL345", "Rezonans ölçümü", "Input shaping için opsiyonel"],
              ["Kamera", "İzleme ve timelapse", "USB bant genişliğine dikkat"]
            ],
            [
              ["8-bit MCU board", "Limited support, slow", "Prefer a new board"],
              ["32-bit MCU board", "Widely supported", "STM32, RP2040, LPC176x"],
              ["Raspberry Pi 3/4/5", "Good host", "Use an SSD instead of an SD card"],
              ["Old laptop", "Excellent host", "Screen and keyboard not needed"],
              ["ADXL345", "Resonance measurement", "Optional for input shaping"],
              ["Camera", "Monitoring and timelapse", "Watch USB bandwidth"]
            ]
          ),
          p(
            `Host bilgisayarda güç kesintisine karşı önlem alın. Yazıcı uzun bir baskı sırasında elektrik kesilirse Klipper durur ve kaldığı yerden devam etmek her zaman mümkün olmaz. UPS kullanmak veya en azından host ile yazıcıyı aynı kaliteli güç hattına bağlamak riski azaltır. Host üzerinde başka ağır işler çalıştırmayın; gerçek zamanlı iletişim gecikirse baskı kalitesi düşer veya bağlantı kopar.`,
            `Protect the host against power loss. If power is cut during a long print Klipper stops and resuming from the same point is not always possible. A UPS, or at least connecting host and printer to the same quality power line, reduces risk. Do not run other heavy workloads on the host; if real-time communication is delayed print quality suffers or the connection drops.`
          )
        ]
      ),
      section(
        "linux-prereqs",
        "terminal",
        "Linux host hazırlığı, kullanıcı izinleri ve ağ",
        "Linux host preparation, user permissions and networking",
        [
          p(
            `Klipper genellikle Raspberry Pi OS veya Debian tabanlı hafif bir sistemde çalıştırılır. Host'a sabit bir IP veya DHCP rezervasyonu vermek, web arayüzüne ve yazıcıya her seferinde aynı adresten erişmeyi sağlar. Gerekli temel paketler git, curl, Python bileşenleri ve derleme araçlarıdır. Kullanıcıyı dialout grubuna eklemek USB seri bağlantı için izin verir; ancak Klipper servisi genellikle kendi kullanıcısıyla çalıştığı için kurulum betiklerinin önerdiği izinleri izleyin.`,
            `Klipper is usually run on Raspberry Pi OS or a lightweight Debian-based system. Assigning the host a static IP or DHCP reservation provides a stable address for the web interface and printer. Essential packages include git, curl, Python components and build tools. Adding the user to the dialout group grants permission for USB serial connections, but the Klipper service usually runs under its own user so follow the permissions suggested by the installation scripts.`
          ),
          code(
            "Host hazırlık ve ağ kontrolü",
            "Host preparation and network check",
            `sudo apt update
sudo apt full-upgrade -y
sudo apt install git curl python3 python3-pip python3-venv build-essential libffi-dev libssl-dev
sudo usermod -aG dialout $USER
ip -brief address
hostnamectl
timedatectl
lsusb
ls -l /dev/serial/by-id/
sudo systemctl disable --now ModemManager`,
            "ModemManager bazı USB seri aygıtlarına müdahale ederek Klipper bağlantısını kesebilir; kullanmıyorsanız devre dışı bırakın. ls -l /dev/serial/by-id/ çıktısındaki yazıcı bağlantı yolunu printer.cfg dosyasında kullanacaksınız. Tarih ve saat diliminin doğru olması günlüklerin ve otomatik güncellemelerin düzgün çalışması için önemlidir.",
            "ModemManager can interfere with some USB serial devices and break the Klipper connection; disable it if you do not use it. The printer connection path from ls -l /dev/serial/by-id/ is used in printer.cfg. Correct date and timezone matter for logs and automatic updates."
          )
        ]
      ),
      section(
        "klipper-install",
        "download",
        "KIAUH ile Klipper, Moonraker, Mainsail veya Fluidd kurulumu",
        "Installing Klipper, Moonraker, Mainsail or Fluidd with KIAUH",
        [
          p(
            `Klipper kurulumunu elle yapmak öğreticidir ancak KIAUH adlı topluluk aracı Klipper, Moonraker, Mainsail, Fluidd, KlipperScreen ve diğer bileşenleri güncel yöntemlerle kurmayı kolaylaştırır. Moonraker, Klipper ile web arayüzü ve diğer istemciler arasında API köprüsü kurar. Mainsail ve Fluidd aynı Moonraker API'sini kullanan iki popüler web arayüzüdür; ikisinden birini seçebilir veya aynı anda tek birini tercih edebilirsiniz.`,
            `Installing Klipper manually is educational, but the community tool KIAUH simplifies installing Klipper, Moonraker, Mainsail, Fluidd, KlipperScreen and other components with current methods. Moonraker provides an API bridge between Klipper and the web interface and other clients. Mainsail and Fluidd are two popular web interfaces using the same Moonraker API; choose one of them or stick to a single interface.`
          ),
          code(
            "KIAUH ile kurulum",
            "Installation with KIAUH",
            `cd ~
git clone https://github.com/dw-0/kiauh.git
cd kiauh
./kiauh.sh
sudo systemctl status klipper moonraker --no-pager
sudo journalctl -u klipper -n 50 --no-pager
ls -la ~/klipper ~/printer_data/config
curl -s http://127.0.0.1:7125/server/info | head -c 500`,
            "KIAUH menüsünde önce Klipper, ardından Moonraker ve son olarak Mainsail veya Fluidd kurun. Kurulum sırasında Klipper servis kullanıcısını ve yapılandırma dizinini sorar; varsayılan dizin ~/printer_data/config altındadır. Tarayıcıdan http://HOST_IP adresine giderek web arayüzüne erişebilirsiniz. Erişemiyorsanız 80 ve 7125 portlarının güvenlik duvarında kapalı olup olmadığını kontrol edin.",
            "In the KIAUH menu install Klipper first, then Moonraker and finally Mainsail or Fluidd. During installation it asks for the Klipper service user and configuration directory; the default directory is under ~/printer_data/config. Open http://HOST_IP in a browser to reach the web interface. If it is unreachable check whether ports 80 and 7125 are blocked by the firewall."
          ),
          p(
            `MainsailOS veya FluiddPi gibi hazır imajlar Raspberry Pi üzerinde tüm bileşenleri önceden kurulmuş olarak getirir. Hazır imaj kullanmak yeni başlayanlar için daha hızlıdır; ancak imajın bakım durumunu ve güncelleme sıklığını kontrol edin. Klipper bileşenlerini güncellemek için web arayüzündeki güncelleme panelini kullanabilir veya Moonraker API'si üzerinden güncelleme komutlarını çalıştırabilirsiniz. Güncellemeden önce yapılandırma yedeği almak zorunludur.`,
            `Ready images such as MainsailOS or FluiddPi come with all components preinstalled on a Raspberry Pi. Using a ready image is faster for beginners, but check the maintenance status and update frequency of the image. To update Klipper components use the update panel in the web interface or run update commands through the Moonraker API. Taking a configuration backup before updating is mandatory.`
          )
        ]
      ),
      section(
        "klipper-config",
        "file-text",
        "printer.cfg: eksenler, ısıtıcılar, prob, makrolar ve güvenlik",
        "printer.cfg: axes, heaters, probe, macros and safety",
        [
          p(
            `Klipper yapılandırması tek bir printer.cfg dosyasında veya include edilen dosyalarda tutulur. Bu dosya yanlış yazıldığında motorlar ters yöne dönebilir, ısıtıcılar aşırı ısınabilir veya prob çarpışabilir. Bu nedenle önce MCU bağlantısını kurun, ardından eksenleri tek tek test edin. Homing hızlarını düşük tutun, yazılım limitlerini ve kinematik türünü doğru girin. Isıtıcılar için termal koruma ve sensör türü doğru tanımlanmalıdır.`,
            `Klipper configuration lives in a single printer.cfg file or in included files. A mistake in this file can make motors spin the wrong way, heaters overheat or the probe collide. Therefore configure the MCU connection first and then test axes one at a time. Keep homing speeds low and enter software limits and kinematics correctly. Heaters need accurate thermal protection and sensor type definitions.`
          ),
          code(
            "Temel printer.cfg iskeleti",
            "Basic printer.cfg skeleton",
            `[mcu]
serial: /dev/serial/by-id/usb-1a86_USB_Serial-if00-port0
restart_method: command

[printer]
kinematics: cartesian
max_velocity: 300
max_accel: 3000
max_z_velocity: 10
max_z_accel: 100

[stepper_x]
step_pin: PB13
dir_pin: PB12
enable_pin: !PB14
microsteps: 16
rotation_distance: 40
endstop_pin: ^PB10
position_endstop: 0
position_max: 220
homing_speed: 50

[extruder]
step_pin: PB3
dir_pin: PB2
enable_pin: !PA5
microsteps: 16
rotation_distance: 33.5
nozzle_diameter: 0.400
filament_diameter: 1.750
heater_pin: PA1
sensor_type: EPCOS 100K B57560G104F
sensor_pin: PF3
control: pid
pid_Kp: 21.527
pid_Ki: 1.063
pid_Kd: 108.982
min_temp: 0
max_temp: 300

[heater_bed]
heater_pin: PA2
sensor_type: EPCOS 100K B57560G104F
sensor_pin: PF2
control: pid
pid_Kp: 54.027
pid_Ki: 0.770
pid_Kd: 948.182
min_temp: 0
max_temp: 120`,
            "Pin adları ve değerler örnektir; kendi kartınızın şemasıyla değiştirin. rotation_distance, motorun bir tam turda ekseni kaç milimetre hareket ettirdiğidir. PID değerleri ilk kurulumda yaklaşık olabilir; PID_CALIBRATE komutuyla yeniden ayarlanmalıdır. max_temp değeri yazıcının güvenli sınırına göre düşürülmeli ve termal runaway koruması test edilmelidir.",
            "Pin names and values are examples; replace them with your board schematic. rotation_distance is how many millimetres one full motor revolution moves the axis. PID values may be approximate at first and must be tuned with the PID_CALIBRATE command. Lower max_temp to the printer's safe limit and test thermal runaway protection."
          ),
          p(
            `Bed mesh, prob ve makrolar yazıcıya özgüdür. Prob bağlantısını doğrulamadan önce Z mesafesini güvenli bir yükseklikte tutun; ilk testte nozzle ile yatak arasında yeterli boşluk bırakın. START_PRINT ve END_PRINT makroları dilimleyicinin eklediği başlangıç ve bitiş komutlarını tek yerde yönetir. Makrolarda hız ve sıcaklık sınırlarını sabit tutmak, yanlış bir G-code'un yazıcıya zarar vermesini azaltır. Klipper yapılandırmasını git ile sürüm kontrolüne almak her değişikliği izlenebilir kılar.`,
            `Bed mesh, probe and macros are printer-specific. Keep Z distance at a safe height before verifying the probe connection; leave enough clearance between nozzle and bed during the first test. START_PRINT and END_PRINT macros manage the slicer's start and end commands in one place. Keeping speed and temperature limits constant in macros reduces the risk of bad G-code damaging the printer. Putting the Klipper configuration under git version control makes every change traceable.`
          )
        ]
      ),
      section(
        "slicer-install",
        "box",
        "PrusaSlicer ve OrcaSlicer kurulumu, profil yönetimi",
        "Installing PrusaSlicer and OrcaSlicer, profile management",
        [
          p(
            `PrusaSlicer, Prusa ekosisteminde olgunlaşmış ve birçok yazıcı için hazır profil sunan bir dilimleyicidir. OrcaSlicer ise Bambu Studio'dan türeyen, gelişmiş kalibrasyon araçları, farklı yazıcı profilleri ve topluluk ayarlarıyla öne çıkan bir dilimleyicidir. İkisi de aynı G-code mantığını kullandığı için Klipper ile çalışır; farklılık kullanıcı arayüzü, kalibrasyon araçları ve profil zenginliğindedir.`,
            `PrusaSlicer is a mature slicer from the Prusa ecosystem with ready profiles for many printers. OrcaSlicer, derived from Bambu Studio, stands out with advanced calibration tools, profiles for different printers and community settings. Both use the same G-code logic and work with Klipper; the difference is in user interface, calibration tools and profile richness.`
          ),
          code(
            "Dilimleyici kurulumu ve sürüm kontrolü",
            "Slicer installation and version check",
            `sudo apt install prusa-slicer
flatpak install flathub com.prusa3d.PrusaSlicer
flatpak install flathub io.github.softfever.OrcaSlicer
flatpak run io.github.softfever.OrcaSlicer --version
prusa-slicer --help
ls ~/.config/PrusaSlicer
ls ~/.config/OrcaSlicer`,
            "Paket adları dağıtıma göre değişebilir; Flatpak sürümleri daha güncel olabilir ancak dosya erişimi izinlerini kontrol etmek gerekir. Windows sürümünden gelen profilleri içe aktarırken yazıcı kinematiği ve başlangıç G-code'u Klipper makrolarına göre düzenlenmelidir. Aynı yazıcı için birden fazla profil oluşturup adlarını malzeme ve nozul çapına göre vermek karışıklığı önler.",
            "Package names vary by distribution; Flatpak versions may be newer but file access permissions must be checked. When importing profiles from Windows adjust printer kinematics and start G-code for Klipper macros. Creating multiple profiles for the same printer and naming them by material and nozzle diameter avoids confusion."
          ),
          p(
            `Dilimleyicide yazıcı profili, baskı profili ve filament profili ayrı ayrı tanımlanır. Yazıcı profili yatak boyutunu, başlangıç ve bitiş G-code'unu, nozul çapını ve limitleri içerir. Baskı profili katman yüksekliği, duvar sayısı, dolgu oranı ve hız gibi kalite ayarlarını belirler. Filament profili sıcaklık, akış ve fan ayarlarını taşır. Bu üçlüyü ayrı tutmak, aynı yazıcıda farklı malzemelerle güvenli deneme yapmayı kolaylaştırır.`,
            `In the slicer the printer profile, print profile and filament profile are defined separately. The printer profile contains bed size, start and end G-code, nozzle diameter and limits. The print profile sets quality parameters such as layer height, wall count, infill ratio and speed. The filament profile carries temperature, flow and fan settings. Keeping these three separate makes it easier to test different materials safely on the same printer.`
          )
        ]
      ),
      section(
        "slicing-workflow",
        "layers",
        "Dilimleme kararları: yönlendirme, destek, soğutma ve önizleme",
        "Slicing decisions: orientation, supports, cooling and preview",
        [
          p(
            `İyi bir baskı kalitesi büyük ölçüde dilimleme öncesi kararlarla belirlenir. Modeli yatak üzerinde en az destek gerektirecek ve katman çizgileri yüke dik olacak şekilde yönlendirin. İnce duvarlar için ekstra duvar, köprüler için yeterli soğutma ve yavaş hız, aşırı sarkmalar için yerel destek gerekir. Katman yüksekliği arttıkça baskı hızlanır ancak yüzey kalitesi ve detay azalır. İlk katmanın yapışması için yatak sıcaklığı, yüzey temizliği ve Z mesafesi doğru olmalıdır.`,
            `Good print quality is determined largely by decisions before slicing. Orient the model on the bed to require minimal support and keep layer lines perpendicular to the load. Add extra walls for thin parts, sufficient cooling and slower speed for bridges and local support for severe overhangs. Increasing layer height speeds up printing but reduces surface quality and detail. For first-layer adhesion bed temperature, surface cleanliness and Z distance must be correct.`
          ),
          table(
            ["Ayar", "Etkisi", "Tavsiye", "Risk"],
            ["Setting", "Effect", "Advice", "Risk"],
            [
              ["Katman yüksekliği", "Detay ve süre", "0,12-0,24 mm arası nozula göre", "Çok yüksek katman zayıf katman bağı"],
              ["Duvar sayısı", "Mukavemet", "En az 2-3 duvar", "İnce kabuk kırılganlık"],
              ["Dolgu", "İç destek ve ağırlık", "%15-25 gyroid veya grid", "Yüksek dolgu süre ve malzeme israfı"],
              ["Destek", "Sarkmaları taşır", "Yalnızca gerekli yerde ağaç destek", "Yüzey izi ve zor söküm"],
              ["Soğutma", "Köprü ve sarkma", "PLA'da güçlü, ABS'de kontrollü", "Çarpılma ve katman ayrılması"],
              ["Geri çekme", "İpliklenmeyi azaltır", "Doğrudan tahrikte daha az", "Tıkanma ve aşınma"],
              ["Yatak sıcaklığı", "Yapışma", "Malzeme ve plaka üreticisi değeri", "Çarpılma veya yapışmama"],
              ["Hız", "Süre ve kalite", "Dış duvarı yavaş tutun", "Zil sesi, layer shift, zayıf bağ"]
            ],
            [
              ["Layer height", "Detail and time", "0.12-0.24 mm by nozzle", "Too high reduces layer bonding"],
              ["Wall count", "Strength", "At least 2-3 walls", "Thin shells are fragile"],
              ["Infill", "Internal support and weight", "15-25 percent gyroid or grid", "High infill wastes time and material"],
              ["Support", "Holds overhangs", "Tree support only where needed", "Surface marks and hard removal"],
              ["Cooling", "Bridges and overhangs", "Strong for PLA, controlled for ABS", "Warping and layer separation"],
              ["Retraction", "Reduces stringing", "Less on direct drive", "Clogs and wear"],
              ["Bed temperature", "Adhesion", "Material and plate vendor value", "Warping or poor adhesion"],
              ["Speed", "Time and quality", "Keep outer walls slow", "Ringing, layer shift, weak bonds"]
            ]
          ),
          p(
            `Dilimlemeden sonra mutlaka katman önizlemesine bakın. Zıplama, destek gerektiren bölgeleri, ince duvarları, köprü ve sarkmaları, seam konumunu ve tahmini süreyi kontrol edin. İlk baskıda küçük bir test parçası basmak veya modeli kesip yalnızca kritik bölümü yazdırmak büyük malzeme kaybını önler. G-code dosyasını yazıcıya göndermeden önce sıcaklık ve süre değerlerinin profil beklentisiyle uyumlu olduğunu doğrulayın.`,
            `Always inspect the layer preview after slicing. Check travel moves, support regions, thin walls, bridges and overhangs, seam position and estimated time. Printing a small test piece first or cutting the model to print only the critical section prevents large material waste. Before sending the G-code file to the printer verify that temperature and time values match the profile expectation.`
          )
        ]
      ),
      section(
        "calibration",
        "activity",
        "Kalibrasyon: akış, sıcaklık, basınç avansı, girdi şekillendirme ve ilk katman",
        "Calibration: flow, temperature, pressure advance, input shaping and first layer",
        [
          p(
            `Kalibrasyon sırası önemlidir. Önce mekanik doğruluk gelir: eksen hareketi, kayış gerginliği ve rotation_distance değerleri doğru olmadan diğer ayarlar anlamsızdır. Ardından yatak seviyesi ve ilk katman kalınlığı, sonra sıcaklık kulesi, akış oranı, geri çekme ve basınç avansı ayarlanır. Klipper'da PID_CALIBRATE, SHAPER_CALIBRATE ve TUNING_TOWER gibi komutlar ölçümü otomatikleştirir. Her kalibrasyon sonucunu yapılandırmaya yazın ve önceki değeri yedekleyin.`,
            `Calibration order matters. Mechanical accuracy comes first: without correct axis movement, belt tension and rotation_distance values other settings are meaningless. Then come bed levelling and first-layer thickness, followed by temperature tower, flow rate, retraction and pressure advance. In Klipper commands such as PID_CALIBRATE, SHAPER_CALIBRATE and TUNING_TOWER automate measurement. Write each calibration result into the configuration and back up the previous value.`
          ),
          code(
            "Klipper kalibrasyon komutları",
            "Klipper calibration commands",
            `PID_CALIBRATE HEATER=extruder TARGET=210
PID_CALIBRATE HEATER=heater_bed TARGET=60
SAVE_CONFIG
TUNING_TOWER COMMAND=SET_PRESSURE_ADVANCE PARAMETER=ADVANCE START=0 FACTOR=0.0005 BAND=5
SHAPER_CALIBRATE AXIS=X
SHAPER_CALIBRATE AXIS=Y
SAVE_CONFIG
BED_MESH_CALIBRATE
PROBE_ACCURACY
STEPPER_BUZZ STEPPER=stepper_x`,
            "PID_CALIBRATE sonucu SAVE_CONFIG ile kalıcı hale gelir; komut Klipper'ı yeniden başlatır. SHAPER_CALIBRATE için ADXL345 gerekir ve rezonans ölçümü sırasında yatak boş olmalıdır. TUNING_TOWER testi sırasında baskıyı gözlemleyip en iyi bölgeyi seçin ve bulunan değeri printer.cfg içindeki pressure_advance satırına yazın. İlk katman için Z offset'i kâğıt testi veya ilk katman deseniyle ayarlayın.",
            "The PID_CALIBRATE result becomes persistent with SAVE_CONFIG; the command restarts Klipper. SHAPER_CALIBRATE requires an ADXL345 and the bed must be empty during resonance measurement. Observe the print during the TUNING_TOWER test, pick the best zone and write the value into the pressure_advance line in printer.cfg. Adjust Z offset for the first layer with a paper test or first-layer pattern."
          ),
          p(
            `Akış kalibrasyonu için duvar kalınlığını ölçüp hedef değerle karşılaştırın veya dilimleyicideki akış çarpanını küçük adımlarla değiştirip desen sonucunu gözlemleyin. Aşırı akış yüzeyde şişkinlik ve ölçü hatası yaratır. Sıcaklık kulesi, malzemenin katman yapışması, parlaklık, ipliklenme ve köprüleme arasında en iyi dengeyi bulmanızı sağlar. Aynı malzeme markası ve renk için bulunan değerleri kaydetmek, sonraki baskılarda zaman kazandırır.`,
            `For flow calibration measure wall thickness and compare it with the target or change the slicer flow multiplier in small steps and observe the pattern. Excessive flow causes surface bulging and dimensional error. A temperature tower helps find the best balance between layer adhesion, surface finish, stringing and bridging. Recording the values found for the same filament brand and colour saves time on future prints.`
          )
        ]
      ),
      section(
        "remote-security",
        "lock",
        "Baskı sunucusunu güvenli hale getirme ve uzaktan erişim",
        "Securing the print server and remote access",
        [
          p(
            `Klipper web arayüzü varsayılan olarak kimlik doğrulama sunmayabilir. Bu nedenle Mainsail, Fluidd, Moonraker ve SSH portlarını doğrudan internete açmak tehlikelidir; ağdaki herkes yazıcıyı kontrol edebilir, yapılandırmayı değiştirebilir ve kamera görüntüsünü izleyebilir. En güvenli yöntem, sunucuyu yalnızca yerel ağda tutup uzaktan erişim için WireGuard veya Tailscale kullanmaktır. Alternatif olarak kimlik doğrulamalı bir ters vekil sunucu ve güvenlik duvarı kullanılabilir.`,
            `The Klipper web interface may not provide authentication by default. Exposing Mainsail, Fluidd, Moonraker and SSH ports directly to the internet is therefore dangerous; anyone on the network can control the printer, change configuration and view the camera. The safest approach is to keep the server on the local network only and use WireGuard or Tailscale for remote access. Alternatively use an authenticated reverse proxy and firewall.`
          ),
          code(
            "Güvenlik duvarı ve yapılandırma yedeği",
            "Firewall and configuration backup",
            `sudo ufw allow from 192.168.1.0/24 to any port 22 proto tcp
sudo ufw allow from 192.168.1.0/24 to any port 80 proto tcp
sudo ufw allow from 192.168.1.0/24 to any port 7125 proto tcp
sudo ufw enable
sudo ufw status verbose
cd ~/printer_data/config
git init
git add .
git commit -m "Initial Klipper configuration"
git remote add origin git@example.com:user/klipper-config.git
git push -u origin main
tar -czf klipper-config-backup.tar.gz ~/printer_data/config`,
            "Yerel ağ aralığınızı kendi ağınıza göre değiştirin. Moonraker API'sine yalnızca güvenilir istemcilerin erişmesi gerekir; kamera akışı ve timelapse için ayrı portlar açılabilir. Git deposuna parola veya API anahtarı koymayın. Yapılandırma yedeğini düzenli olarak başka bir diske veya uzak depoya kopyalayın.",
            "Replace the local network range with your own. Only trusted clients should reach the Moonraker API; separate ports can be opened for camera streams and timelapse. Do not put passwords or API keys in the git repository. Copy the configuration backup regularly to another disk or remote storage."
          ),
          p(
            `Kamera kullanıyorsanız görüntü akışının güvenliğini de düşünün. Kamera görüntüsü atölyenizin veya evinizin büyük bölümünü gösterebilir; varsayılan parolayı değiştirin ve akışı yalnızca gerekli ağdan erişilebilir yapın. Uzaktan erişimde Tailscale gibi çözümler cihazlar arasında şifreli tünel kurar ve port yönlendirmesi gerektirmez. Klipper güncellemelerini düzenli takip etmek, bilinen hataların ve güvenlik açıklarının kapatılmasını sağlar.`,
            `If you use a camera consider the security of the video stream too. The camera may show much of your workshop or home; change default passwords and make the stream reachable only from the required network. For remote access solutions such as Tailscale create an encrypted tunnel between devices and need no port forwarding. Following Klipper updates regularly closes known bugs and security issues.`
          )
        ]
      ),
      section(
        "maintenance-troubleshooting",
        "alert-circle",
        "Bakım, arıza teşhisi ve yaygın yazdırma hataları",
        "Maintenance, diagnostics and common printing failures",
        [
          p(
            `3D yazıcı düzenli bakım isteyen mekanik bir sistemdir. Nozul tıkanması, besleme dişlisi aşınması, kayış gerginliği, yatak yüzeyi temizliği ve fan tozu en sık görülen sorun kaynaklarıdır. Sorun giderirken tek bir değişkeni değiştirin ve sonucu kaydedin. Klipper günlükleri, sıcaklık grafikleri ve kamera kaydı sorunun hangi katmanda olduğunu anlamayı kolaylaştırır.`,
            `A 3D printer is a mechanical system requiring regular maintenance. Nozzle clogs, worn extruder gears, belt tension, bed surface cleanliness and fan dust are the most common problem sources. When troubleshooting change one variable at a time and record the result. Klipper logs, temperature graphs and camera recordings help identify which layer is failing.`
          ),
          table(
            ["Belirti", "Olası neden", "Çözüm"],
            ["Symptom", "Likely cause", "Fix"],
            [
              ["İlk katman yapışmıyor", "Z mesafesi, kirli yatak veya sıcaklık", "Yatak temizliği, Z offset, sıcaklık"],
              ["Katman kayması", "Kayış gevşekliği, hız veya çarpma", "Kayış gerginliği, hız azaltma"],
              ["İpliklenme", "Geri çekme ve sıcaklık", "Geri çekme testi, sıcaklık kulesi"],
              ["Tıkanma", "Isı kırılması, fan veya yanlış sıcaklık", "Nozul temizliği, soğutma, sıcaklık"],
              ["MCU kapanması", "Aşırı yük, USB veya güç", "Güç kaynağı, kablo, günlük inceleme"],
              ["Termal runaway", "Sensör veya ısıtıcı arızası", "Kabloları kontrol edin, güvenlik testi"],
              ["Çarpılma", "Yatak sıcaklığı, taslak veya fan", "Sıcaklık, kapalı ortam, fan ayarı"],
              ["Yüzeyde izler", "Destek, seam veya akış", "Destek türü, seam konumu, akış"]
            ],
            [
              ["First layer does not stick", "Z distance, dirty bed or temperature", "Clean bed, Z offset, temperature"],
              ["Layer shift", "Loose belt, speed or collision", "Belt tension, reduce speed"],
              ["Stringing", "Retraction and temperature", "Retraction test, temperature tower"],
              ["Clog", "Heat creep, fan or wrong temperature", "Clean nozzle, cooling, temperature"],
              ["MCU shutdown", "Overload, USB or power", "Power supply, cable, inspect log"],
              ["Thermal runaway", "Sensor or heater failure", "Check wiring, safety test"],
              ["Warping", "Bed temperature, draft or fan", "Temperature, enclosure, fan setting"],
              ["Surface marks", "Supports, seam or flow", "Support type, seam position, flow"]
            ]
          ),
          code(
            "Klipper günlükleri ve durum kontrolü",
            "Klipper logs and status checks",
            `sudo journalctl -u klipper -n 100 --no-pager
sudo journalctl -u moonraker -n 100 --no-pager
tail -n 100 ~/printer_data/logs/klippy.log
grep -i -E "error|shutdown|thermal|mcu" ~/printer_data/logs/klippy.log | tail -n 50
curl -s http://127.0.0.1:7125/printer/info | head -c 1000
systemctl status klipper moonraker --no-pager`,
            "klippy.log dosyasındaki hata mesajları sorunun kaynağını gösterir. MCU bağlantısı koptuğunda önce USB kablosunu ve güç kaynağını kontrol edin. Termal runaway veya heater error mesajları güvenlik açısından ciddidir; termistör ve ısıtıcı kablolarını kontrol etmeden yeniden baskı başlatmayın. Yapılandırma değişikliğinden sonra Klipper'ı yeniden başlatıp durum mesajını kontrol edin.",
            "Error messages in klippy.log show the source of the problem. When the MCU connection drops check the USB cable and power supply first. Thermal runaway or heater error messages are safety critical; do not restart printing without checking thermistor and heater wiring. After a configuration change restart Klipper and check the status message."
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
            ["Yazıcı kartını, MCU modelini ve bağlantı yolunu belirledim", "I identified the printer board, MCU model and connection path"],
            ["Host bilgisayara sabit IP, güncelleme ve gerekli izinleri verdim", "I gave the host a static IP, updates and required permissions"],
            ["KIAUH ile Klipper, Moonraker ve web arayüzünü kurdum", "I installed Klipper, Moonraker and the web interface with KIAUH"],
            ["Eksenleri, limitleri, ısıtıcıları ve termal korumayı test ettim", "I tested axes, limits, heaters and thermal protection"],
            ["PrusaSlicer veya OrcaSlicer profillerini yazıcıya göre düzenledim", "I adjusted PrusaSlicer or OrcaSlicer profiles for the printer"],
            ["Katman önizlemesinde destek, seam, köprü ve süreyi kontrol ettim", "I checked supports, seam, bridges and time in the layer preview"],
            ["Akış, sıcaklık, PID ve basınç avansı kalibrasyonlarını yaptım", "I performed flow, temperature, PID and pressure advance calibration"],
            ["Web arayüzünü ve SSH'ı internete açmadan VPN ile erişim kurdum", "I accessed the web interface and SSH over VPN without exposing them"],
            ["Yapılandırmayı git ile yedekledim ve geri yüklemeyi test ettim", "I backed up the configuration with git and tested restore"],
            ["Bakım, güvenlik ve arıza teşhis adımlarını belgeledim", "I documented maintenance, safety and troubleshooting steps"]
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
            `Aşağıdaki iki ana video konuyu iki dilde ele alır: ilki İngilizce olarak Raspberry Pi üzerinde Klipper ve Mainsail kurulumunu gösterir; ikincisi Türkçe olarak dizüstü bilgisayarda Klipper kurulumunu ayrıntılı anlatır. Ek videolar İngilizce olarak Klipper ürün yazılımı kurulumunu, Türkçe olarak MainsailOS SD kart kurulumunu ele alır.`,
            `The two main videos cover the topic in two languages: the first shows Klipper and Mainsail installation on a Raspberry Pi in English; the second explains Klipper installation on a laptop in detail in Turkish. The extras cover Klipper firmware installation in English and MainsailOS SD card setup in Turkish.`
          ),
          videos("", "", "", "", [
            video(
              "p0uZoEFjhnE",
              "Klipper / Mainsail Raspberry Pi Setup for your New 3D Printer!",
              "Klipper / Mainsail Raspberry Pi Setup for your New 3D Printer!",
              "Matthew DiGiacomo (İngilizce)",
              "Matthew DiGiacomo (English)",
              "Yeni bir 3D yazıcı için Raspberry Pi üzerinde Klipper, Mainsail ve yazıcı yapılandırmasını adım adım gösterir.",
              "Shows Klipper, Mainsail and printer configuration on a Raspberry Pi for a new 3D printer step by step."
            ),
            video(
              "N67L4AWF7rg",
              "Laptop PC Klipper Kurulumu | Detaylı Anlatım",
              "Laptop PC Klipper Kurulumu | Detaylı Anlatım",
              "Mustafa Devrim (Türkçe)",
              "Mustafa Devrim (Turkish)",
              "Bir dizüstü bilgisayar üzerinde Klipper kurulumunu ve temel yapılandırmayı Türkçe olarak ayrıntılı anlatır.",
              "Explains Klipper installation and basic configuration on a laptop in detail in Turkish."
            )
          ]),
          videos(
            "Ek videolar",
            "Extra videos",
            `İki ek kaynak: ilki İngilizce olarak Klipper ürün yazılımı kurulumunu gösterir; ikincisi Türkçe olarak MainsailOS SD kart kurulumunu ve bağlanmayı anlatır.`,
            `Two extras: the first demonstrates installing Klipper firmware in English; the second covers MainsailOS SD card setup and connecting in Turkish.`,
            [
              video(
                "izB1ZShsesA",
                "Klipper Firmware Install - FAST! - Get Started w/Klipper - Chris's Basement",
                "Klipper Firmware Install - FAST! - Get Started w/Klipper - Chris's Basement",
                "Chris Riley (İngilizce)",
                "Chris Riley (English)",
                "Klipper ürün yazılımının hızlı kurulumunu ve ilk yapılandırma adımlarını gösterir.",
                "Shows fast installation of Klipper firmware and the first configuration steps."
              ),
              video(
                "OTvGoTIuXok",
                "Klipper | İlk Tanıtım, MainsailOS SD Kart Kurulumu ve Bağlanma",
                "Klipper | İlk Tanıtım, MainsailOS SD Kart Kurulumu ve Bağlanma",
                "Nurettin Sevdik (Türkçe)",
                "Nurettin Sevdik (Turkish)",
                "Klipper'a ilk girişi, MainsailOS imajını SD karta yazmayı ve yazıcıya bağlanmayı Türkçe anlatır.",
                "Explains getting started with Klipper, writing the MainsailOS image to an SD card and connecting to the printer in Turkish."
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
            `Aşağıdaki sekiz resmî kaynak Klipper, Moonraker, Mainsail, PrusaSlicer, OrcaSlicer ve KIAUH konusunda birincil başvuru noktalarıdır. Sürüm farklarını ve yazıcınıza özel pinleri kendi donanım belgelerinizden doğrulayın.`,
            `The eight official resources below are primary references for Klipper, Moonraker, Mainsail, PrusaSlicer, OrcaSlicer and KIAUH. Verify version differences and printer-specific pins in your own hardware documentation.`
          ),
          links("", "", [
            ext("https://www.klipper3d.org/", "Klipper Documentation", "Klipper kurulumu, yapılandırma referansı ve kalibrasyon rehberleri.", "Klipper installation, configuration reference and calibration guides."),
            ext("https://github.com/Klipper3d/klipper", "Klipper Repository", "Klipper kaynak kodu, örnek yapılandırmalar ve sorun takibi.", "Klipper source code, example configurations and issue tracker."),
            ext("https://moonraker.readthedocs.io/", "Moonraker Documentation", "Moonraker API, yapılandırma ve güncelleme belgeleri.", "Moonraker API, configuration and update documentation."),
            ext("https://docs.mainsail.xyz/", "Mainsail Documentation", "Mainsail web arayüzü kurulumu ve kullanım belgeleri.", "Mainsail web interface installation and usage documentation."),
            ext("https://github.com/SoftFever/OrcaSlicer", "OrcaSlicer Repository", "OrcaSlicer kaynak kodu, sürüm notları ve profil paylaşımı.", "OrcaSlicer source code, release notes and profile sharing."),
            ext("https://orcaslicer.com/", "OrcaSlicer", "OrcaSlicer resmî sitesi, indirme ve belge bağlantıları.", "Official OrcaSlicer site, downloads and documentation links."),
            ext("https://github.com/prusa3d/PrusaSlicer", "PrusaSlicer Repository", "PrusaSlicer kaynak kodu, sürüm notları ve sorun takibi.", "PrusaSlicer source code, release notes and issue tracker."),
            ext("https://github.com/dw-0/kiauh", "KIAUH", "Klipper bileşenlerini kolayca kurmaya yarayan topluluk aracı.", "Community tool for easily installing Klipper components.")
          ])
        ]
      )
    ]
  };

  LP.data.addArticles([guide3DPrinting]);

})();
