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

  var guideRecording = {
    id: "game-recording-and-live-streaming-guide",
    category: "gaming",
    order: 28.5,
    icon: "clapperboard",
    tone: "amber",
    published: "2026-12-30",
    updated: "2026-12-30",
    readingTime: 39,
    level: L("Başlangıç", "Beginner"),
    title: L(
      "Oyun Kaydı ve Canlı Yayın Rehberi: OBS Studio, Kayıt, Yayın, Kodlayıcılar ve Ses Düzeni",
      "Game Recording and Live Streaming Guide: OBS Studio, Capture, Broadcast, Encoders and Audio Setup"
    ),
    summary: L(
      "OBS Studio ile oyun kaydı ve canlı yayın kurulumunu sıfırdan yapın: ekran yakalama, doğru kodlayıcı ve bit hızı seçimi, kayıt formatları, mikrofon filtreleri, sahne ve overlay düzeni, Linux/Wayland notları, performans ve yayın güvenliği.",
      "Set up game recording and live streaming with OBS Studio from scratch: screen capture, choosing the right encoder and bitrate, recording formats, microphone filters, scenes and overlays, Linux/Wayland notes, performance and broadcast safety."
    ),
    highlights: L(
      [
        "OBS Studio kurulumu, sahne, kaynak ve yakalama yöntemleri",
        "x264, NVENC, AMF, QSV/VAAPI ve AV1 kodlayıcılarının karşılaştırması",
        "Yerel kayıt bit hızı, MKV/MP4 ve depolama yönetimi",
        "Twitch ve YouTube için yayın ayarları, bit hızı ve ağ kontrolü",
        "Mikrofon filtreleri, ses düzeni, sorun giderme ve yayın güvenliği"
      ],
      [
        "OBS Studio installation, scenes, sources and capture methods",
        "Comparing x264, NVENC, AMF, QSV/VAAPI and AV1 encoders",
        "Local recording bitrate, MKV/MP4 and storage management",
        "Stream settings, bitrate and network checks for Twitch and YouTube",
        "Microphone filters, audio routing, troubleshooting and broadcast safety"
      ]
    ),
    tags: L(
      ["Oyun Kaydı", "Canlı Yayın", "OBS Studio", "Kodlayıcı", "NVENC", "Ses", "Yayıncılık"],
      ["Game Recording", "Live Streaming", "OBS Studio", "Encoder", "NVENC", "Audio", "Broadcasting"]
    ),
    sections: [
      section(
        "overview",
        "clapperboard",
        "Kayıt ve yayın hattına genel bakış",
        "Overview of the recording and streaming pipeline",
        [
          p(
            `Oyun kaydı ve canlı yayın aynı temel hattı paylaşır: görüntüyü yakala, sesi topla, kodla, kaydet veya gönder. Fark şudur: yerel kayıtta kaliteyi bit hızı yerine kodlayıcı kalite ayarıyla (CRF/CQP) kontrol edersiniz ve disk alanı sınırı vardır; canlı yayında ise yükleme hızınız ve platformun bit hızı sınırı belirleyicidir. Bu rehberde önce tek bilgisayarlı bir kurulumu adım adım kuracak, ardından iki bilgisayarlı yakalama kartı kurulumlarına ve yayın güvenliğine değineceğiz.`,
            `Game recording and live streaming share the same core pipeline: capture the picture, collect the audio, encode it, and save or send it. The difference is that local recording controls quality with an encoder quality setting (CRF/CQP) rather than bitrate and is limited by disk space, while live streaming is limited by your upload speed and the platform's bitrate cap. In this guide we will first build a single-PC setup step by step, then cover dual-PC capture card setups and broadcast safety.`
          ),
          table(
            ["Senaryo", "Kalite kontrolü", "Sınır", "Öncelik"],
            ["Scenario", "Quality control", "Limit", "Priority"],
            [
              ["Yerel kayıt", "CRF/CQP kalite", "Disk alanı ve yazma hızı", "Görüntü ve ses kalitesi"],
              ["Canlı yayın", "CBR bit hızı", "Yükleme hızı, platform", "Kararlılık ve gecikme"],
              ["Kayıt + yayın", "İkisi ayrı", "CPU/GPU ve disk", "Yayın için kararlılık"],
              ["Konsol kaydı", "Capture kartı", "HDMI çıkışı ve HDCP", "Gecikmesiz yakalama"],
              ["Kısa klip", "Replay buffer", "RAM", "Hızlı erişim"]
            ],
            [
              ["Local recording", "CRF/CQP quality", "Disk space and write speed", "Image and audio quality"],
              ["Live stream", "CBR bitrate", "Upload speed, platform", "Stability and latency"],
              ["Record + stream", "Separate", "CPU/GPU and disk", "Stability for the stream"],
              ["Console capture", "Capture card", "HDMI output and HDCP", "Lag-free capture"],
              ["Quick clip", "Replay buffer", "RAM", "Fast access"]
            ]
          ),
          p(
            `Başlamadan önce donanımınızı değerlendirin: modern bir NVIDIA/AMD/Intel ekran kartı donanım kodlama sunar ve oyun FPS'sini CPU tabanlı kodlamaya göre çok daha az etkiler. Yeterli disk alanı (1080p60 kayıtta saatte birkaç GB), kararlı bir yükleme hızı (1080p60 yayın için en az 8-10 Mbps) ve düzgün bir mikrofon en önemli üç unsurdur. Yayın için 720p30 veya 936p60 gibi daha düşük hedefler, yükleme hattınız sınırlıysa daha iyi bir izlenebilirlik sunar.`,
            `Assess your hardware first: a modern NVIDIA/AMD/Intel GPU provides hardware encoding and affects game FPS far less than CPU-based encoding. Adequate disk space (a few GB per hour for 1080p60 recording), a stable upload speed (at least 8-10 Mbps for 1080p60 streaming) and a decent microphone are the three key ingredients. For streaming, lower targets such as 720p30 or 936p60 give better watchability when your upload line is limited.`
          )
        ]
      ),
      section(
        "obs-install",
        "download",
        "OBS Studio kurulumu ve ilk yapılandırma",
        "Installing OBS Studio and initial configuration",
        [
          p(
            `OBS Studio açık kaynak ve ücretsizdir; Windows, macOS ve Linux'ta çalışır. Linux'ta dağıtımın paket yöneticisiyle veya Flatpak ile kurulabilir. Flatpak sürümü güncel olma avantajı sunar; ekran yakalama için PipeWire ve xdg-desktop-portal erişimi gerekir. İlk açılışta otomatik yapılandırma sihirbazı temel çözünürlük ve bit hızını önerir; ancak biz ayarları kendimiz kontrol edeceğiz. Kurulumdan sonra OBS'yi bir kez çalıştırıp log dosyasının yolunu doğrulayın.`,
            `OBS Studio is open source and free; it runs on Windows, macOS and Linux. On Linux it can be installed through the distribution package manager or Flatpak. The Flatpak version has the advantage of being current; screen capture requires PipeWire and xdg-desktop-portal access. On first launch the auto-configuration wizard suggests a basic resolution and bitrate; however we will control the settings ourselves. After installation run OBS once and verify the log file path.`
          ),
          code(
            "Linux ve Windows kurulum komutları",
            "Linux and Windows installation commands",
            `# Linux: distribution packages
sudo apt install obs-studio
sudo dnf install obs-studio
sudo pacman -S obs-studio
# Linux: Flatpak (recommended for current builds)
flatpak remote-add --if-not-exists flathub https://flathub.org/repo/flathub.flatpakrepo
flatpak install flathub com.obsproject.Studio
flatpak run com.obsproject.Studio --version

# Windows PowerShell (winget)
winget install OBSProject.OBSStudio

# Check installed version and config directories
obs --version
ls ~/.config/obs-studio/logs/
ls ~/.var/app/com.obsproject.Studio/config/obs-studio/logs/ 2>/dev/null`,
            "Flatpak ve dağıtım paketi aynı anda kurulu olabilir; hangisini kullandığınızı karıştırmamak için tek bir sürüm seçin. Windows'ta OBS'yi yönetici olarak çalıştırmak gerekli değildir; yalnızca oyun da yönetici olarak çalışıyorsa yakalama sorunları için iki uygulamanın aynı yetki seviyesinde çalışması gerekir. Log dizini sorun giderme sırasında ilk bakılacak yerdir.",
            "The Flatpak and distribution packages can both be installed; choose one version to avoid confusion. On Windows you do not need to run OBS as administrator; only if the game itself runs elevated must both applications run at the same privilege level for capture. The log directory is the first place to look during troubleshooting."
          ),
          table(
            ["Platform", "Kurulum", "Ekran yakalama", "Not"],
            ["Platform", "Install", "Screen capture", "Note"],
            [
              ["Windows 10/11", "Kurulum sihirbazı veya winget", "Game Capture, Display Capture", "Oyunlarda Game Capture tercih edin"],
              ["Linux X11", "Paket veya Flatpak", "XSHM/XComposite", "En uyumlu Linux yolu"],
              ["Linux Wayland", "Flatpak + portal", "PipeWire ekran yakalama", "xdg-desktop-portal gerekli"],
              ["macOS", "DMG veya Homebrew", "Screen Capture Kit", "Ekran kaydı izni gerekli"],
              ["Steam Deck", "Masaüstü modunda Flatpak", "Gamescope/PipeWire", "El konsolu performansına dikkat"]
            ],
            [
              ["Windows 10/11", "Installer or winget", "Game Capture, Display Capture", "Prefer Game Capture for games"],
              ["Linux X11", "Package or Flatpak", "XSHM/XComposite", "Most compatible Linux path"],
              ["Linux Wayland", "Flatpak + portal", "PipeWire screen capture", "Requires xdg-desktop-portal"],
              ["macOS", "DMG or Homebrew", "Screen Capture Kit", "Screen recording permission needed"],
              ["Steam Deck", "Flatpak in desktop mode", "Gamescope/PipeWire", "Watch handheld performance"]
            ]
          ),
          callout(
            "tip",
            "Önce tek bir kaynakla test edin",
            "Test with a single source first",
            "Kurulumdan sonra yalnızca ekran yakalama kaynağı ekleyip 30 saniyelik bir test kaydı alın. Kayıt oynatılabiliyorsa encoder, disk ve yakalama hattı çalışıyor demektir; sonra mikrofon ve sahne düzenine geçin.",
            "After installation add only a screen capture source and record a 30-second test. If the file plays back, the encoder, disk and capture pipeline work; then move on to microphone and scene layout."
          )
        ]
      ),
      section(
        "capture",
        "monitor",
        "Ekran yakalama: Windows Game Capture ve Linux PipeWire",
        "Screen capture: Windows Game Capture and Linux PipeWire",
        [
          p(
            `OBS'de görüntü kaynağı seçimi performans ve uyumluluk açısından kritiktir. Windows'ta oyunlar için "Game Capture" kaynağı, DirectX/OpenGL/Vulkan oyunlarını kanca (hook) ile yakalar ve pencere/ekran yakalamaya göre genellikle daha düşük ek yük getirir. "Display Capture" tüm ekranı yakalar ve oyun yakalaması çalışmadığında yedektir. "Window Capture" belirli bir pencereyi yakalar ancak küçültüldüğünde siyah kalabilir. Linux'ta X11'de XComposite/XSHM, Wayland'da ise PipeWire tabanlı ekran yakalama portalı kullanılır; Wayland'da oyun penceresini seçmek için sistemin ekran paylaşımı penceresi açılır.`,
            `Source selection in OBS is critical for performance and compatibility. On Windows, "Game Capture" hooks DirectX/OpenGL/Vulkan games and usually has lower overhead than window or display capture. "Display Capture" captures the whole screen and is the fallback when game capture fails. "Window Capture" captures a specific window but may go black when minimised. On Linux, X11 uses XComposite/XSHM while Wayland uses the PipeWire-based screen capture portal; on Wayland the system share dialog opens to select the game window.`
          ),
          table(
            ["Kaynak", "Platform", "Gecikme/performans", "Ne zaman?"],
            ["Source", "Platform", "Latency/performance", "When to use"],
            [
              ["Game Capture", "Windows", "En iyi", "Tam ekran veya pencereli oyunlar"],
              ["Display Capture", "Tüm platformlar", "İyi", "Oyun yakalanamıyorsa, masaüstü"],
              ["Window Capture", "Tüm platformlar", "Orta", "Belirli bir uygulama"],
              ["PipeWire Screen", "Linux Wayland", "İyi", "Wayland oturumu"],
              ["Capture Card", "İki bilgisayar/konsol", "Donanıma bağlı", "HDMI girişi olan kart"],
              ["Browser Source", "Tüm platformlar", "Hafif", "Overlay, uyarı, sohbet"]
            ],
            [
              ["Game Capture", "Windows", "Best", "Fullscreen or windowed games"],
              ["Display Capture", "All platforms", "Good", "When game capture fails, desktop"],
              ["Window Capture", "All platforms", "Medium", "A specific application"],
              ["PipeWire Screen", "Linux Wayland", "Good", "Wayland session"],
              ["Capture Card", "Dual PC/console", "Hardware dependent", "Card with HDMI input"],
              ["Browser Source", "All platforms", "Light", "Overlays, alerts, chat"]
            ]
          ),
          p(
            `Oyunu penceresiz tam ekran (borderless) modda çalıştırmak, alt+tab geçişlerini ve yakalamayı kolaylaştırır. Bazı oyunlarda Game Capture için "Allow Transparency" veya "Capture specific window" seçenekleri gerekir; anti-hile sistemleri ekran yakalamayı engelleyebilir veya tersine ekran yakalama anti-hile tarafından engellenebilir. Yakalama siyah kalıyorsa oyunu tam ekran yerine pencereli/borderless deneyin, OBS'yi ve oyunu aynı yetkiyle çalıştırın ve grafik API'sini (DirectX 11/12, Vulkan) değiştirmeyi test edin.`,
            `Running the game in borderless fullscreen makes alt-tab switching and capture easier. Some games need "Allow Transparency" or "Capture specific window" for Game Capture; anti-cheat systems can block screen capture or, conversely, be blocked by it. If capture stays black, try the game in windowed/borderless instead of exclusive fullscreen, run OBS and the game with the same privileges and test changing the graphics API (DirectX 11/12, Vulkan).`
          ),
          code(
            "Linux'ta yakalama ve portal durumunu kontrol etme",
            "Checking capture and portal state on Linux",
            `# Session type and desktop
echo "$XDG_SESSION_TYPE $XDG_CURRENT_DESKTOP"
# PipeWire and portal services
systemctl --user status pipewire wireplumber xdg-desktop-portal --no-pager | head -n 40
# Installed portal backends
ls /usr/share/xdg-desktop-portal/portals/
# Check GPU encoder support
vainfo 2>/dev/null | head -n 20
nvidia-smi --query-gpu=name,driver_version --format=csv
# Run OBS from terminal to see capture errors
obs --verbose 2>&1 | tee /tmp/obs-run.log`,
            "Wayland oturumunda xdg-desktop-portal ve backend'i (gnome/kde/wlr) çalışmıyorsa OBS ekran paylaşımı penceresi açılmaz. vainfo Intel/AMD VAAPI yeteneklerini, nvidia-smi NVIDIA sürücüsünü gösterir. OBS'yi terminalden --verbose ile çalıştırmak yakalama ve kodlayıcı hatalarını doğrudan görmenizi sağlar. Flatpak sürümünde portal erişimi için ek izin gerekebilir; Flatseal ile kontrol edin.",
            "If xdg-desktop-portal and its backend (gnome/kde/wlr) are not running in a Wayland session, OBS will not open the screen share dialog. vainfo shows Intel/AMD VAAPI capabilities and nvidia-smi shows the NVIDIA driver. Running OBS from the terminal with --verbose lets you see capture and encoder errors directly. The Flatpak build may need extra permission for portal access; check with Flatseal."
          )
        ]
      ),
      section(
        "encoders",
        "cpu",
        "Kodlayıcılar: x264, NVENC, AMF, QSV/VAAPI ve AV1",
        "Encoders: x264, NVENC, AMF, QSV/VAAPI and AV1",
        [
          p(
            `Kodlayıcı, ham görüntüyü sıkıştırıp dosya veya akış için uygun hale getirir. x264/x265 CPU üzerinde çalışır ve yüksek kalite verir ancak oyun sırasında CPU'nun önemli bir kısmını tüketir. Donanım kodlayıcıları (NVIDIA NVENC, AMD AMF, Intel QSV/VAAPI) işi ekran kartındaki özel birime devreder; oyun performansına etkisi çok daha düşüktür. AV1 kodlama daha yeni GPU'larda (RTX 40/50, RDNA 3+, Intel ARC) bulunur ve aynı bit hızında daha iyi kalite sunar; ancak platform ve izleyici uyumluluğu kontrol edilmelidir.`,
            `An encoder compresses the raw picture into a form suitable for a file or stream. x264/x265 runs on the CPU and gives high quality but consumes a significant share of the CPU during gaming. Hardware encoders (NVIDIA NVENC, AMD AMF, Intel QSV/VAAPI) offload the work to a dedicated unit on the GPU; their impact on game performance is much lower. AV1 encoding is available on newer GPUs (RTX 40/50, RDNA 3+, Intel ARC) and offers better quality at the same bitrate; however platform and viewer compatibility must be checked.`
          ),
          table(
            ["Kodlayıcı", "Donanım", "Yük", "Öneri"],
            ["Encoder", "Hardware", "Load", "Recommendation"],
            [
              ["x264", "CPU", "Yüksek", "Güçlü CPU veya düşük çözünürlük"],
              ["NVENC", "NVIDIA GTX 10+/RTX", "Çok düşük", "Kayıt ve yayında ilk tercih"],
              ["AMF", "AMD RDNA/GCN", "Çok düşük", "Radeon kartlarda NVENC benzeri"],
              ["QSV / VAAPI", "Intel iGPU/ARC", "Çok düşük", "Intel sistemlerde verimli"],
              ["AV1 (NVENC/AMF/QSV)", "Yeni GPU'lar", "Çok düşük", "Platform destekliyorsa"],
              ["Apple VideoToolbox", "macOS", "Düşük", "Mac'te donanım hızlandırma"]
            ],
            [
              ["x264", "CPU", "High", "Strong CPU or lower resolution"],
              ["NVENC", "NVIDIA GTX 10+/RTX", "Very low", "First choice for recording and streaming"],
              ["AMF", "AMD RDNA/GCN", "Very low", "NVENC-like on Radeon cards"],
              ["QSV / VAAPI", "Intel iGPU/ARC", "Very low", "Efficient on Intel systems"],
              ["AV1 (NVENC/AMF/QSV)", "Newer GPUs", "Very low", "When the platform supports it"],
              ["Apple VideoToolbox", "macOS", "Low", "Hardware acceleration on Mac"]
            ]
          ),
          p(
            `Kalite kontrolünde iki yaklaşım vardır: sabit kalite (CRF/CQP) ve sabit bit hızı (CBR/VBR). Yerel kayıtta CRF/CQP kullanmak dosya boyutunu sahneye göre değiştirirken görüntü kalitesini tutarlı tutar; NVENC'de CQ 16-20, x264'te CRF 18-22 iyi başlangıçlardır. Canlı yayında ise platformun gerektirdiği CBR ve 2 saniyelik anahtar aralığı (keyframe interval) kullanılır. Kodlayıcı ön ayarı (preset) kalite ile gecikme arasında denge kurar: daha yavaş ön ayar daha iyi kalite verir ama daha fazla kaynak ister.`,
            `There are two quality-control approaches: constant quality (CRF/CQP) and constant bitrate (CBR/VBR). In local recording CRF/CQP changes file size with scene complexity while keeping visual quality consistent; CQ 16-20 on NVENC and CRF 18-22 on x264 are good starting points. For live streaming use the platform's required CBR and a 2-second keyframe interval. The encoder preset balances quality and latency: a slower preset gives better quality but needs more resources.`
          ),
          code(
            "FFmpeg ile kalite ve bit hızı doğrulama",
            "Checking quality and bitrate with FFmpeg",
            `# Inspect an existing recording
ffprobe -v error -show_entries format=duration,size,bit_rate -show_entries stream=codec_name,width,height,r_frame_rate -of default=nw=1 recording.mkv
# Remux MKV to MP4 without re-encoding
ffmpeg -i recording.mkv -c copy recording.mp4
# Calculate average bitrate from size and duration
ffprobe -v error -show_entries format=size,duration -of csv=p=0 recording.mkv
# Test hardware encoder availability (NVIDIA example)
ffmpeg -hide_banner -encoders 2>/dev/null | grep -E 'nvenc|vaapi|amf|qsv|av1'
# Test a short 1080p60 encode with NVENC
ffmpeg -f lavfi -i testsrc2=size=1920x1080:rate=60 -t 10 -c:v h264_nvenc -preset p5 -cq 19 -b:v 0 test-nvenc.mp4`,
            "ffprobe dosyanın gerçek çözünürlüğünü, kare hızını, süresini ve ortalama bit hızını gösterir. Remux işlemi yeniden kodlama yapmadığı için hızlıdır ve kalite kaybı yoktur. ffmpeg -encoders çıktısı sisteminizde hangi donanım kodlayıcılarının kullanılabilir olduğunu doğrular. Test kodlaması OBS'den bağımsız olarak kodlayıcının çalıştığını gösterir.",
            "ffprobe shows the file's actual resolution, frame rate, duration and average bitrate. Remuxing does not re-encode, so it is fast and lossless. The ffmpeg -encoders output confirms which hardware encoders are available on your system. The test encode verifies the encoder works independently of OBS."
          ),
          callout(
            "warn",
            "Aynı anda hem kayıt hem yayın yaparken iki kodlayıcı kullanın",
            "Use two encoders when recording and streaming together",
            "Tek kodlayıcı hem kayıt hem yayın yaparsa kalite ve bit hızı ikisinden birine göre ayarlanır. OBS'de gelişmiş çıktı modunda yayın için CBR, kayıt için ayrı bir kalite ayarı kullanabilirsiniz; donanımınız yetiyorsa iki ayrı kodlayıcı seçin.",
            "If a single encoder feeds both recording and streaming, quality and bitrate are tuned for one at the expense of the other. In OBS advanced output mode you can use CBR for the stream and a separate quality setting for recording; if your hardware allows, use two separate encoders."
          )
        ]
      ),
      section(
        "recording-settings",
        "hard-drive",
        "Yerel kayıt ayarları, format ve depolama",
        "Local recording settings, format and storage",
        [
          p(
            `Yerel kayıt için OBS'de Çıktı > Kayıt bölümünde kayıt yolu, format ve kodlayıcı seçilir. Kayıt formatı olarak MKV önerilir: OBS çökse veya elektrik kesilse bile MKV dosyası kurtarılabilir; MP4 ise kayıt düzgün kapanmazsa bozuk kalabilir. Kayıt bittikten sonra MKV'yi MP4'e remux etmek için OBS'nin "Remux Recordings" aracını veya ffmpeg -c copy komutunu kullanın. Kayıtlarınızı sistem diskine değil, boş alanı yeterli ikinci bir NVMe/SSD'ye yazın; aynı diskte oyun oynarken kayıt yazmak FPS düşüşlerine ve takılmalara yol açabilir.`,
            `For local recording, choose the output path, format and encoder under OBS Output > Recording. MKV is recommended as the recording format: even if OBS crashes or power is lost, an MKV file can be recovered, while MP4 can be corrupted if not finalised. After recording, remux MKV to MP4 with OBS's Remux Recordings tool or the ffmpeg -c copy command. Write recordings to a second NVMe/SSD with enough free space rather than the system disk; writing to the same disk while gaming can cause FPS drops and stutters.`
          ),
          table(
            ["Hedef", "Çözünürlük / FPS", "Kodlayıcı", "Kalite ayarı", "Tahmini boyut"],
            ["Target", "Resolution / FPS", "Encoder", "Quality setting", "Estimated size"],
            [
              ["Hızlı klip", "1080p60", "NVENC H.264", "CQ 20-24", "Düşük-orta"],
              ["Kaliteli kayıt", "1080p60", "NVENC H.264/HEVC", "CQ 16-20", "Orta-yüksek"],
              ["1080p30 arşiv", "1080p30", "x264/VAAPI", "CRF 18-22", "Orta"],
              ["1440p60", "1440p60", "NVENC/AV1", "CQ 18-22", "Yüksek"],
              ["4K60", "2160p60", "AV1/HEVC", "CQ 20-24", "Çok yüksek"],
              ["Düşük boyut", "720p30", "Donanım", "CQ 24-28", "Düşük"]
            ],
            [
              ["Quick clip", "1080p60", "NVENC H.264", "CQ 20-24", "Low-medium"],
              ["High quality", "1080p60", "NVENC H.264/HEVC", "CQ 16-20", "Medium-high"],
              ["1080p30 archive", "1080p30", "x264/VAAPI", "CRF 18-22", "Medium"],
              ["1440p60", "1440p60", "NVENC/AV1", "CQ 18-22", "High"],
              ["4K60", "2160p60", "AV1/HEVC", "CQ 20-24", "Very high"],
              ["Low size", "720p30", "Hardware", "CQ 24-28", "Low"]
            ]
          ),
          p(
            `Ses için birden fazla kanal (mikrofon, oyun sesi, Discord/sohbet) kullanmak düzenlemede büyük kolaylık sağlar. OBS gelişmiş çıktı modunda ses kodlayıcısını ve kanal sayısını seçebilirsiniz; kayıt sonrası FFmpeg ile kanalları ayırabilir veya düzenleme yazılımında ayrı izler olarak kullanabilirsiniz. Replay buffer özelliği, son 30 saniye ila 5 dakikayı sürekli kaydederek önemli anları tek tuşla kaydetmenizi sağlar; RAM tüketimini izlemeyi unutmayın.`,
            `Using multiple audio tracks for recording (microphone, game audio, Discord/chat) makes editing much easier. In OBS advanced output mode you can select the audio encoder and track count; after recording you can split tracks with FFmpeg or use them as separate tracks in editing software. The replay buffer continuously keeps the last 30 seconds to 5 minutes so you can save highlight moments with one key; remember to watch RAM usage.`
          ),
          code(
            "Kayıt doğrulama, remux ve kanal ayırma",
            "Recording verification, remux and track extraction",
            `# Verify the recording and its audio tracks
ffprobe -v error -show_entries stream=index,codec_type,codec_name,channels -of compact recording.mkv
# Remux without quality loss
ffmpeg -i recording.mkv -c copy recording.mp4
# Extract the microphone track (second audio stream, zero-based index 1)
ffmpeg -i recording.mkv -map 0:a:1 -c:a pcm_s16le microphone.wav
# Check disk space before long sessions
df -h /mnt/recordings
# Check sustained write speed (optional)
dd if=/dev/zero of=/mnt/recordings/test.bin bs=1M count=1024 conv=fdatasync status=progress`,
            "ffprobe stream listesi kayıt içinde kaç ses kanalı olduğunu ve codec'lerini gösterir. Eğer yalnızca bir ses kanalı varsa OBS'de gelişmiş çıktı ayarlarında ek ses kanallarını etkinleştirmeyi unutmuş olabilirsiniz. Uzun oturumlardan önce disk alanını ve yazma hızını kontrol edin; yavaş disk kayıt sırasında kare atlamasına neden olur. Test dosyasını işiniz bitince silin.",
            "The ffprobe stream list shows how many audio tracks and codecs the recording contains. If there is only one audio track you may have forgotten to enable extra audio tracks in OBS advanced output settings. Before long sessions check free disk space and write speed; a slow disk causes dropped frames during recording. Delete the test file when done."
          ),
          callout(
            "tip",
            "Uzun kayıtları parçalara bölün",
            "Split long recordings into chunks",
            "OBS'de 'Kaydı parçalara böl' seçeneğiyle 30-60 dakikalık dosyalar oluşturmak, hem düzenlemeyi hem de olası bir çökmede veri kaybını azaltır. Parça süresini oyun oturumunuza göre ayarlayın.",
            "Using the split recording option in OBS to create 30-60 minute files makes editing easier and reduces data loss if a crash occurs. Adjust the chunk duration to your play session."
          )
        ]
      ),
      section(
        "streaming-settings",
        "globe",
        "Canlı yayın ayarları: bit hızı, platform ve ağ",
        "Live stream settings: bitrate, platform and network",
        [
          p(
            `Canlı yayında görüntü kalitesini doğrudan yükleme hızınız ve platformun bit hızı sınırı belirler. Önce hız testiyle gerçek yükleme hızınızı ölçün; yayın bit hızını yükleme hızının yaklaşık %60-70'i olacak şekilde seçin. Örneğin 10 Mbps yükleme ile 1080p60 için 6000 Kbps güvenli bir hedeftir. OBS'de Çıktı > Yayın bölümünde CBR, 2 saniye anahtar aralığı, uygun ön ayar ve donanım kodlayıcı seçilir. Yayın anahtarını (stream key) asla ekran görüntüsünde veya videoda göstermeyin.`,
            `In live streaming, image quality is directly limited by your upload speed and the platform's bitrate cap. First measure your real upload speed with a speed test; choose the stream bitrate at roughly 60-70% of upload. For example with 10 Mbps upload, 6000 Kbps is a safe target for 1080p60. In OBS Output > Streaming select CBR, a 2-second keyframe interval, a suitable preset and the hardware encoder. Never show your stream key in screenshots or videos.`
          ),
          table(
            ["Platform", "1080p60", "1080p30", "720p60", "Anahtar aralığı"],
            ["Platform", "1080p60", "1080p30", "720p60", "Keyframe interval"],
            [
              ["Twitch", "6000 Kbps", "4500-6000 Kbps", "3500-4500 Kbps", "2 sn"],
              ["YouTube", "4500-9000 Kbps", "3000-6000 Kbps", "2500-4500 Kbps", "2 sn"],
              ["Kick", "6000 Kbps", "4500 Kbps", "3500 Kbps", "2 sn"],
              ["Özel RTMP/SRT", "Bağlantıya göre", "Bağlantıya göre", "Bağlantıya göre", "1-2 sn"]
            ],
            [
              ["Twitch", "6000 Kbps", "4500-6000 Kbps", "3500-4500 Kbps", "2 s"],
              ["YouTube", "4500-9000 Kbps", "3000-6000 Kbps", "2500-4500 Kbps", "2 s"],
              ["Kick", "6000 Kbps", "4500 Kbps", "3500 Kbps", "2 s"],
              ["Custom RTMP/SRT", "Depends on link", "Depends on link", "Depends on link", "1-2 s"]
            ]
          ),
          p(
            `Platformun önerdiği bit hızlarını aşmak yayının daha iyi görünmesini sağlamaz; aksine izleyicilerde tamponlanmaya ve platformun yeniden kodlamasına yol açar. Yükleme hattınız dalgalanıyorsa daha düşük çözünürlük ve bit hızı seçmek, 1080p60'da takılan bir yayından daha iyi izlenir. OBS'nin durum çubuğundaki "Dropped Frames (Network)" ve "Encoder Overloaded" göstergelerini yayın sırasında izleyin; ağ kaynaklı düşüş varsa bit hızını düşürün, kodlayıcı kaynaklıysa ön ayarı hızlandırın veya donanım kodlayıcıya geçin.`,
            `Exceeding the platform's recommended bitrate does not make the stream look better; it causes buffering for viewers and transcoding by the platform. If your upload fluctuates, choosing a lower resolution and bitrate is more watchable than a 1080p60 stream that stutters. Watch the "Dropped Frames (Network)" and "Encoder Overloaded" indicators in OBS's status bar during the stream; if drops are network-related lower the bitrate, if encoder-related use a faster preset or switch to a hardware encoder.`
          ),
          code(
            "Yayın öncesi ağ ve bağlantı kontrolü",
            "Pre-stream network and connection checks",
            `# Measure upload speed with a CLI client if installed
speedtest --simple
# Check route stability to the ingest host (example)
mtr -rwzbc 30 live.example.com
# Check OBS log for dropped frames and encoder errors
grep -i -E 'dropped|encoder|error|failed' ~/.config/obs-studio/logs/*.txt | tail -n 30
# Check network statistics during a test stream
ip -s link show
# Check for competing uploads on the router
tc -s qdisc show`,
            "Yayın öncesi yükleme hızınızı ve ingest sunucusuna giden rotayı kontrol edin. OBS loglarında dropped frames veya encoder hatası varsa bit hızı, ön ayar veya ağ bağlantısı sorunludur. Aynı ağda başka cihazların yükleme yapması (bulut yedekleme, oyun güncellemesi) yayın bit hızını düşürebilir; yayın sırasında bunları durdurun veya QoS ile önceliklendirin.",
            "Check your upload speed and the route to the ingest server before streaming. If OBS logs show dropped frames or encoder errors, the issue is bitrate, preset or the network. Other devices uploading on the same network (cloud backup, game updates) can starve the stream bitrate; stop them or prioritise with QoS during the stream."
          ),
          callout(
            "warn",
            "Yayın anahtarını gizli tutun",
            "Keep the stream key secret",
            "Stream key, hesabınıza yayın yapma yetkisi verir. Ekran görüntülerinde, OBS sahnesinde veya yayında görünmemesi için özel bir sahne kullanın ve sızdıysa platformdan hemen sıfırlayın. Hesabınızda iki adımlı doğrulamayı etkinleştirin.",
            "The stream key authorises publishing to your account. Use a dedicated scene so it does not appear in screenshots, the OBS scene or the broadcast, and reset it on the platform immediately if leaked. Enable two-factor authentication on your account."
          )
        ]
      ),
      section(
        "audio-setup",
        "music",
        "Ses düzeni: mikrofon, filtreler ve senkronizasyon",
        "Audio setup: microphone, filters and synchronisation",
        [
          p(
            `İzleyiciler kötü görüntüyü affeder ama kötü sesi affetmez. OBS'de mikrofon kaynağınıza filtre ekleyerek gürültüyü, yankıyı ve ani ses seviyesi sıçramalarını azaltabilirsiniz. Önerilen filtre sırası: Gürültü Bastırma (RNNoise), Gürültü Kapısı (Noise Gate), Kompresör ve Limiter. Gürültü kapısının eşiğini çok yüksek tutmak kelimelerin başını keser; kompresör oranını 3:1-4:1, limiter eşiğini -1 ila -3 dB arasında başlatın. Ses örnekleme hızı 48 kHz ve stereo olmalıdır; 44.1 kHz kaynaklarla karıştırmak senkron sorunlarına yol açabilir.`,
            `Viewers forgive bad video but not bad audio. Add filters to your microphone source in OBS to reduce noise, echo and sudden level spikes. Recommended filter order: Noise Suppression (RNNoise), Noise Gate, Compressor and Limiter. Setting the gate threshold too high cuts the start of words; start the compressor ratio at 3:1-4:1 and the limiter threshold at -1 to -3 dB. The audio sample rate should be 48 kHz and stereo; mixing with 44.1 kHz sources can cause sync issues.`
          ),
          table(
            ["Filtre", "Görev", "Başlangıç ayarı", "Dikkat"],
            ["Filter", "Purpose", "Starting setting", "Caution"],
            [
              ["Gürültü Bastırma", "Fan, klavye, arka plan", "RNNoise", "Aşırı bastırma sesi robotlaştırır"],
              ["Gürültü Kapısı", "Sessizlikte arka planı kes", "Close -45 dB, Open -35 dB", "Çok yüksek eşik kelime keser"],
              ["Kompresör", "Ses seviyesini dengeler", "Oran 3:1, eşik -18 dB", "Aşırı sıkıştırma nefes sesini belirginleştirir"],
              ["Limiter", "Kırpılmayı önler", "Eşik -1 dB", "Çok düşük eşik sesi bozar"],
              ["EQ", "Kalınlık/parlaklık ayarı", "80-100 Hz high-pass", "Abartılı ayar doğallığı bozar"],
              ["Gain", "Giriş seviyesi", "-12 ila -6 dB tepe", "Kırmızı seviyeye izin vermeyin"]
            ],
            [
              ["Noise Suppression", "Fan, keyboard, background", "RNNoise", "Over-suppression makes voice robotic"],
              ["Noise Gate", "Cut background in silence", "Close -45 dB, Open -35 dB", "Too high a threshold cuts words"],
              ["Compressor", "Evens out levels", "Ratio 3:1, threshold -18 dB", "Over-compression emphasises breathing"],
              ["Limiter", "Prevents clipping", "Threshold -1 dB", "Too low a threshold distorts voice"],
              ["EQ", "Body/brightness shaping", "80-100 Hz high-pass", "Extreme settings sound unnatural"],
              ["Gain", "Input level", "Peak -12 to -6 dB", "Never let it hit red"]
            ]
          ),
          p(
            `Oyun sesi, mikrofon ve sohbet sesini ayrı kaynaklar olarak yönetin. Windows'ta "Application Audio Capture" ile yalnızca oyunun veya Discord'un sesini yakalayabilirsiniz. Linux'ta PipeWire ile uygulama bazlı yakalama için OBS'de "PipeWire Audio Capture" kaynağı veya sistem sesi kullanılır. Kulaklıkla izleme (monitoring) yaparken yankıyı önlemek için hoparlör yerine kulaklık kullanın; gecikmeli izleme istiyorsanız OBS'nin gelişmiş ses ayarlarında senkronizasyon gecikmesini ayarlayın.`,
            `Manage game audio, microphone and chat audio as separate sources. On Windows, "Application Audio Capture" lets you capture only the game or Discord audio. On Linux, use the "PipeWire Audio Capture" source in OBS or system audio for per-application capture with PipeWire. Use headphones when monitoring to avoid echo; if you want delayed monitoring adjust the sync offset in OBS advanced audio settings.`
          ),
          code(
            "Linux ses cihazlarını ve akışlarını inceleme",
            "Inspecting Linux audio devices and streams",
            `# List audio sources, sinks and default devices
wpctl status
pactl list short sources
pactl list short sinks
# Show current default source and its volume
wpctl get-default
wpctl status | grep -A6 'Sources:'
# Check OBS audio capture source errors
journalctl --user -b -p warning --no-pager | grep -i -E 'pipewire|wireplumber|obs' | tail -n 30
# Test microphone routing (record 5 seconds and play back)
parecord --channels=1 --rate=48000 test-mic.wav & sleep 5; kill %1
paplay test-mic.wav`,
            "wpctl status kaynakları (mikrofon) ve hedefleri (hoparlör/kulaklık) hiyerarşik gösterir. OBS'de mikrofon görünmüyorsa yanlış PipeWire oturumunda veya cihaz kapalı olabilir. Test kaydıyla mikrofonun gerçekten ses aldığını ve gürültü seviyesini doğrulayın. Kayıt dosyasını işiniz bitince silin.",
            "wpctl status shows sources (microphone) and sinks (speakers/headphones) hierarchically. If the microphone is not visible in OBS, it may be in a different PipeWire session or muted. Use a test recording to confirm the microphone actually picks up sound and check the noise level. Delete the test file when done."
          ),
          callout(
            "tip",
            "Ses seviyelerini -12 ila -6 dB arasında tutun",
            "Keep levels around -12 to -6 dB",
            "Mikrofon tepe seviyesi -6 dB civarında olmalı, kırmızı bölgeye ulaşmamalıdır. Oyun sesi mikrofonun altında kalacak şekilde ayarlanmalı; yayında ses kırpılması düzeltilemez.",
            "Microphone peaks should sit around -6 dB and never hit red. Game audio should sit below the microphone; clipping in a live stream cannot be fixed later."
          )
        ]
      ),
      section(
        "scenes-overlays",
        "layout-dashboard",
        "Sahne, overlay ve yayın gizliliği",
        "Scenes, overlays and broadcast privacy",
        [
          p(
            `İyi bir yayın düzeni okunabilir ve sade olmalıdır. Başlangıç için üç sahne yeterlidir: oyun (tam ekran yakalama), sohbet/araya girme (web kamerası ve overlay) ve mola ekranı. Browser Source ile sohbet kutusu, etiketler veya uyarılar eklenebilir; bu kaynaklar internetten HTML yüklediği için yayın sırasında ağ kesintisinde donabilir. Overlay'ler oyunun önemli arayüzünü kapatmayacak şekilde yerleştirilmeli, yazı tipi yüksek kontrastlı olmalıdır.`,
            `A good stream layout should be readable and simple. Three scenes are enough to start: game (fullscreen capture), talking/camera (webcam and overlay) and break screen. Browser Sources can add chat boxes, labels or alerts; because they load HTML from the internet they can freeze during network outages. Overlays should not cover important game UI, and text should have high contrast.`
          ),
          table(
            ["Öğe", "Amaç", "Öneri", "Risk"],
            ["Element", "Purpose", "Recommendation", "Risk"],
            [
              ["Oyun sahnesi", "Ana içerik", "Tam ekran, 60 FPS", "Aşırı overlay dikkat dağıtır"],
              ["Kamera", "Yüz ve tepki", "Küçük ve kenarda", "Arka planı kontrol edin"],
              ["Sohbet", "Etkileşim", "Yarı saydam, okunur", "Küfür/kişisel veri görünebilir"],
              ["Uyarılar", "Etkileşim", "Kısa süreli", "Ses ve görsel spam"],
              ["Mola sahnesi", "Yayın kesintisi", "Sade ekran ve müzik", "Telifli müzik kullanmayın"],
              ["Sayaç/hedef", "Bağış hedefi", "Net ve güncel", "Yanlış bilgi güven kaybı"]
            ],
            [
              ["Game scene", "Main content", "Fullscreen, 60 FPS", "Too many overlays distract"],
              ["Camera", "Face and reaction", "Small and in a corner", "Check your background"],
              ["Chat", "Engagement", "Semi-transparent, readable", "Profanity/personal data may show"],
              ["Alerts", "Engagement", "Short-lived", "Audio and visual spam"],
              ["Break scene", "Stream break", "Clean screen and music", "Do not use copyrighted music"],
              ["Counter/goal", "Donation goal", "Clear and current", "Wrong info loses trust"]
            ]
          ),
          p(
            `Yayın gizliliği en sık gözden kaçan konudur. Masaüstü yakalarken bildirimler, e-posta sekmeleri, tarayıcı geçmişi, parola yöneticisi, Discord bildirimleri ve kişisel dosyalar ekrana gelebilir. Oyun yakalaması veya ayrı bir kullanıcı hesabı kullanın; bildirimleri "Rahatsız Etmeyin" moduna alın ve yayın öncesi ekranı kontrol edin. Yayın anahtarı, telefon numarası, adres ve gerçek isim gibi bilgileri göstermeyin; küçük çocuklar veya tanımadığınız kişilerle sesli sohbet ederken ekran paylaşımına dikkat edin.`,
            `Stream privacy is the most commonly overlooked issue. Capturing the desktop can expose notifications, email tabs, browser history, password manager, Discord notifications and personal files. Use Game Capture or a separate user account; set notifications to Do Not Disturb and check the screen before going live. Do not show your stream key, phone number, address or real name; be careful with screen sharing when voice chatting with minors or strangers.`
          ),
          code(
            "Yayın öncesi çevre temizliği",
            "Pre-broadcast environment cleanup",
            `# Linux: check running apps and notifications
ps -eo comm,%cpu --sort=-%cpu | head -n 15
# Check network upload consumers before going live
ss -tunp | head -n 20
# Close browser profiles and messaging apps
pkill -f firefox 2>/dev/null
pkill -f discord 2>/dev/null
# Confirm disk space for recording
df -h /mnt/recordings
# Windows PowerShell: check processes using significant CPU
Get-Process | Sort-Object CPU -Descending | Select-Object -First 10 Name,CPU`,
            "Yayın öncesi gereksiz tarayıcı profillerini, mesajlaşma uygulamalarını ve arka plan güncellemelerini kapatmak hem gizliliği hem de performansı korur. Oyun kaynağı kullanıyorsanız masaüstü yakalama ihtiyacı azalır. Bildirimleri kapatmak yayın sırasında özel bilgilerin ekrana düşmesini engeller.",
            "Closing unnecessary browser profiles, messaging apps and background updates before streaming protects both privacy and performance. Using a game source reduces the need for desktop capture. Turning off notifications prevents private information from appearing on screen during the broadcast."
          )
        ]
      ),
      section(
        "linux-specific",
        "terminal",
        "Linux ve Wayland notları: PipeWire, Flatpak ve hızlandırma",
        "Linux and Wayland notes: PipeWire, Flatpak and acceleration",
        [
          p(
            `Linux'ta OBS deneyimi oturum türüne ve kurulum biçimine göre değişir. X11 oturumlarında ekran yakalama olgunlaşmıştır; Wayland'da PipeWire ve xdg-desktop-portal üzerinden çalışır ve her oyun penceresi seçilemeyebilir. Flatpak sürümü güncel OBS'yi ve bağımlılıklarını getirir; ancak ekran yakalama portalı, mikrofon ve kamera erişimi için Flatseal'den izinleri kontrol etmek gerekir. NVIDIA kartlarda NVENC, AMD kartlarda VAAPI/AMF (OBS sürümüne bağlı), Intel'de QSV/VAAPI kullanılabilir.`,
            `The OBS experience on Linux depends on session type and installation method. Screen capture is mature on X11 sessions; on Wayland it runs through PipeWire and xdg-desktop-portal and not every game window may be selectable. The Flatpak build brings current OBS and its dependencies; however portal screen capture, microphone and camera access require checking permissions in Flatseal. NVIDIA cards can use NVENC, AMD cards VAAPI/AMF (depending on OBS version) and Intel QSV/VAAPI.`
          ),
          bulletList([
            ["Wayland'da oyunu pencereli/borderless çalıştırın ve OBS'de PipeWire Screen seçin.", "On Wayland run the game windowed/borderless and choose PipeWire Screen in OBS."],
            ["Gamescope kullanıyorsanız oyun penceresini kaynak olarak seçin; tam ekran Gamescope oturumunda yakalama sınırlı olabilir.", "If using Gamescope select the game window as the source; capture may be limited in a fullscreen Gamescope session."],
            ["Flatpak izinleri için Flatseal veya flatpak info --show-permissions komutunu kullanın.", "For Flatpak permissions use Flatseal or the flatpak info --show-permissions command."],
            ["VAAPI için vainfo, NVENC için nvidia-smi ve OBS loglarını kontrol edin.", "Check vainfo for VAAPI, nvidia-smi for NVENC and the OBS logs."],
            ["Steam Deck'te masaüstü modunda OBS çalışır; el konsolu performansı için 720p/60 veya 900p hedefleyin.", "OBS runs in desktop mode on Steam Deck; target 720p/60 or 900p for handheld performance."]
          ]),
          code(
            "Linux'ta OBS donanım ve izin kontrolü",
            "OBS hardware and permission checks on Linux",
            `# OBS version and Flatpak permissions
obs --version
flatpak info --show-permissions com.obsproject.Studio 2>/dev/null
# Check VAAPI and NVIDIA encoders
vainfo 2>/dev/null | grep -E 'VAProfile|Driver version' | head -n 15
nvidia-smi --query-gpu=name,driver_version,encoder.stats.sessionCount --format=csv 2>/dev/null
# PipeWire and portal versions
pipewire --version
dpkg -l | grep -E 'xdg-desktop-portal|pipewire' | head -n 20
# Check OBS logs for encoder selection
grep -i -E 'encoder|vaapi|nvenc|amf|pipewire|error' ~/.config/obs-studio/logs/*.txt | tail -n 40`,
            "Flatpak izinleri ekran yakalama, ses ve kamera erişimini sınırlayabilir. OBS loglarında hangi kodlayıcının seçildiğini ve hata olup olmadığını görebilirsiniz. VAAPI sürücüsü eksikse veya GPU desteklemiyorsa OBS yazılım kodlayıcıya düşer ve oyun FPS'si düşer. NVIDIA'da encoder.stats.sessionCount sorgusu sürücünün NVENC oturumlarını raporlayıp raporlamadığını gösterir.",
            "Flatpak permissions can restrict screen capture, audio and camera access. In OBS logs you can see which encoder was selected and whether there are errors. If the VAAPI driver is missing or unsupported, OBS falls back to software encoding and game FPS drops. On NVIDIA the encoder.stats.sessionCount query shows whether the driver reports NVENC sessions."
          )
        ]
      ),
      section(
        "performance",
        "zap",
        "Performans: kodlama yükü ve oyun FPS'si",
        "Performance: encoding load and game FPS",
        [
          p(
            `Kayıt veya yayın sırasında oyun FPS'sindeki düşüşün kaynağı genellikle kodlayıcı türü, çözünürlük ve kare hızıdır. CPU tabanlı x264 1080p60'da birkaç çekirdeği yoğun kullanır; donanım kodlayıcılar bu yükü GPU'daki ayrı birime taşır. Yine de aynı GPU'da oyun ve kodlama aynı anda çalıştığı için özellikle yüksek FPS'lerde küçük bir düşüş olabilir. Oyunu 60 FPS'e sınırlamak, kodlamaya daha fazla kaynak bırakır ve kare süresi tutarlılığını artırır.`,
            `The drop in game FPS during recording or streaming usually comes from encoder type, resolution and frame rate. CPU-based x264 at 1080p60 heavily uses several cores; hardware encoders move that load to a separate unit on the GPU. Even so, because the game and encoder share the same GPU, there can be a small drop especially at high FPS. Capping the game at 60 FPS leaves more resources for encoding and improves frame time consistency.`
          ),
          table(
            ["Ayar", "Oyun FPS'sine etkisi", "Kalite etkisi", "Öneri"],
            ["Setting", "Impact on game FPS", "Impact on quality", "Recommendation"],
            [
              ["Donanım kodlayıcı", "Çok düşük", "Yüksek (yeni nesil)", "İlk tercih"],
              ["x264 CPU", "Yüksek", "Yüksek", "Güçlü CPU'da fast/medium"],
              ["1080p60 → 720p60", "Düşer", "Düşer", "Zayıf donanımda kullanın"],
              ["Kayıt çözünürlüğünü düşürmek", "Düşer", "Düşer", "Yerine bit hızı/kalite ayarı"],
              ["Oyunu 60 FPS'e sınırlamak", "Düşer (yük azalır)", "Fark etmez", "Kayıt/yayın için kararlılık"],
              ["İkinci disk", "Neredeyse yok", "Yok", "Kayıtları ayrı diske yazın"],
              ["Dual PC + capture card", "Sıfıra yakın", "Yüksek", "Bütçe varsa en iyi"]
            ],
            [
              ["Hardware encoder", "Very low", "High (newer generations)", "First choice"],
              ["x264 CPU", "High", "High", "fast/medium on a strong CPU"],
              ["1080p60 → 720p60", "Lower", "Lower", "Use on weak hardware"],
              ["Lower recording resolution", "Lower", "Lower", "Prefer bitrate/quality tuning"],
              ["Cap game to 60 FPS", "Lower (less load)", "No change", "Stability for recording/streaming"],
              ["Second disk", "Almost none", "None", "Write recordings to a separate disk"],
              ["Dual PC + capture card", "Near zero", "High", "Best if budget allows"]
            ]
          ),
          code(
            "OBS performans günlüğünü inceleme",
            "Inspecting the OBS performance log",
            `# Find the latest OBS log
ls -t ~/.config/obs-studio/logs/ | head -n 3
# Show encoder and dropped frame lines
grep -i -E 'encoder|dropped|lagged|render|fps|bitrate' ~/.config/obs-studio/logs/$(ls -t ~/.config/obs-studio/logs/ | head -n 1) | tail -n 50
# Check system load while recording
top -b -n1 | head -n 15
nvidia-smi --query-gpu=utilization.gpu,utilization.encoder,temperature.gpu,power.draw --format=csv
# Check for thermal throttling
sensors 2>/dev/null | grep -E 'Package|Tctl|Core|GPU' | head -n 20`,
            "OBS loglarında 'dropped frames' ağ veya render kaynaklı olabilir; hangi tür olduğunu satırın bağlamından anlarsınız. utilization.encoder değeri NVENC biriminin ne kadar kullanıldığını gösterir. Sıcaklık ve güç limitleri kodlayıcının performansını etkiler; termal throttle varsa fan hızı veya oda sıcaklığı sorun olabilir.",
            "In OBS logs, dropped frames may be network or render related; the line context tells you which. The utilization.encoder value shows how much the NVENC unit is used. Temperature and power limits affect encoder performance; if there is thermal throttling, fan speed or room temperature may be the issue."
          ),
          callout(
            "info",
            "Dual PC kurulumu gecikmeyi ve yükü ayırır",
            "A dual-PC setup separates load and latency",
            "İkinci bir bilgisayar ve yakalama kartı (HDMI) oyun bilgisayarındaki kodlama yükünü sıfıra yakın indirir. Ancak sesi ve videoyu senkronlamak için ek ayar gerekir; kulaklık sesini oyun PC'sinden, yayın sesini yayın PC'sinden almak tipik bir çözümdür.",
            "A second PC and capture card (HDMI) reduce encoding load on the gaming PC to near zero. However audio and video synchronisation needs extra setup; taking headphone audio from the gaming PC and stream audio from the streaming PC is a typical solution."
          )
        ]
      ),
      section(
        "troubleshooting",
        "alert-circle",
        "Sorun giderme: siyah ekran, takılma, ses sorunları",
        "Troubleshooting: black screen, stutter and audio issues",
        [
          p(
            `Kayıt ve yayın sorunlarında önce OBS loglarını, ardından sistem kaynaklarını ve ağ bağlantısını inceleyin. Siyah ekran sorunları genellikle kaynak seçimi, grafik API'si veya izinlerle ilgilidir; takılmalar disk, kodlayıcı veya güç limitinden; ses sorunları ise yanlış cihaz seçimi, filtre ayarı veya örnekleme hızı uyuşmazlığından kaynaklanır.`,
            `For recording and streaming issues inspect OBS logs first, then system resources and the network connection. Black screen problems usually relate to source selection, graphics API or permissions; stutter to disk, encoder or power limits; audio problems to the wrong device, filter settings or sample rate mismatch.`
          ),
          table(
            ["Belirti", "Olası neden", "Çözüm"],
            ["Symptom", "Likely cause", "Fix"],
            [
              ["Siyah ekran (Game Capture)", "API uyumsuzluğu, yönetici farkı", "Pencere modu, Display Capture, aynı yetki"],
              ["Kaynak listede yok (Wayland)", "Portal servisi çalışmıyor", "xdg-desktop-portal ve backend'i başlatın"],
              ["Dropped frames (Network)", "Yükleme yetersiz", "Bit hızını düşürün, kabloya geçin"],
              ["Encoder Overloaded", "Ön ayar/çözünürlük yüksek", "Daha hızlı ön ayar, donanım kodlayıcı"],
              ["Kayıt takılıyor", "Disk yavaş veya dolu", "Ayrı SSD, alan kontrolü, parçalı kayıt"],
              ["Mikrofon yok", "Yanlış cihaz veya mute", "Ses ayarı, wpctl/pactl, OBS kaynağı"],
              ["Yankı", "Hoparlörden mikrofon yakalıyor", "Kulaklık, noise gate, echo cancellation"],
              ["Ses görüntüden önde/geride", "Örnekleme/senkron", "48 kHz, sync offset, kaynakları test et"],
              ["Yayın donuyor", "Browser source/ağ", "Yerel kaynak, düşük bit hızı"],
              ["Oyun FPS düşük", "CPU kodlama", "NVENC/AMF/VAAPI, çözünürlük düşür"]
            ],
            [
              ["Black screen (Game Capture)", "API mismatch, privilege difference", "Windowed mode, Display Capture, same privilege"],
              ["Source missing (Wayland)", "Portal service not running", "Start xdg-desktop-portal and backend"],
              ["Dropped frames (Network)", "Insufficient upload", "Lower bitrate, use Ethernet"],
              ["Encoder Overloaded", "Preset/resolution too high", "Faster preset, hardware encoder"],
              ["Recording stutters", "Slow or full disk", "Separate SSD, check space, split recording"],
              ["No microphone", "Wrong device or muted", "Audio settings, wpctl/pactl, OBS source"],
              ["Echo", "Speaker leaking into mic", "Headphones, noise gate, echo cancellation"],
              ["Audio ahead/behind video", "Sample rate/sync", "48 kHz, sync offset, test sources"],
              ["Stream freezes", "Browser source/network", "Local sources, lower bitrate"],
              ["Low game FPS", "CPU encoding", "NVENC/AMF/VAAPI, lower resolution"]
            ]
          ),
          code(
            "Tanılama komutları",
            "Diagnostic commands",
            `# Linux: OBS logs and system logs
ls -t ~/.config/obs-studio/logs/ | head -n 3
tail -n 120 ~/.config/obs-studio/logs/$(ls -t ~/.config/obs-studio/logs/ | head -n 1)
journalctl -b -p err --no-pager | grep -i -E 'obs|pipewire|nvidia|amdgpu' | tail -n 30
# Check recording file integrity
ffprobe -v error -show_entries format=duration,size -show_entries stream=codec_name,width,height -of default=nw=1 recording.mkv
# Check audio devices and defaults
wpctl status
pactl info | grep -E 'Default Sink|Default Source|Server Name'
# Disk and CPU load
df -h
uptime`,
            "OBS log dosyasının son satırları hangi kaynağın veya kodlayıcının hata verdiğini gösterir. ffprobe kayıt dosyasının sağlam olup olmadığını kontrol eder. wpctl ve pactl ses cihazlarını doğrular; yanlış varsayılan cihaz seçiliyse OBS eski cihazı kullanıyor olabilir. Sistem günlüğü sürücü veya PipeWire hatalarını gösterir.",
            "The tail of the OBS log file shows which source or encoder failed. ffprobe checks whether the recording file is intact. wpctl and pactl verify audio devices; if the wrong default device is selected OBS may still be using the old device. The system log shows driver or PipeWire errors."
          )
        ]
      ),
      section(
        "publishing",
        "arrow-up-right",
        "Kaydı yayınlamak: düzenleme, başlık ve telif",
        "Publishing a recording: editing, titles and copyright",
        [
          p(
            `Kayıt bittikten sonra ham dosyayı doğrudan yüklemek yerine kısa bir düzenleme yapmak izlenme oranını artırır: gereksiz başlangıçları kesin, önemli anları öne çıkarın, ses seviyelerini dengeleyin ve yüksek çözünürlüklü bir kapak görseli kullanın. YouTube'da bölümler (chapters) eklemek, açıklamada zaman damgaları paylaşmak ve doğru başlık/etiket kullanmak keşfedilebilirliği artırır. Yayıncılıkta telif kuralları önemlidir: oyun müzikleri, arka plan müziği ve film klipleri DMA/Copyright Content ID tarafından işaretlenebilir; platformun telif politikasını ve oyunun yayın izinlerini kontrol edin.`,
            `Rather than uploading the raw file directly, a short edit improves watch time: cut unnecessary intros, highlight key moments, balance audio levels and use a high-resolution thumbnail. On YouTube adding chapters, sharing timestamps in the description and using accurate titles/tags improve discoverability. Copyright matters in broadcasting: game music, background music and film clips can be flagged by DMCA/Content ID; check the platform's copyright policy and the game's streaming permissions.`
          ),
          bulletList([
            ["Ham kaydı saklayın; düzenleme için ayrı bir kopya üzerinde çalışın.", "Keep the raw recording; edit on a separate copy."],
            ["Yayın öncesi oyunun ve müziğin yayın izinlerini kontrol edin.", "Check the game's and music's streaming permissions before broadcasting."],
            ["Kişisel bilgileri, sohbet mesajlarını ve bildirimleri kırpın.", "Crop personal information, chat messages and notifications."],
            ["Yayın sonrası VOD'ları ve klipleri gözden geçirip gizli bilgileri kaldırın.", "Review VODs and clips after the stream and remove private information."]
          ]),
          callout(
            "warn",
            "Yayın sonrası da gizlilik devam eder",
            "Privacy continues after the stream",
            "Canlı yayında gösterilen bir bilgi kayıtta ve VOD'da kalır. Yayın öncesi ekranı temizlemek, yayın sonrası kaydı gözden geçirmekten çok daha kolaydır. Özellikle adres, telefon ve hesap bilgilerini asla göstermeyin.",
            "Anything shown in a live stream remains in the recording and VOD. Cleaning the screen before going live is much easier than reviewing the recording afterwards. Never show addresses, phone numbers or account details."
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
            ["OBS Studio'yu kurdum ve sürümünü doğruladım", "I installed OBS Studio and verified its version"],
            ["Ekran yakalama kaynağını test ettim ve 30 saniyelik kaydı oynattım", "I tested the screen capture source and played back a 30-second recording"],
            ["Oyun için Game Capture, Wayland için PipeWire Screen seçtim", "I chose Game Capture for Windows and PipeWire Screen for Wayland"],
            ["Donanım kodlayıcımı (NVENC/AMF/QSV/VAAPI) seçtim", "I selected my hardware encoder (NVENC/AMF/QSV/VAAPI)"],
            ["Yerel kayıt için MKV formatını ve ayrı kayıt diskini ayarladım", "I set MKV format and a separate recording disk for local recording"],
            ["Mikrofona gürültü bastırma, kapı, kompresör ve limiter ekledim", "I added noise suppression, gate, compressor and limiter to the microphone"],
            ["Oyun, mikrofon ve sohbet sesini ayrı kaynaklar olarak yönettim", "I managed game, microphone and chat audio as separate sources"],
            ["Yayın bit hızını yükleme hızımın %60-70'i olarak ayarladım", "I set the stream bitrate to 60-70% of my upload speed"],
            ["Yayın anahtarını gizli tuttum ve iki adımlı doğrulamayı açtım", "I kept the stream key secret and enabled two-factor authentication"],
            ["Sahne düzenini ve gizlilik temizliğini yayın öncesi kontrol ettim", "I checked scene layout and privacy cleanup before going live"],
            ["OBS loglarında dropped frame veya encoder hatası olmadığını doğruladım", "I verified the OBS logs show no dropped frames or encoder errors"],
            ["Kayıt sonrası remux ve sıkıştırma adımlarını öğrendim", "I learned the remux and compression steps after recording"]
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
            `Aşağıdaki iki ana video konuyu iki dilde ele alır: ilki İngilizce olarak OBS Studio'yu sıfırdan kurup yayın ve kayıt için kullanmayı öğretir; ikincisi Türkçe olarak OBS Studio'nun indirme, kurulum ve temel ayarlarını gösterir. Ek videolar İngilizce olarak kayıt için en iyi OBS ayarlarını, Türkçe olarak OBS ile oyun kaydı almayı anlatır.`,
            `The two main videos cover the topic in two languages: the first teaches OBS Studio from scratch for streaming and recording in English; the second shows OBS Studio download, installation and basic settings in Turkish. The extras cover the best OBS recording settings in English and recording gameplay with OBS in Turkish.`
          ),
          videos("", "", "", "", [
            video(
              "B4vV28a8mPM",
              "How to Use OBS Studio - Complete OBS Tutorial for Beginners (2026!)",
              "How to Use OBS Studio - Complete OBS Tutorial for Beginners (2026!)",
              "Justin Brown - Primal Video (İngilizce)",
              "Justin Brown - Primal Video (English)",
              "OBS Studio'yu sıfırdan kurmayı, sahne ve kaynak eklemeyi, kayıt ve yayın ayarlarını başlangıç seviyesinde anlatır.",
              "Teaches installing OBS Studio from scratch, adding scenes and sources and configuring recording and streaming for beginners."
            ),
            video(
              "178dnkWSZKw",
              "OBS Studio Nasıl Kullanılır? (İndirme, Kurulum & Ayarlar)",
              "OBS Studio Nasıl Kullanılır? (İndirme, Kurulum & Ayarlar)",
              "TechWorm (Türkçe)",
              "TechWorm (Turkish)",
              "OBS Studio'nun indirme, kurulum ve temel ayarlarını Türkçe olarak adım adım gösterir.",
              "Shows OBS Studio download, installation and basic settings step by step in Turkish."
            )
          ]),
          videos(
            "Ek videolar",
            "Extra videos",
            `İki ek kaynak: ilki İngilizce olarak kayıt için OBS ayarlarını ve kodlayıcı seçimini gösterir; ikincisi Türkçe olarak OBS Studio ile oyun kaydı almayı anlatır.`,
            `Two extras: the first shows OBS settings and encoder selection for recording in English; the second explains recording gameplay with OBS Studio in Turkish.`,
            [
              video(
                "qBVqk7lE1zE",
                "Best OBS Settings For Recording | For Beginners | 2025 Edition",
                "Best OBS Settings For Recording | For Beginners | 2025 Edition",
                "Tech Grant (İngilizce)",
                "Tech Grant (English)",
                "Yerel kayıt için çözünürlük, kare hızı, kodlayıcı ve kalite ayarlarının nasıl seçileceğini gösterir.",
                "Shows how to choose resolution, frame rate, encoder and quality settings for local recording."
              ),
              video(
                "RIxeyNnd5n4",
                "OBS STUDİO OYUN KAYDI NASIL ALINIR? OBS OYUN VİDEOSU ÇEKME",
                "OBS STUDİO OYUN KAYDI NASIL ALINIR? OBS OYUN VİDEOSU ÇEKME",
                "Alternator Web (Türkçe)",
                "Alternator Web (Turkish)",
                "OBS Studio ile kaliteli oyun kaydı almak için ayarları ve adımları Türkçe olarak gösterir.",
                "Shows the settings and steps for recording gameplay with OBS Studio in Turkish."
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
            `Aşağıdaki sekiz resmî kaynak OBS Studio, yayın platformları, PipeWire, FFmpeg ve donanım kodlama konusunda birincil başvuru noktalarıdır. Platform kuralları ve bit hızı önerileri zamanla değişebilir; yayından önce güncel belgeleri kontrol edin.`,
            `The eight official resources below are primary references for OBS Studio, streaming platforms, PipeWire, FFmpeg and hardware encoding. Platform rules and bitrate recommendations change over time; check the current documentation before going live.`
          ),
          links("", "", [
            ext("https://obsproject.com/", "OBS Studio", "OBS Studio indirme, sürüm notları ve topluluk bağlantıları için resmî site.", "Official site for OBS Studio downloads, release notes and community links."),
            ext("https://obsproject.com/kb/", "OBS Knowledge Base", "Kaynak ayarları, kodlayıcılar, ses filtreleri ve sorun giderme için resmî bilgi tabanı.", "Official knowledge base for source settings, encoders, audio filters and troubleshooting."),
            ext("https://github.com/obsproject/obs-studio", "OBS Studio GitHub", "Kaynak kodu, sorun takibi, wiki ve geliştirme belgeleri.", "Source code, issue tracker, wiki and development documentation."),
            ext("https://www.twitch.tv/creatorcamp/en/learn-the-basics/", "Twitch Creator Camp", "Yayıncılık temelleri, teknik gereksinimler ve topluluk kuralları hakkında resmî eğitim.", "Official training on broadcasting basics, technical requirements and community rules."),
            ext("https://support.google.com/youtube/answer/9228390", "YouTube Live Streaming Help", "YouTube'da canlı yayın açma, kodlayıcı ayarları ve bit hızı önerileri.", "Going live on YouTube, encoder settings and bitrate recommendations."),
            ext("https://pipewire.org/", "PipeWire", "Linux'ta ses ve ekran yakalama altyapısı; Wayland ekran paylaşımı hakkında belgeler.", "Audio and screen capture infrastructure on Linux; documentation on Wayland screen sharing."),
            ext("https://ffmpeg.org/documentation.html", "FFmpeg Documentation", "Remux, dönüştürme, kodlayıcı seçenekleri ve medya analizi için kapsamlı belgeler.", "Comprehensive documentation for remuxing, transcoding, encoder options and media analysis."),
            ext("https://developer.nvidia.com/video-encode-and-decode-gpu-support-matrix-new", "NVIDIA Video Encode Support Matrix", "NVENC/NVDEC desteklenen GPU'lar ve codec yetenekleri matrisi.", "Matrix of GPUs and codec capabilities supported by NVENC/NVDEC.")
          ])
        ]
      )
    ]
  };

  LP.data.addArticles([guideRecording]);
})();
