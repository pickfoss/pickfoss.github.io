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


  var guideGamingDistro = {
    id: "linux-gaming-distro-selection-guide",
    category: "gaming",
    order: 39.5,
    icon: "layers",
    tone: "teal",
    published: "2027-01-01",
    updated: "2027-01-01",
    readingTime: 19,
    level: L("Başlangıç", "Beginner"),
    title: L(
      "Linux Oyun Dağıtımı Seçimi: Neden Bazı Dağıtımlar Oyun İçin Daha Uygun?",
      "Choosing a Linux Gaming Distribution: Why Are Some Distros Better Suited for Gaming?"
    ),
    summary: L(
      "Oyun için dağıtım seçerken çekirdek, Mesa, Proton, Wayland, HDR, VRR, atomic güncelleme ve donanım desteği gibi ölçütleri anlayın; Fedora/Bazzite, Arch/CachyOS, Debian/Ubuntu, openSUSE, NixOS ve handheld seçeneklerini karşılaştırın ve kendi donanımınıza uygun kararı verin.",
      "Understand the criteria for choosing a gaming distribution such as kernel, Mesa, Proton, Wayland, HDR, VRR, atomic updates and hardware support; compare Fedora/Bazzite, Arch/CachyOS, Debian/Ubuntu, openSUSE, NixOS and handheld options and decide what suits your hardware."
    ),
    highlights: L(
      [
        "Dağıtımın oyun performansına gerçekten etki eden bileşenler ve ölçütler",
        "Bazzite, Nobara, CachyOS, Arch, Ubuntu, Pop!_OS, openSUSE ve NixOS karşılaştırması",
        "Masaüstü, dizüstü ve handheld cihazlar için karar tablosu",
        "Geçiş öncesi test, yedekleme, çift önyükleme ve yaygın efsaneler"
      ],
      [
        "The components and criteria that actually affect gaming performance",
        "Comparison of Bazzite, Nobara, CachyOS, Arch, Ubuntu, Pop!_OS, openSUSE and NixOS",
        "Decision table for desktops, laptops and handheld devices",
        "Pre-migration testing, backups, dual boot and common myths"
      ]
    ),
    tags: L(
      ["Linux", "Oyun", "Dağıtım Seçimi", "Bazzite", "CachyOS", "Proton", "Mesa"],
      ["Linux", "Gaming", "Distro Choice", "Bazzite", "CachyOS", "Proton", "Mesa"]
    ),
    sections: [
      section(
        "reality",
        "circle-help",
        "Oyun performansını ne belirler? Dağıtımın gerçek rolü",
        "What determines gaming performance? The real role of the distribution",
        [
          p(
            `Oyun performansını belirleyen birincil etkenler GPU sürücüsü, Mesa sürümü, Vulkan katmanı, Proton/DXVK sürümü, çekirdek sürümü ve oyunun kendisidir. Dağıtım doğrudan sihirli FPS artışı sağlamaz; ancak bu bileşenlerin ne kadar güncel ve uyumlu olduğunu, hangi masaüstü ortamının kullanıldığını ve güncellemelerin nasıl geldiğini belirler. Bu nedenle "oyun dağıtımı" kavramı performans farkından çok deneyim, güncellik ve kararlılık farkıdır.`,
            `The primary factors determining gaming performance are the GPU driver, Mesa version, Vulkan layer, Proton/DXVK version, kernel version and the game itself. A distribution does not directly provide magic FPS gains; it determines how current and compatible these components are, which desktop environment is used and how updates arrive. The concept of a gaming distro is therefore about experience, freshness and stability more than raw performance.`
          ),
          table(
            ["Bileşen", "Oyuna etkisi", "Güncellik ihtiyacı", "Kim sağlar?"],
            ["Component", "Gaming impact", "Freshness need", "Who provides it?"],
            [
              ["GPU sürücüsü", "Çok yüksek", "Yeni oyunlarda yüksek", "NVIDIA/Mesa paketleri"],
              ["Mesa/Vulkan", "Çok yüksek", "Yüksek", "Dağıtım depoları veya flatpak"],
              ["Proton/DXVK", "Çok yüksek", "Yüksek", "Steam istemcisi"],
              ["Çekirdek", "Orta-yüksek", "Yeni donanımda yüksek", "Dağıtım"],
              ["Wayland/HDR/VRR", "Orta-yüksek", "Yüksek", "Masaüstü ve sürücü"],
              ["Paket yaşı", "Dolaylı", "Değişir", "Dağıtım modeli"]
            ],
            [
              ["GPU driver", "Very high", "High for new games", "NVIDIA/Mesa packages"],
              ["Mesa/Vulkan", "Very high", "High", "Distribution repositories or flatpak"],
              ["Proton/DXVK", "Very high", "High", "Steam client"],
              ["Kernel", "Medium-high", "High for new hardware", "Distribution"],
              ["Wayland/HDR/VRR", "Medium-high", "High", "Desktop and driver"],
              ["Package age", "Indirect", "Varies", "Distribution model"]
            ]
          ),
          p(
            `Bir dağıtım eski Mesa sürümüyle geliyorsa yeni oyunlarda performans ve uyumluluk sorunları yaşayabilir. Tersine çok yeni ama kararlılığı test edilmemiş paketler de sorun çıkarabilir. Oyun için doğru soru "hangisi en hızlı?" değil, "benim donanımımda hangi sürücü ve çekirdek sürümüne ihtiyacım var ve güncellemeleri nasıl yönetmek istiyorum?" olmalıdır.`,
            `If a distribution ships an old Mesa version new games may have performance and compatibility problems. Conversely very new but untested packages can also cause issues. The right question for gaming is not which is fastest but which driver and kernel version my hardware needs and how I want to manage updates.`
          )
        ]
      ),
      section(
        "criteria",
        "list",
        "Dağıtım seçim ölçütleri: donanım, güncellik, kararlılık ve destek",
        "Distribution selection criteria: hardware, freshness, stability and support",
        [
          p(
            `Dağıtım seçerken yalnızca popülerliğe bakmak yanıltıcıdır. Önce GPU üreticinizi belirleyin: NVIDIA kartlarda sürücü paketinin güncelliği ve Secure Boot ile imzalama önemlidir; AMD ve Intel kartlarda Mesa sürümü belirleyicidir. Ardından cihazın türüne bakın: dizüstünde güç yönetimi ve hibrit grafik, handheld cihazda ise özel imajlar ve kontrol desteği öne çıkar.`,
            `Looking only at popularity is misleading when choosing a distribution. First identify your GPU vendor: on NVIDIA cards driver package freshness and Secure Boot signing matter; on AMD and Intel cards the Mesa version is decisive. Then consider device type: on laptops power management and hybrid graphics matter, while on handhelds special images and control support stand out.`
          ),
          table(
            ["Ölçüt", "Neden önemli?", "Yüksek puan", "Düşük puan"],
            ["Criterion", "Why it matters", "High score", "Low score"],
            [
              ["GPU sürücüsü", "Oyun uyumluluğu ve performans", "Güncel Mesa ve NVIDIA", "Eski sürücü"],
              ["Çekirdek güncelliği", "Yeni donanım ve dosya sistemleri", "Son çekirdek", "Uzun süre sabit"],
              ["Proton kolaylığı", "Windows oyunları", "Steam dışı da çalışır", "Karmaşık kurulum"],
              ["HDR/VRR/Wayland", "Modern ekran deneyimi", "Kutudan destek", "Eksik destek"],
              ["Atomic güncelleme", "Bozulmaya karşı geri dönüş", "rpm-ostree veya benzeri", "Geleneksel katman"],
              ["Topluluk desteği", "Sorun çözme hızı", "Büyük ve aktif", "Küçük"],
              ["Gizlilik/telemetri", "Kontrol ve şeffaflık", "Şeffaf ve kapatılabilir", "Zorunlu servisler"],
              ["Handheld desteği", "Özel donanım", "Özel imaj", "Elle yapılandırma"]
            ],
            [
              ["GPU driver", "Game compatibility and performance", "Current Mesa and NVIDIA", "Old driver"],
              ["Kernel freshness", "New hardware and filesystems", "Recent kernel", "Fixed for long"],
              ["Proton ease", "Windows games", "Works beyond Steam", "Complex setup"],
              ["HDR/VRR/Wayland", "Modern display experience", "Out of the box", "Missing support"],
              ["Atomic updates", "Rollback against breakage", "rpm-ostree or similar", "Traditional layering"],
              ["Community support", "Speed of problem solving", "Large and active", "Small"],
              ["Privacy/telemetry", "Control and transparency", "Transparent and opt-out", "Mandatory services"],
              ["Handheld support", "Special hardware", "Dedicated image", "Manual configuration"]
            ]
          )
        ]
      ),
      section(
        "fedora-bazzite",
        "star",
        "Fedora, Bazzite ve Nobara: güncel ve oyun odaklı aile",
        "Fedora, Bazzite and Nobara: the current and gaming-focused family",
        [
          p(
            `Fedora, yeni çekirdek ve Mesa sürümlerini görece hızlı sunar ve Wayland, HDR, VRR gibi modern özellikleri erken alır. Bazzite, Fedora Atomic tabanlı ve oyun odaklı bir imajdır; Steam Game Mode, MangoHud, GameMode, handheld desteği ve atomic güncellemelerle gelir. Nobara ise Fedora tabanlı, oyun ve içerik üretimi için hazır sürücüler, codec ve araçlar içeren bir dağıtımdır. Üçü de yeni donanımda güçlü bir deneyim sunar; farklılıkları yönetim felsefesindedir.`,
            `Fedora delivers new kernel and Mesa versions relatively quickly and receives modern features such as Wayland, HDR and VRR early. Bazzite is a gaming-focused image based on Fedora Atomic with Steam Game Mode, MangoHud, GameMode, handheld support and atomic updates. Nobara is a Fedora-based distribution with drivers, codecs and tools prepared for gaming and content creation. All three offer a strong experience on new hardware; their difference is management philosophy.`
          ),
          p(
            `Atomic imajlar kök dosya sistemini salt okunur tutar ve güncellemeleri yeni bir dağıtım olarak uygular; sorun çıkarsa önceki sürüme dönmek kolaydır. Flatpak uygulamalar ve kullanıcı verileri ayrı katmanlarda yaşar. Bu model özellikle bozulmaya tahammülü olmayan oyun sistemlerinde ve handheld cihazlarda avantaj sağlar. Ancak klasik paket yöneticisi alışkanlıklarını değiştirmek gerekir.`,
            `Atomic images keep the root filesystem read-only and apply updates as a new deployment; rolling back to the previous version is easy if something breaks. Flatpak applications and user data live in separate layers. This model benefits gaming systems and handhelds that cannot tolerate breakage. However traditional package manager habits must change.`
          ),
          table(
            ["Dağıtım", "Taban", "Güncelleme modeli", "Oyun için güçlü yön", "Dikkat"],
            ["Distribution", "Base", "Update model", "Gaming strength", "Watch out for"],
            [
              ["Fedora Workstation", "Fedora", "Geleneksel RPM", "Güncel çekirdek ve Mesa", "Codec ve NVIDIA ayrı depo"],
              ["Bazzite", "Fedora Atomic", "Atomic imaj", "Steam Game Mode, handheld, araç hazır", "Katmanlı paket alışkanlığı"],
              ["Nobara", "Fedora", "Geleneksel RPM", "Hazır oyun araçları ve codec", "Resmi Fedora kadar geniş topluluk yok"],
              ["Kinoite", "Fedora Atomic", "Atomic imaj", "KDE Plasma atomic", "Bazzite'a göre daha az oyun aracı"]
            ],
            [
              ["Fedora Workstation", "Fedora", "Traditional RPM", "Current kernel and Mesa", "Codecs and NVIDIA need extra repo"],
              ["Bazzite", "Fedora Atomic", "Atomic image", "Steam Game Mode, handheld, tools ready", "Layered package habits"],
              ["Nobara", "Fedora", "Traditional RPM", "Ready gaming tools and codecs", "Smaller community than official Fedora"],
              ["Kinoite", "Fedora Atomic", "Atomic image", "KDE Plasma atomic", "Fewer gaming tools than Bazzite"]
            ]
          )
        ]
      ),
      section(
        "arch-family",
        "zap",
        "Arch, CachyOS ve EndeavourOS: haddinden fazla güncel",
        "Arch, CachyOS and EndeavourOS: bleeding edge",
        [
          p(
            `Arch Linux yuvarlanan sürüm modeliyle en yeni çekirdek, Mesa ve sürücüleri sunar. Bu, yeni oyunlar ve yeni donanımlar için büyük avantajdır; ancak güncellemeleri düzenli yapmak ve haberleri okumak gerekir. CachyOS, Arch tabanlı olup performans odaklı çekirdek, zamanlayıcı, paket optimizasyonları ve hazır oyun profilleri sunar. EndeavourOS ise Arch tabanlı daha kullanıcı dostu bir kurulum ve topluluk deneyimi sağlar.`,
            `Arch Linux offers the newest kernel, Mesa and drivers with its rolling release model. This is a major advantage for new games and new hardware, but updates must be applied regularly and news read. CachyOS is Arch-based and provides performance-focused kernels, schedulers, package optimisations and ready gaming profiles. EndeavourOS offers a more user-friendly installation and community experience based on Arch.`
          ),
          p(
            `Yuvarlanan sürümlerde kararlılık ve güncellik arasında denge kurmak kullanıcıya kalır. Kritik bir oyun turnuvasından veya iş tesliminden hemen önce büyük güncelleme yapmak risklidir. Arch tabanlı sistemlerde Btrfs anlık görüntüleri veya başka bir geri dönüş yöntemi bulundurmak güçlü bir güvenlik ağı sağlar. AUR paketleri güvenilirlik ve güncellik açısından değişkendir; her paketi körü körüne kurmayın.`,
            `On rolling releases the user must balance stability and freshness. Updating right before a tournament or deadline is risky. On Arch-based systems Btrfs snapshots or another rollback method provide a strong safety net. AUR packages vary in trustworthiness and freshness; do not install every package blindly.`
          )
        ]
      ),
      section(
        "debian-family",
        "shield-check",
        "Ubuntu, Debian, Linux Mint ve Pop!_OS: kararlı ve tanıdık",
        "Ubuntu, Debian, Linux Mint and Pop!_OS: stable and familiar",
        [
          p(
            `Debian kararlı sürümü uzun süreli destek ve yüksek kararlılık sunar; ancak oyun için gerekli yeni Mesa ve çekirdek sürümleri bazen geride kalır. Ubuntu ve türevleri daha güncel paketler ve geniş topluluk desteği sağlar. Pop!_OS özellikle NVIDIA sürücülerini hazır sunması ve oyun araçlarıyla bilinir. Linux Mint geleneksel masaüstü deneyimi arayanlar için uygundur.`,
            `Debian stable offers long-term support and high stability, but new Mesa and kernel versions needed for gaming may lag behind. Ubuntu and its derivatives provide more current packages and broad community support. Pop!_OS is known especially for shipping NVIDIA drivers ready and for gaming tools. Linux Mint suits users seeking a traditional desktop experience.`
          ),
          p(
            `Bu ailede oyun deneyimini iyileştirmek için Flatpak Steam, Flatpak Mesa sürücüleri, Proton sürümleri ve mümkünse daha yeni çekirdek kullanılabilir. Ubuntu'nun Snap paketleri bazı kullanıcılar için istenmeyen farklılıklar yaratır; Steam'in Flatpak veya resmî depo sürümünü tercih etmek performans ve uyumluluk açısından daha öngörülebilir olabilir.`,
            `To improve gaming on this family use Flatpak Steam, Flatpak Mesa drivers, recent Proton versions and a newer kernel where possible. Ubuntu's Snap packages create unwanted differences for some users; preferring the Flatpak or official repository version of Steam may be more predictable for performance and compatibility.`
          )
        ]
      ),
      section(
        "opensuse-others",
        "layers",
        "openSUSE, NixOS, Void ve Gentoo: özel ihtiyaçlar",
        "openSUSE, NixOS, Void and Gentoo: special needs",
        [
          p(
            `openSUSE Tumbleweed yuvarlanan sürümüyle güncel paketler ve Btrfs anlık görüntüleriyle güçlü bir geri dönüş sağlar. NixOS bildirimsel yapılandırma ve tekrarlanabilir sistem modeliyle öne çıkar; oyun için gerekli paketleri ve sürücüleri bildirimsel olarak tanımlayabilirsiniz. Void hafif ve sade bir yapı sunar, Gentoo ise derleme ve ince ayar isteyenler içindir. Bu dağıtımlar daha fazla öğrenme eğrisi ve topluluk desteği gerektirir.`,
            `openSUSE Tumbleweed offers current packages with its rolling release and strong rollback through Btrfs snapshots. NixOS stands out with declarative configuration and a reproducible system model; gaming packages and drivers can be defined declaratively. Void offers a lightweight minimal structure and Gentoo is for those wanting compilation and fine tuning. These distributions require a steeper learning curve and more community support.`
          ),
          p(
            `Seçim yaparken topluluğun büyüklüğü ve sorun çözme kaynaklarının erişilebilirliği önemlidir. Popüler bir dağıtımda karşılaştığınız oyun sorununun çözümünü bulmak daha kolaydır. Öte yandan bildirimsel veya atomic bir sistem, tekrar kurulum ve sistem yönetimi konusunda uzun vadeli avantaj sağlayabilir. Hangi dağıtımı seçerseniz seçin, önce canlı USB üzerinden kendi donanımınızla test edin.`,
            `When choosing, community size and availability of problem-solving resources matter. On a popular distribution it is easier to find a fix for a game problem you encounter. On the other hand a declarative or atomic system can provide long-term advantages in reproducibility and system management. Whichever distribution you choose, first test it on a live USB with your own hardware.`
          )
        ]
      ),
      section(
        "decision-table",
        "file-text",
        "Kime hangi dağıtım? Karar tablosu",
        "Which distribution for whom? Decision table",
        [
          p(
            `Aşağıdaki tablo tipik kullanıcı profillerine göre yönlendirme sunar. Bu bir kesin kural değil, başlangıç noktasıdır. Donanımınızın ne kadar yeni olduğu, NVIDIA kullanıp kullanmadığınız, el konsolu sahibi olup olmadığınız ve güncellemelerle ne kadar ilgilenmek istediğiniz kararı belirler.`,
            `The table below offers guidance for typical user profiles. It is not a strict rule but a starting point. How new your hardware is, whether you use NVIDIA, whether you own a handheld and how much you want to manage updates determine the decision.`
          ),
          table(
            ["Kullanıcı profili", "Önerilen", "Neden", "Alternatif"],
            ["User profile", "Recommended", "Why", "Alternative"],
            [
              ["Yeni başlayan masaüstü oyuncusu", "Bazzite veya Fedora Kinoite", "Hazır oyun araçları, güncel Mesa, atomic geri dönüş", "Nobara"],
              ["NVIDIA kullanan oyuncu", "Pop!_OS veya Bazzite NVIDIA", "Hazır sürücü ve güncel paketler", "CachyOS"],
              ["En yeni donanım", "CachyOS veya Arch", "Son çekirdek ve Mesa", "Fedora Tumbleweed"],
              ["Kararlılık isteyen", "Debian veya Ubuntu LTS", "Uzun destek, az sürpriz", "Pop!_OS"],
              ["Handheld sahibi", "Bazzite Deck veya SteamOS", "Kontrol ve uyku desteği", "ChimeraOS"],
              ["El ayarı seven", "Arch veya CachyOS", "Tam kontrol", "NixOS"],
              ["Bildirimsel sistem isteyen", "NixOS", "Tekrarlanabilir yapılandırma", "Bazzite"],
              ["Düşük donanım", "Xubuntu, Lubuntu veya hafif dağıtım", "Düşük kaynak kullanımı", "Linux Mint XFCE"]
            ],
            [
              ["New desktop gamer", "Bazzite or Fedora Kinoite", "Ready gaming tools, current Mesa, atomic rollback", "Nobara"],
              ["NVIDIA gamer", "Pop!_OS or Bazzite NVIDIA", "Ready driver and current packages", "CachyOS"],
              ["Newest hardware", "CachyOS or Arch", "Latest kernel and Mesa", "Fedora Tumbleweed"],
              ["Wants stability", "Debian or Ubuntu LTS", "Long support, few surprises", "Pop!_OS"],
              ["Handheld owner", "Bazzite Deck or SteamOS", "Controls and suspend support", "ChimeraOS"],
              ["Likes tinkering", "Arch or CachyOS", "Full control", "NixOS"],
              ["Wants declarative system", "NixOS", "Reproducible configuration", "Bazzite"],
              ["Low-end hardware", "Xubuntu, Lubuntu or lightweight distro", "Low resource use", "Linux Mint XFCE"]
            ]
          ),
          code(
            "Mevcut sistemin oyun yeterliliğini inceleme",
            "Inspecting current system gaming suitability",
            `cat /etc/os-release
uname -r
glxinfo -B | head -n 30
vulkaninfo --summary | head -n 40
inxi -Fxz | head -n 60
lspci -k | grep -A 3 -i -E "vga|3d"
nvidia-smi
flatpak list --app | head -n 30
rpm-ostree status 2>/dev/null | head -n 20
btrfs subvolume list / 2>/dev/null | head -n 20`,
            "glxinfo ve vulkaninfo hangi sürücü ve sürümün etkin olduğunu gösterir. lspci -k çekirdek sürücüsünü listeler. rpm-ostree status atomic sistemdeki mevcut ve önceki dağıtımları gösterir. Bu bilgileri kaydetmek, yeni dağıtıma geçtikten sonra performans ve uyumluluk farkını karşılaştırmayı kolaylaştırır.",
            "glxinfo and vulkaninfo show which driver and version are active. lspci -k lists the kernel driver. rpm-ostree status shows current and previous deployments on an atomic system. Recording this information makes it easier to compare performance and compatibility after moving to a new distribution."
          )
        ]
      ),
      section(
        "migration-tips",
        "download",
        "Geçiş öncesi test, yedekleme ve çift önyükleme",
        "Pre-migration testing, backups and dual boot",
        [
          p(
            `Yeni bir dağıtıma geçmeden önce mevcut sisteminizi yedekleyin ve canlı USB üzerinden ağ, ses, GPU, Bluetooth ve oyun performansını test edin. Canlı ortamda oyunları tam hızda denemek zor olsa da sürücülerin ve temel donanımın çalışıp çalışmadığı görülür. Oyun kütüphanenizi ayrı bir diskte veya yedekte tutmak, Steam dosyalarını yeniden indirmekten kurtarır.`,
            `Before moving to a new distribution back up your current system and test networking, audio, GPU, Bluetooth and gaming performance from a live USB. Testing games at full speed in a live environment is difficult, but it shows whether drivers and basic hardware work. Keeping your game library on a separate disk or backup saves re-downloading Steam files.`
          ),
          p(
            `Çift önyükleme kurulumunda Windows'un yanına Linux kurarken Secure Boot, BitLocker ve disk bölümleme düzenine dikkat edin. Windows güncellemeleri bazen önyükleme sırasını değiştirebilir; BIOS'tan önyükleme sırasını kontrol edin. Her iki işletim sisteminin verilerini ayrı tutmak ve yedeklemek, yanlış disk seçiminden kaynaklanan kayıpları önler.`,
            `When dual-booting Linux alongside Windows pay attention to Secure Boot, BitLocker and partition layout. Windows updates can sometimes change the boot order; check it in BIOS. Keeping each operating system's data separate and backed up prevents losses from selecting the wrong disk.`
          )
        ]
      ),
      section(
        "myths",
        "alert-circle",
        "Yaygın efsaneler ve gerçekler",
        "Common myths and facts",
        [
          table(
            ["Efsane", "Gerçek"],
            ["Myth", "Fact"],
            [
              ["Arch her oyunda daha fazla FPS verir", "Fark çoğunlukla güncel sürücü ve çekirdekten gelir; yapılandırma ve donanım daha belirleyicidir"],
              ["Ubuntu oyun için kötüdür", "Güncel Flatpak ve sürücülerle çalışır; LTS bazen eski Mesa taşır"],
              ["Wayland oyun için hazırdır", "Modern sürücülerde büyük ilerleme var; bazı uygulamalar ve ekran paylaşımı hâlâ X11 gerektirebilir"],
              ["Proton her Windows oyununu çalıştırır", "Anti-cheat ve özel sürücüler bazı oyunları engeller"],
              ["Atomic dağıtımda hiçbir şey kuramam", "Flatpak, toolbox ve katmanlarla paketler kurulabilir"],
              ["Pil için ayrı dağıtım gerekir", "TLP, PowerTOP ve çekirdek ayarları birçok dağıtımda uygulanabilir"]
            ],
            [
              ["Arch always gives more FPS", "The difference mostly comes from newer drivers and kernel; configuration and hardware matter more"],
              ["Ubuntu is bad for gaming", "It works with current Flatpak and drivers; LTS sometimes carries older Mesa"],
              ["Wayland is ready for gaming", "There has been major progress on modern drivers; some applications and screen sharing may still need X11"],
              ["Proton runs every Windows game", "Anti-cheat and special drivers block some games"],
              ["I cannot install anything on an atomic distro", "Packages can be installed with Flatpak, toolbox and layers"],
              ["Battery life needs a special distro", "TLP, PowerTOP and kernel settings can be applied on many distributions"]
            ]
          ),
          p(
            `Sonuç olarak oyun için dağıtım seçimi kişisel bir denge kararıdır: güncellik mi, kararlılık mı, az bakım mı, yoksa tam kontrol mü istiyorsunuz? Hangi dağıtımı seçerseniz seçin, güncel GPU sürücüsü, sağlıklı bir Steam/Proton kurulumu ve ölçüm alışkanlığı çoğu sorunun üstesinden gelir.`,
            `In the end choosing a gaming distribution is a personal balance: do you want freshness, stability, low maintenance or full control? Whichever distribution you choose, a current GPU driver, a healthy Steam/Proton setup and a habit of measuring get you past most problems.`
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
            ["GPU üreticimi, modelimi ve sürücü ihtiyacımı belirledim", "I identified my GPU vendor, model and driver needs"],
            ["Cihaz türüme göre (masaüstü, dizüstü, handheld) ölçütleri sıraladım", "I ranked criteria for my device type (desktop, laptop, handheld)"],
            ["Aday dağıtımları canlı USB üzerinden kendi donanımımla test ettim", "I tested candidate distributions on a live USB with my own hardware"],
            ["Mevcut oyun kütüphanemi ve kişisel verilerimi yedekledim", "I backed up my game library and personal data"],
            ["Çift önyükleme planlıyorsam disk, Secure Boot ve BitLocker durumunu kontrol ettim", "If planning dual boot I checked disk, Secure Boot and BitLocker state"],
            ["Seçtiğim dağıtımın güncelleme modelini ve geri dönüş yöntemini öğrendim", "I learned the update model and rollback method of my chosen distribution"],
            ["Steam, Proton, MangoHud ve gerekli Flatpak izinlerini test ettim", "I tested Steam, Proton, MangoHud and required Flatpak permissions"],
            ["HDR, VRR ve ekran paylaşımı gibi özellikleri kendi ekranımda denedim", "I tried features such as HDR, VRR and screen sharing on my own display"],
            ["Topluluk desteği ve sorun giderme kaynaklarına erişimimi doğruladım", "I verified access to community support and troubleshooting resources"],
            ["Geri dönüş planımı yazılı hale getirdim", "I documented my rollback plan"]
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
            `Aşağıdaki iki ana video konuyu iki dilde ele alır: ilki İngilizce olarak 2026 için en iyi Linux oyun dağıtımlarını karşılaştırır; ikincisi Türkçe olarak Linux'ta oyun oynamak için bilinmesi gerekenleri anlatır. Ek videolar İngilizce olarak Nobara, Bazzite ve CachyOS karşılaştırmasını, Türkçe olarak kişiye uygun Linux dağıtımı seçimini ele alır.`,
            `The two main videos cover the topic in two languages: the first compares the best Linux gaming distributions for 2026 in English; the second explains what you need to know to game on Linux in Turkish. The extras compare Nobara, Bazzite and CachyOS in English and discuss choosing the right Linux distribution for you in Turkish.`
          ),
          videos("", "", "", "", [
            video(
              "_RlrtVMVU9A",
              "Best Linux Distros for Gaming in 2026",
              "Best Linux Distros for Gaming in 2026",
              "CodingBite (İngilizce)",
              "CodingBite (English)",
              "Oyun için öne çıkan Linux dağıtımlarını karşılaştırır ve hangi kullanıcıya uygun olduklarını tartışır.",
              "Compares leading Linux distributions for gaming and discusses which user each suits."
            ),
            video(
              "n9fhjlIxvjU",
              "Linux'ta Oyun Oynamak İçin Bilmen Gereken HER ŞEY",
              "Linux'ta Oyun Oynamak İçin Bilmen Gereken HER ŞEY",
              "Yusuf İpek (Türkçe)",
              "Yusuf İpek (Turkish)",
              "Linux'ta oyun oynamak için dağıtım seçimi, Steam, Proton ve araçlar hakkında bilinmesi gerekenleri Türkçe anlatır.",
              "Explains in Turkish what you need to know about distribution choice, Steam, Proton and tools for gaming on Linux."
            )
          ]),
          videos(
            "Ek videolar",
            "Extra videos",
            `İki ek kaynak: ilki İngilizce olarak Nobara, Bazzite ve CachyOS dağıtımlarını oyun açısından karşılaştırır; ikincisi Türkçe olarak kişiye uygun Linux dağıtımı seçimini kategorilere ayırarak anlatır.`,
            `Two extras: the first compares Nobara, Bazzite and CachyOS for gaming in English; the second breaks down choosing the right Linux distribution for you by category in Turkish.`,
            [
              video(
                "Xr2cZsYClI0",
                "Nobara vs Bazzite vs CachyOS: Which Linux is Actually Best for Gaming?",
                "Nobara vs Bazzite vs CachyOS: Which Linux is Actually Best for Gaming?",
                "PulsarTECH (İngilizce)",
                "PulsarTECH (English)",
                "Üç popüler oyun dağıtımını kurulum, güncellik ve oyun deneyimi açısından karşılaştırır.",
                "Compares three popular gaming distributions in terms of installation, freshness and gaming experience."
              ),
              video(
                "HRkpSxl2_8E",
                "Senin İçin En İyi Linux Dağıtımı... (8 Kategori)",
                "Senin İçin En İyi Linux Dağıtımı... (8 Kategori)",
                "Yusuf İpek (Türkçe)",
                "Yusuf İpek (Turkish)",
                "Farklı kullanıcı ihtiyaçlarına göre Linux dağıtımı seçimini sekiz kategoride Türkçe olarak anlatır.",
                "Explains choosing a Linux distribution for different user needs across eight categories in Turkish."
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
            `Aşağıdaki sekiz resmî kaynak Bazzite, CachyOS, Nobara, Fedora Atomic, Proton ve ProtonDB konusunda birincil başvuru noktalarıdır. Sürüm farklarını ve donanım uyumluluğunu kendi ortamınızda doğrulayın.`,
            `The eight official resources below are primary references for Bazzite, CachyOS, Nobara, Fedora Atomic, Proton and ProtonDB. Verify version differences and hardware compatibility in your own environment.`
          ),
          links("", "", [
            ext("https://bazzite.gg/", "Bazzite", "Oyun ve handheld odaklı Fedora Atomic tabanlı imajın resmî sitesi.", "Official site of the gaming and handheld focused Fedora Atomic based image."),
            ext("https://docs.bazzite.gg/", "Bazzite Documentation", "Bazzite kurulumu, araçlar, sorun giderme ve güncelleme belgeleri.", "Bazzite installation, tools, troubleshooting and update documentation."),
            ext("https://cachyos.org/", "CachyOS", "Performans odaklı Arch tabanlı dağıtımın resmî sitesi.", "Official site of the performance-focused Arch-based distribution."),
            ext("https://nobaraproject.org/", "Nobara Project", "Oyun ve içerik üretimi için hazırlanmış Fedora tabanlı dağıtım.", "Fedora-based distribution prepared for gaming and content creation."),
            ext("https://fedoraproject.org/atomic-desktops/", "Fedora Atomic Desktops", "Fedora Atomic masaüstü imajları ve güncelleme modeli hakkında bilgi.", "Information about Fedora Atomic desktop images and the update model."),
            ext("https://github.com/ValveSoftware/Proton", "Proton", "Proton sürümleri, uyumluluk ve hata ayıklama belgeleri.", "Proton releases, compatibility and debugging documentation."),
            ext("https://www.protondb.com/", "ProtonDB", "Topluluk tarafından bildirilen oyun uyumluluk ve ayar verileri.", "Community-reported game compatibility and configuration data."),
            ext("https://wiki.archlinux.org/title/Gaming", "Arch Wiki: Gaming", "Linux oyun araçları, Steam, Proton ve performans notları.", "Linux gaming tools, Steam, Proton and performance notes.")
          ])
        ]
      )
    ]
  };

  LP.data.addArticles([guideGamingDistro]);

})();
