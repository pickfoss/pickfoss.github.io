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

  var guideWayland = {
    id: "wayland-vs-x11-guide",
    category: "install-hardware",
    order: 35,
    icon: "monitor",
    tone: "teal",
    published: "2026-12-27",
    updated: "2026-12-27",
    readingTime: 37,
    level: L("Orta", "Intermediate"),
    title: L(
      "Wayland vs. X11: Görüntü Sunucuları, Oyun ve Ekran Paylaşımı",
      "Wayland vs. X11: Display Servers, Gaming & Screen Sharing"
    ),
    summary: L(
      "X11'in istemci-sunucu mimarisi ile Wayland'ın bileşen tabanlı modelini karşılaştıran; XWayland, sürücüler, NVIDIA/AMD/Intel, Steam Proton ve gamescope, VRR/HDR, xdg-desktop-portal ve PipeWire ile ekran paylaşımı, uzak masaüstü, uygulama uyumluluğu, sorun giderme ve güvenli geçiş üzerine uygulamalı ileri-orta seviye rehber.",
      "An applied intermediate guide comparing X11's client-server architecture with Wayland's compositor model: XWayland, drivers, NVIDIA/AMD/Intel, Steam Proton and gamescope, VRR/HDR, screen sharing through xdg-desktop-portal and PipeWire, remote desktop, application compatibility, troubleshooting and safe migration."
    ),
    highlights: L(
      [
        "X11 ve Wayland mimarisini ham protokol ve bileşen düzeyinde anlama",
        "Oturum türünü tespit etme, oturumlar arasında güvenli geçiş ve geri dönüş",
        "Mesa, Vulkan, NVIDIA açık/kapalı sürücü ve hibrit GPU kontrolleri",
        "Proton, gamescope, VRR/HDR, XWayland ve oyun performansı ayarları",
        "xdg-desktop-portal, PipeWire, OBS ve tarayıcı ekran paylaşımı sorun giderme"
      ],
      [
        "Understand X11 and Wayland architecture at protocol and component level",
        "Detect the session type, switch safely between sessions and roll back",
        "Check Mesa, Vulkan, NVIDIA open/proprietary drivers and hybrid GPUs",
        "Proton, gamescope, VRR/HDR, XWayland and gaming performance settings",
        "Troubleshoot xdg-desktop-portal, PipeWire, OBS and browser screen sharing"
      ]
    ),
    tags: L(
      ["Wayland", "X11", "XWayland", "Görüntü sunucusu", "Oyun", "Proton", "Ekran paylaşımı", "PipeWire", "NVIDIA"],
      ["Wayland", "X11", "XWayland", "Display server", "Gaming", "Proton", "Screen sharing", "PipeWire", "NVIDIA"]
    ),
    sections: [
      section(
        "scope",
        "circle-help",
        "Görüntü sunucusu ne yapar, tartışma neden önemli?",
        "What does a display server do and why does the debate matter?",
        [
          p(
            `Masaüstünde bir pencere açtığınızda, fareyi hareket ettirdiğinizde veya bir klavye tuşuna bastığınızda uygulama ile ekran arasında bir aracı katman vardır: görüntü sunucusu. Bu katman uygulamaların çizim yüzeylerini ekrana yerleştirir, pencere sınırlarını ve odak sırasını yönetir, klavye-fare olaylarını doğru uygulamaya iletir, çoklu monitör ve yüksek çözünürlük ölçeklemesini koordine eder. Linux masaüstünde bu görevi onlarca yıldır X11 ve onun uygulaması X.Org Server üstleniyordu; Wayland ise aynı ihtiyacı daha modern, daha güvenli ve daha sade bir protokolle çözmeyi hedefleyen yeni nesil yaklaşımdır.`,
            `When you open a window on the desktop, move the mouse or press a key, there is an intermediary layer between the application and the display: the display server. This layer places application drawing surfaces on the screen, manages window boundaries and focus order, delivers keyboard and mouse events to the right application and coordinates multi-monitor and high-resolution scaling. On the Linux desktop, X11 and its X.Org Server implementation served this role for decades; Wayland is the newer-generation approach that aims to solve the same needs with a more modern, more secure and simpler protocol.`
          ),
          p(
            `Bu rehber bir “Wayland mı X11 mi daha iyi?” kavgası değildir. Amaç iki mimarinin ne yaptığını, hangi işlerde farkın kullanıcıya nasıl yansıdığını ve günlük işinizi bozan sorunları nasıl ölçüp çözeceğinizi göstermektir. Oyun performansı, ekran paylaşımı, uzak masaüstü, eski uygulamalar ve NVIDIA gibi konularda yaşanan sorunların neredeyse tamamı mimari farktan veya yapılandırılmamış bir portaldan kaynaklanır.`,
            `This guide is not a “Wayland or X11, which is better?” argument. It aims to show what each architecture does, how the difference affects you in specific tasks and how to measure and fix problems that break your daily work. Nearly all issues in gaming performance, screen sharing, remote desktop, legacy applications and NVIDIA trace back to architectural differences or an unconfigured portal.`
          ),
          table(
            ["Konu", "X11 / X.Org", "Wayland"],
            ["Topic", "X11 / X.Org", "Wayland"],
            [
              ["Model", "İstemci-sunucu; X sunucusu ekranı ve girişi yönetir", "Protokol; bileşen (compositor) hem sunucu hem pencere yöneticisidir"],
              ["Uygulama erişimi", "İstemci tüm ekranı ve diğer pencereleri görebilir", "Uygulama yalnızca kendi yüzeyini ve izin verilen girdiyi görür"],
              ["Ekran yakalama", "Kök pencere doğrudan okunur (XComposite/XRandR)", "xdg-desktop-portal + PipeWire akışı ve kullanıcı izni"],
              ["Yüksek DPI", "Uygulama başına ölçekleme, tutarsız görünüm", "Bileşen tarafından koordine edilen ölçekleme, XWayland sınırları"],
              ["Eski uygulama uyumu", "Doğal", "XWayland üzerinden çalışır"],
              ["Güvenlik", "İstemciler arası izolasyon zayıf", "Her istemci yalnızca yetkili olduğu yüzeylere erişir"]
            ],
            [
              ["Model", "Client-server; the X server manages display and input", "Protocol; the compositor is both display server and window manager"],
              ["Application access", "A client can see the whole screen and other windows", "An app sees only its own surface and permitted input"],
              ["Screen capture", "Reads the root window directly (XComposite/XRandR)", "xdg-desktop-portal + PipeWire stream and user consent"],
              ["High DPI", "Per-application scaling, inconsistent look", "Compositor-coordinated scaling with XWayland limits"],
              ["Legacy app support", "Native", "Runs through XWayland"],
              ["Security", "Weak cross-client isolation", "Each client accesses only surfaces it is authorised for"]
            ]
          ),
          callout(
            "warn",
            "Masaüstünüzü sadece bir sorun yaşadığınızda değiştirmeyin",
            "Do not switch your desktop just because you hit one problem",
            `Bir uygulama Wayland'da çalışmıyorsa önce XWayland, portal servisi veya sürücü sorununu inceleyin. Aynı gün içinde oturum değiştirmek yerine sorunu tek oturumda yeniden üretip günlükleri kaydedin; yalnızca gerekli olduğunda X11 oturumuna dönün.`,
            `If an application fails on Wayland, investigate XWayland, the portal service or the driver first. Instead of switching sessions mid-day, reproduce the issue in one session and capture logs; fall back to an X11 session only when needed.`
          ),
          links("Bu rehberle birlikte okuyun", "Read together with this guide", [
            pageLink(
              "article",
              "linux-gaming-guide",
              "Linux oyun rehberi",
              "Linux gaming guide",
              "Steam, Proton, Lutris ve performans ayarlarının tamamı.",
              "The full Steam, Proton, Lutris and performance setup."
            ),
            pageLink(
              "article",
              "linux-hardware-drivers-troubleshooting",
              "Linux donanım, sürücü ve sorun giderme",
              "Linux hardware, drivers and troubleshooting",
              "Ekran kartı, Wi-Fi ve çevre birimi sürücü sorunları.",
              "Graphics, Wi-Fi and peripheral driver issues."
            ),
            pageLink(
              "article",
              "windows-games-on-linux",
              "Linux'ta Windows oyunları",
              "Windows games on Linux",
              "DXVK, VKD3D, Proton sürümleri ve anti-cheat gerçekleri.",
              "DXVK, VKD3D, Proton versions and the anti-cheat reality."
            ),
            pageLink(
              "article",
              "linux-desktop-audio-video-production",
              "Linux'ta ses ve video üretimi",
              "Linux desktop audio and video production",
              "PipeWire, OBS ve ekran kaydı iş akışları.",
              "PipeWire, OBS and screen recording workflows."
            )
          ])
        ]
      ),
      section(
        "architecture",
        "layers",
        "X11 ve Wayland mimarisi: perde arkasında ne oluyor?",
        "X11 and Wayland architecture: what happens behind the scenes?",
        [
          p(
            `X11'de X sunucusu ekran kartına, giriş aygıtlarına ve pencere sistemine sahip olan merkezi süreçtir. Uygulamalar X protokolüyle sunucuya bağlanır, çizim komutlarını gönderir ve olayleri alır. Pencere yöneticisi ayrı bir istemcidir; kenarlıkları, taşımayı ve odak davranışını yönetir. Compositor (örneğin picom veya Xfwm4'ün kendi compositor'u) ayrı bir katmandır. Bu esneklik on yıllardır çalışan dev bir uygulama ekosistemi yarattı; ancak her istemci aynı X sunucusuna bağlandığı için bir uygulama diğer pencerelerin içeriğini okuyabilir, global kısayollar tanımlayabilir ve ekranın tamamını yakalayabilir.`,
            `In X11 the X server is the central process that owns the graphics device, input devices and window system. Applications connect to the server using the X protocol, send drawing commands and receive events. The window manager is a separate client that manages borders, moving and focus behaviour. The compositor (for example picom or Xfwm4's own compositor) is another layer. This flexibility produced a huge application ecosystem that worked for decades; however, because every client connects to the same X server, an application can read other windows' contents, define global shortcuts and capture the whole screen.`
          ),
          p(
            `Wayland'da böyle bir merkezi X sunucusu yoktur. Wayland bir protokoldür; görüntü sunucusu, pencere yöneticisi ve compositor aynı bileşende birleşir. GNOME'da Mutter, KDE'de KWin, Sway ve Hyprland'de kendi compositor'ları bu rolü üstlenir. Her uygulama kendi penceresinin içeriğini EGL veya Vulkan ile doğrudan çizer ve compositor'a yüzey olarak sunar; compositor bu yüzeyleri birleştirip ekrana verir. Uygulama, diğer pencerelerin konumunu veya içeriğini keyfi olarak göremez; girdi olayları da compositor tarafından ilgili yüzeye yönlendirilir. Ekran paylaşımı veya uzaktan kontrol gibi işler bu nedenle açık bir izin mekanizmasına, yani portal ve PipeWire akışına ihtiyaç duyar.`,
            `In Wayland there is no such central X server. Wayland is a protocol; the display server, window manager and compositor are combined in the same component. On GNOME Mutter, on KDE KWin and on Sway and Hyprland their own compositors fill this role. Each application draws its own window contents directly with EGL or Vulkan and presents them as a surface to the compositor; the compositor composites these surfaces onto the display. An app cannot arbitrarily see the position or contents of other windows, and input events are routed by the compositor to the relevant surface. Tasks such as screen sharing or remote control therefore need an explicit permission mechanism: the portal and a PipeWire stream.`
          ),
          p(
            `XWayland, geçiş döneminin en önemli parçasıdır. Wayland oturumu içinde çalışan ayrı bir X sunucusudur; X11 uygulamaları bu sunucuya bağlanır, XWayland ise çizilen pencereyi Wayland compositor'a bir yüzey olarak iletir. Bu sayede eski GTK, Qt, Java, Electron veya Wine uygulamaları tamamen yeniden yazılmadan çalışır. Ancak XWayland sınırları vardır: X11 uygulamaları arasında eski güvenlik modeli devam eder, yüksek DPI ölçeklemesi uygulama bazında bozulabilir ve Wayland'ın izinli ekran yakalama akışına doğrudan erişemezler.`,
            `XWayland is the most important part of the transition. It is a separate X server running inside a Wayland session; X11 applications connect to it and XWayland presents the drawn window to the Wayland compositor as a surface. This lets old GTK, Qt, Java, Electron or Wine applications run without being rewritten. But XWayland has limits: the old security model persists between X11 apps, high-DPI scaling can break per application and they cannot directly access Wayland's consented screen capture stream.`
          ),
          table(
            ["Bileşen", "Görevi", "Wayland'daki karşılığı"],
            ["Component", "Role", "Equivalent on Wayland"],
            [
              ["X Server (Xorg)", "Ekran, giriş, pencere ve çizimi merkezi yönetir", "Compositor (Mutter, KWin, wlroots tabanlılar)"],
              ["Pencere yöneticisi", "Pencere çerçevesi, taşıma, odak", "Compositor içinde birleşik"],
              ["Compositor", "Pencereleri birleştirme ve efektler", "Zorunlu çekirdek bileşen"],
              ["XWayland", "X11 uygulamalarını Wayland'da çalıştırır", "Eski uygulamalar için uyumluluk katmanı"],
              ["xdg-desktop-portal", "Ekran paylaşımı, dosya seçici, bildirim izinleri", "Wayland'da zorunlu standart arayüz"],
              ["libinput", "Girdi aygıtlarını işler", "Compositor tarafından kullanılır"]
            ],
            [
              ["X Server (Xorg)", "Centrally manages display, input, windows and drawing", "Compositor (Mutter, KWin, wlroots-based)"],
              ["Window manager", "Window frames, moving, focus", "Integrated into the compositor"],
              ["Compositor", "Compositing windows and effects", "Mandatory core component"],
              ["XWayland", "Runs X11 apps on Wayland", "Compatibility layer for legacy apps"],
              ["xdg-desktop-portal", "Screen sharing, file chooser, notification permissions", "Mandatory standard interface on Wayland"],
              ["libinput", "Processes input devices", "Used by the compositor"]
            ]
          )
        ]
      ),
      section(
        "session",
        "monitor",
        "Hangi oturumdasınız ve nasıl güvenle geçilir?",
        "Which session are you running and how to switch safely?",
        [
          p(
            `Önce mevcut oturumu kesin olarak tespit edin. Bir terminalde XDG_SESSION_TYPE değeri wayland veya x11 olur; WAYLAND_DISPLAY yalnızca Wayland oturumunda, DISPLAY ise hem X11 hem XWayland için dolu olabilir. Bu ayrımı bilmeden yapılan ayarlar yanlış oturuma uygulanır ve “çalışmıyor” denilen sorunların çoğu buradan doğar.`,
            `First determine the current session precisely. In a terminal XDG_SESSION_TYPE is wayland or x11; WAYLAND_DISPLAY is set only in a Wayland session while DISPLAY may be set in both X11 and XWayland sessions. Making changes without knowing this difference applies settings to the wrong session and causes most “it does not work” reports.`
          ),
          code(
            "Oturum türünü, compositor'u ve erişilebilir oturumları tespit etme",
            "Detecting session type, compositor and available sessions",
            `echo "SESSION_TYPE=$XDG_SESSION_TYPE"
echo "WAYLAND_DISPLAY=$WAYLAND_DISPLAY"
echo "DISPLAY=$DISPLAY"
echo "XDG_CURRENT_DESKTOP=$XDG_CURRENT_DESKTOP"
echo "DESKTOP_SESSION=$DESKTOP_SESSION"
loginctl show-session "$XDG_SESSION_ID" -p Id -p Type -p Name -p Desktop -p Remote
ls -1 /usr/share/wayland-sessions 2>/dev/null
ls -1 /usr/share/xsessions 2>/dev/null
ps -eo pid,comm | grep -E "gnome-shell|kwin_wayland|kwin_x11|sway|hyprland|Xorg|Xwayland"`,
            `Çıktıda XDG_SESSION_TYPE=wayland ve WAYLAND_DISPLAY=wayland-0 görüyorsanız Wayland oturumundasınız. Xwayland süreci görünmesi Wayland'da olmadığınız anlamına gelmez; aksine Wayland içinde X11 uyumluluk sunucusunun çalıştığını gösterir.`,
            `If you see XDG_SESSION_TYPE=wayland and WAYLAND_DISPLAY=wayland-0 you are in a Wayland session. Seeing an Xwayland process does not mean you are not on Wayland; on the contrary it shows the X11 compatibility server running inside Wayland.`
          ),
          p(
            `Oturum değiştirmek için en güvenli yöntem oturum açma ekranındaki dişli veya oturum simgesinden Wayland oturumunu ya da “X11 üzerinde GNOME/KDE” oturumunu seçmektir. GDM kullanan sistemlerde Wayland'ı geçici olarak tamamen kapatmak istiyorsanız /etc/gdm3/custom.conf dosyasındaki daemon bölümüne WaylandEnable=false satırını ekleyebilirsiniz. Bu değişiklik tüm kullanıcılar için geçerlidir ve yeniden başlatma veya oturum kapatma gerektirir.`,
            `The safest way to switch sessions is to choose the Wayland session or the “GNOME/KDE on X11” session from the gear or session icon on the login screen. On systems using GDM, if you want to temporarily disable Wayland entirely, add WaylandEnable=false to the daemon section of /etc/gdm3/custom.conf. This change applies to all users and requires a reboot or logout.`
          ),
          code(
            "GDM'de X11 oturumunu geri açma ve yapılandırmayı doğrulama",
            "Re-enabling the X11 session on GDM and validating the configuration",
            `sudo cp /etc/gdm3/custom.conf /etc/gdm3/custom.conf.bak
sudo tee /etc/gdm3/custom.conf >/dev/null <<'CONF'
[daemon]
WaylandEnable=false
CONF
sudo systemctl restart gdm
systemctl status gdm --no-pager
cat /etc/gdm3/custom.conf`,
            `systemctl restart gdm komutu açık oturumu kapatır; kaydedilmemiş işleri kaydedin ve mümkünse ikinci bir TTY'den çalışın. Debian/Ubuntu dışında dosya yolu /etc/gdm/custom.conf olabilir; SDDM ve LightDM'de oturum seçimi giriş ekranından yapılır.`,
            `systemctl restart gdm closes the current session; save unsaved work and run it from a second TTY if possible. Outside Debian/Ubuntu the path may be /etc/gdm/custom.conf; SDDM and LightDM select sessions from the login screen.`
          ),
          table(
            ["Compositor", "Masaüstü", "Öne çıkan özellik", "Portal arka ucu"],
            ["Compositor", "Desktop", "Notable feature", "Portal backend"],
            [
              ["Mutter", "GNOME", "Olgun Wayland desteği, fraksiyonel ölçekleme, RDP", "xdg-desktop-portal-gnome"],
              ["KWin", "KDE Plasma", "VRR, HDR, ölçekleme, güçlü kısayol yönetimi", "xdg-desktop-portal-kde"],
              ["Sway", "wlroots tabanlı", "Klavye odaklı döşeme, düşük kaynak kullanımı", "xdg-desktop-portal-wlr + gtk"],
              ["Hyprland", "Bağımsız", "Animasyonlu döşeme, çoklu monitör odaklı", "xdg-desktop-portal-hyprland"],
              ["COSMIC / Budgie / XFCE", "Çeşitli", "Wayland geçişi süren veya tamamlanan masaüstleri", "Masaüstüne göre değişir"]
            ],
            [
              ["Mutter", "GNOME", "Mature Wayland support, fractional scaling, RDP", "xdg-desktop-portal-gnome"],
              ["KWin", "KDE Plasma", "VRR, HDR, scaling, strong shortcut management", "xdg-desktop-portal-kde"],
              ["Sway", "wlroots-based", "Keyboard-driven tiling, low resource use", "xdg-desktop-portal-wlr + gtk"],
              ["Hyprland", "Independent", "Animated tiling, multi-monitor focus", "xdg-desktop-portal-hyprland"],
              ["COSMIC / Budgie / XFCE", "Various", "Desktops in or completing Wayland transition", "Depends on the desktop"]
            ]
          )
        ]
      ),
      section(
        "drivers",
        "cpu",
        "Grafik sürücüleri: Mesa, Vulkan, NVIDIA, AMD ve Intel",
        "Graphics drivers: Mesa, Vulkan, NVIDIA, AMD and Intel",
        [
          p(
            `Wayland'da uygulamalar modern grafik yığınını doğrudan kullanır: çekirdek DRM/KMS sürücüsü, Mesa (veya üretici sürücüsü), EGL ve Vulkan. X11'in eski DDX sürücülerine dayanan bazı özel yolları Wayland'da yoktur. Bu yüzden önce çekirdek sürücüsünün doğru yüklendiğini, donanım hızlandırmanın çalıştığını ve Vulkan katmanının sağlıklı olduğunu doğrulamak gerekir.`,
            `On Wayland applications use the modern graphics stack directly: the kernel DRM/KMS driver, Mesa (or the vendor driver), EGL and Vulkan. Some legacy paths based on X11 DDX drivers do not exist on Wayland. That is why you should first verify that the kernel driver is loaded correctly, hardware acceleration works and the Vulkan layer is healthy.`
          ),
          code(
            "Grafik bağdaştırıcısı, çekirdek sürücüsü ve Vulkan katmanlarını doğrulama",
            "Verifying graphics adapter, kernel driver and Vulkan layers",
            `lspci -k | grep -A 4 -E "VGA compatible|3D controller|Display controller"
ls -l /dev/dri
sudo dmesg | grep -i -E "amdgpu|i915|xe|nouveau|nvidia|drm" | tail -n 40
journalctl -b -p err --no-pager | tail -n 40
glxinfo -B 2>/dev/null | head -n 25
vulkaninfo --summary 2>/dev/null | head -n 40
nvidia-smi 2>/dev/null || true
cat /sys/module/nvidia/version 2>/dev/null || true`,
            `glxinfo için mesa-utils, vulkaninfo için vulkan-tools paketi gerekir. AMD ve Intel'de Mesa depolarından gelen paketler yeterlidir; yeni grafik kartları için güncel linux-firmware ve çekirdek gerekebilir.`,
            `glxinfo needs mesa-utils and vulkaninfo needs vulkan-tools. On AMD and Intel, packages from the Mesa repositories are sufficient; newer graphics cards may need an up-to-date linux-firmware and kernel.`
          ),
          table(
            ["Üretici", "Sürücü yolu", "Wayland durumu", "Dikkat edilecekler"],
            ["Vendor", "Driver path", "Wayland status", "What to watch"],
            [
              ["Intel (entegre)", "i915 / xe + Mesa", "Genellikle çok iyi", "Eski nesillerde ekran yırtılması ve güç yönetimi ayarları"],
              ["AMD (Radeon)", "amdgpu + Mesa RADV", "Genellikle çok iyi", "VRR, HDR ve hibrit dizüstü profillerini kontrol edin"],
              ["NVIDIA (kapalı)", "nvidia + nvidia-drm modeset=1", "Modern sürümlerde iyi, eski kartlarda sorunlu", "KMS, explicit sync, düşük gecikme ve ekran paylaşımı"],
              ["NVIDIA (açık NVK/Mesa)", "nouveau veya NVK", "Yeni kartlarda gelişiyor", "Oyun ve CUDA iş yüklerinde kapalı sürücüyle karşılaştırın"],
              ["Sanal makine", "virtio-gpu, vmwgfx, QXL", "Sınırlı GPU hızlandırma", "3D hızlandırma ve çözünürlük için konuk sürücüleri"]
            ],
            [
              ["Intel (integrated)", "i915 / xe + Mesa", "Usually very good", "Tearing and power management on older generations"],
              ["AMD (Radeon)", "amdgpu + Mesa RADV", "Usually very good", "Check VRR, HDR and hybrid laptop profiles"],
              ["NVIDIA (proprietary)", "nvidia + nvidia-drm modeset=1", "Good on modern releases, troublesome on old cards", "KMS, explicit sync, low latency and screen sharing"],
              ["NVIDIA (open NVK/Mesa)", "nouveau or NVK", "Improving on newer cards", "Compare with the proprietary driver for gaming and CUDA"],
              ["Virtual machine", "virtio-gpu, vmwgfx, QXL", "Limited GPU acceleration", "Install guest drivers for 3D acceleration and resolution"]
            ]
          ),
          p(
            `NVIDIA kapalı sürücüsünde Wayland için nvidia-drm çekirdek modülünün modeset=1 parametresiyle yüklenmesi gerekir; modern sürücülerde bu ayar genellikle varsayılan olarak gelir ancak eski yükseltmelerde /etc/modprobe.d/nvidia.conf içinde açıkça belirtilmiş olabilir. Hibrit dizüstülerde PRIME render offload için ortam değişkenleri ve MESA/Vulkan seçicileri kullanılır.`,
            `With the NVIDIA proprietary driver, the nvidia-drm kernel module must load with modeset=1 for Wayland; modern drivers usually enable this by default, but older upgrades may set it explicitly in /etc/modprobe.d/nvidia.conf. On hybrid laptops, PRIME render offload uses environment variables and Mesa/Vulkan selectors.`
          ),
          code(
            "Hibrit grafikte ayrık GPU'yu test etme ve doğru cihazı seçme",
            "Testing the discrete GPU on hybrid graphics and selecting the right device",
            `glxinfo -B | grep -E "OpenGL renderer|Device"
__GLX_VENDOR_LIBRARY_NAME=nvidia glxinfo -B | grep -E "OpenGL renderer|Device"
__NV_PRIME_RENDER_OFFLOAD=1 __GLX_VENDOR_LIBRARY_NAME=nvidia glxgears -info
DRI_PRIME=1 glxinfo -B | grep -E "OpenGL renderer|Device"
VK_ICD_FILENAMES=/usr/share/vulkan/icd.d/nvidia_icd.json vulkaninfo --summary | head -n 20
switcherooctl list 2>/dev/null || true`,
            `Bu komutlar yalnızca test amaçlıdır; sürekli olarak ortam değişkeniyle uygulama başlatmak gerekmez. KDE ve GNOME gibi masaüstleri “Yüksek performanslı GPU ile çalıştır” seçeneğini sağlar; komut satırından başlatılan oyunlarda launch option veya .desktop dosyası kullanın.`,
            `These commands are for testing only; you do not need to launch every app with environment variables. Desktops such as KDE and GNOME provide a “Run on discrete GPU” action; for games launched from the command line use launch options or a .desktop file.`
          ),
          callout(
            "warn",
            "Sürücüyü yükseltmeden önce oturum ve yedek planı",
            "Have a session and backup plan before upgrading drivers",
            `NVIDIA sürücü yükseltmesi sonrası siyah ekran veya oturum döngüsü olursa ikinci bir TTY'ye geçip eski sürüme dönebilmek gerekir. Yükseltme öncesi çalışan çekirdek sürümünü, sürücü sürümünü ve X11 oturumunun açıldığını doğrulayın; sunucu ve dizüstüde canlı ortam yerine ikinci bir kullanıcı hesabıyla test edin.`,
            `If an NVIDIA driver upgrade causes a black screen or login loop, you must be able to switch to a second TTY and roll back. Before upgrading, record the working kernel version, driver version and confirm the X11 session starts; test with a second user account rather than a live environment.`
          )
        ]
      ),
      section(
        "gaming",
        "gamepad-2",
        "Oyun: Proton, XWayland, gamescope, VRR ve HDR",
        "Gaming: Proton, XWayland, gamescope, VRR and HDR",
        [
          p(
            `Linux oyunlarının büyük kısmı Steam Play/Proton üzerinden çalışır ve Proton oyunları varsayılan olarak çoğunlukla XWayland içinde başlatır. Bu kötü bir şey değildir; XWayland olgun ve oyun uyumluluğu yüksektir. Ancak Wayland'ın sağladığı düşük gecikme, yırtılmasız sunum, VRR ve HDR gibi özelliklerden tam yararlanmak için oyunun Wayland yerel pencereleme sistemini kullanması veya gamescope gibi bir iç compositor üzerinden çalışması gerekir.`,
            `Most Linux games run through Steam Play/Proton, and Proton launches games mostly inside XWayland by default. That is not a bad thing; XWayland is mature and game compatibility is high. However, to fully benefit from Wayland's low latency, tear-free presentation, VRR and HDR, the game needs to use the native Wayland windowing system or run through an inner compositor such as gamescope.`
          ),
          table(
            ["Katman", "Görevi", "Oyun için etkisi"],
            ["Layer", "Role", "Effect on gaming"],
            [
              ["Proton", "Windows oyun API'lerini Wine/DXVK/VKD3D ile çevirir", "Uyumluluk ve performans; Wayland desteği oyun/sürüme bağlı"],
              ["XWayland", "X11 pencerelerini Wayland'da gösterir", "Olgun uyumluluk; ekstra kopyalama ve ölçekleme sınırları"],
              ["Gamescope", "İç içe mikro compositor", "Ölçekleme, VRR, HDR, düşük gecikme ve çözünürlük bağımsızlığı"],
              ["MangoHud / GameMode", "Performans izleme ve CPU/GPU önceliği", "Ölçüm ve kararlı kare süresi"],
              ["Wayland compositor", "Masaüstü sunumu ve VRR/HDR", "Gerçek yırtılmasız tam ekran ve çoklu monitör davranışı"]
            ],
            [
              ["Proton", "Translates Windows game APIs via Wine/DXVK/VKD3D", "Compatibility and performance; Wayland support depends on game/release"],
              ["XWayland", "Shows X11 windows on Wayland", "Mature compatibility; extra copying and scaling limits"],
              ["Gamescope", "Nested micro-compositor", "Scaling, VRR, HDR, low latency and resolution independence"],
              ["MangoHud / GameMode", "Performance overlay and CPU/GPU priority", "Measurement and stable frame times"],
              ["Wayland compositor", "Desktop presentation and VRR/HDR", "True tear-free fullscreen and multi-monitor behaviour"]
            ]
          ),
          p(
            `Steam'de oyun başlatma seçeneklerine gamescope veya MangoHud ekleyebilirsiniz. Örneğin 1440p bir monitörü 1080p oyunu yükseltmek için gamescope kullanmak, oyunun kendi çözünürlük penceresiyle uğraşmadan tam ekran ve düzgün ölçekleme sağlar. VRR açıksa kare hızını monitör aralığının içinde sabitlemek veya sınırlamak, ani düşüşlerde bileşenin uyumunu iyileştirir.`,
            `You can add gamescope or MangoHud to a game's launch options in Steam. For example, using gamescope to upscale a 1080p game on a 1440p monitor provides fullscreen and proper scaling without fighting the game's own resolution window. If VRR is enabled, capping or limiting frame rate within the monitor range improves compositor synchronisation during drops.`
          ),
          code(
            "Steam başlatma seçeneklerinde gamescope, MangoHud ve GameMode kullanma",
            "Using gamescope, MangoHud and GameMode in Steam launch options",
            `gamescope -W 2560 -H 1440 -r 144 -f -- %command%
gamescope -W 1920 -H 1080 -r 120 -f --mangoapp -- %command%
MANGOHUD=1 gamemoderun %command%
PROTON_ENABLE_WAYLAND=1 %command%
MANGOHUD=1 gamescope -W 2560 -H 1440 -r 165 -f --adaptive-sync -- %command%`,
            `Bu satırların her birini ayrı ayrı deneyin; aynı anda tümünü eklemek sorunu ayıklamayı zorlaştırır. Oyun Wayland yerel olarak çalışırsa PROTON_ENABLE_WAYLAND=1 faydalı olabilir; bazı oyunlarda ise XWayland'da kalmak daha kararlıdır.`,
            `Try each of these lines separately; stacking them all at once makes debugging harder. If a game runs natively on Wayland, PROTON_ENABLE_WAYLAND=1 may help; for some games staying on XWayland is more stable.`
          ),
          code(
            "Oyun sırasında kare süresi, GPU ve VRR durumunu ölçme",
            "Measuring frame time, GPU and VRR state while gaming",
            `mangohud --version
vulkaninfo --summary | head -n 25
glxinfo -B | grep -E "OpenGL renderer|Device"
nvidia-smi --query-gpu=name,driver_version,pstate,temperature.gpu,utilization.gpu,memory.used,memory.total --format=csv
journalctl -k --no-pager | grep -i -E "amdgpu|nvidia|i915|vrr|hdr" | tail -n 30
kscreen-doctor --outputs 2>/dev/null || true`,
            `Gerçek performansı anlamak için ortalama FPS yerine kare süresi dağılımına ve yüzde bir düşük değerlere bakın. MangoHud'da frame time grafiğini açın; oyun içi VRR açıkken tam ekran ve masaüstü bileşen ayarlarının uyumlu olduğundan emin olun.`,
            `To understand real performance, look at frame time distribution and one-percent low values rather than average FPS. Enable the frame time graph in MangoHud; with in-game VRR on, make sure fullscreen and desktop compositor settings are compatible.`
          ),
          callout(
            "tip",
            "Anti-cheat ve oyun uyumluluğu oturumdan bağımsızdır",
            "Anti-cheat and game compatibility are independent of the session",
            `Bir oyun X11'de çalışıp Wayland'da çalışmıyorsa fark genellikle XWayland veya girdi/ekran yakalama kaynaklıdır; tersine Wayland'da da çalışmayan oyunlar için Proton sürümü, anti-cheat desteği ve oyunun kendi hataları belirleyicidir. Steam ProtonDB ve oyun topluluk notlarını kontrol edin.`,
            `If a game works on X11 but not Wayland, the difference is usually XWayland or input/capture related; for games that fail on Wayland too, Proton version, anti-cheat support and game bugs are the deciding factors. Check ProtonDB and game community notes.`
          )
        ]
      ),
      section(
        "screen-sharing",
        "share-2",
        "Ekran paylaşımı, kayıt ve uzak masaüstü: portal ve PipeWire",
        "Screen sharing, recording and remote desktop: portal and PipeWire",
        [
          p(
            `X11'de bir uygulama X sunucusunun kök penceresini okuyarak ekranın tamamını yakalayabilirdi. Wayland'da bu doğrudan erişim bilinçli olarak kaldırılmıştır; bunun yerine xdg-desktop-portal arayüzü devreye girer. Tarayıcı, OBS, Discord, Zoom, Teams veya herhangi bir Flatpak uygulaması ekran yakalamak istediğinde portal üzerinden kullanıcıdan izin ister ve seçilen pencere/monitör PipeWire akışı olarak uygulamaya iletilir. Bu tasarım gizliliği artırır ama portal servisinin doğru kurulmuş ve çalışıyor olması gerekir.`,
            `On X11 an application could capture the whole screen by reading the X server's root window. On Wayland this direct access is deliberately removed; the xdg-desktop-portal interface takes its place. When a browser, OBS, Discord, Zoom, Teams or any Flatpak app wants to capture the screen, it asks the user for permission through the portal and the selected window/monitor is delivered to the app as a PipeWire stream. This design improves privacy but requires the portal service to be correctly installed and running.`
          ),
          code(
            "Portal, PipeWire ve ekran yakalama servislerinin durumunu kontrol etme",
            "Checking the status of portal, PipeWire and screen capture services",
            `systemctl --user status xdg-desktop-portal.service --no-pager
systemctl --user status xdg-desktop-portal-gnome.service --no-pager
systemctl --user status xdg-desktop-portal-kde.service --no-pager
systemctl --user status pipewire.service pipewire-pulse.service wireplumber.service --no-pager
journalctl --user -u xdg-desktop-portal -b --no-pager | tail -n 60
journalctl --user -u pipewire -b --no-pager | tail -n 40
ls -1 /usr/share/xdg-desktop-portal/portals
cat /usr/share/xdg-desktop-portal/portals.conf 2>/dev/null || true
flatpak permission-show 2>/dev/null | head -n 30 || true`,
            `Masaüstünüze uygun portal paketi kurulu olmalıdır: GNOME için xdg-desktop-portal-gnome, KDE için xdg-desktop-portal-kde, wlroots tabanlı compositor'lar için xdg-desktop-portal-wlr. Yanlış veya eksik arka uçta OBS kaynağı boş kalır ya da izin penceresi hiç açılmaz.`,
            `The correct portal package for your desktop must be installed: xdg-desktop-portal-gnome for GNOME, xdg-desktop-portal-kde for KDE and xdg-desktop-portal-wlr for wlroots-based compositors. With a wrong or missing backend the OBS source stays empty or the permission dialog never appears.`
          ),
          p(
            `Birden fazla portal arka ucu kuruluysa hangisinin hangi arayüz için kullanılacağını portals.conf dosyasıyla belirleyebilirsiniz. Kullanıcı düzeyindeki dosya ~/.config/xdg-desktop-portal/portals.conf konumundadır. Aşağıdaki örnek KDE arka ucunu ekran yakalama ve uzak masaüstü için önceliklendirir; GNOME'da gnome, Sway'de wlr ve gtk yazılmalıdır.`,
            `When multiple portal backends are installed, you can choose which one handles which interface with a portals.conf file. The user-level file lives at ~/.config/xdg-desktop-portal/portals.conf. The example below prioritises the KDE backend for screen capture and remote desktop; on GNOME use gnome, on Sway use wlr and gtk.`
          ),
          code(
            "KDE için portal arka ucunu açıkça seçme",
            "Explicitly selecting the portal backend for KDE",
            `mkdir -p ~/.config/xdg-desktop-portal
cat > ~/.config/xdg-desktop-portal/portals.conf <<'CONF'
[preferred]
default=kde;gtk;
org.freedesktop.impl.portal.ScreenCast=kde;
org.freedesktop.impl.portal.Screenshot=kde;
org.freedesktop.impl.portal.RemoteDesktop=kde;
org.freedesktop.impl.portal.FileChooser=kde;
CONF
systemctl --user restart xdg-desktop-portal.service
systemctl --user status xdg-desktop-portal.service --no-pager`,
            `portals.conf değişikliğinden sonra portal servisini yeniden başlatın ve açık uygulamaları kapatıp yeniden açın. GNOME için kde yerine gnome, Sway/Hyprland için wlr veya hyprland yazın; dosya seçici için gtk arka ucunu korumak yararlıdır.`,
            `After changing portals.conf restart the portal service and reopen open applications. Use gnome instead of kde for GNOME, and wlr or hyprland for Sway/Hyprland; keeping the gtk backend for the file chooser is useful.`
          ),
          table(
            ["Uygulama", "Wayland'da beklenen yol", "Sık yaşanan sorun"],
            ["Application", "Expected path on Wayland", "Common issue"],
            [
              ["OBS Studio", "Screen Capture (PipeWire) kaynağı", "Eski XSHM kaynağı seçilmiş veya portal yok"],
              ["Tarayıcı (Meet, Teams, Zoom Web)", "getDisplayMedia -> portal -> PipeWire", "Portal izin penceresi görünmüyor veya siyah kare"],
              ["Flatpak uygulamaları", "Portal izinleri ve sandbox portalları", "Ekran yakalama izni verilmemiş"],
              ["GNOME Uzak Masaüstü", "gnome-remote-desktop RDP/VNC", "Ekran kilidi veya güvenlik duvarı engeli"],
              ["KDE Uzak Masaüstü", "KRDP / KDE Connect ekran paylaşımı", "KDE portal arka ucu eksik"],
              ["Oyun içi ekran kaydı", "gamescope veya uygulamanın kendi yakalayıcısı", "XWayland yakalama sınırları"]
            ],
            [
              ["OBS Studio", "Screen Capture (PipeWire) source", "Old XSHM source selected or portal missing"],
              ["Browser (Meet, Teams, Zoom Web)", "getDisplayMedia -> portal -> PipeWire", "Portal dialog not shown or black frame"],
              ["Flatpak apps", "Portal permissions and sandbox portals", "Screen capture permission not granted"],
              ["GNOME Remote Desktop", "gnome-remote-desktop RDP/VNC", "Screen lock or firewall blocking"],
              ["KDE Remote Desktop", "KRDP / KDE Connect screen sharing", "KDE portal backend missing"],
              ["In-game screen recording", "gamescope or app's own capture", "XWayland capture limits"]
            ]
          ),
          callout(
            "tip",
            "Ekranın tamamı yerine pencere seçmeyi tercih edin",
            "Prefer sharing a window instead of the whole screen",
            `Portal izin penceresinde yalnızca ihtiyacınız olan ekranı veya pencereyi seçin. Toplantı sırasında yanlışlıkla başka bir pencereyi, bildirimi veya parola yöneticisi ekranını paylaşmamak için tek pencere paylaşımı daha güvenlidir; paylaşımı bitirince kaynağı kapatın.`,
            `In the portal permission dialog select only the screen or window you need. To avoid accidentally sharing another window, notification or password manager during a meeting, single-window sharing is safer; stop the source when you finish.`
          )
        ]
      ),
      section(
        "xwayland",
        "box",
        "XWayland, eski uygulamalar ve ölçekleme sınırları",
        "XWayland, legacy applications and scaling limits",
        [
          p(
            `Wayland oturumunda çalışan birçok popüler uygulama hâlâ XWayland üzerinden açılır: eski Electron sürümleri, bazı Java uygulamaları, Wine/Proton oyunları, eski GTK/Qt araçları ve yazıcı/tarayıcı yardımcı programları. Bu uygulamalar çalışır ama Wayland'ın izin modeline tam uymaz; ekran yakalama, sürükle-bırak, pano, bildirim ve yüksek DPI davranışları farklı olabilir.`,
            `Many popular applications still open through XWayland in a Wayland session: older Electron releases, some Java applications, Wine/Proton games, legacy GTK/Qt tools and printer/scanner utilities. These apps work but do not fully follow Wayland's permission model; screen capture, drag and drop, clipboard, notifications and high-DPI behaviour may differ.`
          ),
          code(
            "Uygulamanın Wayland yerel mi XWayland mı çalıştığını kontrol etme",
            "Checking whether an application runs natively on Wayland or through XWayland",
            `xlsclients -l 2>/dev/null | head -n 40 || true
xwininfo -root -tree 2>/dev/null | head -n 40 || true
ps -eo pid,comm,args | grep -E "Xwayland|firefox|chromium|electron" | head -n 30
echo "MOZ_ENABLE_WAYLAND=$MOZ_ENABLE_WAYLAND"
echo "GDK_BACKEND=$GDK_BACKEND"
echo "QT_QPA_PLATFORM=$QT_QPA_PLATFORM"
echo "ELECTRON_OZONE_PLATFORM_HINT=$ELECTRON_OZONE_PLATFORM_HINT"
wayland-info 2>/dev/null | head -n 60 || true`,
            `xlsclients ve xwininfo yalnızca XWayland tarafındaki istemcileri gösterir. Firefox'ta about:support sayfasındaki “Window Protocol” alanı Wayland mı X11 mi kullandığınızı söyler; Chromium/Electron uygulamalarında chrome://gpu veya --ozone-platform=wayland seçeneği kontrol edilir.`,
            `xlsclients and xwininfo only show clients on the XWayland side. In Firefox the “Window Protocol” field on the about:support page tells you whether Wayland or X11 is used; in Chromium/Electron apps check chrome://gpu or the --ozone-platform=wayland flag.`
          ),
          p(
            `XWayland uygulamalarında bulanıklık veya aşırı küçük/büyük arayüz sorunu genellikle ölçekleme uyumsuzluğundan kaynaklanır. Wayland compositor'ı fraksiyonel ölçekleme kullanırken XWayland uygulamaları 1x veya 2x ölçeklenebilir; bu da keskinlik kaybına yol açar. Çözüm olarak uygulamayı Wayland yerel arka ucuyla çalıştırmayı deneyin; desteklemiyorsa uygulama bazında ölçekleme değişkenleri veya XWayland'in ölçekleme davranışını ayarlayın.`,
            `Blurriness or overly small/large UI in XWayland apps usually comes from scaling mismatch. When the Wayland compositor uses fractional scaling, XWayland apps may scale at 1x or 2x, causing blur. Try running the app with its native Wayland backend; if unsupported, use per-app scaling variables or adjust XWayland's scaling behaviour.`
          ),
          code(
            "Uygulama bazında Wayland veya X11 arka ucu seçme",
            "Selecting Wayland or X11 backend per application",
            `GDK_BACKEND=wayland firefox
MOZ_ENABLE_WAYLAND=1 firefox
QT_QPA_PLATFORM=wayland dolphin
QT_QPA_PLATFORM=xcb krita
ELECTRON_OZONE_PLATFORM_HINT=wayland code
google-chrome --ozone-platform=wayland
chromium --ozone-platform=wayland
GDK_SCALE=2 QT_SCALE_FACTOR=1.25 libreoffice
echo "GDK_BACKEND=$GDK_BACKEND QT_QPA_PLATFORM=$QT_QPA_PLATFORM"`,
            `Bu değişkenleri kalıcı yapmak için masaüstü giriş dosyalarını (.desktop) veya ~/.config/environment.d/ altındaki dosyaları kullanabilirsiniz. Uygulama zaten Wayland'da sorunsuz çalışıyorsa arka ucu değiştirmeyin; her değişiklikten sonra görüntü, ekran paylaşımı ve giriş yöntemini test edin.`,
            `To make these variables persistent use desktop entry files (.desktop) or files under ~/.config/environment.d/. If the app already works well on Wayland do not switch backends; after each change test display, screen sharing and input method.`
          ),
          bulletList([
            ["Firefox ve Chromium tabanlı tarayıcılarda Wayland desteği sürüm ve dağıtıma göre değişebilir; about:support veya chrome://gpu ile doğrulayın", "Wayland support in Firefox and Chromium-based browsers varies by version and distribution; verify with about:support or chrome://gpu"],
            ["Java uygulamalarında ölçekleme ve pano sorunları için uygulama güncellemelerini ve -Dsun.java2d.uiScale değerini kontrol edin", "For scaling and clipboard issues in Java apps check application updates and the -Dsun.java2d.uiScale value"],
            ["Wine/Proton uygulamaları varsayılan olarak XWayland kullanır; sürücü, DXVK ve Proton sürümü performansı belirler", "Wine/Proton apps use XWayland by default; driver, DXVK and Proton version determine performance"],
            ["Ekran okuyucu, ekran klavyesi ve erişilebilirlik araçlarının Wayland desteğini masaüstü sürümünüzle doğrulayın", "Verify Wayland support of screen readers, on-screen keyboards and accessibility tools for your desktop release"]
          ])
        ]
      ),
      section(
        "troubleshooting",
        "alert-circle",
        "Sık görülen sorunlar: tanı ve somut çözümler",
        "Common issues: diagnosis and concrete fixes",
        [
          p(
            `Wayland sorunlarında ilk kural tahmin etmemek, günlüğü okumaktır. Siyah ekran, oturum döngüsü, kaynak bulunamadı hatası, OBS kaynağının boş kalması veya yavaş XWayland uygulaması gibi durumlarda kullanıcı servis günlükleri, çekirdek günlüğü ve compositor çıktısı nedeni açıkça gösterir. Aşağıdaki komutları sorun anında çalıştırıp çıktıyı kaydedin.`,
            `The first rule in Wayland issues is not to guess but to read the log. In cases such as a black screen, login loop, missing resource error, empty OBS source or slow XWayland app, user service logs, kernel logs and compositor output clearly indicate the cause. Run the commands below when the problem occurs and save the output.`
          ),
          code(
            "Wayland oturumu, portal ve grafik hatalarını günlüklerden okuma",
            "Reading Wayland session, portal and graphics errors from logs",
            `journalctl -b -p err --no-pager | tail -n 80
journalctl -b --user -u xdg-desktop-portal -u pipewire -u wireplumber --no-pager | tail -n 80
sudo dmesg --level=err,warn | tail -n 80
coredumpctl list --no-pager | tail -n 20
cat ~/.local/share/xorg/Xorg.0.log 2>/dev/null | tail -n 40 || true
journalctl -b _COMM=gnome-shell --no-pager | tail -n 40
journalctl -b _COMM=kwin_wayland --no-pager | tail -n 40
ls -la ~/.config/xdg-desktop-portal ~/.config/environment.d 2>/dev/null || true`,
            `Bu çıktıları bir hata kaydına eklerken kullanıcı adı, cihaz seri numarası ve IP gibi kişisel verileri gözden geçirin. Özellikle NVIDIA hatasında sürücü sürümü, çekirdek sürümü ve KMS durumunu ayrıca ekleyin.`,
            `When attaching this output to a bug report, review personal data such as usernames, device serial numbers and IPs. For NVIDIA errors specifically include the driver version, kernel version and KMS state.`
          ),
          table(
            ["Sorun", "Neden", "Çözüm"],
            ["Problem", "Cause", "Fix"],
            [
              ["NVIDIA sonrası siyah ekran / oturum döngüsü", "KMS kapalı, eksik sürücü modülü veya uyumsuz modül", "TTY'ye geçin, nvidia-drm.modeset=1 kontrol edin, X11 oturumuyla açın, sürücüyü geri alın"],
              ["OBS ekranı siyah", "Yanlış kaynak veya portal arka ucu yok", "PipeWire Screen Capture kaynağı seçin, xdg-desktop-portal-* kurun ve oturumu yeniden başlatın"],
              ["Tarayıcıda ekran paylaşımı izni gelmiyor", "Portal servisi çökmüş veya yanlış arka uç", "portal servisini yeniden başlatın, portals.conf ve journalctl --user çıktısını kontrol edin"],
              ["XWayland uygulaması bulanık", "Fraksiyonel ölçekleme uyumsuzluğu", "Wayland yerel arka ucunu deneyin veya uygulama bazında ölçekleme ayarlayın"],
              ["Global kısayollar çalışmıyor", "X11 yakalama yerine portal GlobalShortcuts gerekir", "Masaüstünün kısayol ayarlarını kullanın, uygulamanın Wayland desteğini güncelleyin"],
              ["Pano yöneticisi/ekran görüntüsü aracı çalışmıyor", "X11 API'lerine bağımlı eski araç", "Wayland uyumlu wl-clipboard, grim, spectacle veya masaüstü aracını kullanın"],
              ["Uzak masaüstü bağlantısı kurulamıyor", "RDP/VNC servisi, güvenlik duvarı veya ekran kilidi", "gnome-remote-desktop/KRDP durumunu, 3389/5900 portunu ve oturum kilidini kontrol edin"],
              ["Fare/tablet girişi yanlış ekranda", "Compositor haritalama veya XWayland sınırı", "Wayland uyumlu tablet ayarlarını kullanın, çoklu monitör düzenini sadeleştirin"],
              ["Yüksek yenileme hızı veya VRR çalışmıyor", "Monitör/bağlantı kablosu veya compositor ayarı", "DisplayPort/HDMI kablo ve monitör OSD'sini, KDE/GNOME VRR ayarını kontrol edin"]
            ],
            [
              ["Black screen / login loop after NVIDIA update", "KMS off, missing driver module or incompatible module", "Switch to a TTY, check nvidia-drm.modeset=1, log in with X11, roll back the driver"],
              ["OBS screen is black", "Wrong source or missing portal backend", "Choose the PipeWire Screen Capture source, install xdg-desktop-portal-*, restart the session"],
              ["Browser screen-share dialog does not appear", "Portal service crashed or wrong backend", "Restart the portal service, inspect portals.conf and journalctl --user output"],
              ["XWayland app is blurry", "Fractional scaling mismatch", "Try the native Wayland backend or set per-app scaling"],
              ["Global shortcuts do not work", "Portal GlobalShortcuts needed instead of X11 grabs", "Use desktop shortcut settings and update the app's Wayland support"],
              ["Clipboard manager/screenshot tool fails", "Legacy tool depending on X11 APIs", "Use Wayland-compatible wl-clipboard, grim, spectacle or the desktop tool"],
              ["Cannot connect via remote desktop", "RDP/VNC service, firewall or screen lock", "Check gnome-remote-desktop/KRDP status, port 3389/5900 and session lock"],
              ["Mouse/tablet input on wrong monitor", "Compositor mapping or XWayland limit", "Use Wayland-native tablet settings and simplify multi-monitor layout"],
              ["High refresh rate or VRR not working", "Monitor/cable or compositor setting", "Check DisplayPort/HDMI cable and monitor OSD, KDE/GNOME VRR setting"]
            ]
          ),
          code(
            "Ekran paylaşımı iznini sıfırlama ve portal servisini temiz başlatma",
            "Resetting screen-share permission and restarting the portal cleanly",
            `systemctl --user restart pipewire pipewire-pulse wireplumber
systemctl --user restart xdg-desktop-portal
systemctl --user restart xdg-desktop-portal-gnome
systemctl --user restart xdg-desktop-portal-kde
rm -rf ~/.local/share/flatpak/db/portal 2>/dev/null || true
flatpak kill com.obsproject.Studio 2>/dev/null || true
flatpak run com.obsproject.Studio`,
            `Portal servislerini yeniden başlatmak açık ekran paylaşım oturumlarını keser. Flatpak uygulamalarında izinler Flatseal veya flatpak override ile yönetilir; yanlışlıkla tüm izinleri kapatmak dosya erişimini de bozabilir.`,
            `Restarting portal services interrupts active screen sharing sessions. On Flatpak apps permissions are managed with Flatseal or flatpak override; disabling all permissions by mistake can also break file access.`
          )
        ]
      ),
      section(
        "migration",
        "git-branch",
        "X11'de kalmak mı, Wayland'a geçmek mi? Karar ve geri dönüş planı",
        "Stay on X11 or move to Wayland? Decision and rollback plan",
        [
          p(
            `Wayland modern Linux masaüstünün yönü ve çoğu donanımda günlük kullanım, oyun ve ekran paylaşımı artık sorunsuz çalışıyor. Ancak her kurulum farklıdır: eski bir NVIDIA kartı, özel bir renk yönetimi iş akışı, eski bir ekran okuyucu, X11 tabanlı uzaktan destek aracı veya kullanılan tarayıcı sürümü Wayland'da hâlâ pürüzlü olabilir. Karar, kişisel tercih değil test sonuçlarına dayanmalıdır.`,
            `Wayland is the direction of the modern Linux desktop, and on most hardware everyday use, gaming and screen sharing now work without trouble. But every setup differs: an old NVIDIA card, a specialised colour management workflow, a legacy screen reader, an X11-based remote support tool or a specific browser version can still be rough on Wayland. The decision should be based on test results, not preference.`
          ),
          table(
            ["Kullanım senaryosu", "Wayland", "X11", "Öneri"],
            ["Use case", "Wayland", "X11", "Recommendation"],
            [
              ["Modern Intel/AMD + güncel oyunlar", "Çok iyi", "İyi", "Wayland'da kalın, oyun bazında gamescope test edin"],
              ["Eski NVIDIA kartı", "Değişken", "Daha olgun", "Güncel sürücüyle test edin, gerekirse X11 oturumu kullanın"],
              ["Tarayıcı ekran paylaşımı", "Portal ile iyi", "Doğrudan", "Portal paketini doğrulayın, düzeltilemezse X11"],
              ["Renk kalibrasyonu / ICC iş akışı", "Masaüstüne bağlı", "Daha geniş araç desteği", "Kritik işte X11 veya Wayland desteğini doğrulayın"],
              ["Uzaktan destek ve otomasyon", "Portal sınırlı", "xdotool/x11vnc olgun", "Kurumsal araçların Wayland desteğini kontrol edin"],
              ["Erişilebilirlik araçları", "GNOME'da iyi", "Daha geniş", "Kullandığınız aracı canlı oturumda test edin"]
            ],
            [
              ["Modern Intel/AMD + current games", "Very good", "Good", "Stay on Wayland, test gamescope per game"],
              ["Old NVIDIA card", "Variable", "More mature", "Test with current driver, use X11 session if needed"],
              ["Browser screen sharing", "Good via portal", "Direct", "Verify the portal package, use X11 if unfixable"],
              ["Colour calibration / ICC workflow", "Desktop-dependent", "Broader tool support", "Use X11 for critical work or verify Wayland support"],
              ["Remote support and automation", "Portal-limited", "xdotool/x11vnc mature", "Check Wayland support of organisational tools"],
              ["Accessibility tools", "Good on GNOME", "Broader", "Test your tool in a live session"]
            ]
          ),
          steps([
            ["Bir hafta boyunca Wayland oturumunu günlük işlerinizde kullanın ve karşılaştığınız sorunları not edin", "Use the Wayland session for your daily work for a week and note the issues you encounter"],
            ["Her sorun için portal, sürücü ve uygulama sürümünü kontrol edin; günlükleri kaydedin", "For each issue check the portal, driver and application version; save the logs"],
            ["Kritik bir iş akışı bozuluyorsa aynı kullanıcı için X11 oturumunu geri açın ve oturum seçimini belgeleyin", "If a critical workflow breaks, re-enable the X11 session for the same user and document the session choice"],
            ["Kurumsal makinede oturum seçimini kullanıcıya bırakın, zorla tek oturuma kilitlemeyin", "On managed machines let the user choose the session instead of forcing a single one"],
            ["Güncellemelerden sonra sorunları tekrar test edin; Wayland uyumu zamanla düzelir", "Re-test issues after updates; Wayland compatibility improves over time"]
          ])
        ]
      ),
      section(
        "checklist",
        "list",
        "Son kontrol listesi",
        "Final checklist",
        [
          checklist([
            ["Hangi oturumda olduğumu ve compositor'u doğruladım", "Verified which session and compositor I am running"],
            ["Grafik sürücüsü, KMS ve Vulkan katmanlarının çalıştığını kontrol ettim", "Checked that the graphics driver, KMS and Vulkan layers work"],
            ["Portal, PipeWire ve masaüstü portal arka ucunun kurulu ve çalışır olduğundan emin oldum", "Confirmed the portal, PipeWire and desktop portal backend are installed and running"],
            ["OBS veya tarayıcı ekran paylaşımını tek bir pencereyle test ettim", "Tested OBS or browser screen sharing with a single window"],
            ["Oyunlarda XWayland/gamescope ve VRR seçeneklerini ayrı ayrı denedim", "Tried XWayland/gamescope and VRR options separately in games"],
            ["Gerekirse X11 oturumuna geri dönüş yolunu ve giriş ekranı seçimini biliyorum", "Know the rollback path to the X11 session and login-screen selection if needed"],
            ["Günlük ve TTY erişimiyle sorun giderme adımlarını not ettim", "Noted troubleshooting steps with logs and TTY access"],
            ["Sürücü yükseltmesi öncesi çalışan yapılandırmanın yedeğini aldım", "Backed up the working configuration before driver upgrades"]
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
            `Aşağıdaki iki ana video konuyu iki dilde karşılaştırır: ilki İngilizce olarak Wayland ile X11 arasındaki farkı, günlük kullanım ve uyumluluk etkilerini anlatır; ikincisi Türkçe olarak Wayland'ın ne olduğunu ve X11'den neden ayrıldığını açıklar. Ek videolar, İngilizce olarak oyunlarda Wayland ve X11 performans ölçümlerini, Türkçe olarak hangi oturumu seçmeniz gerektiğini sade bir dille anlatır.`,
            `The two main videos compare the topic in two languages: the first explains the difference between Wayland and X11 and its impact on daily use and compatibility in English; the second explains what Wayland is and why it moved away from X11 in Turkish. The extras show gaming performance measurements for Wayland and X11 in English, and explain which session to choose in plain Turkish.`
          ),
          videos("", "", "", "", [
            video(
              "bBEAkBYbk2Y",
              "Wayland vs X11: Is It Finally Time to Switch?",
              "Wayland vs X11: Is It Finally Time to Switch?",
              "Michael Horn (İngilizce)",
              "Michael Horn (English)",
              "Wayland ile X11 arasındaki mimari farkı, günlük kullanım, oyun ve uyumluluk açısından neyin değiştiğini değerlendirir.",
              "Evaluates the architectural difference between Wayland and X11 and what changes for daily use, gaming and compatibility."
            ),
            video(
              "oCsv0bnebb0",
              "Wayland Nedir?",
              "Wayland Nedir?",
              "Yusuf İpek (Türkçe)",
              "Yusuf İpek (Turkish)",
              "Wayland'ın ne olduğunu, X11'den farkını ve Linux masaüstündeki yerini Türkçe olarak anlatır.",
              "Explains what Wayland is, how it differs from X11 and its place in the Linux desktop in Turkish."
            )
          ]),
          videos(
            "Ek videolar",
            "Extra videos",
            `İki ek kaynak: ilki İngilizce olarak Wayland ve X11 oturumlarında oyun performansını ölçer; ikincisi Türkçe olarak Wayland mı X11 mi seçilmesi gerektiğini günlük kullanıcı için karşılaştırır.`,
            `Two extras: the first measures gaming performance on Wayland and X11 sessions in English; the second compares choosing Wayland or X11 for everyday users in Turkish.`,
            [
              video(
                "ox5OQDva20Q",
                "Wayland vs X11 on Linux - Gaming Benchmarks",
                "Wayland vs X11 on Linux - Gaming Benchmarks",
                "DotConfig (İngilizce)",
                "DotConfig (English)",
                "Wayland ve X11 oturumlarında oyun kare hızı ve performans ölçümlerini karşılaştırır.",
                "Compares game frame rate and performance measurements on Wayland and X11 sessions."
              ),
              video(
                "ozibh1U1WXY",
                "Wayland mı X11 mi? Linux'ta Hangisini Kullanmalısın? (Sade Anlatım)",
                "Wayland mı X11 mi? Linux'ta Hangisini Kullanmalısın? (Sade Anlatım)",
                "Serdar Tavukçu (Türkçe)",
                "Serdar Tavukçu (Turkish)",
                "Wayland ve X11 arasındaki farkları sade bir dille anlatır ve hangi durumda hangisini seçmeniz gerektiğini önerir.",
                "Explains the differences between Wayland and X11 in plain language and advises which to choose in which situation."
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
            `Aşağıdaki sekiz resmi kaynak Wayland protokolü, X.Org, portal ve PipeWire hakkında birincil teknik belgelerdir. Sürüm ve masaüstü farklarını kendi dağıtımınızın belgelerinden doğrulayın; özellikle portal arka uçları ve NVIDIA sürücü notları hızlı değişir.`,
            `The eight official resources below are primary technical documentation for the Wayland protocol, X.Org, portals and PipeWire. Verify version and desktop differences in your own distribution's documentation; portal backends and NVIDIA driver notes change quickly.`
          ),
          links("", "", [
            ext("https://wayland.freedesktop.org/", "Wayland", "Wayland görüntü sunucusu protokolünün resmi sitesi ve tasarım hedefleri.", "Official site and design goals of the Wayland display server protocol."),
            ext("https://wayland.freedesktop.org/docs/html/", "Wayland Protocol Documentation", "Core Wayland protokolü, arayüzler ve istemci-compositor iletişimi belgeleri.", "Core Wayland protocol, interfaces and client-compositor communication documentation."),
            ext("https://gitlab.freedesktop.org/wayland/wayland", "Wayland Repository", "Wayland kaynak kodu, sürüm notları ve sorun takibi.", "Wayland source code, release notes and issue tracker."),
            ext("https://wiki.archlinux.org/title/Wayland", "Arch Wiki: Wayland", "Wayland oturumu, XWayland, compositor uyumluluğu ve sorun giderme için pratik topluluk rehberi.", "Practical community guide to Wayland sessions, XWayland, compositor compatibility and troubleshooting."),
            ext("https://www.x.org/wiki/", "X.Org Foundation", "X11 ve X.Org Server hakkında resmi proje bilgileri, geliştirici belgeleri ve bağlantılar.", "Official project information, developer documentation and links for X11 and X.Org Server."),
            ext("https://gitlab.freedesktop.org/xorg/xserver", "X.Org Server Repository", "Xorg sunucusunun kaynak kodu, sürüm notları ve hata takibi.", "Xorg server source code, release notes and issue tracker."),
            ext("https://flatpak.github.io/xdg-desktop-portal/", "xdg-desktop-portal Documentation", "Portal arayüzleri, ScreenCast, RemoteDesktop ve arka uç yapılandırması belgeleri.", "Documentation for portal interfaces, ScreenCast, RemoteDesktop and backend configuration."),
            ext("https://docs.pipewire.org/", "PipeWire Documentation", "PipeWire medya sunucusu, oturum yönetimi, akışlar ve ekran yakalama altyapısı belgeleri.", "Documentation for the PipeWire media server, session management, streams and screen capture infrastructure.")
          ])
        ]
      )
    ]
  };

  LP.data.addArticles([guideWayland]);
})();
