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

  var guideWindowsApps = {
    id: "running-windows-apps-on-linux",
    category: "install-hardware",
    order: 38,
    icon: "package",
    tone: "plum",
    published: "2026-12-27",
    updated: "2026-12-27",
    readingTime: 41,
    level: L("Orta", "Intermediate"),
    title: L(
      "Linux'ta Windows Uygulamaları Çalıştırmak: Wine, Bottles ve QEMU/KVM Sanallaştırması",
      "Running Windows Apps on Linux: Wine, Bottles & QEMU/KVM Virtualization"
    ),
    summary: L(
      "Uyumluluk katmanı, konteyner ve sanallaştırma arasındaki farkı netleştiren; Wine önekleri, Bottles, Proton, Winetricks, QEMU/KVM, libvirt, virt-manager, TPM/Secure Boot, VirtIO sürücüleri, dosya paylaşımı, VFIO GPU geçişi, güvenlik ve sorun giderme üzerine kapsamlı uygulamalı rehber.",
      "A comprehensive practical guide that clarifies the difference between compatibility layers, containers and virtualisation: Wine prefixes, Bottles, Proton, Winetricks, QEMU/KVM, libvirt, virt-manager, TPM/Secure Boot, VirtIO drivers, file sharing, VFIO GPU passthrough, security and troubleshooting."
    ),
    highlights: L(
      [
        "Wine, Bottles, Proton ve QEMU/KVM arasında doğru aracı seçme",
        "Wine önekleri, DLL geçersiz kılmaları, Winetricks ve hata ayıklama",
        "Bottles'ta Flatpak sandbox, runner ve bağımlılık yönetimi",
        "KVM/QEMU ve libvirt ile Windows 11 VM: UEFI, TPM 2.0, VirtIO",
        "Dosya paylaşımı, VFIO GPU geçişi, izolasyon ve sorun giderme"
      ],
      [
        "Choose the right tool between Wine, Bottles, Proton and QEMU/KVM",
        "Wine prefixes, DLL overrides, Winetricks and debugging",
        "Flatpak sandbox, runner and dependency management in Bottles",
        "Windows 11 VM with KVM/QEMU and libvirt: UEFI, TPM 2.0, VirtIO",
        "File sharing, VFIO GPU passthrough, isolation and troubleshooting"
      ]
    ),
    tags: L(
      ["Wine", "Bottles", "Proton", "QEMU", "KVM", "Libvirt", "Windows", "GPU geçişi", "Sanallaştırma"],
      ["Wine", "Bottles", "Proton", "QEMU", "KVM", "Libvirt", "Windows", "GPU passthrough", "Virtualization"]
    ),
    sections: [
      section(
        "kapsam",
        "circle-help",
        "Doğru aracı seçmek: uyumluluk katmanı mı, sanal makine mi?",
        "Choosing the right tool: compatibility layer or virtual machine?",
        [
          p(
            `Linux'ta bir Windows uygulamasını çalıştırmak istediğinizde karşınıza üç temel yaklaşım çıkar: Wine tabanlı uyumluluk katmanları, sanal makine (QEMU/KVM) ve uzak masaüstü/bulut çözümleri. Wine bir emülatör değildir; Windows API çağrılarını POSIX ve Linux çekirdek çağrılarına çevirir. Bu nedenle aynı çekirdek ve donanım hızında çalışır ama Windows'un iç yapısına derinden bağlı uygulamalarda (çekirdek sürücüsü, DRM, anti-cheat, bazı Office eklentileri) başarısız olabilir.`,
            `When you want to run a Windows application on Linux you face three main approaches: Wine-based compatibility layers, a virtual machine (QEMU/KVM) and remote desktop/cloud solutions. Wine is not an emulator; it translates Windows API calls into POSIX and Linux kernel calls. That is why it runs at native speed on the same kernel and hardware, but it can fail on applications deeply tied to Windows internals (kernel drivers, DRM, anti-cheat, some Office add-ins).`
          ),
          p(
            `Sanal makine ise içinde gerçek bir Windows çekirdeği çalıştırır: uyumluluk çok yüksektir, anti-cheat ve sürücü gerektiren yazılımlar çalışır; karşılığında RAM, disk ve CPU maliyeti vardır. GPU geçişi yapılmadıkça 3D performansı düşüktür. Karar için uygulamanın ihtiyacını, lisansını ve güvenlik riskini değerlendirin; mümkünse önce açık kaynak yerel alternatifi deneyin.`,
            `A virtual machine runs a real Windows kernel inside: compatibility is very high and software requiring drivers or anti-cheat works; the cost is RAM, disk and CPU overhead. Without GPU passthrough 3D performance is low. For the decision, assess the application's needs, licence and security risk; where possible, try a native open-source alternative first.`
          ),
          table(
            ["Yaklaşım", "Nasıl çalışır?", "Uyumluluk", "Performans", "En uygun"],
            ["Approach", "How it works", "Compatibility", "Performance", "Best for"],
            [
              ["Wine / Bottles", "Win32 API'lerini POSIX'e çevirir", "Orta-yüksek", "Neredeyse yerel", "Basit masaüstü uygulamaları, eski oyunlar"],
              ["Proton / Lutris", "Wine + DXVK/VKD3D + oyun yamaları", "Oyunlarda yüksek", "Yüksek", "Steam ve Windows oyunları"],
              ["QEMU/KVM VM", "Gerçek Windows çekirdeği sanal donanımda", "Çok yüksek", "Donanıma bağlı", "Office/Adobe/anti-cheat, izolasyon"],
              ["GPU geçişli VM", "Fiziksel GPU'yu VM'e atar", "Çok yüksek", "Yerel GPU gücü", "Ağır 3D, CUDA, oyun"],
              ["Uzak masaüstü / bulut", "Windows başka makinede çalışır", "Tam", "Ağa bağlı", "Ara sıra kullanılan veya lisanslı kurumsal uygulamalar"]
            ],
            [
              ["Wine / Bottles", "Translates Win32 APIs to POSIX", "Medium-high", "Near native", "Simple desktop apps, older games"],
              ["Proton / Lutris", "Wine + DXVK/VKD3D + game patches", "High for games", "High", "Steam and Windows games"],
              ["QEMU/KVM VM", "Real Windows kernel on virtual hardware", "Very high", "Hardware-dependent", "Office/Adobe/anti-cheat, isolation"],
              ["GPU passthrough VM", "Passes a physical GPU into the VM", "Very high", "Native GPU power", "Heavy 3D, CUDA, gaming"],
              ["Remote desktop / cloud", "Windows runs on another machine", "Full", "Network-dependent", "Occasional or licensed enterprise apps"]
            ]
          ),
          callout(
            "warn",
            "Windows lisansı ve güvenlik kuralları geçerlidir",
            "Windows licensing and security rules still apply",
            `Bir Windows uygulamasını veya Windows'u VM içinde çalıştırmak lisans yükümlülüklerini ortadan kaldırmaz. Windows 11'i sanal makinede etkinleştirmek için uygun lisans gerekir; Office ve diğer uygulamaların lisanslarını kendi hesabınızda doğrulayın. Kaynağı bilinmeyen kırılmış kurulum paketlerini çalıştırmayın.`,
            `Running a Windows application or Windows in a VM does not remove licence obligations. Activating Windows 11 in a virtual machine needs a valid licence; verify licences for Office and other apps on your own account. Do not run cracked installers of unknown origin.`
          ),
          links("Bu rehberle birlikte okuyun", "Read together with this guide", [
            pageLink(
              "article",
              "virtual-machines-kvm-qemu-gpu-passthrough",
              "KVM/QEMU ve GPU geçişi ile ileri sanallaştırma",
              "Advanced virtualisation with KVM/QEMU and GPU passthrough",
              "Ayrıntılı VFIO, IOMMU, Looking Glass ve performans ayarları.",
              "Detailed VFIO, IOMMU, Looking Glass and performance tuning."
            ),
            pageLink(
              "article",
              "windows-games-on-linux",
              "Linux'ta Windows oyunları",
              "Windows games on Linux",
              "Proton, DXVK, anti-cheat ve oyun odaklı ayarlar.",
              "Proton, DXVK, anti-cheat and game-focused settings."
            ),
            pageLink(
              "article",
              "linux-gaming-guide",
              "Linux oyun rehberi",
              "Linux gaming guide",
              "Steam Play, Lutris, Heroic ve Bottles ile oyun kurulumu.",
              "Game setup with Steam Play, Lutris, Heroic and Bottles."
            ),
            pageLink(
              "article",
              "open-source-office-productivity-guide",
              "Açık kaynak ofis ve üretkenlik",
              "Open-source office and productivity",
              "Windows uygulamasına geçmeden önce açık kaynak alternatifler.",
              "Open-source alternatives before reaching for a Windows app."
            )
          ])
        ]
      ),
      section(
        "wine",
        "layers",
        "Wine temelleri: önek, DLL, kayıt defteri ve Winetricks",
        "Wine fundamentals: prefix, DLLs, registry and Winetricks",
        [
          p(
            `Wine'ın temel birimi önektir (prefix): Windows sürücü haritası (C:, Z:), kayıt defteri, Windows kütüphaneleri ve uygulama ayarlarının bulunduğu klasördür. Varsayılan önek ~/.wine'dir; ancak her uygulamayı ayrı bir öneke kurmak sorunları izole eder ve bir uygulamanın bozduğu ayarların diğerlerini etkilemesini önler. WINEARCH=win64 ile 64-bit önek oluşturulur; 32-bit uygulamalar yeni WoW64 modunda çoğu dağıtımda aynı önekte çalışabilir.`,
            `The basic unit of Wine is the prefix: a directory holding the Windows drive mapping (C:, Z:), registry, Windows libraries and application settings. The default prefix is ~/.wine; however installing each application in its own prefix isolates problems and stops one app's broken settings from affecting others. WINEARCH=win64 creates a 64-bit prefix; 32-bit apps can run in the same prefix on most distributions in the new WoW64 mode.`
          ),
          code(
            "Uygulama için ayrı ve temiz bir Wine öneki oluşturma",
            "Creating a separate, clean Wine prefix for an application",
            `export WINEPREFIX="$HOME/.local/share/wineprefixes/legacyapp"
export WINEARCH=win64
wineboot --init
winecfg
wine --version
wineboot --update
ls -la "$WINEPREFIX"
cat "$WINEPREFIX/system.reg" | head -n 20`,
            `Önek yolunu her yeni terminalde tekrar dışa aktarmayı unutmayın; kalıcı olsun istiyorsanız .desktop dosyasında veya bir sarmalayıcı betikte ayarlayın. Bir önek bozulduğunda silip yeniden oluşturmak, içindeki verileri kurtarmaya çalışmaktan çoğu zaman daha hızlıdır.`,
            `Remember to export the prefix path in every new terminal; for persistence set it in a .desktop file or a wrapper script. When a prefix breaks, recreating it is usually faster than trying to repair its contents.`
          ),
          code(
            "Bir Windows kurulum dosyasını önek içinde çalıştırma ve günlük toplama",
            "Running a Windows installer in a prefix and collecting logs",
            `export WINEPREFIX="$HOME/.local/share/wineprefixes/legacyapp"
cd "$HOME/Downloads"
WINEDEBUG=+err,+warn wine legacy-setup.exe
WINEDEBUG=-all wine legacy-setup.exe /S
wine uninstaller
wine reg query "HKCU\\Software\\Wine" /s
wine taskmgr
wineserver -k`,
            `WINEDEBUG=+err,+warn çıktısı hatanın DLL, dosya erişimi veya eksik bağımlılık kaynaklı olup olmadığını gösterir. Kurulum “sessiz” seçeneği destekliyorsa /S veya /quiet gibi parametreleri deneyin; başarısız kurulumdan sonra öneki silip temiz başlamak en güvenilir yoldur.`,
            `WINEDEBUG=+err,+warn output shows whether the failure is a DLL, file access or missing dependency issue. If the installer supports a silent option try /S or /quiet; after a failed install, deleting the prefix and starting clean is the most reliable path.`
          ),
          p(
            `Winetricks, Wine öneğine yazı tipleri, Visual C++ çalışma zamanları, .NET, DirectX bileşenleri veya kayıt defteri ayarları eklemek için kullanılan topluluk aracıdır. Her öneğe tüm bileşenleri yüklemek yanlıştır; yalnızca uygulamanın belgelerinin veya Wine AppDB notlarının istediği bileşenleri ekleyin. DLL geçersiz kılmaları için WINEDLLOVERRIDES ortam değişkeni veya winecfg kütüphaneler sekmesi kullanılır.`,
            `Winetricks is a community tool for adding fonts, Visual C++ runtimes, .NET, DirectX components or registry settings to a Wine prefix. Installing every component into every prefix is wrong; add only what the application's documentation or Wine AppDB notes require. DLL overrides use the WINEDLLOVERRIDES environment variable or the winecfg libraries tab.`
          ),
          code(
            "Winetricks ile yalnızca gerekli bağımlılıkları ekleme ve DLL geçersiz kılma",
            "Adding only required dependencies with Winetricks and overriding DLLs",
            `export WINEPREFIX="$HOME/.local/share/wineprefixes/legacyapp"
sudo apt install winetricks
winetricks --version
winetricks -q corefonts
winetricks -q vcrun2022
winetricks -q dotnet48
WINEDLLOVERRIDES="mscoree=d;mshtml=d" wine app.exe
wine reg add "HKCU\\Software\\Wine\\AppDefaults\\legacyapp.exe" /v Version /t REG_SZ /d win10 /f`,
            `dotnet48 ve vcrun2022 gibi bileşenler öneki büyütür ve kurulum sırasında indirme gerektirir. Yalnızca gerekiyorsa yükleyin; önek yedeğini kopyalayarak çalışan bir durumu saklayabilirsiniz.`,
            `Components such as dotnet48 and vcrun2022 grow the prefix and require downloads during installation. Install only if needed; you can copy the prefix directory to keep a working state as a snapshot.`
          ),
          callout(
            "tip",
            "Uygulamanın Windows sürümünü ve DPI ayarını test edin",
            "Test the app's Windows version and DPI setting",
            `Eski uygulamalar Windows 7, yeni uygulamalar Windows 10/11 olarak tanıtılmak isteyebilir. winecfg içinde Windows sürümünü ve grafik sekmesindeki DPI değerini değiştirerek bozuk arayüz veya kurulum hatalarını çözebilirsiniz. Her değişikliği tek tek yapın ve not alın.`,
            `Old apps may want to see Windows 7 while newer apps expect Windows 10/11. Changing the Windows version and the DPI value on the graphics tab in winecfg can fix broken UI or installer errors. Change one setting at a time and keep notes.`
          )
        ]
      ),
      section(
        "bottles",
        "package",
        "Bottles: Wine öneklerini yönetmek için görsel ve izole ortam",
        "Bottles: a visual and isolated environment to manage Wine prefixes",
        [
          p(
            `Bottles, Wine öneklerini “şişe” adı verilen ayrı ortamlarda yönetmeyi, farklı Wine çalıştırıcılarını (Soda, Caffe, Proton tabanlılar), DXVK/VKD3D sürümlerini ve bağımlılıkları tek arayüzden kurmayı sağlar. Flatpak olarak kurulduğunda uygulama sandbox içinde çalışır; bu, güvenlik açısından avantajdır ancak varsayılan izinlerle bazı klasörlere erişemeyebilir.`,
            `Bottles lets you manage Wine prefixes in separate environments called bottles and install different Wine runners (Soda, Caffe, Proton-based ones), DXVK/VKD3D versions and dependencies from one interface. Installed as a Flatpak it runs inside a sandbox; that is a security advantage, but with default permissions it may not access some folders.`
          ),
          code(
            "Bottles ve Flatseal'i Flatpak üzerinden kurma",
            "Installing Bottles and Flatseal via Flatpak",
            `flatpak remote-add --if-not-exists flathub https://flathub.org/repo/flathub.flatpakrepo
flatpak install -y flathub com.usebottles.bottles
flatpak install -y flathub com.github.tchx84.Flatseal
flatpak run com.usebottles.bottles
flatpak info com.usebottles.bottles
flatpak permission-show com.usebottles.bottles`,
            `Flatpak kurulu değilse dağıtımınızın paket yöneticisiyle flatpak paketini kurun ve oturumu yeniden başlatın. Bottles'ın çalışması için kullanıcı ad alanları ve dosya sistemi izinleri gerekir; bu izinleri Flatseal ile yalnızca ihtiyaç duyduğunuz klasörlere açın.`,
            `If Flatpak is not installed, install the flatpak package with your distribution's package manager and restart the session. Bottles needs user namespaces and filesystem permissions; open only the folders you actually need in Flatseal.`
          ),
          p(
            `Bottles'ta bir şişe oluştururken uygulamanın türüne göre “Application” veya “Gaming” ortamı seçilir. Gaming ortamı DXVK, VKD3D, esync/fsync ve MangoHud gibi oyun bileşenlerini hazırlar; Application ortamı ofis ve masaüstü araçları için daha sade kalır. Her şişenin kendi çalıştırıcı sürümü, bağımlılıkları ve yedekleme dışa aktarımı vardır.`,
            `When creating a bottle in Bottles you choose an Application or Gaming environment based on the app type. The Gaming environment prepares components such as DXVK, VKD3D, esync/fsync and MangoHud; the Application environment stays leaner for office and desktop tools. Each bottle has its own runner version, dependencies and backup export.`
          ),
          table(
            ["Bottles ayarı", "Ne işe yarar?", "Öneri"],
            ["Bottles setting", "What it does", "Recommendation"],
            [
              ["Runner (Soda/Caffe/Proton)", "Wine sürümünü ve yamaları belirler", "Uygulama çalışana kadar varsayılanı koruyun; sorun varsa eski sürüm deneyin"],
              ["DXVK / VKD3D", "Direct3D'yi Vulkan'a çevirir", "Oyunlarda açık, ofis uygulamalarında genellikle kapalı"],
              ["Dependencies", "vcrun, dotnet, fonts gibi paketler", "Yalnızca uygulamanın istediklerini kurun"],
              ["Environment variables", "WINEDLLOVERRIDES, DXVK_HUD vb.", "Her değişikliği tek başına test edin"],
              ["Sandbox / Flatpak izinleri", "Dosya sistemi ve aygıt erişimi", "Yalnızca gerekli klasör ve aygıtları açın"],
              ["Backup / export", "Şişeyi yedekleme ve başka makineye taşıma", "Çalışan durumu yedekleyin"]
            ],
            [
              ["Runner (Soda/Caffe/Proton)", "Sets the Wine version and patches", "Keep the default until the app works; try older versions if issues"],
              ["DXVK / VKD3D", "Translates Direct3D to Vulkan", "On for games, usually off for office apps"],
              ["Dependencies", "Packages such as vcrun, dotnet, fonts", "Install only what the app requests"],
              ["Environment variables", "WINEDLLOVERRIDES, DXVK_HUD etc.", "Test each change in isolation"],
              ["Sandbox / Flatpak permissions", "Filesystem and device access", "Open only required folders and devices"],
              ["Backup / export", "Back up and move a bottle", "Back up a working state"]
            ]
          ),
          callout(
            "warn",
            "Bottles bir güvenlik duvarı değildir",
            "Bottles is not a security boundary",
            `Bir şişe içinde çalışan Windows uygulaması, Flatpak izin verdiği klasörlere erişebilir. Güvenilmeyen bir uygulamayı Bottles'ta çalıştırmak yerine izole bir sanal makinede veya ayrı kullanıcı hesabında çalıştırın; Flatseal'de ev dizininin tamamını açmayın.`,
            `A Windows app running in a bottle can access folders allowed by the Flatpak permission. For untrusted software, run it in an isolated VM or separate user account instead of Bottles; do not grant the whole home directory in Flatseal.`
          )
        ]
      ),
      section(
        "uygulamalar",
        "file-text",
        "Hangi uygulamalar gerçekten çalışır, hangileri sanal makine ister?",
        "Which applications actually work and which need a virtual machine?",
        [
          p(
            `Wine uyumluluğu uygulamaya ve sürüme göre değişir; Wine AppDB ve ProtonDB gibi topluluk veritabanları hangi sürümün hangi uygulamada çalıştığını gösterir. Kurumsal uygulamalarda, özellikle Windows çekirdek sürücüsü, TPM, Secure Boot, etkinleştirme sunucusu veya donanım kimliği isteyen yazılımlarda sanal makine çoğu zaman tek güvenilir çözümdür.`,
            `Wine compatibility varies by application and version; community databases such as Wine AppDB and ProtonDB show which version works for which app. For enterprise software, especially apps requiring Windows kernel drivers, TPM, Secure Boot, an activation server or hardware identity, a virtual machine is often the only reliable option.`
          ),
          table(
            ["Uygulama türü", "Wine/Bottles beklentisi", "Daha iyi seçenek", "Not"],
            ["Application type", "Wine/Bottles expectation", "Better option", "Note"],
            [
              ["Basit Win32 araçları", "Genellikle çalışır", "Wine veya Bottles", "Küçük önek ve test ile doğrulayın"],
              ["Eski oyunlar", "Yüksek", "Proton / Lutris", "DXVK ve doğru Proton sürümü"],
              ["Modern çok oyunculu oyunlar", "Değişken", "Proton veya Windows VM", "Kernel anti-cheat VM'de de isteyebilir"],
              ["Microsoft Office 365", "Kısmi / riskli", "LibreOffice, OnlyOffice veya Windows VM", "Etkinleştirme ve güncellemeler sorun çıkarır"],
              ["Adobe Creative Cloud", "Zayıf", "Windows VM veya açık kaynak alternatif", "Donanım hızlandırma ve GPU gerektirir"],
              ["AutoCAD / CAD yazılımları", "Değişken", "Windows VM + GPU geçişi", "Lisans ve performans testi gerekir"],
              [".NET / WinForms uygulamaları", "Orta", "Wine + wine-mono / dotnet veya VM", "Sürüme göre değişir"],
              ["Donanım sürücüsü / yazıcı aracı", "Zayıf", "Windows VM", "Çekirdek sürücüsü gerektirir"]
            ],
            [
              ["Simple Win32 tools", "Usually works", "Wine or Bottles", "Verify with a small prefix and test"],
              ["Old games", "High", "Proton / Lutris", "DXVK and the right Proton version"],
              ["Modern multiplayer games", "Variable", "Proton or Windows VM", "Kernel anti-cheat may also block the VM"],
              ["Microsoft Office 365", "Partial / risky", "LibreOffice, OnlyOffice or Windows VM", "Activation and updates cause issues"],
              ["Adobe Creative Cloud", "Poor", "Windows VM or open-source alternative", "Needs hardware acceleration and GPU"],
              ["AutoCAD / CAD software", "Variable", "Windows VM + GPU passthrough", "Licensing and performance testing required"],
              [".NET / WinForms apps", "Medium", "Wine + wine-mono / dotnet or VM", "Varies by version"],
              ["Hardware driver / printer utility", "Poor", "Windows VM", "Requires a kernel driver"]
            ]
          ),
          p(
            `Uygulama kurulumundan sonra dosya ilişkilendirmeleri ve masaüstü kısayolları için bir sarmalayıcı betik veya .desktop dosyası hazırlayın. Windows uygulaması Z: sürücüsü üzerinden Linux ev dizininize erişebilir; yalnızca ihtiyaç duyduğu klasörü görmesini istiyorsanız önek içinde sembolik bağlantı veya ayrı bir kullanıcı profili kullanın.`,
            `After installing an app, prepare a wrapper script or .desktop file for file associations and desktop shortcuts. A Windows app can access your Linux home directory through the Z: drive; if you want it to see only a specific folder, use a symlink inside the prefix or a separate user profile.`
          ),
          code(
            "Wine uygulaması için masaüstü kısayolu ve çalıştırma sarmalayıcısı oluşturma",
            "Creating a desktop shortcut and wrapper for a Wine application",
            `mkdir -p "$HOME/.local/bin" "$HOME/.local/share/applications"
cat > "$HOME/.local/bin/legacyapp.sh" <<'SH'
export WINEPREFIX="$HOME/.local/share/wineprefixes/legacyapp"
export WINEARCH=win64
exec wine "C:\\Program Files\\LegacyApp\\legacyapp.exe" "$@"
SH
chmod +x "$HOME/.local/bin/legacyapp.sh"
cat > "$HOME/.local/share/applications/legacyapp.desktop" <<'DESKTOP'
[Desktop Entry]
Name=LegacyApp
Exec=/bin/sh /home/user/.local/bin/legacyapp.sh
Type=Application
Categories=Utility;
DESKTOP
update-desktop-database "$HOME/.local/share/applications"
desktop-file-validate "$HOME/.local/share/applications/legacyapp.desktop"`,
            `Sarmalayıcı betiği /bin/sh üzerinden çalıştırıyoruz; böylece betikte shebang veya yorum satırına ihtiyaç kalmaz. Exec yolunu kendi kullanıcı adınıza göre düzeltin ve uygulama düzgün açılmıyorsa terminalden /bin/sh "$HOME/.local/bin/legacyapp.sh" ile hata çıktısını görün.`,
            `Run the wrapper script through /bin/sh so neither a shebang nor comment lines are needed. Replace the Exec path with your own username and run /bin/sh "$HOME/.local/bin/legacyapp.sh" from a terminal to see errors if the app does not open.`
          )
        ]
      ),
      section(
        "proton",
        "gamepad-2",
        "Oyunlar için Proton, Lutris ve DXVK kısa yolu",
        "The Proton, Lutris and DXVK shortcut for games",
        [
          p(
            `Oyunlar için en olgun yol Steam Play/Proton'dur. Proton, Wine üzerine DXVK (Direct3D 9/10/11 -> Vulkan), VKD3D (Direct3D 12 -> Vulkan), FAudio, esync/fsync ve oyun bazlı yamalar ekler. Lutris farklı mağazalardan gelen oyunları yönetir, Heroic Epic/GOG oyunlarını çalıştırır. Bu araçların hepsi arka planda Wine önekleri oluşturur; ancak oyun için optimize edilmiş çalıştırıcılar ve kütüphaneler kullanır.`,
            `For games the most mature path is Steam Play/Proton. Proton adds DXVK (Direct3D 9/10/11 -> Vulkan), VKD3D (Direct3D 12 -> Vulkan), FAudio, esync/fsync and game-specific patches on top of Wine. Lutris manages games from different stores and Heroic runs Epic/GOG titles. All these tools create Wine prefixes behind the scenes but use game-optimised runners and libraries.`
          ),
          code(
            "Steam dışı bir oyunu Proton ile çalıştırma ve Protontricks kullanma",
            "Running a non-Steam game with Proton and using Protontricks",
            `sudo apt install protontricks
protontricks -l
protontricks 123456 vcrun2022
protontricks-launch --appid 123456 setup.exe
PROTON_PATH="$HOME/.steam/steam/steamapps/common/Proton - Experimental/proton"
WINEPREFIX="$HOME/Games/prefixes/retro" "$PROTON_PATH" run retro.exe
MANGOHUD=1 gamemoderun "$PROTON_PATH" run retro.exe`,
            `Protontricks, Steam oyun kimliğiyle o oyunun Proton önekine bağımlılık kurar. Steam kütüphanesi dışındaki oyunlarda Proton'u doğrudan çağırmak yerine Lutris veya Heroic'in kendi sarmalayıcılarını kullanmak daha kolaydır.`,
            `Protontricks installs dependencies into a Steam game's Proton prefix using its app ID. For games outside the Steam library, using Lutris or Heroic wrappers is easier than invoking Proton directly.`
          ),
          bulletList([
            ["Proton sürümünü oyun bazında seçin; yeni sürüm her oyunda daha iyi olmak zorunda değildir", "Select the Proton version per game; a newer version is not always better"],
            ["Steam başlatma seçeneklerinde MANGOHUD=1 ve gamemoderun ile performansı ölçün", "Measure performance with MANGOHUD=1 and gamemoderun in Steam launch options"],
            ["Wayland oturumunda oyun uyumluluğunu görmek için PROTON_ENABLE_WAYLAND=1 ve gamescope seçeneklerini ayrı deneyin", "On a Wayland session test PROTON_ENABLE_WAYLAND=1 and gamescope options separately"],
            ["Anti-cheat gerektiren oyunlarda ProtonDB notlarını ve oyunun resmi destek sayfasını kontrol edin", "For anti-cheat games check ProtonDB notes and the game's official support page"]
          ])
        ]
      ),
      section(
        "kvm-hazirlik",
        "server",
        "KVM, QEMU ve libvirt: sanallaştırma ortamını hazırlamak",
        "KVM, QEMU and libvirt: preparing the virtualisation environment",
        [
          p(
            `Sanal makine yaklaşımında Linux çekirdeğindeki KVM donanım sanallaştırmasını kullanırız. QEMU sanal donanımı sağlar, libvirt sanal makineleri yönetir, virt-manager ise grafik arayüz sunar. Başlamadan önce işlemcinin sanallaştırma uzantılarının BIOS/UEFI'de açık olduğunu doğrulayın.`,
            `In the virtual machine approach we use the KVM hardware virtualisation in the Linux kernel. QEMU provides virtual hardware, libvirt manages virtual machines and virt-manager provides a graphical interface. Before starting, verify that the CPU virtualisation extensions are enabled in BIOS/UEFI.`
          ),
          code(
            "Donanım sanallaştırmasını doğrulama ve KVM araçlarını kurma",
            "Verifying hardware virtualisation and installing KVM tools",
            `grep -E -c "(vmx|svm)" /proc/cpuinfo
ls -l /dev/kvm
sudo apt update
sudo apt install -y qemu-system-x86 qemu-utils libvirt-daemon-system libvirt-clients virt-manager ovmf swtpm virtiofsd
sudo usermod -aG libvirt,kvm "$USER"
newgrp libvirt
systemctl is-active libvirtd
virsh list --all
virt-host-validate
virt-host-validate qemu`,
            `Fedora/RHEL tabanlı sistemlerde paketler dnf install @virtualization virt-manager ovmf swtpm virtiofsd komutuyla kurulur. grep sonucu 0 ise BIOS/UEFI'de Intel VT-x veya AMD-V seçeneğini açmalısınız; /dev/kvm yoksa sanallaştırma çalışmaz.`,
            `On Fedora/RHEL systems install packages with dnf install @virtualization virt-manager ovmf swtpm virtiofsd. If grep returns 0, enable Intel VT-x or AMD-V in BIOS/UEFI; without /dev/kvm virtualisation will not work.`
          ),
          callout(
            "warn",
            "Kullanıcıyı libvirt grubuna eklemek yetki demektir",
            "Adding a user to the libvirt group grants privileges",
            `libvirt grubundaki kullanıcılar sanal makineleri ve diskleri yönetebilir; bu, ana makinede güçlü bir yetkidir. Yalnızca güvenilir kullanıcıları ekleyin ve root olmadan çalışan kritik betiklerde virsh kullanımını sınırlandırın.`,
            `Users in the libvirt group can manage virtual machines and disks, which is a powerful privilege on the host. Add only trusted users and limit virsh usage in critical scripts running without root.`
          )
        ]
      ),
      section(
        "vm-kurulum",
        "download",
        "Windows 11 sanal makinesi: UEFI, TPM 2.0, VirtIO ve kurulum",
        "Windows 11 virtual machine: UEFI, TPM 2.0, VirtIO and installation",
        [
          p(
            `Windows 11 kurulumu için sanal makinede UEFI firmware, TPM 2.0 (swtpm), q35 makine tipi ve VirtIO sürücüleri gerekir. VirtIO disk ve ağ sürücüleri Linux'ta performans için önemlidir; Windows kurulum ekranında disk görünmezse ikinci CD olarak eklenen virtio-win.iso içinden sürücüyü yüklemeniz gerekir.`,
            `A Windows 11 VM requires UEFI firmware, TPM 2.0 (swtpm), the q35 machine type and VirtIO drivers. VirtIO disk and network drivers matter for performance on Linux; if no disk appears in the Windows setup screen, load the driver from the virtio-win.iso attached as a second CD.`
          ),
          code(
            "virt-install ile Windows 11 sanal makinesi oluşturma",
            "Creating a Windows 11 virtual machine with virt-install",
            `sudo virt-install \
  --name win11 \
  --memory 8192 \
  --vcpus 4 \
  --cpu host-passthrough \
  --machine q35 \
  --boot uefi \
  --osinfo win11 \
  --disk path=/var/lib/libvirt/images/win11.qcow2,size=100,bus=virtio,cache=writeback \
  --cdrom /srv/isos/Win11.iso \
  --disk path=/srv/isos/virtio-win.iso,device=cdrom \
  --network network=default,model=virtio \
  --graphics spice \
  --video qxl \
  --sound ich9 \
  --tpm backend.type=emulator,backend.version=2.0,model=tpm-crb
virsh list --all
virsh dominfo win11
virsh snapshot-create-as win11 clean-install "fresh Windows 11 install"`,
            `ISO yollarını, disk boyutunu ve bellek miktarını kendi sisteminize göre düzenleyin. Windows 11 Secure Boot ve TPM ister; virt-manager arayüzünde “TPM ekle” ve UEFI firmware seçeneklerini işaretlemek, komut satırından firmware yollarını elle yazmaktan daha kolaydır. Kurulum tamamlanınca virtio-win.iso içindeki sürücüleri ve konuk araçlarını yükleyin.`,
            `Adjust ISO paths, disk size and memory to your system. Windows 11 wants Secure Boot and TPM; selecting “Add TPM” and UEFI firmware in the virt-manager interface is easier than writing firmware paths by hand. After installation, install the drivers and guest tools from virtio-win.iso.`
          ),
          steps([
            ["virt-manager'da yeni VM oluşturun, “Windows 11” işletim sistemi türünü seçin ve UEFI firmware ile TPM 2.0 ekleyin", "In virt-manager create a new VM, select the “Windows 11” OS type and add UEFI firmware and TPM 2.0"],
            ["Disk için qcow2 veya raw imaj oluşturun, önceden ayırma istemiyorsanız thin provisioning kullanın", "Create a qcow2 or raw image for the disk and use thin provisioning unless you want preallocation"],
            ["Kurulum sırasında VirtIO depolama ve ağ sürücülerini ikinci CD'den yükleyin", "During setup load VirtIO storage and network drivers from the second CD"],
            ["Kurulumdan sonra virtio-win konuk araçlarını, QEMU guest agent'ı ve SPICE araçlarını kurun", "After installation install the virtio-win guest tools, QEMU guest agent and SPICE tools"],
            ["Temiz kurulumdan sonra anlık görüntü oluşturun ve güncellemeleri test edin", "Create a snapshot after a clean install and test updates"]
          ]),
          p(
            `Sanal makine diskini dinamik büyüyen qcow2 olarak tutmak yer tasarrufu sağlar; ancak zamanla parçalanabilir ve ana diskte yeterli boş alan bırakmak gerekir. Kritik işlerde VM diskini yedeklemek için libvirt'in anlık görüntülerini kullanın; ancak anlık görüntü bir yedek değildir, harici kopya ve düzenli geri yükleme testi gerekir.`,
            `Keeping the VM disk as a dynamically growing qcow2 saves space, but it can fragment over time and you must leave enough free space on the host. For critical work use libvirt snapshots to back up the VM disk; however a snapshot is not a backup, you still need an external copy and regular restore tests.`
          )
        ]
      ),
      section(
        "gpu-passthrough",
        "zap",
        "VFIO GPU geçişi: sanal makineye fiziksel ekran kartı vermek",
        "VFIO GPU passthrough: giving a physical graphics card to the VM",
        [
          p(
            `GPU geçişi, fiziksel ekran kartını VFIO sürücüsüne bağlayıp sanal makineye doğrudan atamaktır. Böylece Windows VM içinde oyunlar, CUDA veya CAD yazılımları donanım hızlandırmasını neredeyse yerel hızda kullanır. Ancak bu en karmaşık adımdır: IOMMU açık olmalı, GPU ve ses işlevi aynı IOMMU grubunda olmalı, ana makine sürücüsü kartı bırakmalı ve tek GPU'lu sistemlerde oturum kapatma gerekir.`,
            `GPU passthrough binds the physical graphics card to the VFIO driver and assigns it directly to the virtual machine. That lets games, CUDA or CAD software use hardware acceleration at near-native speed inside the Windows VM. But this is the most complex step: IOMMU must be enabled, the GPU and audio function must be in the same IOMMU group, the host driver must release the card and single-GPU systems require closing the desktop session.`
          ),
          code(
            "IOMMU grup yapısını ve GPU aygıt kimliklerini inceleme",
            "Inspecting the IOMMU group layout and GPU device IDs",
            `lspci -nnk | grep -A 3 -E "VGA compatible|3D controller|Audio device"
for d in /sys/kernel/iommu_groups/*; do
  echo "IOMMU Group $(basename "$d"):"
  for dev in "$d"/devices/*; do
    echo "  $(lspci -nns "$(basename "$dev")")"
  done
done
sudo dmesg | grep -i -E "DMAR|IOMMU|AMD-Vi|vfio" | tail -n 30
cat /proc/cmdline`,
            `GPU'nun ses işlevi ve varsa USB-C denetleyicisi aynı grupta görünmelidir. Grup içinde başka bir aygıt varsa ACS yaması veya farklı PCI yuvası gerekebilir; bu durumda geçiş sorunlu olur. Aygıt kimlikleri 10de:2684 gibi satıcı:aygıt biçimindedir.`,
            `The GPU's audio function and any USB-C controller must appear in the same group. If another device shares the group, an ACS patch or a different PCI slot may be needed; in that case passthrough is problematic. Device IDs look like vendor:device, for example 10de:2684.`
          ),
          code(
            "IOMMU parametreleri ve vfio-pci bağlamasını yapılandırma",
            "Configuring IOMMU parameters and vfio-pci binding",
            `sudo tee /etc/modprobe.d/vfio.conf >/dev/null <<'CONF'
options vfio-pci ids=10de:2684,10de:22ba
softdep nvidia pre: vfio-pci
softdep nouveau pre: vfio-pci
CONF
sudo update-initramfs -u -k all
sudo sed -i 's/GRUB_CMDLINE_LINUX_DEFAULT="/GRUB_CMDLINE_LINUX_DEFAULT="intel_iommu=on iommu=pt /' /etc/default/grub
sudo update-grub
sudo reboot
lspci -nnk -s 01:00.0
dmesg | grep -i vfio`,
            `Intel için intel_iommu=on, AMD için amd_iommu=on kullanılır. Bu örnekteki 10de:2684 ve 10de:22ba değerlerini kendi lspci çıktınızdaki kimliklerle değiştirin. Ana makinede X11/Wayland oturumu açıkken GPU bağlanmaya çalışılırsa sürücü çakışması olur; tek GPU'da mutlaka konsoldan veya ikinci GPU'dan çalışın.`,
            `Use intel_iommu=on for Intel and amd_iommu=on for AMD. Replace the example IDs 10de:2684 and 10de:22ba with the IDs from your own lspci output. Trying to bind the GPU while an X11/Wayland session uses it causes a driver conflict; on a single GPU always work from the console or a second GPU.`
          ),
          callout(
            "warn",
            "Tek GPU'lu sistemlerde VFIO oturumu kapatır",
            "VFIO on single-GPU systems closes your session",
            `Tek ekran kartını VM'e verdiğinizde Linux masaüstü o kartı kullanamaz; oturumu kapatıp VM'i başlatmanız ve bir headless yönetim veya ikinci GPU kullanmanız gerekir. Yanlış yapılandırma açılışta siyah ekrana yol açabilir; canlı USB ve GRUB kurtarma erişimi hazır olsun. Ayrıntılı adımlar için sitedeki KVM/GPU geçişi rehberini izleyin.`,
            `When you assign the only graphics card to the VM, the Linux desktop cannot use it; close the session, start the VM and use headless management or a second GPU. Misconfiguration can cause a black screen at boot; keep a live USB and GRUB recovery access ready. Follow the KVM/GPU passthrough guide on this site for detailed steps.`
          )
        ]
      ),
      section(
        "paylasim",
        "share-2",
        "Dosya, pano ve USB paylaşımı: VM ile ana makine arasında",
        "Sharing files, clipboard and USB between VM and host",
        [
          p(
            `Sanal makine ile ana makine arasında veri taşımak için birden fazla yol vardır: SPICE klasör paylaşımı, SMB/CIFS ağı, virtiofs/9p dosya sistemi ve USB yönlendirme. Her yöntem farklı destek ve güvenlik seviyesi sunar. Windows konukta en kolay yol genellikle ana makinede bir Samba paylaşımı açıp VM ağından erişmektir; Linux konukta 9p/virtiofs daha doğrudan çalışır.`,
            `There are several ways to move data between VM and host: SPICE folder sharing, an SMB/CIFS network share, virtiofs/9p filesystem and USB redirection. Each method offers a different level of support and security. On a Windows guest the easiest path is usually exposing a Samba share on the host and accessing it over the VM network; on a Linux guest 9p/virtiofs works more directly.`
          ),
          code(
            "libvirt dosya sistemi ve USB yönlendirme XML örneği",
            "Example libvirt filesystem and USB redirection XML",
            `<filesystem type='mount' accessmode='passthrough'>
  <driver type='virtiofs'/>
  <source dir='/srv/share'/>
  <target dir='hostshare'/>
</filesystem>
<controller type='usb' model='qemu-xhci'/>
<redirdev bus='usb' type='spicevmc'/>
<redirdev bus='usb' type='spicevmc'/>
<channel type='spicevmc'>
  <target type='virtio' name='com.redhat.spice.0'/>
</channel>`,
            `Bu XML parçalarını virsh edit win11 ile ilgili bölümlere ekleyin. virtiofs Windows konukta sürücü gerektirir; SPICE USB yönlendirmesi için konukta SPICE araçlarını kurun. Paylaşılan klasöre ana makinede yalnızca gerekli kullanıcıların erişeceği izinler verin.`,
            `Add these XML fragments to the relevant sections with virsh edit win11. virtiofs needs a driver in a Windows guest; install the SPICE tools in the guest for SPICE USB redirection. On the host, give only the necessary users access to the shared folder.`
          ),
          table(
            ["Yöntem", "Avantaj", "Sınırlama"],
            ["Method", "Advantage", "Limitation"],
            [
              ["SMB/CIFS paylaşımı", "Windows ve Linux konukta yaygın destek", "Samba yapılandırması, kimlik doğrulama ve ağ erişimi gerekir"],
              ["SPICE klasör paylaşımı", "Kurulumu kolay", "Performans ve güvenlik sınırları; büyük dosyalarda yavaş"],
              ["virtiofs / 9p", "Yüksek performans, doğrudan paylaşım", "Konuk sürücüsü ve dikkatli izin yönetimi gerekir"],
              ["USB redirection", "Yazıcı, token, kart okuyucu gibi aygıtlar", "SPICE/USB sürücü kurulumu, güvenilirlik sorunları"],
              ["Pano (clipboard)", "Küçük metin paylaşımı", "Büyük veri için uygun değil, güvenlik riski"]
            ],
            [
              ["SMB/CIFS share", "Widely supported by Windows and Linux guests", "Requires Samba config, authentication and network access"],
              ["SPICE folder sharing", "Easy to set up", "Performance and security limits; slow on large files"],
              ["virtiofs / 9p", "High performance, direct sharing", "Guest driver and careful permission management required"],
              ["USB redirection", "Printers, tokens, card readers", "SPICE/USB driver setup, reliability issues"],
              ["Clipboard", "Small text exchange", "Not for large data, security risk"]
            ]
          ),
          callout(
            "warn",
            "Paylaşılan klasörleri VM güvenlik sınırını deler",
            "Shared folders cross the VM security boundary",
            `VM içindeki kötü amaçlı bir yazılım paylaşılan klasör üzerinden ana makinedeki dosyaları okuyabilir veya şifreleyebilir. Paylaşımı yalnızca gerekli klasörle sınırlayın, salt okunur kullanın ve virüs taraması yapmadan çalıştırmayın.`,
            `Malicious software inside the VM can read or encrypt files on the host through a shared folder. Limit sharing to the required folder, use read-only where possible and do not run files without scanning them.`
          )
        ]
      ),
      section(
        "guvenlik",
        "shield-check",
        "Güvenlik, izolasyon ve lisans sınırları",
        "Security, isolation and licence boundaries",
        [
          p(
            `Wine, ev dizininize ve ağınıza erişebilen normal bir Linux süreci olarak çalışır; onu yazılım için güvenlik sandbox'ı sanmak ciddi hatadır. Güvenilmeyen bir Windows uygulamasını çalıştıracaksanız ağ bağlantısını kesilmiş bir sanal makinede, ayrı bir kullanıcı hesabında veya en azından Flatpak/host izinlerini kısıtlayarak çalıştırın. Sanal makine daha güçlü izolasyon sağlar ama paylaşılan klasör ve ağ köprüsü bu izolasyonu zayıflatabilir.`,
            `Wine runs as a normal Linux process that can access your home directory and network; treating it as a security sandbox for software is a serious mistake. If you must run an untrusted Windows app, run it in a VM with networking disabled, a separate user account, or at least with restricted Flatpak/host permissions. A virtual machine provides stronger isolation, but shared folders and network bridges can weaken it.`
          ),
          checklist([
            ["Bilinmeyen kaynaktan gelen Windows kurulum dosyalarını VM'de veya ayrı kullanıcıda çalıştırdım", "Ran Windows installers from unknown sources in a VM or separate user account"],
            ["Wine/Bottles öneklerinde yalnızca gerekli klasör ve aygıt izinleri var", "Wine/Bottles prefixes have only required folder and device permissions"],
            ["Windows VM için geçerli bir lisansım var ve etkinleştirmeyi kontrol ettim", "I have a valid licence for the Windows VM and verified activation"],
            ["VM anlık görüntüsünü güncelleme ve yeni yazılım denemeden önce aldım", "Took a VM snapshot before updates and new software tests"],
            ["Paylaşılan klasörleri salt okunur veya sınırlı izinlerle yapılandırdım", "Configured shared folders read-only or with limited permissions"],
            ["Kırılmış yazılım, rastgele winetricks betiği ve güvensiz depolar kullanmıyorum", "Avoid cracked software, random winetricks scripts and untrusted repositories"],
            ["Düzenli olarak VM diskini ve önemli verileri ana makine dışına yedekliyorum", "Regularly back up the VM disk and important data off the host"]
          ])
        ]
      ),
      section(
        "sorun-giderme",
        "alert-circle",
        "Sorun giderme: Wine, Bottles, VM ve GPU geçişi",
        "Troubleshooting: Wine, Bottles, VM and GPU passthrough",
        [
          table(
            ["Sorun", "Olası neden", "Çözüm"],
            ["Problem", "Likely cause", "Fix"],
            [
              ["Wine kurulumu hemen kapanıyor", "Eksik DLL, yanlış mimari veya bozuk önek", "WINEDEBUG=+err,+warn ile çalıştırın, yeni ve doğru mimaride önek deneyin"],
              ["Bottles uygulaması dosyalara erişemiyor", "Flatpak izinleri", "Flatseal'de yalnızca gerekli klasörü açın, şişeyi yeniden başlatın"],
              ["VM'de disk görünmüyor", "VirtIO depolama sürücüsü yüklenmemiş", "virtio-win.iso içinden viostor sürücüsünü yükleyin"],
              ["Windows 11 TPM hatası veriyor", "TPM 2.0 veya UEFI eksik", "swtpm, q35, UEFI ve TPM 2.0 ekleyin"],
              ["VM ağı çalışmıyor", "VirtIO ağ sürücüsü eksik veya ağ tanımsız", "virtio-win NetKVM sürücüsünü yükleyin, virsh net-list çıktısını kontrol edin"],
              ["GPU geçişi sonrası siyah ekran", "Sürücü bağlama hatası veya IOMMU grubu", "Konsoldan dmesg/vfio çıktısına bakın, GRUB'da IOMMU parametresini ve grup yapısını doğrulayın"],
              ["VM çok yavaş", "Bellek/CPU yetersiz veya disk cache ayarı", "VM'e yeterli RAM verin, virtio disk kullanın, host CPU passthrough deneyin"],
              ["Oyun performansı düşük", "Yazılım render veya GPU geçişi yok", "GPU geçişini ve virtio-win sürücülerini doğrulayın, MangoHud ile ölçün"]
            ],
            [
              ["Wine installer closes immediately", "Missing DLL, wrong architecture or broken prefix", "Run with WINEDEBUG=+err,+warn, try a fresh prefix with the right architecture"],
              ["Bottles app cannot access files", "Flatpak permissions", "Enable only the required folder in Flatseal and restart the bottle"],
              ["No disk in VM setup", "VirtIO storage driver not loaded", "Load the viostor driver from virtio-win.iso"],
              ["Windows 11 reports TPM error", "TPM 2.0 or UEFI missing", "Add swtpm, q35, UEFI and TPM 2.0"],
              ["VM networking does not work", "Missing VirtIO network driver or undefined network", "Install virtio-win NetKVM driver, check virsh net-list"],
              ["Black screen after GPU passthrough", "Driver binding error or IOMMU group", "Inspect dmesg/vfio from the console, verify the IOMMU kernel parameter and group layout"],
              ["VM is very slow", "Insufficient memory/CPU or disk cache setting", "Give the VM enough RAM, use virtio disks, try host CPU passthrough"],
              ["Game performance is low", "Software rendering or no GPU passthrough", "Verify GPU passthrough and virtio-win drivers, measure with MangoHud"]
            ]
          ),
          code(
            "Wine, libvirt ve GPU geçişi tanılama komutları",
            "Diagnostic commands for Wine, libvirt and GPU passthrough",
            `export WINEPREFIX="$HOME/.local/share/wineprefixes/legacyapp"
WINEDEBUG=+err,+warn wine app.exe 2>&1 | tee /tmp/wine-errors.log
tail -n 80 /tmp/wine-errors.log
virsh list --all
virsh dominfo win11
virsh domblklist win11
journalctl -u libvirtd -b --no-pager | tail -n 80
sudo dmesg | grep -i -E "vfio|iommu|kvm" | tail -n 60
lspci -nnk -s 01:00.0
systemctl status libvirtd --no-pager`,
            `VM içi hataları görmek için virt-manager penceresinden konsola bağlanın veya virsh console kullanın. Windows kurulumunda Shift+F10 ile komut istemini açıp diskpart ile diskleri kontrol edebilirsiniz; ancak gerçek diski karıştırmamak için yalnızca VM içinde çalıştığınızdan emin olun.`,
            `To see guest errors connect to the console from the virt-manager window or use virsh console. During Windows setup you can open a command prompt with Shift+F10 and check disks with diskpart; make sure you are inside the VM so you do not confuse it with a real disk.`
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
            ["Uygulamanın yerel açık kaynak alternatifini değerlendirdim", "Evaluated native open-source alternatives for the application"],
            ["Wine/Bottles kullanacaksam her uygulama için ayrı önek ve yedek oluşturdum", "If using Wine/Bottles, created a separate prefix and backup for each app"],
            ["Sanal makine için KVM, libvirt, UEFI, TPM 2.0 ve VirtIO sürücülerini kurdum", "Installed KVM, libvirt, UEFI, TPM 2.0 and VirtIO drivers for the VM"],
            ["Temiz kurulum sonrası VM anlık görüntüsü aldım", "Took a VM snapshot after a clean install"],
            ["Dosya paylaşımını yalnızca gerekli klasörle ve güvenli izinlerle yaptım", "Restricted file sharing to the required folder with safe permissions"],
            ["GPU geçişi yapıyorsam IOMMU gruplarını ve geri dönüş yöntemini doğruladım", "If doing GPU passthrough, verified IOMMU groups and a rollback method"],
            ["Windows ve uygulama lisanslarını kontrol ettim", "Verified Windows and application licences"],
            ["Önemli verileri ana makine dışına yedekledim", "Backed up important data off the host"]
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
            `Aşağıdaki iki ana video iki yaklaşımı iki dilde gösterir: ilki İngilizce olarak Wine ile Windows uygulamalarını Linux'ta çalıştırmanın temellerini anlatır; ikincisi Türkçe olarak Linux'ta Windows uygulamaları çalıştırmayı pratik olarak gösterir. Ek videolar, İngilizce olarak QEMU/KVM içinde Windows çalıştırmayı ve Türkçe olarak Bottles ile Windows uygulamalarını açmayı gösterir.`,
            `The two main videos demonstrate the two approaches in two languages: the first explains the basics of running Windows apps on Linux with Wine in English; the second shows running Windows applications on Linux practically in Turkish. The extras show running Windows inside QEMU/KVM in English and opening Windows apps with Bottles in Turkish.`
          ),
          videos("", "", "", "", [
            video(
              "k5XN42EEUcc",
              "Running Windows Apps in Linux Using Wine",
              "Running Windows Apps in Linux Using Wine",
              "ExplainingComputers (İngilizce)",
              "ExplainingComputers (English)",
              "Wine kurulumunu, bir Windows uygulamasını Linux'ta çalıştırmayı ve karşılaşılan temel sınırları adım adım gösterir.",
              "Shows Wine setup, running a Windows application on Linux and the basic limitations step by step."
            ),
            video(
              "Ufyb19_u9rQ",
              "SONUNDA! Linux'ta Windows Uygulamaları Çalıştırıyoruz",
              "SONUNDA! Linux'ta Windows Uygulamaları Çalıştırıyoruz",
              "Yusuf İpek (Türkçe)",
              "Yusuf İpek (Turkish)",
              "Linux üzerinde Windows uygulamalarını çalıştırmak için kullanılan yöntemleri ve pratik deneyimini Türkçe anlatır.",
              "Explains the methods and practical experience of running Windows applications on Linux in Turkish."
            )
          ]),
          videos(
            "Ek videolar",
            "Extra videos",
            `İki ek kaynak: ilki İngilizce olarak QEMU/KVM sanal makinesi içinde Windows kurulumunu ve kullanımını gösterir; ikincisi Türkçe olarak Bottles ile Windows uygulamalarını Linux'ta çalıştırmayı adım adım anlatır.`,
            `Two extras: the first shows installing and using Windows inside a QEMU/KVM virtual machine in English; the second demonstrates running Windows applications on Linux with Bottles step by step in Turkish.`,
            [
              video(
                "6KqqNsnkDlQ",
                "Windows Inside of Linux",
                "Windows Inside of Linux",
                "Chris Titus Tech (İngilizce)",
                "Chris Titus Tech (English)",
                "Linux ana makinesinde QEMU/KVM sanal makinesi kurup Windows'u içinde çalıştırmayı ve performans ipuçlarını gösterir.",
                "Shows setting up a QEMU/KVM virtual machine on a Linux host, running Windows inside it and performance tips."
              ),
              video(
                "BbhoGbbVJPE",
                "Bottles - Windows Uygulamalarını Linuxta Çalıştırma",
                "Bottles - Windows Uygulamalarını Linuxta Çalıştırma",
                "Yusuf İpek (Türkçe)",
                "Yusuf İpek (Turkish)",
                "Bottles arayüzünü, şişe oluşturmayı ve Windows uygulamalarını Linux'ta çalıştırmayı Türkçe gösterir.",
                "Demonstrates the Bottles interface, creating a bottle and running Windows applications on Linux in Turkish."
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
            `Aşağıdaki sekiz resmi kaynak Wine, Bottles, QEMU, KVM, libvirt ve Proton hakkında birincil teknik başvurudur. Sürüm notlarını ve bilinen uyumluluk sorunlarını takip edin; üçüncü taraf betikleri çalıştırmadan önce içeriğini okuyun.`,
            `The eight official resources below are primary technical references for Wine, Bottles, QEMU, KVM, libvirt and Proton. Follow release notes and known compatibility issues; read third-party scripts before running them.`
          ),
          links("", "", [
            ext("https://wiki.winehq.org/", "Wine Wiki", "Wine kurulumu, önekler, Winetricks, uygulama veritabanı ve sorun giderme belgeleri.", "Wine installation, prefixes, Winetricks, application database and troubleshooting documentation."),
            ext("https://gitlab.winehq.org/wine/wine", "Wine Source Repository", "Wine kaynak kodu, sürüm notları ve hata takibi.", "Wine source code, release notes and issue tracker."),
            ext("https://usebottles.com/", "Bottles", "Bottles projesinin resmi sitesi, indirme ve özellik bilgileri.", "Official Bottles project site with downloads and feature information."),
            ext("https://docs.usebottles.com/", "Bottles Documentation", "Şişe yönetimi, runner seçimi, bağımlılıklar ve sorun giderme belgeleri.", "Documentation for bottle management, runner selection, dependencies and troubleshooting."),
            ext("https://www.qemu.org/docs/master/", "QEMU Documentation", "QEMU sanal makine emülatörü, aygıt modelleri ve komut satırı belgeleri.", "Documentation for the QEMU machine emulator, device models and command line."),
            ext("https://www.linux-kvm.org/page/Main_Page", "KVM", "Linux çekirdeği sanallaştırma altyapısının resmi wiki ve belgeleri.", "Official wiki and documentation for the Linux kernel virtualisation infrastructure."),
            ext("https://libvirt.org/docs.html", "libvirt Documentation", "libvirt API, virsh komutları, ağ ve depolama yönetimi belgeleri.", "libvirt API, virsh commands, network and storage management documentation."),
            ext("https://github.com/ValveSoftware/Proton", "Proton (GitHub)", "Steam Play için Wine tabanlı uyumluluk aracının kaynak kodu ve sürüm notları.", "Source code and release notes for the Wine-based Steam Play compatibility tool.")
          ])
        ]
      )
    ]
  };

  LP.data.addArticles([guideWindowsApps]);
})();
