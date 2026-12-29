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

  var guideInit = {
    id: "linux-init-systems-systemd-advanced-guide",
    category: "terminal-containers",
    order: 42,
    icon: "cpu",
    tone: "ink",
    published: "2026-12-29",
    updated: "2026-12-29",
    readingTime: 67,
    level: L("İleri", "Advanced"),
    title: L(
      "Linux Init Sistemleri Nelerdir? İleri Seviye systemd Unit Ayarları ve İnce Ayarlar Rehberi",
      "Linux Init Systems: An Advanced Guide to systemd Units and Deep Tuning"
    ),
    summary: L(
      "PID 1'in önyüklemedeki rolünden systemd unit türlerine, cgroup kaynak sınırlarından sandbox sertleştirmesine, timer, socket ve path birimlerinden OpenRC, runit, s6, dinit ve SysVinit'e kadar Linux başlangıç sistemlerini ileri seviyede, güvenli örneklerle ele alan kapsamlı rehber.",
      "A comprehensive advanced guide to Linux init systems, from PID 1's role in boot and systemd unit types to cgroup resource limits, sandbox hardening, timers, sockets, paths and practical OpenRC, runit, s6, dinit and SysVinit configuration."
    ),
    highlights: L(
      [
        "Önyükleme zinciri, PID 1 ve init sistemlerinin mimari karşılaştırması",
        "systemd unit sözdizimi, bağımlılık grafiği, service tipleri ve cgroup kaynak sınırları",
        "journald, timer, socket activation, path, mount ve kullanıcı birimleriyle ileri seviye yönetim",
        "Sandbox sertleştirmesi, hata ayıklama, OpenRC/runit/s6/dinit uygulamaları ve migrasyon"
      ],
      [
        "Boot chain, PID 1 and an architectural comparison of init systems",
        "systemd unit syntax, dependency graph, service types and cgroup resource limits",
        "Advanced management with journald, timers, socket activation, paths, mounts and user units",
        "Sandbox hardening, debugging, OpenRC/runit/s6/dinit practice and migration"
      ]
    ),
    tags: L(
      ["Linux", "systemd", "Init Sistemleri", "OpenRC", "runit", "Sunucu", "Performans"],
      ["Linux", "systemd", "Init Systems", "OpenRC", "runit", "Servers", "Performance"]
    ),
    sections: [
      section(
        "boot-chain",
        "circle-help",
        "Önyükleme zinciri ve PID 1'in gerçek görevi",
        "The boot chain and the real job of PID 1",
        [
          p(
            `Linux açılırken firmware (BIOS veya UEFI) önce bootloader'ı çalıştırır; bootloader çekirdeği ve başlangıç ramdisk'ini yükler. Çekirdek donanımı ve sürücüleri başlattıktan sonra kök dosya sistemini bağlar ve kullanıcı alanındaki ilk süreci çalıştırır. Bu süreç PID 1'dir ve init olarak adlandırılır. init, sistemin geri kalan tüm süreçlerini başlatmaktan, yönetmekten ve gerektiğinde yeniden başlatmaktan sorumludur. Bir servis çökse bile sistem ayakta kalır; çünkü PID 1 süreçleri toplar, yetim kalan alt süreçleri devralır ve sinyalleri doğru hedefe iletir.`,
            `When Linux boots, firmware (BIOS or UEFI) first runs the bootloader, and the bootloader loads the kernel and the initial ramdisk. After initialising hardware and drivers, the kernel mounts the root filesystem and runs the first userspace process. That process is PID 1 and is called init. init is responsible for starting, managing and restarting every other process on the system. Even if a service crashes the system stays up, because PID 1 reaps processes, adopts orphaned children and forwards signals to the right target.`
          ),
          p(
            `Bu nedenle "init nedir?" sorusunun cevabı yalnızca "servisleri başlatan program" değildir. Modern bir init aynı zamanda bağımlılık çözümlemesi yapar, servisleri paralel başlatabilir, kaynakları cgroup'larla sınırlar, günlükleri toplar, soketleri hazırlar ve sistem kapandığında süreçleri düzenli biçimde sonlandırır. systemd bu görevlerin çoğunu tek bir süreç ağacında birleştirir; OpenRC, runit, s6 ve dinit ise bu sorumlulukları farklı felsefelerle ve genellikle daha küçük bileşenlerle yerine getirir.`,
            `So the answer to "what is init?" is not merely "the program that starts services". A modern init also resolves dependencies, can start services in parallel, limits resources with cgroups, collects logs, prepares sockets and terminates processes cleanly at shutdown. systemd unifies most of these duties in a single process tree, while OpenRC, runit, s6 and dinit fulfil these responsibilities with different philosophies and generally smaller components.`
          ),
          table(
            ["Aşama", "Ne olur?", "İlgili araç veya kaynak"],
            ["Stage", "What happens?", "Tool or source"],
            [
              ["Firmware", "Donanım test edilir, bootloader seçilir", "BIOS, UEFI, Secure Boot"],
              ["Bootloader", "Çekirdek ve initramfs belleğe yüklenir", "GRUB, systemd-boot, rEFInd, Limine"],
              ["Kernel", "Sürücüler, bellek ve kök dosya sistemi hazırlanır", "dmesg, journalctl -k"],
              ["Initramfs", "Kök dosya sistemi için gereken modüller yüklenir", "dracut, mkinitcpio, initramfs-tools"],
              ["PID 1 / init", "Hedeflenen servisler ve oturumlar başlatılır", "systemd, OpenRC, runit, s6, dinit, SysVinit"],
              ["Oturum", "Kullanıcı girişi, getty veya grafik yönetici başlar", "login, greetd, SDDM, GDM, lightdm"]
            ],
            [
              ["Firmware", "Hardware is tested and a bootloader is selected", "BIOS, UEFI, Secure Boot"],
              ["Bootloader", "Kernel and initramfs are loaded into memory", "GRUB, systemd-boot, rEFInd, Limine"],
              ["Kernel", "Drivers, memory and root filesystem are prepared", "dmesg, journalctl -k"],
              ["Initramfs", "Modules needed to mount the root filesystem are loaded", "dracut, mkinitcpio, initramfs-tools"],
              ["PID 1 / init", "Target services and sessions are started", "systemd, OpenRC, runit, s6, dinit, SysVinit"],
              ["Session", "User login, getty or display manager starts", "login, greetd, SDDM, GDM, lightdm"]
            ]
          ),
          code(
            "PID 1 ve önyükleme durumunu inceleme",
            "Inspecting PID 1 and boot status",
            `cat /proc/1/comm
systemctl --version
systemctl get-default
systemd-analyze time
systemd-analyze blame | head -n 20
journalctl -k -b --no-pager | tail -n 50`,
            "İlk komut PID 1'in hangi program olduğunu gösterir. systemd-analyze time toplam önyükleme süresini, blame ise en yavaş birimleri sıralar. journalctl -k -b yalnızca bu açılıştaki çekirdek günlüklerini gösterir; önyükleme sorunlarında ilk bakılacak yerlerden biridir.",
            "The first command shows which program is PID 1. systemd-analyze time reports total boot time and blame lists the slowest units. journalctl -k -b shows only kernel logs from this boot; it is one of the first places to look for boot problems."
          ),
          callout(
            "info",
            "Init değiştirmek yalnızca bir servis değiştirmek değildir",
            "Changing init is not just changing a service",
            "PID 1 sistemin temel sürecidir; çöktüğünde veya yanlış yapılandırıldığında çekirdek paniği oluşur ya da sistem açılmaz. Farklı bir init sistemine geçmeyi düşünüyorsanız bunu mutlaka bir sanal makinede veya yedekli bir sistemde test edin ve kurtarma ortamına erişiminiz olduğundan emin olun.",
            "PID 1 is the fundamental process of the system; if it crashes or is misconfigured the kernel panics or the system fails to boot. If you plan to switch init systems, test it in a virtual machine or on a system with a fallback and make sure you have access to a rescue environment."
          )
        ]
      ),
      section(
        "init-landscape",
        "layers",
        "Init sistemleri karşılaştırması: SysVinit, Upstart, systemd, OpenRC, runit, s6, dinit, Shepherd",
        "Comparing init systems: SysVinit, Upstart, systemd, OpenRC, runit, s6, dinit, Shepherd",
        [
          p(
            `Linux tarihinde birçok init yaklaşımı denenmiştir. SysVinit, numaralı runlevel'lar ve sıralı kabuk betikleriyle uzun yıllar baskın oldu. Upstart, olay tabanlı bir modelle Ubuntu'da kullanıldı ve yerini systemd'ye bıraktı. systemd bugün çoğu büyük dağıtımın varsayılanıdır; paralel başlatma, soket aktivasyonu, cgroup tabanlı kaynak kontrolü, journald ve zengin unit türleri sunar. OpenRC, Gentoo ve Alpine gibi dağıtımlarda bağımlılık tabanlı, hafif ve anlaşılır bir alternatif sunar. runit, Void Linux ve Artix gibi sistemlerde tek görevli küçük denetleyicilerle çalışır; s6 benzer felsefeyi daha kapsamlı bir araç setiyle birleştirir. dinit ve Shepherd ise modern, bağımlılık çözebilen hafif init sistemleri arasındadır.`,
            `Linux has tried many init approaches over the years. SysVinit dominated for decades with numbered runlevels and sequential shell scripts. Upstart introduced an event-driven model on Ubuntu before being replaced by systemd. systemd is today the default on most major distributions; it offers parallel startup, socket activation, cgroup-based resource control, journald and rich unit types. OpenRC provides a lightweight, dependency-aware alternative on distributions such as Gentoo and Alpine. runit runs on systems such as Void Linux and Artix with small single-purpose supervisors, while s6 combines the same philosophy with a broader toolkit. dinit and Shepherd are modern lightweight inits with dependency resolution.`
          ),
          table(
            ["Init", "Servis tanımı", "Başlatma ve denetim", "Yaygın kullanım"],
            ["Init", "Service definition", "Startup and supervision", "Common use"],
            [
              ["SysVinit", "Runlevel bağlantıları ve /etc/init.d betikleri", "Sıralı betikler; denetim zayıf", "Slackware ve eski sistemler"],
              ["Upstart", "Olay tabanlı .conf işleri", "Olay tetiklemeli", "Tarihsel Ubuntu (artık kullanılmıyor)"],
              ["systemd", "Unit dosyaları ve drop-in'ler", "Paralel, cgroup, soket, journald", "Debian, Ubuntu, Fedora, Arch, openSUSE, RHEL"],
              ["OpenRC", "openrc-run init betikleri", "Bağımlılık tabanlı, runlevel; supervise-daemon isteğe bağlı", "Alpine, Gentoo, Artix, Devuan"],
              ["runit", "Servis klasörü ve run betiği", "runsv süreç denetimi; basit, hızlı", "Void Linux, Artix, gömülü sistemler"],
              ["s6", "s6-svscan ve s6-rc servis tanımları", "Katı süreç denetimi ve bağımlılık yönetimi", "Adélie, gömülü ve özel sistemler"],
              ["dinit", "dinit service dosyaları", "Bağımlılık tabanlı, hafif", "Chimera Linux"],
              ["Shepherd", "Guile ile yazılmış servis tanımları", "Bağımlılık tabanlı, tek süreç", "Guix System"]
            ],
            [
              ["SysVinit", "Runlevel links and /etc/init.d scripts", "Sequential scripts; weak supervision", "Slackware and legacy systems"],
              ["Upstart", "Event-driven .conf jobs", "Event-triggered", "Historical Ubuntu (no longer used)"],
              ["systemd", "Unit files and drop-ins", "Parallel, cgroups, sockets, journald", "Debian, Ubuntu, Fedora, Arch, openSUSE, RHEL"],
              ["OpenRC", "openrc-run init scripts", "Dependency-based runlevels; optional supervise-daemon", "Alpine, Gentoo, Artix, Devuan"],
              ["runit", "Service directory and run script", "runsv process supervision; simple and fast", "Void Linux, Artix, embedded systems"],
              ["s6", "s6-svscan and s6-rc service definitions", "Strict process supervision and dependency management", "Adélie, embedded and custom systems"],
              ["dinit", "dinit service files", "Dependency-based and lightweight", "Chimera Linux"],
              ["Shepherd", "Service definitions in Guile", "Dependency-based, single process", "Guix System"]
            ]
          ),
          p(
            `Hangi init sisteminin "daha iyi" olduğu tartışmalıdır; seçim ihtiyaçlara bağlıdır. systemd, entegre günlük ve kaynak kontrolü sayesinde sunucu ve masaüstü yönetiminde güçlüdür, ancak karmaşıktır ve hata ayıklamak için daha fazla bilgi gerektirir. OpenRC ve runit daha küçük, okunabilir ve öngörülebilirdir; buna karşılık gelişmiş kaynak kontrolü, merkezî günlük veya soket aktivasyonu gibi özellikler ya yoktur ya da ayrı araçlarla kurulur. Bu rehberin büyük bölümü systemd'ye ayrılmıştır çünkü sistem yöneticilerinin karşılaştığı varsayılan ortam budur; son bölümlerde diğer init sistemlerinin uygulamalı karşılıkları verilir.`,
            `Which init system is "better" is debatable; the choice depends on requirements. systemd is powerful for server and desktop management thanks to integrated logging and resource control, but it is complex and debugging requires more knowledge. OpenRC and runit are smaller, more readable and more predictable; on the other hand advanced resource control, centralised logging or socket activation are either absent or require separate tools. Most of this guide focuses on systemd because it is the default environment system administrators encounter; the final sections provide practical equivalents for other init systems.`
          ),
          callout(
            "tip",
            "Aynı makinede iki init'i aynı anda yönetmeye çalışmayın",
            "Do not try to manage two inits on the same machine at once",
            "Bir dağıtımın init sistemini değiştirmek, paketlerin servis dosyalarını da değiştirmeyi gerektirir. systemd varken OpenRC betiklerini elle çalıştırmak veya tersini yapmak çakışan süreçler, iki farklı günlük ve zor teşhis edilen hatalar üretebilir. Testleri ayrı bir sanal makinede yapın.",
            "Changing a distribution's init system requires changing package service files as well. Running OpenRC scripts manually while systemd is active, or the reverse, can create conflicting processes, two separate logs and hard-to-diagnose failures. Run tests in a separate virtual machine."
          )
        ]
      ),
      section(
        "systemd-loading",
        "folder",
        "systemd unit yükleme yolları, öncelik, drop-in ve yönetici durumu",
        "systemd unit load paths, precedence, drop-ins and manager state",
        [
          p(
            `systemd birimi ararken sabit bir arama sırası kullanır. Yöneticinin yazdığı dosyalar dağıtımın sağladığı dosyaları gölgeler; bu sayede paket güncellemeleri sizin değişikliklerinizi ezmez. Öncelik sırası genellikle /etc/systemd/system, /run/systemd/system, /usr/local/lib/systemd/system ve /usr/lib/systemd/system şeklindedir. Kullanıcı birimleri için karşılık gelen dizin ~/.config/systemd/user ve /usr/lib/systemd/user'dır. Aynı isimdeki bir birim birden fazla yerde varsa en yüksek öncelikli dosya kullanılır; parçalı değişiklik için aynı ada sahip .d dizinindeki drop-in dosyaları birleştirilir.`,
            `systemd uses a fixed search order when looking for a unit. Files written by the administrator shadow files provided by the distribution, so package updates do not overwrite your changes. The precedence is usually /etc/systemd/system, /run/systemd/system, /usr/local/lib/systemd/system and /usr/lib/systemd/system. For user units the corresponding directories are ~/.config/systemd/user and /usr/lib/systemd/user. When a unit with the same name exists in several places, the highest-priority file wins; for partial changes, drop-in files in a directory named after the unit are merged.`
          ),
          table(
            ["Yol", "Kim yazar?", "Öncelik"],
            ["Path", "Who writes it?", "Priority"],
            [
              ["/etc/systemd/system", "Sistem yöneticisi", "En yüksek"],
              ["/run/systemd/system", "Çalışma zamanı ve geçici birimler", "Yüksek"],
              ["/usr/local/lib/systemd/system", "Yerel kurulumlar", "Orta"],
              ["/usr/lib/systemd/system", "Dağıtım paketleri", "Düşük"],
              ["/etc/systemd/user", "Kullanıcı yöneticisi (eskil)", "Kullanıcı birimleri için yüksek"],
              ["~/.config/systemd/user", "Kullanıcı", "Kullanıcı birimleri için en yüksek"]
            ],
            [
              ["/etc/systemd/system", "System administrator", "Highest"],
              ["/run/systemd/system", "Runtime and transient units", "High"],
              ["/usr/local/lib/systemd/system", "Local installations", "Medium"],
              ["/usr/lib/systemd/system", "Distribution packages", "Low"],
              ["/etc/systemd/user", "User manager (legacy)", "High for user units"],
              ["~/.config/systemd/user", "User", "Highest for user units"]
            ]
          ),
          code(
            "Birim yollarını ve mevcut tanımı inceleme",
            "Inspecting unit paths and the active definition",
            `systemctl show -p UnitPath --value
systemd-analyze unit-paths
systemctl cat sshd.service
systemctl show sshd.service -p FragmentPath -p DropInPaths -p UnitFileState
systemctl list-unit-files --type=service --state=masked
systemctl daemon-reload`,
            "systemctl cat, bir birimin hangi dosyalardan oluştuğunu ve varsa drop-in'lerin içeriğini gösterir. FragmentPath ana dosyanın yolunu, DropInPaths eklenen parçaları verir. systemctl daemon-reload birim dosyalarını değiştirdikten sonra yöneticinin bellekteki tanımları yeniden okumasını sağlar; çalışan servisler kendiliğinden yeniden başlamaz.",
            "systemctl cat shows which files make up a unit and the contents of any drop-ins. FragmentPath gives the main file path and DropInPaths lists added fragments. systemctl daemon-reload makes the manager reread unit definitions after you edit files; running services are not restarted automatically."
          ),
          code(
            "Drop-in oluşturma, düzenleme ve geri alma",
            "Creating, editing and reverting drop-ins",
            `sudo systemctl edit myapp.service
sudo systemctl edit --full myapp.service
sudo systemctl revert myapp.service
sudo systemctl daemon-reload
systemctl show myapp.service -p DropInPaths -p FragmentPath
systemd-analyze verify /etc/systemd/system/myapp.service`,
            "systemctl edit bir drop-in dosyası açar ve yalnızca değiştirmek istediğiniz satırları yazmanızı sağlar. --full seçeneği birimin tamamını kopyalar; bu yöntem paket güncellemelerinde birimin güncel sürümünü kaçırmanıza neden olabilir. revert komutu tüm yerel değişiklikleri kaldırır. verify komutu sözdizimi ve bağımlılık hatalarını çalıştırmadan önce yakalar.",
            "systemctl edit opens a drop-in file and lets you write only the lines you want to change. The --full option copies the whole unit, which can cause you to miss upstream updates in package upgrades. revert removes all local changes. The verify command catches syntax and dependency errors before you run anything."
          ),
          callout(
            "warn",
            "Dosyayı düzenlemek yetmez: daemon-reload gerekir",
            "Editing the file is not enough: you need daemon-reload",
            "Yeni bir unit dosyası eklediğinizde veya mevcut bir dosyayı değiştirdiğinizde systemd eski tanımı bellekte tutmaya devam eder. systemctl daemon-reload çalıştırmadan yapılan değişiklikler etkisiz kalır veya hata mesajları yanıltıcı olur. Ayrıca birimi maskelediyseniz (/etc/systemd/system/foo.service -> /dev/null) drop-in yazmak onu geri getirmez; önce unmask gerekir.",
            "When you add a new unit file or modify an existing one, systemd keeps the old definition in memory. Changes made without running systemctl daemon-reload have no effect or produce misleading errors. Also, if a unit is masked (/etc/systemd/system/foo.service -> /dev/null), writing a drop-in will not bring it back; unmask it first."
          )
        ]
      ),
      section(
        "unit-anatomy",
        "file-text",
        "Unit dosyası anatomisi, bağımlılık grafiği ve target mantığı",
        "Unit file anatomy, the dependency graph and targets",
        [
          p(
            `Bir systemd unit dosyası üç ana bölümden oluşur: [Unit] bölümü açıklama, dokümantasyon, sıralama ve bağımlılık ilişkilerini; [Service] bölümü çalıştırma komutunu, kullanıcıyı, ortam değişkenlerini, yeniden başlatma davranışını ve kaynak ayarlarını; [Install] bölümü ise birimin hangi hedefe bağlanacağını tanımlar. Bu ayrım önemlidir: [Install] yalnızca enable/disable işleminde kullanılır, çalışma zamanındaki ilişkileri [Unit] ve [Service] belirler.`,
            `A systemd unit file has three main sections: [Unit] describes metadata, documentation, ordering and dependency relationships; [Service] defines the command to run, the user, environment variables, restart behaviour and resource settings; [Install] defines which target the unit is attached to. This distinction matters: [Install] is used only during enable/disable, while runtime relationships are determined by [Unit] and [Service].`
          ),
          p(
            `Sıralama ile bağımlılık farklı kavramlardır. After ve Before yalnızca "hangi önce başlar" sorusunu yanıtlar; bir birimin gerçekten başlaması için Requires, Wants, Requisite veya BindsTo gerekir. Örneğin bir web uygulamasına After=network-online.target yazmak onu ağ hazır olmadan başlatmamayı söyler, ama ağ hedefini istemek için Wants=network-online.target da eklenmelidir. Gereksiz Requires kullanmak ise tek bir yardımcı servisin çökmesiyle ana servisin de durmasına yol açar.`,
            `Ordering and dependency are different concepts. After and Before only answer "which starts first"; making a unit actually start requires Requires, Wants, Requisite or BindsTo. For example, adding After=network-online.target to a web application tells it not to start before the network is ready, but Wants=network-online.target must also be added to pull the target in. Using unnecessary Requires can make a single helper service crash bring down the main service as well.`
          ),
          code(
            "Örnek servis birimi",
            "Example service unit",
            `[Unit]
Description=Example metrics exporter
Documentation=https://example.org/metrics
After=network-online.target
Wants=network-online.target
Before=myapp-web.service
Conflicts=myapp-legacy.service
OnFailure=myapp-alert@%p.service

[Service]
Type=simple
User=metrics
Group=metrics
WorkingDirectory=/var/lib/metrics
EnvironmentFile=-/etc/metrics/metrics.env
ExecStart=/usr/local/bin/metrics-exporter --listen 127.0.0.1:9100
Restart=on-failure
RestartSec=3
TimeoutStopSec=20
KillSignal=SIGTERM

[Install]
WantedBy=multi-user.target`,
            "EnvironmentFile satırındaki eksi işareti dosya yoksa hata verilmemesini sağlar. OnFailure=%p ile birimin ön adı kullanılarak @ ile çağrılan bildirim birimine yönlendirilir. Bu örnek bir şablondur; ikili dosya yolunu ve kullanıcıyı kendi ortamınıza göre değiştirin.",
            "The minus sign in EnvironmentFile prevents an error when the file is missing. OnFailure=%p uses the unit prefix to target a notification unit instantiated with an @ suffix. This example is a template; change the binary path and user to match your environment."
          ),
          table(
            ["Yönerge", "Anlamı", "Dikkat"],
            ["Directive", "Meaning", "Caution"],
            [
              ["After / Before", "Yalnızca sıralama", "Bağımlılık oluşturmaz"],
              ["Requires", "Sıkı bağımlılık; hedef başlamazsa birim de başlamaz", "Hedef sonradan durursa birim durmaz"],
              ["Wants", "Zayıf bağımlılık; hata olsa da birim başlar", "Çoğu yardımcı servis için doğru seçim"],
              ["Requisite", "Hedef zaten etkin değilse hemen başarısız olur", "Başlatma sırasında hedefin hazır olmasını bekler"],
              ["BindsTo", "Hedefle yaşam döngüsünü bağlar", "Hedef durunca birim de durur"],
              ["PartOf", "Hedefin durdurulması/yeniden başlatılması birimi etkiler", "Bağımlılık yönü tek taraflıdır"],
              ["Conflicts", "Aynı anda çalışamayacak birimler", "Gereksiz çakışmalar açılışı bozar"],
              ["OnFailure", "Hata durumunda tetiklenecek birim", "Bildirim veya temizlik için kullanılır"],
              ["WantedBy / RequiredBy", "Install bölümünde hedefe bağlama", "Yalnızca enable sırasında etkili"]
            ],
            [
              ["After / Before", "Ordering only", "Does not create a dependency"],
              ["Requires", "Strict dependency; if the target fails the unit fails", "Does not stop the unit if the target stops later"],
              ["Wants", "Weak dependency; the unit still starts if it fails", "Usually the right choice for helper services"],
              ["Requisite", "Fails immediately if the target is not already active", "During startup it waits for the target to be ready"],
              ["BindsTo", "Ties the lifecycle to the target", "The unit stops when the target stops"],
              ["PartOf", "Stopping or restarting the target affects the unit", "The relationship is one-directional"],
              ["Conflicts", "Units that cannot run at the same time", "Unnecessary conflicts break boot"],
              ["OnFailure", "Unit triggered on failure", "Used for alerts or cleanup"],
              ["WantedBy / RequiredBy", "Attachment to a target in the Install section", "Effective only during enable"]
            ]
          ),
          code(
            "Birimi doğrulama, etkinleştirme ve bağımlılıkları görme",
            "Verifying, enabling and inspecting dependencies",
            `systemd-analyze verify /etc/systemd/system/metrics-exporter.service
sudo systemctl daemon-reload
sudo systemctl enable --now metrics-exporter.service
systemctl status metrics-exporter.service --no-pager
systemctl list-dependencies --reverse metrics-exporter.service
systemctl show metrics-exporter.service -p Requires -p Wants -p After -p Before
systemd-analyze dot metrics-exporter.service | dot -Tsvg > /tmp/metrics-graph.svg`,
            "verify komutu birimi çalıştırmadan sözdizimi ve bağımlılık hatalarını raporlar. list-dependencies --reverse bu birimi isteyen diğer birimleri gösterir. Son komut Graphviz dot kuruluysa bağımlılık grafiğini SVG olarak üretir; büyük grafiklerde okunması zor olabilir.",
            "The verify command reports syntax and dependency errors without running the unit. list-dependencies --reverse shows other units that require this one. The final command produces an SVG dependency graph if Graphviz dot is installed; large graphs can be hard to read."
          ),
          callout(
            "warn",
            "Döngüsel bağımlılıklar ve gereksiz sıkı ilişkiler",
            "Dependency cycles and overly strict relationships",
            "A, B'den sonra başlamalı ve B de A'dan sonra başlamalıysa systemd bir döngü tespit eder ve birimlerden biri başlamayabilir. systemd-analyze verify ve systemctl list-dependencies bu tür sorunları bulmaya yardımcı olur. Ayrıca her yardımcı servis için Requires kullanmayın; Wants ve After çoğu senaryoda daha güvenlidir.",
            "If A must start after B and B after A, systemd detects a cycle and one of the units may fail to start. systemd-analyze verify and systemctl list-dependencies help find such problems. Also avoid Requires for every helper service; Wants and After are safer in most scenarios."
          )
        ]
      )
      ,
      section(
        "service-types",
        "activity",
        "Service Type, watchdog, restart politikaları ve zaman aşımları",
        "Service Type, watchdog, restart policies and timeouts",
        [
          p(
            `Bir servis biriminin doğru davranması için Type= değerinin uygulamanın nasıl başladığıyla eşleşmesi gerekir. Type=simple, ExecStart hemen çalıştırıldığında servisi başlamış sayar; çoğu uzun ömürlü arka plan süreci için uygundur. Type=exec, süreç başarıyla exec edildikten sonra başlamış sayar ve hatalı yolları daha erken yakalar. Type=oneshot, işini bitirip çıkan komutlar içindir ve RemainAfterExit=yes ile birlikte kullanılabilir. Type=notify, uygulamanın sd_notify ile READY=1 mesajı göndermesini bekler; Type=dbus, D-Bus üzerinden hazır olduğunu bildiren servisler içindir. Type=forking ise eski tarzda arka plana ayrılan süreçler için kullanılır ve genellikle PIDFile= ile birlikte gelir.`,
            `For a service unit to behave correctly, its Type= value must match how the application starts. Type=simple considers the service started as soon as ExecStart is executed; it suits most long-running background processes. Type=exec considers it started after the process is successfully exec'd and catches bad paths earlier. Type=oneshot is for commands that finish and exit and can be combined with RemainAfterExit=yes. Type=notify waits for the application to send READY=1 through sd_notify, while Type=dbus is for services that signal readiness over D-Bus. Type=forking is for legacy processes that fork into the background and usually comes with PIDFile=.`
          ),
          p(
            `Yeniden başlatma politikası da bilinçli seçilmelidir. Restart=on-failure hatalı çıkışlarda, sinyallerle ölümde ve zaman aşımında servisi yeniden başlatır; normal çıkışta başlatmaz. Restart=always her durumda yeniden başlatır, ancak planlı bakım sırasında servisi durdurmak istediğinizde systemctl stop komutu bunu engeller. StartLimitIntervalSec ve StartLimitBurst, sürekli çöken bir servisin sonsuz döngüye girmesini engeller. WatchdogSec yalnızca Type=notify veya uygulamanın sd_notify watchdog mesajı gönderdiği durumlarda anlamlıdır; aksi halde systemd yanlışlıkla servisi sağlıksız sanıp yeniden başlatabilir.`,
            `Restart policy must also be chosen deliberately. Restart=on-failure restarts the service on failed exit, death by signal and timeout; it does not restart on a clean exit. Restart=always restarts in every case, but systemctl stop still prevents restart when you intentionally stop the service for maintenance. StartLimitIntervalSec and StartLimitBurst stop a constantly crashing service from looping forever. WatchdogSec only makes sense with Type=notify or when the application sends sd_notify watchdog messages; otherwise systemd may wrongly consider the service unhealthy and restart it.`
          ),
          table(
            ["Type", "Hazır kabulü", "Tipik kullanım"],
            ["Type", "Readiness", "Typical use"],
            [
              ["simple", "ExecStart başlar başlamaz", "Çoğu daemon ve uzun ömürlü süreç"],
              ["exec", "Süreç exec edildikten sonra", "Yol ve izin hatalarını erken yakalamak"],
              ["oneshot", "Süreç çıkınca", "Yedekleme, migration, kurulum işleri"],
              ["forking", "Ana süreç arka plana ayrılınca", "Eski tarz daemon'lar; PIDFile ile"],
              ["notify", "READY=1 mesajı gelince", "systemd uyumlu servisler ve watchdog"],
              ["dbus", "D-Bus adı alınınca", "D-Bus tabanlı servisler"],
              ["idle", "Diğer işler tamamlanınca", "Çok erken başlamaması gereken işler"]
            ],
            [
              ["simple", "As soon as ExecStart starts", "Most daemons and long-running processes"],
              ["exec", "After the process is exec'd", "Catching path and permission errors early"],
              ["oneshot", "When the process exits", "Backups, migrations, setup jobs"],
              ["forking", "When the main process forks into background", "Legacy daemons; with PIDFile"],
              ["notify", "When READY=1 arrives", "systemd-aware services and watchdogs"],
              ["dbus", "When the D-Bus name is acquired", "D-Bus-based services"],
              ["idle", "After other jobs finish", "Jobs that should not start too early"]
            ]
          ),
          code(
            "Watchdog, yeniden başlatma ve zaman aşımı ayarları",
            "Watchdog, restart and timeout settings",
            `[Unit]
Description=Example queue worker
After=network-online.target
Wants=network-online.target
StartLimitIntervalSec=120s
StartLimitBurst=3

[Service]
Type=notify
NotifyAccess=main
ExecStart=/usr/local/bin/queue-worker --config /etc/queue-worker/config.toml
ExecReload=/bin/kill -HUP $MAINPID
Restart=on-failure
RestartSec=5s
WatchdogSec=30s
TimeoutStartSec=45s
TimeoutStopSec=30s
KillMode=mixed
KillSignal=SIGTERM
FinalKillSignal=SIGKILL
OOMPolicy=stop`,
            "Type=notify kullanan bir uygulama başlangıçta READY=1 göndermezse TimeoutStartSec süresi dolunca başlatma başarısız olur. WatchdogSec, uygulamanın düzenli aralıklarla WATCHDOG=1 göndermesini bekler; göndermezse servis yeniden başlatılır. KillMode=mixed önce yalnızca ana sürece SIGTERM, süre dolarsa tüm cgroup'a SIGKILL gönderir.",
            "If an application using Type=notify does not send READY=1 at startup, the start fails when TimeoutStartSec expires. WatchdogSec expects the application to send WATCHDOG=1 regularly; otherwise the service is restarted. KillMode=mixed first sends SIGTERM only to the main process and sends SIGKILL to the whole cgroup if the timeout expires."
          ),
          code(
            "Geçici birimlerle davranışı test etme",
            "Testing behaviour with transient units",
            `systemd-run --unit=test-worker --property=Type=exec --property=Restart=on-failure /bin/sleep 30
systemctl status test-worker.service --no-pager
systemctl stop test-worker.service
systemd-run --scope --property=MemoryMax=256M --unit=memory-test /usr/bin/python3 -c "data = bytearray(400 * 1024 * 1024)"
journalctl -u test-worker.service -n 30 --no-pager`,
            "systemd-run ile diskte birim dosyası oluşturmadan geçici servis veya scope başlatabilirsiniz. --property seçeneği unit dosyasındaki yönergelerin çoğunu kabul eder. Bu yöntem özellikle kaynak sınırlarını ve hata davranışlarını üretim servisini etkilemeden denemek için kullanışlıdır.",
            "systemd-run lets you start transient services or scopes without creating a unit file on disk. The --property option accepts most unit directives. This method is especially useful for testing resource limits and failure behaviour without affecting a production service."
          ),
          callout(
            "tip",
            "Önce hata senaryolarını düşünün",
            "Think about failure scenarios first",
            "Bir servisin yalnızca çalıştığında değil, çöktüğünde, zaman aşımına uğradığında, bağımlılığı kaybolduğunda ve yanlış yapılandırıldığında ne yapacağını tanımlayın. Restart politikası, StartLimit değerleri ve OnFailure bildirimi bu senaryoların yanıtıdır. Test ederken süreci bilerek öldürün ve systemd'nin beklenen davranışı gösterip göstermediğini gözlemleyin.",
            "Define what a service should do not only when it runs, but when it crashes, times out, loses a dependency or is misconfigured. The restart policy, StartLimit values and OnFailure notification are the answers to those scenarios. During testing, kill the process deliberately and observe whether systemd behaves as expected."
          )
        ]
      ),
      section(
        "cgroups-resources",
        "cpu",
        "cgroup v2, slice, scope ve kaynak sınırları",
        "cgroup v2, slices, scopes and resource limits",
        [
          p(
            `systemd kaynak yönetimini Linux cgroup v2 hiyerarşisi üzerinden yapar. Her servis kendi cgroup'unda çalışır; slice'lar bu cgroup'ları hiyerarşik olarak gruplar, scope'lar ise systemd dışında başlatılan süreç topluluklarını temsil eder. Örneğin system.slice altında servisler, user.slice altında kullanıcı oturumları bulunur. Bir servise CPU, bellek, G/Ç ve görev sayısı sınırı koymak için unit dosyasına veya drop-in'e ilgili yönergeyi eklemek yeterlidir. Bu sınırlar sürecin kendisinin uyumlu olmasına bağlı değildir; çekirdek cgroup denetleyicileri tarafından uygulanır.`,
            `systemd performs resource management through the Linux cgroup v2 hierarchy. Every service runs in its own cgroup; slices group those cgroups hierarchically, while scopes represent groups of processes started outside systemd. For example services live under system.slice and user sessions under user.slice. To impose CPU, memory, I/O and task limits on a service, it is enough to add the relevant directive to its unit file or a drop-in. These limits do not depend on the process cooperating; they are enforced by kernel cgroup controllers.`
          ),
          p(
            `Bellek ayarlarında MemoryHigh yumuşak sınırdır ve süreci sıkıştırmaya başlar; MemoryMax sert sınırdır ve aşılırsa çekirdek OOM davranışı devreye girer. CPUQuota yüzde cinsinden sert bir CPU üst sınırıdır; CPUWeight ise göreli paydır ve sıkışma anında öncelik belirler. IOWeight benzer şekilde göreli G/Ç payıdır; kesin bant genişliği sınırı için IOReadBandwidthMax ve IOWriteBandwidthMax kullanılır. TasksMax süreç ve iş parçacığı sayısını sınırlar; LimitNOFILE ise açık dosya tanıtıcısı sayısını kontrol eder. Bu değerleri üretimde değiştirmeden önce servis altında normal yükü ölçün ve küçük adımlarla deneyin.`,
            `In memory settings MemoryHigh is a soft limit that starts reclaiming the process, while MemoryMax is a hard limit that triggers kernel OOM behaviour when exceeded. CPUQuota is a hard CPU cap expressed as a percentage, whereas CPUWeight is a relative share that sets priority under contention. IOWeight is likewise a relative I/O share; use IOReadBandwidthMax and IOWriteBandwidthMax for absolute bandwidth limits. TasksMax limits the number of processes and threads, and LimitNOFILE controls open file descriptors. Before changing these values in production, measure normal load under the service and tune in small steps.`
          ),
          table(
            ["Yönerge", "Etkisi", "Not"],
            ["Directive", "Effect", "Note"],
            [
              ["CPUQuota", "Sert CPU üst sınırı (%)", "Örneğin 150% bir buçuk çekirdek"],
              ["CPUWeight", "Göreli CPU payı (1-10000)", "Sıkışma anında öncelik"],
              ["AllowedCPUs / CPUAffinity", "Belirli CPU çekirdeklerine bağlama", "NUMA ve gecikme ayarı için"],
              ["MemoryMax", "Sert bellek sınırı", "Aşımında OOM öldürmesi olabilir"],
              ["MemoryHigh", "Yumuşak bellek sınırı", "Önce geri kazanımı tetikler"],
              ["MemorySwapMax", "Takas alanı sınırı", "0 takası kapatır"],
              ["IOWeight", "Göreli G/Ç payı", "1-10000 arası"],
              ["TasksMax", "Süreç/iş parçacığı sayısı", "Fork bombasına karşı korur"],
              ["LimitNOFILE", "Açık dosya sayısı", "Uygulama ihtiyacına göre"],
              ["Slice", "Kaynakları hiyerarşik gruplama", "Aynı ayarlar [Slice] bölümünde"]
            ],
            [
              ["CPUQuota", "Hard CPU cap (%)", "For example 150% means one and a half cores"],
              ["CPUWeight", "Relative CPU share (1-10000)", "Priority under contention"],
              ["AllowedCPUs / CPUAffinity", "Pin to specific CPU cores", "For NUMA and latency tuning"],
              ["MemoryMax", "Hard memory limit", "Exceeding it may trigger OOM kill"],
              ["MemoryHigh", "Soft memory limit", "Triggers reclaim first"],
              ["MemorySwapMax", "Swap limit", "0 disables swap"],
              ["IOWeight", "Relative I/O share", "Between 1 and 10000"],
              ["TasksMax", "Number of processes/threads", "Protects against fork bombs"],
              ["LimitNOFILE", "Open files", "Match application needs"],
              ["Slice", "Hierarchical grouping", "Same settings in a [Slice] section"]
            ]
          ),
          code(
            "Servis ve slice kaynak sınırları",
            "Service and slice resource limits",
            `sudo mkdir -p /etc/systemd/system/myapp.service.d
sudo tee /etc/systemd/system/myapp.service.d/resources.conf >/dev/null <<'EOF'
[Service]
CPUQuota=150%
CPUWeight=200
MemoryMax=1G
MemoryHigh=768M
MemorySwapMax=256M
IOWeight=200
TasksMax=512
LimitNOFILE=65536
Nice=5
EOF
sudo systemctl daemon-reload
systemctl show myapp.service -p CPUQuotaPerSecUSec -p MemoryMax -p MemoryHigh -p TasksMax -p LimitNOFILE`,
            "CPUQuotaPerSecUSec systemd'nin hesapladığı gerçek CPU sınırını gösterir. MemoryMax aşıldığında süreç öldürülebilir; bu nedenle önce MemoryHigh ile yumuşak sınır denemek daha güvenlidir. Drop-in dosyası paket güncellemelerinde korunur ve ana unit dosyasını düzenlemenize gerek kalmaz.",
            "CPUQuotaPerSecUSec shows the effective CPU limit systemd calculates. When MemoryMax is exceeded the process may be killed, so trying MemoryHigh as a soft limit first is safer. The drop-in file survives package updates and avoids editing the main unit file."
          ),
          code(
            "cgroup v2 ve çalışma zamanı kaynaklarını inceleme",
            "Inspecting cgroup v2 and runtime resources",
            `stat -fc %T /sys/fs/cgroup
mount | grep cgroup2
systemd-cgls
systemd-cgtop
systemctl status myapp.service --no-pager
cat /sys/fs/cgroup/system.slice/myapp.service/memory.max
cat /sys/fs/cgroup/system.slice/myapp.service/memory.current
systemd-run --scope --unit=build-job -p MemoryMax=2G -p CPUQuota=200% make -j4`,
            "İlk komut cgroup dosya sisteminin v2 olup olmadığını gösterir. systemd-cgls süreç ağacını cgroup'lara göre listeler, systemd-cgtop anlık kaynak tüketimini gösterir. memory.max ve memory.current dosyaları çekirdeğin uyguladığı sert sınırı ve mevcut kullanımı verir. systemd-run --scope geçici bir işi sınırlar içinde çalıştırır.",
            "The first command shows whether the cgroup filesystem is v2. systemd-cgls lists the process tree by cgroup and systemd-cgtop shows live resource usage. The memory.max and memory.current files expose the hard limit the kernel enforces and current usage. systemd-run --scope runs a temporary job within limits."
          ),
          callout(
            "warn",
            "Bellek sınırı test edilmeden üretime konmamalı",
            "A memory limit should not go to production untested",
            "Çok düşük MemoryMax değeri servisin OOM ile öldürülmesine, MemoryHigh değeri ise sürekli geri kazanım ve yavaşlamaya yol açar. Önce gözlem yapın, MemoryHigh ile başlayın ve MemoryMax değerini yalnızca ölçülmüş en yüksek kullanımın üzerine koyun. Kritik servislerde systemd-oomd ve çekirdek OOM günlüklerini izleyin.",
            "A MemoryMax value that is too low causes the service to be OOM-killed, while MemoryHigh that is too low causes constant reclaim and slowdown. Observe first, start with MemoryHigh and set MemoryMax only above the measured peak usage. On critical services monitor systemd-oomd and kernel OOM logs."
          )
        ]
      ),
      section(
        "hardening",
        "shield-check",
        "systemd sandboxing ve servis sertleştirme",
        "systemd sandboxing and service hardening",
        [
          p(
            `systemd, bir servisin erişebileceği dosya sistemi, ağ, aygıt, sistem çağrısı ve yetenekleri sınırlamak için çok sayıda güvenlik yönergesi sunar. Bu yönergelerin çoğu Linux çekirdeğinin ad alanları, seccomp filtreleri ve yetenek mekanizmaları üzerine kuruludur. Amaç en az yetki ilkesini uygulamaktır: bir servis yalnızca gerçekten ihtiyaç duyduğu kaynaklara erişmeli, geri kalan her şey reddedilmelidir. Ancak bu ayarlar uygulamayı bozabilir; her yönergeyi ekledikten sonra servisi test etmek ve günlükleri izlemek gerekir.`,
            `systemd offers many security directives to restrict the filesystem, network, devices, system calls and capabilities available to a service. Most of these directives are built on Linux kernel namespaces, seccomp filters and the capability mechanism. The goal is least privilege: a service should access only the resources it truly needs and everything else should be denied. These settings can break applications, however; test the service and watch the logs after adding each directive.`
          ),
          p(
            `Sık kullanılan temel korumalar arasında NoNewPrivileges, ProtectSystem=strict, ProtectHome, PrivateTmp, PrivateDevices, ProtectKernelTunables, ProtectKernelModules, ProtectControlGroups ve RestrictAddressFamilies bulunur. DynamicUser ile servis için geçici bir kullanıcı oluşturulur ve StateDirectory, LogsDirectory, CacheDirectory, RuntimeDirectory dizinleri otomatik olarak bu kullanıcıya tahsis edilir. SystemCallFilter=@system-service yaygın servisler için güvenli bir sistem çağrısı kümesi sağlar; ancak veritabanı, derleyici veya oyun sunucusu gibi sıra dışı uygulamalarda ek çağrılar gerekebilir.`,
            `Common basic protections include NoNewPrivileges, ProtectSystem=strict, ProtectHome, PrivateTmp, PrivateDevices, ProtectKernelTunables, ProtectKernelModules, ProtectControlGroups and RestrictAddressFamilies. DynamicUser creates a temporary user for the service, while StateDirectory, LogsDirectory, CacheDirectory and RuntimeDirectory automatically allocate directories to that user. SystemCallFilter=@system-service provides a safe set of system calls for common services, though unusual applications such as databases, compilers or game servers may need additional calls.`
          ),
          table(
            ["Yönerge", "Sağladığı koruma", "Uyumluluk notu"],
            ["Directive", "Protection", "Compatibility note"],
            [
              ["NoNewPrivileges", "Setuid ikili dosyalarla yetki yükselmeyi engeller", "Çoğu servisle uyumlu"],
              ["ProtectSystem=strict", "Dosya sisteminin neredeyse tamamını salt okunur yapar", "ReadWritePaths gerekir"],
              ["ProtectHome", "Ev dizinlerini erişilemez veya salt okunur yapar", "Ev dizininden veri okuyan uygulamaları bozabilir"],
              ["PrivateTmp", "Özel geçici dizin ve ad alanı verir", "Paylaşılan /tmp'ye güvenen uygulamalarda dikkat"],
              ["PrivateDevices", "Donanım aygıtlarına erişimi kısıtlar", "GPU, USB veya ses gerektiren servislerde kapatın"],
              ["RestrictAddressFamilies", "Ağ adresi ailelerini sınırlar", "Kullanılan aileleri açıkça listeleyin"],
              ["DynamicUser", "Geçici kullanıcı ve otomatik dizin tahsisi", "Kalıcı kimlik gerektiren uygulamalarda dikkat"],
              ["SystemCallFilter", "Sistem çağrılarını seccomp ile sınırlar", "Uygulama çağrılarını test edin"],
              ["CapabilityBoundingSet", "Kalan yetenekleri kısıtlar", "Boş bırakmak tüm yetenekleri kaldırır"],
              ["MemoryDenyWriteExecute", "Yazılabilir ve çalıştırılabilir belleği engeller", "JIT derleyicileri ve bazı dillerle uyumsuz"]
            ],
            [
              ["NoNewPrivileges", "Prevents privilege gain via setuid binaries", "Compatible with most services"],
              ["ProtectSystem=strict", "Makes almost the whole filesystem read-only", "Requires ReadWritePaths"],
              ["ProtectHome", "Makes home directories inaccessible or read-only", "May break apps reading data from home"],
              ["PrivateTmp", "Provides a private temporary directory and namespace", "Watch out for apps relying on shared /tmp"],
              ["PrivateDevices", "Restricts access to hardware devices", "Disable for services needing GPU, USB or sound"],
              ["RestrictAddressFamilies", "Limits network address families", "Explicitly list the families used"],
              ["DynamicUser", "Temporary user and automatic directory allocation", "Watch out for apps needing a persistent identity"],
              ["SystemCallFilter", "Restricts system calls with seccomp", "Test the application's calls"],
              ["CapabilityBoundingSet", "Limits remaining capabilities", "Empty removes all capabilities"],
              ["MemoryDenyWriteExecute", "Blocks writable and executable memory", "Incompatible with JIT compilers and some runtimes"]
            ]
          ),
          code(
            "Sertleştirilmiş servis örneği",
            "Hardened service example",
            `[Service]
DynamicUser=yes
StateDirectory=myapp
LogsDirectory=myapp
CacheDirectory=myapp
RuntimeDirectory=myapp
NoNewPrivileges=yes
ProtectSystem=strict
ProtectHome=yes
PrivateTmp=yes
PrivateDevices=yes
ProtectKernelTunables=yes
ProtectKernelModules=yes
ProtectKernelLogs=yes
ProtectControlGroups=yes
ProtectClock=yes
ProtectHostname=yes
RestrictAddressFamilies=AF_UNIX AF_INET AF_INET6
RestrictNamespaces=yes
RestrictRealtime=yes
RestrictSUIDSGID=yes
LockPersonality=yes
MemoryDenyWriteExecute=yes
SystemCallArchitectures=native
SystemCallFilter=@system-service
SystemCallErrorNumber=EPERM
CapabilityBoundingSet=
AmbientCapabilities=
ReadWritePaths=/var/lib/myapp
UMask=0027`,
            "Bu örnek bir HTTP API veya arka plan işçisi için başlangıç noktasıdır. ProtectSystem=strict ile yazılabilir alanlar yalnızca ReadWritePaths ve StateDirectory gibi açıkça izin verilen yerlerdir. Uygulama 80 veya 443 gibi ayrıcalıklı port kullanacaksa AmbientCapabilities=CAP_NET_BIND_SERVICE ekleyin. Her değişikliği önce test ortamında doğrulayın.",
            "This example is a starting point for an HTTP API or background worker. With ProtectSystem=strict the only writable locations are those explicitly allowed by ReadWritePaths and directories such as StateDirectory. If the app uses a privileged port such as 80 or 443, add AmbientCapabilities=CAP_NET_BIND_SERVICE. Verify every change in a test environment first."
          ),
          code(
            "Güvenlik puanını ölçme ve doğrulama",
            "Measuring and verifying the security score",
            `systemd-analyze security myapp.service
systemd-analyze security --offline=yes /etc/systemd/system/myapp.service
systemctl show myapp.service -p NoNewPrivileges -p ProtectSystem -p PrivateTmp -p DynamicUser -p SystemCallFilter
journalctl -u myapp.service -b --no-pager | tail -n 50
systemctl status myapp.service --no-pager`,
            "systemd-analyze security servisin açık kalan yönergelerini ve 0-10 arası bir risk puanı gösterir. --offline=yes seçeneği çalışmayan bir unit dosyasını analiz eder. Puan tek başına amaç değildir; uygulamanın gerçekten ihtiyaç duyduğu erişimleri kapatmadan riski azaltmak önemlidir. Değişiklik sonrası günlüklerde EPERM veya permission denied hataları arayın.",
            "systemd-analyze security shows which directives remain open for the service and a risk score from 0 to 10. The --offline=yes option analyses a unit file that is not running. The score is not a goal by itself; reducing risk without removing access the application truly needs matters more. After a change look for EPERM or permission denied errors in the logs."
          ),
          callout(
            "warn",
            "Sertleştirmeyi kademeli ve geri alınabilir yapın",
            "Harden gradually and reversibly",
            "Tüm güvenlik yönergelerini tek seferde açmak, servisi sessizce bozabilir. Önce DynamicUser ve dizin tahsislerini, sonra dosya sistemi korumalarını, ardından sistem çağrısı filtresini test edin. Her adımda drop-in dosyalarını sürüm kontrolünde tutun ve geri dönüş planınız olsun. Üretimde güvenlik puanını düşürmek uğruna çalışan bir servisi riske atmayın.",
            "Enabling every security directive at once can silently break a service. Test DynamicUser and directory allocation first, then filesystem protections, then the system call filter. Keep drop-in files in version control at every step and have a rollback plan. Do not risk a working production service merely to lower a security score."
          )
        ]
      ),
      section(
        "journald",
        "file-text",
        "journald, günlük yönetimi ve merkezî kayıt",
        "journald, log management and centralised logging",
        [
          p(
            `systemd-journald, çekirdek mesajlarını, servis çıktılarını ve syslog girdilerini yapılandırılmış biçimde toplar. journalctl ile bu kayıtları zaman, birim, öncelik, önyükleme kimliği, PID ve alan bazında filtreleyebilirsiniz. Varsayılan olarak günlükler /run/log/journal altında geçici tutulur; kalıcı olmasını istiyorsanız /var/log/journal dizinini oluşturup Storage=persistent ayarını yapmalısınız. Günlükler hassas bilgiler içerebilir; bu nedenle dosya izinlerini ve kimlerin okuyabildiğini kontrol edin.`,
            `systemd-journald collects kernel messages, service output and syslog entries in a structured form. With journalctl you can filter these records by time, unit, priority, boot ID, PID and field. By default logs are kept temporarily under /run/log/journal; make them persistent by creating /var/log/journal and setting Storage=persistent. Logs can contain sensitive information, so review file permissions and who can read them.`
          ),
          p(
            `Üretim sunucularında disk dolmasını önlemek için SystemMaxUse, RuntimeMaxUse ve MaxRetentionSec gibi sınırlar koyun. RateLimitIntervalSec ve RateLimitBurst, saniyede binlerce satır üreten hatalı bir servisin journald'yi boğmasını engeller. Merkezî günlük toplamak istiyorsanız systemd-journal-upload veya rsyslog, Vector, Fluent Bit gibi araçlarla günlükleri başka bir sunucuya aktarabilirsiniz; ancak bu durumda aktarımın şifreli ve kimlik doğrulamalı olması gerekir.`,
            `On production servers set limits such as SystemMaxUse, RuntimeMaxUse and MaxRetentionSec to prevent the disk from filling. RateLimitIntervalSec and RateLimitBurst stop a faulty service emitting thousands of lines per second from overwhelming journald. If you need centralised logs, forward them to another server using systemd-journal-upload or tools such as rsyslog, Vector or Fluent Bit; in that case the transport must be encrypted and authenticated.`
          ),
          code(
            "journalctl ile hedefli sorgular",
            "Targeted queries with journalctl",
            `journalctl -b -p warning --no-pager
journalctl -u myapp.service --since "1 hour ago" -f
journalctl -b -k -o short-precise
journalctl -u myapp.service -p err --no-pager
journalctl _PID=1234
journalctl --disk-usage
sudo journalctl --vacuum-size=500M
sudo journalctl --verify`,
            "p warning yalnızca uyarı ve üstü öncelikli kayıtları getirir. _PID=1234 belirli bir sürecin tüm günlüklerini gösterir. --disk-usage mevcut boyutu raporlar, --vacuum-size eski kayıtları belirtilen boyuta inene kadar siler. --verify günlük dosyalarının bütünlüğünü kontrol eder.",
            "p warning returns only records at warning priority and above. _PID=1234 shows all logs for a specific process. --disk-usage reports current size and --vacuum-size deletes old records until the specified size is reached. --verify checks the integrity of journal files."
          ),
          code(
            "journald kalıcılık ve sınır ayarları",
            "journald persistence and limit settings",
            `sudo mkdir -p /var/log/journal
sudo tee /etc/systemd/journald.conf.d/limits.conf >/dev/null <<'EOF'
[Journal]
Storage=persistent
Compress=yes
SystemMaxUse=1G
RuntimeMaxUse=256M
MaxRetentionSec=2week
RateLimitIntervalSec=30s
RateLimitBurst=10000
ForwardToSyslog=no
EOF
sudo systemctl restart systemd-journald
journalctl --disk-usage
systemctl is-active systemd-journald`,
            "Storage=persistent günlükleri /var/log/journal altında saklar. SystemMaxUse kalıcı günlükler için üst sınırdır; RuntimeMaxUse yalnızca /run altındaki geçici kopyayı sınırlar. ForwardToSyslog=no syslog'a ayrıca kopyalama yükünü kaldırır; rsyslog kullanıyorsanız bu değeri ihtiyacınıza göre değiştirin.",
            "Storage=persistent stores logs under /var/log/journal. SystemMaxUse is the upper bound for persistent logs, while RuntimeMaxUse limits only the temporary copy under /run. ForwardToSyslog=no removes the extra cost of copying to syslog; change this value if you use rsyslog."
          ),
          table(
            ["Ayar", "Görevi", "Öneri"],
            ["Setting", "Purpose", "Recommendation"],
            [
              ["Storage", "Günlüklerin nerede tutulacağı", "Sunucuda persistent, gömülü sistemde volatile"],
              ["SystemMaxUse", "Kalıcı günlük üst sınırı", "Disk boyutuna göre 500M-2G arası"],
              ["MaxRetentionSec", "En eski kayıtların saklanma süresi", "Uyumluluk gereksinimine göre"],
              ["RateLimitIntervalSec", "Hız sınırı penceresi", "Varsayılan 30 saniye çoğu servis için uygun"],
              ["RateLimitBurst", "Pencere başına en fazla kayıt", "Gürültülü servislerde artırın"],
              ["ForwardToSyslog", "Syslog'a kopyalama", "Yalnızca syslog altyapısı varsa açın"],
              ["Compress", "Kayıtları sıkıştırma", "Açık kalması disk tasarrufu sağlar"]
            ],
            [
              ["Storage", "Where logs are kept", "persistent on servers, volatile on embedded systems"],
              ["SystemMaxUse", "Persistent log cap", "Between 500M and 2G depending on disk"],
              ["MaxRetentionSec", "Age limit for old records", "Based on compliance requirements"],
              ["RateLimitIntervalSec", "Rate limit window", "Default 30 seconds suits most services"],
              ["RateLimitBurst", "Maximum records per window", "Increase for noisy services"],
              ["ForwardToSyslog", "Copy to syslog", "Enable only if syslog infrastructure exists"],
              ["Compress", "Compress records", "Leaving it on saves disk space"]
            ]
          ),
          callout(
            "warn",
            "Günlükler hassas veri içerebilir",
            "Logs may contain sensitive data",
            "Uygulama günlükleri parola, oturum belirteci, kişisel veri veya iç adresler içerebilir. journalctl çıktısını paylaşmadan önce hassas alanları maskeleyin. Sunucuda journal dosyalarının yalnızca yetkili kullanıcılar tarafından okunabildiğinden emin olun; uzak günlük toplama yapıyorsanız taşıma katmanında TLS kullanın.",
            "Application logs may contain passwords, session tokens, personal data or internal addresses. Redact sensitive fields before sharing journalctl output. On servers ensure journal files are readable only by authorised users; if you forward logs remotely, use TLS on the transport."
          )
        ]
      )
      ,
      section(
        "timers",
        "calendar",
        "systemd timer'ları: cron'dan ileri seviye zamanlama",
        "systemd timers: advanced scheduling beyond cron",
        [
          p(
            `systemd timer'ları, bir servisi belirli bir takvime veya göreli süreye göre tetikler. Her timer genellikle aynı adı taşıyan bir .service birimini çalıştırır; bu nedenle zamanlama ile iş mantığı ayrı dosyalarda tutulur. Timer'lar cron'a göre daha zengin zamanlama ifadeleri, günlük entegrasyonu, bağımlılık yönetimi, rastgele gecikme ve kaçırılan çalıştırmaları telafi etme gibi özellikler sunar. Ancak systemd timer'ları yalnızca systemd çalışan sistemlerde kullanılabilir; kaçırılan çalıştırmaları telafi etmek için Persistent=true gerekir.`,
            `systemd timers trigger a service according to a calendar schedule or a relative duration. Each timer usually activates a .service unit with the same name, so scheduling and task logic live in separate files. Compared with cron, timers offer richer time expressions, journal integration, dependency management, randomised delay and catching up on missed runs. systemd timers only work on systems running systemd; use Persistent=true to catch up on missed runs.`
          ),
          p(
            `Takvim ifadeleri OnCalendar ile yazılır ve systemd-analyze calendar komutuyla önceden doğrulanabilir. Göreli zamanlayıcılar OnBootSec, OnStartupSec, OnActiveSec, OnUnitActiveSec ve OnUnitInactiveSec ile kurulur. AccuracySec, zamanlayıcının ne kadar erken çalışabileceğini belirler; varsayılan bir dakikadır. RandomizedDelaySec aynı anda çalışacak çok sayıda işi dağıtmak için kullanılır. WakeSystem yalnızca destekleyen donanımlarda sistemi uyandırabilir ve dizüstü bilgisayarlarda pil tüketimini artırabilir.`,
            `Calendar expressions are written with OnCalendar and can be validated in advance with the systemd-analyze calendar command. Relative timers use OnBootSec, OnStartupSec, OnActiveSec, OnUnitActiveSec and OnUnitInactiveSec. AccuracySec defines how early the timer may fire; it defaults to one minute. RandomizedDelaySec spreads out many jobs that would otherwise run simultaneously. WakeSystem can wake the machine only on supported hardware and may increase battery use on laptops.`
          ),
          table(
            ["Ayar", "Tür", "Açıklama"],
            ["Setting", "Type", "Description"],
            [
              ["OnCalendar", "Takvim", "Gerçek zamanlı tarih ve saat; saat dilimi eklenebilir"],
              ["OnBootSec", "Göreli", "Sistem açıldıktan sonraki süre"],
              ["OnUnitActiveSec", "Göreli", "İlgili birim son çalıştıktan sonraki süre"],
              ["OnUnitInactiveSec", "Göreli", "İlgili birim son durduktan sonraki süre"],
              ["Persistent", "Telafi", "Sistem kapalıyken kaçırılan çalıştırmayı başlatır"],
              ["AccuracySec", "Hassasiyet", "Zamanlama esnekliği; küçük değer daha fazla uyanma"],
              ["RandomizedDelaySec", "Dağıtma", "Rastgele gecikme ekler"],
              ["WakeSystem", "Donanım", "Destekleniyorsa askıdaki sistemi uyandırır"],
              ["Unit", "Eşleme", "Varsayılan aynı adlı .service yerine hedef birim"]
            ],
            [
              ["OnCalendar", "Calendar", "Wall-clock date and time; a time zone may be appended"],
              ["OnBootSec", "Relative", "Time after system boot"],
              ["OnUnitActiveSec", "Relative", "Time after the related unit last ran"],
              ["OnUnitInactiveSec", "Relative", "Time after the related unit last stopped"],
              ["Persistent", "Catch-up", "Runs a missed job after the system was off"],
              ["AccuracySec", "Accuracy", "Timing flexibility; smaller values cause more wakeups"],
              ["RandomizedDelaySec", "Spreading", "Adds a random delay"],
              ["WakeSystem", "Hardware", "Wakes a suspended machine if supported"],
              ["Unit", "Mapping", "Target unit other than the same-named .service"]
            ]
          ),
          code(
            "Gece yedekleme servisi ve timer'ı",
            "Nightly backup service and timer",
            `[Unit]
Description=Nightly database backup

[Service]
Type=oneshot
User=backup
Group=backup
ExecStart=/usr/local/bin/backup-database --target /var/backups/db
Nice=10
IOSchedulingClass=idle`,
            "Bu birim tek seferlik bir iş çalıştırır ve sonuçla birlikte çıkar. Type=oneshot kullanıldığında timer'ın aynı işi üst üste başlatması engellenir. Uzun süren yedeklerde TimeoutStartSec değerini işin süresine göre artırmayı unutmayın; aksi halde systemd işi zaman aşımıyla sonlandırır.",
            "This unit runs a one-off job and exits with its result. With Type=oneshot, overlapping runs of the same job are prevented. For long backups remember to raise TimeoutStartSec to match the job duration; otherwise systemd terminates it on timeout."
          ),
          code(
            "Karşılık gelen timer birimi",
            "The matching timer unit",
            `[Unit]
Description=Run database backup every night

[Timer]
OnCalendar=*-*-* 02:30:00
RandomizedDelaySec=10m
Persistent=true
AccuracySec=1m
Unit=db-backup.service

[Install]
WantedBy=timers.target`,
            "Timer'ı etkinleştirmek için systemctl enable --now db-backup.timer komutunu kullanın; servisi ayrıca etkinleştirmeniz gerekmez. Timer birimini devre dışı bırakmak servisin etkinlik durumunu değiştirmez. Saat dilimi belirtmek için OnCalendar değerinin sonuna örneğin Europe/Istanbul ekleyebilirsiniz.",
            "Enable the timer with systemctl enable --now db-backup.timer; you do not need to enable the service separately. Disabling the timer does not change whether the service is enabled. To specify a time zone, append it to OnCalendar, for example Europe/Istanbul."
          ),
          code(
            "Takvim ifadelerini doğrulama ve timer'ları izleme",
            "Validating calendar expressions and monitoring timers",
            `systemd-analyze calendar "*-*-* 02:30:00"
systemd-analyze calendar "Mon..Fri *-*-* 09:00:00"
systemd-analyze calendar "hourly"
systemctl list-timers --all --no-pager
systemctl status db-backup.timer --no-pager
journalctl -u db-backup.service -n 30 --no-pager
systemd-run --on-calendar="*-*-* 03:00:00" --unit=transient-backup /usr/local/bin/backup-database`,
            "systemd-analyze calendar bir ifadenin hangi sonraki çalıştırma zamanlarını üreteceğini gösterir. list-timers bir sonraki ve son çalıştırma zamanlarını listeler. systemd-run --on-calendar geçici bir timer oluşturur ve test için idealdir. Çalıştırma sonuçlarını görmek için her zaman ilgili .service biriminin günlüklerine bakın.",
            "systemd-analyze calendar shows the next run times an expression produces. list-timers lists the next and last trigger times. systemd-run --on-calendar creates a transient timer and is ideal for testing. Always inspect the logs of the related .service unit to see run results."
          ),
          callout(
            "tip",
            "Timer'ı değil, işi önce elle test edin",
            "Test the job manually before the timer",
            "Timer'ı etkinleştirmeden önce ilgili servisi systemctl start ile bir kez çalıştırın ve günlükleri inceleyin. Yanlış çalışan bir yedekleme veya temizlik işini gece boyunca tekrarlatmak veri kaybına yol açabilir. Persistent=true kullanan işlerde saat dilimi ve yaz saati geçişlerini de düşünün.",
            "Before enabling the timer, run the related service once with systemctl start and review the logs. Repeating a faulty backup or cleanup job all night can cause data loss. For jobs using Persistent=true also consider time zones and daylight saving transitions."
          )
        ]
      ),
      section(
        "socket-path-mount",
        "network",
        "Socket activation, .path, .mount, .automount ve diğer unit türleri",
        "Socket activation, .path, .mount, .automount and other unit types",
        [
          p(
            `systemd yalnızca servisleri değil, birçok farklı kaynağı da birim olarak yönetir. .socket birimleri bir bağlantı noktasını dinler ve ilk bağlantı geldiğinde ilgili servisi başlatır; buna socket activation denir. Bu yaklaşım servisi talep gelene kadar uyandırmadığı için kaynak tasarrufu sağlar ve yeniden başlatma sırasında bağlantıların kaybolmasını azaltır. .path birimleri dosya veya dizin değişikliklerini izler, .mount ve .automount diskleri bağlar, .swap takas alanını yönetir, .target ise diğer birimleri gruplayan hedefleri temsil eder.`,
            `systemd manages not only services but many kinds of resources as units. .socket units listen on an endpoint and start the related service when the first connection arrives; this is called socket activation. The approach saves resources by not waking a service until demand arrives and reduces lost connections during restarts. .path units watch file or directory changes, .mount and .automount attach disks, .swap manages swap space and .target represents goals that group other units.`
          ),
          p(
            `Socket activation'da Accept=no varsayılandır ve dinleme soketi doğrudan servise devredilir; uygulamanın bu soketi kullanabilmesi gerekir. Accept=yes ise her bağlantı için ayrı bir servis örneği başlatır ve genellikle şablon birim (örneğin example-api@.service) ile kullanılır. .mount birimleri çoğu zaman fstab üzerinden systemd-fstab-generator tarafından otomatik üretilir; elle mount birimi yazmak yerine /etc/fstab'a x-systemd.automount, x-systemd.device-timeout gibi seçenekler eklemek daha bakımı kolaydır.`,
            `In socket activation Accept=no is the default and the listening socket is passed directly to the service; the application must be able to use it. Accept=yes starts a separate service instance for each connection and is usually paired with a template unit such as example-api@.service. .mount units are often generated automatically from fstab by systemd-fstab-generator; instead of writing a mount unit by hand, adding options such as x-systemd.automount or x-systemd.device-timeout to /etc/fstab is easier to maintain.`
          ),
          table(
            ["Unit türü", "Ne yönetir?", "Tipik kullanım"],
            ["Unit type", "What it manages", "Typical use"],
            [
              ["service", "Uzun veya kısa ömürlü süreç", "Uygulama, işçi, yedekleme işi"],
              ["socket", "Dinleme soketi", "Talep üzerine servis başlatma"],
              ["timer", "Zamanlama", "Periyodik işler, gecikmeli görevler"],
              ["path", "Dosya sistemi değişiklikleri", "Gelen klasörü izleme"],
              ["mount / automount", "Dosya sistemi bağlama", "Diskler, ağ paylaşımları"],
              ["swap", "Takas alanı", "Takas dosyası veya bölümü"],
              ["target", "Birim grubu", "multi-user, graphical, rescue, emergency"],
              ["slice / scope", "cgroup grubu", "Kaynak sınırları ve süreç grupları"],
              ["device", "Çekirdek aygıtı", "Donanım olayları ve bağımlılıklar"]
            ],
            [
              ["service", "Long- or short-lived process", "Application, worker, backup job"],
              ["socket", "Listening socket", "Starting a service on demand"],
              ["timer", "Scheduling", "Periodic jobs, delayed tasks"],
              ["path", "Filesystem changes", "Watching an incoming directory"],
              ["mount / automount", "Filesystem attachment", "Disks, network shares"],
              ["swap", "Swap area", "Swap file or partition"],
              ["target", "Group of units", "multi-user, graphical, rescue, emergency"],
              ["slice / scope", "cgroup group", "Resource limits and process groups"],
              ["device", "Kernel device", "Hardware events and dependencies"]
            ]
          ),
          code(
            "Socket activation örneği",
            "Socket activation example",
            `sudo tee /etc/systemd/system/example-api.socket >/dev/null <<'EOF'
[Unit]
Description=Example API socket

[Socket]
ListenStream=127.0.0.1:8080
Accept=no
Backlog=128
SocketMode=0660
SocketUser=www-data
SocketGroup=www-data

[Install]
WantedBy=sockets.target
EOF`,
            "Yukarıdaki içerik /etc/systemd/system/example-api.socket dosyasına yazılır. Accept=no kullanıldığında p8080 soketi servise devredilir; servis aynı bağlantıyı kabul eder. Accept=yes kullanacaksanız her bağlantı için örnek başlatan şablon birim yazın. Soketi test etmek için systemctl start example-api.socket komutundan sonra curl http://127.0.0.1:8080/ çalıştırın.",
            "The content above goes into /etc/systemd/system/example-api.socket. With Accept=no the port 8080 socket is passed to the service, which accepts connections on it. If you use Accept=yes, write a template unit that starts an instance per connection. To test the socket, run systemctl start example-api.socket and then curl http://127.0.0.1:8080/."
          ),
          code(
            "Socket'e bağlı servis birimi",
            "Service unit attached to the socket",
            `[Unit]
Description=Example API service
Requires=example-api.socket
After=example-api.socket

[Service]
Type=simple
ExecStart=/usr/local/bin/example-api --listen-fd 3
StandardOutput=journal
Restart=on-failure
RestartSec=2s

[Install]
WantedBy=multi-user.target`,
            "Socket activation kullanan servislerde [Install] bölümü çoğu zaman gerekmez; servisi socket başlatır. Uygulama kendisine devredilen dinleme soketini kullanmalıdır; soketi kendisi yeniden oluşturmaya çalışırsa port çakışması olur. Uygulamanız socket activation desteklemiyorsa Accept=yes ve inetd benzeri sarmalayıcı gerekebilir.",
            "Services using socket activation often do not need an [Install] section; the socket starts them. The application must use the listening socket passed to it; if it tries to create the socket itself a port conflict occurs. If your application does not support socket activation you may need Accept=yes and an inetd-like wrapper."
          ),
          code(
            "Path, mount ve automount birimleri",
            "Path, mount and automount units",
            `sudo tee /etc/systemd/system/import-watch.path >/dev/null <<'EOF'
[Unit]
Description=Watch incoming directory

[Path]
PathChanged=/srv/incoming
PathExistsGlob=/srv/incoming/*.csv
Unit=import-data.service

[Install]
WantedBy=paths.target
EOF
sudo tee /etc/systemd/system/mnt-data.mount >/dev/null <<'EOF'
[Unit]
Description=Data volume
Before=local-fs.target

[Mount]
What=/dev/disk/by-uuid/<UUID>
Where=/mnt/data
Type=ext4
Options=noatime,nosuid,nodev

[Install]
WantedBy=local-fs.target
EOF
sudo tee /etc/systemd/system/mnt-data.automount >/dev/null <<'EOF'
[Unit]
Description=Automount data volume

[Automount]
Where=/mnt/data
TimeoutIdleSec=10min

[Install]
WantedBy=local-fs.target
EOF`,
            "Bu üç örnek ayrı dosyalara yazılır: import-watch.path, mnt-data.mount ve mnt-data.automount. Mount biriminin adı bağlama noktasından türetilir; /mnt/data için mnt-data.mount olur. Yolları değiştirirken birim adını da güncelleyin. Aynı bağlama noktası için hem mount hem automount birimi tanımlamak yaygın bir kalıptır.",
            "These three examples go into separate files: import-watch.path, mnt-data.mount and mnt-data.automount. A mount unit's name is derived from its mount point; /mnt/data becomes mnt-data.mount. Update the unit name when you change paths. Defining both a mount and an automount unit for the same mount point is a common pattern."
          ),
          callout(
            "info",
            "Hangi birim türünü ne zaman kullanmalı?",
            "When to use which unit type",
            "Periyodik bir iş için .timer, bir bağlantı noktasını talep üzerine açmak için .socket, gelen dosyaları işlemek için .path, diskleri bağlamak için .mount/.automount kullanın. .target birimleri tek başına iş yapmaz; diğer birimleri gruplayarak önyükleme hedeflerini tanımlar. Gereksiz karmaşık birim grafikleri kurmak yerine en küçük ve anlaşılır unit türünü seçin.",
            "Use .timer for periodic jobs, .socket to expose an endpoint on demand, .path to process incoming files and .mount/.automount to attach disks. .target units do not perform work themselves; they group other units to define boot goals. Choose the smallest, clearest unit type instead of building unnecessarily complex unit graphs."
          )
        ]
      ),
      section(
        "user-units",
        "users",
        "Kullanıcı birimleri, lingering ve ortam değişkenleri",
        "User units, lingering and environment variables",
        [
          p(
            `systemd yalnızca sistem düzeyinde değil, her kullanıcı oturumu için ayrı bir kullanıcı yöneticisi de çalıştırır. Kullanıcı birimleri ~/.config/systemd/user ve /usr/lib/systemd/user altında bulunur; systemctl --user komutuyla yönetilir. Bu birimler kullanıcı çıkış yaptığında genellikle durur. Kullanıcı oturumu açmasa bile birimlerin çalışmaya devam etmesini istiyorsanız loginctl enable-linger komutuyla lingering'i açmanız gerekir. Bu özellik arka plan senkronizasyonu, kişisel zamanlayıcılar ve kullanıcı düzeyindeki servisler için kullanışlıdır.`,
            `systemd runs a separate user manager for each user session as well as the system manager. User units live under ~/.config/systemd/user and /usr/lib/systemd/user and are managed with systemctl --user. These units normally stop when the user logs out. If you want units to keep running without an active login session, enable lingering with loginctl enable-linger. This is useful for background synchronisation, personal timers and user-level services.`
          ),
          p(
            `Ortam değişkenleri üç kaynaktan gelebilir: unit dosyasındaki Environment, EnvironmentFile ile okunan dosya ve kullanıcı yöneticisinin ortamı. systemctl set-environment sistem genelinde veya --user ile kullanıcı yöneticisinde değişken tanımlar; ancak bu değişiklik kalıcı değildir ve oturum yeniden başladığında kaybolur. Kalıcı ayarlar için Environment= veya EnvironmentFile= kullanın. Hassas bilgileri unit dosyasına yazmak yerine yalnızca sahibinin okuyabildiği bir EnvironmentFile dosyasında tutun. Kullanıcı birimlerinde %h ev dizinini, %u kullanıcı adını, %U kullanıcı kimliğini temsil eder.`,
            `Environment variables can come from three sources: Environment in the unit file, a file read through EnvironmentFile and the user manager's environment. systemctl set-environment defines variables in the system manager or, with --user, in the user manager; these changes are not persistent and disappear when the manager restarts. Use Environment= or EnvironmentFile= for permanent settings. Instead of writing secrets in the unit file, keep them in an EnvironmentFile readable only by its owner. In user units %h expands to the home directory, %u to the user name and %U to the user ID.`
          ),
          table(
            ["Özellik", "Sistem birimi", "Kullanıcı birimi"],
            ["Feature", "System unit", "User unit"],
            [
              ["Dizin", "/etc/systemd/system", "~/.config/systemd/user"],
              ["Komut", "systemctl", "systemctl --user"],
              ["Çalışma süresi", "Sistem açık olduğu sürece", "Oturum açıkken; linger ile sürekli"],
              ["Hedef", "multi-user.target", "default.target"],
              ["Günlük", "journalctl -u", "journalctl --user -u"],
              ["Ayrıcalık", "root veya polkit", "Kullanıcının kendi yetkileri"],
              ["Kaynak sınırı", "Sistem yöneticisi tarafından", "Kullanıcı yöneticisi içinde sınırlı"]
            ],
            [
              ["Directory", "/etc/systemd/system", "~/.config/systemd/user"],
              ["Command", "systemctl", "systemctl --user"],
              ["Lifetime", "While the system is up", "While logged in; persistent with linger"],
              ["Target", "multi-user.target", "default.target"],
              ["Logs", "journalctl -u", "journalctl --user -u"],
              ["Privilege", "root or polkit", "The user's own privileges"],
              ["Resource limits", "By the system manager", "Within the user manager's limits"]
            ]
          ),
          code(
            "Kullanıcı servisi örneği",
            "User service example",
            `[Unit]
Description=User sync agent
After=network-online.target
Wants=network-online.target

[Service]
Type=simple
ExecStart=%h/.local/bin/sync-agent
Restart=on-failure
RestartSec=10s
EnvironmentFile=-%h/.config/sync-agent/env
StandardOutput=journal

[Install]
WantedBy=default.target`,
            "Bu dosya ~/.config/systemd/user/sync-agent.service olarak kaydedilir. %h kullanıcının ev dizinini genişletir; böylece dosya birden fazla kullanıcı için aynı içerikle kullanılabilir. Kullanıcı servisleri oturum kapanınca durur; sürekli çalışması gerekiyorsa linger etkinleştirin. Kullanıcı yöneticisi için journalctl --user -u sync-agent.service kullanın.",
            "This file is saved as ~/.config/systemd/user/sync-agent.service. %h expands to the user's home directory, so the same content can be used for multiple users. User services stop when the session ends; enable lingering if they must keep running. Use journalctl --user -u sync-agent.service for the user manager logs."
          ),
          code(
            "Kullanıcı birimlerini ve ortamını yönetme",
            "Managing user units and the environment",
            `mkdir -p ~/.config/systemd/user
systemctl --user daemon-reload
systemctl --user enable --now sync-agent.service
systemctl --user status sync-agent.service --no-pager
loginctl show-user "$USER" -p Linger
sudo loginctl enable-linger "$USER"
systemctl --user show-environment
systemctl --user set-environment SYNC_MODE=production
systemctl --user unset-environment SYNC_MODE
journalctl --user -u sync-agent.service -n 30 --no-pager`,
            "loginctl show-user komutu lingering durumunu gösterir. enable-linger kullanıcı giriş yapmasa bile kullanıcı yöneticisinin çalışmasını sağlar; bu ayar makinedeki tüm kullanıcılar için kaynak tüketimi anlamına gelir. show-environment mevcut kullanıcı yöneticisi ortamını listeler; set-environment ile verilen değerler yalnızca yeniden başlatılana kadar geçerlidir.",
            "loginctl show-user shows the lingering state. enable-linger keeps the user manager running even without a login session; this setting consumes resources for all users on the machine. show-environment lists the current user manager environment; values set with set-environment last only until it restarts."
          ),
          callout(
            "warn",
            "Lingering ve gizli bilgiler",
            "Lingering and secrets",
            "Lingering açık bir kullanıcı için çalışan servisler makine açık olduğu sürece ayakta kalır; bu durum güvenlik güncellemeleri ve hesap kullanımı açısından dikkat gerektirir. Kullanıcı birimlerine parola yazmayın; EnvironmentFile dosyasının izinlerini chmod 600 yapın ve mümkünse systemd-creds veya harici bir gizli yöneticisi kullanın.",
            "Services running for a user with lingering stay up as long as the machine is on; this requires care for security updates and account usage. Do not write passwords into user units; set the EnvironmentFile permissions to chmod 600 and, where possible, use systemd-creds or an external secret manager."
          )
        ]
      )
      ,
      section(
        "debugging",
        "alert-circle",
        "Önyükleme, unit ve bağımlılık hata ayıklama",
        "Debugging boot, units and dependencies",
        [
          p(
            `Bir servis veya önyükleme sorunuyla karşılaştığınızda önce belirtiyi netleştirin: birim hiç başlamıyor mu, başlayıp hemen mi çöküyor, bağımlılık mı eksik, yoksa zaman aşımına mı uğruyor? systemctl --failed başarısız birimleri listeler; systemctl status birimin son durumunu, çıkış kodunu ve son günlük satırlarını gösterir. journalctl -u birimin tüm günlüklerini, systemd-analyze verify ise sözdizimi ve bağımlılık hatalarını verir. Belirtiyi doğru sınıflandırmadan yapılan değişiklikler çoğu zaman sorunu derinleştirir.`,
            `When you face a service or boot problem, clarify the symptom first: does the unit fail to start at all, start and crash immediately, miss a dependency or time out? systemctl --failed lists failed units; systemctl status shows the unit's last state, exit code and recent log lines. journalctl -u provides all logs for the unit and systemd-analyze verify reports syntax and dependency errors. Changes made without classifying the symptom correctly often deepen the problem.`
          ),
          p(
            `Önyükleme sorunlarında çekirdek komut satırına geçici parametreler ekleyerek kurtarma moduna ulaşabilirsiniz. systemd.unit=rescue.target tek kullanıcı benzeri bir kurtarma hedefi açar; systemd.unit=emergency.target daha da az servis başlatır ve kök dosya sistemini salt okunur bağlar. rd.break initramfs aşamasında kabuk verir; init=/bin/bash ise init'i tamamen atlar. Bu yöntemler kalıcı değildir; yalnızca önyükleme menüsünde bir kez uygulanır ve sorun giderildikten sonra normal açılışa dönülür.`,
            `For boot problems you can reach a recovery mode by adding temporary parameters to the kernel command line. systemd.unit=rescue.target opens a single-user-like rescue target; systemd.unit=emergency.target starts even fewer services and mounts the root filesystem read-only. rd.break gives a shell during the initramfs stage, while init=/bin/bash bypasses init entirely. These methods are not persistent; they apply only once from the boot menu and normal boot resumes after the issue is fixed.`
          ),
          table(
            ["Belirti", "Olası neden", "İlk kontrol"],
            ["Symptom", "Likely cause", "First check"],
            [
              ["Unit not found", "Yanlış ad, eksik dosya veya daemon-reload yapılmamış", "systemctl cat, systemd-analyze verify, daemon-reload"],
              ["Failed to start", "ExecStart yolu, izin veya eksik bağımlılık", "systemctl status ve journalctl -u"],
              ["Start request repeated too quickly", "StartLimit aşıldı; sürekli çöküyor", "Günlüklerdeki hata ve Restart ayarı"],
              ["Dependency failed", "Requires veya BindsTo hedefi başlamadı", "systemctl list-dependencies --reverse"],
              ["Timed out", "Type=notify mesajı gelmiyor veya iş çok uzun", "Loglar, TimeoutStartSec, WatchdogSec"],
              ["Address already in use", "Başka süreç portu dinliyor", "ss -ltnp, socket birimi"],
              ["Permission denied", "Kullanıcı, sandbox veya dosya izni", "journalctl, systemd-analyze security, ls -l"],
              ["Unit is masked", "Birim /dev/null'a bağlanmış", "systemctl unmask ve dosya kontrolü"]
            ],
            [
              ["Unit not found", "Wrong name, missing file or no daemon-reload", "systemctl cat, systemd-analyze verify, daemon-reload"],
              ["Failed to start", "ExecStart path, permission or missing dependency", "systemctl status and journalctl -u"],
              ["Start request repeated too quickly", "StartLimit exceeded; repeated crash", "Error in logs and Restart setting"],
              ["Dependency failed", "Requires or BindsTo target did not start", "systemctl list-dependencies --reverse"],
              ["Timed out", "No Type=notify message or job too long", "Logs, TimeoutStartSec, WatchdogSec"],
              ["Address already in use", "Another process listens on the port", "ss -ltnp, socket unit"],
              ["Permission denied", "User, sandbox or file permission", "journalctl, systemd-analyze security, ls -l"],
              ["Unit is masked", "Unit linked to /dev/null", "systemctl unmask and file check"]
            ]
          ),
          code(
            "Hata ayıklama komutları",
            "Debugging commands",
            `systemctl --failed --no-pager
systemctl status myapp.service --no-pager -l
journalctl -b -u myapp.service -p err --no-pager
systemd-analyze verify /etc/systemd/system/myapp.service
systemd-analyze critical-chain myapp.service
systemd-analyze blame | head -n 30
systemd-analyze plot > /tmp/boot.svg
systemd-cgls --unit myapp.service
coredumpctl list
systemctl show myapp.service -p ActiveState -p SubState -p Result -p ExecMainStatus
systemctl reset-failed myapp.service`,
            "critical-chain bir birimin başlamasını geciktiren zinciri gösterir; blame en yavaş birimleri sıralar. coredumpctl çöken süreçlerin çekirdek dökümlerini listeler. reset-failed yalnızca başarısız durum sayacını sıfırlar; servisi başlatmaz. Bu komutları değiştirmeden önce çıktıyı kaydetmek, sonradan karşılaştırma yapmayı kolaylaştırır.",
            "critical-chain shows the chain delaying a unit; blame ranks the slowest units. coredumpctl lists core dumps of crashed processes. reset-failed only clears the failed state counter; it does not start the service. Saving the output before making changes makes later comparison easier."
          ),
          callout(
            "tip",
            "Kurtarma hedeflerini ve konsol erişimini önceden test edin",
            "Test rescue targets and console access in advance",
            "Sunucunuzda rescue.target veya emergency.target'e geçmeyi ve root parolasıyla giriş yapmayı üretimde ihtiyaç duymadan önce bir bakım penceresinde deneyin. Uzak sunucuda console erişiminiz yoksa önyükleme parametresi değiştirmek sizi dışarıda bırakabilir. Ayrıca systemd.log_level=debug ve systemd.log_target=kmsg gibi parametreler ayrıntılı başlangıç günlüğü verir.",
            "Test switching to rescue.target or emergency.target and logging in with the root password in a maintenance window before you need it in production. On a remote server without console access, changing boot parameters can lock you out. Parameters such as systemd.log_level=debug and systemd.log_target=kmsg provide detailed boot logging."
          )
        ]
      ),
      section(
        "other-inits",
        "terminal",
        "systemd dışı init sistemleri: OpenRC, runit, s6, dinit ve SysVinit uygulamalı",
        "Init systems beyond systemd: OpenRC, runit, s6, dinit and SysVinit in practice",
        [
          p(
            `systemd dışındaki init sistemleri genellikle daha küçük, daha okunabilir ve daha az bağımlılıklıdır; buna karşılık bazı ileri özellikler için ayrı araçlar veya ek yapılandırma gerekir. OpenRC, servisleri bağımlılık grafiğine göre başlatan kabuk betikleri kullanır ve runlevel mantığını korur. runit, her servis için bir gözetmen süreci (runsv) çalıştırır; servis çökerse otomatik yeniden başlatır ve yönetim komutları son derece basittir. s6, aynı fikri daha katı ve kapsamlı bir araç setiyle uygular; s6-rc bağımlılık yönetimi ekler. dinit, bağımlılık çözebilen modern ve hafif bir init'tir. SysVinit ise tarihsel runlevel ve /etc/init.d betikleriyle hâlâ bazı sistemlerde kullanılır.`,
            `Init systems other than systemd are generally smaller, more readable and less dependent; some advanced features require separate tools or extra configuration. OpenRC uses shell scripts that start services according to a dependency graph and keeps the runlevel concept. runit runs a supervisor process (runsv) for each service, restarts it automatically if it crashes and offers extremely simple management commands. s6 applies the same idea with a stricter and broader tool set; s6-rc adds dependency management. dinit is a modern, lightweight init with dependency resolution. SysVinit is still used on some systems with historical runlevels and /etc/init.d scripts.`
          ),
          p(
            `Bu sistemlerde ortak olan nokta, bir servisin çalışma dizini, kullanıcı, komut ve yeniden başlatma davranışının açıkça tanımlanmasıdır. OpenRC'de init betiği /etc/init.d altında bulunur ve rc-update ile runlevel'a eklenir. runit'te servis klasörü bir run betiği ve isteğe bağlı down dosyası içerir; sembolik bağlantıyla etkinleştirilir. s6'da s6-svscan hizmet dizinlerini izler, s6-rc ise bağımlılıkları derlenmiş bir veritabanından yönetir. Aşağıdaki örnekler birbirinin birebir karşılığı değildir; her sistemin kendi belgeleri ve paket kuralları geçerlidir.`,
            `What these systems share is that a service's working directory, user, command and restart behaviour are defined explicitly. In OpenRC the init script lives under /etc/init.d and is added to a runlevel with rc-update. In runit a service directory contains a run script and an optional down file and is enabled through a symbolic link. In s6, s6-svscan watches service directories while s6-rc manages dependencies from a compiled database. The examples below are not exact equivalents; each system's own documentation and packaging rules apply.`
          ),
          code(
            "OpenRC servis betiği",
            "OpenRC service script",
            `#!/sbin/openrc-run
description="Example application service"
command="/usr/local/bin/myapp"
command_args="--config /etc/myapp.conf"
command_user="myapp:myapp"
pidfile="/run/myapp.pid"
supervisor="supervise-daemon"
respawn_delay=5
respawn_max=3

depend() {
  need net
  after firewall
}`,
            "Bu dosya /etc/init.d/myapp olarak kaydedilir ve çalıştırılabilir olmalıdır. supervise-daemon seçeneği çökme durumunda yeniden başlatmayı sağlar; eski OpenRC sürümlerinde start-stop-daemon kullanılır. depend bölümü ağ ve güvenlik duvarı sıralamasını tanımlar; need net gerçekten ağ servisini gerektirir, after yalnızca sıralama verir.",
            "This file is saved as /etc/init.d/myapp and must be executable. The supervise-daemon option enables restart on crash; older OpenRC versions use start-stop-daemon. The depend section defines network and firewall ordering; need net truly requires the network service, while after only sets ordering."
          ),
          code(
            "OpenRC servisini yönetme",
            "Managing an OpenRC service",
            `sudo rc-service myapp start
sudo rc-service myapp status
sudo rc-update add myapp default
rc-status
rc-update show
sudo rc-service myapp restart`,
            "rc-update add servisi belirtilen runlevel'a bağlar; kaldırmak için del kullanılır. rc-status çalışan ve çökmüş servisleri listeler. OpenRC'de servis çıktıları genellikle syslog veya sistem günlüğüne gider; supervise-daemon kullanıyorsanız süreç çıktısı için ayrıca log yapılandırması gerekebilir.",
            "rc-update add links the service to the given runlevel; use del to remove it. rc-status lists running and crashed services. In OpenRC service output usually goes to syslog or the system logger; if you use supervise-daemon you may need separate log configuration for process output."
          ),
          code(
            "runit servis betiği ve yönetimi",
            "runit service script and management",
            `#!/bin/sh
exec 2>&1
exec chpst -u myapp:myapp /usr/local/bin/myapp --config /etc/myapp.conf`,
            "Bu içerik /etc/sv/myapp/run dosyasına yazılır ve çalıştırılabilir yapılır. Servisi etkinleştirmek için /etc/sv/myapp klasörünü /var/service veya /run/runit/service altına sembolik bağlantıyla bağlayın. chpst kullanıcı ve grup kimliğini düşürür; dosya izinlerinin myapp kullanıcısına uygun olduğundan emin olun. Loglar için ayrı bir log servisi veya s6-log benzeri bir araç kullanılabilir.",
            "This content goes into /etc/sv/myapp/run and is made executable. To enable the service, symlink /etc/sv/myapp into /var/service or /run/runit/service. chpst drops to the user and group; make sure file permissions match the myapp user. For logs, use a separate log service or a tool such as s6-log."
          ),
          code(
            "runit, s6 ve dinit komutları",
            "runit, s6 and dinit commands",
            `sv status myapp
sudo sv up myapp
sudo sv restart myapp
sudo sv down myapp
s6-svstat /run/service/myapp
sudo s6-svc -u /run/service/myapp
sudo s6-svc -d /run/service/myapp
sudo s6-rc -u change myapp
sudo s6-rc -d change myapp`,
            "runit komutları sv aracıyla servis klasörünü adıyla yönetir. s6-svstat ve s6-svc doğrudan s6 gözetmenine bağlanır; s6-rc komutları ise bağımlılık veritabanındaki servisleri değiştirir. dinit kullanan sistemlerde dinitctl list, dinitctl start, dinitctl stop ve dinitctl restart komutları kullanılır. Yol adları dağıtıma göre değişebilir.",
            "runit commands manage the service directory by name with the sv tool. s6-svstat and s6-svc talk directly to the s6 supervisor, while s6-rc commands change services in the dependency database. On systems using dinit, use dinitctl list, dinitctl start, dinitctl stop and dinitctl restart. Path names vary by distribution."
          ),
          code(
            "dinit servis tanımı ve SysVinit komutları",
            "dinit service definition and SysVinit commands",
            `type = process
command = /usr/local/bin/myapp --config /etc/myapp.conf
working-dir = /
restart = yes
depends-on = network.target
sudo update-rc.d myapp defaults
sudo service myapp start
sudo /etc/init.d/myapp status
telinit 3
runlevel`,
            "dinit servis dosyaları genellikle /etc/dinit.d altında tutulur ve dinitctl enable myapp ile etkinleştirilir. SysVinit tarafında update-rc.d Debian türevlerinde, chkconfig RHEL türevlerinde bağlantıları oluşturur. telinit 3 runlevel değiştirir; çalışan bir sistemde runlevel komutu mevcut seviyeyi gösterir. Bu komutların tamamı dağıtıma göre farklılık gösterebilir.",
            "dinit service files are usually kept under /etc/dinit.d and enabled with dinitctl enable myapp. On the SysVinit side update-rc.d creates links on Debian derivatives while chkconfig does so on RHEL derivatives. telinit 3 changes the runlevel; on a running system the runlevel command shows the current level. All of these commands may vary by distribution."
          ),
          table(
            ["Görev", "systemd", "OpenRC", "runit"],
            ["Task", "systemd", "OpenRC", "runit"],
            [
              ["Başlat", "systemctl start", "rc-service start", "sv up"],
              ["Durdur", "systemctl stop", "rc-service stop", "sv down"],
              ["Yeniden başlat", "systemctl restart", "rc-service restart", "sv restart"],
              ["Durum", "systemctl status", "rc-service status", "sv status"],
              ["Etkinleştir", "systemctl enable", "rc-update add", "symlink service directory"],
              ["Günlük", "journalctl -u", "syslog / logger", "svlogd or separate log service"],
              ["Kaynak sınırı", "cgroup directives", "cgroup v2 via config", "cgroup tools / wrapper"]
            ],
            [
              ["Start", "systemctl start", "rc-service start", "sv up"],
              ["Stop", "systemctl stop", "rc-service stop", "sv down"],
              ["Restart", "systemctl restart", "rc-service restart", "sv restart"],
              ["Status", "systemctl status", "rc-service status", "sv status"],
              ["Enable", "systemctl enable", "rc-update add", "symlink service directory"],
              ["Logs", "journalctl -u", "syslog / logger", "svlogd or separate log service"],
              ["Resource limits", "cgroup directives", "cgroup v2 via config", "cgroup tools / wrapper"]
            ]
          ),
          callout(
            "warn",
            "Init değiştirmek paket yönetimiyle birlikte planlanır",
            "Changing init must be planned with package management",
            "Bir dağıtımın init sistemini değiştirmek yalnızca servis dosyalarını kopyalamak değildir; paketlerin kendi servis dosyaları, günlük altyapısı, oturum açma, ağ ve cgroup entegrasyonu da uyumlu olmalıdır. Desteklenen bir dağıtım seçmek veya topluluk tarafından bakımı yapılan bir init varyantı kullanmak çoğu zaman elle geçişten daha güvenlidir.",
            "Changing a distribution's init system is not only copying service files; the packages' own service files, logging infrastructure, login, networking and cgroup integration must also be compatible. Choosing a distribution that supports it or a community-maintained init variant is usually safer than a manual migration."
          )
        ]
      ),
      section(
        "advanced-tuning",
        "server",
        "İleri seviye ince ayar: performans, güvenlik ve migrasyon stratejisi",
        "Advanced tuning: performance, security and migration strategy",
        [
          p(
            `İleri seviye ayarlar tek bir sihirli yönergeyle değil, ölçüm ve küçük değişikliklerle yapılır. Önce hedefinizi tanımlayın: açılış süresini kısaltmak mı, bir servisin kaynak tüketimini sınırlamak mı, saldırı yüzeyini azaltmak mı, yoksa kaçırılan zamanlayıcı işlerini güvenceye almak mı istiyorsunuz? Her hedef farklı yönergeler gerektirir. systemd-analyze time ve blame açılış performansını, systemd-cgtop kaynak kullanımını, journalctl hata ve uyarıları, systemd-analyze security ise servis başına risk profilini gösterir. Değişiklikten önce ve sonra bu ölçümleri alın.`,
            `Advanced tuning is not a single magic directive; it comes from measurement and small changes. First define your goal: shortening boot time, limiting a service's resource use, reducing attack surface or securing missed timer runs? Each goal requires different directives. systemd-analyze time and blame show boot performance, systemd-cgtop shows resource usage, journalctl reveals errors and warnings and systemd-analyze security shows a per-service risk profile. Take these measurements before and after each change.`
          ),
          p(
            `Yönetici genelindeki varsayılanlar /etc/systemd/system.conf ve /etc/systemd/user.conf dosyalarından, servis varsayılanları ise /etc/systemd/system.conf.d altındaki drop-in'lerden ayarlanabilir. Preset dosyaları hangi birimlerin paket kurulumunda etkin olacağını belirler; systemctl preset komutu bu politikayı uygular. tmpfiles.d geçici dizinleri ve dosya izinlerini, sysusers.d sistem kullanıcılarını tanımlar. systemd-oomd bellek baskısı altında cgroup'ları sonlandırabilir; bu nedenle MemoryMax ve MemoryHigh değerleriyle birlikte düşünülmelidir.`,
            `Manager-wide defaults can be set in /etc/systemd/system.conf and /etc/systemd/user.conf, and service defaults in drop-ins under /etc/systemd/system.conf.d. Preset files decide which units are enabled on package installation; systemctl preset applies that policy. tmpfiles.d defines temporary directories and file permissions, while sysusers.d defines system users. systemd-oomd can terminate cgroups under memory pressure, so it must be considered together with MemoryMax and MemoryHigh values.`
          ),
          table(
            ["Hedef", "İlgili yönergeler", "Ölçüm"],
            ["Goal", "Relevant directives", "Measurement"],
            [
              ["Daha hızlı açılış", "DefaultTimeoutStartSec, After/Wants sadeleştirme, gereksiz servisleri maskeleme", "systemd-analyze time ve critical-chain"],
              ["Daha az kaynak", "CPUQuota, MemoryHigh/Max, IOWeight, TasksMax", "systemd-cgtop ve memory.current"],
              ["Daha güçlü güvenlik", "NoNewPrivileges, ProtectSystem, SystemCallFilter, DynamicUser", "systemd-analyze security"],
              ["Günlük disiplini", "SystemMaxUse, MaxRetentionSec, RateLimitBurst", "journalctl --disk-usage"],
              ["Güvenilir zamanlama", "Persistent=true, RandomizedDelaySec, OnFailure", "journalctl -u ve systemctl list-timers"],
              ["Temiz migrasyon", "Geçici paralel çalıştırma, drop-in, geri alma planı", "Test ortamı ve durum karşılaştırması"]
            ],
            [
              ["Faster boot", "DefaultTimeoutStartSec, simplifying After/Wants, masking unneeded services", "systemd-analyze time and critical-chain"],
              ["Lower resource use", "CPUQuota, MemoryHigh/Max, IOWeight, TasksMax", "systemd-cgtop and memory.current"],
              ["Stronger security", "NoNewPrivileges, ProtectSystem, SystemCallFilter, DynamicUser", "systemd-analyze security"],
              ["Log discipline", "SystemMaxUse, MaxRetentionSec, RateLimitBurst", "journalctl --disk-usage"],
              ["Reliable scheduling", "Persistent=true, RandomizedDelaySec, OnFailure", "journalctl -u and systemctl list-timers"],
              ["Clean migration", "Temporary parallel run, drop-ins, rollback plan", "Test environment and state comparison"]
            ]
          ),
          code(
            "Yönetici ve servis varsayılanları",
            "Manager and service defaults",
            `sudo tee /etc/systemd/system.conf.d/tuning.conf >/dev/null <<'EOF'
[Manager]
DefaultTimeoutStartSec=45s
DefaultTimeoutStopSec=30s
DefaultDeviceTimeoutSec=30s
LogLevel=info
EOF
sudo systemctl daemon-reexec
systemd-analyze cat-config systemd/system.conf
systemctl show -p DefaultTimeoutStartUSec -p DefaultTimeoutStopUSec -p LogLevel`,
            "system.conf.d drop-in'i tüm servisler için varsayılan zaman aşımlarını değiştirir; tek bir yavaş servis için bu değerleri büyütmek yerine o servisin kendi TimeoutStartSec değerini ayarlamak daha doğrudur. systemctl daemon-reexec yöneticiyi yeniden çalıştırır; ancak bu komutu dikkatli kullanın ve değişiklikleri önce test edin. cat-config, birleştirilmiş etkin yapılandırmayı gösterir.",
            "The system.conf.d drop-in changes default timeouts for every service; instead of increasing these values for one slow service, set that service's own TimeoutStartSec. systemctl daemon-reexec re-executes the manager; use it carefully and test changes first. cat-config shows the merged effective configuration."
          ),
          code(
            "tmpfiles, sysusers ve preset örnekleri",
            "tmpfiles, sysusers and preset examples",
            `d /run/myapp 0755 myapp myapp -
u myapp - "My App" /var/lib/myapp /usr/sbin/nologin
sudo systemd-tmpfiles --create /etc/tmpfiles.d/myapp.conf
sudo systemd-sysusers /etc/sysusers.d/myapp.conf
sudo systemctl preset myapp.service
systemctl cat myapp.service
systemd-analyze security --offline=yes /etc/systemd/system/myapp.service`,
            "tmpfiles dosyasındaki d satırı /run/myapp dizinini belirtilen sahiplik ve izinle oluşturur. sysusers dosyasındaki u satırı sistem kullanıcısını tanımlar; parola alanı boş bırakıldığı için giriş yapılamaz. preset komutu birimi dağıtımın preset politikasına göre etkinleştirir veya devre dışı bırakır. Bu dosyaları paketlerle birlikte sürüm kontrolünde tutmak değişikliklerin izlenmesini kolaylaştırır.",
            "The d line in the tmpfiles file creates /run/myapp with the specified ownership and permissions. The u line in the sysusers file defines the system user; because the password field is empty, interactive login is disabled. The preset command enables or disables the unit according to the distribution's preset policy. Keeping these files in version control with your packages makes changes easier to track."
          ),
          checklist([
            ["Değişiklik öncesi ölçüm ve yedek aldım", "I took measurements and backups before changing anything"],
            ["Her değişikliği drop-in ile yaptım ve sürüm kontrolünde tuttum", "I made every change through a drop-in and kept it in version control"],
            ["Servisi test ortamında veya bakım penceresinde doğruladım", "I verified the service in a test environment or maintenance window"],
            ["systemd-analyze verify ve security çıktılarını inceledim", "I reviewed systemd-analyze verify and security output"],
            ["Günlüklerde yeni hata veya uyarı olup olmadığını kontrol ettim", "I checked logs for new errors or warnings"],
            ["Geri alma komutlarını ve kurtarma hedeflerini biliyorum", "I know the rollback commands and rescue targets"],
            ["Kullanıcı birimleri ve linger ayarlarını gözden geçirdim", "I reviewed user units and lingering settings"]
          ]),
          callout(
            "warn",
            "Kritik sistemlerde varsayılanları topluca değiştirmeyin",
            "Do not change defaults globally on critical systems",
            "system.conf veya systemd servislerinin varsayılanlarını değiştirmek tüm sistemi etkiler. Önce tek bir servis üzerinde drop-in ile deneyin, sonra gerekirse genel varsayılana geçin. Önyükleme sırasında uygulanan yanlış bir ayar sistemi açılmaz hale getirebilir; bu yüzden yedek, konsol erişimi ve kurtarma planı olmadan ileri seviye ayar yapmayın.",
            "Changing system.conf or the defaults of systemd services affects the whole system. First experiment on a single service with a drop-in, then move to global defaults if necessary. A bad setting applied during boot can make the system unbootable; therefore do not perform advanced tuning without a backup, console access and a recovery plan."
          )
        ]
      )
      ,
      section(
        "video-resources",
        "clapperboard",
        "Videolu kaynaklar ve rehberler",
        "Video sources and guides",
        [
          p(
            `Aşağıdaki iki ana video konuyu iki dilde ele alır: ilki İngilizce olarak systemd'nin iç işleyişine dair ileri seviye bir konuşma sunar; ikincisi Türkçe olarak Linux açılış sürecini ve systemd'nin bu süreçteki rolünü uygulamalı olarak anlatır. Ek videolar İngilizce olarak systemd unit dosyalarına giriş yapar, Türkçe olarak ise Linux servislerini ve günlük yönetimini ele alır.`,
            `The two main videos cover the topic in two languages: the first presents an advanced talk on systemd internals in English; the second demonstrates the Linux boot process and systemd's role in it in Turkish. The extras introduce systemd unit files in English and cover Linux services and log management in Turkish.`
          ),
          videos("", "", "", "", [
            video(
              "yxhJA2uRr_g",
              "An advanced guide into the heart of systemd",
              "An advanced guide into the heart of systemd",
              "Southern California Linux Expo (İngilizce)",
              "Southern California Linux Expo (English)",
              "systemd'nin iç mimarisini, alışılmadık özelliklerini ve ileri seviye kullanım senaryolarını teknik bir sunumla ele alır.",
              "A technical talk on systemd's internal architecture, fringe features and advanced use cases."
            ),
            video(
              "B1rbNjHUiWM",
              "Reboot sonrası uygulaman neden gelmedi? Linux açılışı ve systemd",
              "Reboot sonrası uygulaman neden gelmedi? Linux açılışı ve systemd",
              "Enestropi (Türkçe)",
              "Enestropi (Turkish)",
              "Linux önyükleme zincirini, systemd'nin bu süreçteki görevini ve uygulamaların açılışta neden başlamadığını uygulamalı olarak anlatır.",
              "Explains the Linux boot chain, systemd's role in the process and why applications fail to start after reboot with practical examples."
            )
          ]),
          videos(
            "Ek videolar",
            "Extra videos",
            `İki ek kaynak: ilki İngilizce olarak systemd ve unit dosyalarıyla servis oluşturmayı adım adım gösterir; ikincisi Türkçe olarak Linux servislerini, systemctl ve journalctl kullanımını bir ders formatında anlatır.`,
            `Two extras: the first shows creating services with systemd and unit files step by step in English; the second covers Linux services and using systemctl and journalctl in a Turkish lesson format.`,
            [
              video(
                "N1vgvhiyq0E",
                "systemd on Linux 1: Intro and Unit Files",
                "systemd on Linux 1: Intro and Unit Files",
                "tutoriaLinux (İngilizce)",
                "tutoriaLinux (English)",
                "systemd'ye giriş yaparak servis unit dosyası oluşturmayı, etkinleştirmeyi ve temel yönetim komutlarını gösterir.",
                "Introduces systemd and demonstrates creating a service unit file, enabling it and using basic management commands."
              ),
              video(
                "hD2HPmoKgWE",
                "LİNUX DERSLERİ #11 (Servisler)",
                "LİNUX DERSLERİ #11 (Servisler)",
                "Aykut Çiftçi (Türkçe)",
                "Aykut Çiftçi (Turkish)",
                "Linux servislerini, başlatma ve durdurma komutlarını, günlükleri ve journalctl kullanımını Türkçe olarak anlatır.",
                "Covers Linux services, start and stop commands, logs and journalctl usage in Turkish."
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
            `Aşağıdaki sekiz resmî kaynak systemd unit sözdizimi, servis davranışları, sandbox yönergeleri, zamanlayıcılar ve systemd dışı init sistemleri için birincil başvuru noktalarıdır. Sürüm farklarını ve dağıtımınıza özel ayrıntıları kendi belgelerinizden doğrulayın.`,
            `The eight official resources below are primary references for systemd unit syntax, service behaviour, sandboxing directives, timers and init systems beyond systemd. Verify version differences and distribution-specific details in your own documentation.`
          ),
          links("", "", [
            ext("https://www.freedesktop.org/software/systemd/man/latest/systemd.html", "systemd Manual", "systemd mimarisi, kavramları ve tüm unit türleri için resmî giriş belgesi.", "Official overview of systemd architecture, concepts and all unit types."),
            ext("https://www.freedesktop.org/software/systemd/man/latest/systemd.unit.html", "systemd.unit", "Unit dosyası sözdizimi, bağımlılık yönergeleri, sıralama ve drop-in mekanizması.", "Unit file syntax, dependency directives, ordering and the drop-in mechanism."),
            ext("https://www.freedesktop.org/software/systemd/man/latest/systemd.service.html", "systemd.service", "Service bölümü, Type değerleri, ExecStart, yeniden başlatma, watchdog ve zaman aşımları.", "The Service section, Type values, ExecStart, restart, watchdog and timeouts."),
            ext("https://www.freedesktop.org/software/systemd/man/latest/systemd.exec.html", "systemd.exec", "Çalışma ortamı, kullanıcı, yetenekler, sistem çağrısı filtreleri ve sandbox sertleştirme yönergeleri.", "Execution environment, user, capabilities, system call filters and sandbox hardening directives."),
            ext("https://www.freedesktop.org/software/systemd/man/latest/systemd.timer.html", "systemd.timer", "Timer birimleri, OnCalendar sözdizimi, göreli zamanlayıcılar ve Persistent davranışı.", "Timer units, OnCalendar syntax, relative timers and Persistent behaviour."),
            ext("https://github.com/OpenRC/openrc/blob/master/user-guide.md", "OpenRC User Guide", "OpenRC servis betikleri, runlevel'lar, rc-update ve rc-service kullanımı için resmî kullanıcı kılavuzu.", "Official user guide for OpenRC service scripts, runlevels, rc-update and rc-service."),
            ext("https://smarden.org/runit/", "runit", "runit süreç gözetimi, servis dizinleri, runsv ve sv araçları hakkında resmî belgeler.", "Official documentation on runit process supervision, service directories, runsv and sv tools."),
            ext("https://skarnet.org/software/s6/", "s6", "s6 süreç denetimi, s6-svscan, s6-rc ve servis yönetimi araçları hakkında resmî belgeler.", "Official documentation on s6 process supervision, s6-svscan, s6-rc and service management tools.")
          ])
        ]
      )
    ]
  };

  LP.data.addArticles([guideInit]);
})();
