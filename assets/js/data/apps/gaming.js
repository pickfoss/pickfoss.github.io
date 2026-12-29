window.LP.data.addApps([
  {
    "id": "bottles",
    "categoryId": "gaming",
    "subcategoryId": "launchers-compat",
    "name": "Bottles",
    "license": "GPL-3.0",
    "url": "https://usebottles.com/",
    "tags": [
      "Wine",
      "Sandbox",
      "GTK4"
    ],
    "summary": {
      "tr": "Windows oyunları ve yazılımları için yalıtılmış Wine ortamlarını yöneten modern araç.",
      "en": "Clean graphical tool for managing isolated Wine environments for Windows games and apps."
    },
    "description": {
      "tr": "Bottles, her uygulama veya oyun için ayrı Wine önekleri (prefix) oluşturur; bağımlılıkları ve çalışma zamanlarını sisteminizi kirletmeden yönetir.",
      "en": "Bottles isolates Windows apps and games in clean, pre-configured Wine prefixes with one-click dependency and runner management."
    },
    "install": [
      {
        "label": "Pardus (APT)",
        "cmd": "# Resmi APT deposunda yoktur; Flatpak ile kurun:\nflatpak install flathub com.usebottles.bottles",
        "hint": "apt"
      },
      {
        "label": "Ubuntu",
        "cmd": "flatpak install flathub com.usebottles.bottles",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "flatpak install flathub com.usebottles.bottles",
        "hint": "dnf"
      },
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub com.usebottles.bottles",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://docs.usebottles.com/",
    "usage": {
      "tr": {
        "steps": [
          "Sol üstteki '+' düğmesine basıp Gaming veya Application ortamını seçerek yeni şişe oluşturun.",
          "Oluşturulan şişeyi açıp Run Executable ile `.exe`/`.msi` kurulum dosyasını çalıştırın.",
          "Gerekirse Dependencies sekmesinden DirectX veya Visual C++ çalışma zamanlarını ekleyin."
        ],
        "tips": [
          {
            "cmd": "Gaming Preset",
            "desc": "DXVK, VKD3D ve Esync ayarlarını oyunlar için otomatik hazırlar"
          },
          {
            "cmd": "Snapshots",
            "desc": "Şişe ayarlarını bozmadan önce anlık yedek alabilirsiniz"
          },
          {
            "cmd": "Dependencies",
            "desc": "Eksik DLL veya .NET/VC++ bileşenlerini tek tıkla kurar"
          }
        ]
      },
      "en": {
        "steps": [
          "Click '+' to create a new bottle using the Gaming or Application preset.",
          "Open the bottle and click Run Executable to launch an `.exe` installer.",
          "Install any needed runtimes from the Dependencies tab."
        ],
        "tips": [
          {
            "cmd": "Gaming Preset",
            "desc": "Pre-configures DXVK, VKD3D, and Esync for games"
          },
          {
            "cmd": "Snapshots",
            "desc": "Save a restore point before modifying bottle settings"
          },
          {
            "cmd": "Dependencies",
            "desc": "One-click installer for VC++, .NET, and fonts"
          }
        ]
      }
    }
  },
  {
    "id": "heroic",
    "categoryId": "gaming",
    "subcategoryId": "launchers-compat",
    "name": "Heroic Games Launcher",
    "icon": "heroicgameslauncher",
    "license": "GPL-3.0",
    "url": "https://heroicgameslauncher.com/",
    "tags": [
      "Epic",
      "GOG",
      "Amazon",
      "Wine"
    ],
    "summary": {
      "tr": "GOG, Epic Games ve Amazon Games kütüphaneleri için açık kaynak yerel Linux başlatıcısı.",
      "en": "Open-source native Linux launcher for playing titles from GOG, Epic Games, and Amazon."
    },
    "description": {
      "tr": "Heroic Games Launcher, Wine ve Proton sürümlerini doğrudan arayüzden indirip yönetmenizi sağlayarak GOG ve Epic Games oyunlarını kolayca çalıştırır.",
      "en": "Heroic provides a clean native Linux interface for Epic, GOG, and Amazon libraries with built-in Wine/Proton version management."
    },
    "install": [
      {
        "label": "Pardus (APT)",
        "cmd": "# Resmi APT deposunda yoktur; Flatpak veya GitHub .deb paketi:\nflatpak install flathub com.heroicgameslauncher.hgl",
        "hint": "apt"
      },
      {
        "label": "Ubuntu",
        "cmd": "# GitHub .deb paketi veya Flatpak ile kurun:\nflatpak install flathub com.heroicgameslauncher.hgl",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "flatpak install flathub com.heroicgameslauncher.hgl",
        "hint": "dnf"
      },
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub com.heroicgameslauncher.hgl",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://github.com/Heroic-Games-Launcher/HeroicGamesLauncher/wiki",
    "usage": {
      "tr": {
        "steps": [
          "Heroic'i açın ve Stores bölümünden Epic Games, GOG veya Amazon hesabınıza giriş yapın.",
          "Wine Manager sekmesinden güncel bir Wine-GE veya Proton-GE sürümü indirin.",
          "Kütüphanenizden oyunu seçip Install ile kurun ve Play'e basın."
        ],
        "tips": [
          {
            "cmd": "Wine Manager",
            "desc": "Oyun uyumluluğu için en güncel Proton-GE/Wine-GE sürümlerini indirir"
          },
          {
            "cmd": "Bulut Kayıtları",
            "desc": "Oyun ayarlarından Save-Sync ile bulut kayıtlarını eşitleyebilirsiniz"
          },
          {
            "cmd": "Steam'e Ekle",
            "desc": "Oyun sayfasındaki menüden oyunu tek tıkla Steam kütüphanesine ekleyin"
          }
        ]
      },
      "en": {
        "steps": [
          "Open Heroic and sign into Epic Games, GOG, or Amazon under Stores.",
          "Download a recent Proton-GE or Wine-GE version in Wine Manager.",
          "Install any game from your library and click Play."
        ],
        "tips": [
          {
            "cmd": "Wine Manager",
            "desc": "Install recommended Wine-GE / Proton-GE runners easily"
          },
          {
            "cmd": "Cloud Saves",
            "desc": "Sync game saves in per-game settings"
          },
          {
            "cmd": "Add to Steam",
            "desc": "Create a Steam shortcut directly from the game's menu"
          }
        ]
      }
    }
  },
  {
    "id": "lutris",
    "categoryId": "gaming",
    "subcategoryId": "launchers-compat",
    "name": "Lutris",
    "icon": "lutris",
    "license": "GPL-3.0",
    "url": "https://lutris.net/",
    "tags": [
      "Game Manager",
      "Wine",
      "GOG"
    ],
    "summary": {
      "tr": "Steam, GOG, Wine ve öykünücü oyunlarını tek kütüphanede birleştiren açık kaynak yöneticisi.",
      "en": "Open-source game manager unifying Steam, GOG, Wine, and emulator titles in one library."
    },
    "description": {
      "tr": "Lutris, topluluk tarafından hazırlanan kurulum betikleriyle farklı platformlardaki oyunları uygun Wine, DXVK ve öykünücü ayarlarıyla otomatik yapılandırır.",
      "en": "Lutris organizes all your games in one interface and uses community install scripts to configure Wine, DXVK, and emulators automatically."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install lutris",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install lutris",
        "hint": "dnf"
      },
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub net.lutris.Lutris",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://lutris.net/faq",
    "usage": {
      "tr": {
        "steps": [
          "Lutris'i açın ve sol üstteki '+' düğmesinden oyun ekleyin veya kaynakları (GOG/Epic) bağlayın.",
          "Topluluk kurulum betiğiyle oyunu otomatik Wine/Proton ayarlarıyla kurun.",
          "Sağ tıklayıp Configure üzerinden Runner ve MangoHud ayarlarını özelleştirin."
        ],
        "tips": [
          {
            "cmd": "Sources > GOG/Epic",
            "desc": "Diğer mağaza kütüphanelerinizi doğrudan Lutris içine aktarır"
          },
          {
            "cmd": "Wine Manager",
            "desc": "Yan menüdeki simgeden güncel Wine-GE sürümlerini yönetin"
          },
          {
            "cmd": "Configure > System",
            "desc": "Her oyun için GameMode ve MangoHud'u tek tıkla açabilirsiniz"
          }
        ]
      },
      "en": {
        "steps": [
          "Open Lutris and click '+' or connect your GOG/Epic/Steam accounts.",
          "Use community installers to auto-configure Wine and DXVK.",
          "Right-click any game > Configure to tweak runners or overlays."
        ],
        "tips": [
          {
            "cmd": "Sources",
            "desc": "Link GOG, Epic, or Steam libraries from the left sidebar"
          },
          {
            "cmd": "Manage Runners",
            "desc": "Download updated Wine runners directly in Lutris"
          },
          {
            "cmd": "System Options",
            "desc": "Toggle GameMode and MangoHud per game"
          }
        ]
      }
    }
  },
  {
    "id": "steam",
    "categoryId": "gaming",
    "subcategoryId": "launchers-compat",
    "name": "Steam",
    "icon": "steam",
    "license": "Proprietary Client / MIT Proton",
    "url": "https://store.steampowered.com/",
    "tags": [
      "Launcher",
      "Proton",
      "Linux"
    ],
    "summary": {
      "tr": "Yerel Linux desteği ve dahili Proton uyumluluk katmanıyla lider PC oyun platformu.",
      "en": "Leading PC gaming platform offering native Linux support and seamless Proton integration."
    },
    "description": {
      "tr": "Steam, açık kaynaklı Proton katmanı sayesinde yalnızca yerel Linux oyunlarını değil, binlerce Windows oyununu da ek ayar gerektirmeden Linux üzerinde çalıştırır.",
      "en": "Steam combines native Linux game distribution with built-in Proton compatibility, letting thousands of Windows titles run smoothly on Linux."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install steam-installer",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "# RPM Fusion Nonfree etkinse:\nsudo dnf install steam",
        "hint": "dnf"
      },
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub com.valvesoftware.Steam",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://help.steampowered.com/",
    "usage": {
      "tr": {
        "steps": [
          "Steam'i başlatıp hesabınızla giriş yapın.",
          "Ayarlar > Uyumluluk altından 'Desteklenen tüm diğer başlıklar için Steam Play'i etkinleştir'i açın.",
          "Kütüphanenizdeki oyunları indirip doğrudan Linux üzerinde oynayın."
        ],
        "tips": [
          {
            "cmd": "Steam Play (Proton)",
            "desc": "Windows oyunlarını Linux'ta çalıştırmak için Ayarlar > Uyumluluk'tan açın"
          },
          {
            "cmd": "mangohud %command%",
            "desc": "Oyunun Başlatma Seçeneklerine ekleyerek FPS göstergesi açın"
          },
          {
            "cmd": "Shift + Tab",
            "desc": "Oyun içindeyken Steam arayüzünü (Overlay) açar"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Steam and sign in to your account.",
          "Under Settings > Compatibility, enable Steam Play for all other titles.",
          "Download and play both native Linux and Proton-compatible games."
        ],
        "tips": [
          {
            "cmd": "Steam Play (Proton)",
            "desc": "Enable in Settings > Compatibility to run Windows titles"
          },
          {
            "cmd": "mangohud %command%",
            "desc": "Add to Launch Options to display FPS and temps"
          },
          {
            "cmd": "Shift + Tab",
            "desc": "Open the in-game Steam Overlay"
          }
        ]
      }
    }
  },
  {
    "id": "wine",
    "categoryId": "gaming",
    "subcategoryId": "launchers-compat",
    "name": "Wine",
    "icon": "wine",
    "license": "LGPL-2.1+",
    "url": "https://www.winehq.org/",
    "tags": [
      "Compatibility",
      "POSIX",
      "Windows API"
    ],
    "summary": {
      "tr": "Windows API çağrılarını Linux üzerinde yerel POSIX çağrılarına çeviren uyumluluk katmanı.",
      "en": "Compatibility layer translating Windows API calls into native POSIX calls on Linux systems."
    },
    "description": {
      "tr": "Wine (Wine Is Not an Emulator), sanal makine kurmadan Windows uygulamalarını ve oyunlarını doğrudan Linux üzerinde çalıştırmanın temel yapı taşıdır.",
      "en": "Wine runs Windows applications natively on Linux without the overhead of a virtual machine by translating Windows APIs on the fly."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install wine",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install wine",
        "hint": "dnf"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://wiki.winehq.org/",
    "usage": {
      "tr": {
        "steps": [
          "İlk kez çalıştırmadan önce `winecfg` ile sanal Windows ortamını oluşturun.",
          "Bir Windows programını başlatmak için `wine program.exe` komutunu çalıştırın.",
          "Farklı uygulamaları izole etmek için `WINEPREFIX=~/oyun wine ...` kullanın."
        ],
        "tips": [
          {
            "cmd": "winecfg",
            "desc": "Wine Windows sürümü ve ses/grafik ayarları penceresini açar"
          },
          {
            "cmd": "wine uygulama.exe",
            "desc": "Windows çalıştırılabilir dosyasını doğrudan başlatır"
          },
          {
            "cmd": "wineserver -k",
            "desc": "Takılan tüm arka plan Wine süreçlerini sonlandırır"
          }
        ]
      },
      "en": {
        "steps": [
          "Run `winecfg` once to initialize your default `~/.wine` prefix.",
          "Launch Windows executables with `wine program.exe`.",
          "Isolate apps using `WINEPREFIX=~/my-prefix wine program.exe`."
        ],
        "tips": [
          {
            "cmd": "winecfg",
            "desc": "Open the Wine configuration dialog"
          },
          {
            "cmd": "wine app.exe",
            "desc": "Run a Windows executable under Wine"
          },
          {
            "cmd": "wineserver -k",
            "desc": "Terminate all hung Wine processes in the prefix"
          }
        ]
      }
    }
  },
  {
    "id": "dolphin-emu",
    "categoryId": "gaming",
    "subcategoryId": "emulators",
    "name": "Dolphin Emulator",
    "icon": "dolphin",
    "license": "GPL-2.0+",
    "url": "https://dolphin-emu.org/",
    "tags": [
      "GameCube",
      "Wii",
      "Vulkan"
    ],
    "summary": {
      "tr": "HD çözünürlük ve ağ oyunu destekli, yüksek doğruluklu GameCube ve Wii öykünücüsü.",
      "en": "Accurate open-source GameCube and Wii emulator featuring HD rendering and netplay."
    },
    "description": {
      "tr": "Dolphin, klasik GameCube ve Wii oyunlarını Vulkan/OpenGL üzerinden yüksek çözünürlükte, özel dokularla ve tam kontrolcü desteğiyle oynatır.",
      "en": "Dolphin runs GameCube and Wii titles at high resolutions with Vulkan rendering, custom textures, and online netplay."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install dolphin-emu",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install dolphin-emu",
        "hint": "dnf"
      },
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.DolphinEmu.dolphin-emu",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://dolphin-emu.org/docs/guides/",
    "usage": {
      "tr": {
        "steps": [
          "Dolphin'i açın ve Config > Paths üzerinden yasal oyun yedeklerinizin klasörünü ekleyin.",
          "Graphics ayarlarından Backend olarak Vulkan (veya OpenGL) ve iç çözünürlük seçin.",
          "Controllers menüsünden oyun kolunuzu GameCube/Wii kumandasına eşleyip oyunu başlatın."
        ],
        "tips": [
          {
            "cmd": "Graphics > Enhancements",
            "desc": "İç çözünürlüğü 2x–3x yaparak oyunları HD oynayın"
          },
          {
            "cmd": "Shift + F1..F8",
            "desc": "Oyun sırasında hızlı kayıt yuvalarına durum kaydeder"
          },
          {
            "cmd": "Alt + Return",
            "desc": "Tam ekran moduna geçiş yapar"
          }
        ]
      },
      "en": {
        "steps": [
          "Open Dolphin and add your legal game backup folder under Config > Paths.",
          "Select Vulkan (or OpenGL) and internal resolution in Graphics.",
          "Map your gamepad under Controllers and double-click a game to play."
        ],
        "tips": [
          {
            "cmd": "Graphics > Enhancements",
            "desc": "Scale internal resolution to 2x or 3x for crisp HD visuals"
          },
          {
            "cmd": "Shift + F1..F8",
            "desc": "Save state to slot 1–8 during gameplay"
          },
          {
            "cmd": "Alt + Return",
            "desc": "Toggle fullscreen playback"
          }
        ]
      }
    }
  },
  {
    "id": "retroarch",
    "categoryId": "gaming",
    "subcategoryId": "emulators",
    "name": "RetroArch",
    "icon": "retroarch",
    "license": "GPL-3.0",
    "url": "https://www.retroarch.com/",
    "tags": [
      "Libretro",
      "Retro",
      "Controllers"
    ],
    "summary": {
      "tr": "Onlarca klasik konsol çekirdeğini tek arayüzde birleştiren açık kaynak öykünücü ön yüzü.",
      "en": "Unified open-source frontend for libretro emulator cores spanning dozens of classic consoles."
    },
    "description": {
      "tr": "RetroArch, libretro çekirdekleri aracılığıyla retro konsolları tek bir kontrolcü dostu arayüzde çalıştırır; gölgelendiriciler, geri sarma (rewind) ve ağ oyunu sunar.",
      "en": "RetroArch unifies dozens of classic console emulators under one controller-friendly UI with shaders, netplay, and save states."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install retroarch",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install retroarch",
        "hint": "dnf"
      },
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.libretro.RetroArch",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://docs.libretro.com/",
    "usage": {
      "tr": {
        "steps": [
          "RetroArch'ı açın ve Online Updater > Core Downloader üzerinden konsol çekirdeği indirin.",
          "Import Content > Scan Directory ile oyun ROM klasörünüzü tarayın.",
          "Oyun kumandanızı bağlayın (otomatik tanınır) ve kütüphaneden oyunu başlatın."
        ],
        "tips": [
          {
            "cmd": "F1",
            "desc": "Oyun içindeyken RetroArch Hızlı Menü'yü (Quick Menu) açar"
          },
          {
            "cmd": "F2 / F4",
            "desc": "Hızlı Kayıt (Save State) alır ve geri yükler"
          },
          {
            "cmd": "F",
            "desc": "Tam ekran ve pencere modu arasında geçiş yapar"
          }
        ]
      },
      "en": {
        "steps": [
          "Open RetroArch and download console cores via Online Updater > Core Downloader.",
          "Scan your ROM folder under Import Content > Scan Directory.",
          "Plug in a controller (auto-configured) and launch a game."
        ],
        "tips": [
          {
            "cmd": "F1",
            "desc": "Open the RetroArch Quick Menu while in-game"
          },
          {
            "cmd": "F2 / F4",
            "desc": "Save state (F2) and load state (F4)"
          },
          {
            "cmd": "F",
            "desc": "Toggle fullscreen mode"
          }
        ]
      }
    }
  },
  {
    "id": "gamescope",
    "categoryId": "gaming",
    "subcategoryId": "performance-tools",
    "name": "Gamescope",
    "license": "BSD-2-Clause",
    "url": "https://github.com/ValveSoftware/gamescope",
    "tags": [
      "Micro-Compositor",
      "FSR",
      "Wayland"
    ],
    "summary": {
      "tr": "Oyunlar için tam sayı ölçekleme, FSR yükseltme ve temiz tam ekran yönetimi sunan mikro kompozitör.",
      "en": "Micro-compositor enabling integer scaling, FSR upscaling, and clean fullscreen management."
    },
    "description": {
      "tr": "Valve tarafından geliştirilen Gamescope, eski veya çözünürlük sorunu yaşayan oyunları yalıtılmış bir Wayland penceresinde FSR veya NIS ölçeklemeyle akıcı çalıştırır.",
      "en": "Developed by Valve, Gamescope runs games inside a dedicated micro-compositor with built-in AMD FSR upscaling and frame-rate limiting."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install gamescope",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install gamescope",
        "hint": "dnf"
      }
    ],
    "type": "CLI",
    "usage": {
      "tr": {
        "steps": [
          "Oyunu hedef çözünürlük ve tam ekran parametreleriyle `gamescope` içinden başlatın.",
          "Steam'de Başlatma Seçenekleri'ne `gamescope -W 1920 -H 1080 -f -- %command%` yazın.",
          "Düşük çözünürlükleri keskinleştirmek için `-F fsr` parametresini ekleyin."
        ],
        "tips": [
          {
            "cmd": "gamescope -W 1920 -H 1080 -f -- %command%",
            "desc": "Steam oyununu 1080p tam ekran mikro kompozitörde açar"
          },
          {
            "cmd": "gamescope -w 1280 -h 720 -W 1920 -H 1080 -F fsr -f -- oyun",
            "desc": "720p görüntüyü AMD FSR ile 1080p'ye keskinleştirir"
          },
          {
            "cmd": "Super + F",
            "desc": "Gamescope penceresinde tam ekranı açıp kapatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Wrap any game command with `gamescope` and your target resolution flags.",
          "In Steam Launch Options, use `gamescope -W 1920 -H 1080 -f -- %command%`.",
          "Add `-F fsr` to upscale lower-resolution games cleanly."
        ],
        "tips": [
          {
            "cmd": "gamescope -W 1920 -H 1080 -f -- %command%",
            "desc": "Run a Steam game in a 1080p fullscreen micro-compositor"
          },
          {
            "cmd": "gamescope -w 1280 -h 720 -W 1920 -H 1080 -F fsr -f -- game",
            "desc": "Upscale 720p to 1080p using built-in AMD FSR"
          },
          {
            "cmd": "Super + F",
            "desc": "Toggle fullscreen inside Gamescope"
          }
        ]
      }
    }
  },
  {
    "id": "mangohud",
    "categoryId": "gaming",
    "subcategoryId": "performance-tools",
    "name": "MangoHud",
    "license": "MIT",
    "url": "https://github.com/flightlessmango/MangoHud",
    "tags": [
      "FPS",
      "Overlay",
      "Vulkan/OpenGL"
    ],
    "summary": {
      "tr": "Oyun içinde FPS, kare süresi, CPU/GPU sıcaklığı ve yükünü gösteren performans katmanı.",
      "en": "Vulkan and OpenGL in-game overlay displaying FPS, frame times, and hardware temperatures."
    },
    "description": {
      "tr": "MangoHud, Steam, Lutris ve Heroic ile kolayca etkinleştirilerek oyun içi performans metriklerini ve kare süresi grafiklerini ekranda gösterir.",
      "en": "MangoHud overlays real-time FPS, frame-time graphs, CPU/GPU clocks, and temperatures on Vulkan and OpenGL games."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install mangohud",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install mangohud",
        "hint": "dnf"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://github.com/flightlessmango/MangoHud#configuration",
    "usage": {
      "tr": {
        "steps": [
          "Bir oyunu MangoHud ile başlatmak için komutun başına `mangohud` ekleyin.",
          "Steam'de oyunun Başlatma Seçenekleri'ne `mangohud %command%` yazın.",
          "Görünümü özelleştirmek için `~/.config/MangoHud/MangoHud.conf` dosyası oluşturun."
        ],
        "tips": [
          {
            "cmd": "mangohud glxgears",
            "desc": "OpenGL testi üzerinde MangoHud katmanını dener"
          },
          {
            "cmd": "mangohud %command%",
            "desc": "Steam Başlatma Seçenekleri'nde katmanı etkinleştirir"
          },
          {
            "cmd": "Shift_R + F12",
            "desc": "Oyun sırasında MangoHud katmanını gizler veya gösterir"
          }
        ]
      },
      "en": {
        "steps": [
          "Prefix any game command with `mangohud` to show the performance overlay.",
          "In Steam, set Launch Options to `mangohud %command%`.",
          "Customize metrics and layout in `~/.config/MangoHud/MangoHud.conf`."
        ],
        "tips": [
          {
            "cmd": "mangohud glxgears",
            "desc": "Test MangoHud quickly on a sample OpenGL window"
          },
          {
            "cmd": "mangohud %command%",
            "desc": "Enable MangoHud in Steam Launch Options"
          },
          {
            "cmd": "Shift_R + F12",
            "desc": "Toggle overlay visibility in-game"
          }
        ]
      }
    }
  },
  {
    "id": "prism-launcher",
    "categoryId": "gaming",
    "subcategoryId": "launchers-compat",
    "name": "Prism Launcher",
    "license": "GPL-3.0",
    "url": "https://prismlauncher.org/",
    "tags": [
      "Minecraft",
      "Başlatıcı",
      "Mod"
    ],
    "summary": {
      "tr": "Minecraft için çoklu örnek, mod ve hesap yönetimi sunan açık kaynak başlatıcı.",
      "en": "An open-source Minecraft launcher with isolated instances, mod management, and multi-account support."
    },
    "description": {
      "tr": "Prism Launcher, Minecraft'ın farklı sürüm ve mod paketlerini ayrı örneklerde yönetmeyi sağlar. Microsoft ve çevrimdışı hesapları destekler, mod kurulumunu kolaylaştırır ve resmî başlatıcıya ihtiyaç bırakmaz.",
      "en": "Prism Launcher keeps different Minecraft versions and modpacks in separate instances. It supports Microsoft and offline accounts, simplifies mod installation, and removes the need for the official launcher."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.prismlauncher.PrismLauncher",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://prismlauncher.org/wiki/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı açın ve hesaplar bölümünden Microsoft hesabınızı ekleyin.",
          "Add Instance düğmesiyle oyun sürümünü ve mod yükleyicisini seçin.",
          "Örnek ayarlarından Java sürümünü ve bellek miktarını düzenleyin.",
          "Örneği başlatın; oyun ve modlar izole klasörde tutulur."
        ],
        "tips": [
          {
            "cmd": "Örnek izolasyonu",
            "desc": "Her örnek kendi mod ve yapılandırma klasörüne sahiptir"
          },
          {
            "cmd": "Java ayarı",
            "desc": "Minecraft sürümüne uygun Java'yı örnek ayarlarından seçin"
          }
        ]
      },
      "en": {
        "steps": [
          "Open the app and add your Microsoft account under Accounts.",
          "Use Add Instance to pick a game version and mod loader.",
          "Set the Java version and memory allocation in the instance settings.",
          "Launch the instance; the game and mods stay in an isolated folder."
        ],
        "tips": [
          {
            "cmd": "Instance isolation",
            "desc": "Each instance keeps its own mods and configuration"
          },
          {
            "cmd": "Java setting",
            "desc": "Pick a Java version matching the Minecraft release in instance settings"
          }
        ]
      }
    }
  },
  {
    "id": "pcsx2",
    "categoryId": "gaming",
    "subcategoryId": "emulators",
    "name": "PCSX2",
    "license": "GPL-3.0",
    "url": "https://pcsx2.net/",
    "tags": [
      "PlayStation 2",
      "Öykünücü",
      "Vulkan"
    ],
    "summary": {
      "tr": "PlayStation 2 oyunlarını yüksek çözünürlükte çalıştıran olgun öykünücü.",
      "en": "A mature emulator that runs PlayStation 2 games at higher resolutions."
    },
    "description": {
      "tr": "PCSX2, PlayStation 2 için açık kaynak bir öykünücüdür. Vulkan ve OpenGL arka uçları, kayıt durumları, hile desteği ve geniş oyun uyumluluğuyla PS2 kütüphanenizi modern donanımda çalıştırır. Kullanmak için yasal bir BIOS dosyanız olmalıdır.",
      "en": "PCSX2 is an open-source PlayStation 2 emulator. Vulkan and OpenGL backends, save states, cheat support, and broad game compatibility bring PS2 libraries to modern hardware. You need a legally obtained BIOS file to use it."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub net.pcsx2.PCSX2",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://pcsx2.net/docs/",
    "usage": {
      "tr": {
        "steps": [
          "İlk açılış sihirbazında dil ve arayüz tercihlerini seçin.",
          "BIOS dosyanızın bulunduğu klasörü gösterin.",
          "Grafik ayarlarından Vulkan arka ucunu ve çözünürlük ölçeğini seçin.",
          "Oyun imajını ekleyip kitaplıktan başlatın."
        ],
        "tips": [
          {
            "cmd": "F11",
            "desc": "Tam ekranı açar veya kapatır"
          },
          {
            "cmd": "F8",
            "desc": "Ekran görüntüsü alır"
          }
        ]
      },
      "en": {
        "steps": [
          "Choose language and interface preferences in the first-run wizard.",
          "Point the wizard to the folder containing your BIOS file.",
          "Select the Vulkan backend and internal resolution in graphics settings.",
          "Add your game images and launch them from the library."
        ],
        "tips": [
          {
            "cmd": "F11",
            "desc": "Toggle fullscreen"
          },
          {
            "cmd": "F8",
            "desc": "Take a screenshot"
          }
        ]
      }
    }
  },
  {
    "id": "duckstation",
    "categoryId": "gaming",
    "subcategoryId": "emulators",
    "name": "DuckStation",
    "license": "GPL-3.0",
    "url": "https://www.duckstation.org/",
    "tags": [
      "PlayStation",
      "Öykünücü",
      "Vulkan"
    ],
    "summary": {
      "tr": "PlayStation oyunlarını hassas grafik ve kolay kurulumla çalıştıran öykünücü.",
      "en": "A PlayStation emulator focused on accurate emulation and accessible setup."
    },
    "description": {
      "tr": "DuckStation, ilk PlayStation için geliştirilen açık kaynak bir öykünücüdür. Ölçekleme, Vulkan ve OpenGL desteği, kayıt durumları ve hızlı geri sarma gibi özelliklerle oyunları modern ekranlarda çalıştırır; kendi BIOS dosyanızla veya açık kaynak BIOS seçenekleriyle kullanılabilir.",
      "en": "DuckStation is an open-source emulator for the original PlayStation. Resolution scaling, Vulkan and OpenGL support, save states, and fast rewind let it run games on modern displays, using your own BIOS file or open-source BIOS alternatives."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.duckstation.DuckStation",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://github.com/stenzek/duckstation/wiki",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı açın ve ilk kurulum sihirbazını tamamlayın.",
          "BIOS dosyanızı veya açık kaynak BIOS seçeneğini belirtin.",
          "Grafik ayarlarından çözünürlük ölçeğini ve arka ucu seçin.",
          "Oyun imajını kitaplığa ekleyip başlatın."
        ],
        "tips": [
          {
            "cmd": "F11",
            "desc": "Tam ekranı açar veya kapatır"
          },
          {
            "cmd": "Geri sarma",
            "desc": "Kayıt durumları arasında hızlıca geri gider"
          }
        ]
      },
      "en": {
        "steps": [
          "Open the app and complete the setup wizard.",
          "Provide your BIOS file or choose the open-source BIOS option.",
          "Pick a resolution scale and renderer in graphics settings.",
          "Add a game image to the library and start it."
        ],
        "tips": [
          {
            "cmd": "F11",
            "desc": "Toggle fullscreen"
          },
          {
            "cmd": "Rewind",
            "desc": "Step back through recent gameplay quickly"
          }
        ]
      }
    }
  },
  {
    "id": "gamemode",
    "categoryId": "gaming",
    "subcategoryId": "performance-tools",
    "name": "GameMode",
    "license": "BSD-2-Clause",
    "url": "https://github.com/FeralInteractive/gamemode",
    "tags": [
      "Performans",
      "CPU",
      "Feral"
    ],
    "summary": {
      "tr": "Oyun çalışırken CPU profilini ve süreç önceliğini otomatik ayarlayan yardımcı.",
      "en": "A daemon that tunes CPU governors and process priority automatically while games run."
    },
    "description": {
      "tr": "GameMode, oyun başlatıldığında CPU performans profilini etkinleştirir, G/Ç önceliğini artırır ve güç yönetimi ipuçlarını devreye alır; oyun kapanınca eski ayarlara döner. Steam, Lutris ve destekleyen başlatıcılarla otomatik çalışır; elle kullanmak için gamemoderun komutu vardır.",
      "en": "When a game starts, GameMode enables the CPU performance governor, raises I/O priority, and applies power-management hints, then restores the previous settings when it exits. It works automatically with Steam, Lutris, and supporting launchers, or manually through gamemoderun."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install gamemode",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install gamemode",
        "hint": "dnf"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://github.com/FeralInteractive/gamemode",
    "usage": {
      "tr": {
        "steps": [
          "Paketi kurun; servis oturum açılışında kendiliğinden başlar.",
          "Uçbirimden oyun başlatırken gamemoderun komutunu önüne ekleyin.",
          "Steam oyunlarında başlatma seçeneklerine gamemoderun %command% yazın.",
          "Etkin olup olmadığını gamemoded -s komutuyla kontrol edin."
        ],
        "tips": [
          {
            "cmd": "gamemoded -s",
            "desc": "GameMode'un etkin olup olmadığını gösterir"
          },
          {
            "cmd": "gamemoderun %command%",
            "desc": "Steam başlatma seçeneklerinde kullanılır"
          }
        ]
      },
      "en": {
        "steps": [
          "Install the package; the daemon starts automatically at login.",
          "Prefix a game command with gamemoderun when launching from a terminal.",
          "Add gamemoderun %command% to Steam launch options.",
          "Check whether it is active with gamemoded -s."
        ],
        "tips": [
          {
            "cmd": "gamemoded -s",
            "desc": "Report whether GameMode is active"
          },
          {
            "cmd": "gamemoderun %command%",
            "desc": "Use as a Steam launch option"
          }
        ]
      }
    }
  },
  {
    "id": "protonup-qt",
    "categoryId": "gaming",
    "subcategoryId": "launchers-compat",
    "name": "ProtonUp-Qt",
    "license": "GPL-3.0",
    "url": "https://github.com/DavidoTek/ProtonUp-Qt",
    "tags": [
      "Proton",
      "Wine",
      "Steam"
    ],
    "summary": {
      "tr": "Steam, Lutris ve Bottles için Proton ve Wine sürümlerini kolayca kurup yöneten araç.",
      "en": "A graphical tool for installing and managing Proton and Wine versions for Steam, Lutris, and Bottles."
    },
    "description": {
      "tr": "ProtonUp-Qt, GE-Proton ve Wine-GE gibi topluluk yapılarını tek tıkla indirir ve doğru dizinlere yerleştirir; böylece oyun tam uyumluluğunu artırmak için uyumluluk araçlarını manuel kopyalamak gerekmez.",
      "en": "ProtonUp-Qt downloads community builds like GE-Proton and Wine-GE and places them in the right directories, removing the need to copy compatibility tools manually when improving game support."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub net.davidotek.pupgui2",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://github.com/DavidoTek/ProtonUp-Qt",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı uygulama menüsünden veya `protonup-qt` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin; güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "protonup-qt",
            "desc": "ProtonUp-Qt uygulamasını komut satırından başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app from your application menu or with the `protonup-qt` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "protonup-qt",
            "desc": "Launch ProtonUp-Qt from the command line"
          }
        ]
      }
    }
  },
  {
    "id": "adriconf",
    "categoryId": "gaming",
    "subcategoryId": "launchers-compat",
    "name": "adriconf",
    "license": "GPL-3.0",
    "url": "https://github.com/alexlarsson/adriconf",
    "tags": [
      "Mesa",
      "Sürücü",
      "Sürükleyici"
    ],
    "summary": {
      "tr": "Mesa sürücüleri için oyun başına ayar ve düzeltme yöneten grafik arayüz.",
      "en": "A graphical configuration tool for Mesa drivers, including per-application overrides."
    },
    "description": {
      "tr": "adriconf, Mesa sürücülerinin genel ayarlarını ve uygulamaya özel düzeltmelerini (dri.conf) düzenlemenizi sağlar. Belirli oyunlarda performans veya uyumluluk sorunlarını gidermek için kullanışlıdır.",
      "en": "adriconf edits global Mesa driver settings and per-application overrides (dri.conf). It is useful for working around performance or compatibility issues in specific games."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install adriconf",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install adriconf",
        "hint": "dnf"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://github.com/alexlarsson/adriconf",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı uygulama menüsünden veya `adriconf` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin; güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "adriconf",
            "desc": "adriconf uygulamasını komut satırından başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app from your application menu or with the `adriconf` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "adriconf",
            "desc": "Launch adriconf from the command line"
          }
        ]
      }
    }
  },
  {
    "id": "legendary",
    "categoryId": "gaming",
    "subcategoryId": "launchers-compat",
    "name": "Legendary",
    "license": "GPL-3.0",
    "url": "https://github.com/derrod/legendary",
    "tags": [
      "Epic Games",
      "CLI",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Epic Games Launcher'ın açık kaynak, komut satırı tabanlı alternatifi.",
      "en": "An open-source command-line alternative to the Epic Games Launcher."
    },
    "description": {
      "tr": "Legendary, Epic hesabınızla giriş yapıp kütüphanenizdeki oyunları indirmenizi, güncellemenizi ve Wine/Proton ile başlatmanızı sağlar. Resmi istemciye göre daha hafiftir ve reklam ya da telemetri içermez.",
      "en": "Legendary logs into your Epic account to download, update, and launch library games with Wine or Proton. It is lighter than the official client and ships without ads or telemetry."
    },
    "install": [
      {
        "label": "pip",
        "cmd": "pipx install legendary-gl",
        "hint": "pip"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://github.com/derrod/legendary",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı uygulama menüsünden veya `legendary` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin; güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "legendary list-games",
            "desc": "Kütüphanedeki oyunları listeler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app from your application menu or with the `legendary` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "legendary list-games",
            "desc": "List games in your library"
          }
        ]
      }
    }
  },
  {
    "id": "sc-controller",
    "categoryId": "gaming",
    "subcategoryId": "launchers-compat",
    "name": "SC-Controller",
    "license": "GPL-2.0",
    "url": "https://github.com/kozec/sc-controller",
    "tags": [
      "Steam Controller",
      "Oyun kolu",
      "Eşleme"
    ],
    "summary": {
      "tr": "Steam Controller'ı masaüstü ve oyunlarda klavye/fare gibi kullanmayı sağlayan sürücü ve eşleyici.",
      "en": "A driver and remapping GUI that lets the Steam Controller act like a keyboard and mouse in games."
    },
    "description": {
      "tr": "SC-Controller, Steam Controller'ın dokunmatik yüzeylerini ve düğmelerini oyun başına farklı klavye, fare veya gamepad girişlerine eşler. Kablosuz alıcı ve Bluetooth bağlantılarını da yönetir.",
      "en": "SC-Controller maps the Steam Controller's trackpads and buttons to keyboard, mouse, or gamepad inputs per game. It also manages wireless receiver and Bluetooth connections."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub com.github.kozec.SCController",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://github.com/kozec/sc-controller",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı uygulama menüsünden veya `sc-controller` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin; güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "sc-controller",
            "desc": "SC-Controller uygulamasını komut satırından başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app from your application menu or with the `sc-controller` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "sc-controller",
            "desc": "Launch SC-Controller from the command line"
          }
        ]
      }
    }
  },
  {
    "id": "ppsspp",
    "categoryId": "gaming",
    "subcategoryId": "emulators",
    "name": "PPSSPP",
    "license": "GPL-2.0",
    "url": "https://www.ppsspp.org/",
    "tags": [
      "PSP",
      "Öykünme",
      "Taşınabilir"
    ],
    "summary": {
      "tr": "Sony PSP oyunlarını yüksek çözünürlükte çalıştıran hızlı ve açık kaynak öykünücü.",
      "en": "A fast, open-source PlayStation Portable emulator with HD rendering and save states."
    },
    "description": {
      "tr": "PPSSPP, PSP oyunlarını ölçeklenmiş çözünürlük, shader efektleri ve kayıt durumu desteğiyle çalıştırır. Harici gamepad eşlemesi, kayıt yedeği ve çoklu platform senkronizasyonu sunar.",
      "en": "PPSSPP runs PSP games with upscaled resolution, shader effects, and save states. It supports external gamepad mapping, save backups, and cross-platform sync."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.ppsspp.PPSSPP",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://www.ppsspp.org/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı uygulama menüsünden veya `ppsspp` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin; güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "ppsspp",
            "desc": "PPSSPP uygulamasını komut satırından başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app from your application menu or with the `ppsspp` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "ppsspp",
            "desc": "Launch PPSSPP from the command line"
          }
        ]
      }
    }
  },
  {
    "id": "mame",
    "categoryId": "gaming",
    "subcategoryId": "emulators",
    "name": "MAME",
    "license": "GPL-2.0",
    "url": "https://www.mamedev.org/",
    "tags": [
      "Arcade",
      "ROM",
      "Öykünme"
    ],
    "summary": {
      "tr": "Klasik arcade makinelerini ve retromakineleri öykünen referans uygulama.",
      "en": "The reference emulator for arcade machines and vintage computers, preserving decades of gaming history."
    },
    "description": {
      "tr": "MAME binlerce arcade ve eski bilgisayar platformunu destekler; kalibrasyon, denetim ve belgeleme araçlarıyla oyun tarihini korumayı amaçlar. Komut satırı veya MAMEUI arayüzüyle ROM arşivlerinizi çalıştırabilirsiniz.",
      "en": "MAME supports thousands of arcade and vintage computer platforms, aiming to preserve gaming history with calibration and documentation tools. You can run ROM archives via its UI or command line."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install mame",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install mame",
        "hint": "dnf"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://www.mamedev.org/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı uygulama menüsünden veya `mame` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin; güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "mame -help",
            "desc": "Komut satırı seçeneklerini gösterir"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app from your application menu or with the `mame` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "mame -help",
            "desc": "Show command-line options"
          }
        ]
      }
    }
  },
  {
    "id": "mednafen",
    "categoryId": "gaming",
    "subcategoryId": "emulators",
    "name": "Mednafen",
    "license": "GPL-2.0",
    "url": "https://mednafen.github.io/",
    "tags": [
      "Çoklu sistem",
      "Öykünme",
      "Retro"
    ],
    "summary": {
      "tr": "Çok sayıda retro konsolu tek çekirdekte öykünen, hassasiyete odaklı öykünücü.",
      "en": "A multi-system emulator focused on accuracy, supporting many classic consoles."
    },
    "description": {
      "tr": "Mednafen, PlayStation, Saturn, SNES, Genesis ve PC Engine gibi sistemleri yüksek doğrulukla öykünen bir uygulamadır. Komut satırı yapılandırması ve güçlü kayıt/geri sarma özellikleri sunar.",
      "en": "Mednafen emulates systems such as PlayStation, Saturn, SNES, Genesis, and PC Engine with high accuracy, and offers command-line configuration plus save states and rewinding."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install mednafen",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install mednafen",
        "hint": "dnf"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://mednafen.github.io/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı uygulama menüsünden veya `mednafen` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin; güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "mednafen oyun.iso",
            "desc": "Bir disk imajını öykünücüde açar"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app from your application menu or with the `mednafen` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "mednafen oyun.iso",
            "desc": "Open a disc image in the emulator"
          }
        ]
      }
    }
  },
  {
    "id": "dosbox-staging",
    "categoryId": "gaming",
    "subcategoryId": "emulators",
    "name": "DOSBox Staging",
    "license": "GPL-2.0",
    "url": "https://dosbox-staging.github.io/",
    "tags": [
      "DOS",
      "Retro",
      "Öykünme"
    ],
    "summary": {
      "tr": "DOS oyunlarını modern ekranlarda ve ses sistemlerinde çalıştırmak için yenilenmiş DOSBox.",
      "en": "A modernised DOSBox focused on running classic DOS games with better audio and display support."
    },
    "description": {
      "tr": "DOSBox Staging, özgün DOSBox'ın kod tabanını modern sistemlere uyarlar; daha iyi ses, grafik ölçekleme, MIDI ve komut dosyası desteği sunar. Eski DOS oyunlarını ve yazılımlarını sorunsuz çalıştırmak için tercih edilir.",
      "en": "DOSBox Staging modernises the original DOSBox codebase with better audio, display scaling, MIDI, and scripting. It is a reliable way to run classic DOS games and software."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub io.github.dosbox-staging",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://dosbox-staging.github.io/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı uygulama menüsünden veya `dosbox-staging` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin; güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "dosbox-staging",
            "desc": "DOSBox Staging uygulamasını komut satırından başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app from your application menu or with the `dosbox-staging` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "dosbox-staging",
            "desc": "Launch DOSBox Staging from the command line"
          }
        ]
      }
    }
  },
  {
    "id": "mgba-qt",
    "categoryId": "gaming",
    "subcategoryId": "emulators",
    "name": "mGBA",
    "license": "MPL-2.0",
    "url": "https://mgba.io/",
    "tags": [
      "Game Boy",
      "Öykünme",
      "Retro"
    ],
    "summary": {
      "tr": "Game Boy Advance, Color ve orijinal Game Boy oyunlarını doğru biçimde çalıştıran öykünücü.",
      "en": "An accurate emulator for Game Boy Advance, Game Boy Color, and original Game Boy games."
    },
    "description": {
      "tr": "mGBA, düşük sistem gereksinimleriyle yüksek doğruluk sunar; kayıt durumları, hızlandırma, netplay ve cheats desteği vardır. Qt arayüzü sayesinde kolayca yapılandırılır.",
      "en": "mGBA delivers high accuracy with low system requirements, plus save states, fast-forward, netplay, and cheats. Its Qt front end is easy to configure."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install mgba-qt",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install mgba-qt",
        "hint": "dnf"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://mgba.io/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı uygulama menüsünden veya `mgba-qt` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin; güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "mgba-qt",
            "desc": "mGBA uygulamasını komut satırından başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app from your application menu or with the `mgba-qt` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "mgba-qt",
            "desc": "Launch mGBA from the command line"
          }
        ]
      }
    }
  },
  {
    "id": "vkbasalt",
    "categoryId": "gaming",
    "subcategoryId": "performance-tools",
    "name": "vkBasalt",
    "license": "Zlib",
    "url": "https://github.com/dadschoorse/vkBasalt",
    "tags": [
      "Vulkan",
      "Sonradan işleme",
      "Oyun"
    ],
    "summary": {
      "tr": "Vulkan oyunlarına sonradan işleme yoluyla keskinleştirme, renk ve efekt ekleyen katman.",
      "en": "A Vulkan layer that adds post-processing effects like sharpening and colour adjustments to games."
    },
    "description": {
      "tr": "vkBasalt, Vulkan tabanlı oyunlara benzeri görüntü iyileştirmeleri ve FXAA gibi kenar yumuşatma uygular. Yapılandırma dosyası sayesinde oyun başına farklı profiller tanımlanabilir.",
      "en": "vkBasalt applies post-processing effects such as sharpening and FXAA to Vulkan games. Its configuration file allows per-game profiles."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install vkbasalt",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install vkbasalt",
        "hint": "dnf"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://github.com/dadschoorse/vkBasalt",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı uygulama menüsünden veya `vkbasalt` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin; güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "vkbasalt --help",
            "desc": "Katman seçeneklerini listeler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app from your application menu or with the `vkbasalt` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "vkbasalt --help",
            "desc": "List layer options"
          }
        ]
      }
    }
  },
  {
    "id": "corectrl",
    "categoryId": "gaming",
    "subcategoryId": "performance-tools",
    "name": "CoreCtrl",
    "license": "GPL-3.0",
    "url": "https://gitlab.com/corectrl/corectrl",
    "tags": [
      "GPU",
      "CPU",
      "Güç"
    ],
    "summary": {
      "tr": "AMD ve Intel donanımında güç profili, fan eğrisi ve saat hızlarını yöneten araç.",
      "en": "A graphical application for controlling power profiles, fan curves, and clocks on AMD and Intel hardware."
    },
    "description": {
      "tr": "CoreCtrl, GPU ve CPU frekanslarını, güç limitlerini ve fan davranışlarını uygulama bazında yönetmenizi sağlar. Oyun başladığında otomatik yüksek performans profiline geçebilirsiniz.",
      "en": "CoreCtrl manages GPU and CPU frequencies, power limits, and fan behaviour per application. It can switch to a high-performance profile automatically when a game launches."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install corectrl",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install corectrl",
        "hint": "dnf"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://gitlab.com/corectrl/corectrl",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı uygulama menüsünden veya `corectrl` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin; güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "corectrl",
            "desc": "CoreCtrl uygulamasını komut satırından başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app from your application menu or with the `corectrl` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "corectrl",
            "desc": "Launch CoreCtrl from the command line"
          }
        ]
      }
    }
  },
  {
    "id": "goverlay",
    "categoryId": "gaming",
    "subcategoryId": "performance-tools",
    "name": "GOverlay",
    "license": "GPL-3.0",
    "url": "https://github.com/benjamimgois/goverlay",
    "tags": [
      "MangoHud",
      "vkBasalt",
      "Arayüz"
    ],
    "summary": {
      "tr": "MangoHud ve vkBasalt yapılandırmalarını grafik arayüzden düzenlemeyi sağlayan yardımcı.",
      "en": "A graphical front end for configuring MangoHud and vkBasalt without editing config files."
    },
    "description": {
      "tr": "GOverlay, MangoHud'un hangi performans metriklerini göstereceğini, vkBasalt efektlerini ve oyun başına ortam değişkenlerini görsel olarak ayarlar. Elle yapılandırma dosyası yazma ihtiyacını ortadan kaldırır.",
      "en": "GOverlay visually configures which MangoHud metrics to display, vkBasalt effects, and per-game environment variables, removing the need to hand-edit config files."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install goverlay",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install goverlay",
        "hint": "dnf"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://github.com/benjamimgois/goverlay",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı uygulama menüsünden veya `goverlay` komutuyla başlatın.",
          "Ayarları kendi kullanım alışkanlıklarınıza göre özelleştirin; güncellemeleri düzenli olarak paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "goverlay",
            "desc": "GOverlay uygulamasını komut satırından başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app from your application menu or with the `goverlay` command.",
          "Tune the settings to match your workflow and keep the app updated through your package manager or its built-in updater."
        ],
        "tips": [
          {
            "cmd": "goverlay",
            "desc": "Launch GOverlay from the command line"
          }
        ]
      }
    }
  }
]);

