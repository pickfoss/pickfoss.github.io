window.LP = window.LP || {};

LP.data.addUseCases([
  {
    id: "home",
    icon: "home",
    tone: "teal",
    group: "tech",
    readMinutes: 52,
    title: { tr: "Ev Kullanıcıları", en: "Home Users" },
    subtitle: { tr: "Günlük internet, medya, ofis ve güvenli aile bilgisayarı", en: "Everyday internet, media, office, and a safe family computer" },
    summary: { tr: "İnternet, e-posta, video, fotoğraf ve evrak işleri için güvenli, bakımı kolay ve ücretsiz günlük kullanım paketi.", en: "An easy-to-maintain, free daily-use pack for internet, email, video, photos, and documents at home." },
    overview: {
      tr: [
        "Ev kullanıcısı için bilgisayarın değeri karmaşık yapılandırmada değil, güvenli ve sorunsuz günlük kullanımdadır: bankacılık, e-posta, video izleme, fotoğraf saklama, ödev ve evrak işleri. Bu nedenle güncellemeleri düzenli gelen, tanıdık bir masaüstüne sahip ve çevre birimlerle uyumlu bir dağıtım seçmek önemlidir.",
        "Bu paket; tarayıcı, ofis, medya oynatıcı, fotoğraf düzenleme, dosya yedekleme ve aile içi güvenli kullanım ayarlarını tek yerde toplar. Kurulumdan sonra ilk güncellemeleri yapmak, otomatik yedek kurmak ve parola yöneticisi kullanmak ev kullanıcısının en önemli üç alışkanlığıdır."
      ],
      en: [
        "For a home user, a computer's value lies not in complex configuration but in safe, trouble-free daily use: banking, email, watching video, storing photos, homework, and household paperwork. Choosing a distribution with regular updates, a familiar desktop, and good peripheral compatibility therefore matters.",
        "This pack brings together a browser, office suite, media player, photo editing, file backup, and safe family-use settings in one place. After installation, running the first updates, setting up automatic backups, and using a password manager are the three most important home-user habits."
      ]
    },
    outcomes: {
      tr: ["Güvenli tarayıcı ve e-posta ile günlük işleri yapmak", "Fotoğraf, video ve evrakı düzenli yedeklemek", "Tüm aile için bakımı kolay bir bilgisayar kurmak"],
      en: ["Handle daily tasks with a secure browser and email", "Back up photos, video, and documents regularly", "Set up an easy-to-maintain computer for the whole family"]
    },
    distros: [
      { id: "linux-mint", reason: { tr: "Tanıdık masaüstü, hazır codec bileşenleri ve kolay güncelleme yönetimiyle ev kullanıcıları için en rahat seçenek.", en: "The most comfortable choice for home users with a familiar desktop, ready codecs, and easy update management." } },
      { id: "ubuntu", reason: { tr: "Geniş topluluk desteği, uzun destekli LTS sürümleri ve her soruna hazır çözümler sunar.", en: "Offers a large community, long-supported LTS releases, and ready answers to most problems." } },
      { id: "zorin-os", reason: { tr: "Windows'tan geçenler için tanıdık düzen menüleri ve şık masaüstüyle hızlı alışma sağlar.", en: "Helps Windows switchers adapt quickly with familiar layout options and a polished desktop." } }
    ],
    apps: [
      { id: "firefox", role: { tr: "Bankacılık, e-posta, alışveriş ve günlük internet için güvenli tarayıcı.", en: "Secure browser for banking, email, shopping, and daily internet use." } },
      { id: "thunderbird", role: { tr: "E-posta hesaplarını ve adres defterini tek yerde toplamak için.", en: "Consolidate email accounts and contacts in one place." } },
      { id: "libreoffice", role: { tr: "Evrak, dilekçe, ödev ve tablo işleri için ücretsiz ofis paketi.", en: "Free office suite for paperwork, letters, homework, and spreadsheets." } },
      { id: "vlc", role: { tr: "Neredeyse tüm video ve ses biçimlerini ek kurulum gerektirmeden oynatmak için.", en: "Play almost any video or audio format without extra codecs." } },
      { id: "gimp", role: { tr: "Fotoğraf kırpma, rötuş ve basit kolaj işleri için.", en: "Crop, retouch, and make simple photo collages." } },
      { id: "keepassxc", role: { tr: "Bankacılık, e-devlet ve alışveriş parolalarını güvenli biçimde saklamak için.", en: "Store banking, public-service, and shopping passwords securely." } },
      { id: "timeshift", role: { tr: "Sistemi bozan bir güncelleme veya yanlış işlem sonrası geri dönmek için.", en: "Roll back after a bad update or mistake." } },
      { id: "kde-connect", role: { tr: "Telefondan bilgisayara fotoğraf ve dosya göndermeyi kolaylaştırmak için.", en: "Make it easy to send photos and files from phone to computer." } }
    ],
    extras: [
      { id: "syncthing", role: { tr: "Telefon ve bilgisayar arasında fotoğraf eşitleme." } },
      { id: "kodi", role: { tr: "Aile film arşivini televizyonda oynatmak için." } },
      { id: "pika-backup", role: { tr: "Evrak ve fotoğraflar için zamanlanmış yedekleme." } }
    ],
    steps: [
      { title: { tr: "Kurulum öncesi yedek alın", en: "Back up before installing" }, text: { tr: "Belge, fotoğraf ve tarayıcı yer imlerinizi harici diske veya başka bir bilgisayara yedekleyin; e-posta ve bulut hesaplarınızın parolalarını doğrulayın.", en: "Back up documents, photos, and browser bookmarks to an external drive or another computer; verify email and cloud account passwords." } },
      { title: { tr: "Kurulumda dil, klavye ve disk seçin", en: "Choose language, keyboard, and disk during setup" }, text: { tr: "Türkçe dil ve doğru klavye düzenini seçin; diskte veri varsa bölümleme ekranını dikkatle okuyun, tüm diski silmeden önce emin olun.", en: "Select Turkish language and the right keyboard layout; read the partitioning screen carefully if data exists, and be sure before erasing the whole disk." } },
      { title: { tr: "İlk güncellemeleri yapın", en: "Run first updates" }, text: { tr: "Kurulumdan hemen sonra sistem güncellemelerini ve varsa ek sürücüleri yükleyin; yeniden başlatıp Wi-Fi, ses ve yazıcıyı test edin.", en: "Immediately install system updates and any additional drivers; reboot and test Wi-Fi, audio, and printer." } },
      { title: { tr: "Tarayıcı ve parolaları taşıyın", en: "Migrate browser and passwords" }, text: { tr: "Yer imlerini ve şifreleri güvenli biçimde aktarın; tarayıcıda iki adımlı doğrulamayı açın ve parola yöneticisi kurun.", en: "Import bookmarks and passwords securely; enable two-factor authentication in the browser and set up a password manager." } },
      { title: { tr: "Medya ve ofis uygulamalarını kurun", en: "Install media and office apps" }, text: { tr: "VLC, LibreOffice, GIMP ve e-posta istemcisini kurun; gereken yazı tiplerini ekleyin ve dosya ilişkilendirmelerini kontrol edin.", en: "Install VLC, LibreOffice, GIMP, and the email client; add needed fonts and check file associations." } },
      { title: { tr: "Otomatik yedek ve aile ayarları", en: "Automatic backup and family settings" }, text: { tr: "Haftalık yedek planlayın, aile üyeleri için ayrı kullanıcı hesapları açın ve şüpheli e-posta/bağlantılara karşı kısa bir aile eğitimi verin.", en: "Schedule a weekly backup, create separate user accounts for family members, and give a short family briefing on suspicious emails and links." } }
    ],
    commands: [
      { label: { tr: "Linux Mint / Ubuntu", en: "Linux Mint / Ubuntu" }, cmd: "sudo apt update && sudo apt install firefox thunderbird libreoffice vlc gimp keepassxc", note: { tr: "Günlük kullanım için temel uygulamalar.", en: "Core apps for daily use." } },
      { label: { tr: "Flatpak", en: "Flatpak" }, cmd: "flatpak install flathub com.spotify.Client org.kde.kdeconnect", note: { tr: "Ek medya ve telefon bağlantısı.", en: "Extra media and phone connection." } },
      { label: { tr: "Yedekleme", en: "Backup" }, cmd: "rsync -a --delete ~/Belgeler/ /media/yedek/Belgeler/", note: { tr: "Belgeleri harici diske kopyalar.", en: "Copies documents to the external drive." } }
    ],
    checklist: {
      tr: ["Kurulum öncesi yedek alındı", "Güncellemeler yapıldı", "Wi-Fi, ses ve yazıcı test edildi", "Parola yöneticisi ve 2FA açıldı", "Otomatik yedek planlandı"],
      en: ["Pre-install backup taken", "Updates installed", "Wi-Fi, audio, and printer tested", "Password manager and 2FA enabled", "Automatic backup scheduled"]
    },
    pitfalls: {
      tr: ["Kurulumda yanlış diski seçmek tüm veriyi silebilir.", "Güncellemeleri aylarca ertelemek güvenlik riskini artırır.", "Tüm aile bireylerinin aynı yönetici hesabını kullanması hataları ve veri karışmasını artırır."],
      en: ["Selecting the wrong disk during setup can erase all data.", "Postponing updates for months increases security risk.", "Sharing one admin account across the family multiplies mistakes and data mix-ups."]
    },
    articles: ["linux-installation-guide", "linux-post-install-first-10-steps", "linux-backup-and-data-recovery", "privacy-and-security-guide", "linux-hardware-drivers-troubleshooting"],
    categories: ["internet", "multimedia", "system"],
    related: ["family", "lowspec", "office"]
  },
  {
    id: "it",
    icon: "server",
    tone: "amber",
    group: "tech",
    readMinutes: 58,
    title: { tr: "IT ve Sistem Yönetimi", en: "IT & Systems Administration" },
    subtitle: { tr: "Uç nokta yönetimi, izleme, uzaktan destek ve otomasyon", en: "Endpoint management, monitoring, remote support, and automation" },
    summary: { tr: "Kurum içi BT ekipleri için merkezi yönetim, izleme, uzaktan bağlantı ve otomasyon araçlarıyla güvenilir Linux operasyon paketi.", en: "A reliable Linux operations pack for internal IT teams with central management, monitoring, remote access, and automation tools." },
    overview: {
      tr: [
        "BT ekipleri için hedef tek tek masaüstü kurmak değil, onlarca veya binlerce uç noktayı güvenli, güncel ve desteklenebilir tutmaktır. Yapılandırma yönetimi, merkezi güncelleme, izleme, uzaktan destek, erişim kontrolü ve olay müdahalesi için kullanılan araçların birbirleriyle uyumlu olması gerekir.",
        "Bu paket; Linux sunucu ve iş istasyonlarını envanterlemek, anjiy komutlarıyla tekrarlanabilir yapılandırma dağıtmak, performans ve günlükleri merkezi izlemek, kullanıcı desteğini uzaktan sağlamak ve yedekleri doğrulamak için açık kaynak araçları bir araya getirir. Üretim ortamında değişiklik yapmadan önce test ortamı ve geri dönüş planı zorunludur."
      ],
      en: [
        "For IT teams, the goal is not to install desktops one by one but to keep dozens or thousands of endpoints secure, updated, and supportable. Tools for configuration management, central updates, monitoring, remote support, access control, and incident response must work together.",
        "This pack brings together open-source tools for inventorying Linux servers and workstations, rolling out reproducible configuration with automation, centrally monitoring performance and logs, providing remote user support, and verifying backups. A test environment and rollback plan are mandatory before changing production."
      ]
    },
    outcomes: {
      tr: ["Uç noktaları merkezi ve tekrarlanabilir biçimde yönetmek", "Sunucu ve ağ sağlığını kesintisiz izlemek", "Güvenli uzaktan destek ve yedek doğrulaması yapmak"],
      en: ["Manage endpoints centrally and reproducibly", "Monitor server and network health continuously", "Provide secure remote support and verify backups"]
    },
    distros: [
      { id: "debian", reason: { tr: "Kararlı paketler, uzun destek ve sade yapılandırma ile sunucu ve uç nokta yönetiminde güvenilir taban.", en: "A reliable base for server and endpoint management with stable packages, long support, and simple configuration." } },
      { id: "rocky", reason: { tr: "Kurumsal ortamlarda RHEL uyumlu paket ve güvenlik güncellemeleriyle standartlaşmayı sağlar.", en: "Standardises enterprise environments with RHEL-compatible packages and security updates." } },
      { id: "ubuntu", reason: { tr: "LTS sürümleri, geniş donanım desteği ve zengin bulut/otomasyon ekosistemiyle karma ortamlara uygundur.", en: "Suitable for mixed environments with LTS releases, broad hardware support, and a rich cloud/automation ecosystem." } }
    ],
    apps: [
      { id: "ansible", role: { tr: "Yüzlerce istemcide kullanıcı, paket, dosya ve servis yapılandırmasını kod olarak yönetmek için.", en: "Manage users, packages, files, and services across hundreds of clients as code." } },
      { id: "cockpit", role: { tr: "Sunucuları web tabanlı panelden izlemek, servisleri ve depolamayı yönetmek için.", en: "Monitor servers, manage services, and administer storage from a web panel." } },
      { id: "netdata", role: { tr: "Gerçek zamanlı CPU, bellek, disk ve ağ metriklerini düşük gecikmeyle izlemek için.", en: "Monitor CPU, memory, disk, and network metrics in real time with low latency." } },
      { id: "prometheus", role: { tr: "Ölçüm toplamak, uyarı kuralları yazmak ve uzun vadeli metrik saklamak için.", en: "Collect metrics, write alert rules, and store metrics long term." } },
      { id: "grafana", role: { tr: "Prometheus ve diğer kaynaklardan gelen verileri panolarda görselleştirmek için.", en: "Visualise Prometheus and other data sources on dashboards." } },
      { id: "rustdesk", role: { tr: "Kullanıcı masaüstlerine güvenli uzaktan destek bağlantısı kurmak için.", en: "Connect securely to user desktops for remote support." } },
      { id: "remmina", role: { tr: "RDP, VNC ve SSH bağlantılarını tek istemcide yönetmek için.", en: "Manage RDP, VNC, and SSH connections in one client." } },
      { id: "wireshark", role: { tr: "Ağ sorunlarını ve şüpheli trafiği paket düzeyinde incelemek için.", en: "Investigate network issues and suspicious traffic at packet level." } }
    ],
    extras: [
      { id: "tailscale", role: { tr: "Farklı ağlardaki sunucu ve istemcilere özel tünelden erişim." } },
      { id: "kiwix", role: { tr: "İnternetsiz ortamlar için yerel bilgi arşivi." } },
      { id: "timeshift", role: { tr: "Masaüstü istemcilerde hızlı geri dönüş." } }
    ],
    steps: [
      { title: { tr: "Envanter ve sahiplik haritası", en: "Inventory and ownership map" }, text: { tr: "Sunucu, istemci, ağ cihazı ve lisans envanterini çıkarın; her sistemin sahibini, kritiklik seviyesini ve bakım penceresini belirleyin.", en: "Build an inventory of servers, clients, network devices, and licences; assign an owner, criticality level, and maintenance window to each system." } },
      { title: { tr: "Yapılandırmayı koda taşıyın", en: "Move configuration into code" }, text: { tr: "Tekrarlayan kurulumları Ansible rolleri haline getirin; değişiklikleri git ile sürümleyin ve test ortamında deneyin.", en: "Turn repetitive installs into Ansible roles; version changes with git and test in a lab." } },
      { title: { tr: "Merkezi izleme ve uyarı kurun", en: "Set up central monitoring and alerts" }, text: { tr: "Netdata veya Prometheus ile metrik toplayın, Grafana panosu oluşturun; disk doluluğu, servis kesintisi ve sertifika süresi için anlamlı uyarılar tanımlayın.", en: "Collect metrics with Netdata or Prometheus, build a Grafana dashboard, and define meaningful alerts for disk fill, service outages, and certificate expiry." } },
      { title: { tr: "Uzaktan destek ve erişim politikası", en: "Remote support and access policy" }, text: { tr: "RustDesk veya VPN üzerinden destek erişimini onay ve günlük kaydıyla sınırlandırın; paylaşılan yönetici hesaplarını kişiselleştirin.", en: "Restrict support access via RustDesk or VPN with approval and audit logging; personalise shared admin accounts." } },
      { title: { tr: "Yedek ve felaket tatbikatı", en: "Backup and disaster drill" }, text: { tr: "Yedeklerin geri yüklenebilirliğini test edin; bir sunucu kaybı veya fidye yazılımı senaryosunda kurtarma süresini ölçün.", en: "Test that backups restore; measure recovery time in a server-loss or ransomware scenario." } },
      { title: { tr: "Belge ve devir prosedürü", en: "Documentation and handover procedure" }, text: { tr: "Çalışma kitabı, erişim listesi, sorun giderme adımları ve acil durum iletişim planını güncel tutun; izinli personel yokken erişim prosedürünü tanımlayın.", en: "Keep runbooks, access lists, troubleshooting steps, and the emergency contact plan current; define access when authorised staff are unavailable." } }
    ],
    commands: [
      { label: { tr: "Debian / Ubuntu", en: "Debian / Ubuntu" }, cmd: "sudo apt install ansible cockpit netdata prometheus grafana", note: { tr: "Otomasyon ve izleme araçlarını kurar.", en: "Installs automation and monitoring tools." } },
      { label: { tr: "Rocky / AlmaLinux", en: "Rocky / AlmaLinux" }, cmd: "sudo dnf install ansible cockpit", note: { tr: "Kurumsal sunucularda temel yönetim araçları.", en: "Core management tools on enterprise servers." } },
      { label: { tr: "Uzaktan destek", en: "Remote support" }, cmd: "sudo apt install rustdesk remmina", note: { tr: "Uzaktan masaüstü ve bağlantı istemcileri.", en: "Remote desktop and connection clients." } }
    ],
    checklist: {
      tr: ["Envanter ve sahiplik tamamlandı", "Yapılandırma git tabanlı role taşındı", "İzleme ve uyarılar test edildi", "Yedek geri yükleme test edildi", "Acil durum ve devir prosedürü yazıldı"],
      en: ["Inventory and ownership completed", "Configuration moved to git-based roles", "Monitoring and alerts tested", "Backup restore tested", "Emergency and handover procedure documented"]
    },
    pitfalls: {
      tr: ["Test ortamı olmadan üretimde toplu değişiklik yapmak kesintiye yol açar.", "Uyarıları çok gürültülü bırakmak ekipte uyarı yorgunluğu yaratır.", "Yedek var sanıp geri yüklemeyi test etmemek felaket anında işe yaramaz."],
      en: ["Bulk changes in production without a test environment cause outages.", "Leaving alerts too noisy creates alert fatigue in the team.", "Assuming backups exist without testing restores fails in a disaster."]
    },
    articles: ["linux-automation-bash-systemd-ansible", "k3s-kubernetes-gitops-guide", "linux-firewall-and-networking-basics", "linux-init-systems-systemd-advanced-guide", "linux-backup-and-data-recovery"],
    categories: ["networking", "system", "virtualization"],
    related: ["devops", "security", "server"]
  },
  {
    id: "developers",
    icon: "code-xml",
    tone: "teal",
    group: "tech",
    readMinutes: 55,
    title: { tr: "Yazılım Geliştiriciler", en: "Software Developers" },
    subtitle: { tr: "Kod, konteyner, veritabanı ve yerel geliştirme ortamı", en: "Code, containers, databases, and local development environments" },
    summary: { tr: "Editör, sürüm kontrolü, konteyner, API testi ve veritabanı araçlarıyla eksiksiz, gizlilik dostu geliştirme ortamı.", en: "A complete, privacy-friendly development environment with editors, version control, containers, API testing, and database tools." },
    overview: {
      tr: [
        "Geliştiriciler için işletim sistemi, dil çalışma zamanları, editör, derleyici zinciri ve konteyner altyapısının sorunsuz çalıştığı bir zemin olmalıdır. Linux, sunucu ortamıyla aynı çekirdek araçları ve paket yöneticilerini kullanmayı sağladığı için geliştirme-sonrası ortamlardaki farkları en aza indirir.",
        "Bu paket; VSCodium veya Neovim ile kod yazmayı, git ve yerel Gitea ile sürüm yönetimini, Docker/Podman ile izole geliştirme ortamlarını, Bruno ve DBeaver ile API/veritabanı testini ve yerel yapay zekâ destekli geliştirme araçlarını kapsar. Bağımlılıkları sabitlemek ve gizli anahtarları depoya koymamak temel güvenlik kurallarıdır."
      ],
      en: [
        "For developers, the operating system must be a solid base where language runtimes, editors, toolchains, and container infrastructure run smoothly. Because Linux shares the same core tools and package managers as server environments, it minimises differences between development and post-development environments.",
        "This pack covers coding with VSCodium or Neovim, versioning with git and local Gitea, isolated development environments with Docker/Podman, API and database testing with Bruno and DBeaver, and local AI-assisted development tools. Pinning dependencies and keeping secret keys out of repositories are core security rules."
      ]
    },
    outcomes: {
      tr: ["Tekrarlanabilir ve taşınabilir geliştirme ortamı kurmak", "Kod, bağımlılık ve sırları güvenli biçimde yönetmek", "API, veritabanı ve konteyner iş akışını yerelde test etmek"],
      en: ["Set up a reproducible, portable development environment", "Manage code, dependencies, and secrets securely", "Test API, database, and container workflows locally"]
    },
    distros: [
      { id: "fedora", reason: { tr: "Güncel araç zincirleri, Podman ve SELinux ile geliştiricilerin modern Linux deneyimini sunar.", en: "Offers a modern Linux developer experience with current toolchains, Podman, and SELinux." } },
      { id: "ubuntu", reason: { tr: "Geniş belge, IDE ve bulut uyumluluğuyla ekip ortamlarında en yaygın desteklenen seçenek.", en: "The most widely supported option in team environments with extensive docs, IDE, and cloud compatibility." } },
      { id: "arch", reason: { tr: "En yeni paketlere ve AUR ekosistemine sabırsız geliştiriciler için; düzenli bakım gerektirir.", en: "For developers who want the newest packages and the AUR ecosystem; requires regular maintenance." } }
    ],
    apps: [
      { id: "vscodium", role: { tr: "Eklentilerle çok dilli geliştirme, hata ayıklama ve uzak bağlantı için telemetrisiz kod düzenleyici.", en: "Telemetry-free editor for multi-language development, debugging, and remote connections with extensions." } },
      { id: "neovim", role: { tr: "Terminalde hızlı, klavye odaklı ve özelleştirilebilir kod düzenleme için.", en: "Fast, keyboard-driven, customisable editing in the terminal." } },
      { id: "git", role: { tr: "Kaynak kodu sürümlemek, dal yönetmek ve ekip çalışmasını izlemek için.", en: "Version source code, manage branches, and track team work." } },
      { id: "gitea", role: { tr: "Kurum içi veya kişisel git deposu, sorun takibi ve CI akışları için kendi barındırılan platform.", en: "Self-hosted git repository, issue tracking, and CI workflows for internal or personal use." } },
      { id: "docker", role: { tr: "Uygulama ve bağımlılıkları konteynerde çalıştırarak ortam farklarını ortadan kaldırmak için.", en: "Eliminate environment differences by running apps and dependencies in containers." } },
      { id: "podman", role: { tr: "Root yetkisi gerektirmeyen, daemon'sız konteyner alternatifi için.", en: "Rootless, daemonless container alternative." } },
      { id: "bruno", role: { tr: "REST ve GraphQL API isteklerini kaydedip ekiple paylaşmak için.", en: "Save and share REST and GraphQL API requests with the team." } },
      { id: "dbeaver", role: { tr: "PostgreSQL, MySQL, SQLite ve diğer veritabanlarını tek istemciden yönetmek için.", en: "Manage PostgreSQL, MySQL, SQLite, and other databases from one client." } }
    ],
    extras: [
      { id: "kubectl", role: { tr: "Kubernetes kümelerini komut satırından yönetmek için." } },
      { id: "lazygit", role: { tr: "Terminalde görsel git işlemleri için." } },
      { id: "aider", role: { tr: "Yerel modellerle terminalde kod üretimi ve düzenlemesi için." } }
    ],
    steps: [
      { title: { tr: "Dil ve araç zincirini doğrulayın", en: "Verify language and toolchain" }, text: { tr: "Projede kullanılan dil sürümlerini, paket yöneticilerini, veritabanı sürümlerini ve derleme araçlarını listeleyin; sürüm yöneticisi veya konteynerle sabitleyin.", en: "List language versions, package managers, database versions, and build tools used by the project; pin them with a version manager or container." } },
      { title: { tr: "Editör ve eklentileri kurun", en: "Install editor and extensions" }, text: { tr: "VSCodium veya Neovim tercihinizi yapın; dil sunucuları, biçimlendiriciler ve hata ayıklayıcıları kurun, ayarlarınızı git deposunda saklayın.", en: "Choose VSCodium or Neovim; install language servers, formatters, and debuggers, and keep your settings in a git repository." } },
      { title: { tr: "Kod ve sır yönetimini ayırın", en: "Separate code and secrets" }, text: { tr: "SSH ve GPG anahtarları oluşturun, git imzalamayı yapılandırın ve .env dosyalarını depoya eklemeyin; örnek şablon dosyası kullanın.", en: "Create SSH and GPG keys, configure git signing, and never commit .env files; use a sample template file." } },
      { title: { tr: "Konteyner ve veritabanı ortamını kurun", en: "Set up container and database environment" }, text: { tr: "Docker Compose veya Podman ile proje bağımlılıklarını ayağa kaldırın; veritabanı hacimlerini yedekleyin ve port çakışmalarını kontrol edin.", en: "Bring up project dependencies with Docker Compose or Podman; back up database volumes and check port conflicts." } },
      { title: { tr: "API ve test araçlarını bağlayın", en: "Connect API and test tools" }, text: { tr: "Bruno koleksiyonlarını depoya ekleyin, DBeaver bağlantılarını şifreli parolayla kaydedin ve otomatik testleri CI'da çalıştırın.", en: "Add Bruno collections to the repository, save DBeaver connections with encrypted passwords, and run automated tests in CI." } },
      { title: { tr: "Güvenlik ve bağımlılık taraması", en: "Security and dependency scanning" }, text: { tr: "Bağımlılık kilit dosyalarını commit edin, bilinen zafiyetleri tarayın, güncellemeleri düzenli yapın ve yerel yapay zekâ araçlarına kaynak kod göndermeden önce veri politikasını okuyun.", en: "Commit dependency lock files, scan for known vulnerabilities, update regularly, and read the data policy before sending source code to local AI tools." } }
    ],
    commands: [
      { label: { tr: "Ubuntu / Debian", en: "Ubuntu / Debian" }, cmd: "sudo apt install git build-essential docker.io docker-compose podman", note: { tr: "Temel geliştirme ve konteyner araçları.", en: "Core development and container tools." } },
      { label: { tr: "Flatpak", en: "Flatpak" }, cmd: "flatpak install flathub com.vscodium.codium io.github.bruno.Bruno", note: { tr: "Editör ve API istemcisi.", en: "Editor and API client." } },
      { label: { tr: "Fedora", en: "Fedora" }, cmd: "sudo dnf install git podman podman-compose", note: { tr: "Fedora geliştirme ortamı.", en: "Fedora development environment." } }
    ],
    checklist: {
      tr: ["Dil sürümleri ve bağımlılıklar sabitlendi", "SSH/GPG anahtarları ve git imzası ayarlandı", "Sırlar depodan ayrıldı", "Konteyner ortamı çalışıyor", "Testler ve zafiyet taraması yapıldı"],
      en: ["Language versions and dependencies pinned", "SSH/GPG keys and git signing configured", "Secrets separated from the repo", "Container environment running", "Tests and vulnerability scan completed"]
    },
    pitfalls: {
      tr: ["API anahtarlarını veya .env dosyasını git deposuna eklemek sızıntıya yol açar.", "Bağımlılık sürümlerini sabitlememek ekip arkadaşlarında farklı hatalar üretir.", "Güvenilmeyen tarayıcı eklentileriyle uzak kod çalıştırmak risklidir."],
      en: ["Committing API keys or .env files to git leaks secrets.", "Not pinning dependency versions causes different errors for teammates.", "Running remote code through untrusted browser extensions is risky."]
    },
    articles: ["docker-and-containers-guide", "k3s-kubernetes-gitops-guide", "linux-terminal-guide", "25-linux-terminal-tools", "software-supply-chain-security-provenance-guide"],
    categories: ["development", "terminal", "virtualization"],
    related: ["devops", "data", "it"]
  },
  {
    id: "workstation",
    icon: "cpu",
    tone: "amber",
    group: "tech",
    readMinutes: 57,
    title: { tr: "CAD ve Mühendislik İş İstasyonu", en: "CAD & Engineering Workstations" },
    subtitle: { tr: "3B modelleme, simülasyon, PCB ve teknik çizim", en: "3D modelling, simulation, PCB, and technical drawing" },
    summary: { tr: "FreeCAD, KiCad, OpenSCAD, Blender ve simülasyon araçlarıyla güçlü GPU ve kararlı iş istasyonu gerektiren mühendislik paketi.", en: "An engineering pack for powerful GPU and stable workstations with FreeCAD, KiCad, OpenSCAD, Blender, and simulation tools." },
    overview: {
      tr: [
        "Mühendislik iş istasyonlarında ekran kartı sürücüsü kararlılığı, büyük dosyalarda bellek yönetimi ve CAD/CAE yazılımlarının lisans maliyeti belirleyicidir. Açık kaynak araçlar her alanda ticari muadillerinin yerini tutmasa da mekanik tasarım, PCB, 3B baskı, görselleştirme ve sonlu elemanlar analizinde olgun seçenekler sunar.",
        "Bu paket; iş istasyonu donanımını doğru seçmeyi, GPU sürücüsünü ve OpenGL/Vulkan desteğini doğrulamayı, tasarım dosyalarını sürümlemeyi, CAD verilerini değişim formatlarıyla paylaşmayı ve hesaplama işlerini yerel olarak yönetmeyi kapsar. Ticari müşteri dosyalarıyla çalışıyorsanız ihracat/ithalat testlerini önceden yapın."
      ],
      en: [
        "On engineering workstations, graphics-driver stability, memory handling for large files, and CAD/CAE licence costs are decisive. Open-source tools do not replace commercial counterparts in every domain, but they offer mature options for mechanical design, PCB, 3D printing, visualisation, and finite-element analysis.",
        "This pack covers choosing workstation hardware correctly, verifying the GPU driver and OpenGL/Vulkan support, versioning design files, sharing CAD data in exchange formats, and managing compute jobs locally. If you work with commercial client files, test import/export beforehand."
      ]
    },
    outcomes: {
      tr: ["Kararlı GPU ve büyük dosya performansı elde etmek", "Tasarım ve PCB dosyalarını güvenli biçimde sürümlemek", "Analiz ve simülasyon işlerini yerelde çalıştırmak"],
      en: ["Achieve stable GPU performance and large-file handling", "Version design and PCB files securely", "Run analysis and simulation jobs locally"]
    },
    distros: [
      { id: "ubuntu", reason: { tr: "NVIDIA/AMD sürücüleri, CAD araçları ve üretici destekleriyle en geniş uyumluluğu sunar; LTS tercih edin.", en: "Offers the broadest compatibility with NVIDIA/AMD drivers, CAD tools, and vendor support; prefer LTS." } },
      { id: "fedora", reason: { tr: "Güncel grafik yığını, Wayland ve geliştirici araçlarıyla yeni donanımda güçlü performans sağlar.", en: "Delivers strong performance on new hardware with a current graphics stack, Wayland, and developer tools." } },
      { id: "opensuse-tumbleweed", reason: { tr: "Yeni sürüm araç zincirleri ve sağlam KDE masaüstüyle uzun soluklu iş istasyonu kullanımına uygun.", en: "Suitable for long-lived workstation use with new toolchains and a solid KDE desktop." } }
    ],
    apps: [
      { id: "freecad", role: { tr: "Parametrik 3B mekanik tasarım, montaj ve teknik çizim için.", en: "Parametric 3D mechanical design, assembly, and technical drawing." } },
      { id: "kicad", role: { tr: "Elektronik devre şeması ve PCB tasarımı için profesyonel açık kaynak paket.", en: "Professional open-source suite for circuit schematics and PCB design." } },
      { id: "openscad", role: { tr: "Kod tabanlı parametrik 3B model ve 3B baskı parçaları tasarlamak için.", en: "Script-based parametric 3D models and 3D-printing parts." } },
      { id: "blender", role: { tr: "3B görselleştirme, render, animasyon ve mühendislik sunumları için.", en: "3D visualisation, rendering, animation, and engineering presentations." } },
      { id: "calculix", role: { tr: "Sonlu elemanlar analizi ve yapısal simülasyonlar için.", en: "Finite-element analysis and structural simulation." } },
      { id: "gmsh", role: { tr: "Simülasyonlar için sonlu eleman ağı oluşturmak ve modellemek için.", en: "Generate and model finite-element meshes for simulations." } },
      { id: "paraview", role: { tr: "Büyük simülasyon ve akış verilerini görselleştirip analiz etmek için.", en: "Visualise and analyse large simulation and flow datasets." } },
      { id: "librecad", role: { tr: "2B teknik çizim ve mimari plan dosyalarını açıp düzenlemek için.", en: "Open and edit 2D technical drawings and architectural plans." } }
    ],
    extras: [
      { id: "prusa-slicer", role: { tr: "3B baskı dilimleme ve destek yapısı oluşturma için." } },
      { id: "gerbv", role: { tr: "Üretim öncesi Gerber dosyalarını görüntülemek için." } }
    ],
    steps: [
      { title: { tr: "Donanım ve sürücü gereksinimlerini netleştirin", en: "Clarify hardware and driver requirements" }, text: { tr: "Kullandığınız CAD/CAE yazılımlarının GPU, RAM ve CPU gereksinimlerini listeleyin; NVIDIA kartlarda sürücü sürümünü ve CUDA ihtiyacını önceden kontrol edin.", en: "List the GPU, RAM, and CPU requirements of your CAD/CAE tools; check the driver version and CUDA needs on NVIDIA cards in advance." } },
      { title: { tr: "Canlı ortamda GPU testi yapın", en: "Test the GPU in a live environment" }, text: { tr: "Kurulumdan önce canlı USB'de ekran kartının doğru çözünürlükte ve donanım hızlandırmayla çalıştığını, harici monitörlerin tanındığını doğrulayın.", en: "Before installing, verify on a live USB that the GPU runs at the right resolution with hardware acceleration and that external monitors are detected." } },
      { title: { tr: "Dosya biçimi ve değişim testleri", en: "File format and exchange tests" }, text: { tr: "Müşteriden gelen STEP, IGES, DWG, Gerber ve 3B dosyalarını açıp geri dışa aktarın; katman, ölçü ve malzeme kaybını kontrol edin.", en: "Open and re-export client STEP, IGES, DWG, Gerber, and 3D files; check for lost layers, dimensions, and materials." } },
      { title: { tr: "Tasarım sürümleme ve yedek", en: "Design versioning and backup" }, text: { tr: "Tasarım dosyalarını git LFS veya tarihli klasör düzeniyle saklayın; büyük dosyalar için 3-2-1 yedek ve farklı disk planı uygulayın.", en: "Store design files with git LFS or dated folders; apply 3-2-1 backup and separate-disk plans for large files." } },
      { title: { tr: "Hesaplama işlerini izleyin", en: "Monitor compute jobs" }, text: { tr: "Render ve simülasyon sırasında sıcaklık, bellek ve GPU kullanımını izleyin; uzun işleri gece çalıştıracak şekilde planlayın ve sonuçları sürümleyin.", en: "Monitor temperature, memory, and GPU use during renders and simulations; schedule long jobs overnight and version results." } },
      { title: { tr: "Teslim ve arşiv standardı", en: "Delivery and archive standard" }, text: { tr: "Müşteriye teslim edilecek PDF, STEP ve üretim dosyalarını tek standart altında toplayın; arşivi en az iki ortamda saklayın.", en: "Collect client PDF, STEP, and manufacturing deliverables under one standard; keep the archive on at least two media." } }
    ],
    commands: [
      { label: { tr: "Ubuntu LTS", en: "Ubuntu LTS" }, cmd: "sudo apt install freecad kicad openscad blender", note: { tr: "Temel CAD ve 3B araçlarını kurar.", en: "Installs core CAD and 3D tools." } },
      { label: { tr: "GPU sürücüsü", en: "GPU driver" }, cmd: "ubuntu-drivers devices && sudo ubuntu-drivers autoinstall", note: { tr: "Uygun NVIDIA sürücüsünü önerir ve kurar; yeniden başlatma gerekir.", en: "Recommends and installs the matching NVIDIA driver; reboot required." } },
      { label: { tr: "Grafik bilgisi", en: "Graphics info" }, cmd: "glxinfo -B && vulkaninfo --summary", note: { tr: "OpenGL ve Vulkan desteğini doğrular.", en: "Verifies OpenGL and Vulkan support." } }
    ],
    checklist: {
      tr: ["GPU sürücüsü ve donanım hızlandırma doğrulandı", "Harici monitör ve renk profili ayarlandı", "Müşteri dosyaları açılıp dışa aktarıldı", "Tasarım yedekleme ve sürümleme kuruldu", "Uzun simülasyonlar için sıcaklık izlendi"],
      en: ["GPU driver and hardware acceleration verified", "External monitor and colour profile configured", "Client files opened and re-exported", "Design backup and versioning set up", "Temperature monitored for long simulations"]
    },
    pitfalls: {
      tr: ["Kapalı kaynak sürücüyü güncellemeden çalışmak render ve CAD çökmelerine yol açar.", "Büyük tasarım dosyalarını tek diskte tutmak disk arızasında projeyi bitirir.", "Değişim formatı testi yapmadan müşteriye dosya göndermek ölçü hatalarına neden olur."],
      en: ["Working without updating proprietary drivers causes render and CAD crashes.", "Keeping large designs on a single disk ends the project on drive failure.", "Sending files to a client without exchange-format tests causes dimension errors."]
    },
    articles: ["linux-hardware-drivers-troubleshooting", "linux-storage-filesystems-disk-management", "wayland-vs-x11-guide", "virtual-machines-kvm-qemu-gpu-passthrough", "linux-backup-and-data-recovery"],
    categories: ["graphics3d", "development", "system"],
    related: ["science", "designer", "data"]
  },
  {
    id: "server",
    icon: "server",
    tone: "teal",
    group: "tech",
    readMinutes: 59,
    title: { tr: "Sunucular ve Kendi Kendine Barındırma", en: "Servers & Self-Hosting" },
    subtitle: { tr: "Web servisleri, dosya, e-posta, konteyner ve yedekli altyapı", en: "Web services, files, email, containers, and backed-up infrastructure" },
    summary: { tr: "Kendi sunucunuzda web, bulut, medya ve servisleri güvenli biçimde barındırmak için kurulum, güvenlik, izleme ve yedek paketi.", en: "An install, security, monitoring, and backup pack for safely self-hosting web, cloud, media, and services on your own server." },
    overview: {
      tr: [
        "Kendi sunucunu barındırmak veri üzerinde kontrol kazandırır, ancak güvenlik ve bakım sorumluluğunu da beraberinde getirir. Açık portlar, güncellenmeyen servisler, zayıf SSH ayarları ve yedeksiz diskler en sık görülen sorunlardır. Sağlam bir kurulum; en az yetki, otomatik güncelleme, güvenlik duvarı, yedek ve izleme ile başlar.",
        "Bu paket; Debian tabanlı bir sunucu kurulumunu, SSH sertleştirmeyi, Caddy veya Nginx ile HTTPS yayınını, Docker ile servisleri ayırmayı, Nextcloud/Jellyfin gibi uygulamaları konteynerle çalıştırmayı ve düzenli yedekleri test etmeyi kapsar. Ev sunucusu veya küçük ölçekli bir VPS için uygundur; üretim ortamında değişiklik öncesi anlık görüntü alın."
      ],
      en: [
        "Self-hosting gives control over your data but brings security and maintenance responsibility. Open ports, unpatched services, weak SSH settings, and unbacked disks are the most common problems. A solid setup starts with least privilege, automatic updates, a firewall, backups, and monitoring.",
        "This pack covers a Debian-based server install, SSH hardening, publishing HTTPS with Caddy or Nginx, isolating services with Docker, running apps like Nextcloud/Jellyfin in containers, and testing regular backups. It suits a home server or small VPS; take a snapshot before changes in production."
      ]
    },
    outcomes: {
      tr: ["Güvenli ve güncel bir Linux sunucu işletmek", "Servisleri konteynerle izole edip HTTPS ile yayınlamak", "Yedeklerin geri yüklenebilirliğini düzenli doğrulamak"],
      en: ["Operate a secure, up-to-date Linux server", "Isolate services in containers and publish them over HTTPS", "Regularly verify that backups restore"]
    },
    distros: [
      { id: "debian", reason: { tr: "Kararlı, sade ve uzun destekli yapısıyla sunucu kurulumunda en yaygın güvenilir taban.", en: "The most widely trusted base for server installs with a stable, lean, long-supported design." } },
      { id: "rocky", reason: { tr: "Kurumsal uyumluluk ve uzun yaşam döngüsü gerektiren üretim sunucuları için.", en: "For production servers requiring enterprise compatibility and a long lifecycle." } },
      { id: "ubuntu", reason: { tr: "LTS sürümleri ve geniş bulut/IoT ekosistemiyle küçük sunucu ve VPS'lerde kolay destek.", en: "Easy support on small servers and VPS instances with LTS releases and a broad cloud/IoT ecosystem." } }
    ],
    apps: [
      { id: "caddy", role: { tr: "Otomatik Let's Encrypt HTTPS ve kolay ters vekil yapılandırması için.", en: "Automatic Let's Encrypt HTTPS and simple reverse-proxy configuration." } },
      { id: "nginx", role: { tr: "Web servisleri, statik içerik ve ters vekil için olgun sunucu.", en: "Mature server for web services, static content, and reverse proxying." } },
      { id: "docker", role: { tr: "Servisleri bağımlılıklarıyla konteyner içinde izole çalıştırmak için.", en: "Run services isolated in containers with their dependencies." } },
      { id: "nextcloud", role: { tr: "Dosya, takvim, kişi ve fotoğraf paylaşımını kendi alan adınızda barındırmak için.", en: "Host file, calendar, contact, and photo sharing on your own domain." } },
      { id: "jellyfin", role: { tr: "Kişisel film ve müzik arşivini tarayıcı ve TV uygulamalarından izlemek için.", en: "Stream a personal movie and music archive to browsers and TV apps." } },
      { id: "vaultwarden", role: { tr: "Kendi parola yöneticisi sunucunuzu hafif bir Rust uygulamasıyla çalıştırmak için.", en: "Run your own password-manager server with a lightweight Rust app." } },
      { id: "uptime-kuma", role: { tr: "Servislerin erişilebilirliğini izlemek ve kesintide uyarı almak için.", en: "Monitor service availability and alert on outages." } },
      { id: "borgbackup", role: { tr: "Şifreli, sürümlü ve artımlı yedeklerle veri kaybına karşı korunmak için.", en: "Protect against data loss with encrypted, versioned, incremental backups." } }
    ],
    extras: [
      { id: "tailscale", role: { tr: "Sunucu yönetimini internete açmadan özel ağdan erişim." } },
      { id: "fail2ban", role: { tr: "Başarısız oturum denemelerini engelleyerek SSH ve servisleri korumak için." } },
      { id: "kopia", role: { tr: "Şifreli yedekleri farklı hedeflere kopyalamak için." } }
    ],
    steps: [
      { title: { tr: "Sunucu kurulumu ve ilk sıkılaştırma", en: "Server install and initial hardening" }, text: { tr: "Minimal kurulum yapın, root girişini kilitleyin, SSH anahtar tabanlı girişe geçin, güvenlik duvarında yalnızca gerekli portları açın.", en: "Install minimally, disable root login, switch SSH to key-based login, and open only required ports on the firewall." } },
      { title: { tr: "Alan adı, TLS ve yedekleme temeli", en: "Domain, TLS, and backup foundation" }, text: { tr: "Alan adının A/AAAA kayıtlarını sunucuya yönlendirin, Caddy ile otomatik HTTPS alın; yedek diski veya uzak depolamayı ilk günden yapılandırın.", en: "Point the domain's A/AAAA records to the server, get automatic HTTPS with Caddy, and configure the backup disk or remote storage from day one." } },
      { title: { tr: "Servisleri konteynerle ayırın", en: "Isolate services with containers" }, text: { tr: "Her servisi ayrı Docker Compose projesi ve ayrı kullanıcı/hacimle çalıştırın; veri hacimlerini düzenli yedekleyin ve imajları sürüm etiketiyle sabitleyin.", en: "Run each service as a separate Docker Compose project with its own user/volume; back up data volumes regularly and pin images by version tag." } },
      { title: { tr: "Erişim ve gizlilik ayarları", en: "Access and privacy settings" }, text: { tr: "Yönetim panellerini VPN veya özel ağ arkasına alın, gerekirse çok faktörlü doğrulama kullanın; günlüklerde kişisel veri tutmamaya dikkat edin.", en: "Put admin panels behind a VPN or private network, use multi-factor authentication where possible, and avoid storing personal data in logs." } },
      { title: { tr: "İzleme, güncelleme ve uyarılar", en: "Monitoring, updates, and alerts" }, text: { tr: "Uptime Kuma ile servis erişimini, disk kullanımını ve sertifika sürelerini izleyin; güvenlik güncellemelerini düzenli uygulayın, haberleşme kanalını test edin.", en: "Monitor service uptime, disk usage, and certificate expiry with Uptime Kuma; apply security updates regularly and test the alert channel." } },
      { title: { tr: "Yedekten geri yükleme provası", en: "Restore rehearsal from backup" }, text: { tr: "Borg yedeğinden farklı bir dizine veya makineye geri yükleme yapın; geri dönüş süresini ölçün ve prosedürü belgeleyin.", en: "Restore from the Borg backup to another directory or machine; measure recovery time and document the procedure." } }
    ],
    commands: [
      { label: { tr: "Debian / Ubuntu", en: "Debian / Ubuntu" }, cmd: "sudo apt update && sudo apt install caddy nginx docker.io docker-compose borgbackup", note: { tr: "Sunucu servisleri ve yedekleme temeli.", en: "Server services and backup foundation." } },
      { label: { tr: "SSH sertleştirme", en: "SSH hardening" }, cmd: "sudo sed -i 's/^#\\?PermitRootLogin.*/PermitRootLogin no/' /etc/ssh/sshd_config && sudo systemctl reload ssh", note: { tr: "Root ile SSH girişini kapatır; önce anahtar girişini test edin.", en: "Disables root SSH login; test key-based login first." } },
      { label: { tr: "Güvenlik duvarı", en: "Firewall" }, cmd: "sudo ufw allow OpenSSH && sudo ufw allow 80,443/tcp && sudo ufw enable", note: { tr: "Yalnızca SSH, HTTP ve HTTPS portlarını açar.", en: "Opens only SSH, HTTP, and HTTPS ports." } }
    ],
    checklist: {
      tr: ["SSH anahtar girişi ve root kilidi açıldı", "HTTPS sertifikası otomatik yenileniyor", "Veri hacimleri yedekleniyor", "İzleme ve uyarılar çalışıyor", "Geri yükleme provası yapıldı"],
      en: ["SSH key login and root lock enabled", "HTTPS certificate renews automatically", "Data volumes backed up", "Monitoring and alerts working", "Restore rehearsal completed"]
    },
    pitfalls: {
      tr: ["Yönetim panellerini herkese açık bırakmak otomatik saldırılara davetiye çıkarır.", "Yedekleri sunucunun kendi diskinde tutmak disk arızasında işe yaramaz.", "İmaj etiketlerini sabitlemeden güncelleme yapmak beklenmedik sürüm kırılmalarına yol açar."],
      en: ["Exposing admin panels to the public invites automated attacks.", "Keeping backups on the server's own disk fails when the disk dies.", "Updating without pinning image tags causes unexpected version breakage."]
    },
    articles: ["build-your-own-home-server", "build-your-own-vpn-server", "docker-and-containers-guide", "self-hosted-cloud-photos-nextcloud-immich", "self-hosted-email-server", "linux-backup-and-data-recovery"],
    categories: ["networking", "virtualization", "system"],
    related: ["devops", "it", "home"]
  },
  {
    id: "devops",
    icon: "cloud",
    tone: "amber",
    group: "tech",
    readMinutes: 57,
    title: { tr: "DevOps ve Bulut Mühendisleri", en: "DevOps & Cloud Engineers" },
    subtitle: { tr: "Kubernetes, CI/CD, altyapı kodu ve gözlemlenebilirlik", en: "Kubernetes, CI/CD, infrastructure as code, and observability" },
    summary: { tr: "Konteyner orkestrasyonu, GitOps, altyapı otomasyonu, izleme ve tedarik zinciri güvenliği için ileri düzey DevOps paketi.", en: "An advanced DevOps pack for container orchestration, GitOps, infrastructure automation, monitoring, and supply-chain security." },
    overview: {
      tr: [
        "DevOps pratiği; tekrarlanabilir altyapı, otomatik test ve dağıtım, gözlemlenebilirlik ve hızlı geri dönüş yeteneğine dayanır. Bulut maliyetleri ve tedarikçi kilitlenmesi arttıkça kurumlar hem bulutta hem kendi veri merkezinde çalışabilen açık standartlara yöneliyor. Kubernetes, konteynerler ve altyapı kodu bu geçişin merkezindedir.",
        "Bu paket; k3s veya Docker ile küçük bir küme kurmayı, manifestoları Git ile yönetmeyi, Helm ve Kustomize ile sürümlemeyi, Prometheus/Grafana ile izlemeyi ve imaj tedarik zincirini imzalamayı kapsar. Üretimde değişiklik yapmadan önce laboratuvarda felaket senaryoları ve geri dönüş testleri yapın."
      ],
      en: [
        "DevOps relies on reproducible infrastructure, automated testing and delivery, observability, and the ability to roll back quickly. As cloud costs and vendor lock-in grow, organisations are moving to open standards that run both in the cloud and in their own data centres. Kubernetes, containers, and infrastructure as code sit at the centre of this shift.",
        "This pack covers standing up a small cluster with k3s or Docker, managing manifests in Git, versioning with Helm and Kustomize, monitoring with Prometheus/Grafana, and signing the image supply chain. Before changing production, rehearse disaster scenarios and rollback in a lab."
      ]
    },
    outcomes: {
      tr: ["Git tabanlı tekrarlanabilir dağıtım akışı kurmak", "Küme ve servis sağlığını ölçülebilir hale getirmek", "Konteyner imajlarını ve tedarik zincirini güvenceye almak"],
      en: ["Build a Git-based reproducible delivery pipeline", "Make cluster and service health measurable", "Secure container images and the supply chain"]
    },
    distros: [
      { id: "ubuntu", reason: { tr: "Bulut imajları, Kubernetes araçları ve CI çalıştırıcılarıyla en geniş uyumluluk.", en: "The broadest compatibility with cloud images, Kubernetes tools, and CI runners." } },
      { id: "debian", reason: { tr: "Kararlı ve hafif sunucu düğümleri için güvenilir temel.", en: "A reliable base for stable, lean server nodes." } },
      { id: "fedora", reason: { tr: "Güncel Podman, Buildah ve SELinux araçlarıyla tedarik zinciri ve güvenlik odaklı geliştirme için.", en: "For supply-chain and security-focused development with current Podman, Buildah, and SELinux tools." } }
    ],
    apps: [
      { id: "k3s", role: { tr: "Düşük kaynaklı Kubernetes kümesini tek komutla kurup yönetmek için.", en: "Install and manage a low-resource Kubernetes cluster with one command." } },
      { id: "kubectl", role: { tr: "Küme kaynaklarını incelemek, uygulamak ve hata ayıklamak için.", en: "Inspect, apply, and debug cluster resources." } },
      { id: "helm", role: { tr: "Uygulama manifestolarını paketleyip sürümlemek için.", en: "Package and version application manifests." } },
      { id: "docker", role: { tr: "Yerel imaj derlemek, çalıştırmak ve kayıt defterine göndermek için.", en: "Build and run local images and push them to a registry." } },
      { id: "ansible", role: { tr: "Sunucu ve küme düğümlerinin başlangıç yapılandırmasını yönetmek için.", en: "Manage initial configuration of servers and cluster nodes." } },
      { id: "portainer", role: { tr: "Konteyner ve kümeleri web arayüzünden görselleştirmek için.", en: "Visualise containers and clusters through a web UI." } },
      { id: "prometheus", role: { tr: "Metrik toplamak, uyarı kuralları tanımlamak için.", en: "Collect metrics and define alert rules." } },
      { id: "grafana", role: { tr: "Metrik ve günlükleri panolarda birleştirmek için.", en: "Combine metrics and logs on dashboards." } }
    ],
    extras: [
      { id: "gitea", role: { tr: "Kendi CI/CD depolarınızı barındırmak için." } },
      { id: "lazydocker", role: { tr: "Terminalden konteyner yönetimi ve günlük takibi." } },
      { id: "skopeo", role: { tr: "İmaj kopyalama, inceleme ve arşivleme için." } }
    ],
    steps: [
      { title: { tr: "Ortam ve maliyet sınırlarını belirleyin", en: "Define environment and cost limits" }, text: { tr: "Geliştirme, test ve üretim ortamlarını ayırın; bulut harcama limitlerini ve veri ikametgâhı gereksinimlerini yazılı hale getirin.", en: "Separate development, staging, and production; document cloud spending limits and data-residency requirements." } },
      { title: { tr: "Altyapıyı kodla ve sürümle", en: "Codify and version infrastructure" }, text: { tr: "Düğüm ve küme kurulumunu Ansible veya benzeri araçlarla kodlayın; tüm manifestoları Git deposunda inceleyin ve değişiklikleri dal üzerinden yapın.", en: "Codify node and cluster setup with Ansible or similar tools; review all manifests in a Git repository and make changes through branches." } },
      { title: { tr: "Küçük bir k3s kümesi kurun", en: "Stand up a small k3s cluster" }, text: { tr: "Tek düğümlü test kümesiyle başlayın, kalıcı hacimleri ve giriş denetleyicisini yapılandırın; uygulamayı iki ortamda ayrı namespace'lere dağıtın.", en: "Start with a single-node test cluster, configure persistent volumes and an ingress controller, and deploy the app into separate namespaces in two environments." } },
      { title: { tr: "Gözlemlenebilirlik ve uyarılar", en: "Observability and alerts" }, text: { tr: "Prometheus ve Grafana ile düğüm, pod ve uygulama metriklerini toplayın; bellek baskısı, yeniden başlatma döngüsü ve sertifika süresi için uyarı kurun.", en: "Collect node, pod, and application metrics with Prometheus and Grafana; alert on memory pressure, restart loops, and certificate expiry." } },
      { title: { tr: "Tedarik zinciri güvenliği", en: "Supply-chain security" }, text: { tr: "İmajları sürüm etiketiyle sabitleyin, SBOM üretin, imzalama ve imza doğrulamasını CI'a ekleyin; gizli anahtarları depodan ve imajdan uzak tutun.", en: "Pin images by version tag, generate SBOMs, and add signing and verification to CI; keep secrets out of repositories and images." } },
      { title: { tr: "Felaket ve geri dönüş tatbikatı", en: "Disaster and rollback drill" }, text: { tr: "Bir düğümü kapatıp kümenin toparlanmasını izleyin, yedekten geri yükleyin ve önceki sürüme geri dönüşü test edin; süreyi belgeleyin.", en: "Shut down a node and watch the cluster recover, restore from backup, and test rolling back to the previous version; document the time." } }
    ],
    commands: [
      { label: { tr: "k3s kurulumu", en: "k3s install" }, cmd: "curl -sfL https://get.k3s.io | sh -", note: { tr: "Test kümesi için tek düğümlü k3s kurar; üretimde ayarları gözden geçirin.", en: "Installs single-node k3s for testing; review settings for production." } },
      { label: { tr: "Küme durumu", en: "Cluster status" }, cmd: "sudo k3s kubectl get nodes,pods --all-namespaces", note: { tr: "Düğüm ve pod durumunu listeler.", en: "Lists node and pod status." } },
      { label: { tr: "Konteyner derleme", en: "Build container" }, cmd: "docker build -t registry.example.com/app:1.0.0 . && docker push registry.example.com/app:1.0.0", note: { tr: "İmajı sabit etiketle derleyip gönderir.", en: "Builds and pushes the image with a fixed tag." } }
    ],
    checklist: {
      tr: ["Ortamlar ve harcama limitleri ayrıldı", "Manifestolar git dalından geçti", "Test kümesi ve giriş çalışıyor", "Metrik ve uyarılar tanımlandı", "Geri dönüş ve felaket tatbikatı yapıldı"],
      en: ["Environments and spend limits separated", "Manifests went through a git branch", "Test cluster and ingress working", "Metrics and alerts defined", "Rollback and disaster drill completed"]
    },
    pitfalls: {
      tr: ["Gizli anahtarları Kubernetes manifestosuna düz metin koymak depo sızıntısında felakete yol açar.", "Etiketsiz latest imajı kullanmak geri dönüşü belirsizleştirir.", "Uyarı ve günlük maliyetlerini sınırlamamak gözlemlenebilirliği pahalı hale getirir."],
      en: ["Putting plaintext secrets in Kubernetes manifests turns a repo leak into a disaster.", "Using untagged latest images makes rollback unpredictable.", "Not capping alert and log costs makes observability expensive."]
    },
    articles: ["k3s-kubernetes-gitops-guide", "docker-and-containers-guide", "linux-automation-bash-systemd-ansible", "software-supply-chain-security-provenance-guide", "advanced-network-security-lab-guide"],
    categories: ["virtualization", "networking", "development"],
    related: ["developers", "security", "server"]
  },
  {
    id: "security",
    icon: "shield-check",
    tone: "teal",
    group: "tech",
    readMinutes: 60,
    title: { tr: "Siber Güvenlik Uzmanları", en: "Cybersecurity Professionals" },
    subtitle: { tr: "Sızma testi, adli analiz, ağ izleme ve güvenlik laboratuvarı", en: "Penetration testing, forensics, network monitoring, and security labs" },
    summary: { tr: "Kali, Parrot ve izole laboratuvarlarla sızma testi, ağ analizi, tersine mühendislik ve olay müdahalesi için profesyonel paket.", en: "A professional pack for penetration testing, network analysis, reverse engineering, and incident response with Kali, Parrot, and isolated labs." },
    overview: {
      tr: [
        "Siber güvenlik çalışması hem teknik araç bilgisi hem de disiplinli süreç gerektirir: kapsam ve yetki belgesi olmadan test yapılmaz, bulgular kanıt zinciriyle kaydedilir ve müşteri sistemleri izole laboratuvarda incelenir. Açık kaynak araçlar, güvenlik uzmanına şeffaf, denetlenebilir ve özelleştirilebilir bir araç seti sunar.",
        "Bu paket; sanal laboratuvar kurmayı, sızma testi araç zincirini, trafik analizi ve günlük incelemeyi, dosya ve bellek adli analizini, parola denetimi ve tersine mühendisliği, ayrıca raporlama ve yetki belgesi süreçlerini kapsar. Üretim ağlarında test yapmadan önce yazılı yetki ve kapsam dokümanı hazırlayın."
      ],
      en: [
        "Cybersecurity work requires both tool knowledge and disciplined process: no testing without scope and written authorisation, findings recorded with a chain of custody, and client systems examined in isolated labs. Open-source tools give security professionals a transparent, auditable, customisable toolkit.",
        "This pack covers building a virtual lab, the penetration-testing tool chain, traffic analysis and log review, file and memory forensics, password auditing and reverse engineering, plus reporting and authorisation processes. Prepare a written scope and authorisation document before testing production networks."
      ]
    },
    outcomes: {
      tr: ["İzole ve tekrarlanabilir güvenlik laboratuvarı kurmak", "Bulgu ve kanıtları düzenli, raporlanabilir tutmak", "Ağ ve uç nokta olaylarına hızlı müdahale etmek"],
      en: ["Build an isolated, reproducible security lab", "Keep findings and evidence organised and reportable", "Respond quickly to network and endpoint incidents"]
    },
    distros: [
      { id: "kali", reason: { tr: "Hazır gelen sızma testi araçları, belgeleri ve canlı mod seçenekleriyle eğitim ve danışmanlık için standart.", en: "A standard for training and consulting with preinstalled penetration-testing tools, docs, and live options." } },
      { id: "parrot-os", reason: { tr: "Hafif masaüstü, gizlilik araçları ve güvenlik testi paketleriyle alternatif dağıtım.", en: "An alternative with a lightweight desktop, privacy tools, and security testing packages." } },
      { id: "debian", reason: { tr: "Kendi özel laboratuvar ve üretim istasyonunuzu sade ve denetlenebilir biçimde kurmak için.", en: "For building a clean, auditable custom lab or production workstation." } }
    ],
    apps: [
      { id: "nmap", role: { tr: "Ağ keşfi, port tarama, servis ve işletim sistemi parmak izi çıkarma için.", en: "Network discovery, port scanning, service and OS fingerprinting." } },
      { id: "wireshark", role: { tr: "Paket yakalama, protokol çözümleme ve ağ anomali incelemesi için.", en: "Packet capture, protocol decoding, and network anomaly investigation." } },
      { id: "metasploit-framework", role: { tr: "Yetkili sızma testlerinde zafiyet doğrulama ve istismar çerçevesi için.", en: "Vulnerability validation and exploitation framework for authorised tests." } },
      { id: "zaproxy", role: { tr: "Web uygulamalarında oturum, giriş ve zafiyet testleri için.", en: "Session, authentication, and vulnerability testing for web apps." } },
      { id: "hashcat", role: { tr: "Yetkili parola denetimlerinde parola gücünü sınamak için.", en: "Test password strength in authorised password audits." } },
      { id: "ghidra", role: { tr: "İkili dosyaları tersine mühendislikle incelemek için.", en: "Inspect binaries through reverse engineering." } },
      { id: "volatility3", role: { tr: "Bellek görüntülerinden olay ve zararlı süreç analizi yapmak için.", en: "Analyse incidents and malicious processes from memory images." } },
      { id: "autopsy", role: { tr: "Disk imajlarında dosya, zaman çizelgesi ve kanıt incelemesi için.", en: "Examine files, timelines, and evidence in disk images." } }
    ],
    extras: [
      { id: "qemu", role: { tr: "İzole analiz ve kötü amaçlı yazılım laboratuvarı sanal makineleri için." } },
      { id: "keepassxc", role: { tr: "Müşteri parolaları ve laboratuvar kimlik bilgileri için." } },
      { id: "wireguard", role: { tr: "Laboratuvara güvenli uzaktan erişim tüneli." } }
    ],
    steps: [
      { title: { tr: "Yetki, kapsam ve kuralları yazın", en: "Write authorisation, scope, and rules" }, text: { tr: "Test edilecek hedefleri, yasak işlemleri, zaman penceresini, acil iletişim kişisini ve bulgu gizliliğini içeren yazılı kapsam dokümanı olmadan başlamayın.", en: "Do not start without a written scope document covering targets, prohibited actions, time window, emergency contact, and finding confidentiality." } },
      { title: { tr: "İzole laboratuvar kurun", en: "Build an isolated lab" }, text: { tr: "Kali/Parrot ve hedef sanal makinelerini ana ağdan ayrı bir NAT veya yalıtılmış ağda çalıştırın; anlık görüntüleri temiz durumdan alın.", en: "Run Kali/Parrot and target VMs on a separate NAT or isolated network away from the main LAN; take snapshots from a clean state." } },
      { title: { tr: "Keşif ve zafiyet doğrulama", en: "Discovery and vulnerability validation" }, text: { tr: "Nmap ile kapsam içi hedefleri tarayın, bulguları doğrulayın ve her adımı zaman damgası ve komut çıktısıyla kaydedin; otomatik tarayıcı çıktısını doğrulamadan raporlamayın.", en: "Scan in-scope targets with Nmap, validate findings, and record each step with timestamps and command output; never report automated scanner output without validation." } },
      { title: { tr: "Kanıt ve raporlama disiplini", en: "Evidence and reporting discipline" }, text: { tr: "Kanıt dosyalarını hash ile saklayın, bulguları önem derecesi ve yeniden üretim adımlarıyla yazın; müşteri verisini yalnızca yetkili ortamlarda tutun.", en: "Store evidence files with hashes, write findings with severity and reproduction steps, and keep client data only in authorised environments." } },
      { title: { tr: "İzleme ve olay müdahalesi", en: "Monitoring and incident response" }, text: { tr: "Ağ ve uç nokta günlüklerini merkezi toplayın, IoC avcılığı ve adli imaj alma adımlarını belgeleyin; adli imaj alırken yazma koruması kullanın.", en: "Centralise network and endpoint logs, document IoC hunting and forensic imaging steps, and use write blockers when imaging evidence." } },
      { title: { tr: "Yetki kapsamını kapatın", en: "Close out the engagement" }, text: { tr: "Müşteriyle bulguları gözden geçirin, istismar edilebilirliği doğrulayın, düzeltme önerileri ve yeniden test planını yazılı teslim edin; geçici erişimleri kapatın.", en: "Review findings with the client, verify exploitability, deliver remediation advice and a retest plan in writing, and revoke temporary access." } }
    ],
    commands: [
      { label: { tr: "Kali / Parrot", en: "Kali / Parrot" }, cmd: "sudo apt update && sudo apt install nmap wireshark zaproxy hashcat john", note: { tr: "Temel güvenlik analizi araçları.", en: "Core security analysis tools." } },
      { label: { tr: "İzole sanal makine", en: "Isolated VM" }, cmd: "qemu-img create -f qcow2 lab.img 30G", note: { tr: "Laboratuvar için sanal disk oluşturur.", en: "Creates a virtual disk for the lab." } },
      { label: { tr: "Kanıt hash değeri", en: "Evidence hash" }, cmd: "sha256sum disk.img > disk.img.sha256 && sha256sum -c disk.img.sha256", note: { tr: "Kanıt dosyasının bütünlüğünü doğrular.", en: "Verifies evidence file integrity." } }
    ],
    checklist: {
      tr: ["Yazılı kapsam ve yetki alındı", "Laboratuvar ana ağdan izole", "Bulgular doğrulandı ve kanıt hashlendi", "Rapor ve düzeltme önerileri teslim edildi", "Geçici erişimler kapatıldı"],
      en: ["Written scope and authorisation obtained", "Lab isolated from main network", "Findings validated and evidence hashed", "Report and remediation delivered", "Temporary access revoked"]
    },
    pitfalls: {
      tr: ["Kapsam dışı sisteme dokunmak hukuki sorumluluk doğurur.", "Doğrulanmamış tarayıcı çıktısını rapora koymak itibar kaybettirir.", "Müşteri verisini kişisel cihazda tutmak gizlilik sözleşmesini ihlal eder."],
      en: ["Touching out-of-scope systems creates legal liability.", "Putting unvalidated scanner output in a report damages credibility.", "Keeping client data on a personal device breaches confidentiality."]
    },
    articles: ["network-security-and-pentest-basics", "advanced-network-security-lab-guide", "digital-forensics-incident-response-guide", "reverse-engineering-guide", "privacy-and-security-guide", "software-supply-chain-security-provenance-guide"],
    categories: ["hacking", "privacy", "networking"],
    related: ["devops", "it", "privacy"]
  },
  {
    id: "data",
    icon: "database",
    tone: "amber",
    group: "tech",
    readMinutes: 58,
    title: { tr: "Veri Bilimciler ve Yapay Zekâ", en: "Data Scientists & AI" },
    subtitle: { tr: "Yerel modeller, veri işleme, MLOps ve gizli veriyle çalışma", en: "Local models, data processing, MLOps, and working with private data" },
    summary: { tr: "Yerel LLM'ler, Jupyter, PyTorch, vektör veritabanı ve görsel üretim araçlarıyla veri ve yapay zekâ paketi.", en: "A data and AI pack with local LLMs, Jupyter, PyTorch, a vector database, and image-generation tools." },
    overview: {
      tr: [
        "Veri ve yapay zekâ çalışmalarında donanım, veri gizliliği ve model lisansları aynı anda yönetilmelidir. Bulut API'lerine gönderilemeyecek hassas veriler için yerel modeller ve çevrimdışı araçlar gerekir; buna karşılık GPU bellek sınırı model boyutunu ve kuantizasyon seçimini belirler.",
        "Bu paket; yerel sohbet ve kod modellerini çalıştırmayı, Python tabanlı veri analizi ve görselleştirmeyi, deney takibi ve veri sürümlemeyi, etiketleme ve vektör arama ile RAG kurmayı, görsel üretimde açık modelleri kullanmayı kapsar. Model lisanslarını ve veri saklama kurallarını proje başında netleştirin."
      ],
      en: [
        "In data and AI work, hardware, data privacy, and model licences must be managed together. Sensitive data that cannot go to cloud APIs needs local models and offline tooling; GPU memory limits, meanwhile, determine model size and quantisation choices.",
        "This pack covers running local chat and code models, Python data analysis and visualisation, experiment tracking and data versioning, labelling and vector search for RAG, and using open models for image generation. Clarify model licences and data-retention rules at the start of each project."
      ]
    },
    outcomes: {
      tr: ["Hassas veriyi dışarı göndermeden yerel model çalıştırmak", "Deneyleri ve veri kümelerini tekrarlanabilir biçimde izlemek", "Görsel ve metin üretiminde açık lisanslı modelleri kullanmak"],
      en: ["Run local models without sending sensitive data out", "Track experiments and datasets reproducibly", "Use openly licensed models for image and text generation"]
    },
    distros: [
      { id: "ubuntu", reason: { tr: "CUDA, PyTorch ve GPU sürücüleriyle en geniş uyumluluk; LTS sürümleri araştırma için kararlıdır.", en: "The broadest compatibility with CUDA, PyTorch, and GPU drivers; LTS releases are stable for research." } },
      { id: "fedora", reason: { tr: "Güncel Python/Rust ekosistemi ve konteyner araçlarıyla geliştirme ortamlarına uygundur.", en: "Suitable for development environments with a current Python/Rust ecosystem and container tools." } },
      { id: "pop-os", reason: { tr: "GPU sürücüleri hazır gelen ve masaüstü kullanımı kolay bir dağıtım; veri bilimciler için hızlı başlangıç sağlar.", en: "Ships with GPU drivers ready and an easy desktop; gives data scientists a quick start." } }
    ],
    apps: [
      { id: "ollama", role: { tr: "Açık ağırlıklı modelleri yerelde tek komutla indirip çalıştırmak için.", en: "Download and run open-weight models locally with one command." } },
      { id: "open-webui", role: { tr: "Yerel modeller için sohbet, RAG ve kullanıcı yönetimi arayüzü kurmak için.", en: "Set up a chat, RAG, and user-management interface for local models." } },
      { id: "jupyterlab", role: { tr: "Python ve R ile etkileşimli veri analizi, not defterleri ve görselleştirme için.", en: "Interactive data analysis, notebooks, and visualisation with Python and R." } },
      { id: "pytorch", role: { tr: "Derin öğrenme modelleri geliştirmek ve eğitmek için.", en: "Develop and train deep-learning models." } },
      { id: "scikit-learn", role: { tr: "Sınıflandırma, regresyon ve kümeleme gibi klasik makine öğrenmesi görevleri için.", en: "Classic machine learning such as classification, regression, and clustering." } },
      { id: "mlflow", role: { tr: "Deney, model ve parametre takibini merkezi hale getirmek için.", en: "Centralise experiment, model, and parameter tracking." } },
      { id: "comfyui", role: { tr: "Düğüm tabanlı akışlarla yerel görsel üretim ve düzenleme için.", en: "Local image generation and editing with node-based workflows." } },
      { id: "qdrant", role: { tr: "RAG ve anlamsal arama için vektör veritabanı çalıştırmak için.", en: "Run a vector database for RAG and semantic search." } }
    ],
    extras: [
      { id: "label-studio", role: { tr: "Veri kümesi etiketleme ve denetim iş akışları için." } },
      { id: "dvc", role: { tr: "Veri kümeleri ve model dosyalarını sürümlemek için." } },
      { id: "tensorboard", role: { tr: "Eğitim metriklerini görselleştirmek için." } }
    ],
    steps: [
      { title: { tr: "Veri sınıflandırması ve gizlilik sınırı", en: "Data classification and privacy boundary" }, text: { tr: "Hangi verilerin kişisel, ticari sır veya açık veri olduğunu belirleyin; dış model API'lerine hangi verilerin gönderilebileceğini yazılı kuralla sınırlandırın.", en: "Classify data as personal, trade secret, or open; define in writing what may be sent to external model APIs." } },
      { title: { tr: "Donanım ve model boyutu planlayın", en: "Plan hardware and model size" }, text: { tr: "GPU VRAM veya CPU RAM sınırını ölçün; modelin kuantizasyon seçeneklerini ve bağlam uzunluğunun bellek maliyetini hesaplayın.", en: "Measure GPU VRAM or CPU RAM limits; calculate quantisation options and the memory cost of context length." } },
      { title: { tr: "Python ortamını izole edin", en: "Isolate the Python environment" }, text: { tr: "Her proje için sanal ortam veya konteyner kullanın, paket sürümlerini requirements/cuda dosyasıyla sabitleyin ve GPU sürücüsünü test edin.", en: "Use a virtual environment or container per project, pin package versions in requirements/cuda files, and test the GPU driver." } },
      { title: { tr: "Yerel LLM ve RAG kurun", en: "Set up local LLM and RAG" }, text: { tr: "Ollama ile model çekin, Open WebUI veya API üzerinden bağlanın; belgelerinizi vektör veritabanına indeksleyip kaynak gösteren yanıt akışı test edin.", en: "Pull a model with Ollama, connect via Open WebUI or the API, index your documents into the vector database, and test a cited-answer flow." } },
      { title: { tr: "Deney ve veri sürümleme", en: "Experiment and data versioning" }, text: { tr: "MLflow ile parametre ve metrikleri kaydedin, veri kümelerini DVC ile sürümleyin; rastgelelik tohumunu sabitleyerek sonuçları tekrar üretin.", en: "Log parameters and metrics with MLflow, version datasets with DVC, and fix random seeds to reproduce results." } },
      { title: { tr: "Lisans, güvenlik ve yayın", en: "Licence, security, and release" }, text: { tr: "Model ve veri lisanslarını uyumluluk açısından inceleyin, istem enjeksiyonuna karşı girdi doğrulaması ekleyin ve sonuçları kaynak kodla birlikte belgeleyin.", en: "Review model and dataset licences for compliance, add input validation against prompt injection, and document results alongside source code." } }
    ],
    commands: [
      { label: { tr: "Yerel model", en: "Local model" }, cmd: "curl -fsSL https://ollama.com/install.sh | sh && ollama pull llama3.2", note: { tr: "Ollama kurar ve örnek açık modeli indirir.", en: "Installs Ollama and downloads a sample open model." } },
      { label: { tr: "Python ortamı", en: "Python environment" }, cmd: "python3 -m venv .venv && source .venv/bin/activate && pip install torch scikit-learn jupyterlab", note: { tr: "İzole ortamda temel veri bilimi paketlerini kurar.", en: "Installs core data-science packages in an isolated environment." } },
      { label: { tr: "GPU kontrolü", en: "GPU check" }, cmd: "nvidia-smi", note: { tr: "GPU bellek ve sıcaklık durumunu gösterir.", en: "Shows GPU memory and temperature status." } }
    ],
    checklist: {
      tr: ["Veri sınıflandırması yazıldı", "Donanım ve model boyutu test edildi", "Python ortamı ve sürümler sabitlendi", "Deneyler ve veri kümeleri sürümlendi", "Model lisansları incelendi"],
      en: ["Data classification written", "Hardware and model size tested", "Python environment and versions pinned", "Experiments and datasets versioned", "Model licences reviewed"]
    },
    pitfalls: {
      tr: ["Hassas veriyi bulut API'sine göndermek KVKK veya sözleşme ihlali doğurabilir.", "GPU belleğini aşan model yüklemek süreci çökertir.", "Lisansı belirsiz modeli ürüne gömmek hukuki risk yaratır."],
      en: ["Sending sensitive data to a cloud API may breach privacy law or contracts.", "Loading a model beyond GPU memory crashes the process.", "Embedding a model with unclear licensing in a product creates legal risk."]
    },
    articles: ["run-open-source-ai-locally", "local-ai-image-generation", "best-40-open-source-llms", "docker-and-containers-guide", "virtual-machines-kvm-qemu-gpu-passthrough"],
    categories: ["ai", "development", "virtualization"],
    related: ["researcher", "devops", "science"]
  },
  {
    id: "science",
    icon: "flask",
    tone: "teal",
    group: "tech",
    readMinutes: 56,
    title: { tr: "Bilim İnsanları ve Laboratuvarlar", en: "Scientists & Laboratories" },
    subtitle: { tr: "Veri analizi, simülasyon, ölçüm kontrolü ve açık bilim", en: "Data analysis, simulation, instrument control, and open science" },
    summary: { tr: "Laboratuvar verisi analizi, istatistik, kimyasal modelleme, elektronik ölçüm ve açık bilim araçları için araştırma paketi.", en: "A research pack for lab data analysis, statistics, chemical modelling, electronics measurement, and open-science tools." },
    overview: {
      tr: [
        "Laboratuvar ve saha araştırmalarında tekrarlanabilirlik, ölçüm doğruluğu ve verinin uzun süreli saklanması esastır. Cihaz bağlantıları (USB, seri port, GPIB), özel sürücüler ve tescilli analiz yazılımları geçişin en zor kısmıdır; bu yüzden önce veri analizi ve yazım tarafını taşımak, cihazları ise ayrı bir doğrulama sürecine almak gerekir.",
        "Bu paket; istatistik ve sembolik matematik, veri görselleştirme, kimyasal molekül ve moleküler görselleştirme, elektronik ölçüm, yazım ve kaynak yönetimini kapsar. Açık bilim ilkeleri doğrultusunda veri ve analiz betiklerini lisanslayıp arşivlemek, hem bilimin güvenilirliğini hem de sizin çalışmanızın görünürlüğünü artırır."
      ],
      en: [
        "In laboratory and field research, reproducibility, measurement accuracy, and long-term data preservation are essential. Instrument connections (USB, serial, GPIB), proprietary drivers, and vendor analysis software are the hardest part of migration, so migrate data analysis and writing first and put instruments through a separate validation process.",
        "This pack covers statistics and symbolic maths, data visualisation, chemical molecule and molecular visualisation, electronics measurement, writing, and reference management. Licensing and archiving data and scripts under open-science principles improves both scientific reliability and the visibility of your work."
      ]
    },
    outcomes: {
      tr: ["Ölçüm ve analiz betiklerini tekrarlanabilir hale getirmek", "Veri görselleştirme ve istatistiksel analizi özgür araçlarla yapmak", "Araştırma verisini açık ve arşivlenebilir biçimde saklamak"],
      en: ["Make measurement and analysis scripts reproducible", "Perform data visualisation and statistical analysis with free tools", "Store research data openly and archivably"]
    },
    distros: [
      { id: "ubuntu", reason: { tr: "Bilimsel yazılım depoları, cihaz sürücüleri ve üniversite desteğiyle araştırma istasyonlarında en yaygın seçim.", en: "The most common choice on research workstations with scientific repositories, device drivers, and university support." } },
      { id: "fedora", reason: { tr: "Güncel bilimsel kütüphaneler ve geliştirici araçlarıyla hesaplamalı bilim için güçlü.", en: "Strong for computational science with current scientific libraries and developer tools." } },
      { id: "debian", reason: { tr: "Uzun destekli laboratuvar sunucuları ve tekrarlanabilir ortamlar için kararlı taban.", en: "A stable base for long-lived lab servers and reproducible environments." } }
    ],
    apps: [
      { id: "octave", role: { tr: "MATLAB uyumlu betiklerle sayısal hesaplama, matris işlemleri ve veri analizi için.", en: "Numerical computing, matrix operations, and data analysis with MATLAB-compatible scripts." } },
      { id: "scilab", role: { tr: "Mühendislik ve bilimsel hesaplamalarda modelleme ve kontrol tasarımı için.", en: "Modelling and control design in engineering and scientific computing." } },
      { id: "r-base", role: { tr: "İstatistiksel testler, biyoistatistik ve veri görselleştirme için.", en: "Statistical tests, biostatistics, and data visualisation." } },
      { id: "maxima", role: { tr: "Sembolik matematik, türev, integral ve denklem çözümleri için.", en: "Symbolic mathematics, derivatives, integrals, and equation solving." } },
      { id: "jupyterlab", role: { tr: "Python ile ölçüm verisi işleme, grafik ve paylaşılabilir not defterleri için.", en: "Process measurement data, plot, and share notebooks with Python." } },
      { id: "avogadro", role: { tr: "Molekül modelleri, kimyasal yapılar ve bağ açılarını görselleştirmek için.", en: "Visualise molecular models, chemical structures, and bond angles." } },
      { id: "labplot", role: { tr: "Ölçüm verilerini analiz etmek ve yayın kalitesinde grafikler üretmek için.", en: "Analyse measurement data and produce publication-quality plots." } },
      { id: "zotero", role: { tr: "Literatür ve kaynakça yönetimi için.", en: "Literature and reference management." } }
    ],
    extras: [
      { id: "stellarium", role: { tr: "Astronomi gözlem planlaması ve eğitim için." } },
      { id: "texstudio", role: { tr: "Makale ve denklem yazımı için." } },
      { id: "fritzing", role: { tr: "Elektronik prototip ve devre çizimi için." } }
    ],
    steps: [
      { title: { tr: "Cihaz ve yazılım envanteri", en: "Instrument and software inventory" }, text: { tr: "Laboratuvardaki cihazları, bağlantı türlerini, tescilli yazılımları ve veri çıktı biçimlerini listeleyin; Linux'ta çalışması zorunlu olmayanları ayırın.", en: "List lab instruments, connection types, proprietary software, and data output formats; separate those not strictly required to run on Linux." } },
      { title: { tr: "Veri analizi ortamını sabitleyin", en: "Pin the data-analysis environment" }, text: { tr: "Python/R paket sürümlerini sabitleyin, veri kümelerini sürümleyin ve not defterlerini temiz bir ortamda baştan çalıştırarak doğrulayın.", en: "Pin Python/R package versions, version datasets, and verify notebooks by running them from scratch in a clean environment." } },
      { title: { tr: "Cihaz bağlantısını test edin", en: "Test instrument connectivity" }, text: { tr: "USB/seri adaptör izinlerini, sürücüleri ve veri aktarım hızını test edin; üretici yazılımı gerekiyorsa sanal makine veya ayrı cihaz planlayın.", en: "Test USB/serial adapter permissions, drivers, and transfer rates; if vendor software is required, plan a VM or separate device." } },
      { title: { tr: "Grafik ve istatistik doğrulaması", en: "Plot and statistics validation" }, text: { tr: "Bilinen bir veri kümesiyle R, Octave ve LabPlot sonuçlarını karşılaştırın; yuvarlama, birim ve eksen etiketlerini kontrol edin.", en: "Compare R, Octave, and LabPlot results on a known dataset; check rounding, units, and axis labels." } },
      { title: { tr: "Açık bilim ve arşivleme", en: "Open science and archiving" }, text: { tr: "Veri ve betikleri uygun lisansla (ör. CC BY, MIT) arşivleyin; DOI veya kurumsal depo kullanın ve ham veriyi salt okunur saklayın.", en: "Archive data and scripts under an appropriate licence (e.g. CC BY, MIT); use DOIs or institutional repositories and keep raw data read-only." } },
      { title: { tr: "Güvenlik ve yedek planı", en: "Safety and backup plan" }, text: { tr: "Laboratuvar bilgisayarlarını ağdan izole edin, güncellemeleri bakım penceresinde yapın ve ölçüm verilerini en az iki yerde şifreli saklayın.", en: "Isolate lab computers from the network, schedule updates in maintenance windows, and keep measurement data encrypted in at least two places." } }
    ],
    commands: [
      { label: { tr: "Ubuntu / Debian", en: "Ubuntu / Debian" }, cmd: "sudo apt install octave r-base maxima labplot avogadro", note: { tr: "Bilimsel hesaplama ve görselleştirme araçları.", en: "Scientific computing and visualisation tools." } },
      { label: { tr: "Python ortamı", en: "Python environment" }, cmd: "python3 -m venv .venv && source .venv/bin/activate && pip install numpy scipy pandas matplotlib jupyterlab", note: { tr: "Veri analizi için izole Python ortamı.", en: "Isolated Python environment for data analysis." } },
      { label: { tr: "Seri port izni", en: "Serial port permission" }, cmd: "sudo usermod -aG dialout $USER", note: { tr: "Ölçüm cihazı erişimi için kullanıcıyı dialout grubuna ekler; oturumu yenileyin.", en: "Adds the user to the dialout group for instrument access; log in again." } }
    ],
    checklist: {
      tr: ["Cihaz ve yazılım envanteri tamamlandı", "Analiz ortamı sürümlendi", "Cihaz bağlantısı ve veri aktarımı test edildi", "Sonuçlar bilinen veriyle doğrulandı", "Veri ve betikler lisanslandı ve arşivlendi"],
      en: ["Instrument and software inventory completed", "Analysis environment versioned", "Instrument connection and data transfer tested", "Results validated against known data", "Data and scripts licensed and archived"]
    },
    pitfalls: {
      tr: ["Ham veriyi analiz betiğinin içinde değiştirmek tekrarlanabilirliği yok eder.", "Sürücüsü olmayan ölçüm cihazını zorlamak veri kaybına yol açar.", "Veriyi yalnızca laboratuvar bilgisayarında tutmak cihaz arızasında çalışmayı bitirir."],
      en: ["Modifying raw data inside analysis scripts destroys reproducibility.", "Forcing an instrument with no driver leads to data loss.", "Keeping data only on the lab computer ends work when it fails."]
    },
    articles: ["linux-terminal-guide", "linux-installation-guide", "virtual-machines-kvm-qemu-gpu-passthrough", "microcontrollers-embedded-systems-guide", "linux-backup-and-data-recovery"],
    categories: ["education", "ai", "development"],
    related: ["researcher", "data", "workstation"]
  }
]);
