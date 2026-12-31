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


  var guideGamingPerf = {
    id: "linux-gaming-performance-mangohud-gamemode-steamtinkerlaunch",
    category: "gaming",
    order: 36.5,
    icon: "gamepad-2",
    tone: "amber",
    published: "2027-01-01",
    updated: "2027-01-01",
    readingTime: 30,
    level: L("Orta", "Intermediate"),
    title: L(
      "Oyun Performansı İzleme ve Ayarlama: MangoHud, GameMode ve SteamTinkerLaunch",
      "Game Performance Monitoring and Tuning: MangoHud, GameMode and SteamTinkerLaunch"
    ),
    summary: L(
      "Linux oyunlarında performansı ölçün ve iyileştirin: MangoHud ile FPS, kare süresi ve donanım izleme, GameMode ile CPU/GPU önceliği, Steam başlatma seçenekleri, SteamTinkerLaunch ile mod ve araç yönetimi, Gamescope ve kontrollü kıyaslama.",
      "Measure and improve performance in Linux games: FPS, frame time and hardware monitoring with MangoHud, CPU/GPU priority with GameMode, Steam launch options, mod and tool management with SteamTinkerLaunch, Gamescope and controlled benchmarking."
    ),
    highlights: L(
      [
        "MangoHud kurulumu, ayrıntılı HUD yapılandırması, kare süresi ve kayıt alma",
        "GameMode çalışma mantığı, servis durumu, yapılandırma ve Steam başlatma seçenekleri",
        "SteamTinkerLaunch ile mod yöneticileri, ReShade, FSR ve oyun bazlı profiller",
        "Gamescope, kıyaslama yöntemi, darboğaz analizi ve yaygın sorunların çözümü"
      ],
      [
        "MangoHud installation, detailed HUD configuration, frame time and logging",
        "How GameMode works, service status, configuration and Steam launch options",
        "SteamTinkerLaunch with mod managers, ReShade, FSR and per-game profiles",
        "Gamescope, benchmarking method, bottleneck analysis and common problem fixes"
      ]
    ),
    tags: L(
      ["Linux", "Oyun", "MangoHud", "GameMode", "SteamTinkerLaunch", "Performans", "FPS"],
      ["Linux", "Gaming", "MangoHud", "GameMode", "SteamTinkerLaunch", "Performance", "FPS"]
    ),
    sections: [
      section(
        "what-they-do",
        "circle-help",
        "Bu araçlar ne yapar ve ne yapmaz?",
        "What do these tools do and what do they not do?",
        [
          p(
            `MangoHud bir Vulkan ve OpenGL katmanı olarak oyunun üzerine performans göstergesi çizer, kare sürelerini kaydeder ve FPS sınırı gibi ek özellikler sunar. GameMode, oyun çalışırken CPU zamanlayıcısını ve giriş-çıkış önceliğini geçici olarak iyileştiren bir daemon'dur. SteamTinkerLaunch ise Steam oyunları için başlatma öncesi ve sonrası araçları, mod yöneticilerini, özel Proton sürümlerini ve grafik ayarlarını tek yerden yöneten bir sarmalayıcıdır.`,
            `MangoHud is a Vulkan and OpenGL layer that draws a performance overlay over games, records frame times and offers extras such as an FPS limit. GameMode is a daemon that temporarily improves CPU governor and I/O priority while a game runs. SteamTinkerLaunch is a wrapper that manages pre- and post-launch tools, mod managers, custom Proton versions and graphics settings for Steam games in one place.`
          ),
          table(
            ["Araç", "Yaptığı", "Yapmadığı", "Ölçülebilir fayda"],
            ["Tool", "What it does", "What it does not do", "Measurable benefit"],
            [
              ["MangoHud", "Gösterge, kare süresi kaydı, FPS sınırı", "Sürücü veya donanımı hızlandırmaz", "Sorunu görmeyi ve sınırı ölçmeyi sağlar"],
              ["GameMode", "CPU/IO önceliği, bazı optimizasyonlar", "Sihirli FPS artışı garantisi vermez", "Düşük yükte daha kararlı kare süresi"],
              ["SteamTinkerLaunch", "Mod, araç, Proton ve ayar yönetimi", "Kendi başına performansı artırmaz", "Doğru aracı ve sürümü seçmeyi kolaylaştırır"],
              ["Gamescope", "Nested kompozitör, ölçekleme, FSR, HDR", "Her oyunda sorunsuz çalışmaz", "Çözünürlük ve kare hızı kontrolü"],
              ["Proton", "Windows oyunlarını Linux'ta çalıştırır", "Tüm anti-cheat oyunlarını desteklemez", "Sürüm seçimi uyumluluğu değiştirir"]
            ],
            [
              ["MangoHud", "Overlay, frame time log, FPS limit", "Does not speed up driver or hardware", "Lets you see the problem and measure limits"],
              ["GameMode", "CPU/IO priority, some optimisations", "Does not guarantee magic FPS gain", "More stable frame time under low load"],
              ["SteamTinkerLaunch", "Mod, tool, Proton and setting management", "Does not improve performance by itself", "Simplifies choosing the right tool and version"],
              ["Gamescope", "Nested compositor, scaling, FSR, HDR", "May not work with every game", "Resolution and frame rate control"],
              ["Proton", "Runs Windows games on Linux", "Does not support every anti-cheat game", "Version choice changes compatibility"]
            ]
          ),
          p(
            `Performans ayarı yapmadan önce ölçüm yapmak zorunludur. Aynı oyunu aynı ayarlarla MangoHud üzerinden kısa bir test parkurunda çalıştırıp ortalama FPS, yüzde 1 düşük FPS ve kare süresi grafiğini kaydedin. Ardından yalnızca bir değişkeni değiştirip yeniden ölçün. Böylece hangi ayarın gerçekten fark yarattığını görürsünüz. Sıcaklık ve güç tüketimi de bu ölçümün parçası olmalıdır; çünkü ısınan bir dizüstü kısa süreli hızlanmadan sonra yavaşlar.`,
            `Measuring before tuning is mandatory. Run the same game with the same settings through MangoHud on a short benchmark route and record average FPS, 1 percent low FPS and the frame time graph. Then change only one variable and measure again. This shows which setting actually makes a difference. Temperature and power consumption must be part of the measurement too, because a hot laptop slows down after a brief boost.`
          )
        ]
      ),
      section(
        "install",
        "download",
        "MangoHud, GameMode ve SteamTinkerLaunch kurulumu",
        "Installing MangoHud, GameMode and SteamTinkerLaunch",
        [
          p(
            `Dağıtımların çoğu MangoHud ve GameMode paketlerini depolarında sunar. Flatpak Steam kullanıyorsanız MangoHud'un Flatpak katmanına erişmesi için Flatseal veya flatpak override ile izin vermek gerekir. SteamTinkerLaunch en güncel haliyle GitHub'dan kurulan bir betiktir; ayrıca AUR veya bazı topluluk depolarında paket olarak bulunabilir. Kurulumdan sonra Steam'i yeniden başlatmak gerekir.`,
            `Most distributions provide MangoHud and GameMode packages in their repositories. If you use Flatpak Steam, MangoHud needs permission to access the Flatpak layer through Flatseal or flatpak override. SteamTinkerLaunch is a script installed from GitHub in its most current form and may also be available as a package in the AUR or some community repositories. Restart Steam after installation.`
          ),
          code(
            "Dağıtım paketleriyle kurulum",
            "Installing distribution packages",
            `sudo apt install mangohud gamemode libgamemode0 libgamemodeauto0
sudo dnf install mangohud gamemode gamemode-devel
sudo pacman -S mangohud lib32-mangohud gamemode lib32-gamemode
mangohud --version
gamemoded -v
systemctl --user status gamemoded --no-pager
mangohud glxgears | head -n 20`,
            "64 bit oyunlar için mangohud, 32 bit oyunlar için lib32-mangohud paketi gerekir. Debian ve Ubuntu'da libgamemodeauto0 32 bit uyumluluk sağlar. gamemoded servisi kullanıcı oturumunda çalışır; systemctl --user komutlarıyla durumunu görebilirsiniz. Kurulumdan sonra yeni bir oturum açmak veya Steam'i yeniden başlatmak katmanların yüklenmesini sağlar.",
            "64-bit games need mangohud and 32-bit games need lib32-mangohud. On Debian and Ubuntu libgamemodeauto0 provides 32-bit compatibility. The gamemoded service runs in the user session; check its status with systemctl --user commands. Logging in again or restarting Steam after installation ensures the layers load."
          ),
          code(
            "SteamTinkerLaunch kurulumu",
            "Installing SteamTinkerLaunch",
            `git clone https://github.com/sonic2kk/steamtinkerlaunch.git
cd steamtinkerlaunch
./steamtinkerlaunch install
ls -la ~/.config/steamtinkerlaunch
ls -la ~/.local/share/Steam/compatibilitytools.d 2>/dev/null
steamtinkerlaunch --version
cat ~/.config/steamtinkerlaunch/global.conf 2>/dev/null | head -n 50`,
            "steamtinkerlaunch install komutu gerekli dosyaları kullanıcı dizinine kurar. Steam ayarlarında Steam Play bölümünden SteamTinkerLaunch'ı uyumluluk aracı olarak etkinleştirebilir veya oyunun başlatma seçeneklerine steamtinkerlaunch %command% yazabilirsiniz. Yapılandırma dosyaları oyun bazında ~/.config/steamtinkerlaunch altında saklanır. Kurulum betiği Steam dizinini otomatik bulamazsa STEAM_DIR ortam değişkenini belirtin.",
            "The steamtinkerlaunch install command installs required files into the user directory. In Steam settings under Steam Play you can enable SteamTinkerLaunch as a compatibility tool or write steamtinkerlaunch %command% in the game's launch options. Configuration files are stored per game under ~/.config/steamtinkerlaunch. If the installation script cannot find the Steam directory set the STEAM_DIR environment variable."
          )
        ]
      ),
      section(
        "mangohud-config",
        "monitor",
        "MangoHud yapılandırması: gösterge, FPS sınırı, kare süresi ve güç",
        "MangoHud configuration: overlay, FPS limit, frame time and power",
        [
          p(
            `MangoHud yapılandırması ~/.config/MangoHud/MangoHud.conf dosyasında veya oyun bazında MANGOHUD_CONFIG ortam değişkeniyle yapılır. Varsayılan gösterge çok fazla bilgi içerebilir; ekranın küçük olduğu durumlarda yalnızca FPS, kare süresi, GPU ve CPU sıcaklığı gibi temel alanları göstermek daha okunabilirdir. FPS sınırı ekran yenileme hızına veya hedef kare hızına göre ayarlanabilir; bu, gereksiz ısınma ve güç tüketimini azaltır.`,
            `MangoHud configuration is done in ~/.config/MangoHud/MangoHud.conf or per game through the MANGOHUD_CONFIG environment variable. The default overlay can contain too much information; on small screens showing only basic fields such as FPS, frame time, GPU and CPU temperature is more readable. The FPS limit can be set to the display refresh rate or a target frame rate, reducing unnecessary heat and power use.`
          ),
          code(
            "MangoHud.conf örneği",
            "MangoHud.conf example",
            `gpu_stats
gpu_temp
gpu_power
gpu_voltage
cpu_stats
cpu_temp
cpu_power
ram
vram
fps
frametime
frametime_graph
fps_metrics
fps_limit=144
toggle_hud=Shift_R+F12
position=top-left
font_size=18
background_alpha=0.4
no_display=0
output_folder=/home/user/gaming-logs`,
            "fps_limit değerini monitörünüzün yenileme hızına veya pil modunda daha düşük bir hedefe ayarlayın. frametime_graph kare süresi dalgalanmalarını görselleştirir; mikrotakılmaları yakalamak için özellikle yararlıdır. toggle_hud kısayolu ile göstergeyi oyun içinde açıp kapatabilirsiniz. MANGOHUD_CONFIG ortam değişkeni dosyadaki ayarları geçersiz kılar; hızlı test için komut satırında kullanmak pratiktir.",
            "Set fps_limit to your monitor refresh rate or a lower target on battery. frametime_graph visualises frame time fluctuations and is especially useful for catching micro-stutters. Use the toggle_hud shortcut to turn the overlay on and off inside a game. The MANGOHUD_CONFIG environment variable overrides settings in the file; using it on the command line is practical for quick tests."
          ),
          code(
            "Oyun bazında MangoHud seçenekleri",
            "Per-game MangoHud options",
            `MANGOHUD_CONFIG=fps_limit=90,no_display mangohud %command%
MANGOHUD_CONFIG=gpu_stats=0,cpu_stats=0,ram=0,fps,frametime %command%
MANGOHUD_CONFIG=fps_limit=60,mangohud_position=bottom-right %command%
MANGOHUD_DLSYM=1 mangohud %command%
mangohud --dlsym %command%
mangohud --version && glxinfo -B | head -n 20`,
            "Steam başlatma seçeneklerinde %command% oyunun kendisini temsil eder; MangoHud ve GameMode sarmalayıcıları komutun önüne yazılır. Bazı oyunlarda Vulkan katmanı yerine DLSYM modu gerekebilir. Flatpak Steam kullanıyorsanız mangohud komutu yerine flatpak run --env=MANGOHUD=1 org.valvesoftware.Steam şeklinde veya Flatseal izinleriyle çalışmanız gerekir.",
            "In Steam launch options %command% represents the game itself; MangoHud and GameMode wrappers go before the command. Some games may need DLSYM mode instead of the Vulkan layer. With Flatpak Steam you need to work through flatpak run --env=MANGOHUD=1 org.valvesoftware.Steam or Flatseal permissions instead of the mangohud command."
          )
        ]
      ),
      section(
        "mangohud-logging",
        "activity",
        "Kare süresi kaydı, kıyaslama ve darboğaz analizi",
        "Frame time logging, benchmarking and bottleneck analysis",
        [
          p(
            `Ortalama FPS tek başına performansı anlatmaz. İki oyun aynı ortalama FPS'ye sahip olabilir ancak biri akıcı diğeri takılmalı hissedilebilir. Bu nedenle yüzde 1 düşük FPS, yüzde 0,1 düşük FPS ve kare süresi dağılımı birlikte değerlendirilmelidir. MangoHud'un kayıt özelliği kare sürelerini CSV dosyasına yazar; bu dosyayı Python veya LibreOffice Calc ile analiz ederek ani sıçramaları ve tepe kare sürelerini bulabilirsiniz.`,
            `Average FPS alone does not describe performance. Two games can have the same average FPS while one feels smooth and the other stutters. Therefore 1 percent low FPS, 0.1 percent low FPS and frame time distribution must be evaluated together. MangoHud's logging feature writes frame times to a CSV file; analyse this file with Python or LibreOffice Calc to find sudden spikes and peak frame times.`
          ),
          code(
            "MangoHud kaydı başlatma ve özetleme",
            "Starting and summarising MangoHud logging",
            `MANGOHUD_CONFIG=fps_metrics=0,output_folder=/home/user/gaming-logs,fps_limit=0 mangohud %command%
ls -lt /home/user/gaming-logs | head
python3 -c "import csv,glob,statistics; f=sorted(glob.glob('/home/user/gaming-logs/*.csv'))[-1]; rows=list(csv.DictReader(open(f))); t=[float(r['frametime']) for r in rows if r.get('frametime')]; print(f, len(t), round(statistics.mean(t),2), round(sorted(t)[int(len(t)*0.99)],2), round(max(t),2))"
python3 -c "import csv,glob; f=sorted(glob.glob('/home/user/gaming-logs/*.csv'))[-1]; rows=list(csv.DictReader(open(f))); print(rows[0].keys()); print(rows[-5:])"`,
            "Kayıt dosyasının sütun adları MangoHud sürümüne göre değişebilir; önce başlık satırını inceleyin. Test sırasında sabit bir parkur veya tekrar oynatılabilir çekim kullanın. FPS sınırını kaldırarak test edin, arka planda tarayıcı ve kayıt uygulamalarını kapatın. Kayıt dosyalarını karşılaştırırken aynı grafik ayarları ve aynı sürücü sürümünde olduğunuzdan emin olun.",
            "Column names in the log file may vary by MangoHud version; inspect the header row first. Use a fixed route or replayable recording during the test. Test with the FPS limit removed and close browsers and recording applications in the background. When comparing log files ensure the same graphics settings and driver version."
          )
        ]
      ),
      section(
        "gamemode",
        "zap",
        "GameMode: çalışma mantığı, yapılandırma ve etkiyi ölçme",
        "GameMode: how it works, configuration and measuring the effect",
        [
          p(
            `GameMode, oyun başlatıldığında bir istemcinin isteğiyle CPU frekans yöneticisini performance moduna alır, oyun sürecinin önceliğini artırır, bazı durumlarda GPU güç profilini yükseltir ve ekran koruyucuyu geçici olarak engeller. Oyun kapandığında önceki duruma döner. Modern masaüstlerinde güç profili yöneticisi ile çakışmaması için yapılandırmayı kontrol etmek gerekir. Etkisi donanıma ve oyunun CPU'ya ne kadar bağımlı olduğuna göre değişir.`,
            `When a game starts, on request from a client GameMode switches the CPU frequency governor to performance, raises the game process priority, in some cases raises the GPU power profile and temporarily prevents the screen saver. When the game closes it restores the previous state. On modern desktops check configuration to avoid conflict with the power profile manager. Its effect varies with hardware and how CPU-bound the game is.`
          ),
          code(
            "GameMode durumu ve test",
            "GameMode status and testing",
            `gamemoded -t
gamemoded -s
systemctl --user status gamemoded --no-pager
gamemode-simulate-game
gamemoded -i
cat /etc/gamemode.ini
cat ~/.config/gamemode.ini 2>/dev/null
journalctl --user -u gamemoded -n 50 --no-pager`,
            "gamemoded -t kendi kendine test yapar ve etkinleştirilebilen özellikleri raporlar. gamemode-simulate-game gerçek bir oyun başlatmadan GameMode'u devreye alır; bu sırada CPU yöneticisi ve öncelik değişimini gözlemleyebilirsiniz. Siyah liste ve beyaz liste ayarları ile GameMode'u belirli oyunlarda kapatabilir veya yalnızca belirli oyunlarda etkinleştirebilirsiniz.",
            "gamemoded -t runs a self-test and reports which features can be enabled. gamemode-simulate-game activates GameMode without starting a real game; you can observe CPU governor and priority changes during it. With blacklist and whitelist settings you can disable GameMode for certain games or enable it only for specific games."
          ),
          code(
            "gamemode.ini örneği",
            "gamemode.ini example",
            `[general]
renice=10
desiredgov=performance
softrealtime=auto
reaper_freq=5
defaultgov=powersave
igpu_desiredgov=performance
igpu_power_threshold=0.3
disable_splitlock=0

[gpu]
apply_gpu_optimisations=accept-responsibility
gpu_device=0
amd_performance_level=high

[cpu]
park_cores=no
pin_cores=yes

[filter]
whitelist=
blacklist=example.exe`,
            "NVIDIA için gpu_device numarasını nvidia-smi çıktısına göre ayarlayın; AMD için amd_performance_level=high kullanılabilir. pin_cores ve park_cores ayarları bazı oyunlarda fayda sağlarken bazılarında zarar verebilir; tek tek test edin. whitelist doldurulduğunda GameMode yalnızca listelenen oyunlarda çalışır. Ayarlar /etc/gamemode.ini veya kullanıcı dizinindeki ~/.config/gamemode.ini dosyasında tutulabilir.",
            "For NVIDIA set the gpu_device number according to nvidia-smi output; for AMD amd_performance_level=high can be used. pin_cores and park_cores can help some games and hurt others; test one by one. When whitelist is filled GameMode runs only for listed games. Settings can live in /etc/gamemode.ini or in the user file ~/.config/gamemode.ini."
          )
        ]
      ),
      section(
        "steam-launch",
        "terminal",
        "Steam başlatma seçenekleri ve katmanlı komut yazımı",
        "Steam launch options and layered command syntax",
        [
          p(
            `Steam başlatma seçeneklerinde sarmalayıcıların sırası önemlidir. Genellikle önce MangoHud veya Gamescope, sonra GameMode veya prime-run gibi çalıştırıcılar gelir ve en sonda %command% bulunur. Ortam değişkenleri komutun başına yazılır. Yanlış sıra veya eksik boşluk komutun çalışmamasına yol açar. Karmaşık seçenekleri SteamTinkerLaunch veya ayrı bir başlatma betiğiyle yönetmek daha temizdir.`,
            `The order of wrappers in Steam launch options matters. Usually MangoHud or Gamescope comes first, then runners such as GameMode or prime-run and finally %command%. Environment variables go at the beginning of the command. Wrong order or a missing space prevents the command from running. Managing complex options with SteamTinkerLaunch or a separate launch script is cleaner.`
          ),
          table(
            ["Amaç", "Başlatma seçeneği"],
            ["Purpose", "Launch option"],
            [
              ["MangoHud + GameMode", "gamemoderun mangohud %command%"],
              ["Proton sürümü seçimi", "PROTON_VERSION=GE-Proton %command%"],
              ["NVIDIA harici kart", "prime-run %command%"],
              ["FPS sınırı ile MangoHud", "MANGOHUD_CONFIG=fps_limit=120 mangohud %command%"],
              ["Proton günlüğü", "PROTON_LOG=1 %command%"],
              ["DXVK HUD", "DXVK_HUD=fps,gpuload,memory %command%"],
              ["Gamescope + FSR", "gamescope -w 1280 -h 720 -W 1920 -H 1080 -F fsr -f -- %command%"]
            ],
            [
              ["MangoHud + GameMode", "gamemoderun mangohud %command%"],
              ["Proton version selection", "PROTON_VERSION=GE-Proton %command%"],
              ["NVIDIA discrete card", "prime-run %command%"],
              ["MangoHud with FPS limit", "MANGOHUD_CONFIG=fps_limit=120 mangohud %command%"],
              ["Proton logging", "PROTON_LOG=1 %command%"],
              ["DXVK HUD", "DXVK_HUD=fps,gpuload,memory %command%"],
              ["Gamescope + FSR", "gamescope -w 1280 -h 720 -W 1920 -H 1080 -F fsr -f -- %command%"]
            ]
          ),
          code(
            "Başlatma seçeneklerini test etme",
            "Testing launch options",
            `gamemoderun mangohud glxgears
gamescope --version
mangohud --version
PROTON_LOG=1 steam
ls -la ~/steam-*.log 2>/dev/null
cat ~/.steam/steam/steamapps/compatdata/*/pfx/system.reg 2>/dev/null | head -n 5
steam --version 2>/dev/null || flatpak run org.valvesoftware.Steam --version`,
            "Karmaşık bir başlatma seçeneğini önce terminalde basit bir uygulamayla test etmek, oyun içinde sorun aradığınızda hangi katmanın hatalı olduğunu gösterir. PROTON_LOG=1 dosyalarını oyun klasöründe veya ev dizininde steam-*.log olarak bırakır. Hata ayıklama bittikten sonra bu değişkeni kaldırın; aksi halde gereksiz log dosyaları birikir.",
            "Testing a complex launch option first with a simple application in the terminal shows which layer is faulty when looking for an in-game problem. PROTON_LOG=1 leaves steam-*.log files in the game folder or home directory. After debugging remove this variable; otherwise unnecessary log files accumulate."
          )
        ]
      ),
      section(
        "steamtinkerlaunch",
        "command",
        "SteamTinkerLaunch ile mod yönetimi ve araç zinciri",
        "Mod management and toolchain with SteamTinkerLaunch",
        [
          p(
            `SteamTinkerLaunch, Vortex ve Mod Organizer 2 gibi Windows mod yöneticilerini Proton öneki içinde çalıştırabilir, ReShade ve benzeri eklentileri kurabilir, oyun bazında Proton sürümü, Gamescope, MangoHud ve FSR ayarlarını yönetebilir. Her oyun için ayrı yapılandırma profili oluşturur. Mod kurulumu yaparken oyunun dosyalarını yedeklemek ve anti-cheat korumalı çevrimiçi oyunlarda mod kullanmanın yasak olabileceğini unutmamak gerekir.`,
            `SteamTinkerLaunch can run Windows mod managers such as Vortex and Mod Organizer 2 inside a Proton prefix, install ReShade and similar add-ons and manage per-game Proton version, Gamescope, MangoHud and FSR settings. It creates a separate configuration profile for each game. When installing mods back up the game files and remember that modding online games with anti-cheat protection may be prohibited.`
          ),
          code(
            "SteamTinkerLaunch yapılandırmasını inceleme",
            "Inspecting SteamTinkerLaunch configuration",
            `steamtinkerlaunch --help | head -n 60
ls -la ~/.config/steamtinkerlaunch/games
find ~/.config/steamtinkerlaunch -maxdepth 2 -type f | head -n 40
grep -R "MANGOHUD\|WINE\|GAMESCOPE\|RE3" ~/.config/steamtinkerlaunch/games 2>/dev/null | head -n 30
tail -n 100 ~/.config/steamtinkerlaunch/steamtinkerlaunch.log 2>/dev/null`,
            "Steam'de oyunun özelliklerine girip Uyumluluk bölümünde SteamTinkerLaunch'ı seçtiğinizde oyun başlatılırken bir yapılandırma penceresi açılır. Bu pencereden mod yöneticisi, özel komut, MangoHud, GameMode ve benzeri seçenekleri işaretleyebilirsiniz. Oyun bazlı ayarlar oyun kimliğine göre saklanır. Güncelleme sonrası oyunun dosyaları değiştiyse modların yeniden kurulması gerekebilir.",
            "When you select SteamTinkerLaunch under Compatibility in the game's Steam properties a configuration window opens as the game launches. From this window you can enable a mod manager, custom command, MangoHud, GameMode and similar options. Per-game settings are stored by game id. If game files change after an update mods may need to be reinstalled."
          ),
          callout(
            "warn",
            "Çevrimiçi oyunlarda mod ve eklenti riski",
            "Mod and overlay risk in online games",
            "Anti-cheat sistemleri ReShade, DLL enjeksiyonu veya mod yöneticilerini hile olarak algılayabilir ve hesabı yasaklayabilir. Çevrimiçi rekabetçi oyunlarda mod ve eklentileri kullanmadan önce oyunun kurallarını ve topluluk deneyimlerini kontrol edin. Tek oyunculu oyunlarda ayrı bir Proton öneki kullanmak, sorun çıktığında oyunun orijinal dosyalarına dönmeyi kolaylaştırır.",
            "Anti-cheat systems may treat ReShade, DLL injection or mod managers as cheating and ban the account. Before using mods and add-ons in competitive online games check the game's rules and community experience. Using a separate Proton prefix for single-player games makes it easier to return to the original game files if something breaks."
          )
        ]
      ),
      section(
        "gamescope",
        "grid-2x2",
        "Gamescope: çözünürlük ölçekleme, FSR, kare hızı ve HDR",
        "Gamescope: resolution scaling, FSR, frame rate and HDR",
        [
          p(
            `Gamescope, oyunları kendi içinde bir mikro kompozitör olarak çalıştırır ve pencere boyutu, iç çözünürlük, ölçekleme filtresi, kare hızı sınırı gibi seçenekleri kontrol etmenizi sağlar. Özellikle düşük çözünürlükte render edip yüksek çözünürlüğe FSR ile ölçekleme yapmak, zayıf GPU'larda akıcılığı artırabilir. Ancak Gamescope bazı oyunlarda, özellikle anti-cheat veya özel başlatıcı kullananlarda uyumsuzluk yaratabilir.`,
            `Gamescope runs games inside its own micro-compositor and lets you control window size, internal resolution, scaling filter and frame rate limit. Rendering at a lower resolution and upscaling to a higher resolution with FSR can improve smoothness on weaker GPUs. However Gamescope may cause incompatibility with some games, especially those using anti-cheat or custom launchers.`
          ),
          code(
            "Gamescope başlatma örnekleri",
            "Gamescope launch examples",
            `gamescope --help | head -n 60
gamescope -W 1920 -H 1080 -r 60 -f -- %command%
gamescope -w 1280 -h 720 -W 1920 -H 1080 -F fsr -- %command%
gamescope -w 960 -h 540 -W 1920 -H 1080 -F fsr -U -- %command%
gamescope -W 2560 -H 1440 -r 120 --hdr-enabled -- %command%
gamescope --version`,
            "Küçük w/h iç render çözünürlüğünü, büyük W/H pencere çözünürlüğünü belirtir. -F fsr ölçekleme filtresini seçer, -U keskinleştirme uygular, -f tam ekran yapar. -r kare hızı sınırıdır. HDR yalnızca destekleyen ekran ve sürücüyle çalışır. Önce basit bir oyunla veya glxgears ile deneyip görüntü ve gecikme farkını ölçün.",
            "Lowercase w/h sets internal render resolution and uppercase W/H sets window resolution. -F fsr selects the scaling filter, -U applies sharpening and -f makes it fullscreen. -r is the frame rate limit. HDR works only with a supporting display and driver. Test first with a simple game or glxgears and measure the visual and latency difference."
          )
        ]
      ),
      section(
        "benchmark-method",
        "search",
        "Kontrollü kıyaslama ve performans darboğazı bulma",
        "Controlled benchmarking and finding performance bottlenecks",
        [
          p(
            `Güvenilir kıyaslama için aynı donanım, aynı sürücü, aynı oyun ayarları ve aynı test parkuru kullanılmalıdır. Test öncesi sistemi yeniden başlatmak ve arka plan uygulamalarını kapatmak ölçüm gürültüsünü azaltır. Her ayarı üç kez çalıştırıp medyan değeri almak ani sıcaklık veya arka plan etkilerini dengelemeye yardımcı olur. MangoHud kaydı, sıcaklık ve güç tüketimi birlikte kaydedilmelidir.`,
            `Reliable benchmarking requires the same hardware, same driver, same game settings and same test route. Restarting the system and closing background applications before testing reduces measurement noise. Running each configuration three times and taking the median helps balance thermal or background effects. Record MangoHud logs, temperature and power consumption together.`
          ),
          table(
            ["Darboğaz", "Belirti", "Kontrol", "Çözüm"],
            ["Bottleneck", "Symptom", "Check", "Fix"],
            [
              ["CPU", "GPU kullanımı düşük, CPU çekirdeği doygun", "MangoHud CPU/GPU yüzdeleri", "Ayarları düşürme, CPU limiti, çekirdek sayısı"],
              ["GPU", "GPU kullanımı yüzde 95 üzeri", "GPU sıcaklık ve güç", "Çözünürlük, FSR, gölge kalitesi"],
              ["VRAM", "Doku yüklenmesi ve takılma", "MangoHud VRAM", "Doku kalitesini düşürme"],
              ["Termal", "Uzun testte FPS düşüşü", "Sıcaklık grafiği", "Fan, termal bakım, güç sınırı"],
              ["Disk/IO", "Açılış ve doku geçişlerinde takılma", "Disk kullanımı, iostat", "SSD, oyun dosyalarını doğrulama"],
              ["Sürücü/Proton", "Belirli oyunda düşük FPS", "Proton sürümü, DXVK sürümü", "Proton Ge, DXVK, Mesa sürümü"],
              ["Anti-cheat/katman", "Overlay çakışması", "MangoHud kapatınca düzeliyor mu", "DLSYM modu veya overlay kapatma"]
            ],
            [
              ["CPU", "GPU usage low, CPU core saturated", "MangoHud CPU/GPU percentages", "Lower settings, CPU limit, core count"],
              ["GPU", "GPU usage above 95 percent", "GPU temperature and power", "Resolution, FSR, shadow quality"],
              ["VRAM", "Texture loading and stutter", "MangoHud VRAM", "Lower texture quality"],
              ["Thermal", "FPS drops in long tests", "Temperature graph", "Fans, thermal maintenance, power limit"],
              ["Disk/IO", "Stutter during loading and texture streaming", "Disk usage, iostat", "SSD, verify game files"],
              ["Driver/Proton", "Low FPS in a specific game", "Proton version, DXVK version", "Proton GE, DXVK, Mesa version"],
              ["Anti-cheat/layer", "Overlay conflict", "Does it fix with MangoHud off", "DLSYM mode or disable overlay"]
            ]
          )
        ]
      ),
      section(
        "troubleshooting",
        "alert-circle",
        "Sorun giderme: gösterge görünmüyor, oyun açılmıyor, takılma var",
        "Troubleshooting: overlay missing, game does not start, stuttering",
        [
          p(
            `MangoHud görünmüyorsa önce 32 bit oyunlar için lib32-mangohud paketinin kurulu olduğunu, Steam'in başlatma seçeneklerinde sarmalayıcının doğru yazıldığını ve Flatpak izinlerini kontrol edin. Oyun hiç açılmıyorsa başlatma seçeneğini kaldırıp tek tek ekleyerek hangi katmanın sorun çıkardığını bulun. Takılma sorunlarında ise kare süresi kaydı alıp sıcaklık, güç ve arka plan etkilerini inceleyin.`,
            `If MangoHud is not visible check that lib32-mangohud is installed for 32-bit games, that the wrapper is written correctly in Steam launch options and that Flatpak permissions are correct. If the game does not start at all remove the launch option and add layers one at a time to find which one causes the problem. For stuttering take a frame time log and inspect temperature, power and background effects.`
          ),
          code(
            "Oyun katmanlarını tanılama",
            "Diagnosing game layers",
            `mangohud glxgears
MANGOHUD=1 vkcube
gamemoded -t
journalctl --user -u gamemoded -n 30 --no-pager
ls -la ~/.config/MangoHud/
cat ~/.config/MangoHud/MangoHud.conf
flatpak info --show-permissions org.valvesoftware.Steam 2>/dev/null | head -n 50
env | grep -i -E "MANGOHUD|GAMEMODE|PROTON|VK_"`,
            "vkcube ve glxgears katmanın Vulkan ve OpenGL üzerinde yüklendiğini test eder. Eğer bu uygulamalarda gösterge görünüyor ama oyunda görünmüyorsa sorun oyunun başlatma seçeneğinde veya Flatpak izinlerindedir. Gamemoded testi servis sorunlarını gösterir. Ortam değişkenlerini kontrol ederek kalıcı olarak yanlış bırakılmış bir ayarı bulabilirsiniz.",
            "vkcube and glxgears test whether the layer loads on Vulkan and OpenGL. If the overlay appears there but not in the game the problem is in the game's launch option or Flatpak permissions. The gamemoded test shows service problems. Inspecting environment variables reveals a setting left permanently wrong."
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
            ["MangoHud ve GameMode paketlerini 32 bit uyumluluk dahil kurdum", "I installed MangoHud and GameMode packages including 32-bit compatibility"],
            ["MangoHud.conf dosyasını sade ve okunabilir biçimde yapılandırdım", "I configured MangoHud.conf in a clean readable way"],
            ["Kıyaslama öncesi kare süresi kaydı alarak başlangıç değerlerini kaydettim", "I recorded baseline frame time logs before benchmarking"],
            ["GameMode etkisini tek değişken olarak ölçtüm", "I measured the GameMode effect as a single variable"],
            ["Steam başlatma seçeneklerini basit örnekle test ettim", "I tested Steam launch options with a simple example"],
            ["SteamTinkerLaunch ile mod kullanmadan önce oyunu yedekledim", "I backed up the game before using mods with SteamTinkerLaunch"],
            ["Gamescope ayarlarını oyun uyumluluğuna göre denedim", "I tried Gamescope settings according to game compatibility"],
            ["Sıcaklık, güç ve FPS sınırını birlikte değerlendirdim", "I evaluated temperature, power and FPS limit together"],
            ["Çevrimiçi oyunlarda anti-cheat ve mod kurallarını kontrol ettim", "I checked anti-cheat and mod rules for online games"],
            ["Geri dönüş için tüm değişiklikleri kaydettim", "I recorded all changes for rollback"]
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
            `Aşağıdaki iki ana video konuyu iki dilde ele alır: ilki İngilizce olarak Linux'ta MangoHud kurulumu ve FPS göstergesini gösterir; ikincisi Türkçe olarak MangoHud'u özelleştirmeyi anlatır. Ek videolar İngilizce olarak SteamTinkerLaunch aracını tanıtır, Türkçe olarak Linux'ta oyun oynama ve araç kullanımını ele alır.`,
            `The two main videos cover the topic in two languages: the first demonstrates installing MangoHud and the FPS overlay on Linux in English; the second explains customising MangoHud in Turkish. The extras introduce SteamTinkerLaunch in English and cover gaming and tool usage on Linux in Turkish.`
          ),
          videos("", "", "", "", [
            video(
              "KSQrfWXHPDs",
              "How To Setup MangoHud In Linux! // The Best FPS Overlay",
              "How To Setup MangoHud In Linux! // The Best FPS Overlay",
              "LinuxNext (İngilizce)",
              "LinuxNext (English)",
              "Linux'ta MangoHud kurulumunu ve FPS göstergesini Steam oyunlarında kullanmayı gösterir.",
              "Shows installing MangoHud on Linux and using the FPS overlay in Steam games."
            ),
            video(
              "Htgbtx3lC-w",
              "MangoHud'u özelleştir! (Linux oyun oynama rehberi 3!)",
              "MangoHud'u özelleştir! (Linux oyun oynama rehberi 3!)",
              "Selam (Türkçe)",
              "Selam (Turkish)",
              "MangoHud göstergesini özelleştirmeyi ve Linux oyunlarında kullanmayı Türkçe olarak gösterir.",
              "Shows customising the MangoHud overlay and using it in Linux games in Turkish."
            )
          ]),
          videos(
            "Ek videolar",
            "Extra videos",
            `İki ek kaynak: ilki İngilizce olarak SteamTinkerLaunch aracının Linux oyuncuları için ne sunduğunu tanıtır; ikincisi Türkçe olarak Linux'ta oyun oynama ve başlatıcı araçlarını ele alır.`,
            `Two extras: the first introduces what SteamTinkerLaunch offers Linux gamers in English; the second covers gaming on Linux and launcher tools in Turkish.`,
            [
              video(
                "l1KjIANTIKs",
                "SteamTinkerLaunch - A Must Have Tool For Linux Gamers",
                "SteamTinkerLaunch - A Must Have Tool For Linux Gamers",
                "tuxfoo (İngilizce)",
                "tuxfoo (English)",
                "SteamTinkerLaunch'ın mod yöneticileri, özel araçlar ve oyun bazlı ayarlar için nasıl kullanılabileceğini tanıtır.",
                "Introduces how SteamTinkerLaunch can be used for mod managers, custom tools and per-game settings."
              ),
              video(
                "P7Hb_dWSeVU",
                "Linux Oyun Oynama Rehberi - Her Şeyi Oyna: Steam, Epic, Origin, Ubisoft, Battle.net, GOG",
                "Linux Oyun Oynama Rehberi - Her Şeyi Oyna: Steam, Epic, Origin, Ubisoft, Battle.net, GOG",
                "Yusuf İpek (Türkçe)",
                "Yusuf İpek (Turkish)",
                "Linux'ta farklı oyun mağazalarını ve başlatıcı araçlarını nasıl kullanacağını Türkçe olarak anlatır.",
                "Explains in Turkish how to use different game stores and launcher tools on Linux."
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
            `Aşağıdaki sekiz resmî kaynak MangoHud, GameMode, SteamTinkerLaunch, Gamescope, Proton ve Arch Linux oyun yapılandırması konusunda birincil başvuru noktalarıdır. Sürüm farklarını ve oyun uyumluluğunu kendi ortamınızda doğrulayın.`,
            `The eight official resources below are primary references for MangoHud, GameMode, SteamTinkerLaunch, Gamescope, Proton and Arch Linux gaming configuration. Verify version differences and game compatibility in your own environment.`
          ),
          links("", "", [
            ext("https://github.com/flightlessmango/MangoHud", "MangoHud", "MangoHud kaynak kodu, yapılandırma seçenekleri ve sürüm notları.", "MangoHud source code, configuration options and release notes."),
            ext("https://github.com/flightlessmango/MangoHud/wiki", "MangoHud Wiki", "MangoHud yapılandırma anahtarları ve kullanım örnekleri.", "MangoHud configuration keys and usage examples."),
            ext("https://github.com/FeralInteractive/gamemode", "GameMode", "GameMode kaynak kodu, yapılandırma ve desteklenen özellikler.", "GameMode source code, configuration and supported features."),
            ext("https://github.com/sonic2kk/steamtinkerlaunch", "SteamTinkerLaunch", "SteamTinkerLaunch kurulum, özellik ve sorun giderme belgeleri.", "SteamTinkerLaunch installation, features and troubleshooting documentation."),
            ext("https://github.com/ValveSoftware/Proton", "Proton", "Proton sürümleri, uyumluluk ve hata ayıklama belgeleri.", "Proton releases, compatibility and debugging documentation."),
            ext("https://github.com/ValveSoftware/gamescope", "Gamescope", "Gamescope kaynak kodu, komut satırı seçenekleri ve sürüm notları.", "Gamescope source code, command line options and release notes."),
            ext("https://wiki.archlinux.org/title/MangoHud", "Arch Wiki: MangoHud", "MangoHud kurulumu, katman kullanımı ve sorun giderme notları.", "MangoHud installation, layer usage and troubleshooting notes."),
            ext("https://wiki.archlinux.org/title/Gaming", "Arch Wiki: Gaming", "Linux oyun araçları, Steam, Proton ve performans notları.", "Linux gaming tools, Steam, Proton and performance notes.")
          ])
        ]
      )
    ]
  };

  LP.data.addArticles([guideGamingPerf]);

})();
