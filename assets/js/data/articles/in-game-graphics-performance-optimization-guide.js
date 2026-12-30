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

  var guideGraphics = {
    id: "in-game-graphics-performance-optimization-guide",
    category: "gaming",
    order: 12.5,
    icon: "monitor",
    tone: "teal",
    published: "2026-12-30",
    updated: "2026-12-30",
    readingTime: 34,
    level: L("Orta", "Intermediate"),
    title: L(
      "Oyun İçi Grafik Ayarları ve Performans Optimizasyonu: FPS, Frame Time, VRR, V-Sync, G-Sync/FreeSync ve Gecikme",
      "In-Game Graphics Settings and Performance Optimization: FPS, Frame Time, VRR, V-Sync, G-Sync/FreeSync and Latency"
    ),
    summary: L(
      "Ortalama FPS yerine kare süresine odaklanarak oyun ayarlarını ölçün, doğru V-Sync/VRR ve kare sınırı kombinasyonunu kurun, DLSS/FSR/XeSS ile gecikmeyi dengeleyin ve Linux ile Windows'ta stutter, yırtılma ve input lag sorunlarını adım adım çözün.",
      "Measure game settings by frame time instead of average FPS, set up the right V-Sync/VRR and frame cap combination, balance latency with DLSS/FSR/XeSS, and troubleshoot stutter, tearing and input lag on Linux and Windows step by step."
    ),
    highlights: L(
      [
        "FPS, kare süresi, 1% low ve gecikme arasındaki farkı anlama",
        "Grafik ayarlarının maliyetini önceliklendirme ve yükseltme teknolojileri",
        "VRR, G-Sync/FreeSync, V-Sync ve kare sınırı için doğru kurulum",
        "Reflex/Anti-Lag, polling rate ve kompozitör ile gecikmeyi azaltma",
        "MangoHud, PresentMon, stutter teşhisi ve oyun türü profilleri"
      ],
      [
        "Understanding the difference between FPS, frame time, 1% lows and latency",
        "Prioritising graphics setting costs and upscaling technologies",
        "The correct setup for VRR, G-Sync/FreeSync, V-Sync and frame caps",
        "Reducing latency with Reflex/Anti-Lag, polling rate and the compositor",
        "MangoHud, PresentMon, stutter diagnosis and per-genre profiles"
      ]
    ),
    tags: L(
      ["Oyun", "FPS", "Frame Time", "VRR", "G-Sync", "FreeSync", "V-Sync", "Gecikme", "Optimizasyon"],
      ["Gaming", "FPS", "Frame Time", "VRR", "G-Sync", "FreeSync", "V-Sync", "Latency", "Optimization"]
    ),
    sections: [
      section(
        "fundamentals",
        "activity",
        "Temel kavramlar: FPS, kare süresi, 1% low ve gecikme",
        "Fundamentals: FPS, frame time, 1% lows and latency",
        [
          p(
            `Performans optimizasyonuna "FPS arttırma" listeleriyle değil, ölçülebilir üç büyüklükle başlanır: kare hızı (FPS), kare süresi (frame time) ve kullanıcı girdisinden ekranda görünen sonuca kadar geçen toplam gecikme (input latency). FPS saniyedeki kare sayısıdır; kare süresi ise tek bir karenin üretilmesi için geçen milisaniyedir. 60 FPS saniyede 60 kare demektir, ancak bu kareler eşit aralıklarla gelmeyebilir. Kullanıcının akıcılık hissini belirleyen şey çoğu zaman ortalama FPS değil, kare sürelerinin tutarlılığıdır.`,
            `Performance optimisation does not start with "FPS boost" lists but with three measurable quantities: frame rate (FPS), frame time and total input latency from a user input to the visible result on screen. FPS is the number of frames per second; frame time is the time in milliseconds needed to produce one frame. 60 FPS means 60 frames per second, but those frames may not arrive at equal intervals. What determines the perceived smoothness is usually not average FPS but the consistency of frame times.`
          ),
          table(
            ["Ölçüt", "Tanım", "Neyi gösterir?", "Hedef"],
            ["Metric", "Definition", "What it shows", "Target"],
            [
              ["Ortalama FPS", "Saniyedeki kare sayısı", "Genel işlem gücü", "Oyun türüne göre değişir"],
              ["Kare süresi", "1000 / FPS (ms)", "Akıcılık ve zamanlama", "Düşük ve sabit"],
              ["1% low", "En yavaş karelerin %1'inin üst sınırı", "Anlık takılmalar", "Ortalamaya yakın"],
              ["0.1% low", "En yavaş karelerin %0.1'i", "Mikro stutter ve sıçramalar", "Ortalamanın en az %60-70'i"],
              ["Girdi gecikmesi", "Girdiden piksele süre", "Rekabetçi his", "20-40 ms veya altı"],
              ["VRR aralığı", "Monitörün değişken yenileme sınırı", "Tearing ve judder kontrolü", "Oyun FPS'i aralık içinde"]
            ],
            [
              ["Average FPS", "Frames per second", "Overall throughput", "Depends on game genre"],
              ["Frame time", "1000 / FPS (ms)", "Smoothness and pacing", "Low and stable"],
              ["1% low", "Upper bound of the slowest 1% frames", "Visible hitches", "Close to average"],
              ["0.1% low", "Slowest 0.1% of frames", "Micro stutter and spikes", "At least 60-70% of average"],
              ["Input latency", "Time from input to pixel", "Competitive feel", "20-40 ms or lower"],
              ["VRR range", "Monitor's variable refresh limits", "Tearing and judder control", "Game FPS inside range"]
            ]
          ),
          p(
            `Kare süresi grafiği (frametime graph) bir oyunun gerçekte nasıl çalıştığını gösterir. Sabit 8,3 ms (120 FPS) çizgisi ideal görünür; ancak ortalaması 8,3 ms olan bir oyun 4 ms ile 25 ms arasında zıplıyorsa kullanıcı bunu takılma olarak hisseder. Bu nedenle benchmark yaparken yalnızca FPS sayacına değil, kare süresi grafiğine ve 1% low değerine bakın. Kare süresindeki düzenli aralıklı sıçramalar genellikle CPU, bellek veya shader derleme kaynaklıdır; düzensiz ve büyük sıçramalar ise arka plan işlemleri, sıcaklık veya sürücü sorunlarına işaret eder.`,
            `The frame time graph shows how a game really runs. A flat 8.3 ms line (120 FPS) looks ideal; however if a game averaging 8.3 ms jumps between 4 ms and 25 ms, the user feels that as stutter. So when benchmarking look not only at the FPS counter but at the frame time graph and the 1% low value. Regular periodic spikes in frame time usually come from CPU, memory or shader compilation; irregular and large spikes point to background processes, thermals or driver issues.`
          ),
          callout(
            "warn",
            "Ortalama FPS tek başına yanıltıcıdır",
            "Average FPS alone is misleading",
            "Bir oyun 144 FPS ortalamayla çalışırken saniyede birkaç kez 30 ms'lik kare üretiyorsa görüntü akıcı değildir. Ayar değişikliklerini değerlendirirken her zaman kare süresi dağılımını ve 1% low değerini karşılaştırın.",
            "If a game runs at 144 FPS average but produces a 30 ms frame a few times per second, motion is not smooth. When evaluating settings changes always compare the frame time distribution and the 1% low value."
          )
        ]
      ),
      section(
        "measurement",
        "activity",
        "Ölçüm araçları ve tekrarlanabilir benchmark",
        "Measurement tools and repeatable benchmarking",
        [
          p(
            `Ayar değişikliğinin işe yarayıp yaramadığını anlamak için aynı koşullarda tekrarlanabilir ölçüm gerekir. Aynı kayıtlı sahnede veya oyun içi benchmark modunda, aynı sürücü ve aynı güç profilinde en az üç ila beş çalıştırma yapın; sıcaklıkların oturmasını bekleyin ve arka plan uygulamalarını kapatın. Ölçüm aracı olarak Windows'ta PresentMon, CapFrameX veya NVIDIA FrameView; Linux'ta MangoHud, vkBasalt veya oyun içi telemetri kullanılabilir. Grafik sürücüsü ayarlarını değiştirdiğinizde ekran kartı sürücüsünün shader önbelleğini ve oyunun kendi önbelleğini de etkilediğinizi unutmayın.`,
            `To know whether a settings change helps you need repeatable measurement under identical conditions. Use the same saved scene or in-game benchmark, the same driver and the same power profile, run it at least three to five times, let temperatures stabilise and close background applications. Use PresentMon, CapFrameX or NVIDIA FrameView on Windows and MangoHud, vkBasalt or in-game telemetry on Linux. Remember that changing graphics driver settings also affects the driver shader cache and the game's own cache.`
          ),
          code(
            "MangoHud yapılandırması ve günlük kaydı",
            "MangoHud configuration and logging",
            `mkdir -p ~/.config/MangoHud
cat > ~/.config/MangoHud/MangoHud.conf <<'EOF'
fps_limit=141
fps
frametime
frametime_graph
gpu_temp
gpu_power
cpu_temp
vram
ram
vulkan_driver
output_folder=/home/user/gaming-logs
autostart_log=0
log_duration=60
EOF
MANGOHUD=1 MANGOHUD_CONFIGFILE=$HOME/.config/MangoHud/MangoHud.conf mangohud %command%
mangohud --dlsym %command%`,
            "Bu dosya FPS'yi 141'e sınırlar, kare süresi grafiğini, sıcaklıkları ve bellek kullanımını gösterir. Oyunu Steam'de başlatırken komut satırına MANGOHUD=1 eklemek yeterlidir; MangoHud günlükleri gaming-logs dizinine CSV olarak yazar. Kayıt süresini ve aralığını değiştirerek daha uzun sahneleri ölçebilirsiniz; ekran görüntüsü almak için Shift+F12 gibi kısayolları kullanabilirsiniz.",
            "This file caps FPS at 141, shows the frame time graph, temperatures and memory usage. Adding MANGOHUD=1 to the Steam launch options is enough; MangoHud writes CSV logs into the gaming-logs directory. Change the log duration and interval to measure longer scenes; you can use keybinds such as Shift+F12 for screenshots."
          ),
          table(
            ["Araç", "Platform", "Güçlü yönü", "Kullanım notu"],
            ["Tool", "Platform", "Strength", "Usage note"],
            [
              ["MangoHud", "Linux (Vulkan/OpenGL)", "Oyun içi overlay, CSV günlük, sınır", "Steam başlatma seçeneklerine MANGOHUD=1"],
              ["PresentMon", "Windows", "Sunum zamanı ve kare süresi", "Komut satırı CSV çıktısı"],
              ["CapFrameX", "Windows", "Capture, analiz ve karşılaştırma", "PresentMon tabanlı arayüz"],
              ["NVIDIA FrameView", "Windows", "NVIDIA kartlarda gecikme ve güç", "Sürücü ile birlikte gelir"],
              ["Gamemode", "Linux", "CPU governor ve öncelik optimizasyonu", "gamemoderun %command%"],
              ["gamescope", "Linux", "Odaklanmış kompozitör ve VRR", "Steam Deck ve Wayland için"]
            ],
            [
              ["MangoHud", "Linux (Vulkan/OpenGL)", "In-game overlay, CSV logs, cap", "Add MANGOHUD=1 to Steam launch options"],
              ["PresentMon", "Windows", "Presentation time and frame time", "Command line CSV output"],
              ["CapFrameX", "Windows", "Capture, analysis and comparison", "PresentMon-based interface"],
              ["NVIDIA FrameView", "Windows", "Latency and power on NVIDIA cards", "Bundled with the driver"],
              ["Gamemode", "Linux", "CPU governor and priority tuning", "gamemoderun %command%"],
              ["gamescope", "Linux", "Focused compositor and VRR", "For Steam Deck and Wayland"]
            ]
          ),
          callout(
            "tip",
            "Tek değişkenli test yapın",
            "Test one variable at a time",
            "Aynı anda sürücü, oyun ayarı, kare sınırı ve kompozitör ayarını değiştirirseniz hangi değişikliğin etkili olduğunu göremezsiniz. Her adımda yalnızca bir ayarı değiştirin ve not alın.",
            "If you change the driver, game setting, frame cap and compositor together you cannot tell which change mattered. Change only one setting per step and write it down."
          )
        ]
      ),
      section(
        "settings-budget",
        "list",
        "Grafik ayarlarının maliyeti ve öncelik sırası",
        "The cost of graphics settings and priority order",
        [
          p(
            `Her grafik ayarının performans maliyeti ve görsel etkisi farklıdır. Amaç tüm ayarları en düşüğe çekmek değil, düşük maliyetle yüksek görsel kazanç sağlayan ayarları yükseltip pahalı ayarları gerektiği kadar düşürmektir. Genel kural olarak gölgeler, yansımalar, hacimsel sis, ekran alanı yansımaları (SSR), küresel aydınlatma ve ışın izleme (ray tracing) en pahalı ayarlardır; doku kalitesi ise çoğunlukla VRAM'e bağlıdır ve yeterli VRAM varsa düşürmek görüntüyü bozar ama FPS'yi çok az değiştirir.`,
            `Every graphics setting has a different performance cost and visual impact. The goal is not to set everything to low but to raise settings that give high visual gain at low cost and lower expensive ones as needed. As a general rule shadows, reflections, volumetric fog, screen space reflections (SSR), global illumination and ray tracing are the most expensive settings; texture quality mostly depends on VRAM and lowering it hurts image quality while changing FPS very little when you have enough VRAM.`
          ),
          table(
            ["Ayar", "GPU maliyeti", "Görsel etki", "Öneri"],
            ["Setting", "GPU cost", "Visual impact", "Recommendation"],
            [
              ["Çözünürlük / render ölçeği", "Çok yüksek", "Çok yüksek", "Yükseltme varken doğal çözünürlük iyi"],
              ["Gölgeler", "Yüksek", "Orta-yüksek", "Orta veya düşük; uzak gölgeler kısılabilir"],
              ["Yansımalar / SSR", "Yüksek", "Orta-yüksek", "Düşük-orta; su ve ıslak yüzeylerde belirgin"],
              ["Hacimsel sis / bulut", "Yüksek", "Orta", "Düşük; görüşü de netleştirir"],
              ["Işın izleme", "Çok yüksek", "Yüksek", "Yalnızca yeterli GPU ve FG ile"],
              ["Doku kalitesi", "VRAM'e bağlı", "Yüksek", "VRAM yeterliyse yüksek"],
              ["Dokulama (anisotropic)", "Düşük", "Orta-yüksek", "16x'e kadar çoğunlukla ücretsiz"],
              ["Kenar yumuşatma", "Düşük-yüksek", "Yüksek", "TAA/FXAA veya kalite modu"],
              ["Hareket bulanıklığı", "Düşük", "Kişisel", "Rekabetçi oyunda kapalı"],
              ["Derinlik / doku filtreleme", "Düşük", "Orta", "Yüksek kalabilir"]
            ],
            [
              ["Resolution / render scale", "Very high", "Very high", "Native resolution is fine when using upscaling"],
              ["Shadows", "High", "Medium-high", "Medium or low; reduce distant shadows"],
              ["Reflections / SSR", "High", "Medium-high", "Low-medium; noticeable on water and wet surfaces"],
              ["Volumetric fog / clouds", "High", "Medium", "Low; also improves visibility"],
              ["Ray tracing", "Very high", "High", "Only with a capable GPU and frame generation"],
              ["Texture quality", "VRAM dependent", "High", "High if you have enough VRAM"],
              ["Anisotropic filtering", "Low", "Medium-high", "Mostly free up to 16x"],
              ["Anti-aliasing", "Low-high", "High", "TAA/FXAA or quality mode"],
              ["Motion blur", "Low", "Personal", "Off in competitive games"],
              ["Depth / texture filtering", "Low", "Medium", "Can stay high"]
            ]
          ),
          p(
            `CPU'ya duyarlı oyunlarda (strateji, simülasyon, yoğun kalabalık sahneler) "CPU bound" durumu oluşur: ekran kartı boşta beklerken CPU kare süresini belirler. Bu durumda gölgeleri düşürmek FPS'yi artırmaz; kalabalık sayısı, mesafe (draw distance), fizik ve yapay zekâ yoğunluğu gibi CPU ayarlarını düşürmek gerekir. Hangi bileşenin sınırladığını görmek için MangoHud'da GPU kullanım yüzdesine ve CPU çekirdek kullanımına bakın: GPU kullanımı %90'ın altındaysa büyük olasılıkla CPU veya kare sınırı sınırlıyorsunuzdur.`,
            `CPU-sensitive games (strategy, simulation, crowded scenes) become CPU bound: the GPU waits while the CPU determines frame time. In that case lowering shadows does not raise FPS; lower CPU settings such as crowd density, draw distance, physics and AI complexity. To see which component is limiting you, check GPU utilisation and CPU core usage in MangoHud: if GPU utilisation is below 90%, you are probably CPU limited or capped.`
          ),
          callout(
            "info",
            "V-Sync ve kare sınırı GPU kullanımını düşürür",
            "V-Sync and frame caps lower GPU utilisation",
            "FPS 60'a sabitlendiğinde GPU kullanımının %50 görünmesi normaldir. Bu bir darboğaz değildir; GPU'nun kareyi monitörün temposunda yetiştirdiğini gösterir. Darboğazı ölçmek için kare sınırını geçici olarak kaldırın.",
            "When FPS is locked to 60, seeing GPU usage around 50% is normal. That is not a bottleneck; it shows the GPU is keeping up with the monitor pace. To measure a bottleneck, temporarily remove the frame cap."
          )
        ]
      ),
      section(
        "resolution-upscaling",
        "layers",
        "Çözünürlük, render ölçeği ve yükseltme: DLSS, FSR, XeSS",
        "Resolution, render scale and upscaling: DLSS, FSR, XeSS",
        [
          p(
            `Modern oyunlarda performansın en büyük kaldıracı render çözünürlüğüdür. Doğal çözünürlükte her piksel tam olarak hesaplanır; yükseltme teknolojileri ise oyunu daha düşük iç çözünürlükte render edip görüntüyü yeniden inşa eder. DLSS (NVIDIA), FSR (AMD, geniş donanım desteği) ve XeSS (Intel, donanıma bağlı olarak ARC veya diğer GPU'larda çalışır) farklı algoritmalar kullanır. Kalite modu genellikle görüntüyü doğal çözünürlüğe yakın tutarken belirgin FPS kazancı sağlar; performans modu daha fazla kazanç verir ancak ince detaylarda titreme ve bulanıklık oluşturabilir.`,
            `The single biggest performance lever in modern games is render resolution. Native resolution computes every pixel; upscaling technologies render the game at a lower internal resolution and reconstruct the image. DLSS (NVIDIA), FSR (AMD, broad hardware support) and XeSS (Intel, running on ARC or other GPUs depending on hardware) use different algorithms. Quality mode usually keeps the image close to native while providing significant FPS gain; performance mode gives more gain but can introduce shimmering and softness in fine detail.`
          ),
          table(
            ["Teknoloji", "Donanım", "Kalite modu", "Kullanım önerisi"],
            ["Technology", "Hardware", "Quality mode", "Recommendation"],
            [
              ["DLSS", "NVIDIA RTX", "Yüksek kalite", "Destekleyen oyunda kalite modu ilk tercih"],
              ["FSR", "AMD, NVIDIA, Intel", "İyi-çok iyi", "Geniş uyumluluk; sürüme göre değişir"],
              ["XeSS", "Intel ARC ve diğer GPU'lar", "İyi-çok iyi", "ARC'da donanım hızlandırmalı"],
              ["Render ölçeği", "Tüm GPU'lar", "Oyuna bağlı", "Yükseltme yoksa %70-85 denge"],
              ["Dinamik çözünürlük", "Tüm GPU'lar", "Değişken", "Sabit kare süresi hedefi için"],
              ["Keskinleştirme", "Tüm GPU'lar", "İnce ayar", "Aşırıya kaçmayın, haleler oluşur"]
            ],
            [
              ["DLSS", "NVIDIA RTX", "High quality", "Quality mode is the first choice where supported"],
              ["FSR", "AMD, NVIDIA, Intel", "Good-very good", "Broad compatibility; varies by version"],
              ["XeSS", "Intel ARC and other GPUs", "Good-very good", "Hardware accelerated on ARC"],
              ["Render scale", "All GPUs", "Game dependent", "70-85% balance when no upscaler exists"],
              ["Dynamic resolution", "All GPUs", "Variable", "For a fixed frame time target"],
              ["Sharpening", "All GPUs", "Fine tune", "Do not overdo it; can create halos"]
            ]
          ),
          p(
            `Kare oluşturma (frame generation: DLSS Frame Generation, FSR Frame Generation) ile yükseltme farklı şeylerdir. Yükseltme aynı girdiyle daha düşük çözünürlükten görüntü üretirken, kare oluşturma iki gerçek kare arasına yapay kareler ekler. Bu, ekranda daha yüksek görünen FPS ve akıcılık sağlar ancak oyuna girdi gecikmesini azaltmaz; aksine çoğu senaryoda gecikmeyi bir miktar artırabilir. Rekabetçi oyunlarda kare oluşturma genellikle kapalı tutulur; tek oyunculu ve sinematik oyunlarda sinir sistemine ek bir yük getirmeden akıcılık hissini artırabilir.`,
            `Frame generation (DLSS Frame Generation, FSR Frame Generation) is different from upscaling. Upscaling reconstructs an image from a lower resolution with the same input, while frame generation inserts synthetic frames between two real frames. It gives higher apparent FPS and smoothness on screen, but it does not reduce input latency; in most cases it can add a little latency. Frame generation is usually left off in competitive games; in single-player and cinematic games it can improve perceived smoothness without adding felt burden.`
          ),
          code(
            "gamescope ile ölçekleme ve FSR",
            "Scaling and FSR with gamescope",
            `gamescope -W 2560 -H 1440 -w 1920 -h 1080 -F fsr -f --adaptive-sync -- %command%
gamescope -W 1920 -H 1080 -w 1280 -h 720 -F fsr --sharpness 0.5 -f -- %command%
gamescope --help | grep -E 'fsr|adaptive|nested'`,
            "gamescope iç içe çözünürlüğü (örneğin 1920x1080) 2560x1440 çıkışa FSR ile ölçekler. Bu, oyunun yerel FSR desteği yoksa da yükseltme sağlar; ancak oyun arayüzü ve yazılar dahil tüm kareyi ölçeklediği için keskinlik kaybı olabilir. adaptive-sync seçeneği VRR'yi etkinleştirir; Wayland'da doğrudan tarama yapılabiliyorsa ek kompozisyon gecikmesi eklenmez.",
            "gamescope scales the internal resolution (for example 1920x1080) to 2560x1440 output with FSR. This provides upscaling even when the game lacks native FSR support; however because the whole frame including UI and text is scaled, sharpness may suffer. adaptive-sync enables VRR; if direct scanout is possible on Wayland, no extra compositor latency is added."
          ),
          callout(
            "warn",
            "Kare oluşturma FPS'yi ikiye katlar, gecikmeyi değil",
            "Frame generation doubles FPS, not responsiveness",
            "Kare oluşturma açıkken sayaçta 120 FPS görürsünüz ama gerçek kare hızı 60 olabilir. Bu yüzden gecikme ölçümlerinde ve rekabetçi oyunlarda kare oluşturmayı kapatıp gerçek kare süresini ölçün.",
            "With frame generation on you see 120 FPS on the counter but the real frame rate may be 60. That is why you should disable frame generation for latency measurements and competitive play and measure the real frame time."
          )
        ]
      ),
      section(
        "vsync-vrr",
        "monitor",
        "V-Sync, VRR ve G-Sync/FreeSync: doğru kombinasyon",
        "V-Sync, VRR and G-Sync/FreeSync: the correct combination",
        [
          p(
            `V-Sync kareleri monitörün dikey boşaltma aralığına hizalar; yırtılmayı önler ancak kare hızı yenileme hızının altına düştüğünde kare süresini iki kata kadar uzatabilir ve girdi gecikmesini artırır. VRR (Variable Refresh Rate) ise monitörün yenileme hızını kare hızına uyarlar; G-Sync ve FreeSync bu teknolojinin NVIDIA ve AMD markalarıdır. VRR'nin çalışması için ekran kartı, kablo ve monitörün uyumlu olması, oyunun tam ekran (veya destekleyen penceresiz tam ekran) modunda çalışması ve FPS'nin monitörün VRR aralığında kalması gerekir.`,
            `V-Sync aligns frames to the monitor's vertical blanking interval; it prevents tearing but when frame rate drops below the refresh rate it can double frame time and increase input latency. VRR (Variable Refresh Rate) adapts the monitor refresh rate to the frame rate; G-Sync and FreeSync are the NVIDIA and AMD brands of this technology. For VRR to work, the GPU, cable and monitor must be compatible, the game must run in fullscreen (or supported borderless fullscreen) and FPS must stay within the monitor's VRR range.`
          ),
          p(
            `Pratikte en tutarlı kurulum şudur: VRR açık, sürücüde V-Sync açık (VRR'nin alt sınırda ve üst sınırda yırtılmayı engellemesi için) ve FPS monitörün en yüksek yenileme hızının 2-4 altına sınırlanır. Örneğin 144 Hz monitörde 141 FPS sınırı kullanılır. Bu kombinasyon hem yırtılmayı hem de V-Sync'in getirdiği büyük gecikme sıçramasını büyük ölçüde azaltır. Rekabetçi oyunlarda V-Sync kapatılıp daha yüksek FPS hedeflenebilir; bu durumda yırtılma ve input lag arasında bilinçli bir denge kurulur.`,
            `In practice the most consistent setup is: VRR on, V-Sync on in the driver (so VRR prevents tearing at the low and high ends) and FPS capped 2-4 below the monitor's maximum refresh rate. For example use a 141 FPS cap on a 144 Hz monitor. This combination largely removes both tearing and the large latency spikes of V-Sync. In competitive games you can turn V-Sync off and aim for higher FPS; that makes a deliberate trade-off between tearing and input lag.`
          ),
          table(
            ["Senaryo", "VRR", "V-Sync", "Kare sınırı", "Sonuç"],
            ["Scenario", "VRR", "V-Sync", "Frame cap", "Result"],
            [
              ["Tek oyunculu, 60-144 Hz", "Açık", "Sürücüde açık", "Yenileme - 3", "Yırtılma yok, düşük gecikme"],
              ["Rekabetçi FPS, yüksek FPS", "Açık", "Kapalı", "Yok veya yüksek", "En düşük gecikme, hafif yırtılma"],
              ["Düşük FPS (VRR altı)", "Açık", "Açık", "Yok", "LFC devreye girer, V-Sync benzeri"],
              ["Monitör VRR desteklemiyor", "Kapalı", "Açık", "Yenileme - 1", "Yırtılma yok, gecikme yüksek"],
              ["Kayıt/yayın", "Açık", "Sürücüde açık", "Sabit 60/120", "Tutarlı kayıt, kare atlaması az"]
            ],
            [
              ["Single-player, 60-144 Hz", "On", "On in driver", "Refresh - 3", "No tearing, low latency"],
              ["Competitive FPS, high FPS", "On", "Off", "None or high", "Lowest latency, slight tearing"],
              ["Low FPS (below VRR)", "On", "On", "None", "LFC engages, similar to V-Sync"],
              ["Monitor has no VRR", "Off", "On", "Refresh - 1", "No tearing, higher latency"],
              ["Recording/streaming", "On", "On in driver", "Fixed 60/120", "Consistent capture, fewer dropped frames"]
            ]
          ),
          code(
            "Linux'ta VRR ve kare sınırı",
            "VRR and frame cap on Linux",
            `# MangoHud: cap just below the refresh rate
MANGOHUD_CONFIG=fps_limit=141,gpu_stats,gpu_temp,frametime mangohud %command%
# gamescope: allow adaptive sync and focus the game
gamescope -f --adaptive-sync -- %command%
# Mesa: disable V-Sync when testing competitive latency
vblank_mode=0 %command%
# KDE Plasma: inspect output VRR support (Wayland)
kscreen-doctor -o | grep -i -E 'vrr|adaptive|refresh'`,
            "vblank_mode=0 yalnızca Mesa tabanlı GL/Vulkan oyunlarında V-Sync'yi kapatır; NVIDIA sürücüsünde ilgili sürücü ayarı veya oyun içi ayar kullanılır. MangoHud fps_limit değeri monitörün en yüksek moduna göre ayarlanmalıdır; 144 Hz için 141, 165 Hz için 162, 60 Hz için 59 mantıklı başlangıçlardır. gamescope adaptive-sync seçeneği yalnızca bağlı çıkış VRR destekliyorsa etki eder.",
            "vblank_mode=0 disables V-Sync only in Mesa-based GL/Vulkan games; on NVIDIA drivers use the driver setting or the in-game option. The MangoHud fps_limit value should match the monitor's maximum mode; 141 for 144 Hz, 162 for 165 Hz and 59 for 60 Hz are reasonable starting points. gamescope adaptive-sync only has an effect if the connected output supports VRR."
          ),
          callout(
            "tip",
            "VRR aralığını ve LFC'yi kontrol edin",
            "Check the VRR range and LFC",
            "Monitörün VRR aralığı (örneğin 48-144 Hz) ve düşük kare hızı telafisi (LFC) destekleyip desteklemediği önemlidir. Kare hızı aralığın altına düşerse VRR devre dışı kalır ve görüntü V-Sync gibi davranır. Monitörün kılavuzundan veya test aracından aralığı doğrulayın.",
            "The monitor's VRR range (for example 48-144 Hz) and whether it supports low framerate compensation (LFC) matter. If frame rate drops below the range, VRR stops working and the display behaves like V-Sync. Verify the range in the monitor manual or with a test tool."
          )
        ]
      ),
      section(
        "frame-caps-latency",
        "zap",
        "Kare sınırı, Reflex, Anti-Lag ve giriş gecikmesi",
        "Frame caps, Reflex, Anti-Lag and input latency",
        [
          p(
            `Girdi gecikmesi tek bir ayardan değil, zincirin tamamından oluşur: fare veya klavye taraması, işletim sistemi olay kuyruğu, oyun motoru simülasyonu, render kuyruğu, kompozitör, ekran kartı çıktısı ve monitörün tepki süresi. Bu zincirde en büyük kazanç genellikle kare hızını artırmak ve render kuyruğunu kısaltmaktan gelir. NVIDIA Reflex, AMD Anti-Lag (ve Anti-Lag 2) gibi teknolojiler CPU ile GPU arasındaki kuyruğu azaltarak aynı FPS'de gecikmeyi düşürür. Kare sınırı ise FPS'yi monitörün yetişebileceği seviyede tutarak hem tutarlılığı hem de gecikmeyi iyileştirebilir.`,
            `Input latency is not a single setting but the whole chain: mouse or keyboard polling, OS event queue, game engine simulation, render queue, compositor, GPU output and monitor response time. The biggest gain in this chain usually comes from increasing frame rate and shortening the render queue. Technologies such as NVIDIA Reflex and AMD Anti-Lag (and Anti-Lag 2) reduce the queue between CPU and GPU and lower latency at the same FPS. A frame cap can improve both consistency and latency by keeping FPS at a level the monitor can keep up with.`
          ),
          table(
            ["Gecikme kaynağı", "Tipik etki", "Azaltma yolu"],
            ["Latency source", "Typical impact", "How to reduce"],
            [
              ["Düşük FPS", "10-50 ms", "Ayarları düşür, yükseltme kullan"],
              ["Render kuyruğu", "5-20 ms", "Reflex/Anti-Lag, düşük gecikme modu"],
              ["Kompozitör", "1-10 ms", "Tam ekran, doğrudan tarama, gamescope"],
              ["V-Sync", "5-30 ms", "VRR + kare sınırı kullan"],
              ["Fare polling / USB", "1-8 ms", "1000 Hz fare, uygun USB portu"],
              ["Monitör tepki süresi", "1-10 ms", "Düşük tepki süreli mod"],
              ["Kare oluşturma", "5-30 ms ek", "Rekabetçi oyunda kapat"]
            ],
            [
              ["Low FPS", "10-50 ms", "Lower settings, use upscaling"],
              ["Render queue", "5-20 ms", "Reflex/Anti-Lag, low latency mode"],
              ["Compositor", "1-10 ms", "Fullscreen, direct scanout, gamescope"],
              ["V-Sync", "5-30 ms", "Use VRR + frame cap"],
              ["Mouse polling / USB", "1-8 ms", "1000 Hz mouse, suitable USB port"],
              ["Monitor response time", "1-10 ms", "Low response time mode"],
              ["Frame generation", "5-30 ms added", "Disable in competitive play"]
            ]
          ),
          p(
            `Kare sınırını nerede uyguladığınız da önemlidir. Sürücü tabanlı sınır (NVIDIA Kontrol Paneli veya AMD Software) çoğu oyunda oyun içi sınırdan daha tutarlıdır; MangoHud sınırı ise Linux'ta tüm oyunlara tek yerden uygulanır. Çok düşük bir sınır (örneğin 60 Hz'de 30 FPS) gecikmeyi artırır ve akıcılığı bozar; çok yüksek veya sınırsız FPS ise gereksiz güç tüketir, VRR üst sınırını aşarak yırtılmaya ve düşük kare süresi tutarlılığına yol açar. Oyun türüne göre 60, 90, 120 veya 141 gibi sabit hedefler seçin.`,
            `Where you apply the frame cap also matters. A driver-level cap (NVIDIA Control Panel or AMD Software) is more consistent than in-game caps in most titles; a MangoHud cap applies everywhere on Linux from one place. Too low a cap (for example 30 FPS on a 60 Hz display) increases latency and hurts smoothness; too high or uncapped FPS wastes power, exceeds the VRR upper limit and causes tearing and inconsistent frame times. Choose fixed targets such as 60, 90, 120 or 141 depending on the game genre.`
          ),
          code(
            "Gecikme ölçümü ve düşük gecikme araçları",
            "Latency measurement and low-latency tools",
            `# Linux: run with GameMode and check CPU governor
gamemoderun mangohud %command%
powerprofilesctl set performance
cat /sys/devices/system/cpu/cpu0/cpufreq/scaling_governor
# Check NVIDIA driver and GPU state
nvidia-smi --query-gpu=name,driver_version,utilization.gpu,power.draw,temperature.gpu --format=csv
# Check Mesa/Vulkan renderer
vulkaninfo --summary | grep -E 'deviceName|driverName|driverVersion'
glxinfo -B | grep -E 'OpenGL renderer|OpenGL version'`,
            "GameMode, oyun çalışırken CPU governor'ını performance moduna alır, süreç önceliğini yükseltir ve isteğe bağlı olarak bazı ek optimizasyonları uygular. NVIDIA sürücüsünde gecikme için oyun içi Reflex ayarı ve sürücüde düşük gecikmeli mod kullanılabilir. vulkaninfo ve glxinfo hangi sürücünün etkin olduğunu doğrular; yanlış sürücü (örneğin software renderer) performansı dramatik biçimde düşürür.",
            "GameMode switches the CPU governor to performance while a game runs, raises process priority and applies optional extra optimisations. On NVIDIA, use the in-game Reflex setting and the low latency mode in the driver. vulkaninfo and glxinfo confirm which driver is active; the wrong driver (for example a software renderer) drops performance dramatically."
          ),
          callout(
            "warn",
            "Düşük gecikme modunu kapatmayın demek doğru değil",
            "Low latency mode is not always better",
            "Sürücüdeki aşırı düşük gecikme modu bazı oyunlarda kare süresini düzensizleştirebilir. Her ayarı tek tek test edin; gecikmeyi ölçemiyorsanız en azından 1% low ve kare süresi grafiğinin bozulmadığını doğrulayın.",
            "The driver's ultra low latency mode can make frame times uneven in some games. Test each setting individually; if you cannot measure latency, at least verify that 1% lows and the frame time graph do not get worse."
          )
        ]
      ),
      section(
        "drivers-os",
        "cpu",
        "Sürücüler, çekirdek ve Linux oyun katmanı",
        "Drivers, kernel and the Linux gaming stack",
        [
          p(
            `Windows'ta ekran kartı sürücüsünü üreticinin resmî kanalından güncel tutmak, oyun modunu açmak ve güç planını yüksek performansa ayarlamak temel adımlardır. Linux'ta durum daha katmanlıdır: AMD için Mesa RADV/AMDGPU açık kaynak sürücüleri, NVIDIA için proprietary sürücü (veya açık kaynak Nouveau/NVK denemeleri) kullanılır. Proton, DXVK, VKD3D ve Gamescope gibi katmanlar Windows oyunlarını çalıştırır. Bu katmanların güncelliği, shader önbelleği ve çekirdek sürümü performansı doğrudan etkiler.`,
            `On Windows, keeping the GPU driver current from the vendor's official channel, enabling game mode and setting the power plan to high performance are the basic steps. On Linux the picture is more layered: AMD uses the Mesa RADV/AMDGPU open-source drivers, NVIDIA uses the proprietary driver (or open-source Nouveau/NVK experiments). Layers such as Proton, DXVK, VKD3D and Gamescope run Windows games. How current these layers are, shader caching and the kernel version directly affect performance.`
          ),
          bulletList([
            ["AMD: Mesa sürümünü ve çekirdeği güncel tutun; RADV çoğu oyunda resmî AMD sürücüsüyle yarışır.", "AMD: keep Mesa and the kernel current; RADV matches the official AMD driver in most games."],
            ["NVIDIA: resmî sürücüyü kullanın; Wayland'da sürücü sürümüne göre performans farkları olabilir.", "NVIDIA: use the official driver; Wayland performance can vary by driver version."],
            ["Proton: deneysel veya Proton-GE sürümleri yeni oyunlarda daha iyi performans verebilir; sabit bir sürümde kalın.", "Proton: experimental or Proton-GE builds can perform better in new games; stay on a stable version for consistency."],
            ["Shader önbelleği: ilk oynayışta oluşan derleme takılmaları normaldir; ikinci çalıştırmada düzelir.", "Shader cache: compilation stutter on the first playthrough is normal; it improves on the second run."],
            ["Güç yönetimi: dizüstünde prize takılı oynayın ve performance profilini seçin.", "Power management: play plugged in on laptops and select the performance profile."]
          ]),
          code(
            "Linux oyun başlatma seçenekleri",
            "Linux game launch options",
            `# Steam launch options: GameMode + MangoHud + gamescope
gamemoderun mangohud %command%
gamescope -W 2560 -H 1440 -f --adaptive-sync -- gamemoderun mangohud %command%
# Check GPU driver and kernel
uname -r
lspci -nnk | grep -A3 -E 'VGA|3D'
# Check Mesa version
glxinfo -B | grep -i mesa
# Power profile
powerprofilesctl list
# Check compositor and session
echo "$XDG_SESSION_TYPE $XDG_CURRENT_DESKTOP"`,
            "Steam başlatma seçenekleri %command% yerine oyun komutunu alır. gamescope ile birlikte kullanırken komutun doğru sırayla yazılması gerekir; aksi halde oyun başlamayabilir. XDG_SESSION_TYPE değeri wayland veya x11 olduğunu gösterir; Wayland'da tam ekran doğrudan tarama desteklenmiyorsa kompozitör ek gecikme ekleyebilir.",
            "Steam launch options receive the game command in place of %command%. When using gamescope the command order must be correct or the game may not start. XDG_SESSION_TYPE tells you whether the session is wayland or x11; on Wayland the compositor can add latency if fullscreen direct scanout is not supported."
          ),
          callout(
            "info",
            "Sürücü güncellemesi sonrası ilk ölçümü tekrarlayın",
            "Repeat the first measurement after a driver update",
            "Sürücü güncellemeleri hem performansı hem de shader önbelleğini değiştirir. Güncellemeden sonra eski karşılaştırma sonuçlarınızı referans almayın; aynı sahneyle yeni bir temel ölçüm alın.",
            "Driver updates change both performance and shader caches. After an update do not rely on old comparison numbers; take a new baseline with the same scene."
          )
        ]
      ),
      section(
        "stutter",
        "alert-circle",
        "Stutter, takılma ve mikro takılmalar",
        "Stutter, hitches and micro stutter",
        [
          p(
            `Stutter, kare süresinin kısa süreliğine aniden yükselmesidir; kullanıcı bunu görüntünün donması veya takılması olarak algılar. En yaygın nedenler shader derleme takılmaları, VRAM'in dolması, arka planda çalışan işlemler (tarayıcı, güncelleme, kayıt yazılımı), CPU güç yönetimi, depolama gecikmeleri, ısınma kaynaklı frekans düşüşü ve sürücü hatalarıdır. Stutter'ı teşhis etmek için kare süresi grafiğini kaydedin, aynı sahnede tekrarlayın ve sorunun belirli bir olayla (örneğin yeni bir bölgeye giriş veya patlama) eşleşip eşleşmediğine bakın.`,
            `Stutter is a brief sudden rise in frame time; the user perceives it as a freeze or hitch. The most common causes are shader compilation stutter, VRAM exhaustion, background processes (browser, updates, recording software), CPU power management, storage latency, thermal throttling and driver bugs. To diagnose stutter, log the frame time graph, repeat the same scene and check whether the issue matches a specific event (for example entering a new area or an explosion).`
          ),
          table(
            ["Belirti", "Olası neden", "İlk kontrol", "Çözüm"],
            ["Symptom", "Likely cause", "First check", "Fix"],
            [
              ["İlk oynayışta tekrarlayan takılma", "Shader derleme", "İkinci çalıştırmada azalıyor mu?", "Önbelleği ısıtın, sürücüyü güncelleyin"],
              ["Uzun oynayışta artan takılma", "VRAM veya RAM dolması", "VRAM kullanımı %95+ mı?", "Doku çözünürlüğünü düşürün"],
              ["Düzenli aralıklı sıçrama", "Arka plan görevi veya sürücü", "Görev yöneticisi / log", "Arka planı kapatın, sürücüyü test edin"],
              ["Sadece kalabalık sahnede", "CPU darboğazı", "CPU çekirdek kullanımı", "Kalabalık/mesafe ayarlarını düşürün"],
              ["Isındıktan sonra FPS düşüşü", "Termal throttle", "GPU/CPU sıcaklığı", "Fan ve termal bakım"],
              ["Yükleme sırasında donma", "Disk gecikmesi", "Disk kullanımı %100 mü?", "Oyunu SSD'ye taşıyın"]
            ],
            [
              ["Repeated hitches on first run", "Shader compilation", "Does it improve on the second run?", "Warm the cache, update the driver"],
              ["Worsening stutter over time", "VRAM or RAM exhaustion", "Is VRAM usage above 95%?", "Lower texture resolution"],
              ["Regular periodic spikes", "Background task or driver", "Task manager / logs", "Close background apps, test drivers"],
              ["Only in crowded scenes", "CPU bottleneck", "CPU core usage", "Lower crowd/distance settings"],
              ["FPS drop after warming up", "Thermal throttling", "GPU/CPU temperature", "Fans and thermal maintenance"],
              ["Freezes during loading", "Storage latency", "Is disk usage at 100%?", "Move the game to an SSD"]
            ]
          ),
          code(
            "Stutter teşhis komutları (Linux)",
            "Stutter diagnostic commands (Linux)",
            `# Watch GPU/CPU state during a run
watch -n 1 'nvidia-smi --query-gpu=utilization.gpu,memory.used,temperature.gpu,clocks.sm --format=csv,noheader'
# Or with AMD
radeontop
# Kernel and driver messages
journalctl -b -p warning --no-pager | tail -n 50
dmesg | grep -i -E 'amdgpu|i915|xe|nvidia|error|fault'
# Check power profile and CPU governor
powerprofilesctl get
cat /sys/devices/system/cpu/cpu0/cpufreq/scaling_governor
# Check memory and swap pressure
free -h
vmstat 1 5`,
            "Bu komutlar oyun sırasında GPU kullanımını, sıcaklığı ve bellek tüketimini izler. Sürücü veya çekirdek günlüklerinde fault, reset veya firmware hatası olup olmadığına bakın. Bellek baskısı varsa oyun sırasında tarayıcı sekmelerini kapatmak veya zram/swap durumunu incelemek gerekir. Ani clock düşüşleri ısınma veya güç limitine işaret eder.",
            "These commands watch GPU utilisation, temperature and memory consumption during gameplay. Look for faults, resets or firmware errors in driver or kernel logs. If there is memory pressure, close browser tabs during play or inspect zram/swap. Sudden clock drops point to thermal or power limits."
          ),
          callout(
            "warn",
            "Shader önbelleğini silmek kalıcı çözüm değildir",
            "Clearing the shader cache is not a permanent fix",
            "Önbelleği temizlemek takılmayı geçici olarak artırır, çünkü oyun shader'ları yeniden derler. Kalıcı sorun sürücü kaynaklıysa sürücü sürümünü değiştirmek veya Proton sürümünü sabitlemek daha doğrudur.",
            "Clearing the cache temporarily increases stutter because the game recompiles shaders. If the underlying issue is driver-related, changing the driver version or pinning the Proton version is the right fix."
          )
        ]
      ),
      section(
        "profiles",
        "list",
        "Oyun türüne göre ayar profilleri",
        "Settings profiles by game genre",
        [
          p(
            `Her oyun türü farklı bir hedef ister. Rekabetçi nişancı oyunlarında gecikme ve yüksek FPS önceliklidir; görsel efektlerden fedakârlık kabul edilebilir. Tek oyunculu hikâye oyunlarında görüntü kalitesi ve tutarlı 60 FPS daha önemlidir. Simülasyon ve strateji oyunlarında CPU yükü ve kalabalık yoğunluğu belirleyicidir. Dizüstü ve el konsolunda ise güç tüketimi, gürültü ve pil ömrü öne çıkar. Aşağıdaki profiller başlangıç noktasıdır; kendi donanımınızda ölçüm yaparak ince ayar yapın.`,
            `Every genre wants a different target. Competitive shooters prioritise latency and high FPS; visual effects can be sacrificed. Single-player narrative games care more about image quality and consistent 60 FPS. Simulation and strategy games are limited by CPU load and crowd density. On laptops and handhelds, power draw, noise and battery life come first. The profiles below are starting points; fine-tune them by measuring on your own hardware.`
          ),
          table(
            ["Profil", "Hedef", "Öncelikli ayarlar", "Kaçınılacaklar"],
            ["Profile", "Target", "Priority settings", "Avoid"],
            [
              ["Rekabetçi FPS", "En düşük gecikme", "Düşük gölge/yansıma, yüksek FPS sınırı", "Kare oluşturma, hareket bulanıklığı"],
              ["Hikâye / aksiyon", "Tutarlı 60-120 FPS", "Kalite yükseltme, orta gölge, VRR", "Aşırı ışın izleme"],
              ["Simülasyon / strateji", "CPU ve kalabalık", "Draw distance, birim sayısı, gölge", "Sınırsız FPS, boş ayar kısma"],
              ["El konsolu / dizüstü", "Dengeli güç", "900p/1080p, 30-60 FPS sınırı", "Yüksek güç limiti, gereksiz kare oluşturma"],
              ["Yayın / kayıt", "Kararlılık", "Sabit 60 FPS, V-Sync, VRAM payı", "Dinamik çözünürlük, aşırı grader"]
            ],
            [
              ["Competitive FPS", "Lowest latency", "Low shadows/reflections, high FPS cap", "Frame generation, motion blur"],
              ["Story / action", "Consistent 60-120 FPS", "Quality upscaling, medium shadows, VRR", "Excessive ray tracing"],
              ["Simulation / strategy", "CPU and crowds", "Draw distance, unit count, shadows", "Uncapped FPS, pointless lowering"],
              ["Handheld / laptop", "Balanced power", "900p/1080p, 30-60 FPS cap", "High power limits, unnecessary frame generation"],
              ["Streaming / recording", "Stability", "Fixed 60 FPS, V-Sync, VRAM headroom", "Dynamic resolution, heavy sharpening"]
            ]
          ),
          code(
            "Oyun başına ayrı MangoHud profili",
            "Per-game MangoHud profiles",
            `# Competitive profile
cat > ~/.config/MangoHud/competitive.conf <<'EOF'
fps_limit=141
frametime
gpu_stats
cpu_stats
gpu_temp
cpu_temp
no_display=0
EOF
# Story profile with a lower cap
cat > ~/.config/MangoHud/story.conf <<'EOF'
fps_limit=60
frametime
frametime_graph
gpu_power
vram
EOF
# Launch with a specific profile
MANGOHUD_CONFIGFILE=$HOME/.config/MangoHud/competitive.conf mangohud %command%`,
            "Steam'de her oyunun başlatma seçeneklerine farklı MANGOHUD_CONFIGFILE değeri yazabilirsiniz. Rekabetçi profilde kare sınırı monitörünüzün yenileme hızına göre ayarlanır; hikâye profilinde sabit 60 FPS, fan gürültüsünü ve güç tüketimini azaltır. Profil dosyalarını sürüm kontrolünde tutmak için dotfiles deponuzda saklayabilirsiniz.",
            "You can set a different MANGOHUD_CONFIGFILE in each game's Steam launch options. In the competitive profile set the cap according to your monitor refresh rate; in the story profile a fixed 60 FPS reduces fan noise and power draw. Keep profile files in your dotfiles repository for version control."
          )
        ]
      ),
      section(
        "troubleshooting",
        "circle-help",
        "Sorun giderme: yırtılma, VRR sorunları ve yüksek gecikme",
        "Troubleshooting: tearing, VRR issues and high latency",
        [
          p(
            `Görüntü ve performans sorunlarında önce en basit katmandan başlayın: kabloyu, bağlantı portunu, monitörün OSD ayarlarını, oyunun tam ekran modunu ve sürücü ayarlarını kontrol edin. DisplayPort genellikle HDMI'dan daha geniş VRR ve yüksek yenileme hızı desteği sunar; bazı HDMI portları yalnızca belirli bant genişliğinde VRR verir. Monitörün OSD menüsünde Overdrive, Adaptive-Sync veya FreeSync seçeneklerinin açık olduğundan emin olun.`,
            `For display and performance issues start at the simplest layer: check the cable, port, monitor OSD settings, the game's fullscreen mode and driver settings. DisplayPort usually offers wider VRR and higher refresh rate support than HDMI; some HDMI ports only provide VRR at certain bandwidths. Make sure Overdrive, Adaptive-Sync or FreeSync options are enabled in the monitor OSD menu.`
          ),
          table(
            ["Belirti", "Olası neden", "Çözüm"],
            ["Symptom", "Likely cause", "Fix"],
            [
              ["Ekran yırtılıyor", "V-Sync kapalı, FPS VRR üstünde", "VRR + sürücüde V-Sync + kare sınırı"],
              ["VRR etkin görünmüyor", "Kablo/port uyumsuz, pencere modu", "DisplayPort, tam ekran, OSD'de FreeSync açık"],
              ["Gecikme yüksek", "V-Sync açık, düşük FPS, kare oluşturma", "VRR + sınır, Reflex, FG kapat"],
              ["Parlaklık titriyor", "VRR flicker (özellikle OLED/VA)", "Kare sınırı, VRR kapatma veya aralık daraltma"],
              ["Oyun 60 Hz'de kalıyor", "Monitör modu veya kablo", "Windows ekran ayarı / xrandr / KDE ayarı"],
              ["Sadece pencerede takılma", "Kompozitör ve vsync", "Tam ekran veya gamescope kullanın"],
              ["FPS düşük ve GPU %30", "CPU darboğazı veya güç profili", "Güç profili, CPU ayarları, arka plan"],
              ["Siyah ekran / sürücü çökmesi", "Sürücü veya aşırı hız aşırtma", "Sürücüyü geri alın, OC'yi sıfırlayın"]
            ],
            [
              ["Screen tears", "V-Sync off, FPS above VRR range", "VRR + driver V-Sync + frame cap"],
              ["VRR does not seem active", "Cable/port mismatch, windowed mode", "DisplayPort, fullscreen, FreeSync enabled in OSD"],
              ["High latency", "V-Sync on, low FPS, frame generation", "VRR + cap, Reflex, turn off FG"],
              ["Brightness flickers", "VRR flicker (especially OLED/VA)", "Frame cap, disable VRR or narrow the range"],
              ["Game stuck at 60 Hz", "Monitor mode or cable", "Windows display settings / xrandr / KDE setting"],
              ["Stutter only in a window", "Compositor and vsync", "Use fullscreen or gamescope"],
              ["Low FPS and GPU at 30%", "CPU bottleneck or power profile", "Power profile, CPU settings, background"],
              ["Black screen / driver crash", "Driver or overclock", "Roll back the driver, reset OC"]
            ]
          ),
          code(
            "Görüntü ve sürücü teşhisi",
            "Display and driver diagnostics",
            `# List display modes and current mode (X11)
xrandr --query
# Inspect active display on KDE Wayland
kscreen-doctor -o
# Check NVIDIA driver version and VRR-related settings
nvidia-settings --query CurrentMetaMode
nvidia-smi --query-gpu=driver_version,name --format=csv
# Check compositor logs for errors
journalctl --user -b -p warning --no-pager | tail -n 40
# Verify Vulkan device and driver
vulkaninfo --summary 2>/dev/null | head -n 40`,
            "xrandr --query yalnızca X11 oturumunda çalışır; Wayland'da kscreen-doctor veya compositor ayarlarını kullanın. nvidia-settings --query CurrentMetaMode etkin ekran modunu ve VRR ile ilgili meta mod ayarlarını gösterir. Sürücü veya kompozitör günlüklerindeki hatalar siyah ekran ve yırtılma sorunlarının kaynağını gösterebilir. Vulkaninfo çıktısında yazılım renderer (llvmpipe) görürseniz donanım hızlandırma devrede değildir.",
            "xrandr --query works only in X11 sessions; on Wayland use kscreen-doctor or compositor settings. nvidia-settings --query CurrentMetaMode shows the active display mode and VRR-related metamode settings. Errors in driver or compositor logs can reveal the cause of black screens and tearing. If you see a software renderer (llvmpipe) in vulkaninfo, hardware acceleration is not active."
          ),
          callout(
            "tip",
            "Sorunu yalıtın",
            "Isolate the problem",
            "Yırtılma veya gecikme sorununda önce tüm ayarları varsayılana döndürün, tek bir oyun ve tek bir monitörle deneyin. Sorun devam ediyorsa sürücü, kablo veya monitör donanımına bakın; sorun kayboluyorsa değişiklikleri tek tek geri ekleyin.",
            "For tearing or latency issues, first reset everything to defaults and test with a single game and monitor. If the issue persists, look at the driver, cable or monitor hardware; if it disappears, add the changes back one by one."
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
            ["Oyun içi FPS, kare süresi ve 1% low değerlerini aynı sahnede ölçtüm", "I measured in-game FPS, frame time and 1% lows in the same scene"],
            ["Monitörün yenileme hızını, VRR aralığını ve kabloyu doğruladım", "I verified the monitor refresh rate, VRR range and cable"],
            ["Önce en pahalı ayarları (gölge, yansıma, hacimsel efekt) ölçerek düşürdüm", "I lowered the most expensive settings (shadows, reflections, volumetric effects) by measuring"],
            ["VRAM yetersizse doku kalitesini düşürdüm, yeterliyse yüksek bıraktım", "I lowered texture quality if VRAM was short and kept it high if there was room"],
            ["Yükseltme teknolojisinde kalite modunu test ettim", "I tested the quality mode of the upscaling technology"],
            ["VRR açık, sürücüde V-Sync açık ve yenileme hızının 2-4 altında kare sınırı kurdum", "I enabled VRR, driver V-Sync and a frame cap 2-4 below refresh rate"],
            ["Rekabetçi oyunlarda kare oluşturmayı kapattım ve Reflex/Anti-Lag durumunu kontrol ettim", "I disabled frame generation in competitive games and checked Reflex/Anti-Lag"],
            ["Fare polling hızını ve USB bağlantısını kontrol ettim", "I checked mouse polling rate and USB connection"],
            ["Sürücü, çekirdek ve Proton sürümünü güncelledim", "I updated the driver, kernel and Proton version"],
            ["Arka plan uygulamalarını ve güç profilini oyun sırasında sadeleştirdim", "I reduced background apps and set the power profile for gaming"],
            ["Takılmaların shader, VRAM, CPU veya ısı kaynaklı olup olmadığını ayırdım", "I distinguished whether stutter comes from shaders, VRAM, CPU or thermals"],
            ["Değişikliklerden önce ve sonra ölçüm kaydettim", "I saved measurements before and after the changes"]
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
            `Aşağıdaki iki ana video konuyu iki dilde ele alır: ilki İngilizce olarak yenileme hızı, V-Sync, G-Sync ve FreeSync ayarlarının ne işe yaradığını anlatır; ikincisi Türkçe olarak oyun grafik ayarlarını ve FPS'ye etkilerini ele alır. Ek videolar İngilizce olarak kare sınırı, Reflex ve G-Sync ile gecikme ayarlarını, Türkçe olarak monitör ve ekran kartı senkronizasyon teknolojilerini inceler.`,
            `The two main videos cover the topic in two languages: the first explains refresh rate, V-Sync, G-Sync and FreeSync settings in English; the second discusses game graphics settings and their effect on FPS in Turkish. The extras cover frame caps, Reflex and G-Sync latency tuning in English and monitor and GPU synchronisation technologies in Turkish.`
          ),
          videos("", "", "", "", [
            video(
              "w_MHglLgvTs",
              "Refresh Rate, V-Sync, G-Sync, and FreeSync: PC Graphics Settings Explained",
              "Refresh Rate, V-Sync, G-Sync, and FreeSync: PC Graphics Settings Explained",
              "GameSpot (İngilizce)",
              "GameSpot (English)",
              "Yenileme hızı, V-Sync, G-Sync ve FreeSync arasındaki farkı ve ayarların görüntüye etkisini açıklar.",
              "Explains the difference between refresh rate, V-Sync, G-Sync and FreeSync and how the settings affect the image."
            ),
            video(
              "Bua7MwtJ7G4",
              "Tüm Oyun Grafik Ayarları 9 Dakikada Anlatıldı | FPS'ini Artıracak Ayarlar",
              "Tüm Oyun Grafik Ayarları 9 Dakikada Anlatıldı | FPS'ini Artıracak Ayarlar",
              "Bayt Kadar (Türkçe)",
              "Bayt Kadar (Turkish)",
              "Çözünürlük, gölge, doku, kenar yumuşatma ve diğer grafik ayarlarının FPS'ye etkisini Türkçe olarak özetler.",
              "Summarises in Turkish how resolution, shadows, textures, anti-aliasing and other graphics settings affect FPS."
            )
          ]),
          videos(
            "Ek videolar",
            "Extra videos",
            `İki ek kaynak: ilki İngilizce olarak kare sınırı, Reflex ve G-Sync ile gecikmeyi azaltma ayarlarını gösterir; ikincisi Türkçe olarak G-Sync, FreeSync, Adaptive Sync ve V-Sync kavramlarını karşılaştırır.`,
            `Two extras: the first shows frame cap, Reflex and G-Sync settings for reducing latency in English; the second compares G-Sync, FreeSync, Adaptive Sync and V-Sync in Turkish.`,
            [
              video(
                "N8ZUqT6Tfiw",
                "Unbeatable Input Lag + FPS Settings (Frame-cap, Reflex, G-Sync)",
                "Unbeatable Input Lag + FPS Settings (Frame-cap, Reflex, G-Sync)",
                "optimum (İngilizce)",
                "optimum (English)",
                "Kare sınırı, NVIDIA Reflex ve G-Sync ayarlarını birlikte kullanarak gecikmeyi azaltmayı anlatır.",
                "Explains how to reduce latency by combining a frame cap, NVIDIA Reflex and G-Sync settings."
              ),
              video(
                "vYT3crc2qgY",
                "Monitör ve Ekran Kartı Görüntü Senkronizasyonu Nedir | GSYNC, FREESYNC, ADAPTIVE SYNC, VSYNC",
                "Monitör ve Ekran Kartı Görüntü Senkronizasyonu Nedir | GSYNC, FREESYNC, ADAPTIVE SYNC, VSYNC",
                "Mücahit Yüce (Türkçe)",
                "Mücahit Yüce (Turkish)",
                "G-Sync, FreeSync, Adaptive Sync ve V-Sync teknolojilerini ve hangi durumda kullanılacaklarını Türkçe olarak açıklar.",
                "Explains G-Sync, FreeSync, Adaptive Sync and V-Sync technologies and when to use them in Turkish."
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
            `Aşağıdaki sekiz resmî kaynak VRR, G-Sync/FreeSync, gecikme optimizasyonu, sürücüler ve Linux oyun katmanı konusunda birincil başvuru noktalarıdır. Monitörünüze ve oyununuza özel ayrıntıları kendi donanımınızda doğrulayın.`,
            `The eight official resources below are primary references for VRR, G-Sync/FreeSync, latency optimisation, drivers and the Linux gaming stack. Verify monitor- and game-specific details on your own hardware.`
          ),
          links("", "", [
            ext("https://www.nvidia.com/en-us/geforce/guides/system-latency-optimization-guide/", "NVIDIA System Latency Optimization Guide", "NVIDIA Reflex, düşük gecikme ayarları ve sistem gecikmesini azaltma hakkında resmî rehber.", "Official guide on NVIDIA Reflex, low-latency settings and reducing system latency."),
            ext("https://www.amd.com/en/products/graphics/technologies/freesync.html", "AMD FreeSync", "AMD FreeSync teknolojisi, desteklenen monitörler ve VRR hakkında resmî sayfa.", "Official page on AMD FreeSync technology, supported monitors and VRR."),
            ext("https://blurbusters.com/", "Blur Busters", "Yırtılma, hareket bulanıklığı, VRR ve gecikme testleri konusunda bağımsız araştırma ve araçlar.", "Independent research and tools on tearing, motion blur, VRR and latency testing."),
            ext("https://www.rtings.com/monitor/tests/motion/g-sync", "RTINGS: G-SYNC and VRR Tests", "Monitörlerde VRR ve G-SYNC uyumluluğunun nasıl ölçüldüğüne dair laboratuvar test yöntemi.", "Laboratory test methodology for how VRR and G-SYNC compatibility is measured on monitors."),
            ext("https://github.com/flightlessmango/MangoHud", "MangoHud", "Linux oyunlarında FPS, kare süresi, sıcaklık ve kare sınırı için açık kaynak overlay.", "Open-source overlay for FPS, frame time, temperatures and frame caps in Linux games."),
            ext("https://wiki.archlinux.org/title/Variable_refresh_rate", "Arch Wiki: Variable Refresh Rate", "Linux'ta VRR yapılandırması, sürücü gereksinimleri ve sorun giderme notları.", "VRR configuration, driver requirements and troubleshooting notes on Linux."),
            ext("https://www.pcgamingwiki.com/", "PCGamingWiki", "Oyunlara özel grafik ayarları, sorunlar ve çözümler için topluluk veritabanı.", "Community database of game-specific graphics settings, issues and fixes."),
            ext("https://github.com/ValveSoftware/Proton", "Valve Proton", "Windows oyunlarını Linux'ta çalıştıran Proton katmanı ve sürüm notları.", "The Proton layer and release notes for running Windows games on Linux.")
          ])
        ]
      )
    ]
  };

  LP.data.addArticles([guideGraphics]);
})();
