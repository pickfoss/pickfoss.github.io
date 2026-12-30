window.LP = window.LP || {};

LP.data.addUseCases([
  {
    id: "gamer",
    icon: "gamepad-2",
    tone: "teal",
    group: "creative",
    readMinutes: 60,
    title: { tr: "Oyuncular", en: "Gamers" },
    subtitle: { tr: "Steam, Proton, emülatörler ve performans ayarları", en: "Steam, Proton, emulators, and performance tuning" },
    summary: { tr: "Steam ve Proton, Heroic, Lutris, MangoHud, GameScope ve emülatörlerle Linux oyun kurulumu ve performans paketi.", en: "A Linux gaming setup and performance pack with Steam and Proton, Heroic, Lutris, MangoHud, GameScope, and emulators." },
    overview: {
      tr: [
        "Linux'ta oyun artık niş bir uğraş değil: Steam Proton binlerce Windows oyununu çalıştırıyor, Heroic Epic ve GOG kütüphanelerini açıyor, Lutris eski ve özel kurulumları yönetiyor. Ancak anti-cheat kullanan çok oyunculu oyunlar, NVIDIA sürücü farkları ve HDR/VRR gibi özellikler oyun bazında değişebilir.",
        "Bu paket; donanım ve sürücü doğrulaması, Steam Play/Proton sürümü seçimi, performans katmanlarıyla FPS ve gecikme ölçümü, emülatör kurulumu ve oyun kaydı/yayını için temel araçları kapsar. Oynamak istediğiniz oyunun ProtonDB ve anti-cheat durumunu satın almadan önce kontrol edin."
      ],
      en: [
        "Gaming on Linux is no longer niche: Steam Proton runs thousands of Windows titles, Heroic opens Epic and GOG libraries, and Lutris manages older and custom installs. But competitive games with anti-cheat, NVIDIA driver differences, and features like HDR/VRR can vary by title.",
        "This pack covers hardware and driver verification, choosing Steam Play/Proton versions, measuring FPS and latency with performance layers, setting up emulators, and basic tools for game recording and streaming. Check ProtonDB and anti-cheat status before buying a game you want to play."
      ]
    },
    outcomes: {
      tr: ["Steam, Epic ve GOG oyunlarını Linux'ta çalıştırmak", "FPS, kare süresi ve gecikmeyi ölçüp iyileştirmek", "Klasik ve retro oyunları emülatörlerle oynamak"],
      en: ["Run Steam, Epic, and GOG games on Linux", "Measure and improve FPS, frame time, and latency", "Play classic and retro games with emulators"]
    },
    distros: [
      { id: "bazzite", reason: { tr: "Oyun için hazır sürücüler, Game Mode ve Steam kurulumuyla konsol benzeri deneyim sunar; değiştirilemez kök güvenlik sağlar.", en: "Delivers a console-like experience with gaming-ready drivers, Game Mode, and Steam; an immutable root improves safety." } },
      { id: "cachyos", reason: { tr: "Performans odaklı çekirdek, güncel sürücüler ve oyun paketleriyle masaüstünde yüksek FPS arayanlara uygun.", en: "Suited to desktop users chasing high FPS with a performance-tuned kernel, current drivers, and gaming packages." } },
      { id: "nobara", reason: { tr: "Fedora tabanlı, oyun ve içerik üretimi için codec ve sürücü yamalarıyla hazır gelen dağıtım.", en: "A Fedora-based distro shipped with codec and driver patches for gaming and content creation." } }
    ],
    apps: [
      { id: "steam", role: { tr: "Steam kütüphanesini, Proton uyumluluk katmanını ve arkadaş/başarımları yönetmek için.", en: "Manage the Steam library, Proton compatibility layer, friends, and achievements." } },
      { id: "heroic", role: { tr: "Epic Games, GOG ve Amazon oyunlarını açık kaynak istemciyle çalıştırmak için.", en: "Run Epic Games, GOG, and Amazon games with an open-source client." } },
      { id: "lutris", role: { tr: "Windows oyunları, eski oyunlar ve özel kurulum betiklerini tek yerden yönetmek için.", en: "Manage Windows games, older titles, and custom install scripts in one place." } },
      { id: "bottles", role: { tr: "Ayrı Windows önekleri kurup her oyun veya uygulama için bağımlılıkları izole etmek için.", en: "Create separate Windows prefixes and isolate dependencies per game or app." } },
      { id: "mangohud", role: { tr: "Oyun içinde FPS, GPU/CPU sıcaklık ve kare süresi katmanını göstermek için.", en: "Show an in-game FPS, GPU/CPU temperature, and frame-time overlay." } },
      { id: "gamemode", role: { tr: "Oyun sırasında işlemci ve GPU güç profilini performansa ayarlamak için.", en: "Switch CPU and GPU power profiles to performance while gaming." } },
      { id: "retroarch", role: { tr: "Retro konsol emülatörlerini tek arayüzde toplamak için.", en: "Collect retro console emulators under one interface." } },
      { id: "prism-launcher", role: { tr: "Minecraft için çoklu hesap ve mod yönetimi sağlamak için.", en: "Multi-account and mod management for Minecraft." } }
    ],
    extras: [
      { id: "protontricks", role: { tr: "Proton öneklerinde Windows bağımlılıklarını ve kayıt defteri ayarlarını düzeltmek için." } },
      { id: "vkbasalt", role: { tr: "Oyunlarda hafif görsel iyileştirme katmanları uygulamak için." } },
      { id: "goverlay", role: { tr: "MangoHud ayarlarını grafik arayüzle düzenlemek için." } }
    ],
    steps: [
      { title: { tr: "Donanım ve sürücü kontrolü", en: "Hardware and driver check" }, text: { tr: "GPU modelinize uygun sürücüyü kurun (NVIDIA proprietary veya Mesa/Vulkan), Vulkan desteğini doğrulayın ve oyun diskinin yeterli alanını kontrol edin.", en: "Install the right driver for your GPU (NVIDIA proprietary or Mesa/Vulkan), verify Vulkan support, and check free space on the game disk." } },
      { title: { tr: "Oyun uyumluluğunu araştırın", en: "Research game compatibility" }, text: { tr: "Steam mağazasından önce ProtonDB'de oyunun raporuna bakın; anti-cheat kullanan oyunlarda oyunun resmî Linux desteğini kontrol edin.", en: "Check the game's reports on ProtonDB before visiting the store; for anti-cheat titles, check official Linux support." } },
      { title: { tr: "Proton ve performans araçlarını ayarlayın", en: "Configure Proton and performance tools" }, text: { tr: "Steam'de uygun Proton sürümünü seçin, MangoHud ve GameMode'u test edin; ilk açılışta gölgelendirici önbellek oluştuğu için kısa takılmalar olabileceğini unutmayın.", en: "Select an appropriate Proton version in Steam and test MangoHud and GameMode; expect brief stutters on first launch while shader caches build." } },
      { title: { tr: "Emülatör ve kütüphane düzeni", en: "Emulator and library setup" }, text: { tr: "RetroArch çekirdeklerini ve oyun ROM'larını yasal kaynaklardan kurun; oyun dosyalarını ayrı diskte düzenli klasörlerde tutun.", en: "Install RetroArch cores and game ROMs from legal sources; keep game files in tidy folders on a separate disk." } },
      { title: { tr: "Gecikme ve ağ optimizasyonu", en: "Latency and network tuning" }, text: { tr: "Çevrimiçi oyunlarda VRR/G-Sync uyumluluğunu, V-Sync ayarını ve kablolu bağlantıyı test edin; yönlendirici QoS ayarlarını gözden geçirin.", en: "Test VRR/G-Sync compatibility, V-Sync settings, and wired connections for online play; review router QoS settings." } },
      { title: { tr: "Kayıt ve yedekleme", en: "Saves and backups" }, text: { tr: "Steam Cloud dışı oyun kayıtlarını ve mod klasörlerini düzenli yedekleyin; oyun öncesi sistem anlık görüntüsü almayı alışkanlık yapın.", en: "Regularly back up non-Steam Cloud saves and mod folders; get into the habit of taking a system snapshot before gaming changes." } }
    ],
    commands: [
      { label: { tr: "Ubuntu / Fedora", en: "Ubuntu / Fedora" }, cmd: "flatpak install flathub com.valvesoftware.Steam com.heroicgameslauncher.hgl net.lutris.Lutris", note: { tr: "Steam, Heroic ve Lutris kurulumu.", en: "Installs Steam, Heroic, and Lutris." } },
      { label: { tr: "Performans katmanı", en: "Performance overlay" }, cmd: "mangohud %command%", note: { tr: "Steam başlatma seçeneklerine eklenir.", en: "Add to Steam launch options." } },
      { label: { tr: "Vulkan kontrolü", en: "Vulkan check" }, cmd: "vulkaninfo --summary", note: { tr: "Vulkan sürücü ve aygıt bilgisini gösterir.", en: "Shows Vulkan driver and device info." } }
    ],
    checklist: {
      tr: ["GPU sürücüsü ve Vulkan doğrulandı", "Oyun uyumluluğu ve anti-cheat durumu araştırıldı", "Proton ve performans katmanı test edildi", "Kayıtlar yedeklendi", "Emülatör ve oyun dosyaları yasal kaynaktan kuruldu"],
      en: ["GPU driver and Vulkan verified", "Game compatibility and anti-cheat status checked", "Proton and performance layer tested", "Saves backed up", "Emulator and game files sourced legally"]
    },
    pitfalls: {
      tr: ["Anti-cheat korumalı oyunların Linux'ta çalışacağını varsaymak hayal kırıklığı yaratır.", "Eski NVIDIA sürücüsüyle Proton oyunları başlatmak siyah ekran veya çökmeye yol açar.", "Gölgelendirici önbelleği oluşmadan performansı yargılamak yanıltıcıdır."],
      en: ["Assuming anti-cheat games will run on Linux leads to disappointment.", "Launching Proton games on an old NVIDIA driver causes black screens or crashes.", "Judging performance before shader caches build is misleading."]
    },
    articles: ["linux-gaming-guide", "windows-games-on-linux", "linux-game-console", "in-game-graphics-performance-optimization-guide", "network-latency-online-gaming-optimization-guide", "game-recording-and-live-streaming-guide"],
    categories: ["gaming", "multimedia", "system"],
    related: ["youtuber", "lowspec", "workstation"]
  },
  {
    id: "music",
    icon: "music",
    tone: "amber",
    group: "creative",
    readMinutes: 57,
    title: { tr: "Müzisyenler ve Ses Üreticileri", en: "Musicians & Audio Producers" },
    subtitle: { tr: "DAW, MIDI, gitar, mix ve düşük gecikmeli ses", en: "DAW, MIDI, guitar, mixing, and low-latency audio" },
    summary: { tr: "Ardour, LMMS, MuseScore, PipeWire ve JACK araçlarıyla kayıt, düzenleme, mix ve canlı performans paketi.", en: "A recording, editing, mixing, and live performance pack with Ardour, LMMS, MuseScore, PipeWire, and JACK tools." },
    overview: {
      tr: [
        "Ses üretiminde en kritik konu gecikme ve kararlılıktır. Ses arayüzü sürücüsü, buffer boyutu, CPU kesintileri ve eklenti uyumluluğu doğrudan kayıt kalitesini etkiler. Linux'ta PipeWire artık JACK ve PulseAudio rollerini büyük ölçüde birleştirir; buna rağmen profesyonel ses kartlarının sınıf uyumlu (class-compliant) olup olmadığını kontrol etmek gerekir.",
        "Bu paket; düşük gecikmeli ses sunucusu ayarı, DAW ve MIDI kurulumu, gitar ve klavye girişleri, notasyon, mix ve mastering araçları ile yayın/kayıt testlerini kapsar. Eklenti lisanslarınızı ve eski proje dosyalarınızı geçişten önce yedekleyin; ticari eklentilere bağımlıysanız köprü araçlarını araştırın."
      ],
      en: [
        "In audio production, latency and stability are critical. The audio-interface driver, buffer size, CPU interruptions, and plugin compatibility directly affect recording quality. On Linux, PipeWire now largely unites the JACK and PulseAudio roles; nevertheless, check whether professional interfaces are class-compliant.",
        "This pack covers low-latency audio server setup, DAW and MIDI installation, guitar and keyboard inputs, notation, mixing and mastering tools, and broadcast/recording tests. Back up your plugin licences and old project files before migrating; if you depend on commercial plugins, research bridge tools."
      ]
    },
    outcomes: {
      tr: ["Düşük gecikmeli ve kararlı ses kaydı yapmak", "MIDI, gitar ve vokal katmanlarını düzenleyip mixlemek", "Notasyon ve beste çalışmalarını dijital ortamda yürütmek"],
      en: ["Record audio with low latency and stability", "Edit and mix MIDI, guitar, and vocal layers", "Carry out notation and composition work digitally"]
    },
    distros: [
      { id: "ubuntu-studio", reason: { tr: "Ses üretimi için önceden yapılandırılmış gerçek zamanlı çekirdek, JACK/PipeWire ve yaratıcı uygulama deposuyla gelir.", en: "Ships with a preconfigured real-time kernel, JACK/PipeWire, and a creative application repository for audio production." } },
      { id: "fedora", reason: { tr: "Güncel PipeWire ve düşük gecikmeli çekirdek ayarlarıyla modern donanımda güçlü destek sunar.", en: "Offers strong support on modern hardware with current PipeWire and low-latency kernel settings." } },
      { id: "kde-neon", reason: { tr: "KDE Plasma masaüstü ve güncel müzik araçlarıyla düzenli kullanım ve hızlı güncelleme isteyenlere uygun.", en: "Suitable for those wanting the KDE Plasma desktop and current music tools with fast updates." } }
    ],
    apps: [
      { id: "ardour", role: { tr: "Çok kanallı kayıt, MIDI düzenleme, mix ve mastering için profesyonel DAW.", en: "Professional DAW for multitrack recording, MIDI editing, mixing, and mastering." } },
      { id: "lmms", role: { tr: "Elektronik müzik, beat ve şarkı taslakları için adım dizici ve sentezleyicilerle DAW.", en: "DAW with step sequencer and synths for electronic music, beats, and song sketches." } },
      { id: "musescore", role: { tr: "Nota yazımı, düzenleme, partisyon ve MIDI dışa aktarma için.", en: "Write and edit notation, scores, and export MIDI." } },
      { id: "audacity", role: { tr: "Hızlı tek kanal kayıt, temizleme, kesme ve podcast/ses dosyası düzenleme için.", en: "Quick mono recording, cleanup, cutting, and podcast/audio editing." } },
      { id: "hydrogen", role: { tr: "Davul ve perküsyon programlama, pattern oluşturma için.", en: "Drum and percussion programming and pattern creation." } },
      { id: "carla", role: { tr: "Eklentileri (LV2, VST) yönetmek, zincir kurmak ve JACK bağlantılarını düzenlemek için.", en: "Manage plugins (LV2, VST), build chains, and arrange JACK connections." } },
      { id: "easyeffects", role: { tr: "Mikrofon ve çıkış için EQ, kompresör ve gürültü engelleme zinciri kurmak için.", en: "Build an EQ, compressor, and noise-suppression chain for mic and output." } },
      { id: "mixxx", role: { tr: "DJ performansı, beat eşleme ve çevrimdışı karıştırma için.", en: "DJ performance, beat matching, and offline mixing." } }
    ],
    extras: [
      { id: "qjackctl", role: { tr: "JACK bağlantılarını ve ses oturumlarını yönetmek için." } },
      { id: "sonic-visualiser", role: { tr: "Ses kaydını dalga formu ve spektrumla incelemek için." } },
      { id: "strawberry", role: { tr: "Müzik arşivi düzenleme ve dinleme için." } }
    ],
    steps: [
      { title: { tr: "Ses arayüzü ve gecikme ölçümü", en: "Audio interface and latency measurement" }, text: { tr: "Ses kartınızın Linux sınıf uyumluluğunu kontrol edin, PipeWire/JACK örnek hızını ve buffer boyutunu ayarlayın; xrun (kesinti) sayısını izleyin.", en: "Check your interface's Linux class compliance, set PipeWire/JACK sample rate and buffer size, and watch the xrun (dropout) count." } },
      { title: { tr: "Proje ve eklenti yedeği", en: "Project and plugin backup" }, text: { tr: "Eski DAW projelerini, ses dosyalarını, MIDI'leri ve eklenti lisanslarını yedekleyin; Linux'ta açılamayacak tescilli eklentileri not edin.", en: "Back up old DAW projects, audio files, MIDI, and plugin licences; note proprietary plugins that cannot open on Linux." } },
      { title: { tr: "DAW ve sürücüyü yapılandırın", en: "Configure DAW and driver" }, text: { tr: "Ardour veya LMMS'te ses aygıtını seçin, MIDI denetleyiciyi bağlayın ve 128/256 örnek buffer ile test kaydı yapın.", en: "Select the audio device in Ardour or LMMS, connect the MIDI controller, and test-record with a 128/256 sample buffer." } },
      { title: { tr: "Gitar ve mikrofon zinciri", en: "Guitar and microphone chain" }, text: { tr: "Carla ve EasyEffects ile giriş zincirini kurun; gürültü, geri besleme ve kulaklık izleme seviyelerini test edin.", en: "Build the input chain with Carla and EasyEffects; test noise, feedback, and headphone monitoring levels." } },
      { title: { tr: "Şarkıyı tamamlayın ve dışa aktarın", en: "Finish and export a song" }, text: { tr: "Çok kanallı bir demo kaydedin, mix ve master yapın; 24-bit WAV ve MP3/FLAC çıktılarını yedekleyin.", en: "Record a multitrack demo, mix and master it, and back up 24-bit WAV and MP3/FLAC exports." } },
      { title: { tr: "Canlı performans provası", en: "Live performance rehearsal" }, text: { tr: "Sahne öncesi tüm eklentileri çevrimdışı test edin, otomatik kayıt ve yedek sistem planlayın; ses kartı bağlantılarını etiketleyin.", en: "Test all plugins offline before a gig, plan automatic recording and a backup system, and label interface connections." } }
    ],
    commands: [
      { label: { tr: "Ubuntu Studio", en: "Ubuntu Studio" }, cmd: "sudo apt install ardour lmms musescore3 audacity hydrogen", note: { tr: "Temel ses üretim araçlarını kurar.", en: "Installs core audio production tools." } },
      { label: { tr: "Flatpak", en: "Flatpak" }, cmd: "flatpak install flathub org.carla.carla org.mixxx.Mixxx", note: { tr: "Carla ve Mixxx kurulumu.", en: "Installs Carla and Mixxx." } },
      { label: { tr: "Ses durumu", en: "Audio status" }, cmd: "pw-top", note: { tr: "PipeWire grafik bağlantılarını ve xrun sayısını gösterir.", en: "Shows PipeWire graph connections and xrun counts." } }
    ],
    checklist: {
      tr: ["Ses kartı ve gecikme test edildi", "Eski projeler ve lisanslar yedeklendi", "DAW ve MIDI denetleyici çalışıyor", "Gitar/mikrofon zinciri test edildi", "Demo mix ve yedek çıktılar alındı"],
      en: ["Audio interface and latency tested", "Old projects and licences backed up", "DAW and MIDI controller working", "Guitar/mic chain tested", "Demo mix and backup exports created"]
    },
    pitfalls: {
      tr: ["Yüksek buffer ile kayıt yapıp gecikmeyi fark etmemek çalma performansını bozar.", "Tescilli VST eklentilerine bağımlı projeleri dönüştürmeden geçmek iş akışını kilitler.", "Ses oturumunu yedeklemeden sistem güncellemesi yapmak kayıtları kaybettirebilir."],
      en: ["Recording with a high buffer and not noticing latency ruins playing performance.", "Migrating without converting projects that rely on proprietary VST plugins blocks the workflow.", "Updating the system without backing up sessions can lose recordings."]
    },
    articles: ["linux-desktop-audio-video-production", "linux-hardware-drivers-troubleshooting", "game-recording-and-live-streaming-guide", "desktop-customization-personalization-guide", "linux-backup-and-data-recovery"],
    categories: ["multimedia", "system", "development"],
    related: ["podcast", "youtuber", "gamer"]
  },
  {
    id: "youtuber",
    icon: "clapperboard",
    tone: "teal",
    group: "creative",
    readMinutes: 59,
    title: { tr: "YouTube ve Video Üreticileri", en: "YouTubers & Video Creators" },
    subtitle: { tr: "Kayıt, kurgu, ses, renk ve yayın için eksiksiz stüdyo", en: "A complete studio for recording, editing, audio, colour, and streaming" },
    summary: { tr: "OBS Studio, Kdenlive, DaVinci tarzı açık kaynak alternatifler, ses ve görsel araçlarla video üretim paketi.", en: "A video production pack with OBS Studio, Kdenlive, open-source editing and audio tools, and graphics utilities." },
    overview: {
      tr: [
        "Video üretimi tek bir uygulamadan çok bir iş akışıdır: senaryo, çekim, ses kaydı, kurgu, renk, altyazı, kapak görseli ve yayın. Linux'ta OBS Studio ile kayıt ve yayın, Kdenlive veya Shotcut ile kurgu, Audacity/Ardour ile ses, GIMP/Inkscape/Krita ile kapak ve grafik, HandBrake ile dönüştürme yapılabilir.",
        "Bu paket; donanım hızlandırmalı kodlamayı doğrulamayı, mikrofon ve ses temizliğini, çoklu kamera ve ekran kaydını, renk yönetimini, telif ve arşivlemeyi kapsar. Tescilli efekt eklentilerine bağımlıysanız önceden alternatiflerini test edin; büyük proje dosyaları için yedek ve hızlı disk planlayın."
      ],
      en: [
        "Video production is a workflow rather than one application: scripting, shooting, audio recording, editing, colour, captions, thumbnails, and publishing. On Linux, OBS Studio records and streams, Kdenlive or Shotcut edits, Audacity/Ardour handles audio, GIMP/Inkscape/Krita makes thumbnails and graphics, and HandBrake converts.",
        "This pack covers verifying hardware-accelerated encoding, microphone and audio cleanup, multi-camera and screen capture, colour management, copyright, and archiving. If you rely on proprietary effect plugins, test alternatives first; plan backups and fast disks for large projects."
      ]
    },
    outcomes: {
      tr: ["Ekran ve kamera kaydını yüksek kalitede yapmak", "Videoyu kurgulayıp sesi temizleyip doğru formatta dışa aktarmak", "Yayın, kapak ve arşiv akışını tek düzende yönetmek"],
      en: ["Record screen and camera at high quality", "Edit video, clean audio, and export in the right format", "Manage streaming, thumbnails, and archiving in one workflow"]
    },
    distros: [
      { id: "ubuntu-studio", reason: { tr: "Önceden yapılandırılmış yaratıcı araçlar, düşük gecikmeli çekirdek ve codec desteğiyle video/ses üretimine hazır.", en: "Ready for video and audio production with preconfigured creative tools, a low-latency kernel, and codec support." } },
      { id: "fedora", reason: { tr: "Güncel OBS, PipeWire ve NVIDIA/AMD hızlandırma desteğiyle modern donanımda güçlü performans.", en: "Strong performance on modern hardware with current OBS, PipeWire, and NVIDIA/AMD acceleration support." } },
      { id: "nobara", reason: { tr: "İçerik üreticileri için codec ve sürücü yamalarıyla gelen, kurulumu kolay Fedora türevi.", en: "An easy-to-install Fedora derivative with codec and driver patches for content creators." } }
    ],
    apps: [
      { id: "obs-studio", role: { tr: "Ekran, kamera ve ses kaynağını sahneye ekleyip kayıt ve canlı yayın yapmak için.", en: "Add screen, camera, and audio sources to scenes for recording and live streaming." } },
      { id: "kdenlive", role: { tr: "Çok kanallı video kurgu, geçiş, altyazı ve renk düzeltme için.", en: "Multitrack video editing, transitions, subtitles, and colour correction." } },
      { id: "shotcut", role: { tr: "Hızlı kesme, birleştirme ve basit efektler için alternatif kurgu programı.", en: "Alternative editor for quick cuts, joins, and simple effects." } },
      { id: "handbrake", role: { tr: "Videoyu YouTube ve arşiv için uygun boyut ve codec'e dönüştürmek için.", en: "Convert video to suitable sizes and codecs for YouTube and archives." } },
      { id: "audacity", role: { tr: "Ses kaydını temizlemek, gürültü azaltmak ve seviye eşitlemek için.", en: "Clean audio recordings, reduce noise, and level volume." } },
      { id: "gimp", role: { tr: "Video kapak görseli, küçük resim ve grafik düzenlemek için.", en: "Create video thumbnails, covers, and graphics." } },
      { id: "krita", role: { tr: "Çizim, animasyon taslağı ve dijital illüstrasyon için.", en: "Drawing, animation sketches, and digital illustration." } },
      { id: "ffmpeg", role: { tr: "Toplu dönüştürme, kesme, altyazı gömme ve ses çıkarma işleri için.", en: "Batch conversion, cutting, subtitle embedding, and audio extraction." } }
    ],
    extras: [
      { id: "losslesscut", role: { tr: "Yeniden kodlamadan hızlı kesme ve kırpma için." } },
      { id: "yt-dlp", role: { tr: "Araştırma ve arşiv için video indirme." } },
      { id: "gpu-screen-recorder", role: { tr: "Düşük kaynaklı oyun ve ekran kaydı için." } }
    ],
    steps: [
      { title: { tr: "Kanal ve dosya düzeni planlayın", en: "Plan channel and file organisation" }, text: { tr: "Çekim, proje, ses, grafik ve çıktı klasörlerini ayırın; proje adlandırma ve yedek planını belirleyin.", en: "Separate footage, project, audio, graphics, and export folders; define project naming and a backup plan." } },
      { title: { tr: "Kodlama ve kayıt ayarlarını test edin", en: "Test encoding and capture settings" }, text: { tr: "OBS'te GPU hızlandırmalı kodlayıcıyı (NVENC/VAAPI/video kodlayıcı) seçin, ses seviyelerini -12 dB civarında tutun ve 30 saniyelik test kaydı yapın.", en: "Choose a GPU-accelerated encoder in OBS (NVENC/VAAPI/video encoder), keep levels around -12 dB, and make a 30-second test recording." } },
      { title: { tr: "Mikrofon ve ses temizliği", en: "Microphone and audio cleanup" }, text: { tr: "Gürültü azaltma, normalize ve limiter ayarlarını test edin; kulaklıkla dinleyip arka plan gürültüsünün azaldığından emin olun.", en: "Test noise reduction, normalisation, and limiter settings; listen with headphones to confirm background noise is reduced." } },
      { title: { tr: "Kurgu şablonunuzu kurun", en: "Build your editing template" }, text: { tr: "Kdenlive'da açılış, alt bant, altyazı stili ve dışa aktarma profili oluşturun; renk ve ses ön ayarlarını kaydedin.", en: "Create an intro, lower third, subtitle style, and export profile in Kdenlive; save colour and audio presets." } },
      { title: { tr: "Yayın ve telif kontrolü", en: "Streaming and copyright check" }, text: { tr: "Kullanılan müzik, görsel ve yazı tiplerinin lisansını kaydedin; yayın bitrate'ini bağlantı hızına göre ayarlayın ve canlı yayın provası yapın.", en: "Record the licences of music, images, and fonts used; set stream bitrate to your connection and rehearse a live broadcast." } },
      { title: { tr: "Arşiv ve yedek", en: "Archive and backup" }, text: { tr: "Proje dosyalarını ve ham görüntüleri iki ayrı diske yedekleyin; yayınlanan videoları düşük yer kaplayan formatlarda arşivleyin.", en: "Back up project files and raw footage to two separate disks; archive published videos in space-efficient formats." } }
    ],
    commands: [
      { label: { tr: "Ubuntu / Debian", en: "Ubuntu / Debian" }, cmd: "sudo apt install obs-studio kdenlive audacity handbrake gimp", note: { tr: "Kayıt, kurgu, ses ve görsel araçları.", en: "Capture, editing, audio, and graphics tools." } },
      { label: { tr: "Flatpak", en: "Flatpak" }, cmd: "flatpak install flathub org.shotcut.Shotcut org.kde.krita", note: { tr: "Shotcut ve Krita kurulumu.", en: "Installs Shotcut and Krita." } },
      { label: { tr: "Ses ve video bilgisi", en: "Media info" }, cmd: "ffprobe -hide_banner video.mp4", note: { tr: "Codec, çözünürlük ve ses akışlarını gösterir.", en: "Shows codec, resolution, and audio streams." } }
    ],
    checklist: {
      tr: ["Kodlayıcı ve kayıt ayarları test edildi", "Mikrofon seviyeleri ve temizlik ayarlandı", "Kurgu şablonu ve dışa aktarma profili hazır", "Müzik/görsel lisansları kaydedildi", "Proje ve ham görüntüler yedeklendi"],
      en: ["Encoder and capture settings tested", "Mic levels and cleanup configured", "Editing template and export profile ready", "Music/image licences recorded", "Projects and raw footage backed up"]
    },
    pitfalls: {
      tr: ["Kayıt sırasında disk dolması tüm çekimi boşa çıkarabilir.", "Yayın bitrate'ini bağlantıdan yüksek seçmek izleyicide takılmaya yol açar.", "Lisanssız müzik kullanmak videonun telif ihlaline düşmesine neden olur."],
      en: ["A full disk during recording can waste the whole shoot.", "Setting stream bitrate above your connection causes viewer buffering.", "Using unlicensed music gets videos hit with copyright claims."]
    },
    articles: ["game-recording-and-live-streaming-guide", "linux-desktop-audio-video-production", "local-ai-image-generation", "desktop-customization-personalization-guide", "linux-backup-and-data-recovery"],
    categories: ["multimedia", "graphics3d", "internet"],
    related: ["podcast", "music", "designer"]
  },
  {
    id: "designer",
    icon: "palette",
    tone: "amber",
    group: "creative",
    readMinutes: 55,
    title: { tr: "Grafik ve Dijital Tasarımcılar", en: "Graphic & Digital Designers" },
    subtitle: { tr: "Vektör, raster, tipografi, illüstrasyon ve baskı", en: "Vector, raster, typography, illustration, and print" },
    summary: { tr: "GIMP, Inkscape, Krita, Scribus ve Blender ile logo, illüstrasyon, baskı ve sosyal medya tasarımı için özgür stüdyo paketi.", en: "A free studio pack for logos, illustration, print, and social media design with GIMP, Inkscape, Krita, Scribus, and Blender." },
    overview: {
      tr: [
        "Tasarım iş akışı raster, vektör, tipografi, renk yönetimi ve baskı öncesi kontrol gibi farklı uzmanlıkları birleştirir. Tasarımcıların en büyük geçiş endişesi dosya uyumluluğu ve müşteri beklentileridir; bu yüzden PSD, AI, PDF ve renk profili davranışını önceden test etmek gerekir.",
        "Bu paket; Inkscape ile vektör ve logo, GIMP ile fotoğraf düzenleme, Krita ile illüstrasyon, Scribus ile baskı ve sayfa düzeni, Blender ile 3B platform tasarımı ve renk yönetimi araçlarını kapsar. CMYK baskı gerektiren işlerde renk profillerini ve müşteri onay süreçlerini önceden netleştirin."
      ],
      en: [
        "Design workflows combine disciplines such as raster, vector, typography, colour management, and pre-press checks. Designers' biggest migration concern is file compatibility and client expectations, so test PSD, AI, PDF, and colour-profile behaviour in advance.",
        "This pack covers vector and logos with Inkscape, photo editing with GIMP, illustration with Krita, print and page layout with Scribus, 3D platform design with Blender, and colour-management tools. For CMYK print work, clarify colour profiles and client approval processes first."
      ]
    },
    outcomes: {
      tr: ["Logo ve vektörel tasarımları düzenlenebilir biçimde üretmek", "Fotoğraf ve illüstrasyonları profesyonelce işlemek", "Baskıya hazır PDF ve sayfa düzeni çıktıları hazırlamak"],
      en: ["Produce logos and vector designs in editable form", "Process photos and illustrations professionally", "Prepare print-ready PDFs and page layouts"]
    },
    distros: [
      { id: "elementary-os", reason: { tr: "Temiz Pantheon masaüstü ve tasarım araçlarına odaklı yapısıyla görsel iş akışına uygun.", en: "Suited to visual workflows with a clean Pantheon desktop focused on design tools." } },
      { id: "kubuntu", reason: { tr: "KDE Plasma renk yönetimi ve tablet desteğiyle tasarım istasyonlarında güçlü.", en: "Strong on design workstations with KDE Plasma colour management and tablet support." } },
      { id: "fedora", reason: { tr: "Güncel grafik yığını, yazı tipi araçları ve Wayland renk desteğiyle modern donanımda iyi performans.", en: "Good performance on modern hardware with a current graphics stack, font tools, and Wayland colour support." } }
    ],
    apps: [
      { id: "gimp", role: { tr: "Fotoğraf rötuşu, kompozisyon, katmanlı düzenleme ve sosyal medya görselleri için.", en: "Photo retouching, compositing, layered editing, and social media graphics." } },
      { id: "inkscape", role: { tr: "Logo, ikon, illüstrasyon ve ölçeklenebilir vektör grafikler için.", en: "Logos, icons, illustrations, and scalable vector graphics." } },
      { id: "krita", role: { tr: "Dijital illüstrasyon, konsept sanat ve animasyon taslağı için.", en: "Digital illustration, concept art, and animation sketching." } },
      { id: "scribus", role: { tr: "Dergi, broşür, kitap ve baskıya hazır sayfa düzeni için.", en: "Magazines, brochures, books, and print-ready page layout." } },
      { id: "blender", role: { tr: "3B ürün görselleştirme, sahne tasarımı ve render için.", en: "3D product visualisation, scene design, and rendering." } },
      { id: "mypaint", role: { tr: "Hızlı eskiz ve fırça dokulu resim çalışmaları için.", en: "Quick sketching and brush-textured painting." } },
      { id: "pixelorama", role: { tr: "Piksel sanat, sprite ve retro oyun grafikleri için.", en: "Pixel art, sprites, and retro game graphics." } },
      { id: "imagemagick", role: { tr: "Toplu boyutlandırma, dönüştürme ve otomasyon işleri için.", en: "Batch resizing, conversion, and automation tasks." } }
    ],
    extras: [
      { id: "synfigstudio", role: { tr: "2B vektör animasyon ve hareketli grafik için." } },
      { id: "glaxnimate", role: { tr: "Vektör animasyon ve Lottie dışa aktarma için." } },
      { id: "gwenview", role: { tr: "Görsel arşivini hızlıca gözden geçirmek için." } }
    ],
    steps: [
      { title: { tr: "Dosya ve renk profili envanteri", en: "File and colour-profile inventory" }, text: { tr: "Müşteri dosyalarının biçimlerini (PSD, AI, EPS, PDF), renk uzaylarını (RGB/CMYK) ve gömülü yazı tiplerini listeleyin; açılma testleri yapın.", en: "List client file formats (PSD, AI, EPS, PDF), colour spaces (RGB/CMYK), and embedded fonts; run opening tests." } },
      { title: { tr: "Yazı tipleri ve renk yönetimi", en: "Fonts and colour management" }, text: { tr: "Gerekli yazı tiplerini lisanslarıyla birlikte kurun; ekran renk profilini ve baskı için ICC profilini yapılandırın, renk sapmalarını test edin.", en: "Install required fonts with their licences; configure the display profile and print ICC profile, and test colour shifts." } },
      { title: { tr: "Vektör ve raster akışını doğrulayın", en: "Verify vector and raster workflow" }, text: { tr: "Bir logoyu Inkscape'te açıp PDF/SVG dışa aktarın; katmanlı bir PSD'yi GIMP'te açıp katman ve maske kaybını kontrol edin.", en: "Open a logo in Inkscape and export PDF/SVG; open a layered PSD in GIMP and check for lost layers and masks." } },
      { title: { tr: "Tablet ve ekran kalibrasyonu", en: "Tablet and display calibration" }, text: { tr: "Grafik tableti sürücüsünü ve basınç hassasiyetini test edin; monitör parlaklık ve kontrastını karanlık bir ortamda ayarlayın.", en: "Test graphics tablet drivers and pressure sensitivity; adjust monitor brightness and contrast in a dim room." } },
      { title: { tr: "Baskı öncesi kontrol", en: "Pre-press check" }, text: { tr: "Scribus veya PDF çıktısında taşma payı, çözünürlük (300 dpi), yazı tipi gömme ve CMYK dönüşümünü kontrol edin; matbaa provası isteyin.", en: "Check bleed, resolution (300 dpi), font embedding, and CMYK conversion in Scribus or PDF output; request a printer proof." } },
      { title: { tr: "Teslim ve arşiv standardı", en: "Delivery and archive standard" }, text: { tr: "Müşteriye düzenlenebilir kaynak, PDF ve önizleme dosyalarını ayrı klasörlerde teslim edin; projeleri iki ortamda yedekleyin.", en: "Deliver editable source, PDF, and preview files to the client in separate folders; back up projects on two media." } }
    ],
    commands: [
      { label: { tr: "Ubuntu / Debian", en: "Ubuntu / Debian" }, cmd: "sudo apt install gimp inkscape krita scribus blender", note: { tr: "Tasarım ve 3B araçlarını kurar.", en: "Installs design and 3D tools." } },
      { label: { tr: "Flatpak", en: "Flatpak" }, cmd: "flatpak install flathub org.blender.Blender org.kde.krita org.inkscape.Inkscape", note: { tr: "Güncel sürümlerle tasarım araçları.", en: "Design tools with current versions." } },
      { label: { tr: "Toplu dönüştürme", en: "Batch convert" }, cmd: "mogrify -resize 1920x1080 -quality 88 *.jpg", note: { tr: "Görselleri toplu olarak yeniden boyutlandırır.", en: "Batch-resizes images." } }
    ],
    checklist: {
      tr: ["Müşteri dosyaları açılıp test edildi", "Yazı tipleri ve lisansları tamam", "Renk profili ve ICC ayarlandı", "Tablet basınç testi yapıldı", "Baskı öncesi PDF kontrol edildi"],
      en: ["Client files opened and tested", "Fonts and licences complete", "Colour profile and ICC configured", "Tablet pressure tested", "Pre-press PDF checked"]
    },
    pitfalls: {
      tr: ["CMYK renk profilini yok saymak baskıda renk kaymasına yol açar.", "PSD'yi katman kaybıyla dönüştürmek müşteri düzenlemelerini engeller.", "Lisansı olmayan yazı tipleriyle ticari iş teslim etmek hukuki risk doğurur."],
      en: ["Ignoring the CMYK colour profile causes colour shifts in print.", "Converting PSDs with lost layers prevents client edits.", "Delivering commercial work with unlicensed fonts creates legal risk."]
    },
    articles: ["desktop-customization-personalization-guide", "local-ai-image-generation", "linux-desktop-audio-video-production", "reverse-engineering-guide", "linux-backup-and-data-recovery"],
    categories: ["graphics3d", "multimedia", "development"],
    related: ["photographer", "youtuber", "workstation"]
  },
  {
    id: "photographer",
    icon: "camera",
    tone: "teal",
    group: "creative",
    readMinutes: 54,
    title: { tr: "Fotoğrafçılar", en: "Photographers" },
    subtitle: { tr: "RAW işleme, katalog, tetikleme ve yedekli arşiv", en: "RAW processing, cataloguing, tethering, and backed-up archives" },
    summary: { tr: "Darktable, RawTherapee, digiKam, GIMP ve Hugin ile RAW işleme, katalog yönetimi ve teslim paketi.", en: "A RAW processing, catalogue management, and delivery pack with Darktable, RawTherapee, digiKam, GIMP, and Hugin." },
    overview: {
      tr: [
        "Fotoğrafçılıkta iş akışı çekim, kart yedekleme, seçki, RAW işleme, rötuş, renk yönetimi ve çıktı tesliminden oluşur. Tek bir bozuk disk veya kaybolan kart yılların işini bitirebilir; bu yüzden geçişten bağımsız olarak 3-2-1 yedekleme ve kart kopyalama doğrulaması en kritik alışkanlıktır.",
        "Bu paket; Darktable ve RawTherapee ile RAW geliştirmeyi, digiKam ile türetilmiş arşiv yönetimini, GIMP ile rötuşu, Hugin ile panoramik birleştirmeyi ve renk profili/teslim ayarlarını kapsar. Tescilli katalog yazılımından geçişte anahtar kelime, yüz etiketi ve düzenleme geçmişini kaybetmemek için önce küçük bir katalogla test yapın."
      ],
      en: [
        "Photography workflows run through shooting, card backup, selection, RAW development, retouching, colour management, and delivery. One failed disk or lost card can wipe years of work, so 3-2-1 backup and verified card copies are the most critical habits regardless of software migration.",
        "This pack covers RAW development with Darktable and RawTherapee, catalogue management with digiKam, retouching with GIMP, panoramas with Hugin, and colour-profile/delivery settings. When migrating from proprietary catalogue software, test with a small catalogue first to avoid losing keywords, face tags, and edit history."
      ]
    },
    outcomes: {
      tr: ["RAW dosyalarını yüksek kaliteyle işleyip yayına hazırlamak", "Kart kopyalama ve arşiv yedeklemesini doğrulamak", "Teslim ve baskı için renk yönetimini doğru uygulamak"],
      en: ["Develop RAW files with high quality and prepare them for output", "Verify card copy and archive backups", "Apply correct colour management for delivery and print"]
    },
    distros: [
      { id: "fedora", reason: { tr: "Güncel darktable, Wayland renk yönetimi ve yazıcı profilleriyle modern fotoğraf istasyonlarına uygun.", en: "Suited to modern photo workstations with current darktable, Wayland colour management, and printer profiles." } },
      { id: "ubuntu", reason: { tr: "Geniş kamera RAW desteği, renk profili araçları ve uzun destekli LTS sürümleriyle güvenilir.", en: "Reliable with broad camera RAW support, colour-profile tools, and long-supported LTS releases." } },
      { id: "kubuntu", reason: { tr: "KDE renk yönetimi ve renk seçici araçlarıyla kalibrasyonlu çalışma kolaylığı sağlar.", en: "Makes calibrated work easier with KDE colour management and colour-picker tools." } }
    ],
    apps: [
      { id: "darktable", role: { tr: "RAW geliştirme, gölge/ışık düzeltme, maske ve renk ayarları için.", en: "RAW development, shadow/highlight recovery, masking, and colour adjustments." } },
      { id: "rawtherapee", role: { tr: "Alternatif RAW geliştirme motoru ve ayrıntılı gürültü azaltma için.", en: "Alternative RAW engine and detailed noise reduction." } },
      { id: "digikam", role: { tr: "Fotoğraf kataloğu, etiketleme, yüz tanıma ve hızlı seçki için.", en: "Photo catalogue, tagging, face recognition, and quick culling." } },
      { id: "gimp", role: { tr: "Katmanlı rötuş, nesne silme, kolaj ve son dokunuşlar için.", en: "Layered retouching, object removal, collages, and finishing." } },
      { id: "hugin", role: { tr: "Panoramik fotoğraf birleştirme ve perspektif düzeltme için.", en: "Panorama stitching and perspective correction." } },
      { id: "gwenview", role: { tr: "Çekim sonrası hızlı gözden geçirme ve seçki için.", en: "Quick review and culling after a shoot." } },
      { id: "entangle", role: { tr: "Kablolu çekim (tethered shooting) ve kamera önizlemesi için.", en: "Tethered shooting and camera preview." } },
      { id: "exiftool", role: { tr: "Exif meta verisini incelemek, düzeltmek ve temizlemek için.", en: "Inspect, edit, and strip Exif metadata." } }
    ],
    extras: [
      { id: "ksnip", role: { tr: "Hızlı ekran görüntüsü ve görsel notlar için." } },
      { id: "veracrypt", role: { tr: "Müşteri çekimlerini harici diskte şifrelemek için." } },
      { id: "pika-backup", role: { tr: "Katalog ve seçki klasörlerini yedeklemek için." } }
    ],
    steps: [
      { title: { tr: "Kart kopyalama ve yedek disiplini", en: "Card copy and backup discipline" }, text: { tr: "Çekim sonrası kartı en az iki diske kopyalayın ve dosya sayısını doğrulayın; kartı biçimlendirmeden önce ikinci kopyanın sağlamlığını test edin.", en: "After a shoot, copy the card to at least two disks and verify file counts; test the second copy before formatting the card." } },
      { title: { tr: "Katalog geçişini test edin", en: "Test catalogue migration" }, text: { tr: "Mevcut katalogdan 100 fotoğraflık bir alt küme dışa aktarın; anahtar kelime, yıldız ve düzenlemelerin korunup korunmadığını kontrol edin.", en: "Export a 100-photo subset from your current catalogue; check whether keywords, stars, and edits are preserved." } },
      { title: { tr: "RAW geliştirme ayarlarını kurun", en: "Set up RAW development" }, text: { tr: "Darktable'da kamera profilinizi seçin, gürültü azaltma ve keskinleştirme ön ayarlarını test edin; ekran kalibrasyon profilini uygulayın.", en: "Select your camera profile in Darktable, test noise-reduction and sharpening presets, and apply your display calibration profile." } },
      { title: { tr: "Seçki ve teslim standardı", en: "Culling and delivery standard" }, text: { tr: "DigiKam ile yıldız ve renk etiketleri kullanarak seçki yapın; müşteriye teslim için JPEG/sRGB ve baskı için TIFF/AdobeRGB seçeneklerini hazırlayın.", en: "Cull with stars and colour labels in DigiKam; prepare JPEG/sRGB for client delivery and TIFF/AdobeRGB options for print." } },
      { title: { tr: "Rötuş ve kalite kontrolü", en: "Retouching and quality control" }, text: { tr: "GIMP'te lekeleri temizleyin, toz ve çizikleri kontrol edin; görselleri %100 yakınlaştırarak teslim öncesi son kontrolü yapın.", en: "Remove spots in GIMP, check dust and scratches, and do a final pre-delivery check at 100% zoom." } },
      { title: { tr: "Arşiv ve teslim notu", en: "Archive and delivery note" }, text: { tr: "Ham RAW, geliştirilmiş dosyalar ve katalog yedeğini en az iki fiziksel konumda saklayın; teslim edilen dosyaların listesini müşteriye yazılı gönderin.", en: "Keep RAW, developed files, and the catalogue backup in at least two physical locations; send the client a written list of delivered files." } }
    ],
    commands: [
      { label: { tr: "Ubuntu / Fedora", en: "Ubuntu / Fedora" }, cmd: "sudo apt install darktable digikam gimp hugin", note: { tr: "RAW, katalog ve rötuş araçlarını kurar.", en: "Installs RAW, catalogue, and retouching tools." } },
      { label: { tr: "Meta veri", en: "Metadata" }, cmd: "exiftool -Make -Model -DateTimeOriginal *.CR3", note: { tr: "RAW dosyalarının temel Exif bilgisini gösterir.", en: "Shows basic Exif info for RAW files." } },
      { label: { tr: "Kart doğrulama", en: "Card verification" }, cmd: "rsync -avh --progress /media/kart/DCIM/ /media/yedek/DCIM/", note: { tr: "Karttaki fotoğrafları yedek diske kopyalar.", en: "Copies photos from the card to the backup disk." } }
    ],
    checklist: {
      tr: ["Kart iki diske kopyalandı", "Dosya sayısı doğrulandı", "Katalog ve anahtar kelimeler test edildi", "Ekran ve baskı renk profili ayarlandı", "Ham veri iki konumda arşivlendi"],
      en: ["Card copied to two disks", "File count verified", "Catalogue and keywords tested", "Display and print colour profile set", "Raw data archived in two locations"]
    },
    pitfalls: {
      tr: ["Kartı biçimlendirmeden önce yedek doğrulamaması yapmak yılların çekimini silebilir.", "Renk profili olmadan baskıya göndermek renk kaybına yol açar.", "Katalog yedeği olmadan RAW arşivi tutmak etiket ve düzenlemeleri kaybettirir."],
      en: ["Formatting a card before verifying the backup can erase years of shoots.", "Sending to print without a colour profile causes colour loss.", "Keeping a RAW archive without catalogue backups loses tags and edits."]
    },
    articles: ["linux-storage-filesystems-disk-management", "linux-backup-and-data-recovery", "desktop-customization-personalization-guide", "local-ai-image-generation", "privacy-and-security-guide"],
    categories: ["multimedia", "graphics3d", "system"],
    related: ["designer", "youtuber", "writer"]
  },
  {
    id: "writer",
    icon: "pencil",
    tone: "amber",
    group: "creative",
    readMinutes: 53,
    title: { tr: "Yazarlar ve Gazeteciler", en: "Writers & Journalists" },
    subtitle: { tr: "Uzun yazım, not araştırma, kaynak ve güvenli iletişim", en: "Long-form writing, note research, sources, and secure communication" },
    summary: { tr: "LibreOffice, ghostwriter, Zettlr, Joplin, kaynak yönetimi ve şifreli iletişimle yazım ve araştırma paketi.", en: "A writing and research pack with LibreOffice, ghostwriter, Zettlr, Joplin, reference tools, and encrypted communication." },
    overview: {
      tr: [
        "Yazarlar ve gazeteciler için metin üretimi kadar kaynak güvenliği, notların düzeni ve taslakların korunması da önemlidir. Röportaj kayıtları, muhbir iletişimi ve yayın öncesi taslaklar hassas veri sayılmalıdır. Açık kaynak yazım araçları biçimlendirme bağımlılığını azaltır ve metni düz dosyalarda saklamaya imkân verir.",
        "Bu paket; uzun metin odaklı editörler, Markdown tabanlı bilgi yönetimi, ofis biçimlendirmesi, kaynak ve alıntı yönetimi, dijital güvenlik ve yayına hazır PDF/EPUB üretimini kapsar. Kullanılan yazı tipleri ve kaynak lisansları gazetecilik etiği açısından kayıt altına alınmalıdır."
      ],
      en: [
        "For writers and journalists, source security, orderly notes, and protecting drafts matter as much as producing text. Interview recordings, source communications, and pre-publication drafts should be treated as sensitive data. Open-source writing tools reduce formatting lock-in and let you keep text in plain files.",
        "This pack covers long-form focus editors, Markdown-based knowledge management, office formatting, reference and quote management, digital security, and producing publication-ready PDF/EPUB files. Tracking font and source licences is part of journalistic ethics."
      ]
    },
    outcomes: {
      tr: ["Uzun metinleri dikkat dağılmadan yazıp düzenlemek", "Not, kaynak ve alıntıları aranabilir biçimde saklamak", "Hassas muhbir ve röportaj verisini korumak"],
      en: ["Write and edit long texts without distraction", "Store notes, sources, and quotes in searchable form", "Protect sensitive source and interview data"]
    },
    distros: [
      { id: "linux-mint", reason: { tr: "Sade masaüstü, düşük bakım ve ofis araçlarıyla günlük yazım işlerine odaklanmayı kolaylaştırır.", en: "A calm desktop, low maintenance, and office tools make it easier to focus on daily writing." } },
      { id: "ubuntu", reason: { tr: "Uzun destekli LTS, geniş yazı tipi desteği ve basılı/görsel araç uyumluluğuyla yayın süreçlerine uygun.", en: "Suited to publishing workflows with long-supported LTS, broad font support, and print/visual tool compatibility." } },
      { id: "tails", reason: { tr: "Hassas araştırma ve muhbir görüşmeleri için iz bırakmayan, Tor odaklı çalışma ortamı.", en: "An amnesic, Tor-focused environment for sensitive research and source interviews." } }
    ],
    apps: [
      { id: "libreoffice", role: { tr: "Makale, kitap, rapor ve düzenlenebilir Office belgeleri için biçimlendirme ve sayfa düzeni.", en: "Formatting and page layout for articles, books, reports, and editable Office documents." } },
      { id: "ghostwriter", role: { tr: "Markdown destekli, dikkat dağıtmayan sade yazım ortamı için.", en: "Distraction-free writing environment with Markdown support." } },
      { id: "zettlr", role: { tr: "Notları bağlantılandırarak araştırma ve kaynak taslaklarını düzenlemek için.", en: "Organise research and source drafts by linking notes." } },
      { id: "joplin", role: { tr: "Röportaj notları, alıntılar ve taslakları etiketli olarak saklamak için.", en: "Store interview notes, quotes, and drafts with tags." } },
      { id: "zotero", role: { tr: "Kaynakça, alıntı ve araştırma PDF'lerini yönetmek için.", en: "Manage references, quotes, and research PDFs." } },
      { id: "calibre", role: { tr: "E-kitap okuma, dönüştürme ve yayın öncesi EPUB kontrolü için.", en: "E-book reading, conversion, and pre-publication EPUB checks." } },
      { id: "scribus", role: { tr: "Dergi, gazete sayfası ve basılı yayın mizanpajı için.", en: "Magazine, newspaper page, and print publication layout." } },
      { id: "keepassxc", role: { tr: "Kaynak, hesap ve arşiv parolalarını güvenli tutmak için.", en: "Keep source, account, and archive passwords secure." } }
    ],
    extras: [
      { id: "signal-desktop", role: { tr: "Muhbir ve kaynaklarla uçtan uca şifreli iletişim için." } },
      { id: "tor-browser", role: { tr: "Hassas araştırma ve anonim kaynak doğrulaması için." } },
      { id: "mat2", role: { tr: "Paylaşılan belgelerden meta veriyi temizlemek için." } }
    ],
    steps: [
      { title: { tr: "Çalışma klasörü ve yedek düzeni", en: "Workspace and backup layout" }, text: { tr: "Proje bazlı klasörler açın, taslakları düz metin veya Markdown olarak saklayın ve günlük otomatik yedek alın.", en: "Create per-project folders, keep drafts as plain text or Markdown, and take a daily automatic backup." } },
      { title: { tr: "Not ve kaynak sistemini kurun", en: "Set up notes and sources" }, text: { tr: "Joplin veya Zettlr'de proje defterleri oluşturun, Zotero tarayıcı eklentisiyle kaynakları kaydedin ve alıntı biçimini test edin.", en: "Create project notebooks in Joplin or Zettlr, save sources with the Zotero browser connector, and test a citation style." } },
      { title: { tr: "Yazım ortamını hazırlayın", en: "Prepare the writing environment" }, text: { tr: "Ghostwriter'da ekranı sadeleştirin veya LibreOffice'te paragraf stilleri ve sayfa düzeni şablonu hazırlayın; yazı tiplerini yükleyin.", en: "Simplify the screen in Ghostwriter or prepare paragraph styles and a page-layout template in LibreOffice; install fonts." } },
      { title: { tr: "Hassas araştırma güvenliği", en: "Sensitive research security" }, text: { tr: "Muhbir iletişiminde Signal veya güvenli kanal kullanın, röportaj kayıtlarını şifreli diskte tutun ve yayın öncesi cihaz temizliği kurallarını belirleyin.", en: "Use Signal or a secure channel for source contact, keep interview recordings on encrypted disks, and define pre-publication device hygiene rules." } },
      { title: { tr: "Düzenleme ve teslim çıktıları", en: "Editing and delivery outputs" }, text: { tr: "Editörlerden gelen değişiklikleri izleyin, PDF ve EPUB çıktılarını farklı okuyucularda test edin; bağlantı ve görsel lisanslarını kontrol edin.", en: "Track editor changes, test PDF and EPUB outputs on different readers, and check link and image licences." } },
      { title: { tr: "Yayın sonrası arşiv", en: "Post-publication archive" }, text: { tr: "Yayınlanan sürümü, kaynak notlarını ve kayıtları şifreli arşive taşıyın; saklama süresi ve erişim yetkisini belgeleyin.", en: "Move the published version, source notes, and recordings into an encrypted archive; document retention and access rights." } }
    ],
    commands: [
      { label: { tr: "Ubuntu / Mint", en: "Ubuntu / Mint" }, cmd: "sudo apt install libreoffice ghostwriter calibre keepassxc", note: { tr: "Yazım, e-kitap ve parola araçları.", en: "Writing, e-book, and password tools." } },
      { label: { tr: "Flatpak", en: "Flatpak" }, cmd: "flatpak install flathub net.ankiweb.Anki md.obsidian.Obsidian", note: { tr: "Ek not ve tekrar araçları.", en: "Extra notes and revision tools." } },
      { label: { tr: "EPUB dönüştürme", en: "EPUB conversion" }, cmd: "ebook-convert kitap.docx kitap.epub", note: { tr: "Calibre ile e-kitap biçimine dönüştürür.", en: "Converts to e-book format with Calibre." } }
    ],
    checklist: {
      tr: ["Düzenli yedekleme kuruldu", "Not ve kaynak sistemi çalışıyor", "Hassas kayıtlar şifreli diskte", "PDF/EPUB çıktıları test edildi", "Yayın arşivi ve erişim planı yazıldı"],
      en: ["Regular backup set up", "Notes and reference system working", "Sensitive recordings on encrypted disk", "PDF/EPUB outputs tested", "Publication archive and access plan documented"]
    },
    pitfalls: {
      tr: ["Tek bir bulut dosyasında yazmak biçimlendirme ve sürüm kaybına yol açar.", "Muhbir görüşmesini güvenli olmayan kanalda yapmak kaynağı riske atar.", "Kaynak notlarını yayın sonrası silmek doğrulama sürecini zorlaştırır."],
      en: ["Writing in one cloud file causes formatting and version loss.", "Holding a source conversation on an insecure channel puts the source at risk.", "Deleting source notes after publication makes fact-checking harder."]
    },
    articles: ["microsoft-office-to-libreoffice-migration", "opsec-and-digital-privacy-guide", "privacy-and-security-guide", "open-source-office-productivity-guide", "digital-censorship-bypass-guide"],
    categories: ["office", "privacy", "internet"],
    related: ["podcast", "researcher", "photographer"]
  },
  {
    id: "podcast",
    icon: "mic",
    tone: "teal",
    group: "creative",
    readMinutes: 54,
    title: { tr: "Podcast ve Yayıncılar", en: "Podcasters & Broadcasters" },
    subtitle: { tr: "Kayıt, düzenleme, yayın ve güvenli dağıtım", en: "Recording, editing, publishing, and secure distribution" },
    summary: { tr: "Audacity, Ardour, OBS, FFmpeg ve ses iyileştirme araçlarıyla podcast kaydı, yayını ve güvenli dağıtımı için paket.", en: "A pack for podcast recording, streaming, and secure distribution with Audacity, Ardour, OBS, FFmpeg, and audio cleanup tools." },
    overview: {
      tr: [
        "Podcast üretimi düzenli bir teknik hazırlık gerektirir: mikrofon seviyesi, gürültü tabanı, uzaktan konuk bağlantısı, bölüm yapısı, açılış/kapanış müziği ve dağıtım beslemesi. Teknik sorunlar yayın sırasında düzeltilemeyeceği için her bölüm öncesi kısa bir ses testi zorunludur.",
        "Bu paket; tek veya çok kanallı kayıt, uzaktan röportaj kaydı, gürültü azaltma ve seviye eşitleme, bölüm düzenleme, yayın platformlarına yükleme ve arşivleme adımlarını kapsar. Konuk mahremiyeti ve yayın izni kayıt altına alınmalı, kayıtlar yayın öncesi güvenli biçimde yedeklenmelidir."
      ],
      en: [
        "Podcast production requires consistent technical prep: microphone levels, noise floor, remote guest connections, episode structure, intro/outro music, and feed delivery. Technical problems cannot be fixed mid-broadcast, so a short sound check before every episode is mandatory.",
        "This pack covers single or multitrack recording, remote interviews, noise reduction and levelling, episode editing, uploading to platforms, and archiving. Record guest privacy and broadcast consent, and back up recordings securely before publishing."
      ]
    },
    outcomes: {
      tr: ["Temiz ve dengeli ses seviyesiyle bölüm kaydetmek", "Yayını düzenleyip platformlara uygun formata getirmek", "Konuk izni ve arşiv güvenliğini sağlamak"],
      en: ["Record episodes with clean, balanced levels", "Edit broadcasts into platform-ready formats", "Handle guest consent and archive security"]
    },
    distros: [
      { id: "ubuntu-studio", reason: { tr: "Düşük gecikmeli ses yapılandırması ve ses üretim araçlarının tamamıyla yayıncılığa hazır.", en: "Ready for broadcasting with low-latency audio configuration and a full set of audio production tools." } },
      { id: "fedora", reason: { tr: "Güncel PipeWire ve OBS desteğiyle modern mikrofon ve arayüzlerde güvenilir çalışır.", en: "Works reliably with modern microphones and interfaces thanks to current PipeWire and OBS support." } },
      { id: "linux-mint", reason: { tr: "Hafif ve tanıdık masaüstüyle sade kayıt ve düzenleme işleri için düşük bakım gerektirir.", en: "Requires little maintenance for simple recording and editing with a light, familiar desktop." } }
    ],
    apps: [
      { id: "audacity", role: { tr: "Tek veya iki kanallı kayıt, gürültü azaltma, kesme ve bölüm düzenleme için hızlı araç.", en: "Fast tool for single or two-track recording, noise reduction, cutting, and episode editing." } },
      { id: "ardour", role: { tr: "Çok kanallı kayıt, konuk kanalları ve ayrıntılı mix için.", en: "Multitrack recording, guest channels, and detailed mixing." } },
      { id: "obs-studio", role: { tr: "Canlı yayın, ekran paylaşımı ve video podcast kaydı için.", en: "Live streaming, screen sharing, and video podcast recording." } },
      { id: "easyeffects", role: { tr: "Mikrofon gürültü engelleme, EQ ve kompresör zinciri için.", en: "Microphone noise suppression, EQ, and compressor chain." } },
      { id: "ffmpeg", role: { tr: "Format dönüştürme, ses birleştirme, normalizasyon ve altyazı gömme için.", en: "Format conversion, audio merging, loudness normalisation, and subtitle embedding." } },
      { id: "kdenlive", role: { tr: "Video podcast kurgusu, altyazı ve bölüm grafikleri için.", en: "Video podcast editing, captions, and episode graphics." } },
      { id: "shortwave", role: { tr: "Yayın öncesi referans dinlemeleri ve podcast arşivi için.", en: "Reference listening and podcast archives before recording." } },
      { id: "handbrake", role: { tr: "Video bölümleri platform sınırlarına göre sıkıştırmak için.", en: "Compress video episodes to platform limits." } }
    ],
    extras: [
      { id: "losslesscut", role: { tr: "Uzun kayıtlardan hızlı bölüm kesmek için." } },
      { id: "mumble", role: { tr: "Düşük gecikmeli ekip sesli görüşmeleri için." } },
      { id: "veracrypt", role: { tr: "Yayınlanmamış bölüm arşivini şifrelemek için." } }
    ],
    steps: [
      { title: { tr: "Bölüm formatı ve ekipman testi", en: "Episode format and equipment test" }, text: { tr: "Bölüm süresi, bölüm başlıkları, açılış/kapanış ve konuk akışını planlayın; mikrofon kazancını odadaki gürültü tabanına göre ayarlayın.", en: "Plan episode length, segments, intro/outro, and guest flow; set microphone gain against the room noise floor." } },
      { title: { tr: "Ses seviyesi ve yedek kayıt", en: "Audio levels and backup recording" }, text: { tr: "Test kaydında tepe seviyesini -6 dB civarında tutun, ikinci bir kayıt cihazı veya OBS yedeği alın ve kayıt diskini kontrol edin.", en: "Keep peaks around -6 dB in a test recording, run a second recorder or OBS backup, and check the recording disk." } },
      { title: { tr: "Uzaktan konuk bağlantısı", en: "Remote guest connection" }, text: { tr: "Konukla Jitsi veya güvenli bir kanal üzerinden bağlantı testi yapın; her iki tarafın yerel kayıt almasını ve kulaklık kullanmasını isteyin.", en: "Test the connection with the guest over Jitsi or a secure channel; ask both sides to record locally and use headphones." } },
      { title: { tr: "Düzenleme ve ses iyileştirme", en: "Editing and audio cleanup" }, text: { tr: "Gürültü azaltma, EQ, kompresör ve loudness normalizasyonu uygulayın; gereksiz duraklamaları kesin ve bölümü -16 LUFS civarına getirin.", en: "Apply noise reduction, EQ, compression, and loudness normalisation; cut dead air and bring the episode to around -16 LUFS." } },
      { title: { tr: "Yayın ve dağıtım", en: "Publishing and distribution" }, text: { tr: "MP3/Opus ve video çıktılarını hazırlayın, bölüm açıklaması ve bölüm işaretlerini ekleyin; platform yükleme ve RSS beslemesini doğrulayın.", en: "Prepare MP3/Opus and video outputs, add show notes and chapters, and verify platform uploads and the RSS feed." } },
      { title: { tr: "İzin, telif ve arşiv", en: "Consent, copyright, and archive" }, text: { tr: "Konuk yayın iznini yazılı alın, kullanılan müzik lisanslarını kaydedin; ham kayıtları ve yayınlanan sürümü şifreli arşivde iki yerde saklayın.", en: "Get written guest consent, record music licences, and keep raw recordings and published episodes in an encrypted archive in two places." } }
    ],
    commands: [
      { label: { tr: "Ubuntu Studio", en: "Ubuntu Studio" }, cmd: "sudo apt install audacity obs-studio ffmpeg kdenlive", note: { tr: "Kayıt, yayın ve kurgu araçları.", en: "Recording, streaming, and editing tools." } },
      { label: { tr: "Ses normalizasyonu", en: "Loudness normalisation" }, cmd: "ffmpeg -i bolum.wav -af loudnorm=I=-16:TP=-1.5:LRA=11 bolum.mp3", note: { tr: "Bölümü yayın standardına yaklaştırır.", en: "Brings the episode close to broadcast loudness." } },
      { label: { tr: "Ses seviyesi", en: "Audio levels" }, cmd: "ffmpeg -i bolum.wav -af volumedetect -f null -", note: { tr: "Ortalama ve tepe ses seviyesini ölçer.", en: "Measures mean and peak audio levels." } }
    ],
    checklist: {
      tr: ["Mikrofon ve gürültü tabanı test edildi", "Yedek kayıt alındı", "Uzaktan konuk bağlantısı denendi", "Loudness ve temizlik uygulandı", "Konuk izni ve arşiv yedeği tamamlandı"],
      en: ["Microphone and noise floor tested", "Backup recording captured", "Remote guest connection tested", "Loudness and cleanup applied", "Guest consent and archive backup completed"]
    },
    pitfalls: {
      tr: ["Kulaklık kullanmamak yankı ve geri besleme kaydına yol açar.", "Tek kayıt cihazına güvenmek teknik arızada bölümü kaybettirir.", "Yayın izni olmadan konuk sesini yayınlamak hukuki sorun doğurur."],
      en: ["Not using headphones causes echo and feedback in the recording.", "Relying on a single recorder loses the episode if it fails.", "Publishing a guest's voice without consent creates legal problems."]
    },
    articles: ["linux-desktop-audio-video-production", "game-recording-and-live-streaming-guide", "linux-hardware-drivers-troubleshooting", "opsec-and-digital-privacy-guide", "linux-backup-and-data-recovery"],
    categories: ["multimedia", "internet", "privacy"],
    related: ["music", "youtuber", "writer"]
  }
]);