window.LP.data.addApps([
  {
    "id": "gamehub",
    "categoryId": "gaming",
    "subcategoryId": "launchers-compat",
    "name": "GameHub",
    "license": "MIT",
    "url": "https://github.com/tkashkin/GameHub",
    "tags": [
      "Oyun",
      "Kütüphane",
      "Launcher"
    ],
    "summary": {
      "tr": "Steam, GOG, Humble Bundle ve itch.io oyunlarını tek kütüphanede toplayan açık kaynak oyun başlatıcısı.",
      "en": "An open-source game launcher that unifies Steam, GOG, Humble Bundle, and itch.io libraries in one place."
    },
    "description": {
      "tr": "GameHub farklı mağazalardaki oyunları tek arayüzde listeler, kurulu oyunları algılar ve Wine/Proton tabanlı çalıştırma seçenekleri sunar. Emülatörlerle birlikte kullanılarak masaüstü oyun deneyimi tek noktadan yönetilebilir.",
      "en": "GameHub lists games from different stores in a single interface, detects installed titles, and offers Wine/Proton-based launching. Used alongside emulators, it centralises the desktop gaming experience."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub com.github.tkashkin.gamehub",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://github.com/tkashkin/GameHub/wiki",
    "usage": {
      "tr": {
        "steps": [
          "GameHub uygulamasını uygulama menüsünden veya `gamehub` komutuyla başlatın.",
          "Ayarları kullanımınıza göre özelleştirin; güncellemeleri paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "gamehub",
            "desc": "GameHub uygulamasını başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch GameHub from your application menu or with the `gamehub` command.",
          "Adjust the settings to match your workflow and keep updates coming through your package manager or the in-app updater."
        ],
        "tips": [
          {
            "cmd": "gamehub",
            "desc": "Starts GameHub"
          }
        ]
      }
    }
  },
  {
    "id": "minigalaxy",
    "categoryId": "gaming",
    "subcategoryId": "launchers-compat",
    "name": "Minigalaxy",
    "license": "GPL-3.0",
    "url": "https://sharkwouter.github.io/minigalaxy/",
    "tags": [
      "GOG",
      "Oyun",
      "İndirme"
    ],
    "summary": {
      "tr": "GOG hesabınızdaki oyunları indirip başlatmanızı sağlayan sade ve hafif masaüstü istemcisi.",
      "en": "A simple, lightweight desktop client for downloading and launching games from your GOG account."
    },
    "description": {
      "tr": "Minigalaxy, GOG kütüphanenizi tarar, oyunları sıraya alarak indirir ve Wine veya yerel çalıştırıcılarla açar. Eklentilerle ek mağaza ve kurulum seçenekleri eklenebilir.",
      "en": "Minigalaxy scans your GOG library, queues downloads, and launches games through Wine or native runners. Extensions can add extra store and installation options."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub io.github.sharkwouter.Minigalaxy",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://sharkwouter.github.io/minigalaxy/",
    "usage": {
      "tr": {
        "steps": [
          "Minigalaxy uygulamasını uygulama menüsünden veya `minigalaxy` komutuyla başlatın.",
          "Ayarları kullanımınıza göre özelleştirin; güncellemeleri paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "minigalaxy",
            "desc": "Minigalaxy uygulamasını başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Minigalaxy from your application menu or with the `minigalaxy` command.",
          "Adjust the settings to match your workflow and keep updates coming through your package manager or the in-app updater."
        ],
        "tips": [
          {
            "cmd": "minigalaxy",
            "desc": "Starts Minigalaxy"
          }
        ]
      }
    }
  },
  {
    "id": "itch",
    "categoryId": "gaming",
    "subcategoryId": "launchers-compat",
    "name": "itch",
    "license": "MIT",
    "url": "https://itch.io/app",
    "tags": [
      "itch.io",
      "Bağımsız oyun",
      "Mağaza"
    ],
    "summary": {
      "tr": "Bağımsız oyunları ve geliştirici araçlarını indirip yönetmeyi sağlayan itch.io masaüstü uygulaması.",
      "en": "The itch.io desktop application for downloading and managing indie games and developer tools."
    },
    "description": {
      "tr": "itch istemcisi satın aldığınız veya ücretsiz edindiğiniz oyunları otomatik günceller, kurulum klasörlerini yönetir ve doğrudan başlatma kısayolları oluşturur. Oyun geliştiricileri için butler tabanlı yükleme akışı da sunar.",
      "en": "The itch client auto-updates purchased or free games, manages install folders, and creates launch shortcuts. It also offers a butler-based upload workflow for game developers."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub io.itch.itch",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://itch.io/app",
    "usage": {
      "tr": {
        "steps": [
          "itch uygulamasını uygulama menüsünden veya `itch` komutuyla başlatın.",
          "Ayarları kullanımınıza göre özelleştirin; güncellemeleri paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "itch",
            "desc": "itch uygulamasını başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch itch from your application menu or with the `itch` command.",
          "Adjust the settings to match your workflow and keep updates coming through your package manager or the in-app updater."
        ],
        "tips": [
          {
            "cmd": "itch",
            "desc": "Starts itch"
          }
        ]
      }
    }
  },
  {
    "id": "protontricks",
    "categoryId": "gaming",
    "subcategoryId": "launchers-compat",
    "name": "Protontricks",
    "license": "GPL-3.0",
    "url": "https://github.com/Matoking/protontricks",
    "tags": [
      "Proton",
      "Winetricks",
      "Steam"
    ],
    "summary": {
      "tr": "Steam Proton oyunlarının Wine öneklerine Winetricks bileşenleri ve DLL'leri kurmayı kolaylaştıran araç.",
      "en": "A tool that simplifies installing Winetricks components and DLLs into Steam Proton game prefixes."
    },
    "description": {
      "tr": "Protontricks, Steam oyunlarının Proton öneklerini otomatik bulur ve Winetricks komutlarını doğru önek üzerinde çalıştırır. Ses, medya kodekleri veya Visual C++ çalışma zamanları gibi ek bileşenler gerektiğinde hızlı çözüm sunar.",
      "en": "Protontricks finds Steam games' Proton prefixes automatically and runs Winetricks commands on the correct prefix. It provides a quick fix when extra components such as media codecs or Visual C++ runtimes are needed."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub com.github.Matoking.protontricks",
        "hint": "flatpak"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://github.com/Matoking/protontricks",
    "usage": {
      "tr": {
        "steps": [
          "Protontricks aracını uçbirimde `protontricks -l` komutuyla başlatın.",
          "Komut seçeneklerini `--help` çıktısından inceleyip gereken parametreleri kendi ortamınıza göre uyarlayın."
        ],
        "tips": [
          {
            "cmd": "protontricks -l",
            "desc": "Protontricks uygulamasını başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Run the Protontricks tool in a terminal with the `protontricks -l` command.",
          "Review the available options with `--help` and adapt the parameters to your own environment."
        ],
        "tips": [
          {
            "cmd": "protontricks -l",
            "desc": "Starts Protontricks"
          }
        ]
      }
    }
  },
  {
    "id": "winetricks",
    "categoryId": "gaming",
    "subcategoryId": "launchers-compat",
    "name": "Winetricks",
    "license": "LGPL-2.1",
    "url": "https://github.com/Winetricks/winetricks",
    "tags": [
      "Wine",
      "DLL",
      "Yapılandırma"
    ],
    "summary": {
      "tr": "Wine öneklerine Windows bileşenleri, yazı tipleri ve çalışma zamanları kurmak için kullanılan betik aracı.",
      "en": "A script tool for installing Windows components, fonts, and runtimes into Wine prefixes."
    },
    "description": {
      "tr": "Winetricks, Wine'ın eksik bıraktığı DirectX, .NET, Visual C++ ve medya bileşenlerini tek komutla kurmayı sağlar. Belirli bir öneki hedefleyerek uygulama uyumluluğunu artırabilirsiniz.",
      "en": "Winetricks installs components Wine does not ship, such as DirectX, .NET, Visual C++, and media foundations, with a single command. Targeting a specific prefix improves application compatibility."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install winetricks",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install winetricks",
        "hint": "dnf"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://github.com/Winetricks/winetricks",
    "usage": {
      "tr": {
        "steps": [
          "Winetricks aracını uçbirimde `winetricks --gui` komutuyla başlatın.",
          "Komut seçeneklerini `--help` çıktısından inceleyip gereken parametreleri kendi ortamınıza göre uyarlayın."
        ],
        "tips": [
          {
            "cmd": "winetricks --gui",
            "desc": "Winetricks uygulamasını başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Run the Winetricks tool in a terminal with the `winetricks --gui` command.",
          "Review the available options with `--help` and adapt the parameters to your own environment."
        ],
        "tips": [
          {
            "cmd": "winetricks --gui",
            "desc": "Starts Winetricks"
          }
        ]
      }
    }
  },
  {
    "id": "rpcs3",
    "categoryId": "gaming",
    "subcategoryId": "emulators",
    "name": "RPCS3",
    "license": "GPL-2.0",
    "url": "https://rpcs3.net/",
    "tags": [
      "PlayStation 3",
      "Öykünücü",
      "Vulkan"
    ],
    "summary": {
      "tr": "PlayStation 3 oyunlarını ve yazılımlarını Vulkan ve OpenGL üzerinde çalıştıran açık kaynak öykünücü.",
      "en": "An open-source PlayStation 3 emulator that runs games and software over Vulkan and OpenGL."
    },
    "description": {
      "tr": "RPCS3, Cell işlemcisini ve RSX grafik birimini yazılımsal olarak taklit eder; oyun içi ayarlar, kayıt yönetimi ve güncelleme kurulumu sunar. Güçlü bir işlemci ve Vulkan uyumlu ekran kartıyla daha iyi performans verir.",
      "en": "RPCS3 emulates the Cell processor and RSX graphics unit in software, with per-game settings, save management, and update installation. It performs best with a capable CPU and Vulkan-compatible GPU."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub net.rpcs3.RPCS3",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://rpcs3.net/",
    "usage": {
      "tr": {
        "steps": [
          "RPCS3 uygulamasını uygulama menüsünden veya `rpcs3` komutuyla başlatın.",
          "Ayarları kullanımınıza göre özelleştirin; güncellemeleri paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "rpcs3",
            "desc": "RPCS3 uygulamasını başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch RPCS3 from your application menu or with the `rpcs3` command.",
          "Adjust the settings to match your workflow and keep updates coming through your package manager or the in-app updater."
        ],
        "tips": [
          {
            "cmd": "rpcs3",
            "desc": "Starts RPCS3"
          }
        ]
      }
    }
  },
  {
    "id": "cemu",
    "categoryId": "gaming",
    "subcategoryId": "emulators",
    "name": "Cemu",
    "license": "MPL-2.0",
    "url": "https://cemu.info/",
    "tags": [
      "Wii U",
      "Öykünücü",
      "Vulkan"
    ],
    "summary": {
      "tr": "Wii U oyunlarını yüksek çözünürlük ve gelişmiş grafik seçenekleriyle çalıştıran öykünücü.",
      "en": "A Wii U emulator that runs games at high resolutions with advanced graphics options."
    },
    "description": {
      "tr": "Cemu, Wii U sistem yazılımını ve oyunlarını Vulkan üzerinde çalıştırır; grafik paketleri, özel denetleyici eşlemeleri ve kayıt yönetimi sunar. 4K çözünürlük ve gelişmiş gölgelendirici ayarları destekler.",
      "en": "Cemu runs Wii U system software and games over Vulkan, offering graphics packs, custom controller mappings, and save management. It supports 4K resolution and enhanced shader settings."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub info.cemu.Cemu",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://cemu.info/",
    "usage": {
      "tr": {
        "steps": [
          "Cemu uygulamasını uygulama menüsünden veya `cemu` komutuyla başlatın.",
          "Ayarları kullanımınıza göre özelleştirin; güncellemeleri paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "cemu",
            "desc": "Cemu uygulamasını başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Cemu from your application menu or with the `cemu` command.",
          "Adjust the settings to match your workflow and keep updates coming through your package manager or the in-app updater."
        ],
        "tips": [
          {
            "cmd": "cemu",
            "desc": "Starts Cemu"
          }
        ]
      }
    }
  },
  {
    "id": "xemu",
    "categoryId": "gaming",
    "subcategoryId": "emulators",
    "name": "xemu",
    "license": "GPL-2.0",
    "url": "https://xemu.app/",
    "tags": [
      "Xbox",
      "Öykünücü",
      "QEMU"
    ],
    "summary": {
      "tr": "İlk Xbox konsolunun oyunlarını modern bilgisayarlarda çalıştıran açık kaynak öykünücü.",
      "en": "An open-source emulator that runs original Xbox games on modern computers."
    },
    "description": {
      "tr": "xemu, QEMU tabanlı sanallaştırma ve özel donanım taklidiyle Xbox oyunlarını çalıştırır. BIOS ve disk imajı gerektirir; oyun başına ayarlar ve kayıt yönetimi arayüzden yapılır.",
      "en": "xemu runs Xbox games using QEMU-based virtualisation and custom hardware emulation. It requires a BIOS and disc image, with per-game settings and save management handled in the interface."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub app.xemu.xemu",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://xemu.app/",
    "usage": {
      "tr": {
        "steps": [
          "xemu uygulamasını uygulama menüsünden veya `xemu` komutuyla başlatın.",
          "Ayarları kullanımınıza göre özelleştirin; güncellemeleri paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "xemu",
            "desc": "xemu uygulamasını başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch xemu from your application menu or with the `xemu` command.",
          "Adjust the settings to match your workflow and keep updates coming through your package manager or the in-app updater."
        ],
        "tips": [
          {
            "cmd": "xemu",
            "desc": "Starts xemu"
          }
        ]
      }
    }
  },
  {
    "id": "flycast",
    "categoryId": "gaming",
    "subcategoryId": "emulators",
    "name": "Flycast",
    "license": "GPL-2.0",
    "url": "https://github.com/flyinghead/flycast",
    "tags": [
      "Dreamcast",
      "Naomi",
      "Öykünücü"
    ],
    "summary": {
      "tr": "Dreamcast ve NAOMI arcade oyunlarını yüksek çözünürlükte çalıştıran çok platformlu öykünücü.",
      "en": "A multi-platform emulator that runs Dreamcast and NAOMI arcade games at high resolution."
    },
    "description": {
      "tr": "Flycast; Dreamcast, NAOMI ve Atomiswave oyunlarını Vulkan veya OpenGL ile çalıştırır. Ağ oynama, kayıt durumları, genişletme paketleri ve RetroArch çekirdeği olarak kullanım desteği sunar.",
      "en": "Flycast runs Dreamcast, NAOMI, and Atomiswave games with Vulkan or OpenGL. It supports network play, save states, expansion packs, and use as a RetroArch core."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub org.flycast.Flycast",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://github.com/flyinghead/flycast",
    "usage": {
      "tr": {
        "steps": [
          "Flycast uygulamasını uygulama menüsünden veya `flycast` komutuyla başlatın.",
          "Ayarları kullanımınıza göre özelleştirin; güncellemeleri paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "flycast",
            "desc": "Flycast uygulamasını başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch Flycast from your application menu or with the `flycast` command.",
          "Adjust the settings to match your workflow and keep updates coming through your package manager or the in-app updater."
        ],
        "tips": [
          {
            "cmd": "flycast",
            "desc": "Starts Flycast"
          }
        ]
      }
    }
  },
  {
    "id": "scummvm",
    "categoryId": "gaming",
    "subcategoryId": "emulators",
    "name": "ScummVM",
    "license": "GPL-3.0",
    "url": "https://www.scummvm.org/",
    "tags": [
      "Macera oyunları",
      "Point-and-click",
      "Öykünücü"
    ],
    "summary": {
      "tr": "Klasik point-and-click macera oyunlarını modern sistemlerde çalıştıran oyun motoru.",
      "en": "A game engine that runs classic point-and-click adventure games on modern systems."
    },
    "description": {
      "tr": "ScummVM, LucasArts, Sierra ve Revolution yazılımı gibi birçok eski macera oyununun motorunu yeniden uygular. Oyun dosyalarını ekleyip modern denetleyiciler, yüksek çözünürlük ve kayıt özellikleriyle oynayabilirsiniz.",
      "en": "ScummVM reimplements the engines of many classic adventure games from LucasArts, Sierra, Revolution Software, and others. Add game files and play with modern controllers, higher resolutions, and save support."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install scummvm",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install scummvm",
        "hint": "dnf"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://www.scummvm.org/",
    "usage": {
      "tr": {
        "steps": [
          "ScummVM uygulamasını uygulama menüsünden veya `scummvm` komutuyla başlatın.",
          "Ayarları kullanımınıza göre özelleştirin; güncellemeleri paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "scummvm",
            "desc": "ScummVM uygulamasını başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch ScummVM from your application menu or with the `scummvm` command.",
          "Adjust the settings to match your workflow and keep updates coming through your package manager or the in-app updater."
        ],
        "tips": [
          {
            "cmd": "scummvm",
            "desc": "Starts ScummVM"
          }
        ]
      }
    }
  },
  {
    "id": "greenwithenvy",
    "categoryId": "gaming",
    "subcategoryId": "performance-tools",
    "name": "GreenWithEnvy",
    "license": "GPL-3.0",
    "url": "https://gitlab.com/leinardi/gwe",
    "tags": [
      "NVIDIA",
      "GPU",
      "Fan"
    ],
    "summary": {
      "tr": "NVIDIA ekran kartlarının saat hızı, güç sınırı ve fan eğrisini yönetmek için masaüstü aracı.",
      "en": "A desktop tool for managing NVIDIA graphics card clocks, power limits, and fan curves."
    },
    "description": {
      "tr": "GreenWithEnvy; GPU bilgilerini, sıcaklıkları ve fan hızlarını izler; profil oluşturarak oyun veya sessiz çalışma için farklı saat ve fan ayarları kaydeder. Oyun sırasında performans izleme için grafikler sunar.",
      "en": "GreenWithEnvy monitors GPU information, temperatures, and fan speeds, and saves profiles for different clock and fan settings for gaming or quiet operation. It provides graphs for in-game performance monitoring."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub com.leinardi.gwe",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://gitlab.com/leinardi/gwe",
    "usage": {
      "tr": {
        "steps": [
          "GreenWithEnvy uygulamasını uygulama menüsünden veya `gwe` komutuyla başlatın.",
          "Ayarları kullanımınıza göre özelleştirin; güncellemeleri paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "gwe",
            "desc": "GreenWithEnvy uygulamasını başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch GreenWithEnvy from your application menu or with the `gwe` command.",
          "Adjust the settings to match your workflow and keep updates coming through your package manager or the in-app updater."
        ],
        "tips": [
          {
            "cmd": "gwe",
            "desc": "Starts GreenWithEnvy"
          }
        ]
      }
    }
  },
  {
    "id": "lact",
    "categoryId": "gaming",
    "subcategoryId": "performance-tools",
    "name": "LACT",
    "license": "MIT",
    "url": "https://github.com/ilya-zlobintsev/LACT",
    "tags": [
      "AMD",
      "GPU",
      "Fan"
    ],
    "summary": {
      "tr": "AMD ekran kartlarını izleyip saat hızı, güç ve fan ayarlarını yönetmenizi sağlayan araç.",
      "en": "A tool for monitoring AMD graphics cards and managing clocks, power, and fan settings."
    },
    "description": {
      "tr": "LACT, Linux için AMD GPU denetimini tek arayüzde toplar; sıcaklık ve kullanım grafikleri, fan eğrileri, güç sınırları ve profil tabanlı hız aşırtma seçenekleri sunar. Küçük daemon yapısıyla komut satırından da yönetilebilir.",
      "en": "LACT centralises AMD GPU control on Linux with temperature and usage graphs, fan curves, power limits, and profile-based overclocking. Its small daemon can also be managed from the command line."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub io.github.ilya_zlobintsev.LACT",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://github.com/ilya-zlobintsev/LACT",
    "usage": {
      "tr": {
        "steps": [
          "LACT uygulamasını uygulama menüsünden veya `lact` komutuyla başlatın.",
          "Ayarları kullanımınıza göre özelleştirin; güncellemeleri paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "lact",
            "desc": "LACT uygulamasını başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch LACT from your application menu or with the `lact` command.",
          "Adjust the settings to match your workflow and keep updates coming through your package manager or the in-app updater."
        ],
        "tips": [
          {
            "cmd": "lact",
            "desc": "Starts LACT"
          }
        ]
      }
    }
  },
  {
    "id": "nvidia-settings",
    "categoryId": "gaming",
    "subcategoryId": "performance-tools",
    "name": "NVIDIA X Server Settings",
    "license": "GPL-2.0",
    "url": "https://github.com/NVIDIA/nvidia-settings",
    "tags": [
      "NVIDIA",
      "Sürücü",
      "Ekran"
    ],
    "summary": {
      "tr": "NVIDIA sürücüsünün ekran, görüntü kalitesi ve performans ayarlarını yöneten resmî araç.",
      "en": "The official tool for managing NVIDIA driver display, image quality, and performance settings."
    },
    "description": {
      "tr": "NVIDIA X Server Settings; çoklu monitör düzeni, yenileme hızı, renk ayarları, soğutma ve güç yönetimi seçeneklerini sunar. Sürücü sürümünü ve GPU durumunu görüntülemek için de kullanılır.",
      "en": "NVIDIA X Server Settings offers multi-monitor layout, refresh rate, colour settings, cooling, and power management options. It is also used to check the driver version and GPU status."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install nvidia-settings",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install nvidia-settings",
        "hint": "dnf"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://github.com/NVIDIA/nvidia-settings",
    "usage": {
      "tr": {
        "steps": [
          "NVIDIA X Server Settings uygulamasını uygulama menüsünden veya `nvidia-settings` komutuyla başlatın.",
          "Ayarları kullanımınıza göre özelleştirin; güncellemeleri paket yöneticinizden veya uygulama içinden takip edin."
        ],
        "tips": [
          {
            "cmd": "nvidia-settings",
            "desc": "NVIDIA X Server Settings uygulamasını başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch NVIDIA X Server Settings from your application menu or with the `nvidia-settings` command.",
          "Adjust the settings to match your workflow and keep updates coming through your package manager or the in-app updater."
        ],
        "tips": [
          {
            "cmd": "nvidia-settings",
            "desc": "Starts NVIDIA X Server Settings"
          }
        ]
      }
    }
  },
  {
    "id": "radeontop",
    "categoryId": "gaming",
    "subcategoryId": "performance-tools",
    "name": "Radeontop",
    "license": "GPL-3.0",
    "url": "https://github.com/clbr/radeontop",
    "tags": [
      "AMD",
      "GPU",
      "İzleme"
    ],
    "summary": {
      "tr": "AMD ekran kartlarının kullanımını uçbirimde gerçek zamanlı gösteren hafif izleme aracı.",
      "en": "A lightweight terminal monitor that shows AMD graphics card utilisation in real time."
    },
    "description": {
      "tr": "Radeontop; GPU yükü, bellek kullanımı, grafik motorları ve saat hızları gibi bilgileri renkli bir metin arayüzünde gösterir. Oyun performansını hızlıca kontrol etmek için idealdir.",
      "en": "Radeontop displays GPU load, memory usage, graphics engines, and clock speeds in a colourful text interface. It is ideal for quickly checking gaming performance."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install radeontop",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install radeontop",
        "hint": "dnf"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://github.com/clbr/radeontop",
    "usage": {
      "tr": {
        "steps": [
          "Radeontop aracını uçbirimde `radeontop` komutuyla başlatın.",
          "Komut seçeneklerini `--help` çıktısından inceleyip gereken parametreleri kendi ortamınıza göre uyarlayın."
        ],
        "tips": [
          {
            "cmd": "radeontop",
            "desc": "Radeontop uygulamasını başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Run the Radeontop tool in a terminal with the `radeontop` command.",
          "Review the available options with `--help` and adapt the parameters to your own environment."
        ],
        "tips": [
          {
            "cmd": "radeontop",
            "desc": "Starts Radeontop"
          }
        ]
      }
    }
  },
  {
    "id": "glmark2",
    "categoryId": "gaming",
    "subcategoryId": "performance-tools",
    "name": "GLMark2",
    "license": "GPL-3.0",
    "url": "https://github.com/glmark2/glmark2",
    "tags": [
      "OpenGL",
      "Kıyaslama",
      "GPU"
    ],
    "summary": {
      "tr": "OpenGL performansını ölçmek için sahneler çalıştıran açık kaynak kıyaslama aracı.",
      "en": "An open-source benchmark that runs scenes to measure OpenGL performance."
    },
    "description": {
      "tr": "GLMark2, gölgelendirici, doku, ışıklandırma ve tampon işlemlerini test eden sahnelerle ekran kartı performansını puanlar. Sürücü değişikliklerinden sonra performans farkını görmek için kullanılabilir.",
      "en": "GLMark2 scores graphics card performance with scenes testing shaders, textures, lighting, and buffer operations. It can compare performance after driver changes."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install glmark2",
        "hint": "apt"
      },
      {
        "label": "Fedora",
        "cmd": "sudo dnf install glmark2",
        "hint": "dnf"
      }
    ],
    "type": "CLI",
    "docsUrl": "https://github.com/glmark2/glmark2",
    "usage": {
      "tr": {
        "steps": [
          "GLMark2 aracını uçbirimde `glmark2` komutuyla başlatın.",
          "Komut seçeneklerini `--help` çıktısından inceleyip gereken parametreleri kendi ortamınıza göre uyarlayın."
        ],
        "tips": [
          {
            "cmd": "glmark2",
            "desc": "GLMark2 uygulamasını başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Run the GLMark2 tool in a terminal with the `glmark2` command.",
          "Review the available options with `--help` and adapt the parameters to your own environment."
        ],
        "tips": [
          {
            "cmd": "glmark2",
            "desc": "Starts GLMark2"
          }
        ]
      }
    }
  },
  {
    "id": "melonds",
    "categoryId": "gaming",
    "subcategoryId": "emulators",
    "name": "melonDS",
    "license": "GPL-3.0-only",
    "url": "https://melonds.kuribo64.net/",
    "tags": [
      "Nintendo DS",
      "DSi",
      "Öykünücü"
    ],
    "summary": {
      "tr": "Nintendo DS ve DSi oyunlarını yüksek doğrulukla çalıştıran açık kaynak öykünücü.",
      "en": "An open-source emulator that runs Nintendo DS and DSi games with high accuracy."
    },
    "description": {
      "tr": "melonDS; Nintendo DS ve DSi donanımını hassas biçimde taklit ederek oyunları yüksek uyumlulukla çalıştırır. Wi-Fi, dokunmatik ekran ve kayıt durumu desteği sunar.",
      "en": "melonDS accurately emulates Nintendo DS and DSi hardware for high game compatibility. It supports Wi-Fi, touchscreen input and save states."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub net.kuribo64.melonDS",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://github.com/melonDS-emu/melonDS",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı açın ve File > Open ROM ile bir Nintendo DS veya DSi ROM dosyası seçin.",
          "Kontrol ve ekran düzenini Config menüsünden ayarlayın."
        ],
        "tips": [
          {
            "cmd": "flatpak run net.kuribo64.melonDS",
            "desc": "Uygulamayı başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Open the app and choose a Nintendo DS or DSi ROM with File > Open ROM.",
          "Configure controls and screen layout from the Config menu."
        ],
        "tips": [
          {
            "cmd": "flatpak run net.kuribo64.melonDS",
            "desc": "Launch the app"
          }
        ]
      }
    }
  },
  {
    "id": "openttd",
    "categoryId": "gaming",
    "subcategoryId": "launchers-compat",
    "name": "OpenTTD",
    "license": "GPL-2.0",
    "url": "https://www.openttd.org/",
    "tags": [
      "Strateji",
      "Ulaşım",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Transport Tycoon Deluxe tabanlı, açık kaynak ulaşım ve işletme simülasyonu.",
      "en": "An open-source transport and business simulation based on Transport Tycoon Deluxe."
    },
    "description": {
      "tr": "OpenTTD; demiryolu, karayolu, deniz ve hava taşımacılığı ağları kurarak bir ulaşım imparatorluğu yönetmenizi sağlar. Çok oyunculu mod ve gelişmiş yapay zekâ rakipleri sunar.",
      "en": "OpenTTD lets you run a transport empire by building rail, road, sea and air networks. It includes multiplayer and advanced AI competitors."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install openttd",
        "hint": "apt"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://wiki.openttd.org/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı açın ve yeni oyun başlatın.",
          "Harita türünü, iklimi ve şirket ayarlarını seçip oyuna girin."
        ],
        "tips": [
          {
            "cmd": "openttd",
            "desc": "Uygulamayı terminalden başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Open the app and start a new game.",
          "Choose the map type, climate and company settings, then enter the game."
        ],
        "tips": [
          {
            "cmd": "openttd",
            "desc": "Launch the app from a terminal"
          }
        ]
      }
    }
  },
  {
    "id": "0ad",
    "categoryId": "gaming",
    "subcategoryId": "launchers-compat",
    "name": "0 A.D.",
    "license": "GPL-2.0-or-later",
    "url": "https://play0ad.com/",
    "tags": [
      "RTS",
      "Strateji",
      "Tarih"
    ],
    "summary": {
      "tr": "Antik çağda geçen, tamamen ücretsiz ve açık kaynak gerçek zamanlı strateji oyunu.",
      "en": "A completely free and open-source real-time strategy game set in antiquity."
    },
    "description": {
      "tr": "0 A.D.; farklı uygarlıklar, kaynak yönetimi, şehir kurma ve çok oyunculu savaşlar sunan tarih temalı bir RTS oyunudur. Açık kaynak topluluk tarafından geliştirilir.",
      "en": "0 A.D. is a historical RTS featuring multiple civilisations, resource management, city building and multiplayer battles. It is developed by an open-source community."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install 0ad",
        "hint": "apt"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://play0ad.com/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı başlatın ve tek oyunculu maç veya çok oyunculu oturum seçin.",
          "Medeniyetinizi seçip kaynakları toplayarak üs kurmaya başlayın."
        ],
        "tips": [
          {
            "cmd": "0ad",
            "desc": "Oyunu terminalden başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app and choose a single-player match or multiplayer session.",
          "Pick your civilisation, gather resources and start building your base."
        ],
        "tips": [
          {
            "cmd": "0ad",
            "desc": "Launch the game from a terminal"
          }
        ]
      }
    }
  },
  {
    "id": "supertuxkart",
    "categoryId": "gaming",
    "subcategoryId": "launchers-compat",
    "name": "SuperTuxKart",
    "license": "GPL-2.0-or-later",
    "url": "https://supertuxkart.net/",
    "tags": [
      "Yarış",
      "Kart",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Sevimli karakterlerle arcade tarzı araç yarışı sunan açık kaynak oyun.",
      "en": "An open-source arcade kart racing game featuring charming characters."
    },
    "description": {
      "tr": "SuperTuxKart; tek oyunculu kariyer, zaman yarışları ve çok oyunculu modlarla eğlenceli bir yarış deneyimi sunar. Çok sayıda pist, araç ve güçlendirme içerir.",
      "en": "SuperTuxKart offers a fun racing experience with a single-player career, time trials and multiplayer modes. It includes many tracks, karts and power-ups."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install supertuxkart",
        "hint": "apt"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://supertuxkart.net/Community",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı başlatın ve tek oyunculu kariyer veya tek yarış seçin.",
          "Karakter ve aracınızı seçtikten sonra pistte yarışa başlayın."
        ],
        "tips": [
          {
            "cmd": "supertuxkart",
            "desc": "Oyunu terminalden başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app and choose the single-player career or a single race.",
          "Pick your character and kart, then start racing on the track."
        ],
        "tips": [
          {
            "cmd": "supertuxkart",
            "desc": "Launch the game from a terminal"
          }
        ]
      }
    }
  },
  {
    "id": "wesnoth",
    "categoryId": "gaming",
    "subcategoryId": "launchers-compat",
    "name": "The Battle for Wesnoth",
    "license": "GPL-2.0-or-later",
    "url": "https://www.wesnoth.org/",
    "tags": [
      "Sıra tabanlı",
      "Strateji",
      "Fantezi"
    ],
    "summary": {
      "tr": "Altıgen ızgarada geçen, senaryo ve çok oyunculu modları olan açık kaynak strateji oyunu.",
      "en": "An open-source turn-based strategy game on a hex grid with campaigns and multiplayer."
    },
    "description": {
      "tr": "The Battle for Wesnoth; fantezi dünyasında geçen sıra tabanlı taktik savaşları ve zengin kampanyalar sunar. Harita ve senaryo düzenleyicileriyle kendi içeriklerinizi oluşturabilirsiniz.",
      "en": "The Battle for Wesnoth offers turn-based tactical battles and rich campaigns in a fantasy world. Its map and scenario editors let you create your own content."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install wesnoth",
        "hint": "apt"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://wiki.wesnoth.org/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı başlatın ve kampanya veya çok oyunculu oyun seçin.",
          "Senaryo hedeflerine göre birlikleri hareket ettirip saldırıları yönetin."
        ],
        "tips": [
          {
            "cmd": "wesnoth",
            "desc": "Oyunu terminalden başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch the app and choose a campaign or multiplayer game.",
          "Move units and manage attacks according to the scenario objectives."
        ],
        "tips": [
          {
            "cmd": "wesnoth",
            "desc": "Launch the game from a terminal"
          }
        ]
      }
    }
  },
  {
    "id": "luanti",
    "categoryId": "gaming",
    "subcategoryId": "launchers-compat",
    "name": "Luanti",
    "license": "LGPL-2.1-or-later",
    "url": "https://www.luanti.org/",
    "tags": [
      "Voksel",
      "Kum havuzu",
      "Çok oyunculu"
    ],
    "summary": {
      "tr": "Bloklardan oluşan dünyalarda inşa ve keşif sunan açık kaynak voksel oyun platformu.",
      "en": "An open-source voxel game platform for building and exploring block-based worlds."
    },
    "description": {
      "tr": "Luanti (eski adıyla Minetest), oyun ve mod paketleriyle genişletilebilen voksel tabanlı bir kum havuzu platformudur. Tek oyunculu dünyalar ve çok oyunculu sunucular desteklenir.",
      "en": "Luanti (formerly Minetest) is a voxel sandbox platform extensible through games and mods. It supports single-player worlds and multiplayer servers."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install luanti",
        "hint": "apt"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://docs.luanti.org/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı açın ve tek oyunculu bir dünya oluşturun veya sunucuya katılın.",
          "İçerik tarayıcısından oyun ve mod paketlerini yükleyerek deneyimi genişletin."
        ],
        "tips": [
          {
            "cmd": "luanti",
            "desc": "Uygulamayı terminalden başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Open the app and create a single-player world or join a server.",
          "Install games and mods from the content browser to expand the experience."
        ],
        "tips": [
          {
            "cmd": "luanti",
            "desc": "Launch the app from a terminal"
          }
        ]
      }
    }
  },
  {
    "id": "desmume",
    "categoryId": "gaming",
    "subcategoryId": "emulators",
    "name": "DeSmuME",
    "license": "GPL-2.0-or-later",
    "url": "https://desmume.org/",
    "tags": [
      "Nintendo DS",
      "Öykünücü",
      "Emülatör"
    ],
    "summary": {
      "tr": "Nintendo DS oyunlarını masaüstünde çalıştıran olgun açık kaynak öykünücü.",
      "en": "A mature open-source emulator that runs Nintendo DS games on the desktop."
    },
    "description": {
      "tr": "DeSmuME; Nintendo DS donanımını yazılımla taklit ederek oyunları kaydetme durumları, save yedekleri ve gamepad desteğiyle oynatır. Çift ekranı tek pencerede veya ayrı pencerelerde gösterir.",
      "en": "DeSmuME emulates Nintendo DS hardware in software, running games with save states, save backups and gamepad support. It displays both screens in one window or separately."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install desmume",
        "hint": "apt"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://wiki.desmume.org/",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı açın ve File > Open ROM ile bir Nintendo DS ROM dosyası yükleyin.",
          "Kontrol tuşlarını Config menüsünden kendi tercihinize göre ayarlayın."
        ],
        "tips": [
          {
            "cmd": "desmume",
            "desc": "Uygulamayı terminalden başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Open the app and load a Nintendo DS ROM with File > Open ROM.",
          "Configure the controls to your preference from the Config menu."
        ],
        "tips": [
          {
            "cmd": "desmume",
            "desc": "Launch the app from a terminal"
          }
        ]
      }
    }
  },
  {
    "id": "fceux",
    "categoryId": "gaming",
    "subcategoryId": "emulators",
    "name": "FCEUX",
    "license": "GPL-2.0-or-later",
    "url": "https://fceux.com/",
    "tags": [
      "NES",
      "Famicom",
      "Öykünücü"
    ],
    "summary": {
      "tr": "NES/Famicom oyunları için hızlı ve doğru öykünme sunan açık kaynak emülatör.",
      "en": "An open-source emulator offering fast and accurate emulation for NES/Famicom games."
    },
    "description": {
      "tr": "FCEUX; Nintendo Entertainment System oyunlarını yüksek uyumlulukla çalıştırır ve kayıt durumları, Lua betikleri, hile kodları ve video kaydı gibi araçlar sunar.",
      "en": "FCEUX runs Nintendo Entertainment System games with high compatibility and offers save states, Lua scripting, cheat codes and video recording tools."
    },
    "install": [
      {
        "label": "APT (Debian/Ubuntu)",
        "cmd": "sudo apt install fceux",
        "hint": "apt"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://fceux.com/web/home.html",
    "usage": {
      "tr": {
        "steps": [
          "Uygulamayı açın ve File > Open ROM ile bir NES ROM dosyası yükleyin.",
          "Config menüsünden tuş atamalarını ve varsa gamepad ayarlarını yapılandırın."
        ],
        "tips": [
          {
            "cmd": "fceux",
            "desc": "Uygulamayı terminalden başlatır"
          }
        ]
      },
      "en": {
        "steps": [
          "Open the app and load an NES ROM with File > Open ROM.",
          "Configure key bindings and any gamepad settings from the Config menu."
        ],
        "tips": [
          {
            "cmd": "fceux",
            "desc": "Launch the app from a terminal"
          }
        ]
      }
    }
  },
  {
    "id": "protonplus",
    "categoryId": "gaming",
    "subcategoryId": "launchers-compat",
    "name": "ProtonPlus",
    "icon": "com.vysp3r.ProtonPlus",
    "license": "GPL-3.0-or-later",
    "url": "https://protonplus.vysp3r.com/",
    "tags": [
      "Oyun ve Öykünme",
      "Başlatıcılar ve Uyumluluk",
      "Açık kaynak"
    ],
    "summary": {
      "tr": "Proton ve Wine uyumluluk araçlarını yönetmek için grafiksel araç.",
      "en": "Manage compatibility tools"
    },
    "description": {
      "tr": "Proton ve Wine uyumluluk araçlarını yönetmek için grafiksel araç. Bu açık kaynak uygulama Linux masaüstünde Flatpak üzerinden kolayca kurulabilir.",
      "en": "Install and update compatibility tools for Steam and other Linux game launchers. Browse installed games, launch them with their saved settings, and preview Steam launch options before applying them. Browse Proton, Wine, DXVK, VKD3D, and related tools by category, including preview builds for selected tools Manage tools for Steam, Faugus Launcher, Lutris, Heroic Games Launcher, Bottles, and WineZGUI Manage Proton builds and game profiles for Proton-Autogen Edit compatibility tools and launch options for one or more Steam games Launch games and open their folders in Lutris, Faugus Launcher, Heroic Games Launcher,..."
    },
    "install": [
      {
        "label": "Flatpak",
        "cmd": "flatpak install flathub com.vysp3r.ProtonPlus",
        "hint": "flatpak"
      }
    ],
    "type": "GUI",
    "docsUrl": "https://github.com/Vysp3r/ProtonPlus/tree/main/docs",
    "usage": {
      "tr": {
        "steps": [
          "ProtonPlus uygulamasını uygulama menüsünden veya terminalden başlatın.",
          "İlk açılışta temel tercihleri gözden geçirin ve gerekiyorsa gerekli izinleri verin.",
          "Çalışmanızı kaydedin ve güncellemeleri düzenli olarak kontrol edin."
        ],
        "tips": [
          {
            "cmd": "flatpak run com.vysp3r.ProtonPlus",
            "desc": "Uygulamayı terminalden başlatır"
          },
          {
            "cmd": "flatpak update com.vysp3r.ProtonPlus",
            "desc": "Uygulamanın güncellemelerini denetler"
          }
        ]
      },
      "en": {
        "steps": [
          "Launch ProtonPlus from the application menu or a terminal.",
          "Review the basic preferences on first launch and grant only the permissions you need.",
          "Save your work and check for updates regularly."
        ],
        "tips": [
          {
            "cmd": "flatpak run com.vysp3r.ProtonPlus",
            "desc": "Launches the application from the terminal"
          },
          {
            "cmd": "flatpak update com.vysp3r.ProtonPlus",
            "desc": "Checks for application updates"
          }
        ]
      }
    }
  }
]);
