window.LP.data.addCategories([
  {
    id: "terminal",
    icon: "terminal",
    title: { tr: "Terminal ve Kabuklar", en: "Terminal & Shells" },
    description: {
      tr: "Uçbirim öykünücüleri, kabuklar, çoklayıcılar ve günlük işleri hızlandıran komut satırı araçları.",
      en: "Terminal emulators, shells, multiplexers, and command-line tools that speed up daily work."
    },
    subcategories: [
      {
        id: "emulators",
        title: { tr: "Uçbirim Öykünücüleri", en: "Terminal Emulators" }
      },
      {
        id: "shells-prompts",
        title: { tr: "Kabuklar ve İstemler", en: "Shells & Prompts" }
      },
      {
        id: "multiplexers-cli",
        title: { tr: "Çoklayıcılar ve CLI Araçları", en: "Multiplexers & CLI Tools" }
      }
    ]
  },
  {
    id: "system",
    icon: "activity",
    title: { tr: "Sistem Araçları", en: "System Utilities" },
    description: {
      tr: "Sistem izleme, disk yönetimi, yedekleme ve paket entegrasyonu için temel araçlar.",
      en: "Essential tools for system monitoring, disk management, backup, and package integration."
    },
    subcategories: [
      {
        id: "monitors",
        title: { tr: "Sistem İzleyiciler", en: "System Monitors" }
      },
      {
        id: "disks",
        title: { tr: "Disk ve Bölümleme", en: "Disks & Partitions" }
      },
      {
        id: "backup",
        title: { tr: "Yedekleme ve Eşitleme", en: "Backup & Sync" }
      },
      {
        id: "integration",
        title: { tr: "Paket ve Cihaz Entegrasyonu", en: "Packages & Devices" }
      }
    ]
  },
  {
    id: "desktop",
    icon: "layout-dashboard",
    title: { tr: "Masaüstü", en: "Desktop" },
    description: {
      tr: "Masaüstü ortamları, pencere yöneticileri, durum çubukları ve görsel özelleştirme.",
      en: "Desktop environments, window managers, status bars, and visual customization."
    },
    subcategories: [
      {
        id: "window-managers",
        title: { tr: "Pencere Yöneticileri", en: "Window Managers" }
      },
      {
        id: "desktop-environments",
        title: { tr: "Masaüstü Ortamları", en: "Desktop Environments" }
      },
      {
        id: "bars-launchers",
        title: { tr: "Durum Çubukları ve Başlatıcılar", en: "Bars & Launchers" }
      },
      {
        id: "themes-wallpapers",
        title: { tr: "Temalar ve Simgeler", en: "Themes & Icons" }
      }
    ]
  },
  {
    id: "privacy",
    icon: "shield-check",
    title: { tr: "Gizlilik ve Güvenlik", en: "Privacy & Security" },
    description: {
      tr: "Parola yöneticileri, VPN istemcileri, şifreleme araçları ve sistem sertleştirme.",
      en: "Password managers, VPN clients, encryption tools, and system hardening."
    },
    subcategories: [
      {
        id: "passwords",
        title: { tr: "Parola Yöneticileri", en: "Password Managers" }
      },
      {
        id: "network-vpn",
        title: { tr: "Güvenlik Duvarı ve VPN", en: "Firewalls & VPN" }
      },
      {
        id: "encryption-privacy",
        title: { tr: "Şifreleme ve Gizlilik", en: "Encryption & Privacy" }
      }
    ]
  },
  {
    id: "multimedia",
    icon: "clapperboard",
    title: { tr: "Multimedya", en: "Multimedia" },
    description: {
      tr: "Video kurgu, ses prodüksiyonu, görsel tasarım ve medya oynatıcılar.",
      en: "Video editing, audio production, image design, and media players."
    },
    subcategories: [
      {
        id: "video-capture",
        title: { tr: "Video ve Ekran Kaydı", en: "Video & Screen Capture" }
      },
      {
        id: "graphics",
        title: { tr: "Görsel ve Vektör Tasarım", en: "Image & Vector Design" }
      },
      {
        id: "audio-music",
        title: { tr: "Ses ve Müzik", en: "Audio & Music" }
      },
      {
        id: "players",
        title: { tr: "Medya Oynatıcılar", en: "Media Players" }
      }
    ]
  },
  {
    id: "development",
    icon: "code-xml",
    title: { tr: "Geliştirme", en: "Development" },
    description: {
      tr: "Kod düzenleyiciler, sürüm kontrolü, konteynerler ve veritabanı istemcileri.",
      en: "Code editors, version control, containers, and database clients."
    },
    subcategories: [
      {
        id: "editors",
        title: { tr: "Kod Düzenleyiciler", en: "Code Editors" }
      },
      {
        id: "vcs-compilers",
        title: { tr: "Sürüm Kontrolü ve Derleme", en: "Version Control & Build" }
      },
      {
        id: "containers-api-db",
        title: { tr: "Konteynerler, API ve Veritabanı", en: "Containers, APIs & Databases" }
      }
    ]
  },
  {
    id: "gaming",
    icon: "gamepad-2",
    title: { tr: "Oyun ve Öykünme", en: "Gaming & Emulation" },
    description: {
      tr: "Oyun başlatıcıları, uyumluluk katmanları, öykünücüler ve performans araçları.",
      en: "Game launchers, compatibility layers, emulators, and performance tools."
    },
    subcategories: [
      {
        id: "launchers-compat",
        title: { tr: "Başlatıcılar ve Uyumluluk", en: "Launchers & Compatibility" }
      },
      {
        id: "emulators",
        title: { tr: "Öykünücüler", en: "Emulators" }
      },
      {
        id: "performance-tools",
        title: { tr: "Performans Araçları", en: "Performance Tools" }
      }
    ]
  },
  {
    id: "ai",
    icon: "sparkles",
    title: { tr: "Yapay Zekâ ve LLM", en: "AI & LLMs" },
    description: {
      tr: "Yerel dil modelleri, sohbet arayüzleri, görsel üretim araçları ve makine öğrenmesi altyapısı.",
      en: "Local language models, chat interfaces, image generation tools, and machine learning infrastructure."
    },
    subcategories: [
      {
        id: "local-runtime",
        title: { tr: "Yerel Model Çalıştırma", en: "Local Runtimes" }
      },
      {
        id: "chat-ui",
        title: { tr: "Sohbet Arayüzleri", en: "Chat Interfaces" }
      },
      {
        id: "image-gen",
        title: { tr: "Görsel Üretim", en: "Image Generation" }
      },
      {
        id: "ml-tooling",
        title: { tr: "Makine Öğrenmesi Araçları", en: "ML Tooling" }
      }
    ]
  },
  {
    id: "networking",
    icon: "server",
    title: { tr: "Ağ ve Sunucu Yönetimi", en: "Networking & Servers" },
    description: {
      tr: "Uzak erişim, ağ analizi, web sunucuları ve altyapı izleme araçları.",
      en: "Remote access, network analysis, web servers, and infrastructure monitoring."
    },
    subcategories: [
      {
        id: "remote-access",
        title: { tr: "Uzak Erişim", en: "Remote Access" }
      },
      {
        id: "network-analysis",
        title: { tr: "Ağ Analizi", en: "Network Analysis" }
      },
      {
        id: "web-servers",
        title: { tr: "Web Sunucuları ve Proxy", en: "Web Servers & Proxies" }
      },
      {
        id: "observability",
        title: { tr: "İzleme ve Otomasyon", en: "Monitoring & Automation" }
      }
    ]
  },
  {
    id: "internet",
    icon: "globe",
    title: { tr: "İnternet ve İletişim", en: "Internet & Communication" },
    description: {
      tr: "Tarayıcılar, e-posta istemcileri, anlık mesajlaşma ve torrent araçları.",
      en: "Browsers, email clients, instant messaging, and torrent tools."
    },
    subcategories: [
      {
        id: "browsers",
        title: { tr: "Tarayıcılar", en: "Browsers" }
      },
      {
        id: "email",
        title: { tr: "E-posta", en: "Email" }
      },
      {
        id: "messaging",
        title: { tr: "Mesajlaşma", en: "Messaging" }
      },
      {
        id: "torrent-rss",
        title: { tr: "Torrent ve RSS", en: "Torrent & RSS" }
      }
    ]
  },
  {
    id: "office",
    icon: "briefcase",
    title: { tr: "Ofis ve Üretkenlik", en: "Office & Productivity" },
    description: {
      tr: "Ofis paketleri, not uygulamaları, PDF araçları ve planlama yazılımları.",
      en: "Office suites, note-taking apps, PDF tools, and planning software."
    },
    subcategories: [
      {
        id: "suites",
        title: { tr: "Ofis Paketleri", en: "Office Suites" }
      },
      {
        id: "notes",
        title: { tr: "Not ve Bilgi Yönetimi", en: "Notes & Knowledge" }
      },
      {
        id: "pdf",
        title: { tr: "PDF Araçları", en: "PDF Tools" }
      },
      {
        id: "planning",
        title: { tr: "Planlama ve Finans", en: "Planning & Finance" }
      }
    ]
  },
  {
    id: "graphics3d",
    icon: "box",
    title: { tr: "3B ve Görselleştirme", en: "3D & Visualization" },
    description: {
      tr: "3B modelleme, CAD, mühendislik ve bilimsel görselleştirme yazılımları.",
      en: "3D modelling, CAD, engineering, and scientific visualization software."
    },
    subcategories: [
      {
        id: "modeling",
        title: { tr: "Modelleme ve Animasyon", en: "Modelling & Animation" }
      },
      {
        id: "cad",
        title: { tr: "CAD ve Mühendislik", en: "CAD & Engineering" }
      },
      {
        id: "visualization",
        title: { tr: "Görselleştirme", en: "Visualization" }
      }
    ]
  },
  {
    id: "hacking",
    icon: "bug",
    title: { tr: "Hacking & Pentest", en: "Hacking & Pentest" },
    description: {
      tr: "Keşif, sızma testi, parola denetimi ve adli analiz için açık kaynak güvenlik araçları. Yalnızca yetkili olduğunuz sistemlerde kullanın.",
      en: "Open-source security tools for reconnaissance, penetration testing, password auditing, and forensics. Use them only on systems you are authorised to test."
    },
    subcategories: [
      {
        id: "recon",
        title: { tr: "Keşif ve Tarama", en: "Recon & Scanning" }
      },
      {
        id: "exploitation",
        title: { tr: "Sızma ve Parola Denetimi", en: "Exploitation & Password Auditing" }
      },
      {
        id: "forensics",
        title: { tr: "Adli Analiz ve Tersine Mühendislik", en: "Forensics & Reverse Engineering" }
      }
    ]
  },
  {
    id: "education",
    icon: "book-open",
    title: { tr: "Education & Science", en: "Education & Science" },
    description: {
      tr: "Öğrenme araçları, bilimsel hesaplama, astronomi, başvuru kaynakları ve akademik yazım için uygulamalar.",
      en: "Applications for learning, scientific computing, astronomy, reference materials, and academic writing."
    },
    subcategories: [
      {
        id: "learning",
        title: { tr: "Öğrenme ve Çalışma", en: "Learning & Study" }
      },
      {
        id: "science",
        title: { tr: "Bilim ve Matematik", en: "Science & Math" }
      },
      {
        id: "reference",
        title: { tr: "Başvuru ve Sözlükler", en: "Reference & Dictionaries" }
      }
    ]
  },
  {
    id: "virtualization",
    icon: "cloud",
    title: { tr: "Virtualization & Cloud", en: "Virtualization & Cloud" },
    description: {
      tr: "Sanal makineler, konteyner orkestrasyonu ve kendi sunucunuzda barındırabileceğiniz bulut hizmetleri.",
      en: "Virtual machines, container orchestration, and self-hosted cloud services you can run on your own hardware."
    },
    subcategories: [
      {
        id: "hypervisors",
        title: { tr: "Sanal Makineler", en: "Hypervisors & VMs" }
      },
      {
        id: "containers",
        title: { tr: "Konteyner ve Orkestrasyon", en: "Containers & Orchestration" }
      },
      {
        id: "cloud",
        title: { tr: "Bulut ve Kendi Sunucun", en: "Cloud & Self-Hosting" }
      }
    ]
  },
  {
    id: "maps",
    icon: "map",
    title: { tr: "Haritalar ve Coğrafi Veri", en: "Maps & Geospatial" },
    description: {
      tr: "Navigasyon, harita görüntüleme, coğrafi bilgi sistemleri ve OpenStreetMap düzenleme araçları.",
      en: "Navigation, map viewers, geographic information systems, and OpenStreetMap editing tools."
    },
    subcategories: [
      {
        id: "navigation",
        title: { tr: "Navigasyon ve Harita Görüntüleyiciler", en: "Navigation & Map Viewers" }
      },
      {
        id: "gis",
        title: { tr: "CBS ve Mekânsal Analiz", en: "GIS & Spatial Analysis" }
      },
      {
        id: "osm",
        title: { tr: "OpenStreetMap ve Saha Haritacılığı", en: "OpenStreetMap & Field Mapping" }
      }
    ]
  },
  {
    id: "smarthome",
    icon: "house",
    title: { tr: "Akıllı Ev ve IoT", en: "Smart Home & IoT" },
    description: {
      tr: "Ev otomasyonu, akıllı cihaz yazılımları, sensörler ve kamera güvenliği için açık kaynak araçlar.",
      en: "Open-source tools for home automation, smart device firmware, sensors, and camera security."
    },
    subcategories: [
      {
        id: "hubs",
        title: { tr: "Otomasyon ve Merkezler", en: "Hubs & Automation" }
      },
      {
        id: "firmware",
        title: { tr: "Cihaz Yazılımı ve Sensörler", en: "Device Firmware & Sensors" }
      },
      {
        id: "security",
        title: { tr: "Kamera, Ses ve Güvenlik", en: "Cameras, Voice & Security" }
      }
    ]
  },
  {
    id: "health",
    icon: "heart-pulse",
    title: { tr: "Kişisel Sağlık ve Takip", en: "Personal Health & Tracking" },
    description: {
      tr: "Spor ve aktivite takibi, sağlık verileri, ilaç hatırlatıcıları, tıbbi kayıt ve görüntüleme yazılımları.",
      en: "Fitness and activity tracking, health data, medication reminders, medical records, and imaging software."
    },
    subcategories: [
      {
        id: "fitness",
        title: { tr: "Spor ve Aktivite", en: "Fitness & Activity" }
      },
      {
        id: "tracking",
        title: { tr: "Sağlık ve Alışkanlık Takibi", en: "Health & Habit Tracking" }
      },
      {
        id: "records",
        title: { tr: "Tıbbi Kayıt ve Görüntüleme", en: "Medical Records & Imaging" }
      }
    ]
  }
]);
