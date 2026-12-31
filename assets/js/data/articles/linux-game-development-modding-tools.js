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


  var guideGameDev = {
    id: "linux-game-development-modding-tools",
    category: "gaming",
    order: 42.5,
    icon: "code",
    tone: "plum",
    published: "2027-01-01",
    updated: "2027-01-01",
    readingTime: 37,
    level: L("Orta", "Intermediate"),
    title: L(
      "Linux'ta Oyun Geliştirme ve Modlama Araçları: Godot, LÖVE, Ren'Py, Blender, Ses ve Mod Yönetimi",
      "Game Development and Modding Tools on Linux: Godot, LÖVE, Ren'Py, Blender, Audio and Mod Management"
    ),
    summary: L(
      "Linux üzerinde oyun geliştirme ve modlama hattını kurun: Godot, LÖVE, Ren'Py, Blender, Krita, ses üretimi, Git LFS, CI, hata ayıklama ve profil çıkarma, SteamTinkerLaunch, BepInEx, mod paketleme, yayınlama ve güvenlik.",
      "Build a game development and modding pipeline on Linux: Godot, LÖVE, Ren'Py, Blender, Krita, audio production, Git LFS, CI, debugging and profiling, SteamTinkerLaunch, BepInEx, mod packaging, publishing and security."
    ),
    highlights: L(
      [
        "Oyun motoru seçimi: Godot, LÖVE, Ren'Py, Defold, Bevy, Unreal ve Unity",
        "2D/3D varlık üretimi, açık kaynak grafik ve ses araçları, format dönüşümleri",
        "Git LFS, derleme, CI, Godot headless export, hata ayıklama ve profil çıkarma",
        "Linux'ta modlama araçları, SteamTinkerLaunch, BepInEx, mod paketleme ve dağıtım"
      ],
      [
        "Engine selection: Godot, LÖVE, Ren'Py, Defold, Bevy, Unreal and Unity",
        "2D/3D asset production, open-source graphics and audio tools, format conversions",
        "Git LFS, builds, CI, Godot headless export, debugging and profiling",
        "Modding tools on Linux, SteamTinkerLaunch, BepInEx, mod packaging and distribution"
      ]
    ),
    tags: L(
      ["Linux", "Oyun Geliştirme", "Godot", "Modlama", "Blender", "SteamTinkerLaunch", "Araçlar"],
      ["Linux", "Game Development", "Godot", "Modding", "Blender", "SteamTinkerLaunch", "Tools"]
    ),
    sections: [
      section(
        "ecosystems",
        "circle-help",
        "Linux oyun geliştirme ve modlama ekosistemi",
        "The Linux game development and modding ecosystem",
        [
          p(
            `Linux, oyun geliştirme için artık ikinci sınıf bir platform değildir. Godot, Blender, Krita, Inkscape, LÖVE, Ren'Py ve birçok ses aracı Linux üzerinde yerel olarak çalışır. Godot ve Godot tabanlı projeler Linux'ta geliştirilip Windows, macOS, Linux, web ve mobil platformlara dışa aktarılabilir. Modlama tarafında ise Proton, SteamTinkerLaunch, BepInEx ve topluluk araçları Windows oyunlarının modlanmasını Linux'ta mümkün kılar.`,
            `Linux is no longer a second-class platform for game development. Godot, Blender, Krita, Inkscape, LÖVE, Ren'Py and many audio tools run natively on Linux. Godot and Godot-based projects can be developed on Linux and exported to Windows, macOS, Linux, web and mobile platforms. On the modding side Proton, SteamTinkerLaunch, BepInEx and community tools make modding Windows games possible on Linux.`
          ),
          table(
            ["Alan", "Araçlar", "Lisans", "Linux desteği"],
            ["Area", "Tools", "Licence", "Linux support"],
            [
              ["Oyun motoru", "Godot, LÖVE, Ren'Py, Defold, Bevy", "MIT, zlib, çeşitli açık lisanslar", "Yerel"],
              ["3D modelleme", "Blender, Blockbench", "GPL, MIT", "Yerel"],
              ["2D çizim", "Krita, GIMP, Inkscape, Pixelorama", "GPL, MIT", "Yerel"],
              ["Ses", "Ardour, LMMS, Audacity, Tenacity, sfxr", "GPL ve açık lisanslar", "Yerel"],
              ["Sürüm kontrolü", "Git, Git LFS, Forgejo, GitLab", "GPL, MIT", "Yerel"],
              ["Hata ayıklama", "GDB, RenderDoc, Tracy, perf, Valgrind", "GPL, MIT, BSD", "Yerel"],
              ["Modlama", "SteamTinkerLaunch, BepInEx, MO2, Vortex", "GPL, LGPL, MIT", "Proton ile"]
            ],
            [
              ["Game engine", "Godot, LÖVE, Ren'Py, Defold, Bevy", "MIT, zlib, various open licences", "Native"],
              ["3D modelling", "Blender, Blockbench", "GPL, MIT", "Native"],
              ["2D art", "Krita, GIMP, Inkscape, Pixelorama", "GPL, MIT", "Native"],
              ["Audio", "Ardour, LMMS, Audacity, Tenacity, sfxr", "GPL and open licences", "Native"],
              ["Version control", "Git, Git LFS, Forgejo, GitLab", "GPL, MIT", "Native"],
              ["Debugging", "GDB, RenderDoc, Tracy, perf, Valgrind", "GPL, MIT, BSD", "Native"],
              ["Modding", "SteamTinkerLaunch, BepInEx, MO2, Vortex", "GPL, LGPL, MIT", "Via Proton"]
            ]
          ),
          p(
            `Geliştirme ortamınızı kurarken tek bir motor veya araç zincirine bağlı kalmak zorunda değilsiniz. Küçük oyunlar ve prototipler için Godot veya LÖVE hızlı sonuç verir; görsel romanlar için Ren'Py hazır bir altyapı sunar. Büyük 3D projelerde Unreal veya Unity tercih edilebilir; ancak bu araçların lisans, hesap ve çevrimiçi servis gereksinimlerini değerlendirin. Açık kaynak motorlar kaynak kodu erişimi ve lisans özgürlüğü sağlar.`,
            `You do not have to commit to one engine or toolchain when setting up your environment. Godot or LÖVE gives fast results for small games and prototypes; Ren'Py offers a ready infrastructure for visual novels. For large 3D projects Unreal or Unity may be chosen, but evaluate their licence, account and online service requirements. Open-source engines provide source code access and licence freedom.`
          )
        ]
      ),
      section(
        "godot",
        "box",
        "Godot 4: proje yapısı, GDScript, dışa aktarma ve sürüm kontrolü",
        "Godot 4: project structure, GDScript, exporting and version control",
        [
          p(
            `Godot 4 açık kaynak, hafif ve Linux'ta yerel çalışan bir oyun motorudur. Sahneler düğüm ağacından oluşur ve GDScript ile hızlı prototip geliştirmek mümkündür. C# desteği de vardır ancak .NET sürümü gerektirir. Bir projede assets, scenes, scripts ve addons klasörlerini düzenli tutmak, ekip çalışmasında ve dışa aktarmada sorunları azaltır. Godot projeleri metin tabanlı sahne dosyaları sayesinde Git ile iyi çalışır.`,
            `Godot 4 is an open-source, lightweight game engine that runs natively on Linux. Scenes are made of a node tree and GDScript makes rapid prototyping possible. C# support exists but requires the .NET version. Keeping assets, scenes, scripts and addons directories organised in a project reduces problems in team work and exporting. Because Godot scenes are text-based they work well with Git.`
          ),
          code(
            "Godot projesi ve dışa aktarma",
            "Godot project and exporting",
            `godot --version
godot --path ~/projects/my-game --editor
godot --path ~/projects/my-game --headless --export-release "Linux" build/linux/game.x86_64
godot --path ~/projects/my-game --headless --export-release "Windows Desktop" build/windows/game.exe
godot --path ~/projects/my-game --headless --import
ls -la ~/projects/my-game/.godot
git status --short`,
            "Dışa aktarma için projede export_presets.cfg dosyası ve gerekli dışa aktarma şablonları bulunmalıdır. İlk kez dışa aktarırken Godot düzenleyicisindeki Proje, Dışa Aktarma menüsünden şablonları indirin. --headless bayrağı sunucuda veya CI ortamında arayüz açmadan derleme yapmayı sağlar. .godot klasörü önbellektir ve genellikle Git'e eklenmez; .gitignore dosyasına ekleyin.",
            "Exporting requires an export_presets.cfg file and the necessary export templates in the project. When exporting for the first time download templates from Project, Export in the Godot editor. The --headless flag allows building on a server or CI environment without opening a window. The .godot folder is a cache and is usually not committed to Git; add it to .gitignore."
          ),
          p(
            `Godot'ta performans sorunlarını ayıklamak için yerleşik profiler ve hata ayıklayıcı kullanılabilir. Üretim derlemesinde hata ayıklama sembollerini kapatmak ve gereksiz eklentileri kaldırmak dosya boyutunu küçültür. Steam veya itch.io dağıtımı için Linux, Windows ve mümkünse macOS sürümlerini ayrı klasörlerde hazırlamak ve sürüm notlarını eklemek gerekir.`,
            `Use the built-in profiler and debugger to diagnose performance problems in Godot. Disabling debug symbols and removing unnecessary add-ons in production builds reduces file size. For distribution on Steam or itch.io prepare Linux, Windows and where possible macOS builds in separate folders and include release notes.`
          )
        ]
      ),
      section(
        "other-engines",
        "code-xml",
        "Diğer motorlar: LÖVE, Ren'Py, Defold, Bevy, Unreal ve Unity",
        "Other engines: LÖVE, Ren'Py, Defold, Bevy, Unreal and Unity",
        [
          p(
            `LÖVE, Lua diliyle 2D oyun geliştirmek için hafif ve öğrenmesi kolay bir çerçevedir; küçük oyunlar, oyun jam'leri ve prototipler için idealdir. Ren'Py görsel roman ve anlatı tabanlı oyunlar için özel bir motordur; senaryo yazımı ve diyalog yönetimi son derece pratiktir. Defold hafif 2D/3D oyunlar için kullanılabilir. Bevy, Rust ile ECS tabanlı oyun geliştirmeyi sevenler için modern bir seçenektir. Unreal Engine ve Unity daha büyük 3D projelerde yaygındır; lisans ve çevrimiçi hesap gereksinimlerini kontrol edin.`,
            `LÖVE is a lightweight and easy-to-learn framework for 2D game development with Lua, ideal for small games, game jams and prototypes. Ren'Py is a specialised engine for visual novels and narrative games with extremely practical script writing and dialogue management. Defold can be used for lightweight 2D/3D games. Bevy is a modern choice for those who like ECS-based game development in Rust. Unreal Engine and Unity are common for larger 3D projects; check their licence and online account requirements.`
          ),
          code(
            "LÖVE ve Ren'Py hızlı başlangıç",
            "LÖVE and Ren'Py quick start",
            `sudo apt install love renpy
mkdir -p ~/projects/hello-love
printf 'function love.draw() love.graphics.print("Hello", 100, 100) end\n' > ~/projects/hello-love/main.lua
love ~/projects/hello-love
renpy ~/projects/visual-novel
love --version
renpy --version
cargo new --bin ~/projects/bevy-demo`,
            "LÖVE projesi main.lua dosyasını içeren bir klasördür ve love komutuyla çalıştırılır. Ren'Py projeleri kendi proje yöneticisiyle oluşturulur ve dışa aktarılır. Bevy için Rust araç zinciri ve gerekli sistem kütüphaneleri gerekir. Hangi motoru seçerseniz seçin, proje klasörünü ilk günden Git deposuna dönüştürün.",
            "A LÖVE project is a folder containing main.lua and is run with the love command. Ren'Py projects are created and exported with its own project manager. Bevy requires the Rust toolchain and necessary system libraries. Whichever engine you choose, turn the project folder into a Git repository from day one."
          )
        ]
      ),
      section(
        "art",
        "palette",
        "2D ve 3D varlık üretimi: Blender, Krita, Inkscape, Pixelorama ve doku araçları",
        "2D and 3D asset production: Blender, Krita, Inkscape, Pixelorama and texture tools",
        [
          p(
            `Blender 3D modelleme, doku boyama, rigleme, animasyon ve render için eksiksiz bir açık kaynak stüdyodur. Oyun varlıkları için poligon sayısını, UV düzenini, ölçeği ve materyal düğümlerini oyun motorunun beklentisine göre tasarlamak gerekir. Krita 2D konsept sanat, doku ve sprite çalışmaları için güçlüdür. Inkscape vektör grafikler, Pixelorama piksel sanat ve sprite sheet üretimi için kullanılabilir. GLB veya FBX dışa aktarma öncesinde ölçek ve eksen yönünü kontrol edin.`,
            `Blender is a complete open-source studio for 3D modelling, texture painting, rigging, animation and rendering. For game assets design polygon count, UV layout, scale and material nodes to match the engine's expectations. Krita is strong for 2D concept art, textures and sprites. Inkscape serves vector graphics and Pixelorama handles pixel art and sprite sheet creation. Check scale and axis orientation before exporting to GLB or FBX.`
          ),
          code(
            "Blender komut satırı ve dönüştürme araçları",
            "Blender command line and conversion tools",
            `blender --version
blender -b scene.blend -o //render/frame_ -f 1
blender -b model.blend --python-expr "import bpy; print(len(bpy.data.objects))"
sudo apt install krita inkscape gimp pixelorama
inkscape --export-type=png --export-filename=icon.png icon.svg
ffmpeg -i sprite.png -vf "crop=64:64:0:0" tile_01.png
gltf-transform inspect model.glb 2>/dev/null || true`,
            "blender -b arka planda arayüz açmadan çalışır ve sunucuda toplu render için kullanılabilir. Dışa aktarma ayarlarında +Y up veya motorun beklediği eksen düzenini seçin. Doku boyutlarını güç ikisi (256, 512, 1024, 2048) tutmak GPU belleğini verimli kullanır. Kaynak dosyaları (blend, kra, xcf) ayrı tutup yalnızca üretilen varlıkları oyun deposuna eklemek depoyu şişirmez.",
            "blender -b runs without opening an interface and can be used for batch rendering on a server. In export settings choose the axis convention the engine expects. Keeping texture sizes powers of two (256, 512, 1024, 2048) uses GPU memory efficiently. Keep source files (blend, kra, xcf) separately and add only produced assets to the game repository so the repository does not bloat."
          )
        ]
      ),
      section(
        "audio",
        "music",
        "Oyun sesi ve müzik üretimi: Ardour, LMMS, efekt araçları ve formatlar",
        "Game audio and music production: Ardour, LMMS, effect tools and formats",
        [
          p(
            `Oyun sesi efektler ve müzik olmak üzere iki ana kategoridedir. Efektler için sfxr veya benzeri jeneratörler, kayıt ve düzenleme için Audacity veya Tenacity, çok kanallı müzik ve miks için Ardour, döngü tabanlı üretim için LMMS kullanılabilir. Oyun motorları genellikle WAV ve OGG Vorbis destekler; WAV kısa efektler için kayıpsız, OGG müzik ve uzun ortam sesleri için sıkıştırılmış ve uygundur. Ses seviyelerini normalize etmek ve döngü noktalarını doğru kesmek önemlidir.`,
            `Game audio falls into two categories: effects and music. Use sfxr or similar generators for effects, Audacity or Tenacity for recording and editing, Ardour for multichannel music and mixing and LMMS for loop-based production. Game engines usually support WAV and OGG Vorbis; WAV is lossless for short effects and OGG is compressed and suitable for music and long ambient sounds. Normalising levels and cutting loop points correctly matters.`
          ),
          code(
            "Ses dosyalarını oyun formatına dönüştürme",
            "Converting audio files to game formats",
            `sudo apt install audacity lmms ffmpeg sox
ffmpeg -i voice.wav -c:a libvorbis -q:a 5 voice.ogg
ffmpeg -i music.wav -c:a flac music.flac
sox sfx.wav --norm=-1 sfx_norm.wav
sox --i sfx_norm.wav
ffprobe -hide_banner voice.ogg
python3 -c "import wave; w=wave.open('sfx_norm.wav'); print(w.getnchannels(), w.getframerate(), w.getnframes())"`,
            "OGG kalite değeri -q:a 5 çoğu oyun sesi için yeterlidir; daha yüksek değerler dosya boyutunu artırır. sox --norm ile tepe seviyesini hedeflenen dB değerine getirebilirsiniz. Döngü seslerinde başlangıç ve bitiş örneklerinin kesintisiz birleştiğini dinleyerek doğrulayın. Ses dosyalarının lisansını ve kullanılan örneklerin kaynağını proje içinde belgeleyin.",
            "OGG quality value -q:a 5 is sufficient for most game audio; higher values increase file size. sox --norm can bring peak level to a target dB value. For looping sounds listen to confirm start and end samples join seamlessly. Document the licence of audio files and the source of samples used in the project."
          )
        ]
      ),
      section(
        "version-control-build",
        "git-branch",
        "Git LFS, sürüm kontrolü, CI ve otomatik derleme",
        "Git LFS, version control, CI and automated builds",
        [
          p(
            `Oyun projelerinde büyük ikili dosyalar (görseller, sesler, 3D modeller) Git deposunu hızla şişirir. Git LFS büyük dosyaları ayrı depolarda tutar ve depoya yalnızca işaretçi bırakır. Yine de depo boyutunu küçük tutmak için kaynak dosyaları ve üretilen varlıkları ayırmak, sıkıştırılmış paketleri tekrar tekrar commit etmemek gerekir. CI ortamında Godot headless export veya LÖVE paketleme ile otomatik derleme alınabilir.`,
            `Large binary files (art, audio, 3D models) quickly bloat a game project's Git repository. Git LFS stores large files in a separate store and leaves only pointers in the repository. Still, keep repository size small by separating source files and produced assets and avoid committing compressed packages repeatedly. Automated builds can run in CI with Godot headless export or LÖVE packaging.`
          ),
          code(
            "Git LFS ve derleme",
            "Git LFS and building",
            `git lfs install
git lfs track "*.png" "*.psd" "*.wav" "*.ogg" "*.glb" "*.blend"
git add .gitattributes
git add .
git commit -m "Initial game project"
git lfs ls-files
git remote -v
du -sh .git
git gc --aggressive --prune=now
godot --headless --export-release "Linux" build/linux/game.x86_64`,
            ".gitattributes dosyasını projeye erken eklemek LFS kurallarının tüm ekip tarafından uygulanmasını sağlar. Büyük dosyaları sonradan LFS'e taşımak geçmişi yeniden yazmayı gerektirebilir. Yerel depoda .git boyutunu düzenli kontrol edin; yanlışlıkla büyük dosya commit ettiyseniz geçmişi temizleyin. CI'da dışa aktarma şablonlarının önbelleğe alınması derleme süresini kısaltır.",
            "Adding .gitattributes to the project early ensures LFS rules are applied by the whole team. Moving large files to LFS afterwards may require rewriting history. Check .git size regularly in the local repository; if you accidentally committed a large file clean up history. Caching export templates in CI shortens build time."
          )
        ]
      ),
      section(
        "testing-debugging",
        "bug",
        "Hata ayıklama, profil çıkarma ve performans ölçümü",
        "Debugging, profiling and performance measurement",
        [
          p(
            `Oyun geliştirmede performans sorunları çoğunlukla beklenmedik yerde ortaya çıkar: çok sayıda çizim çağrısı, aşırı fizik hesabı, bellek sızıntısı veya düşük FPS'ye neden olan arka plan işlemleri. Godot'un yerleşik profiler'ı, GDB, perf ve RenderDoc grafik API hatalarını incelemek için kullanılabilir. Valgrind bellek hatalarını bulmak için yavaş ama ayrıntılı bir araçtır. Tracy çerçeve zaman çizelgesi ve darboğaz analizi sunar.`,
            `Performance problems in game development often appear in unexpected places: too many draw calls, excessive physics calculations, memory leaks or background tasks causing low FPS. Godot's built-in profiler, GDB, perf and RenderDoc can inspect graphics API issues. Valgrind is slow but detailed for finding memory bugs. Tracy provides frame timelines and bottleneck analysis.`
          ),
          code(
            "Hata ayıklama ve profil araçları",
            "Debugging and profiling tools",
            `sudo apt install gdb perf valgrind renderdoc mesa-utils
gdb --args ./game.x86_64
gdb -batch -ex run -ex bt --args ./game.x86_64
perf stat ./game.x86_64
perf record -g ./game.x86_64
valgrind --leak-check=full ./game.x86_64
renderdoccmd --version
glxinfo -B
vulkaninfo --summary | head -n 40`,
            "gdb ile çökme anında geri izleme (backtrace) alın ve hata ayıklama sembollerini etkinleştirin. perf, CPU darboğazlarını ve fonksiyon maliyetlerini gösterir; ancak dağıtımda perf_event_paranoid ayarını kontrol edin. RenderDoc, Vulkan veya OpenGL karelerini yakalayıp çizim çağrılarını inceler. Valgrind çok yavaş çalıştığı için yalnızca küçük test sahnelerinde kullanın.",
            "Use gdb to get a backtrace at crash time and enable debug symbols. perf shows CPU bottlenecks and function costs, but check the perf_event_paranoid setting on the distribution. RenderDoc captures Vulkan or OpenGL frames and inspects draw calls. Because Valgrind runs very slowly use it only on small test scenes."
          )
        ]
      ),
      section(
        "modding-tools",
        "package",
        "Linux'ta modlama araçları: SteamTinkerLaunch, Vortex, MO2, BepInEx",
        "Modding tools on Linux: SteamTinkerLaunch, Vortex, MO2, BepInEx",
        [
          p(
            `Windows oyunlarını Linux'ta modlamak için mod yöneticisini Proton öneki içinde çalıştırmak gerekir. SteamTinkerLaunch, Vortex ve Mod Organizer 2 gibi araçların otomatik kurulumunu ve oyun başlatıldığında çalıştırılmasını sağlar. BepInEx gibi DLL tabanlı mod yükleyicileri doğrudan oyun dosyalarına eklenir ve Proton altında çalışabilir. Mod kurulumundan önce oyun klasörünü yedeklemek ve oyun dosyalarını doğrulamayı bilmek gerekir.`,
            `Modding Windows games on Linux requires running the mod manager inside the Proton prefix. Tools such as SteamTinkerLaunch, Vortex and Mod Organizer 2 can install automatically and run when the game launches. DLL-based mod loaders such as BepInEx are added directly to game files and can work under Proton. Back up the game folder before installing mods and know how to verify game files.`
          ),
          table(
            ["Araç", "Ne için?", "Linux'ta nasıl?", "Risk"],
            ["Tool", "Use", "On Linux", "Risk"],
            [
              ["SteamTinkerLaunch", "Mod yöneticisi ve araç başlatma", "Steam uyumluluk aracı", "Proton öneki karmaşası"],
              ["Vortex", "Bethesda oyunları mod yönetimi", "Proton içinde veya STL ile", "Dosya bağlantıları"],
              ["Mod Organizer 2", "Çok oyunlu mod yönetimi", "SteamTinkerLaunch ile", "Proton öneki yolu"],
              ["BepInEx", "Unity oyunları için DLL modları", "Oyun klasörüne kopyalama", "Anti-cheat yasağı"],
              ["xdelta3", "Yama ve mod dosyaları", "Yerel komut satırı", "Yanlış sürüm yaması"],
              ["Blender", "Model ve doku düzenleme", "Yerel", "Dışa aktarma uyumu"]
            ],
            [
              ["SteamTinkerLaunch", "Mod manager and tool launching", "Steam compatibility tool", "Proton prefix confusion"],
              ["Vortex", "Bethesda game mod management", "Inside Proton or with STL", "File links"],
              ["Mod Organizer 2", "Multi-game mod management", "With SteamTinkerLaunch", "Proton prefix path"],
              ["BepInEx", "DLL mods for Unity games", "Copy into game folder", "Anti-cheat bans"],
              ["xdelta3", "Patches and mod files", "Native command line", "Wrong version patch"],
              ["Blender", "Model and texture editing", "Native", "Export compatibility"]
            ]
          ),
          code(
            "Mod kurulumu öncesi yedekleme ve araç kontrolü",
            "Backup and tool check before mod installation",
            `steamtinkerlaunch --version
ls -la ~/.config/steamtinkerlaunch
find ~/.local/share/Steam/steamapps/common -maxdepth 2 -type d | head -n 30
cp -a ~/.local/share/Steam/steamapps/common/ExampleGame ~/backups/ExampleGame
xdelta3 -e -s original.bin modified.bin patch.xdelta
xdelta3 -d -s original.bin patch.xdelta modified.bin
steam steam://validate/123456`,
            "Oyun klasörünü tam olarak yedeklemek, mod kurulumu bozulduğunda hızlı geri dönüş sağlar. Steam doğrulama komutu eksik veya bozuk dosyaları yeniden indirir ancak mod dosyalarını silmeyebilir. xdelta3 ikili fark yamaları oluşturur ve uygular; yama dosyasının doğru oyun sürümü için olduğundan emin olun. Mod paketlerini yalnızca güvenilir kaynaklardan indirin.",
            "Backing up the game folder completely provides quick rollback if a mod installation breaks. The Steam validate command re-downloads missing or corrupt files but may not remove mod files. xdelta3 creates and applies binary diff patches; make sure a patch targets the right game version. Download mod packages only from trusted sources."
          )
        ]
      ),
      section(
        "distribution",
        "globe",
        "Oyun ve mod dağıtımı: paketleme, mağazalar ve lisanslar",
        "Game and mod distribution: packaging, stores and licences",
        [
          p(
            `Oyununuzu yayınlarken hedef platformların paketleme ve içerik kurallarını kontrol edin. Linux için AppImage, tar arşivi veya Flatpak; Windows için kurulum paketi veya taşınabilir klasör; Steam için Steamworks başvurusu gerekir. itch.io ve GOG gibi platformlar bağımsız geliştiriciler için erişilebilirdir. Mod dağıtımında ise Nexus Mods, Steam Workshop veya kendi siteniz kullanılabilir; ancak başka oyunların varlıklarını izinsiz dağıtmamak gerekir.`,
            `When publishing your game check the packaging and content rules of target platforms. For Linux use AppImage, a tar archive or Flatpak; for Windows an installer or portable folder; for Steam a Steamworks application is required. Platforms such as itch.io and GOG are accessible to independent developers. For mod distribution you can use Nexus Mods, Steam Workshop or your own site, but do not redistribute other games' assets without permission.`
          ),
          code(
            "Paketleme ve yayın öncesi kontroller",
            "Packaging and pre-release checks",
            `tar -czf my-game-linux-x86_64.tar.gz -C build/linux .
sha256sum my-game-linux-x86_64.tar.gz > my-game.sha256
file build/linux/game.x86_64
ldd build/linux/game.x86_64 | grep "not found"
zip -r my-game-windows.zip build/windows
ls -lh my-game-linux-x86_64.tar.gz my-game-windows.zip
cat my-game.sha256`,
            "Linux ikili dosyasının dinamik kütüphane bağımlılıklarını ldd ile kontrol edin; eksik kütüphaneler oyuncuda çalışmama sorununa yol açar. Sürüm dosyanızın SHA-256 özetini yayınlayın. Paket içinde lisans dosyaları, üçüncü taraf varlık atıfları ve sürüm notları bulunsun. Test için temiz bir sanal makinede veya farklı bir kullanıcı hesabında çalıştırın.",
            "Check dynamic library dependencies of the Linux binary with ldd; missing libraries cause the game not to run for players. Publish the SHA-256 digest of your release file. Include licence files, third-party asset attributions and release notes in the package. Test on a clean virtual machine or a different user account."
          )
        ]
      ),
      section(
        "security",
        "lock",
        "Güvenlik: üçüncü taraf modlar, araçlar ve tedarik zinciri",
        "Security: third-party mods, tools and supply chain",
        [
          p(
            `Modlar ve oyun araçları oyun klasörüne çalıştırılabilir dosyalar yerleştirir; güvenilir olmayan kaynaklardan indirilen modlar zararlı yazılım içerebilir. Yalnızca bilinen topluluklardan, imza veya hash doğrulaması yapılabilen kaynaklardan indirme yapın. Çevrimiçi oyunlarda anti-cheat sistemleri modları ve DLL enjeksiyonlarını yasaklayabilir. Geliştirici olarak da eklenti veya mod yükleyiciler dağıtıyorsanız güncelleme imzalama ve güvenli dosya doğrulama kullanın.`,
            `Mods and game tools place executable files in the game folder; mods downloaded from untrusted sources can contain malware. Download only from known communities where signatures or hashes can be verified. In online games anti-cheat systems may prohibit mods and DLL injection. As a developer distributing plugins or mod loaders use update signing and secure file verification.`
          ),
          p(
            `Geliştirme ortamınızda da tedarik zinciri güvenliğine dikkat edin: kaynak kodu deposuna erişim anahtarlarını koda gömmeyin, bağımlılıkları sabitleyin ve CI gizli anahtarlarını yönetin. Eklenti mağazaları veya çalışma zamanı betikleri kullanıyorsanız kullanıcı izinlerini sınırlayın. Oyun içi satın alma veya hesap sistemi yazıyorsanız istemci tarafındaki doğrulamaya güvenmeyin; yetkilendirmeyi sunucuda yapın.`,
            `Pay attention to supply chain security in your development environment too: do not embed repository access keys in code, pin dependencies and manage CI secrets. If you use plugin stores or runtime scripts limit user permissions. If you build in-game purchases or account systems do not rely on client-side validation; perform authorisation on the server.`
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
            ["Projeme uygun oyun motorunu ve lisansını değerlendirdim", "I evaluated the game engine and licence suited to my project"],
            ["Godot veya seçtiğim motor için sürüm kontrolü ve dışa aktarma şablonlarını hazırladım", "I prepared version control and export templates for Godot or my chosen engine"],
            ["2D/3D varlıkları için açık kaynak üretim araçlarını kurdum", "I installed open-source production tools for 2D/3D assets"],
            ["Ses dosyalarını uygun formata dönüştürüp lisanslarını belgeledim", "I converted audio files to suitable formats and documented licences"],
            ["Git LFS ve .gitignore kurallarını projeye ekledim", "I added Git LFS and .gitignore rules to the project"],
            ["Derlemeyi CI veya komut satırında headless olarak test ettim", "I tested building headlessly in CI or on the command line"],
            ["Hata ayıklama ve profil araçlarını çalıştırdım", "I ran debugging and profiling tools"],
            ["Mod kullanmadan önce oyun klasörünü yedekledim", "I backed up the game folder before using mods"],
            ["Yayın paketinin bağımlılıklarını ve SHA-256 özetini doğruladım", "I verified release package dependencies and SHA-256 digest"],
            ["Üçüncü taraf araçların lisans ve güvenlik risklerini değerlendirdim", "I evaluated licence and security risks of third-party tools"]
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
            `Aşağıdaki iki ana video konuyu iki dilde ele alır: ilki İngilizce olarak Godot ile sıfırdan video oyunu yapımını gösterir; ikincisi Türkçe olarak Godot eğitimleriyle yarım saatte oyun yapımını anlatır. Ek videolar İngilizce olarak Linux'ta oyun modlama araçlarını, Türkçe olarak Blender ile sıfırdan mod yapımını ele alır.`,
            `The two main videos cover the topic in two languages: the first shows making a video game from scratch with Godot in English; the second teaches making a game in half an hour with Turkish Godot lessons. The extras cover game modding tools on Linux in English and making a mod from scratch with Blender in Turkish.`
          ),
          videos("", "", "", "", [
            video(
              "LOhfqjmasi0",
              "How to make a Video Game - Godot Beginner Tutorial",
              "How to make a Video Game - Godot Beginner Tutorial",
              "Brackeys (İngilizce)",
              "Brackeys (English)",
              "Godot ile sıfırdan küçük bir 2D oyun geliştirmeyi, sahneler, betikler ve dışa aktarmayı uygulamalı gösterir.",
              "Practically demonstrates developing a small 2D game from scratch with Godot, including scenes, scripts and exporting."
            ),
            video(
              "4yyuXXrA3is",
              "YARIM SAATTE OYUN YAP | Godot Eğitimleri 1",
              "YARIM SAATTE OYUN YAP | Godot Eğitimleri 1",
              "Murat Kağan (Türkçe)",
              "Murat Kağan (Turkish)",
              "Godot ile sıfırdan oyun geliştirmeye başlamayı ve temel mekanikleri Türkçe olarak anlatır.",
              "Explains starting game development from scratch with Godot and basic mechanics in Turkish."
            )
          ]),
          videos(
            "Ek videolar",
            "Extra videos",
            `İki ek kaynak: ilki İngilizce olarak Linux'ta Proton ve SteamTinkerLaunch ile oyun modlarının nasıl kurulacağını gösterir; ikincisi Türkçe olarak Blender ile sıfırdan oyun modu yapımını anlatır.`,
            `Two extras: the first shows installing game mods on Linux with Proton and SteamTinkerLaunch in English; the second explains making a game mod from scratch with Blender in Turkish.`,
            [
              video(
                "cnAG1LLBH1Q",
                "How to Install Game Mods on Linux (Proton & Steam Tinker Launch Guide)",
                "How to Install Game Mods on Linux (Proton & Steam Tinker Launch Guide)",
                "SuperUser Tech (İngilizce)",
                "SuperUser Tech (English)",
                "Linux'ta Proton ve SteamTinkerLaunch kullanarak oyun modlarının nasıl kurulacağını uygulamalı gösterir.",
                "Practically demonstrates installing game mods on Linux using Proton and SteamTinkerLaunch."
              ),
              video(
                "Bt6CrgKTFVg",
                "Euro Truck Simulator 2 Modlama Rehberi | Blender ile Sıfırdan Mod Yapımı (Türkçe Detaylı Anlatım)",
                "Euro Truck Simulator 2 Modlama Rehberi | Blender ile Sıfırdan Mod Yapımı (Türkçe Detaylı Anlatım)",
                "Berkay Ocak (Türkçe)",
                "Berkay Ocak (Turkish)",
                "Blender ile bir oyun için sıfırdan 3D model ve mod üretimini ve oyuna aktarmayı Türkçe olarak anlatır.",
                "Explains creating a 3D model and mod from scratch with Blender and importing it into a game in Turkish."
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
            `Aşağıdaki sekiz resmî kaynak Godot, LÖVE, Ren'Py, Blender, Krita, SteamTinkerLaunch, BepInEx ve itch.io butler konusunda birincil başvuru noktalarıdır. Sürüm farklarını ve lisans ayrıntılarını kendi projenizde doğrulayın.`,
            `The eight official resources below are primary references for Godot, LÖVE, Ren'Py, Blender, Krita, SteamTinkerLaunch, BepInEx and itch.io butler. Verify version differences and licence details in your own project.`
          ),
          links("", "", [
            ext("https://godotengine.org/", "Godot Engine", "Godot oyun motorunun resmî sitesi, indirme ve topluluk bağlantıları.", "Official Godot engine site, downloads and community links."),
            ext("https://docs.godotengine.org/", "Godot Documentation", "Godot 4 kullanım kılavuzu, GDScript referansı ve dışa aktarma belgeleri.", "Godot 4 user guide, GDScript reference and export documentation."),
            ext("https://love2d.org/", "LÖVE", "Lua tabanlı 2D oyun çerçevesinin resmî sitesi ve belgeleri.", "Official site and documentation for the Lua-based 2D game framework."),
            ext("https://www.renpy.org/", "Ren'Py", "Görsel roman motorunun resmî sitesi, belgeleri ve indirmeleri.", "Official visual novel engine site, documentation and downloads."),
            ext("https://www.blender.org/", "Blender", "3D modelleme, animasyon ve render için açık kaynak stüdyo.", "Open-source studio for 3D modelling, animation and rendering."),
            ext("https://krita.org/", "Krita", "Dijital resim, konsept sanat ve doku çalışmaları için açık kaynak araç.", "Open-source tool for digital painting, concept art and textures."),
            ext("https://github.com/sonic2kk/steamtinkerlaunch", "SteamTinkerLaunch", "Linux'ta Steam oyunları için mod ve araç yönetimi belgeleri.", "Documentation for mod and tool management for Steam games on Linux."),
            ext("https://itch.io/docs/butler/", "itch.io Butler", "Oyunları itch.io'ya yüklemek ve paket farklarını yönetmek için komut satırı aracı.", "Command line tool for uploading games to itch.io and managing build diffs.")
          ])
        ]
      )
    ]
  };

  LP.data.addArticles([guideGameDev]);

})();
