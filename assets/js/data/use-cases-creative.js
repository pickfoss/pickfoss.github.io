window.LP = window.LP || {};

LP.data.addUseCases([
  {
    "id": "gamer",
    "icon": "gamepad-2",
    "tone": "teal",
    "group": "creative",
    "readMinutes": 120,
    "title": {
      "tr": "Oyuncular",
      "en": "Gamers"
    },
    "subtitle": {
      "tr": "Steam, Proton, emülatörler ve performans ayarları",
      "en": "Steam, Proton, emulators, and performance tuning"
    },
    "summary": {
      "tr": "Steam ve Proton, Heroic, Lutris, MangoHud, GameScope ve emülatörlerle Linux oyun kurulumu ve performans paketi.",
      "en": "A Linux gaming setup and performance pack with Steam and Proton, Heroic, Lutris, MangoHud, GameScope, and emulators."
    },
    "overview": {
      "tr": [
        "Linux'ta oyun artık niş bir uğraş değil: Steam Proton binlerce Windows oyununu çalıştırıyor, Heroic Epic ve GOG kütüphanelerini açıyor, Lutris eski ve özel kurulumları yönetiyor. Ancak anti-cheat kullanan çok oyunculu oyunlar, NVIDIA sürücü farkları ve HDR/VRR gibi özellikler oyun bazında değişebilir.",
        "Bu paket; donanım ve sürücü doğrulaması, Steam Play/Proton sürümü seçimi, performans katmanlarıyla FPS ve gecikme ölçümü, emülatör kurulumu ve oyun kaydı/yayını için temel araçları kapsar. Oynamak istediğiniz oyunun ProtonDB ve anti-cheat durumunu satın almadan önce kontrol edin.",
        "Linux oyun deneyimini belirleyen en büyük etken tek tek oyunların uyumluluğudur; bu nedenle kütüphanenizi kurmadan önce oynadığınız çok oyunculu başlıkların anti-cheat durumunu ve ProtonDB raporlarını kontrol edin. Tek oyunculu ve emülatör ağırlıklı bir kütüphane genellikle sorunsuz çalışırken, kernel seviyesi anti-cheat isteyen rekabetçi oyunlar çalışmayabilir.",
        "İkinci katmanda gecikme, görüntü kalitesi ve ergonomi öne çıkar. Wayland/X11 seçimi, VRR/HDR desteği, Gamescope çözünürlük ölçekleme, shader önbelleği konumu, kontrolcü eşlemeleri ve erişilebilir oyun ayarları performansı ve konforu doğrudan etkiler. Oyun kayıtları ve mod klasörleri de düzenli yedeklenmelidir."
      ],
      "en": [
        "Gaming on Linux is no longer niche: Steam Proton runs thousands of Windows titles, Heroic opens Epic and GOG libraries, and Lutris manages older and custom installs. But competitive games with anti-cheat, NVIDIA driver differences, and features like HDR/VRR can vary by title.",
        "This pack covers hardware and driver verification, choosing Steam Play/Proton versions, measuring FPS and latency with performance layers, setting up emulators, and basic tools for game recording and streaming. Check ProtonDB and anti-cheat status before buying a game you want to play.",
        "The biggest factor shaping the Linux gaming experience is per-title compatibility, so before building a library check the anti-cheat status and ProtonDB reports of the multiplayer games you play. A single-player and emulator-heavy library usually runs well, while competitive games requiring kernel-level anti-cheat may not work.",
        "At the second layer, latency, image quality, and ergonomics come forward. Wayland/X11 choice, VRR/HDR support, Gamescope resolution scaling, shader-cache location, controller mappings, and accessible game settings directly affect performance and comfort. Game saves and mod folders should also be backed up regularly."
      ]
    },
    "outcomes": {
      "tr": [
        "Steam, Epic ve GOG oyunlarını Linux'ta çalıştırmak",
        "FPS, kare süresi ve gecikmeyi ölçüp iyileştirmek",
        "Klasik ve retro oyunları emülatörlerle oynamak",
        "Proton/Wine yapılandırmalarını ve oyun kayıtlarını yedekli ve taşınabilir tutmak",
        "Kare süresi, gecikme ve takılmaları ölçüp azaltmak",
        "Kontrolcü, TV ve konsol benzeri kullanımı kolaylaştırmak"
      ],
      "en": [
        "Run Steam, Epic, and GOG games on Linux",
        "Measure and improve FPS, frame time, and latency",
        "Play classic and retro games with emulators",
        "Keep Proton/Wine configurations and game saves backed up and portable",
        "Measure and reduce frame time, latency, and stutter",
        "Make controller, TV, and console-like play easier"
      ]
    },
    "distros": [
      {
        "id": "bazzite",
        "reason": {
          "tr": "Oyun için hazır sürücüler, Game Mode ve Steam kurulumuyla konsol benzeri deneyim sunar; değiştirilemez kök güvenlik sağlar.",
          "en": "Delivers a console-like experience with gaming-ready drivers, Game Mode, and Steam; an immutable root improves safety."
        }
      },
      {
        "id": "cachyos",
        "reason": {
          "tr": "Performans odaklı çekirdek, güncel sürücüler ve oyun paketleriyle masaüstünde yüksek FPS arayanlara uygun.",
          "en": "Suited to desktop users chasing high FPS with a performance-tuned kernel, current drivers, and gaming packages."
        }
      },
      {
        "id": "nobara",
        "reason": {
          "tr": "Fedora tabanlı, oyun ve içerik üretimi için codec ve sürücü yamalarıyla hazır gelen dağıtım.",
          "en": "A Fedora-based distro shipped with codec and driver patches for gaming and content creation."
        }
      },
      {
        "id": "steamos",
        "reason": {
          "tr": "Steam Deck deneyiminden gelen Salt okunur kök, Game Mode ve Proton optimizasyonlarıyla TV/konsol kurulumu için idealdir.",
          "en": "Ideal for a TV/console setup with the read-only root, Game Mode, and Proton optimisations proven on Steam Deck."
        }
      },
      {
        "id": "garuda",
        "reason": {
          "tr": "Oyun odaklı performans ayarları, Btrfs anlık görüntüleri ve hazır sürücülerle yüksek FPS arayanlara uygundur.",
          "en": "Suited to those seeking high FPS with gaming-focused performance tuning, Btrfs snapshots, and ready drivers."
        }
      },
      {
        "id": "pop-os",
        "reason": {
          "tr": "Hazır NVIDIA sürücüsü seçeneği ve temiz masaüstüyle oyun ile günlük işi aynı dizüstünde birleştirmek isteyenlere uygundur.",
          "en": "Fits users combining gaming and daily work on one laptop thanks to a ready NVIDIA driver option and a clean desktop."
        }
      }
    ],
    "apps": [
      {
        "id": "steam",
        "role": {
          "tr": "Steam kütüphanesini, Proton uyumluluk katmanını ve arkadaş/başarımları yönetmek için.",
          "en": "Manage the Steam library, Proton compatibility layer, friends, and achievements."
        }
      },
      {
        "id": "heroic",
        "role": {
          "tr": "Epic Games, GOG ve Amazon oyunlarını açık kaynak istemciyle çalıştırmak için.",
          "en": "Run Epic Games, GOG, and Amazon games with an open-source client."
        }
      },
      {
        "id": "lutris",
        "role": {
          "tr": "Windows oyunları, eski oyunlar ve özel kurulum betiklerini tek yerden yönetmek için.",
          "en": "Manage Windows games, older titles, and custom install scripts in one place."
        }
      },
      {
        "id": "bottles",
        "role": {
          "tr": "Ayrı Windows önekleri kurup her oyun veya uygulama için bağımlılıkları izole etmek için.",
          "en": "Create separate Windows prefixes and isolate dependencies per game or app."
        }
      },
      {
        "id": "mangohud",
        "role": {
          "tr": "Oyun içinde FPS, GPU/CPU sıcaklık ve kare süresi katmanını göstermek için.",
          "en": "Show an in-game FPS, GPU/CPU temperature, and frame-time overlay."
        }
      },
      {
        "id": "gamemode",
        "role": {
          "tr": "Oyun sırasında işlemci ve GPU güç profilini performansa ayarlamak için.",
          "en": "Switch CPU and GPU power profiles to performance while gaming."
        }
      },
      {
        "id": "retroarch",
        "role": {
          "tr": "Retro konsol emülatörlerini tek arayüzde toplamak için.",
          "en": "Collect retro console emulators under one interface."
        }
      },
      {
        "id": "prism-launcher",
        "role": {
          "tr": "Minecraft için çoklu hesap ve mod yönetimi sağlamak için.",
          "en": "Multi-account and mod management for Minecraft."
        }
      },
      {
        "id": "wine",
        "role": {
          "tr": "Windows API çağrılarını Linux üzerinde yerel POSIX çağrılarına çeviren uyumluluk katmanı.",
          "en": "Compatibility layer translating Windows API calls into native POSIX calls on Linux systems."
        }
      },
      {
        "id": "winetricks",
        "role": {
          "tr": "Wine öneklerine Windows bileşenleri, yazı tipleri ve çalışma zamanları kurmak için kullanılan betik aracı.",
          "en": "A script tool for installing Windows components, fonts, and runtimes into Wine prefixes."
        }
      },
      {
        "id": "gamescope",
        "role": {
          "tr": "Oyunlar için tam sayı ölçekleme, FSR yükseltme ve temiz tam ekran yönetimi sunan mikro kompozitör.",
          "en": "Micro-compositor enabling integer scaling, FSR upscaling, and clean fullscreen management."
        }
      },
      {
        "id": "protonup-qt",
        "role": {
          "tr": "Steam, Lutris ve Bottles için Proton ve Wine sürümlerini kolayca kurup yöneten araç.",
          "en": "A graphical tool for installing and managing Proton and Wine versions for Steam, Lutris, and Bottles."
        }
      },
      {
        "id": "dolphin-emu",
        "role": {
          "tr": "HD çözünürlük ve ağ oyunu destekli, yüksek doğruluklu GameCube ve Wii öykünücüsü.",
          "en": "Accurate open-source GameCube and Wii emulator featuring HD rendering and netplay."
        }
      },
      {
        "id": "pcsx2",
        "role": {
          "tr": "PlayStation 2 oyunlarını yüksek çözünürlükte çalıştıran olgun öykünücü.",
          "en": "A mature emulator that runs PlayStation 2 games at higher resolutions."
        }
      },
      {
        "id": "ppsspp",
        "role": {
          "tr": "Sony PSP oyunlarını yüksek çözünürlükte çalıştıran hızlı ve açık kaynak öykünücü.",
          "en": "A fast, open-source PlayStation Portable emulator with HD rendering and save states."
        }
      },
      {
        "id": "duckstation",
        "role": {
          "tr": "PlayStation oyunlarını hassas grafik ve kolay kurulumla çalıştıran öykünücü.",
          "en": "A PlayStation emulator focused on accurate emulation and accessible setup."
        }
      }
    ],
    "extras": [
      {
        "id": "protontricks",
        "role": {
          "tr": "Proton öneklerinde Windows bağımlılıklarını ve kayıt defteri ayarlarını düzeltmek için."
        }
      },
      {
        "id": "vkbasalt",
        "role": {
          "tr": "Oyunlarda hafif görsel iyileştirme katmanları uygulamak için."
        }
      },
      {
        "id": "goverlay",
        "role": {
          "tr": "MangoHud ayarlarını grafik arayüzle düzenlemek için."
        }
      },
      {
        "id": "corectrl",
        "role": {
          "tr": "AMD ve Intel donanımında güç profili, fan eğrisi ve saat hızlarını yöneten araç.",
          "en": "A graphical application for controlling power profiles, fan curves, and clocks on AMD and Intel hardware."
        }
      },
      {
        "id": "lact",
        "role": {
          "tr": "AMD ekran kartlarını izleyip saat hızı, güç ve fan ayarlarını yönetmenizi sağlayan araç.",
          "en": "A tool for monitoring AMD graphics cards and managing clocks, power, and fan settings."
        }
      },
      {
        "id": "sc-controller",
        "role": {
          "tr": "Steam Controller'ı masaüstü ve oyunlarda klavye/fare gibi kullanmayı sağlayan sürücü ve eşleyici.",
          "en": "A driver and remapping GUI that lets the Steam Controller act like a keyboard and mouse in games."
        }
      }
    ],
    "steps": [
      {
        "title": {
          "tr": "Donanım ve sürücü kontrolü",
          "en": "Hardware and driver check"
        },
        "text": {
          "tr": "GPU modelinize uygun sürücüyü kurun (NVIDIA proprietary veya Mesa/Vulkan), Vulkan desteğini doğrulayın ve oyun diskinin yeterli alanını kontrol edin.",
          "en": "Install the right driver for your GPU (NVIDIA proprietary or Mesa/Vulkan), verify Vulkan support, and check free space on the game disk."
        }
      },
      {
        "title": {
          "tr": "Oyun uyumluluğunu araştırın",
          "en": "Research game compatibility"
        },
        "text": {
          "tr": "Steam mağazasından önce ProtonDB'de oyunun raporuna bakın; anti-cheat kullanan oyunlarda oyunun resmî Linux desteğini kontrol edin.",
          "en": "Check the game's reports on ProtonDB before visiting the store; for anti-cheat titles, check official Linux support."
        }
      },
      {
        "title": {
          "tr": "Proton ve performans araçlarını ayarlayın",
          "en": "Configure Proton and performance tools"
        },
        "text": {
          "tr": "Steam'de uygun Proton sürümünü seçin, MangoHud ve GameMode'u test edin; ilk açılışta gölgelendirici önbellek oluştuğu için kısa takılmalar olabileceğini unutmayın.",
          "en": "Select an appropriate Proton version in Steam and test MangoHud and GameMode; expect brief stutters on first launch while shader caches build."
        }
      },
      {
        "title": {
          "tr": "Emülatör ve kütüphane düzeni",
          "en": "Emulator and library setup"
        },
        "text": {
          "tr": "RetroArch çekirdeklerini ve oyun ROM'larını yasal kaynaklardan kurun; oyun dosyalarını ayrı diskte düzenli klasörlerde tutun.",
          "en": "Install RetroArch cores and game ROMs from legal sources; keep game files in tidy folders on a separate disk."
        }
      },
      {
        "title": {
          "tr": "Gecikme ve ağ optimizasyonu",
          "en": "Latency and network tuning"
        },
        "text": {
          "tr": "Çevrimiçi oyunlarda VRR/G-Sync uyumluluğunu, V-Sync ayarını ve kablolu bağlantıyı test edin; yönlendirici QoS ayarlarını gözden geçirin.",
          "en": "Test VRR/G-Sync compatibility, V-Sync settings, and wired connections for online play; review router QoS settings."
        }
      },
      {
        "title": {
          "tr": "Kayıt ve yedekleme",
          "en": "Saves and backups"
        },
        "text": {
          "tr": "Steam Cloud dışı oyun kayıtlarını ve mod klasörlerini düzenli yedekleyin; oyun öncesi sistem anlık görüntüsü almayı alışkanlık yapın.",
          "en": "Regularly back up non-Steam Cloud saves and mod folders; get into the habit of taking a system snapshot before gaming changes."
        }
      },
      {
        "title": {
          "tr": "Wayland/X11, VRR ve HDR uyumluluğunu test edin",
          "en": "Test Wayland/X11, VRR, and HDR compatibility"
        },
        "text": {
          "tr": "Masaüstü oturumunda ve oyun içinde VRR/G-Sync'in etkinleştiğini, HDR'ın oyun tarafından algılandığını ve ekran yırtılması olup olmadığını kontrol edin; sorun varsa X11 veya Gamescope oturumunu deneyin.",
          "en": "Check that VRR/G-Sync activates on desktop and in-game, that HDR is detected by the game, and whether screen tearing occurs; if there is a problem try an X11 or Gamescope session."
        }
      },
      {
        "title": {
          "tr": "Shader önbelleği ve oyun diskini düzenleyin",
          "en": "Manage shader cache and the game disk"
        },
        "text": {
          "tr": "Oyunları ayrı bir SSD'de tutun, shader önbelleği için yeterli alan bırakın ve Steam kütüphane klasörlerini yedekleme kapsamına alın; disk doluluğunu %85'in altında tutun.",
          "en": "Keep games on a separate SSD, leave room for shader cache, include Steam library folders in backups, and keep disk usage below 85%."
        }
      },
      {
        "title": {
          "tr": "Kontrolcü ve erişilebilirlik eşlemelerini yapın",
          "en": "Configure controller and accessibility mappings"
        },
        "text": {
          "tr": "Xbox/PlayStation/DualSense kontrolcülerini Steam Input veya SC-Controller ile test edin; renk körlüğü, altyazı, titreşim ve tuş yeniden atama seçeneklerini oyun içinde ayarlayın.",
          "en": "Test Xbox/PlayStation/DualSense controllers with Steam Input or SC-Controller; set colour-blind, subtitle, vibration, and key-remapping options in-game."
        }
      },
      {
        "title": {
          "tr": "Emülatör BIOS ve ROM kaynaklarını yasal kayda bağlayın",
          "en": "Keep emulator BIOS and ROM sources legal and documented"
        },
        "text": {
          "tr": "Kendi cihazınızdan dump ettiğiniz BIOS/ROM dosyalarını belgeleyin, oyun başına çözünürlük/controller profili oluşturun ve çevrimiçi hile/ban riskine karşı ayrı profiller kullanın.",
          "en": "Document BIOS/ROM files dumped from your own hardware, create per-game resolution/controller profiles, and use separate profiles against online cheat/ban risks."
        }
      },
      {
        "title": {
          "tr": "Performans günlüğü ve kare süresi analizi yapın",
          "en": "Log performance and analyse frame times"
        },
        "text": {
          "tr": "MangoHud ile oyun başına FPS, %1 low ve kare süresi kaydı alın; ayar değişikliklerini not edin ve hangi ayarın gerçek kazanç sağladığını ölçerek seçin.",
          "en": "Capture per-game FPS, 1% low, and frame-time logs with MangoHud; note setting changes and choose the ones that give measured gains."
        }
      },
      {
        "title": {
          "tr": "Kayıt, mod ve yapılandırma yedeğini otomatikleştirin",
          "en": "Automate save, mod, and configuration backups"
        },
        "text": {
          "tr": "Steam dışı kayıt klasörlerini, mod listelerini ve Proton öneklerini düzenli yedekleyin; bulut senkronizasyonu çakışmalarına karşı oyun öncesi kopya alın.",
          "en": "Regularly back up non-Steam save folders, mod lists, and Proton prefixes; take a pre-game copy against cloud-sync conflicts."
        }
      }
    ],
    "commands": [
      {
        "label": {
          "tr": "Ubuntu / Fedora",
          "en": "Ubuntu / Fedora"
        },
        "cmd": "flatpak install flathub com.valvesoftware.Steam com.heroicgameslauncher.hgl net.lutris.Lutris",
        "note": {
          "tr": "Steam, Heroic ve Lutris kurulumu.",
          "en": "Installs Steam, Heroic, and Lutris."
        }
      },
      {
        "label": {
          "tr": "Performans katmanı",
          "en": "Performance overlay"
        },
        "cmd": "mangohud %command%",
        "note": {
          "tr": "Steam başlatma seçeneklerine eklenir.",
          "en": "Add to Steam launch options."
        }
      },
      {
        "label": {
          "tr": "Vulkan kontrolü",
          "en": "Vulkan check"
        },
        "cmd": "vulkaninfo --summary",
        "note": {
          "tr": "Vulkan sürücü ve aygıt bilgisini gösterir.",
          "en": "Shows Vulkan driver and device info."
        }
      },
      {
        "label": {
          "tr": "Wine — APT (Debian/Ubuntu)",
          "en": "Wine — APT (Debian/Ubuntu)"
        },
        "cmd": "sudo apt install wine",
        "note": {
          "tr": "Wine için doğrulanmış kurulum komutu.",
          "en": "Verified install command for Wine."
        }
      },
      {
        "label": {
          "tr": "Winetricks — APT (Debian/Ubuntu)",
          "en": "Winetricks — APT (Debian/Ubuntu)"
        },
        "cmd": "sudo apt install winetricks",
        "note": {
          "tr": "Winetricks için doğrulanmış kurulum komutu.",
          "en": "Verified install command for Winetricks."
        }
      },
      {
        "label": {
          "tr": "Gamescope — APT (Debian/Ubuntu)",
          "en": "Gamescope — APT (Debian/Ubuntu)"
        },
        "cmd": "sudo apt install gamescope",
        "note": {
          "tr": "Gamescope için doğrulanmış kurulum komutu.",
          "en": "Verified install command for Gamescope."
        }
      }
    ],
    "checklist": {
      "tr": [
        "GPU sürücüsü ve Vulkan doğrulandı",
        "Oyun uyumluluğu ve anti-cheat durumu araştırıldı",
        "Proton ve performans katmanı test edildi",
        "Kayıtlar yedeklendi",
        "Emülatör ve oyun dosyaları yasal kaynaktan kuruldu",
        "Wayland/X11, VRR ve HDR davranışı oyun içinde test edildi",
        "Oyun diski, shader önbelleği ve alan uyarıları düzenlendi",
        "Kontrolcü ve erişilebilirlik eşlemeleri yapıldı",
        "Emülatör BIOS/ROM kaynakları belgelendi",
        "Kayıt, mod ve Proton öneki yedeği otomatikleştirildi"
      ],
      "en": [
        "GPU driver and Vulkan verified",
        "Game compatibility and anti-cheat status checked",
        "Proton and performance layer tested",
        "Saves backed up",
        "Emulator and game files sourced legally",
        "Wayland/X11, VRR, and HDR behaviour tested in-game",
        "Game disk, shader cache, and space alerts arranged",
        "Controller and accessibility mappings configured",
        "Emulator BIOS/ROM sources documented",
        "Save, mod, and Proton-prefix backup automated"
      ]
    },
    "pitfalls": {
      "tr": [
        "Anti-cheat korumalı oyunların Linux'ta çalışacağını varsaymak hayal kırıklığı yaratır.",
        "Eski NVIDIA sürücüsüyle Proton oyunları başlatmak siyah ekran veya çökmeye yol açar.",
        "Gölgelendirici önbelleği oluşmadan performansı yargılamak yanıltıcıdır.",
        "Kernel seviyesi anti-cheat isteyen oyunları Linux'ta çalıştırmak için güvenlik önlemlerini kapatmak hesabınızı ve sistemi riske atar.",
        "Oyun diskini %95 doldurup shader önbelleğine yer bırakmamak ani takılmalara ve güncelleme hatalarına yol açar.",
        "Kayıt dosyalarını yalnızca bulut senkronizasyonuna güvenerek yedeksiz bırakmak çakışmada ilerlemeyi siler."
      ],
      "en": [
        "Assuming anti-cheat games will run on Linux leads to disappointment.",
        "Launching Proton games on an old NVIDIA driver causes black screens or crashes.",
        "Judging performance before shader caches build is misleading.",
        "Disabling security protections just to run a game with kernel-level anti-cheat risks your account and system.",
        "Filling the game disk to 95% and leaving no room for shader cache causes sudden stutter and update failures.",
        "Leaving saves without a local backup and trusting cloud sync alone can wipe progress on a conflict."
      ]
    },
    "articles": [
      "linux-gaming-guide",
      "windows-games-on-linux",
      "linux-game-console",
      "in-game-graphics-performance-optimization-guide",
      "network-latency-online-gaming-optimization-guide",
      "game-recording-and-live-streaming-guide",
      "linux-hardware-drivers-troubleshooting",
      "linux-terminal-guide",
      "linux-backup-and-data-recovery",
      "linux-firewall-and-networking-basics",
      "desktop-customization-personalization-guide",
      "virtual-machines-kvm-qemu-gpu-passthrough"
    ],
    "categories": [
      "gaming",
      "multimedia",
      "system",
      "desktop",
      "graphics3d",
      "networking"
    ],
    "related": [
      "youtuber",
      "lowspec",
      "workstation",
      "developers",
      "privacy",
      "home"
    ]
  },
  {
    "id": "music",
    "icon": "music",
    "tone": "amber",
    "group": "creative",
    "readMinutes": 114,
    "title": {
      "tr": "Müzisyenler ve Ses Üreticileri",
      "en": "Musicians & Audio Producers"
    },
    "subtitle": {
      "tr": "DAW, MIDI, gitar, mix ve düşük gecikmeli ses",
      "en": "DAW, MIDI, guitar, mixing, and low-latency audio"
    },
    "summary": {
      "tr": "Ardour, LMMS, MuseScore, PipeWire ve JACK araçlarıyla kayıt, düzenleme, mix ve canlı performans paketi.",
      "en": "A recording, editing, mixing, and live performance pack with Ardour, LMMS, MuseScore, PipeWire, and JACK tools."
    },
    "overview": {
      "tr": [
        "Ses üretiminde en kritik konu gecikme ve kararlılıktır. Ses arayüzü sürücüsü, buffer boyutu, CPU kesintileri ve eklenti uyumluluğu doğrudan kayıt kalitesini etkiler. Linux'ta PipeWire artık JACK ve PulseAudio rollerini büyük ölçüde birleştirir; buna rağmen profesyonel ses kartlarının sınıf uyumlu (class-compliant) olup olmadığını kontrol etmek gerekir.",
        "Bu paket; düşük gecikmeli ses sunucusu ayarı, DAW ve MIDI kurulumu, gitar ve klavye girişleri, notasyon, mix ve mastering araçları ile yayın/kayıt testlerini kapsar. Eklenti lisanslarınızı ve eski proje dosyalarınızı geçişten önce yedekleyin; ticari eklentilere bağımlıysanız köprü araçlarını araştırın.",
        "Müzik prodüksiyonunda ekipman ve yazılım kadar oda akustiği, kulaklık/monitör kalibrasyonu ve dinleme seviyesi de belirleyicidir. Yankılanan bir odada yapılan miks ne kadar iyi eklentilerle çalışılırsa çalışılsın başka sistemlerde kötü duyulur; bu nedenle basit akustik paneller ve referans parçalarla dinleme alışkanlığı edinilmelidir.",
        "İkinci katmanda oturum düzeni, iş birliği ve yayın formatları öne çıkar. Her projenin ham kayıtları, eklenti sürümleri ve lisansları yedeklenmeli; grup arkadaşlarıyla paylaşım için stems (kanal) dışa aktarımı standartlaştırılmalıdır. Yayınlanan parçalar için kullanılan örnek ve eklenti lisansları, ISRC/üst veri ve streaming loudness hedefleri kayıt altına alınmalıdır."
      ],
      "en": [
        "In audio production, latency and stability are critical. The audio-interface driver, buffer size, CPU interruptions, and plugin compatibility directly affect recording quality. On Linux, PipeWire now largely unites the JACK and PulseAudio roles; nevertheless, check whether professional interfaces are class-compliant.",
        "This pack covers low-latency audio server setup, DAW and MIDI installation, guitar and keyboard inputs, notation, mixing and mastering tools, and broadcast/recording tests. Back up your plugin licences and old project files before migrating; if you depend on commercial plugins, research bridge tools.",
        "In music production, room acoustics, headphone/monitor calibration, and listening level matter as much as gear and software. A mix made in a reverberant room sounds bad on other systems no matter how good the plugins are, so simple acoustic panels and reference-track listening habits should be part of the setup.",
        "At the second layer, session organisation, collaboration, and release formats come forward. Raw recordings, plugin versions, and licences for every project should be backed up; stem exports should be standardised for sharing with bandmates. Sample and plugin licences, ISRC/metadata, and streaming loudness targets should be recorded for released tracks."
      ]
    },
    "outcomes": {
      "tr": [
        "Düşük gecikmeli ve kararlı ses kaydı yapmak",
        "MIDI, gitar ve vokal katmanlarını düzenleyip mixlemek",
        "Notasyon ve beste çalışmalarını dijital ortamda yürütmek",
        "Düşük gecikmeli ve kararlı bir kayıt-miksaj zinciri kurmak",
        "Oturum, eklenti ve lisans arşivini yedekli ve taşınabilir tutmak",
        "Yayına hazır miks/master çıktılarını platform formatlarına uygun üretmek"
      ],
      "en": [
        "Record audio with low latency and stability",
        "Edit and mix MIDI, guitar, and vocal layers",
        "Carry out notation and composition work digitally",
        "Build a low-latency, stable recording and mixing chain",
        "Keep the session, plugin, and licence archive backed up and portable",
        "Produce release-ready mix/master outputs in platform-appropriate formats"
      ]
    },
    "distros": [
      {
        "id": "ubuntu-studio",
        "reason": {
          "tr": "Ses üretimi için önceden yapılandırılmış gerçek zamanlı çekirdek, JACK/PipeWire ve yaratıcı uygulama deposuyla gelir.",
          "en": "Ships with a preconfigured real-time kernel, JACK/PipeWire, and a creative application repository for audio production."
        }
      },
      {
        "id": "fedora",
        "reason": {
          "tr": "Güncel PipeWire ve düşük gecikmeli çekirdek ayarlarıyla modern donanımda güçlü destek sunar.",
          "en": "Offers strong support on modern hardware with current PipeWire and low-latency kernel settings."
        }
      },
      {
        "id": "kde-neon",
        "reason": {
          "tr": "KDE Plasma masaüstü ve güncel müzik araçlarıyla düzenli kullanım ve hızlı güncelleme isteyenlere uygun.",
          "en": "Suitable for those wanting the KDE Plasma desktop and current music tools with fast updates."
        }
      },
      {
        "id": "debian",
        "reason": {
          "tr": "Kararlı ses altyapısı ve düşük bakım yüküyle uzun soluklu stüdyo kayıtlarında güvenilir çalışır.",
          "en": "Runs reliably for long studio sessions with a stable audio stack and low maintenance."
        }
      },
      {
        "id": "nobara",
        "reason": {
          "tr": "Fedora tabanlı medya yamaları, düşük gecikme ayarları ve hazır codec/eklenti desteğiyle prodüksiyona hazır gelir.",
          "en": "Comes production-ready with Fedora-based media patches, low-latency tuning, and ready codec/plugin support."
        }
      },
      {
        "id": "manjaro",
        "reason": {
          "tr": "Güncel ses paketleri, PipeWire desteği ve kolay paket yönetimiyle yeni eklentileri hızlı denemek isteyenlere uygundur.",
          "en": "Suited to users who want to try new plugins quickly with current audio packages, PipeWire support, and easy package management."
        }
      }
    ],
    "apps": [
      {
        "id": "ardour",
        "role": {
          "tr": "Çok kanallı kayıt, MIDI düzenleme, mix ve mastering için profesyonel DAW.",
          "en": "Professional DAW for multitrack recording, MIDI editing, mixing, and mastering."
        }
      },
      {
        "id": "lmms",
        "role": {
          "tr": "Elektronik müzik, beat ve şarkı taslakları için adım dizici ve sentezleyicilerle DAW.",
          "en": "DAW with step sequencer and synths for electronic music, beats, and song sketches."
        }
      },
      {
        "id": "musescore",
        "role": {
          "tr": "Nota yazımı, düzenleme, partisyon ve MIDI dışa aktarma için.",
          "en": "Write and edit notation, scores, and export MIDI."
        }
      },
      {
        "id": "audacity",
        "role": {
          "tr": "Hızlı tek kanal kayıt, temizleme, kesme ve podcast/ses dosyası düzenleme için.",
          "en": "Quick mono recording, cleanup, cutting, and podcast/audio editing."
        }
      },
      {
        "id": "hydrogen",
        "role": {
          "tr": "Davul ve perküsyon programlama, pattern oluşturma için.",
          "en": "Drum and percussion programming and pattern creation."
        }
      },
      {
        "id": "carla",
        "role": {
          "tr": "Eklentileri (LV2, VST) yönetmek, zincir kurmak ve JACK bağlantılarını düzenlemek için.",
          "en": "Manage plugins (LV2, VST), build chains, and arrange JACK connections."
        }
      },
      {
        "id": "easyeffects",
        "role": {
          "tr": "Mikrofon ve çıkış için EQ, kompresör ve gürültü engelleme zinciri kurmak için.",
          "en": "Build an EQ, compressor, and noise-suppression chain for mic and output."
        }
      },
      {
        "id": "mixxx",
        "role": {
          "tr": "DJ performansı, beat eşleme ve çevrimdışı karıştırma için.",
          "en": "DJ performance, beat matching, and offline mixing."
        }
      },
      {
        "id": "tenacity",
        "role": {
          "tr": "Ses kaydı ve düzenleme için topluluk tarafından sürdürülen Audacity fork'u.",
          "en": "Record and edit audio files"
        }
      },
      {
        "id": "kwave",
        "role": {
          "tr": "Ses Düzenleyicisi",
          "en": "Sound editor"
        }
      },
      {
        "id": "lilypond",
        "role": {
          "tr": "Metin tabanlı kaynakla profesyonel kalitede müzik notası dizgileyen yazılım.",
          "en": "Music engraving software that produces professional scores from text-based source."
        }
      },
      {
        "id": "tuxguitar",
        "role": {
          "tr": "Gitar ve diğer telli çalgılar için tablatür yazıp çalabilen notasyon editörü.",
          "en": "A notation editor for writing and playing tablature for guitar and other fretted instruments."
        }
      },
      {
        "id": "soundconverter",
        "role": {
          "tr": "Ses dosyalarını GStreamer destekli biçimler arasında toplu olarak dönüştüren GNOME uygulaması.",
          "en": "A GNOME application for batch-converting audio files between GStreamer-supported formats."
        }
      },
      {
        "id": "musicbrainz-picard",
        "role": {
          "tr": "Picard, MusicBrainz veri tabanı tarafından desteklenen, platformlar arası bir müzik etiketleme yazılımıdır.",
          "en": "Picard is a cross-platform music tagger powered by the MusicBrainz database"
        }
      },
      {
        "id": "audacious",
        "role": {
          "tr": "Winamp benzeri sade arayüzü ve düşük kaynak kullanımıyla öne çıkan hafif müzik çalar.",
          "en": "A lightweight music player with a simple Winamp-like interface and low resource use."
        }
      },
      {
        "id": "quodlibet",
        "role": {
          "tr": "Güçlü etiket düzenleme ve akıllı çalma listeleriyle öne çıkan GTK tabanlı müzik oynatıcı.",
          "en": "A GTK-based music player distinguished by powerful tag editing and smart playlists."
        }
      }
    ],
    "extras": [
      {
        "id": "qjackctl",
        "role": {
          "tr": "JACK bağlantılarını ve ses oturumlarını yönetmek için."
        }
      },
      {
        "id": "sonic-visualiser",
        "role": {
          "tr": "Ses kaydını dalga formu ve spektrumla incelemek için."
        }
      },
      {
        "id": "strawberry",
        "role": {
          "tr": "Müzik arşivi düzenleme ve dinleme için."
        }
      },
      {
        "id": "kid3",
        "role": {
          "tr": "Ses dosyalarının üst verisini düzenleyin",
          "en": "Edit audio file metadata"
        }
      },
      {
        "id": "ffmpeg",
        "role": {
          "tr": "Video ve ses dönüştürme, kayıt ve yayınlama işleri için kullanılan temel açık kaynak medya araç seti.",
          "en": "The essential open-source toolkit for converting, recording and streaming video and audio."
        }
      },
      {
        "id": "gnome-sound-recorder",
        "role": {
          "tr": "GNOME için sade, çağdaş bir ses kaydedici",
          "en": "A simple, modern sound recorder for GNOME"
        }
      }
    ],
    "steps": [
      {
        "title": {
          "tr": "Ses arayüzü ve gecikme ölçümü",
          "en": "Audio interface and latency measurement"
        },
        "text": {
          "tr": "Ses kartınızın Linux sınıf uyumluluğunu kontrol edin, PipeWire/JACK örnek hızını ve buffer boyutunu ayarlayın; xrun (kesinti) sayısını izleyin.",
          "en": "Check your interface's Linux class compliance, set PipeWire/JACK sample rate and buffer size, and watch the xrun (dropout) count."
        }
      },
      {
        "title": {
          "tr": "Proje ve eklenti yedeği",
          "en": "Project and plugin backup"
        },
        "text": {
          "tr": "Eski DAW projelerini, ses dosyalarını, MIDI'leri ve eklenti lisanslarını yedekleyin; Linux'ta açılamayacak tescilli eklentileri not edin.",
          "en": "Back up old DAW projects, audio files, MIDI, and plugin licences; note proprietary plugins that cannot open on Linux."
        }
      },
      {
        "title": {
          "tr": "DAW ve sürücüyü yapılandırın",
          "en": "Configure DAW and driver"
        },
        "text": {
          "tr": "Ardour veya LMMS'te ses aygıtını seçin, MIDI denetleyiciyi bağlayın ve 128/256 örnek buffer ile test kaydı yapın.",
          "en": "Select the audio device in Ardour or LMMS, connect the MIDI controller, and test-record with a 128/256 sample buffer."
        }
      },
      {
        "title": {
          "tr": "Gitar ve mikrofon zinciri",
          "en": "Guitar and microphone chain"
        },
        "text": {
          "tr": "Carla ve EasyEffects ile giriş zincirini kurun; gürültü, geri besleme ve kulaklık izleme seviyelerini test edin.",
          "en": "Build the input chain with Carla and EasyEffects; test noise, feedback, and headphone monitoring levels."
        }
      },
      {
        "title": {
          "tr": "Şarkıyı tamamlayın ve dışa aktarın",
          "en": "Finish and export a song"
        },
        "text": {
          "tr": "Çok kanallı bir demo kaydedin, mix ve master yapın; 24-bit WAV ve MP3/FLAC çıktılarını yedekleyin.",
          "en": "Record a multitrack demo, mix and master it, and back up 24-bit WAV and MP3/FLAC exports."
        }
      },
      {
        "title": {
          "tr": "Canlı performans provası",
          "en": "Live performance rehearsal"
        },
        "text": {
          "tr": "Sahne öncesi tüm eklentileri çevrimdışı test edin, otomatik kayıt ve yedek sistem planlayın; ses kartı bağlantılarını etiketleyin.",
          "en": "Test all plugins offline before a gig, plan automatic recording and a backup system, and label interface connections."
        }
      },
      {
        "title": {
          "tr": "Oda akustiği ve monitör yerleşimini iyileştirin",
          "en": "Improve room acoustics and monitor placement"
        },
        "text": {
          "tr": "Monitörleri kulak hizasında eşkenar üçgen oluşturacak şekilde yerleştirin, arka duvardan uzaklaştırın ve ilk yansıma noktalarına akustik panel koyun; referans parçalarla dinleyin.",
          "en": "Place monitors at ear height in an equilateral triangle, move them away from the rear wall, and add acoustic panels at first-reflection points; listen with reference tracks."
        }
      },
      {
        "title": {
          "tr": "Buffer/quantum ayarını xrun ölçerek yapın",
          "en": "Tune buffer/quantum by measuring xruns"
        },
        "text": {
          "tr": "PipeWire veya JACK quantum değerini 64-256 arasında deneyin, pw-top ile xrun sayısını izleyin ve kayıt sırasında ses kesilmesi olmayan en düşük kararlı değeri seçin.",
          "en": "Try PipeWire or JACK quantum values between 64 and 256, watch xrun counts in pw-top, and choose the lowest stable value that records without dropouts."
        }
      },
      {
        "title": {
          "tr": "Eklenti uyumluluğu ve lisansları dondurun",
          "en": "Freeze plugin compatibility and licences"
        },
        "text": {
          "tr": "Projede kullanılan LV2/VST3 eklentilerinin sürümlerini ve lisanslarını listeye alın; kararlı bir çalışma sırasında büyük sistem/eklenti güncellemelerini erteleyin ve çalışan ortamı anlık görüntüyle yedekleyin.",
          "en": "List the versions and licences of LV2/VST3 plugins used in the project; postpone major system/plugin updates during a stable production and snapshot the working environment."
        }
      },
      {
        "title": {
          "tr": "MIDI yönlendirme ve donanım senkronizasyonunu test edin",
          "en": "Test MIDI routing and hardware sync"
        },
        "text": {
          "tr": "Klavye, davul makinesi ve ses kartı arasındaki MIDI kanallarını ve saat senkronizasyonunu kayıt öncesi kontrol edin; gecikmeli MIDI için telafi ayarını ölçün.",
          "en": "Check MIDI channels and clock sync between keyboard, drum machine, and audio interface before recording; measure MIDI latency compensation."
        }
      },
      {
        "title": {
          "tr": "Yayın formatları ve loudness hedeflerini uygulayın",
          "en": "Apply release formats and loudness targets"
        },
        "text": {
          "tr": "Streaming için -14 LUFS civarı, CD için -9 ila -12 LUFS arası hedefleri test edin; WAV/FLAC arşiv ve MP3/AAC teslim çıktılarını ayrı klasörlerde saklayın.",
          "en": "Test targets around -14 LUFS for streaming and -9 to -12 LUFS for CD; store WAV/FLAC archive and MP3/AAC delivery outputs in separate folders."
        }
      },
      {
        "title": {
          "tr": "Stem dışa aktarımı ve hak/üst veri kaydı yapın",
          "en": "Export stems and record rights/metadata"
        },
        "text": {
          "tr": "İş birliği için kanal bazlı stems dışa aktarın, dosya adlandırma standardı belirleyin; yayınlanacak parçada ISRC, besteci, örnek lisansı ve katkı paylarını kaydedin.",
          "en": "Export channel-based stems for collaboration and set a naming standard; record ISRC, composer, sample licence, and contribution shares for the track to be released."
        }
      }
    ],
    "commands": [
      {
        "label": {
          "tr": "Ubuntu Studio",
          "en": "Ubuntu Studio"
        },
        "cmd": "sudo apt install ardour lmms musescore3 audacity hydrogen",
        "note": {
          "tr": "Temel ses üretim araçlarını kurar.",
          "en": "Installs core audio production tools."
        }
      },
      {
        "label": {
          "tr": "Flatpak",
          "en": "Flatpak"
        },
        "cmd": "flatpak install flathub org.carla.carla org.mixxx.Mixxx",
        "note": {
          "tr": "Carla ve Mixxx kurulumu.",
          "en": "Installs Carla and Mixxx."
        }
      },
      {
        "label": {
          "tr": "Ses durumu",
          "en": "Audio status"
        },
        "cmd": "pw-top",
        "note": {
          "tr": "PipeWire grafik bağlantılarını ve xrun sayısını gösterir.",
          "en": "Shows PipeWire graph connections and xrun counts."
        }
      },
      {
        "label": {
          "tr": "Tenacity — Flatpak",
          "en": "Tenacity — Flatpak"
        },
        "cmd": "flatpak install flathub org.tenacityaudio.Tenacity",
        "note": {
          "tr": "Tenacity için doğrulanmış kurulum komutu.",
          "en": "Verified install command for Tenacity."
        }
      },
      {
        "label": {
          "tr": "Kwave — Flatpak",
          "en": "Kwave — Flatpak"
        },
        "cmd": "flatpak install flathub org.kde.kwave",
        "note": {
          "tr": "Kwave için doğrulanmış kurulum komutu.",
          "en": "Verified install command for Kwave."
        }
      },
      {
        "label": {
          "tr": "LilyPond — APT (Debian/Ubuntu)",
          "en": "LilyPond — APT (Debian/Ubuntu)"
        },
        "cmd": "sudo apt install lilypond",
        "note": {
          "tr": "LilyPond için doğrulanmış kurulum komutu.",
          "en": "Verified install command for LilyPond."
        }
      }
    ],
    "checklist": {
      "tr": [
        "Ses kartı ve gecikme test edildi",
        "Eski projeler ve lisanslar yedeklendi",
        "DAW ve MIDI denetleyici çalışıyor",
        "Gitar/mikrofon zinciri test edildi",
        "Demo mix ve yedek çıktılar alındı",
        "Monitör yerleşimi ve ilk yansıma akustik önlemleri alındı",
        "Buffer/quantum ayarı xrun ölçümüyle seçildi",
        "Eklenti sürümleri ve lisansları listelendi",
        "MIDI/saat senkronizasyonu ve gecikme telafisi test edildi",
        "Stem, WAV/FLAC arşiv ve yayın formatları ayrı klasörlerde"
      ],
      "en": [
        "Audio interface and latency tested",
        "Old projects and licences backed up",
        "DAW and MIDI controller working",
        "Guitar/mic chain tested",
        "Demo mix and backup exports created",
        "Monitor placement and first-reflection acoustic treatment done",
        "Buffer/quantum chosen from xrun measurements",
        "Plugin versions and licences listed",
        "MIDI/clock sync and latency compensation tested",
        "Stems, WAV/FLAC archive, and release formats in separate folders"
      ]
    },
    "pitfalls": {
      "tr": [
        "Yüksek buffer ile kayıt yapıp gecikmeyi fark etmemek çalma performansını bozar.",
        "Tescilli VST eklentilerine bağımlı projeleri dönüştürmeden geçmek iş akışını kilitler.",
        "Ses oturumunu yedeklemeden sistem güncellemesi yapmak kayıtları kaybettirebilir.",
        "Kayıt sırasında yüksek buffer kullanıp dinleme gecikmesini hesaba katmamak çalım performansını bozar.",
        "Proprietary VST eklentisine bağlı eski projeleri dönüştürmeden geçmek oturumları açılamaz hale getirebilir.",
        "Yayınlanan parçada kullanılan örneklerin lisansını kaydetmemek telif ihtilaflarına ve gelir kaybına yol açar."
      ],
      "en": [
        "Recording with a high buffer and not noticing latency ruins playing performance.",
        "Migrating without converting projects that rely on proprietary VST plugins blocks the workflow.",
        "Updating the system without backing up sessions can lose recordings.",
        "Using a high buffer while recording without accounting for monitoring latency ruins playing performance.",
        "Migrating without converting old projects that depend on proprietary VST plugins can make sessions unopenable.",
        "Not recording sample licences for a released track leads to copyright disputes and lost revenue."
      ]
    },
    "articles": [
      "linux-desktop-audio-video-production",
      "linux-hardware-drivers-troubleshooting",
      "game-recording-and-live-streaming-guide",
      "desktop-customization-personalization-guide",
      "linux-backup-and-data-recovery",
      "open-source-licenses-guide",
      "self-hosted-cloud-photos-nextcloud-immich",
      "linux-storage-filesystems-disk-management",
      "linux-terminal-guide",
      "software-supply-chain-security-provenance-guide"
    ],
    "categories": [
      "multimedia",
      "system",
      "development",
      "education",
      "desktop",
      "privacy"
    ],
    "related": [
      "podcast",
      "youtuber",
      "gamer",
      "designer",
      "students",
      "remote"
    ]
  },
  {
    "id": "youtuber",
    "icon": "clapperboard",
    "tone": "teal",
    "group": "creative",
    "readMinutes": 118,
    "title": {
      "tr": "YouTube ve Video Üreticileri",
      "en": "YouTubers & Video Creators"
    },
    "subtitle": {
      "tr": "Kayıt, kurgu, ses, renk ve yayın için eksiksiz stüdyo",
      "en": "A complete studio for recording, editing, audio, colour, and streaming"
    },
    "summary": {
      "tr": "OBS Studio, Kdenlive, DaVinci tarzı açık kaynak alternatifler, ses ve görsel araçlarla video üretim paketi.",
      "en": "A video production pack with OBS Studio, Kdenlive, open-source editing and audio tools, and graphics utilities."
    },
    "overview": {
      "tr": [
        "Video üretimi tek bir uygulamadan çok bir iş akışıdır: senaryo, çekim, ses kaydı, kurgu, renk, altyazı, kapak görseli ve yayın. Linux'ta OBS Studio ile kayıt ve yayın, Kdenlive veya Shotcut ile kurgu, Audacity/Ardour ile ses, GIMP/Inkscape/Krita ile kapak ve grafik, HandBrake ile dönüştürme yapılabilir.",
        "Bu paket; donanım hızlandırmalı kodlamayı doğrulamayı, mikrofon ve ses temizliğini, çoklu kamera ve ekran kaydını, renk yönetimini, telif ve arşivlemeyi kapsar. Tescilli efekt eklentilerine bağımlıysanız önceden alternatiflerini test edin; büyük proje dosyaları için yedek ve hızlı disk planlayın.",
        "İçerik üretiminde tutarlılık, tek bir iyi videodan daha değerlidir. Kanal kimliği (renk, yazı tipi, giriş/çıkış), tekrarlanabilir proje şablonları, yedekli çekim ayarları ve düzenli yayın takvimi; her videoda sıfırdan başlamayı önler. Ham görüntü, proje dosyaları ve ses kayıtları ayrı klasörlerde düzenli adlandırılmalıdır.",
        "İkinci katmanda telif hakları, sponsor şeffaflığı ve arşiv güvenliği öne çıkar. Kullanılan müzik, görsel ve yazılım lisansları kayıt altına alınmalı; sponsorlu içerik açıkça belirtilmeli ve telif bildirimleri için yedek orijinal dosyalar saklanmalıdır. Çoklu platform teslimi için altyazı, dikey kısa video ve farklı sıkıştırma profilleri baştan planlanmalıdır."
      ],
      "en": [
        "Video production is a workflow rather than one application: scripting, shooting, audio recording, editing, colour, captions, thumbnails, and publishing. On Linux, OBS Studio records and streams, Kdenlive or Shotcut edits, Audacity/Ardour handles audio, GIMP/Inkscape/Krita makes thumbnails and graphics, and HandBrake converts.",
        "This pack covers verifying hardware-accelerated encoding, microphone and audio cleanup, multi-camera and screen capture, colour management, copyright, and archiving. If you rely on proprietary effect plugins, test alternatives first; plan backups and fast disks for large projects.",
        "In content creation consistency is worth more than one good video. Channel identity (colour, font, intro/outro), reusable project templates, backed-up capture settings, and a regular publishing calendar prevent starting from scratch every time. Raw footage, project files, and audio recordings should live in separate, consistently named folders.",
        "At the second layer, copyright, sponsorship transparency, and archive safety come forward. Licences for music, images, and software used must be recorded; sponsored content must be disclosed clearly; and backup original files kept for copyright disputes. Captions, vertical short videos, and different compression profiles for multi-platform delivery should be planned from the start."
      ]
    },
    "outcomes": {
      "tr": [
        "Ekran ve kamera kaydını yüksek kalitede yapmak",
        "Videoyu kurgulayıp sesi temizleyip doğru formatta dışa aktarmak",
        "Yayın, kapak ve arşiv akışını tek düzende yönetmek",
        "Tekrarlanabilir düzenleme, altyazı ve çoklu platform dışa aktarma şablonları oluşturmak",
        "Müzik/görsel lisanslarını ve sponsor açıklamalarını kayıt altına almak",
        "Ham görüntü ve proje arşivini donanım arızasına dayanıklı tutmak"
      ],
      "en": [
        "Record screen and camera at high quality",
        "Edit video, clean audio, and export in the right format",
        "Manage streaming, thumbnails, and archiving in one workflow",
        "Create repeatable editing, captioning, and multi-platform export templates",
        "Record music/image licences and sponsorship disclosures",
        "Make the raw footage and project archive resilient to hardware failure"
      ]
    },
    "distros": [
      {
        "id": "ubuntu-studio",
        "reason": {
          "tr": "Önceden yapılandırılmış yaratıcı araçlar, düşük gecikmeli çekirdek ve codec desteğiyle video/ses üretimine hazır.",
          "en": "Ready for video and audio production with preconfigured creative tools, a low-latency kernel, and codec support."
        }
      },
      {
        "id": "fedora",
        "reason": {
          "tr": "Güncel OBS, PipeWire ve NVIDIA/AMD hızlandırma desteğiyle modern donanımda güçlü performans.",
          "en": "Strong performance on modern hardware with current OBS, PipeWire, and NVIDIA/AMD acceleration support."
        }
      },
      {
        "id": "nobara",
        "reason": {
          "tr": "İçerik üreticileri için codec ve sürücü yamalarıyla gelen, kurulumu kolay Fedora türevi.",
          "en": "An easy-to-install Fedora derivative with codec and driver patches for content creators."
        }
      },
      {
        "id": "debian",
        "reason": {
          "tr": "Kararlı medya araçları ve düşük bakım yüküyle uzun süreli kanal arşivlerinde güvenilir çalışma ortamı sunar.",
          "en": "Provides a reliable work environment for long-running channel archives with stable media tools and low maintenance."
        }
      },
      {
        "id": "kde-neon",
        "reason": {
          "tr": "En güncel KDE Plasma ve Kdenlive/ekran kaydı araçlarıyla modern masaüstü düzenleme akışına uygundur.",
          "en": "Suited to a modern desktop editing workflow with the newest KDE Plasma and Kdenlive/screen-recording tools."
        }
      },
      {
        "id": "pop-os",
        "reason": {
          "tr": "Hazır NVIDIA sürücüsü, iyi güç yönetimi ve sade arayüzle dizüstünde kurgu ve yayına uygundur.",
          "en": "Fits laptop editing and streaming with a ready NVIDIA driver, good power management, and a clean interface."
        }
      }
    ],
    "apps": [
      {
        "id": "obs-studio",
        "role": {
          "tr": "Ekran, kamera ve ses kaynağını sahneye ekleyip kayıt ve canlı yayın yapmak için.",
          "en": "Add screen, camera, and audio sources to scenes for recording and live streaming."
        }
      },
      {
        "id": "kdenlive",
        "role": {
          "tr": "Çok kanallı video kurgu, geçiş, altyazı ve renk düzeltme için.",
          "en": "Multitrack video editing, transitions, subtitles, and colour correction."
        }
      },
      {
        "id": "shotcut",
        "role": {
          "tr": "Hızlı kesme, birleştirme ve basit efektler için alternatif kurgu programı.",
          "en": "Alternative editor for quick cuts, joins, and simple effects."
        }
      },
      {
        "id": "handbrake",
        "role": {
          "tr": "Videoyu YouTube ve arşiv için uygun boyut ve codec'e dönüştürmek için.",
          "en": "Convert video to suitable sizes and codecs for YouTube and archives."
        }
      },
      {
        "id": "audacity",
        "role": {
          "tr": "Ses kaydını temizlemek, gürültü azaltmak ve seviye eşitlemek için.",
          "en": "Clean audio recordings, reduce noise, and level volume."
        }
      },
      {
        "id": "gimp",
        "role": {
          "tr": "Video kapak görseli, küçük resim ve grafik düzenlemek için.",
          "en": "Create video thumbnails, covers, and graphics."
        }
      },
      {
        "id": "krita",
        "role": {
          "tr": "Çizim, animasyon taslağı ve dijital illüstrasyon için.",
          "en": "Drawing, animation sketches, and digital illustration."
        }
      },
      {
        "id": "ffmpeg",
        "role": {
          "tr": "Toplu dönüştürme, kesme, altyazı gömme ve ses çıkarma işleri için.",
          "en": "Batch conversion, cutting, subtitle embedding, and audio extraction."
        }
      },
      {
        "id": "blender",
        "role": {
          "tr": "3B modelleme, heykeltraşlık, animasyon, simülasyon ve render için eksiksiz üretim paketi.",
          "en": "Industry-grade open-source 3D creation suite for modeling, sculpting, animation, and rendering."
        }
      },
      {
        "id": "inkscape",
        "role": {
          "tr": "Logo, diyagram ve ölçeklenebilir SVG grafikler için profesyonel vektör çizim aracı.",
          "en": "Professional vector graphics editor built on the open SVG standard for logos and diagrams."
        }
      },
      {
        "id": "synfigstudio",
        "role": {
          "tr": "Vektör tabanlı 2B animasyonları parametrik katmanlarla üretmek için açık kaynak stüdyo.",
          "en": "An open-source 2D vector animation suite with parametric layers and tweening."
        }
      },
      {
        "id": "natron",
        "role": {
          "tr": "Düğüm tabanlı arayüzü ve OpenFX eklentileriyle görsel efekt kompozisyon aracı.",
          "en": "A node-based compositing application for visual effects with OpenFX plugin support."
        }
      },
      {
        "id": "openshot-qt",
        "role": {
          "tr": "Başlangıç dostu arayüzü ve zaman çizelgesiyle açık kaynak video düzenleyici.",
          "en": "An open-source video editor with a beginner-friendly interface and timeline."
        }
      },
      {
        "id": "flowblade",
        "role": {
          "tr": "Hızlı ve kararlı kurgu akışına odaklanan çok parçalı video düzenleyici.",
          "en": "A multi-track video editor focused on fast and stable editing workflows."
        }
      },
      {
        "id": "mkvtoolnix",
        "role": {
          "tr": "MKV ve diğer medya kapsayıcılarını incelemek, düzenlemek, birleştirmek ve dönüştürmek için açık kaynak araç seti.",
          "en": "Open-source toolkit for inspecting, editing, merging and remuxing MKV and other media containers."
        }
      },
      {
        "id": "aegisub",
        "role": {
          "tr": "Altyazı oluştur ve düzenle",
          "en": "Create and modify subtitles"
        }
      }
    ],
    "extras": [
      {
        "id": "losslesscut",
        "role": {
          "tr": "Yeniden kodlamadan hızlı kesme ve kırpma için."
        }
      },
      {
        "id": "yt-dlp",
        "role": {
          "tr": "Araştırma ve arşiv için video indirme."
        }
      },
      {
        "id": "gpu-screen-recorder",
        "role": {
          "tr": "Düşük kaynaklı oyun ve ekran kaydı için."
        }
      },
      {
        "id": "imagemagick",
        "role": {
          "tr": "Görselleri komut satırından dönüştürmek, yeniden boyutlandırmak ve toplu işlemek için araç koleksiyonu.",
          "en": "A command-line toolkit for converting, resizing, and batch-processing images."
        }
      },
      {
        "id": "peek",
        "role": {
          "tr": "Kısa ekran kayıtlarını GIF veya video olarak hızlıca oluşturan sade araç.",
          "en": "A simple screen recorder for quickly producing short GIFs or video clips."
        }
      },
      {
        "id": "kooha",
        "role": {
          "tr": "Wayland oturumlarında ekran ve pencere kaydı için sade GNOME uygulaması.",
          "en": "A simple GNOME screen recorder that works natively on Wayland sessions."
        }
      }
    ],
    "steps": [
      {
        "title": {
          "tr": "Kanal ve dosya düzeni planlayın",
          "en": "Plan channel and file organisation"
        },
        "text": {
          "tr": "Çekim, proje, ses, grafik ve çıktı klasörlerini ayırın; proje adlandırma ve yedek planını belirleyin.",
          "en": "Separate footage, project, audio, graphics, and export folders; define project naming and a backup plan."
        }
      },
      {
        "title": {
          "tr": "Kodlama ve kayıt ayarlarını test edin",
          "en": "Test encoding and capture settings"
        },
        "text": {
          "tr": "OBS'te GPU hızlandırmalı kodlayıcıyı (NVENC/VAAPI/video kodlayıcı) seçin, ses seviyelerini -12 dB civarında tutun ve 30 saniyelik test kaydı yapın.",
          "en": "Choose a GPU-accelerated encoder in OBS (NVENC/VAAPI/video encoder), keep levels around -12 dB, and make a 30-second test recording."
        }
      },
      {
        "title": {
          "tr": "Mikrofon ve ses temizliği",
          "en": "Microphone and audio cleanup"
        },
        "text": {
          "tr": "Gürültü azaltma, normalize ve limiter ayarlarını test edin; kulaklıkla dinleyip arka plan gürültüsünün azaldığından emin olun.",
          "en": "Test noise reduction, normalisation, and limiter settings; listen with headphones to confirm background noise is reduced."
        }
      },
      {
        "title": {
          "tr": "Kurgu şablonunuzu kurun",
          "en": "Build your editing template"
        },
        "text": {
          "tr": "Kdenlive'da açılış, alt bant, altyazı stili ve dışa aktarma profili oluşturun; renk ve ses ön ayarlarını kaydedin.",
          "en": "Create an intro, lower third, subtitle style, and export profile in Kdenlive; save colour and audio presets."
        }
      },
      {
        "title": {
          "tr": "Yayın ve telif kontrolü",
          "en": "Streaming and copyright check"
        },
        "text": {
          "tr": "Kullanılan müzik, görsel ve yazı tiplerinin lisansını kaydedin; yayın bitrate'ini bağlantı hızına göre ayarlayın ve canlı yayın provası yapın.",
          "en": "Record the licences of music, images, and fonts used; set stream bitrate to your connection and rehearse a live broadcast."
        }
      },
      {
        "title": {
          "tr": "Arşiv ve yedek",
          "en": "Archive and backup"
        },
        "text": {
          "tr": "Proje dosyalarını ve ham görüntüleri iki ayrı diske yedekleyin; yayınlanan videoları düşük yer kaplayan formatlarda arşivleyin.",
          "en": "Back up project files and raw footage to two separate disks; archive published videos in space-efficient formats."
        }
      },
      {
        "title": {
          "tr": "Kanal kimliği ve küçük resim şablonlarını oluşturun",
          "en": "Create channel identity and thumbnail templates"
        },
        "text": {
          "tr": "Logo, renk paleti, yazı tipi ve alt bant stillerini tek marka kitinde toplayın; Inkscape/Krita ile küçük resim ve alt bant şablonları hazırlayıp her videoda tutarlı kullanın.",
          "en": "Collect logo, colour palette, font, and lower-third styles in one brand kit; prepare thumbnail and lower-third templates in Inkscape/Krita and use them consistently."
        }
      },
      {
        "title": {
          "tr": "Çoklu platform dışa aktarma ve altyazı presetleri hazırlayın",
          "en": "Prepare multi-platform export and caption presets"
        },
        "text": {
          "tr": "YouTube 16:9, Shorts/Reels 9:16 ve düşük bitrate önizleme için dışa aktarma şablonları oluşturun; altyazıları SRT olarak dışa aktarıp Türkçe/İngilizce kontrol edin.",
          "en": "Create export presets for YouTube 16:9, Shorts/Reels 9:16, and low-bitrate previews; export captions as SRT and check Turkish/English."
        }
      },
      {
        "title": {
          "tr": "Telif ve lisans kayıt defteri tutun",
          "en": "Keep a copyright and licence ledger"
        },
        "text": {
          "tr": "Her videoda kullanılan müzik, görsel, yazı tipi ve yazılımın kaynağını, lisansını ve indirme tarihini bir tabloya işleyin; Content ID itirazı için orijinal lisans belgelerini saklayın.",
          "en": "Log the source, licence, and download date of every music track, image, font, and software used in each video; keep original licence documents for Content ID disputes."
        }
      },
      {
        "title": {
          "tr": "Sponsorluk açıklaması ve sözleşme saklama düzenini kurun",
          "en": "Set up sponsorship disclosure and contract storage"
        },
        "text": {
          "tr": "Sponsorlu bölümlerde sözlü ve ekran üstü açıklamayı standart hale getirin, sözleşme ve fatura dosyalarını şifreli klasörde saklayın; marka onay sürecini yazın.",
          "en": "Standardise verbal and on-screen disclosure for sponsored segments, store contracts and invoices in an encrypted folder, and document the brand approval process."
        }
      },
      {
        "title": {
          "tr": "Proxy ve arşiv yedekleme akışı kurun",
          "en": "Set up proxy and archive backup workflow"
        },
        "text": {
          "tr": "4K ham görüntüler için proxy oluşturup düzenlemeyi hızlandırın; ham dosyaları ikinci diske ve farklı konuma yedekleyin, proje dosyalarını sürüm numarasıyla saklayın.",
          "en": "Create proxies for 4K raw footage to speed up editing; back up raw files to a second disk and an off-site location, and store project files with version numbers."
        }
      },
      {
        "title": {
          "tr": "Çekim donanımı, depolama ve elektrik kesintisi planı yapın",
          "en": "Plan capture hardware, storage, and power backup"
        },
        "text": {
          "tr": "Kayıt öncesi boş disk alanını, kamera/mikrofon pilini ve ses seviyelerini kontrol edin; uzun yayınlarda UPS ve yedek internet (hotspot) planı hazırlayın.",
          "en": "Before recording check free disk space, camera/microphone batteries, and audio levels; prepare a UPS and backup internet (hotspot) plan for long streams."
        }
      }
    ],
    "commands": [
      {
        "label": {
          "tr": "Ubuntu / Debian",
          "en": "Ubuntu / Debian"
        },
        "cmd": "sudo apt install obs-studio kdenlive audacity handbrake gimp",
        "note": {
          "tr": "Kayıt, kurgu, ses ve görsel araçları.",
          "en": "Capture, editing, audio, and graphics tools."
        }
      },
      {
        "label": {
          "tr": "Flatpak",
          "en": "Flatpak"
        },
        "cmd": "flatpak install flathub org.shotcut.Shotcut org.kde.krita",
        "note": {
          "tr": "Shotcut ve Krita kurulumu.",
          "en": "Installs Shotcut and Krita."
        }
      },
      {
        "label": {
          "tr": "Ses ve video bilgisi",
          "en": "Media info"
        },
        "cmd": "ffprobe -hide_banner video.mp4",
        "note": {
          "tr": "Codec, çözünürlük ve ses akışlarını gösterir.",
          "en": "Shows codec, resolution, and audio streams."
        }
      },
      {
        "label": {
          "tr": "Blender — APT (Debian/Ubuntu)",
          "en": "Blender — APT (Debian/Ubuntu)"
        },
        "cmd": "sudo apt install blender",
        "note": {
          "tr": "Blender için doğrulanmış kurulum komutu.",
          "en": "Verified install command for Blender."
        }
      },
      {
        "label": {
          "tr": "Inkscape — APT (Debian/Ubuntu)",
          "en": "Inkscape — APT (Debian/Ubuntu)"
        },
        "cmd": "sudo apt install inkscape",
        "note": {
          "tr": "Inkscape için doğrulanmış kurulum komutu.",
          "en": "Verified install command for Inkscape."
        }
      },
      {
        "label": {
          "tr": "Synfig Studio — APT (Debian/Ubuntu)",
          "en": "Synfig Studio — APT (Debian/Ubuntu)"
        },
        "cmd": "sudo apt install synfigstudio",
        "note": {
          "tr": "Synfig Studio için doğrulanmış kurulum komutu.",
          "en": "Verified install command for Synfig Studio."
        }
      }
    ],
    "checklist": {
      "tr": [
        "Kodlayıcı ve kayıt ayarları test edildi",
        "Mikrofon seviyeleri ve temizlik ayarlandı",
        "Kurgu şablonu ve dışa aktarma profili hazır",
        "Müzik/görsel lisansları kaydedildi",
        "Proje ve ham görüntüler yedeklendi",
        "Marka kiti ve küçük resim/alt bant şablonları hazır",
        "16:9, 9:16 ve önizleme dışa aktarma presetleri test edildi",
        "Müzik/görsel lisans kayıt defteri güncel",
        "Sponsorluk açıklaması ve sözleşme klasörü düzenlendi",
        "Ham görüntü/proje yedeği ve UPS/kesinti planı hazır"
      ],
      "en": [
        "Encoder and capture settings tested",
        "Mic levels and cleanup configured",
        "Editing template and export profile ready",
        "Music/image licences recorded",
        "Projects and raw footage backed up",
        "Brand kit and thumbnail/lower-third templates ready",
        "16:9, 9:16, and preview export presets tested",
        "Music/image licence ledger up to date",
        "Sponsorship disclosure and contract folder arranged",
        "Raw footage/project backup and UPS/outage plan ready"
      ]
    },
    "pitfalls": {
      "tr": [
        "Kayıt sırasında disk dolması tüm çekimi boşa çıkarabilir.",
        "Yayın bitrate'ini bağlantıdan yüksek seçmek izleyicide takılmaya yol açar.",
        "Lisanssız müzik kullanmak videonun telif ihlaline düşmesine neden olur.",
        "Kayıt sırasında disk alanının dolması tüm çekimi ve geri dönüşü olmayan anları kaybettirir.",
        "Bağlantı hızının üzerinde yayın bitrate'i seçmek izleyicide takılma ve düşük kalite sorunu yaratır.",
        "Lisansı belirsiz müzik veya görsel kullanmak videonun gelirinin kesilmesine veya kaldırılmasına yol açar."
      ],
      "en": [
        "A full disk during recording can waste the whole shoot.",
        "Setting stream bitrate above your connection causes viewer buffering.",
        "Using unlicensed music gets videos hit with copyright claims.",
        "A full disk during recording loses the entire shoot and moments that cannot be repeated.",
        "Choosing a stream bitrate above your connection speed causes buffering and poor quality for viewers.",
        "Using music or images with unclear licensing can demonetise or remove a video."
      ]
    },
    "articles": [
      "game-recording-and-live-streaming-guide",
      "linux-desktop-audio-video-production",
      "local-ai-image-generation",
      "desktop-customization-personalization-guide",
      "linux-backup-and-data-recovery",
      "self-hosted-cloud-photos-nextcloud-immich",
      "linux-hardware-drivers-troubleshooting",
      "open-source-licenses-guide",
      "linux-terminal-guide",
      "linux-storage-filesystems-disk-management"
    ],
    "categories": [
      "multimedia",
      "graphics3d",
      "internet",
      "system",
      "desktop",
      "ai"
    ],
    "related": [
      "podcast",
      "music",
      "designer",
      "gamer",
      "photographer",
      "writer"
    ]
  },
  {
    "id": "designer",
    "icon": "palette",
    "tone": "amber",
    "group": "creative",
    "readMinutes": 110,
    "title": {
      "tr": "Grafik ve Dijital Tasarımcılar",
      "en": "Graphic & Digital Designers"
    },
    "subtitle": {
      "tr": "Vektör, raster, tipografi, illüstrasyon ve baskı",
      "en": "Vector, raster, typography, illustration, and print"
    },
    "summary": {
      "tr": "GIMP, Inkscape, Krita, Scribus ve Blender ile logo, illüstrasyon, baskı ve sosyal medya tasarımı için özgür stüdyo paketi.",
      "en": "A free studio pack for logos, illustration, print, and social media design with GIMP, Inkscape, Krita, Scribus, and Blender."
    },
    "overview": {
      "tr": [
        "Tasarım iş akışı raster, vektör, tipografi, renk yönetimi ve baskı öncesi kontrol gibi farklı uzmanlıkları birleştirir. Tasarımcıların en büyük geçiş endişesi dosya uyumluluğu ve müşteri beklentileridir; bu yüzden PSD, AI, PDF ve renk profili davranışını önceden test etmek gerekir.",
        "Bu paket; Inkscape ile vektör ve logo, GIMP ile fotoğraf düzenleme, Krita ile illüstrasyon, Scribus ile baskı ve sayfa düzeni, Blender ile 3B platform tasarımı ve renk yönetimi araçlarını kapsar. CMYK baskı gerektiren işlerde renk profillerini ve müşteri onay süreçlerini önceden netleştirin.",
        "Tasarımda kalite yalnızca tek bir görselin güzel görünmesi değil, marka tutarlılığı ve tekrar kullanılabilir sistemdir. Logo, renk, tipografi, ikon seti ve bileşen kütüphanesini tek bir kaynakta tutmak; farklı kanallarda tutarlı çıktı üretmeyi ve yeni projelere hızlı başlamayı sağlar.",
        "İkinci katmanda üretim öncesi teknik doğruluk ve hak yönetimi öne çıkar. Baskı için CMYK/ICC profili, taşma payı ve font gömme kontrolü; dijital için erişilebilir kontrast ve responsive ölçüler; ticari işlerde ise font, görsel ve fırça lisanslarının kaydı gerekir. Müşteri geri bildirimleri sürümlenmeli ve teslim paketi düzenli arşivlenmelidir."
      ],
      "en": [
        "Design workflows combine disciplines such as raster, vector, typography, colour management, and pre-press checks. Designers' biggest migration concern is file compatibility and client expectations, so test PSD, AI, PDF, and colour-profile behaviour in advance.",
        "This pack covers vector and logos with Inkscape, photo editing with GIMP, illustration with Krita, print and page layout with Scribus, 3D platform design with Blender, and colour-management tools. For CMYK print work, clarify colour profiles and client approval processes first.",
        "In design, quality is not one good-looking image but brand consistency and a reusable system. Keeping the logo, colour, typography, icon set, and component library in one source enables consistent output across channels and fast starts on new projects.",
        "At the second layer, pre-production technical accuracy and rights management come forward. For print: CMYK/ICC profile, bleed, and font embedding checks; for digital: accessible contrast and responsive sizing; for commercial work: a record of font, image, and brush licences. Client feedback should be versioned and the delivery package archived neatly."
      ]
    },
    "outcomes": {
      "tr": [
        "Logo ve vektörel tasarımları düzenlenebilir biçimde üretmek",
        "Fotoğraf ve illüstrasyonları profesyonelce işlemek",
        "Baskıya hazır PDF ve sayfa düzeni çıktıları hazırlamak",
        "Tek kaynaklı marka kiti ve düzenlenebilir bileşen kütüphanesi oluşturmak",
        "Baskı öncesi CMYK/ICC, taşma payı ve font gömme kontrolünü standartlaştırmak",
        "Font/görsel lisanslarını kayıt altına alıp müşteri teslimini arşivlemek"
      ],
      "en": [
        "Produce logos and vector designs in editable form",
        "Process photos and illustrations professionally",
        "Prepare print-ready PDFs and page layouts",
        "Create a single-source brand kit and editable component library",
        "Standardise pre-press CMYK/ICC, bleed, and font-embedding checks",
        "Record font/image licences and archive client deliveries"
      ]
    },
    "distros": [
      {
        "id": "elementary-os",
        "reason": {
          "tr": "Temiz Pantheon masaüstü ve tasarım araçlarına odaklı yapısıyla görsel iş akışına uygun.",
          "en": "Suited to visual workflows with a clean Pantheon desktop focused on design tools."
        }
      },
      {
        "id": "kubuntu",
        "reason": {
          "tr": "KDE Plasma renk yönetimi ve tablet desteğiyle tasarım istasyonlarında güçlü.",
          "en": "Strong on design workstations with KDE Plasma colour management and tablet support."
        }
      },
      {
        "id": "fedora",
        "reason": {
          "tr": "Güncel grafik yığını, yazı tipi araçları ve Wayland renk desteğiyle modern donanımda iyi performans.",
          "en": "Good performance on modern hardware with a current graphics stack, font tools, and Wayland colour support."
        }
      },
      {
        "id": "ubuntu-studio",
        "reason": {
          "tr": "Hazır renk yönetimi araçları, kalibrasyon yardımcıları ve yaratıcı uygulama setiyle tasarım iş istasyonuna uygundur.",
          "en": "Suited to a design workstation with ready colour-management tools, calibration helpers, and a creative app set."
        }
      },
      {
        "id": "debian",
        "reason": {
          "tr": "Kararlı GIMP/Inkscape/Blender sürümleri ve düşük bakım yüküyle uzun soluklu ajans işlerinde güvenilir çalışır.",
          "en": "Runs reliably on long agency projects with stable GIMP/Inkscape/Blender versions and low maintenance."
        }
      },
      {
        "id": "kde-neon",
        "reason": {
          "tr": "En güncel Krita, Kdenlive ve KDE renk araçlarıyla tablet ve ekran kalibrasyonu akışını kolaylaştırır.",
          "en": "Eases tablet and display-calibration workflows with the newest Krita, Kdenlive, and KDE colour tools."
        }
      }
    ],
    "apps": [
      {
        "id": "gimp",
        "role": {
          "tr": "Fotoğraf rötuşu, kompozisyon, katmanlı düzenleme ve sosyal medya görselleri için.",
          "en": "Photo retouching, compositing, layered editing, and social media graphics."
        }
      },
      {
        "id": "inkscape",
        "role": {
          "tr": "Logo, ikon, illüstrasyon ve ölçeklenebilir vektör grafikler için.",
          "en": "Logos, icons, illustrations, and scalable vector graphics."
        }
      },
      {
        "id": "krita",
        "role": {
          "tr": "Dijital illüstrasyon, konsept sanat ve animasyon taslağı için.",
          "en": "Digital illustration, concept art, and animation sketching."
        }
      },
      {
        "id": "scribus",
        "role": {
          "tr": "Dergi, broşür, kitap ve baskıya hazır sayfa düzeni için.",
          "en": "Magazines, brochures, books, and print-ready page layout."
        }
      },
      {
        "id": "blender",
        "role": {
          "tr": "3B ürün görselleştirme, sahne tasarımı ve render için.",
          "en": "3D product visualisation, scene design, and rendering."
        }
      },
      {
        "id": "mypaint",
        "role": {
          "tr": "Hızlı eskiz ve fırça dokulu resim çalışmaları için.",
          "en": "Quick sketching and brush-textured painting."
        }
      },
      {
        "id": "pixelorama",
        "role": {
          "tr": "Piksel sanat, sprite ve retro oyun grafikleri için.",
          "en": "Pixel art, sprites, and retro game graphics."
        }
      },
      {
        "id": "imagemagick",
        "role": {
          "tr": "Toplu boyutlandırma, dönüştürme ve otomasyon işleri için.",
          "en": "Batch resizing, conversion, and automation tasks."
        }
      },
      {
        "id": "pencil2d",
        "role": {
          "tr": "Geleneksel kare kare çizim animasyonu için hafif ve sezgisel uygulama.",
          "en": "A lightweight and intuitive tool for traditional hand-drawn frame-by-frame animation."
        }
      },
      {
        "id": "opentoonz",
        "role": {
          "tr": "2B animasyon stüdyoları için kullanılan profesyonel çizim ve animasyon yazılımı.",
          "en": "Professional drawing and animation software used by 2D animation studios."
        }
      },
      {
        "id": "natron",
        "role": {
          "tr": "Düğüm tabanlı arayüzü ve OpenFX eklentileriyle görsel efekt kompozisyon aracı.",
          "en": "A node-based compositing application for visual effects with OpenFX plugin support."
        }
      },
      {
        "id": "pinta",
        "role": {
          "tr": "Katman, efekt ve çizim araçları sunan basit açık kaynak görsel düzenleyici.",
          "en": "A simple open-source image editor with layers, effects and drawing tools."
        }
      },
      {
        "id": "draw-io",
        "role": {
          "tr": "Diyagram ve akış şemaları oluşturmak için açık kaynak masaüstü uygulaması.",
          "en": "Create and share diagrams"
        }
      },
      {
        "id": "kdenlive",
        "role": {
          "tr": "Çok kanallı zaman çizelgesi ve gelişmiş efektlerle profesyonel açık kaynak video kurgu yazılımı.",
          "en": "Professional non-linear video editor with multi-track timelines, proxy clips, and keyframe effects."
        }
      },
      {
        "id": "darktable",
        "role": {
          "tr": "Profesyonel RAW fotoğraf işleme ve düzenleme için açık kaynak karanlık odası.",
          "en": "An open-source photography workflow application and raw developer."
        }
      },
      {
        "id": "kolourpaint",
        "role": {
          "tr": "Resim yapma programı",
          "en": "Paint Program"
        }
      }
    ],
    "extras": [
      {
        "id": "synfigstudio",
        "role": {
          "tr": "2B vektör animasyon ve hareketli grafik için."
        }
      },
      {
        "id": "glaxnimate",
        "role": {
          "tr": "Vektör animasyon ve Lottie dışa aktarma için."
        }
      },
      {
        "id": "gwenview",
        "role": {
          "tr": "Görsel arşivini hızlıca gözden geçirmek için."
        }
      },
      {
        "id": "restic",
        "role": {
          "tr": "Şifreli, tekilleştirmeli ve artımlı yedekler oluşturan hızlı yedekleme aracı.",
          "en": "A fast, secure backup program with encryption, deduplication, and incremental snapshots."
        }
      },
      {
        "id": "syncthing",
        "role": {
          "tr": "Merkezi bulut sunucusu olmadan cihazlar arasında uçtan uca şifreli dosya eşitleme aracı.",
          "en": "Decentralized, continuous peer-to-peer file synchronization with end-to-end encryption."
        }
      },
      {
        "id": "pika-backup",
        "role": {
          "tr": "Borg tabanlı, zamanlanmış ve artımlı yedekleri yönetmek için sade GNOME uygulaması.",
          "en": "A simple GNOME application for managing scheduled, incremental Borg-based backups."
        }
      }
    ],
    "steps": [
      {
        "title": {
          "tr": "Dosya ve renk profili envanteri",
          "en": "File and colour-profile inventory"
        },
        "text": {
          "tr": "Müşteri dosyalarının biçimlerini (PSD, AI, EPS, PDF), renk uzaylarını (RGB/CMYK) ve gömülü yazı tiplerini listeleyin; açılma testleri yapın.",
          "en": "List client file formats (PSD, AI, EPS, PDF), colour spaces (RGB/CMYK), and embedded fonts; run opening tests."
        }
      },
      {
        "title": {
          "tr": "Yazı tipleri ve renk yönetimi",
          "en": "Fonts and colour management"
        },
        "text": {
          "tr": "Gerekli yazı tiplerini lisanslarıyla birlikte kurun; ekran renk profilini ve baskı için ICC profilini yapılandırın, renk sapmalarını test edin.",
          "en": "Install required fonts with their licences; configure the display profile and print ICC profile, and test colour shifts."
        }
      },
      {
        "title": {
          "tr": "Vektör ve raster akışını doğrulayın",
          "en": "Verify vector and raster workflow"
        },
        "text": {
          "tr": "Bir logoyu Inkscape'te açıp PDF/SVG dışa aktarın; katmanlı bir PSD'yi GIMP'te açıp katman ve maske kaybını kontrol edin.",
          "en": "Open a logo in Inkscape and export PDF/SVG; open a layered PSD in GIMP and check for lost layers and masks."
        }
      },
      {
        "title": {
          "tr": "Tablet ve ekran kalibrasyonu",
          "en": "Tablet and display calibration"
        },
        "text": {
          "tr": "Grafik tableti sürücüsünü ve basınç hassasiyetini test edin; monitör parlaklık ve kontrastını karanlık bir ortamda ayarlayın.",
          "en": "Test graphics tablet drivers and pressure sensitivity; adjust monitor brightness and contrast in a dim room."
        }
      },
      {
        "title": {
          "tr": "Baskı öncesi kontrol",
          "en": "Pre-press check"
        },
        "text": {
          "tr": "Scribus veya PDF çıktısında taşma payı, çözünürlük (300 dpi), yazı tipi gömme ve CMYK dönüşümünü kontrol edin; matbaa provası isteyin.",
          "en": "Check bleed, resolution (300 dpi), font embedding, and CMYK conversion in Scribus or PDF output; request a printer proof."
        }
      },
      {
        "title": {
          "tr": "Teslim ve arşiv standardı",
          "en": "Delivery and archive standard"
        },
        "text": {
          "tr": "Müşteriye düzenlenebilir kaynak, PDF ve önizleme dosyalarını ayrı klasörlerde teslim edin; projeleri iki ortamda yedekleyin.",
          "en": "Deliver editable source, PDF, and preview files to the client in separate folders; back up projects on two media."
        }
      },
      {
        "title": {
          "tr": "Marka kiti ve varlık kütüphanesi oluşturun",
          "en": "Create a brand kit and asset library"
        },
        "text": {
          "tr": "Logo varyasyonları, renk kodları (HEX/RGB/CMYK), yazı tipleri, ikonlar ve örnek uygulamaları tek klasörde toplayın; sürüm ve kullanım kılavuzunu ekleyin.",
          "en": "Collect logo variants, colour codes (HEX/RGB/CMYK), fonts, icons, and usage examples in one folder; add a version and usage guide."
        }
      },
      {
        "title": {
          "tr": "Renk yönetimi ve yumuşak prova yapın",
          "en": "Apply colour management and soft proofing"
        },
        "text": {
          "tr": "Çalışma alanını sRGB/AdobeRGB olarak ayarlayın, baskı için hedef ICC profilini yükleyin ve yumuşak prova ile kağıt üzerindeki renk kaymasını kontrol edin.",
          "en": "Set the working space to sRGB/AdobeRGB, load the target ICC profile for print, and check colour shift on paper using soft proofing."
        }
      },
      {
        "title": {
          "tr": "Font ve görsel lisans defteri tutun",
          "en": "Keep a font and image licence ledger"
        },
        "text": {
          "tr": "Ticari kullanılan her font, stok görsel, fırça ve eklentinin lisansını, kaynağını ve fatura tarihini kaydedin; müşteriye teslimde lisans kapsamını yazılı belirtin.",
          "en": "Record the licence, source, and invoice date of every commercial font, stock image, brush, and plugin; state licence scope in writing on client delivery."
        }
      },
      {
        "title": {
          "tr": "Müşteri geri bildirimi ve revizyon akışı kurun",
          "en": "Set up client feedback and revision flow"
        },
        "text": {
          "tr": "Her revizyonu tarih/sürüm numarasıyla kaydedin, geri bildirimleri tek bir belgede toplayın ve onaylanan sürümü salt okunur işaretleyin; değişiklik kapsamını yazılı onaylatın.",
          "en": "Record each revision with date/version number, collect feedback in one document, mark the approved version read-only, and get written approval for scope changes."
        }
      },
      {
        "title": {
          "tr": "Erişilebilirlik ve tipografi kontrastını test edin",
          "en": "Test accessibility and typographic contrast"
        },
        "text": {
          "tr": "Metin/arka plan kontrast oranını WCAG eşiklerine göre ölçün, küçük punto ve ince yazı tiplerini kontrol edin; dijital taslaklarda odak durumlarını ve dokunma hedeflerini doğrulayın.",
          "en": "Measure text/background contrast against WCAG thresholds, check small sizes and thin fonts, and verify focus states and touch targets in digital mockups."
        }
      },
      {
        "title": {
          "tr": "Baskı öncesi kontrol ve teslim arşivi yapın",
          "en": "Run pre-press checks and create a delivery archive"
        },
        "text": {
          "tr": "PDF/X uyumluluğunu, taşma payını, görsel çözünürlüğünü (300 dpi) ve font gömülmesini kontrol edin; kaynak dosyalar, fontlar ve lisanslarla birlikte sürümlü teslim arşivi oluşturun.",
          "en": "Check PDF/X compliance, bleed, image resolution (300 dpi), and font embedding; create a versioned delivery archive with source files, fonts, and licences."
        }
      }
    ],
    "commands": [
      {
        "label": {
          "tr": "Ubuntu / Debian",
          "en": "Ubuntu / Debian"
        },
        "cmd": "sudo apt install gimp inkscape krita scribus blender",
        "note": {
          "tr": "Tasarım ve 3B araçlarını kurar.",
          "en": "Installs design and 3D tools."
        }
      },
      {
        "label": {
          "tr": "Flatpak",
          "en": "Flatpak"
        },
        "cmd": "flatpak install flathub org.blender.Blender org.kde.krita org.inkscape.Inkscape",
        "note": {
          "tr": "Güncel sürümlerle tasarım araçları.",
          "en": "Design tools with current versions."
        }
      },
      {
        "label": {
          "tr": "Toplu dönüştürme",
          "en": "Batch convert"
        },
        "cmd": "mogrify -resize 1920x1080 -quality 88 *.jpg",
        "note": {
          "tr": "Görselleri toplu olarak yeniden boyutlandırır.",
          "en": "Batch-resizes images."
        }
      },
      {
        "label": {
          "tr": "Pencil2D — APT (Debian/Ubuntu)",
          "en": "Pencil2D — APT (Debian/Ubuntu)"
        },
        "cmd": "sudo apt install pencil2d",
        "note": {
          "tr": "Pencil2D için doğrulanmış kurulum komutu.",
          "en": "Verified install command for Pencil2D."
        }
      },
      {
        "label": {
          "tr": "OpenToonz — Flatpak",
          "en": "OpenToonz — Flatpak"
        },
        "cmd": "flatpak install flathub io.github.OpenToonz",
        "note": {
          "tr": "OpenToonz için doğrulanmış kurulum komutu.",
          "en": "Verified install command for OpenToonz."
        }
      },
      {
        "label": {
          "tr": "Natron — Flatpak",
          "en": "Natron — Flatpak"
        },
        "cmd": "flatpak install flathub fr.natron.Natron",
        "note": {
          "tr": "Natron için doğrulanmış kurulum komutu.",
          "en": "Verified install command for Natron."
        }
      }
    ],
    "checklist": {
      "tr": [
        "Müşteri dosyaları açılıp test edildi",
        "Yazı tipleri ve lisansları tamam",
        "Renk profili ve ICC ayarlandı",
        "Tablet basınç testi yapıldı",
        "Baskı öncesi PDF kontrol edildi",
        "Marka kiti, logo varyasyonları ve renk kodları tek kaynakta",
        "Hedef ICC profili yüklendi ve yumuşak prova yapıldı",
        "Font/görsel lisans defteri ve faturalar arşivlendi",
        "Revizyon numaraları ve onaylı sürüm salt okunur",
        "PDF/X, taşma payı, 300 dpi ve font gömme kontrol edildi"
      ],
      "en": [
        "Client files opened and tested",
        "Fonts and licences complete",
        "Colour profile and ICC configured",
        "Tablet pressure tested",
        "Pre-press PDF checked",
        "Brand kit, logo variants, and colour codes in one source",
        "Target ICC profile loaded and soft proofing done",
        "Font/image licence ledger and invoices archived",
        "Revision numbers and approved version marked read-only",
        "PDF/X, bleed, 300 dpi, and font embedding checked"
      ]
    },
    "pitfalls": {
      "tr": [
        "CMYK renk profilini yok saymak baskıda renk kaymasına yol açar.",
        "PSD'yi katman kaybıyla dönüştürmek müşteri düzenlemelerini engeller.",
        "Lisansı olmayan yazı tipleriyle ticari iş teslim etmek hukuki risk doğurur.",
        "Müşteriye düşük çözünürlüklü veya fontsuz kaynak dosya vermek sonradan düzenlemeyi imkânsız kılar.",
        "Ekran için hazırlanan RGB dosyayı doğrudan matbaaya göndermek renklerin soluk çıkmasına yol açar.",
        "Ücretsiz font lisansındaki ticari kullanım yasağını gözden kaçırmak marka ve ajans için hukuki risk doğurur."
      ],
      "en": [
        "Ignoring the CMYK colour profile causes colour shifts in print.",
        "Converting PSDs with lost layers prevents client edits.",
        "Delivering commercial work with unlicensed fonts creates legal risk.",
        "Delivering low-resolution or fontless source files makes later client edits impossible.",
        "Sending an RGB file prepared for screens straight to the printer causes washed-out colours.",
        "Missing a no-commercial-use clause in a free font licence creates legal risk for the brand and agency."
      ]
    },
    "articles": [
      "desktop-customization-personalization-guide",
      "local-ai-image-generation",
      "linux-desktop-audio-video-production",
      "reverse-engineering-guide",
      "linux-backup-and-data-recovery",
      "open-source-licenses-guide",
      "self-hosted-cloud-photos-nextcloud-immich",
      "linux-storage-filesystems-disk-management",
      "linux-terminal-guide",
      "software-supply-chain-security-provenance-guide"
    ],
    "categories": [
      "graphics3d",
      "multimedia",
      "development",
      "desktop",
      "ai",
      "office"
    ],
    "related": [
      "photographer",
      "youtuber",
      "workstation",
      "writer",
      "developers",
      "gamer"
    ]
  },
  {
    "id": "photographer",
    "icon": "camera",
    "tone": "teal",
    "group": "creative",
    "readMinutes": 108,
    "title": {
      "tr": "Fotoğrafçılar",
      "en": "Photographers"
    },
    "subtitle": {
      "tr": "RAW işleme, katalog, tetikleme ve yedekli arşiv",
      "en": "RAW processing, cataloguing, tethering, and backed-up archives"
    },
    "summary": {
      "tr": "Darktable, RawTherapee, digiKam, GIMP ve Hugin ile RAW işleme, katalog yönetimi ve teslim paketi.",
      "en": "A RAW processing, catalogue management, and delivery pack with Darktable, RawTherapee, digiKam, GIMP, and Hugin."
    },
    "overview": {
      "tr": [
        "Fotoğrafçılıkta iş akışı çekim, kart yedekleme, seçki, RAW işleme, rötuş, renk yönetimi ve çıktı tesliminden oluşur. Tek bir bozuk disk veya kaybolan kart yılların işini bitirebilir; bu yüzden geçişten bağımsız olarak 3-2-1 yedekleme ve kart kopyalama doğrulaması en kritik alışkanlıktır.",
        "Bu paket; Darktable ve RawTherapee ile RAW geliştirmeyi, digiKam ile türetilmiş arşiv yönetimini, GIMP ile rötuşu, Hugin ile panoramik birleştirmeyi ve renk profili/teslim ayarlarını kapsar. Tescilli katalog yazılımından geçişte anahtar kelime, yüz etiketi ve düzenleme geçmişini kaybetmemek için önce küçük bir katalogla test yapın.",
        "Fotoğrafta çekim kadar çekim sonrası akış da belirleyicidir. Karttan kopyalama, dosya sayısı doğrulama, sağlama toplamı ve ikinci disk yedeği; ham arşivin yıllar sonra bile açılabilmesi için katalog yedeğiyle birlikte yürütülmelidir. Bu disiplin atlandığında tek bir kart arızası bütün çekimi yok eder.",
        "İkinci katmanda renk yönetimi, müşteri teslimi ve mahremiyet öne çıkar. Monitör ve yazıcı kalibrasyonu, yumuşak prova ve doğru ICC profiliyle baskıda sürprizleri önler; teslim sözleşmesi, model/vitrin izinleri ve konum meta verilerinin temizlenmesi ise hem yasal hem etik sorumluluktur."
      ],
      "en": [
        "Photography workflows run through shooting, card backup, selection, RAW development, retouching, colour management, and delivery. One failed disk or lost card can wipe years of work, so 3-2-1 backup and verified card copies are the most critical habits regardless of software migration.",
        "This pack covers RAW development with Darktable and RawTherapee, catalogue management with digiKam, retouching with GIMP, panoramas with Hugin, and colour-profile/delivery settings. When migrating from proprietary catalogue software, test with a small catalogue first to avoid losing keywords, face tags, and edit history.",
        "In photography the post-shoot workflow matters as much as the shoot. Copying from the card, verifying file counts, computing checksums, and a second-disk backup must run together with a catalogue backup so the RAW archive stays openable years later. Skipping this discipline lets a single card failure destroy an entire shoot.",
        "At the second layer, colour management, client delivery, and privacy come forward. Monitor and printer calibration, soft proofing, and the correct ICC profile prevent print surprises; delivery contracts, model/property releases, and stripping location metadata are both a legal and ethical duty."
      ]
    },
    "outcomes": {
      "tr": [
        "RAW dosyalarını yüksek kaliteyle işleyip yayına hazırlamak",
        "Kart kopyalama ve arşiv yedeklemesini doğrulamak",
        "Teslim ve baskı için renk yönetimini doğru uygulamak",
        "Kart aktarımını doğrulama, sağlama toplamı ve çift diskle güvenceye almak",
        "Monitör/yazıcı kalibrasyonuyla baskı ve dijital teslimde doğru rengi sağlamak",
        "Müşteri tesliminde sözleşme, izin ve konum gizliliğini güvenceye almak"
      ],
      "en": [
        "Develop RAW files with high quality and prepare them for output",
        "Verify card copy and archive backups",
        "Apply correct colour management for delivery and print",
        "Secure card ingest with verification, checksums, and two disks",
        "Deliver accurate colour for print and digital with monitor/printer calibration",
        "Secure contracts, releases, and location privacy in client delivery"
      ]
    },
    "distros": [
      {
        "id": "fedora",
        "reason": {
          "tr": "Güncel darktable, Wayland renk yönetimi ve yazıcı profilleriyle modern fotoğraf istasyonlarına uygun.",
          "en": "Suited to modern photo workstations with current darktable, Wayland colour management, and printer profiles."
        }
      },
      {
        "id": "ubuntu",
        "reason": {
          "tr": "Geniş kamera RAW desteği, renk profili araçları ve uzun destekli LTS sürümleriyle güvenilir.",
          "en": "Reliable with broad camera RAW support, colour-profile tools, and long-supported LTS releases."
        }
      },
      {
        "id": "kubuntu",
        "reason": {
          "tr": "KDE renk yönetimi ve renk seçici araçlarıyla kalibrasyonlu çalışma kolaylığı sağlar.",
          "en": "Makes calibrated work easier with KDE colour management and colour-picker tools."
        }
      },
      {
        "id": "debian",
        "reason": {
          "tr": "Kararlı RAW geliştirme araçları ve düşük bakım yüküyle uzun süreli fotoğraf arşivlerinde güvenilir ortam sunar.",
          "en": "Provides a reliable environment for long-term photo archives with stable RAW development tools and low maintenance."
        }
      },
      {
        "id": "nobara",
        "reason": {
          "tr": "Hazır codec, renk yönetimi ve GPU hızlandırma yamalarıyla büyük RAW kataloglarında hızlı çalışır.",
          "en": "Works fast on large RAW catalogues with ready codec, colour-management, and GPU acceleration patches."
        }
      },
      {
        "id": "manjaro",
        "reason": {
          "tr": "Güncel darktable/digiKam paketleri ve kolay paket yönetimiyle yeni kamera RAW desteğine hızlı erişim sağlar.",
          "en": "Gives quick access to new camera RAW support with current darktable/digiKam packages and easy package management."
        }
      }
    ],
    "apps": [
      {
        "id": "darktable",
        "role": {
          "tr": "RAW geliştirme, gölge/ışık düzeltme, maske ve renk ayarları için.",
          "en": "RAW development, shadow/highlight recovery, masking, and colour adjustments."
        }
      },
      {
        "id": "rawtherapee",
        "role": {
          "tr": "Alternatif RAW geliştirme motoru ve ayrıntılı gürültü azaltma için.",
          "en": "Alternative RAW engine and detailed noise reduction."
        }
      },
      {
        "id": "digikam",
        "role": {
          "tr": "Fotoğraf kataloğu, etiketleme, yüz tanıma ve hızlı seçki için.",
          "en": "Photo catalogue, tagging, face recognition, and quick culling."
        }
      },
      {
        "id": "gimp",
        "role": {
          "tr": "Katmanlı rötuş, nesne silme, kolaj ve son dokunuşlar için.",
          "en": "Layered retouching, object removal, collages, and finishing."
        }
      },
      {
        "id": "hugin",
        "role": {
          "tr": "Panoramik fotoğraf birleştirme ve perspektif düzeltme için.",
          "en": "Panorama stitching and perspective correction."
        }
      },
      {
        "id": "gwenview",
        "role": {
          "tr": "Çekim sonrası hızlı gözden geçirme ve seçki için.",
          "en": "Quick review and culling after a shoot."
        }
      },
      {
        "id": "entangle",
        "role": {
          "tr": "Kablolu çekim (tethered shooting) ve kamera önizlemesi için.",
          "en": "Tethered shooting and camera preview."
        }
      },
      {
        "id": "exiftool",
        "role": {
          "tr": "Exif meta verisini incelemek, düzeltmek ve temizlemek için.",
          "en": "Inspect, edit, and strip Exif metadata."
        }
      },
      {
        "id": "shotwell",
        "role": {
          "tr": "Fotoğrafları içe aktarıp düzenlemenize ve albümlerde düzenlemenize yardımcı olan GNOME uygulaması.",
          "en": "The GNOME application for importing, editing and organising photos into albums."
        }
      },
      {
        "id": "gthumb",
        "role": {
          "tr": "Görüntü tarama, temel düzenleme ve toplu işlem sunan GNOME galeri uygulaması.",
          "en": "The GNOME image viewer and browser with basic editing and batch tools."
        }
      },
      {
        "id": "kphotoalbum",
        "role": {
          "tr": "KDE görsel yönetimi yazılımı",
          "en": "KDE image management software"
        }
      },
      {
        "id": "colmap",
        "role": {
          "tr": "Çok sayıda fotoğraftan 3B yapı ve kamera konumu çıkaran fotogrametri aracı.",
          "en": "A photogrammetry tool that reconstructs 3D structure and camera poses from multiple photos."
        }
      },
      {
        "id": "imagemagick",
        "role": {
          "tr": "Görselleri komut satırından dönüştürmek, yeniden boyutlandırmak ve toplu işlemek için araç koleksiyonu.",
          "en": "A command-line toolkit for converting, resizing, and batch-processing images."
        }
      },
      {
        "id": "krita",
        "role": {
          "tr": "Dijital boyama, illüstrasyon ve 2B animasyon sanatçıları için geliştirilmiş çizim stüdyosu.",
          "en": "Complete digital painting and illustration studio designed for artists and 2D animators."
        }
      },
      {
        "id": "peek",
        "role": {
          "tr": "Kısa ekran kayıtlarını GIF veya video olarak hızlıca oluşturan sade araç.",
          "en": "A simple screen recorder for quickly producing short GIFs or video clips."
        }
      },
      {
        "id": "kdenlive",
        "role": {
          "tr": "Çok kanallı zaman çizelgesi ve gelişmiş efektlerle profesyonel açık kaynak video kurgu yazılımı.",
          "en": "Professional non-linear video editor with multi-track timelines, proxy clips, and keyframe effects."
        }
      }
    ],
    "extras": [
      {
        "id": "ksnip",
        "role": {
          "tr": "Hızlı ekran görüntüsü ve görsel notlar için."
        }
      },
      {
        "id": "veracrypt",
        "role": {
          "tr": "Müşteri çekimlerini harici diskte şifrelemek için."
        }
      },
      {
        "id": "pika-backup",
        "role": {
          "tr": "Katalog ve seçki klasörlerini yedeklemek için."
        }
      },
      {
        "id": "restic",
        "role": {
          "tr": "Şifreli, tekilleştirmeli ve artımlı yedekler oluşturan hızlı yedekleme aracı.",
          "en": "A fast, secure backup program with encryption, deduplication, and incremental snapshots."
        }
      },
      {
        "id": "syncthing",
        "role": {
          "tr": "Merkezi bulut sunucusu olmadan cihazlar arasında uçtan uca şifreli dosya eşitleme aracı.",
          "en": "Decentralized, continuous peer-to-peer file synchronization with end-to-end encryption."
        }
      },
      {
        "id": "gnupg",
        "role": {
          "tr": "Dosya, yazılım paketi ve e-posta imzalama/şifreleme için OpenPGP standardı uygulaması.",
          "en": "Complete free implementation of the OpenPGP standard for encrypting and signing data."
        }
      }
    ],
    "steps": [
      {
        "title": {
          "tr": "Kart kopyalama ve yedek disiplini",
          "en": "Card copy and backup discipline"
        },
        "text": {
          "tr": "Çekim sonrası kartı en az iki diske kopyalayın ve dosya sayısını doğrulayın; kartı biçimlendirmeden önce ikinci kopyanın sağlamlığını test edin.",
          "en": "After a shoot, copy the card to at least two disks and verify file counts; test the second copy before formatting the card."
        }
      },
      {
        "title": {
          "tr": "Katalog geçişini test edin",
          "en": "Test catalogue migration"
        },
        "text": {
          "tr": "Mevcut katalogdan 100 fotoğraflık bir alt küme dışa aktarın; anahtar kelime, yıldız ve düzenlemelerin korunup korunmadığını kontrol edin.",
          "en": "Export a 100-photo subset from your current catalogue; check whether keywords, stars, and edits are preserved."
        }
      },
      {
        "title": {
          "tr": "RAW geliştirme ayarlarını kurun",
          "en": "Set up RAW development"
        },
        "text": {
          "tr": "Darktable'da kamera profilinizi seçin, gürültü azaltma ve keskinleştirme ön ayarlarını test edin; ekran kalibrasyon profilini uygulayın.",
          "en": "Select your camera profile in Darktable, test noise-reduction and sharpening presets, and apply your display calibration profile."
        }
      },
      {
        "title": {
          "tr": "Seçki ve teslim standardı",
          "en": "Culling and delivery standard"
        },
        "text": {
          "tr": "DigiKam ile yıldız ve renk etiketleri kullanarak seçki yapın; müşteriye teslim için JPEG/sRGB ve baskı için TIFF/AdobeRGB seçeneklerini hazırlayın.",
          "en": "Cull with stars and colour labels in DigiKam; prepare JPEG/sRGB for client delivery and TIFF/AdobeRGB options for print."
        }
      },
      {
        "title": {
          "tr": "Rötuş ve kalite kontrolü",
          "en": "Retouching and quality control"
        },
        "text": {
          "tr": "GIMP'te lekeleri temizleyin, toz ve çizikleri kontrol edin; görselleri %100 yakınlaştırarak teslim öncesi son kontrolü yapın.",
          "en": "Remove spots in GIMP, check dust and scratches, and do a final pre-delivery check at 100% zoom."
        }
      },
      {
        "title": {
          "tr": "Arşiv ve teslim notu",
          "en": "Archive and delivery note"
        },
        "text": {
          "tr": "Ham RAW, geliştirilmiş dosyalar ve katalog yedeğini en az iki fiziksel konumda saklayın; teslim edilen dosyaların listesini müşteriye yazılı gönderin.",
          "en": "Keep RAW, developed files, and the catalogue backup in at least two physical locations; send the client a written list of delivered files."
        }
      },
      {
        "title": {
          "tr": "Kart aktarımını doğrulayıp iki diske kopyalayın",
          "en": "Verify card ingest and copy to two disks"
        },
        "text": {
          "tr": "Kartı salt okunur bağlayın, dosyaları iki ayrı diske kopyalayın, dosya sayısı ve sağlama toplamını karşılaştırın; doğrulama tamamlanmadan kartı biçimlendirmeyin.",
          "en": "Mount the card read-only, copy files to two separate disks, compare file counts and checksums, and do not format the card before verification completes."
        }
      },
      {
        "title": {
          "tr": "Katalog anahtar kelime ve yüz etiketleme stratejisi belirleyin",
          "en": "Define a catalogue keyword and face-tagging strategy"
        },
        "text": {
          "tr": "Çekim türü, müşteri, konum ve lisans alanlarını standart anahtar kelimelerle doldurun; yüz tanıma kullanıyorsanız yerel katalog verisinin şifreli yedeklendiğinden emin olun.",
          "en": "Fill shoot type, client, location, and licence fields with standard keywords; if using face recognition, ensure local catalogue data is backed up encrypted."
        }
      },
      {
        "title": {
          "tr": "Monitör ve yazıcı kalibrasyonunu doğrulayın",
          "en": "Verify monitor and printer calibration"
        },
        "text": {
          "tr": "Kalibrasyon cihazıyla monitör profilini güncelleyin, yazıcı için doğru kağıt ICC profilini seçin ve baskı provasında gölge/ışık detaylarını kontrol edin.",
          "en": "Update the monitor profile with a calibration device, choose the correct paper ICC profile for the printer, and check shadow/highlight detail on a test print."
        }
      },
      {
        "title": {
          "tr": "Müşteri teslim sözleşmesi ve izin belgelerini hazırlayın",
          "en": "Prepare client delivery contract and release forms"
        },
        "text": {
          "tr": "Teslim edilecek çözünürlük, kullanım hakkı, revizyon sayısı ve ödeme koşullarını sözleşmeye yazın; tanınabilir kişiler için model izni, özel mülkler için çekim izni alın.",
          "en": "State delivery resolution, usage rights, revision count, and payment terms in the contract; obtain model releases for identifiable people and property releases for private locations."
        }
      },
      {
        "title": {
          "tr": "Teslim öncesi konum ve kişisel meta verilerini temizleyin",
          "en": "Strip location and personal metadata before delivery"
        },
        "text": {
          "tr": "İstemciye giden JPEG/PDF dosyalarında GPS, kamera seri numarası ve düzenleme geçmişini temizleyin; orijinal RAW arşivde bu bilgileri koruyun.",
          "en": "Remove GPS, camera serial number, and edit history from JPEG/PDF files sent to clients; preserve that information in the original RAW archive."
        }
      },
      {
        "title": {
          "tr": "Arşiv yaşam döngüsü ve şifreli bulut yedeği kurun",
          "en": "Set an archive lifecycle and encrypted cloud backup"
        },
        "text": {
          "tr": "Aktif projeleri hızlı diskte, eski çekimleri iki yedekli arşiv diskinde tutun; çevrimdışı kopyayı şifreleyin ve katalog veritabanının yedeğini RAW dosyalarıyla birlikte saklayın.",
          "en": "Keep active projects on fast disk and old shoots on two archive disks; encrypt the off-site copy and store the catalogue database backup together with the RAW files."
        }
      }
    ],
    "commands": [
      {
        "label": {
          "tr": "Ubuntu / Fedora",
          "en": "Ubuntu / Fedora"
        },
        "cmd": "sudo apt install darktable digikam gimp hugin",
        "note": {
          "tr": "RAW, katalog ve rötuş araçlarını kurar.",
          "en": "Installs RAW, catalogue, and retouching tools."
        }
      },
      {
        "label": {
          "tr": "Meta veri",
          "en": "Metadata"
        },
        "cmd": "exiftool -Make -Model -DateTimeOriginal *.CR3",
        "note": {
          "tr": "RAW dosyalarının temel Exif bilgisini gösterir.",
          "en": "Shows basic Exif info for RAW files."
        }
      },
      {
        "label": {
          "tr": "Kart doğrulama",
          "en": "Card verification"
        },
        "cmd": "rsync -avh --progress /media/kart/DCIM/ /media/yedek/DCIM/",
        "note": {
          "tr": "Karttaki fotoğrafları yedek diske kopyalar.",
          "en": "Copies photos from the card to the backup disk."
        }
      },
      {
        "label": {
          "tr": "Shotwell — APT (Debian/Ubuntu)",
          "en": "Shotwell — APT (Debian/Ubuntu)"
        },
        "cmd": "sudo apt install shotwell",
        "note": {
          "tr": "Shotwell için doğrulanmış kurulum komutu.",
          "en": "Verified install command for Shotwell."
        }
      },
      {
        "label": {
          "tr": "gThumb — APT (Debian/Ubuntu)",
          "en": "gThumb — APT (Debian/Ubuntu)"
        },
        "cmd": "sudo apt install gthumb",
        "note": {
          "tr": "gThumb için doğrulanmış kurulum komutu.",
          "en": "Verified install command for gThumb."
        }
      },
      {
        "label": {
          "tr": "KPhotoAlbum — Flatpak",
          "en": "KPhotoAlbum — Flatpak"
        },
        "cmd": "flatpak install flathub org.kde.kphotoalbum",
        "note": {
          "tr": "KPhotoAlbum için doğrulanmış kurulum komutu.",
          "en": "Verified install command for KPhotoAlbum."
        }
      }
    ],
    "checklist": {
      "tr": [
        "Kart iki diske kopyalandı",
        "Dosya sayısı doğrulandı",
        "Katalog ve anahtar kelimeler test edildi",
        "Ekran ve baskı renk profili ayarlandı",
        "Ham veri iki konumda arşivlendi",
        "Kart kopyası iki diskte dosya sayısı ve hash ile doğrulandı",
        "Katalog anahtar kelimeleri ve yedek veritabanı güncel",
        "Monitör/yazıcı kalibrasyonu ve ICC profili doğrulandı",
        "Teslim sözleşmesi, model/mülk izni ve kullanım hakkı yazılı",
        "Teslim dosyalarından GPS/kişisel meta veriler temizlendi"
      ],
      "en": [
        "Card copied to two disks",
        "File count verified",
        "Catalogue and keywords tested",
        "Display and print colour profile set",
        "Raw data archived in two locations",
        "Card copy verified on two disks by file count and hash",
        "Catalogue keywords and backup database up to date",
        "Monitor/printer calibration and ICC profile verified",
        "Delivery contract, model/property release, and usage rights in writing",
        "GPS/personal metadata stripped from delivery files"
      ]
    },
    "pitfalls": {
      "tr": [
        "Kartı biçimlendirmeden önce yedek doğrulamaması yapmak yılların çekimini silebilir.",
        "Renk profili olmadan baskıya göndermek renk kaybına yol açar.",
        "Katalog yedeği olmadan RAW arşivi tutmak etiket ve düzenlemeleri kaybettirir.",
        "Yedek doğrulamasını yapmadan hafıza kartını biçimlendirmek tek kartta kalan çekimleri kalıcı olarak siler.",
        "Katalog veritabanını yedeklemeden yalnızca RAW dosyalarını saklamak anahtar kelime ve düzenlemeleri kaybettirir.",
        "Müşteriye gönderilen fotoğraflarda GPS konumunu temizlememek kişisel güvenlik ve mahremiyet riski doğurur."
      ],
      "en": [
        "Formatting a card before verifying the backup can erase years of shoots.",
        "Sending to print without a colour profile causes colour loss.",
        "Keeping a RAW archive without catalogue backups loses tags and edits.",
        "Formatting a memory card before verifying the backup permanently deletes footage that existed only on the card.",
        "Storing only RAW files without backing up the catalogue database loses keywords and edits.",
        "Failing to strip GPS location from client photos creates personal-safety and privacy risks."
      ]
    },
    "articles": [
      "linux-storage-filesystems-disk-management",
      "linux-backup-and-data-recovery",
      "desktop-customization-personalization-guide",
      "local-ai-image-generation",
      "privacy-and-security-guide",
      "linux-hardware-drivers-troubleshooting",
      "self-hosted-cloud-photos-nextcloud-immich",
      "linux-terminal-guide",
      "open-source-licenses-guide",
      "windows-macos-privacy-hardening-guide"
    ],
    "categories": [
      "multimedia",
      "graphics3d",
      "system",
      "privacy",
      "internet",
      "ai"
    ],
    "related": [
      "designer",
      "youtuber",
      "writer",
      "accessibility",
      "legal",
      "privacy"
    ]
  },
  {
    "id": "writer",
    "icon": "pencil",
    "tone": "amber",
    "group": "creative",
    "readMinutes": 106,
    "title": {
      "tr": "Yazarlar ve Gazeteciler",
      "en": "Writers & Journalists"
    },
    "subtitle": {
      "tr": "Uzun yazım, not araştırma, kaynak ve güvenli iletişim",
      "en": "Long-form writing, note research, sources, and secure communication"
    },
    "summary": {
      "tr": "LibreOffice, ghostwriter, Zettlr, Joplin, kaynak yönetimi ve şifreli iletişimle yazım ve araştırma paketi.",
      "en": "A writing and research pack with LibreOffice, ghostwriter, Zettlr, Joplin, reference tools, and encrypted communication."
    },
    "overview": {
      "tr": [
        "Yazarlar ve gazeteciler için metin üretimi kadar kaynak güvenliği, notların düzeni ve taslakların korunması da önemlidir. Röportaj kayıtları, muhbir iletişimi ve yayın öncesi taslaklar hassas veri sayılmalıdır. Açık kaynak yazım araçları biçimlendirme bağımlılığını azaltır ve metni düz dosyalarda saklamaya imkân verir.",
        "Bu paket; uzun metin odaklı editörler, Markdown tabanlı bilgi yönetimi, ofis biçimlendirmesi, kaynak ve alıntı yönetimi, dijital güvenlik ve yayına hazır PDF/EPUB üretimini kapsar. Kullanılan yazı tipleri ve kaynak lisansları gazetecilik etiği açısından kayıt altına alınmalıdır.",
        "Yazarlıkta teknik düzen, yaratıcı akışı korur. Taslak, not, kaynakça ve yayın dosyalarını ayrı tutmak; her büyük değişiklikte sürüm almak ve düzenli yedeklemek; uzun metinlerde kaybolmayı ve yanlış sürümü göndermeyi önler. Kaynak kişilerle iletişimde ise güvenlik ve mahremiyet doğrudan gazetecilik etiğinin parçasıdır.",
        "İkinci katmanda doğrulama, haklar ve yayın sonrası süreç öne çıkar. Alıntıların kaynağına kadar izlenebilmesi, hassas notların şifreli tutulması, sözleşme ve telif haklarının kaydı, farklı yayın formatlarına (PDF/EPUB/web) doğru dönüşüm ve düzeltme/retraction planı profesyonel bir yazarlık pratiğinin parçasıdır."
      ],
      "en": [
        "For writers and journalists, source security, orderly notes, and protecting drafts matter as much as producing text. Interview recordings, source communications, and pre-publication drafts should be treated as sensitive data. Open-source writing tools reduce formatting lock-in and let you keep text in plain files.",
        "This pack covers long-form focus editors, Markdown-based knowledge management, office formatting, reference and quote management, digital security, and producing publication-ready PDF/EPUB files. Tracking font and source licences is part of journalistic ethics.",
        "In writing, technical order protects creative flow. Keeping drafts, notes, references, and publication files separate; versioning every major change; and backing up regularly prevents losing work or sending the wrong version of a long text. In communication with sources, security and privacy are part of journalistic ethics.",
        "At the second layer, verification, rights, and the post-publication process come forward. Making quotes traceable to their source, keeping sensitive notes encrypted, recording contracts and copyright, converting correctly to different output formats (PDF/EPUB/web), and having a corrections/retraction plan are part of professional writing practice."
      ]
    },
    "outcomes": {
      "tr": [
        "Uzun metinleri dikkat dağılmadan yazıp düzenlemek",
        "Not, kaynak ve alıntıları aranabilir biçimde saklamak",
        "Hassas muhbir ve röportaj verisini korumak",
        "Kaynak kişilerle güvenli iletişim ve şifreli not saklama düzeni kurmak",
        "Alıntı ve olguları kaynağına kadar izlenebilir bir doğrulama kaydı tutmak",
        "Sözleşme/telif haklarını kaydedip kitap, PDF, EPUB ve web çıktılarını doğrulamak"
      ],
      "en": [
        "Write and edit long texts without distraction",
        "Store notes, sources, and quotes in searchable form",
        "Protect sensitive source and interview data",
        "Establish secure communication with sources and encrypted note storage",
        "Keep a verification log traceable from quotes and facts to their source",
        "Record contracts/copyright and verify book, PDF, EPUB, and web outputs"
      ]
    },
    "distros": [
      {
        "id": "linux-mint",
        "reason": {
          "tr": "Sade masaüstü, düşük bakım ve ofis araçlarıyla günlük yazım işlerine odaklanmayı kolaylaştırır.",
          "en": "A calm desktop, low maintenance, and office tools make it easier to focus on daily writing."
        }
      },
      {
        "id": "ubuntu",
        "reason": {
          "tr": "Uzun destekli LTS, geniş yazı tipi desteği ve basılı/görsel araç uyumluluğuyla yayın süreçlerine uygun.",
          "en": "Suited to publishing workflows with long-supported LTS, broad font support, and print/visual tool compatibility."
        }
      },
      {
        "id": "tails",
        "reason": {
          "tr": "Hassas araştırma ve muhbir görüşmeleri için iz bırakmayan, Tor odaklı çalışma ortamı.",
          "en": "An amnesic, Tor-focused environment for sensitive research and source interviews."
        }
      },
      {
        "id": "debian",
        "reason": {
          "tr": "Kararlı LibreOffice/Calibre araçları ve düşük bakım yüküyle yıllar süren yazı projelerinde güvenilir çalışır.",
          "en": "Runs reliably on writing projects that span years with stable LibreOffice/Calibre tools and low maintenance."
        }
      },
      {
        "id": "fedora",
        "reason": {
          "tr": "Güncel yazı tipleri, belge araçları ve güçlü güvenlik varsayılanlarıyla araştırma ve yayın işlerine uygundur.",
          "en": "Suited to research and publishing work with current fonts, document tools, and strong security defaults."
        }
      },
      {
        "id": "xubuntu",
        "reason": {
          "tr": "Hafif Xfce masaüstü ve düşük kaynak kullanımıyla dikkat dağıtmayan, hızlı bir yazı ortamı sunar.",
          "en": "Provides a fast, distraction-free writing environment with the lightweight Xfce desktop and low resource use."
        }
      }
    ],
    "apps": [
      {
        "id": "libreoffice",
        "role": {
          "tr": "Makale, kitap, rapor ve düzenlenebilir Office belgeleri için biçimlendirme ve sayfa düzeni.",
          "en": "Formatting and page layout for articles, books, reports, and editable Office documents."
        }
      },
      {
        "id": "ghostwriter",
        "role": {
          "tr": "Markdown destekli, dikkat dağıtmayan sade yazım ortamı için.",
          "en": "Distraction-free writing environment with Markdown support."
        }
      },
      {
        "id": "zettlr",
        "role": {
          "tr": "Notları bağlantılandırarak araştırma ve kaynak taslaklarını düzenlemek için.",
          "en": "Organise research and source drafts by linking notes."
        }
      },
      {
        "id": "joplin",
        "role": {
          "tr": "Röportaj notları, alıntılar ve taslakları etiketli olarak saklamak için.",
          "en": "Store interview notes, quotes, and drafts with tags."
        }
      },
      {
        "id": "zotero",
        "role": {
          "tr": "Kaynakça, alıntı ve araştırma PDF'lerini yönetmek için.",
          "en": "Manage references, quotes, and research PDFs."
        }
      },
      {
        "id": "calibre",
        "role": {
          "tr": "E-kitap okuma, dönüştürme ve yayın öncesi EPUB kontrolü için.",
          "en": "E-book reading, conversion, and pre-publication EPUB checks."
        }
      },
      {
        "id": "scribus",
        "role": {
          "tr": "Dergi, gazete sayfası ve basılı yayın mizanpajı için.",
          "en": "Magazine, newspaper page, and print publication layout."
        }
      },
      {
        "id": "keepassxc",
        "role": {
          "tr": "Kaynak, hesap ve arşiv parolalarını güvenli tutmak için.",
          "en": "Keep source, account, and archive passwords secure."
        }
      },
      {
        "id": "focuswriter",
        "role": {
          "tr": "Tam ekran kelime işlemci",
          "en": "Fullscreen word processor"
        }
      },
      {
        "id": "gnome-apostrophe",
        "role": {
          "tr": "Markdown’ı şıkça düzenle",
          "en": "Edit Markdown in style"
        }
      },
      {
        "id": "logseq",
        "role": {
          "tr": "Günlük notları ve bilgi grafiğini yerel Markdown dosyalarında tutan açık kaynak çalışma alanı.",
          "en": "An open-source workspace that keeps daily notes and a knowledge graph in local Markdown files."
        }
      },
      {
        "id": "standard-notes",
        "role": {
          "tr": "Notlarınızı uçtan uca şifreleyen, sade ve uzun ömürlü olmaya odaklanan not uygulaması.",
          "en": "A simple, long-lived note app that encrypts every note end to end."
        }
      },
      {
        "id": "trilium",
        "role": {
          "tr": "Büyük kişisel bilgi tabanları için hiyerarşik notlar ve zengin düzenleme sunan uygulama.",
          "en": "An application for large personal knowledge bases with hierarchical notes and rich editing."
        }
      },
      {
        "id": "cherrytree",
        "role": {
          "tr": "Zengin metin ve kod destekli, hiyerarşik notlar tutmayı sağlayan bilgi yöneticisi.",
          "en": "A hierarchical note-taking application with rich text, code blocks, and encrypted notes."
        }
      },
      {
        "id": "lyx",
        "role": {
          "tr": "LaTeX dizgisini görsel arayüzle kullanmanızı sağlayan belge işlemcisi.",
          "en": "A document processor that brings LaTeX typesetting to a visual interface."
        }
      },
      {
        "id": "texstudio",
        "role": {
          "tr": "LaTeX belgeleri yazmak için sözdizimi renklendirme ve önizleme sunan kapsamlı düzenleyici.",
          "en": "A comprehensive LaTeX editor with syntax highlighting, autocompletion, and integrated PDF preview."
        }
      }
    ],
    "extras": [
      {
        "id": "signal-desktop",
        "role": {
          "tr": "Muhbir ve kaynaklarla uçtan uca şifreli iletişim için."
        }
      },
      {
        "id": "tor-browser",
        "role": {
          "tr": "Hassas araştırma ve anonim kaynak doğrulaması için."
        }
      },
      {
        "id": "mat2",
        "role": {
          "tr": "Paylaşılan belgelerden meta veriyi temizlemek için."
        }
      },
      {
        "id": "syncthing",
        "role": {
          "tr": "Merkezi bulut sunucusu olmadan cihazlar arasında uçtan uca şifreli dosya eşitleme aracı.",
          "en": "Decentralized, continuous peer-to-peer file synchronization with end-to-end encryption."
        }
      },
      {
        "id": "restic",
        "role": {
          "tr": "Şifreli, tekilleştirmeli ve artımlı yedekler oluşturan hızlı yedekleme aracı.",
          "en": "A fast, secure backup program with encryption, deduplication, and incremental snapshots."
        }
      },
      {
        "id": "veracrypt",
        "role": {
          "tr": "Şifreli sanal disk kasaları oluşturmak ve USB/disk sürücülerini korumak için şifreleme aracı.",
          "en": "Free disk encryption utility for creating encrypted virtual volumes or securing drives."
        }
      }
    ],
    "steps": [
      {
        "title": {
          "tr": "Çalışma klasörü ve yedek düzeni",
          "en": "Workspace and backup layout"
        },
        "text": {
          "tr": "Proje bazlı klasörler açın, taslakları düz metin veya Markdown olarak saklayın ve günlük otomatik yedek alın.",
          "en": "Create per-project folders, keep drafts as plain text or Markdown, and take a daily automatic backup."
        }
      },
      {
        "title": {
          "tr": "Not ve kaynak sistemini kurun",
          "en": "Set up notes and sources"
        },
        "text": {
          "tr": "Joplin veya Zettlr'de proje defterleri oluşturun, Zotero tarayıcı eklentisiyle kaynakları kaydedin ve alıntı biçimini test edin.",
          "en": "Create project notebooks in Joplin or Zettlr, save sources with the Zotero browser connector, and test a citation style."
        }
      },
      {
        "title": {
          "tr": "Yazım ortamını hazırlayın",
          "en": "Prepare the writing environment"
        },
        "text": {
          "tr": "Ghostwriter'da ekranı sadeleştirin veya LibreOffice'te paragraf stilleri ve sayfa düzeni şablonu hazırlayın; yazı tiplerini yükleyin.",
          "en": "Simplify the screen in Ghostwriter or prepare paragraph styles and a page-layout template in LibreOffice; install fonts."
        }
      },
      {
        "title": {
          "tr": "Hassas araştırma güvenliği",
          "en": "Sensitive research security"
        },
        "text": {
          "tr": "Muhbir iletişiminde Signal veya güvenli kanal kullanın, röportaj kayıtlarını şifreli diskte tutun ve yayın öncesi cihaz temizliği kurallarını belirleyin.",
          "en": "Use Signal or a secure channel for source contact, keep interview recordings on encrypted disks, and define pre-publication device hygiene rules."
        }
      },
      {
        "title": {
          "tr": "Düzenleme ve teslim çıktıları",
          "en": "Editing and delivery outputs"
        },
        "text": {
          "tr": "Editörlerden gelen değişiklikleri izleyin, PDF ve EPUB çıktılarını farklı okuyucularda test edin; bağlantı ve görsel lisanslarını kontrol edin.",
          "en": "Track editor changes, test PDF and EPUB outputs on different readers, and check link and image licences."
        }
      },
      {
        "title": {
          "tr": "Yayın sonrası arşiv",
          "en": "Post-publication archive"
        },
        "text": {
          "tr": "Yayınlanan sürümü, kaynak notlarını ve kayıtları şifreli arşive taşıyın; saklama süresi ve erişim yetkisini belgeleyin.",
          "en": "Move the published version, source notes, and recordings into an encrypted archive; document retention and access rights."
        }
      },
      {
        "title": {
          "tr": "Kaynak iletişiminde güvenli kanal ve buluşma düzeni belirleyin",
          "en": "Define secure channels and meeting routines for sources"
        },
        "text": {
          "tr": "Hassas kaynaklarla Signal veya yüz yüze şifreli cihaz üzerinden görüşün, cihazda ekran kilidi ve uzaktan silmeyi açın; kimlik ifşası riskini azaltmak için takma ad kullanın.",
          "en": "Meet sensitive sources over Signal or in person on an encrypted device, enable screen lock and remote wipe, and use aliases to reduce identification risk."
        }
      },
      {
        "title": {
          "tr": "Olgusal doğrulama ve alıntı kayıt defteri tutun",
          "en": "Keep a fact-checking and quote log"
        },
        "text": {
          "tr": "Her önemli olgu ve alıntı için kaynak, tarih, bağlantı ve doğrulama yöntemini kaydedin; yayın öncesi ikinci bir gözle kontrol edin ve düzeltmeleri izleyin.",
          "en": "For every key fact and quote, record the source, date, link, and verification method; do a second-person review before publication and track corrections."
        }
      },
      {
        "title": {
          "tr": "Sözleşme, telif ve ödeme kayıtlarını arşivleyin",
          "en": "Archive contracts, rights, and payment records"
        },
        "text": {
          "tr": "Yayın sözleşmeleri, telif devirleri, kullanım hakları ve faturaları şifreli bir klasörde yıllara göre saklayın; dijital kopya ve ıslak imzalı aslın yerini not edin.",
          "en": "Store publishing contracts, copyright assignments, usage rights, and invoices in an encrypted folder by year; note where digital copies and wet-signed originals are kept."
        }
      },
      {
        "title": {
          "tr": "Taslak sürümleme ve editör geri bildirim akışı kurun",
          "en": "Set up draft versioning and editor feedback flow"
        },
        "text": {
          "tr": "Taslakları v1/v2 olarak kaydedin, değişiklik önerilerini yorum olarak alın ve onaylı metni ayrı bir dosyaya kilitleyin; yanlış sürüm göndermeyi önleyin.",
          "en": "Save drafts as v1/v2, collect suggested edits as comments, and lock the approved text in a separate file to avoid sending the wrong version."
        }
      },
      {
        "title": {
          "tr": "Çoklu biçim ve erişilebilir çıktıları doğrulayın",
          "en": "Verify multi-format and accessible outputs"
        },
        "text": {
          "tr": "PDF'te font gömme ve başlık hiyerarşisini, EPUB'ta okunabilirlik ve içindekiler bağlantılarını, web yazısında başlık/alt başlık yapısını kontrol edin; ekran okuyucu uyumlu başlık kullanın.",
          "en": "Check font embedding and heading hierarchy in PDF, readability and table-of-contents links in EPUB, and heading structure in web articles; use screen-reader-friendly headings."
        }
      },
      {
        "title": {
          "tr": "Yayın sonrası arşiv ve düzeltme planı hazırlayın",
          "en": "Prepare a post-publication archive and corrections plan"
        },
        "text": {
          "tr": "Yayınlanan metnin son sürümünü, kaynak notlarını ve izin/onay belgelerini arşivleyin; hata halinde düzeltme veya retraction sürecini ve iletişimini yazılı hale getirin.",
          "en": "Archive the final published text, source notes, and permission/consent documents; write down the process and communication for corrections or retractions."
        }
      }
    ],
    "commands": [
      {
        "label": {
          "tr": "Ubuntu / Mint",
          "en": "Ubuntu / Mint"
        },
        "cmd": "sudo apt install libreoffice ghostwriter calibre keepassxc",
        "note": {
          "tr": "Yazım, e-kitap ve parola araçları.",
          "en": "Writing, e-book, and password tools."
        }
      },
      {
        "label": {
          "tr": "Flatpak",
          "en": "Flatpak"
        },
        "cmd": "flatpak install flathub net.ankiweb.Anki md.obsidian.Obsidian",
        "note": {
          "tr": "Ek not ve tekrar araçları.",
          "en": "Extra notes and revision tools."
        }
      },
      {
        "label": {
          "tr": "EPUB dönüştürme",
          "en": "EPUB conversion"
        },
        "cmd": "ebook-convert kitap.docx kitap.epub",
        "note": {
          "tr": "Calibre ile e-kitap biçimine dönüştürür.",
          "en": "Converts to e-book format with Calibre."
        }
      },
      {
        "label": {
          "tr": "FocusWriter — Flatpak",
          "en": "FocusWriter — Flatpak"
        },
        "cmd": "flatpak install flathub org.gottcode.FocusWriter",
        "note": {
          "tr": "FocusWriter için doğrulanmış kurulum komutu.",
          "en": "Verified install command for FocusWriter."
        }
      },
      {
        "label": {
          "tr": "GNOME Apostrophe — Flatpak",
          "en": "GNOME Apostrophe — Flatpak"
        },
        "cmd": "flatpak install flathub org.gnome.gitlab.somas.Apostrophe",
        "note": {
          "tr": "GNOME Apostrophe için doğrulanmış kurulum komutu.",
          "en": "Verified install command for GNOME Apostrophe."
        }
      },
      {
        "label": {
          "tr": "Logseq — Flatpak",
          "en": "Logseq — Flatpak"
        },
        "cmd": "flatpak install flathub com.logseq.Logseq",
        "note": {
          "tr": "Logseq için doğrulanmış kurulum komutu.",
          "en": "Verified install command for Logseq."
        }
      }
    ],
    "checklist": {
      "tr": [
        "Düzenli yedekleme kuruldu",
        "Not ve kaynak sistemi çalışıyor",
        "Hassas kayıtlar şifreli diskte",
        "PDF/EPUB çıktıları test edildi",
        "Yayın arşivi ve erişim planı yazıldı",
        "Hassas kaynak iletişimi için güvenli kanal ve cihaz kilidi hazır",
        "Olgusal doğrulama ve alıntı kayıt defteri güncel",
        "Sözleşme, telif ve ödeme belgeleri şifreli arşivde",
        "Taslak sürümleri ve onaylı metin ayrı dosyalarda",
        "PDF/EPUB/web çıktıları ve yayın sonrası düzeltme planı doğrulandı"
      ],
      "en": [
        "Regular backup set up",
        "Notes and reference system working",
        "Sensitive recordings on encrypted disk",
        "PDF/EPUB outputs tested",
        "Publication archive and access plan documented",
        "Secure channel and device lock ready for sensitive source contact",
        "Fact-checking and quote log up to date",
        "Contracts, copyright, and payment documents in encrypted archive",
        "Draft versions and approved text in separate files",
        "PDF/EPUB/web outputs and post-publication corrections plan verified"
      ]
    },
    "pitfalls": {
      "tr": [
        "Tek bir bulut dosyasında yazmak biçimlendirme ve sürüm kaybına yol açar.",
        "Muhbir görüşmesini güvenli olmayan kanalda yapmak kaynağı riske atar.",
        "Kaynak notlarını yayın sonrası silmek doğrulama sürecini zorlaştırır.",
        "Kaynak görüşmelerini şifresiz mesajlaşma veya kişisel bulut notlarında tutmak kaynağı riske atar.",
        "Uzun bir metnin tek dosyasında çalışıp sürüm almamak, saatlerce süren düzenlemeyi geri döndürülemez biçimde kaybettirebilir.",
        "Yayınlanan bir yazıda sonradan düzeltme yapıldığında eski sürümü arşivlememek yanlış bilginin yayılmasına yol açar."
      ],
      "en": [
        "Writing in one cloud file causes formatting and version loss.",
        "Holding a source conversation on an insecure channel puts the source at risk.",
        "Deleting source notes after publication makes fact-checking harder.",
        "Keeping source conversations in unencrypted messaging or personal cloud notes puts the source at risk.",
        "Working in a single file without versions can irreversibly lose hours of edits.",
        "Not archiving the old version when a published article is corrected lets wrong information keep circulating."
      ]
    },
    "articles": [
      "microsoft-office-to-libreoffice-migration",
      "opsec-and-digital-privacy-guide",
      "privacy-and-security-guide",
      "open-source-office-productivity-guide",
      "digital-censorship-bypass-guide",
      "self-hosted-cloud-photos-nextcloud-immich",
      "open-source-licenses-guide",
      "linux-terminal-guide",
      "windows-macos-privacy-hardening-guide",
      "linux-storage-filesystems-disk-management"
    ],
    "categories": [
      "office",
      "privacy",
      "internet",
      "system",
      "multimedia",
      "development"
    ],
    "related": [
      "podcast",
      "researcher",
      "photographer",
      "legal",
      "students",
      "remote"
    ]
  },
  {
    "id": "podcast",
    "icon": "mic",
    "tone": "teal",
    "group": "creative",
    "readMinutes": 108,
    "title": {
      "tr": "Podcast ve Yayıncılar",
      "en": "Podcasters & Broadcasters"
    },
    "subtitle": {
      "tr": "Kayıt, düzenleme, yayın ve güvenli dağıtım",
      "en": "Recording, editing, publishing, and secure distribution"
    },
    "summary": {
      "tr": "Audacity, Ardour, OBS, FFmpeg ve ses iyileştirme araçlarıyla podcast kaydı, yayını ve güvenli dağıtımı için paket.",
      "en": "A pack for podcast recording, streaming, and secure distribution with Audacity, Ardour, OBS, FFmpeg, and audio cleanup tools."
    },
    "overview": {
      "tr": [
        "Podcast üretimi düzenli bir teknik hazırlık gerektirir: mikrofon seviyesi, gürültü tabanı, uzaktan konuk bağlantısı, bölüm yapısı, açılış/kapanış müziği ve dağıtım beslemesi. Teknik sorunlar yayın sırasında düzeltilemeyeceği için her bölüm öncesi kısa bir ses testi zorunludur.",
        "Bu paket; tek veya çok kanallı kayıt, uzaktan röportaj kaydı, gürültü azaltma ve seviye eşitleme, bölüm düzenleme, yayın platformlarına yükleme ve arşivleme adımlarını kapsar. Konuk mahremiyeti ve yayın izni kayıt altına alınmalı, kayıtlar yayın öncesi güvenli biçimde yedeklenmelidir.",
        "Podcast üretiminde ses kalitesi kadar hazırlık ve yedeklilik de belirleyicidir. Bölüm planı, soru listesi, konuk brifingi ve kayıt öncesi ses seviyesi kontrolü; yayının dağınık geçmesini önler. Uzaktan görüşmelerde her iki tarafın da yerel kayıt alması (double-ender) bağlantı kesilse bile kaliteli ses elde etmeyi sağlar.",
        "İkinci katmanda yayın hakları, erişilebilirlik ve dağıtım öne çıkar. Konuk onayı, kullanılan müzik ve efekt lisansları, sponsor açıklamaları kayıt altına alınmalı; her bölüm için transkript, bölüm başlıkları ve gösteri notları hazırlanmalıdır. RSS/barındırma ve platform analitiklerinin gizliliği de dinleyici güveni için önemlidir."
      ],
      "en": [
        "Podcast production requires consistent technical prep: microphone levels, noise floor, remote guest connections, episode structure, intro/outro music, and feed delivery. Technical problems cannot be fixed mid-broadcast, so a short sound check before every episode is mandatory.",
        "This pack covers single or multitrack recording, remote interviews, noise reduction and levelling, episode editing, uploading to platforms, and archiving. Record guest privacy and broadcast consent, and back up recordings securely before publishing.",
        "In podcast production, preparation and redundancy matter as much as audio quality. An episode plan, question list, guest brief, and pre-recording level check keep the show from drifting. For remote interviews, having both sides record locally (double-ender) yields clean audio even if the connection drops.",
        "At the second layer, publishing rights, accessibility, and distribution come forward. Guest consent, licences for music and effects, and sponsorship disclosures must be recorded; each episode needs a transcript, chapter markers, and show notes. Privacy of RSS/hosting and platform analytics also matters for listener trust."
      ]
    },
    "outcomes": {
      "tr": [
        "Temiz ve dengeli ses seviyesiyle bölüm kaydetmek",
        "Yayını düzenleyip platformlara uygun formata getirmek",
        "Konuk izni ve arşiv güvenliğini sağlamak",
        "Yerel çift taraflı kayıt ve yedekleme ile kayıp bölüm riskini ortadan kaldırmak",
        "Temiz ses, tutarlı loudness ve gürültü azaltmayla yayına hazır bölüm üretmek",
        "Transkript, bölüm başlıkları ve hak/onay kayıtlarıyla erişilebilir yayın yapmak"
      ],
      "en": [
        "Record episodes with clean, balanced levels",
        "Edit broadcasts into platform-ready formats",
        "Handle guest consent and archive security",
        "Eliminate lost-episode risk with local double-ended recording and backups",
        "Produce release-ready episodes with clean audio, consistent loudness, and noise reduction",
        "Publish accessibly with transcripts, chapters, and rights/consent records"
      ]
    },
    "distros": [
      {
        "id": "ubuntu-studio",
        "reason": {
          "tr": "Düşük gecikmeli ses yapılandırması ve ses üretim araçlarının tamamıyla yayıncılığa hazır.",
          "en": "Ready for broadcasting with low-latency audio configuration and a full set of audio production tools."
        }
      },
      {
        "id": "fedora",
        "reason": {
          "tr": "Güncel PipeWire ve OBS desteğiyle modern mikrofon ve arayüzlerde güvenilir çalışır.",
          "en": "Works reliably with modern microphones and interfaces thanks to current PipeWire and OBS support."
        }
      },
      {
        "id": "linux-mint",
        "reason": {
          "tr": "Hafif ve tanıdık masaüstüyle sade kayıt ve düzenleme işleri için düşük bakım gerektirir.",
          "en": "Requires little maintenance for simple recording and editing with a light, familiar desktop."
        }
      },
      {
        "id": "debian",
        "reason": {
          "tr": "Kararlı ses arayüzü desteği ve düşük bakım yüküyle düzenli haftalık yayın akışında güvenilir çalışır.",
          "en": "Runs reliably in a regular weekly release workflow with stable audio-interface support and low maintenance."
        }
      },
      {
        "id": "nobara",
        "reason": {
          "tr": "Hazır medya yamaları, düşük gecikme ses ayarları ve codec desteğiyle kayıt/yayına hazır gelir.",
          "en": "Comes ready for recording/streaming with media patches, low-latency audio settings, and codec support."
        }
      },
      {
        "id": "kde-neon",
        "reason": {
          "tr": "Güncel KDE ve Kdenlive araçlarıyla video/audio düzenleme ve yayın akışını kolaylaştırır.",
          "en": "Eases video/audio editing and publishing workflows with current KDE and Kdenlive tools."
        }
      }
    ],
    "apps": [
      {
        "id": "audacity",
        "role": {
          "tr": "Tek veya iki kanallı kayıt, gürültü azaltma, kesme ve bölüm düzenleme için hızlı araç.",
          "en": "Fast tool for single or two-track recording, noise reduction, cutting, and episode editing."
        }
      },
      {
        "id": "ardour",
        "role": {
          "tr": "Çok kanallı kayıt, konuk kanalları ve ayrıntılı mix için.",
          "en": "Multitrack recording, guest channels, and detailed mixing."
        }
      },
      {
        "id": "obs-studio",
        "role": {
          "tr": "Canlı yayın, ekran paylaşımı ve video podcast kaydı için.",
          "en": "Live streaming, screen sharing, and video podcast recording."
        }
      },
      {
        "id": "easyeffects",
        "role": {
          "tr": "Mikrofon gürültü engelleme, EQ ve kompresör zinciri için.",
          "en": "Microphone noise suppression, EQ, and compressor chain."
        }
      },
      {
        "id": "ffmpeg",
        "role": {
          "tr": "Format dönüştürme, ses birleştirme, normalizasyon ve altyazı gömme için.",
          "en": "Format conversion, audio merging, loudness normalisation, and subtitle embedding."
        }
      },
      {
        "id": "kdenlive",
        "role": {
          "tr": "Video podcast kurgusu, altyazı ve bölüm grafikleri için.",
          "en": "Video podcast editing, captions, and episode graphics."
        }
      },
      {
        "id": "shortwave",
        "role": {
          "tr": "Yayın öncesi referans dinlemeleri ve podcast arşivi için.",
          "en": "Reference listening and podcast archives before recording."
        }
      },
      {
        "id": "handbrake",
        "role": {
          "tr": "Video bölümleri platform sınırlarına göre sıkıştırmak için.",
          "en": "Compress video episodes to platform limits."
        }
      },
      {
        "id": "tenacity",
        "role": {
          "tr": "Ses kaydı ve düzenleme için topluluk tarafından sürdürülen Audacity fork'u.",
          "en": "Record and edit audio files"
        }
      },
      {
        "id": "sonic-visualiser",
        "role": {
          "tr": "Ses kayıtlarını dalga biçimi ve spektrogram üzerinden incelemek için görsel analiz uygulaması.",
          "en": "A visual analysis application for inspecting audio recordings through waveforms and spectrograms."
        }
      },
      {
        "id": "carla",
        "role": {
          "tr": "JACK, PulseAudio ve ALSA eklentilerini yönetip zincirleyen çevrimdışı ses ana bilgisayarı.",
          "en": "A fully-featured audio plugin host that works with JACK, PulseAudio, ALSA, and more."
        }
      },
      {
        "id": "mixxx",
        "role": {
          "tr": "Profesyonel DJ miksajı için dört kanallı, donanım denetleyicisi destekli ücretsiz yazılım.",
          "en": "Free DJ software with four decks and hardware-controller support for professional mixing."
        }
      },
      {
        "id": "gnome-podcasts",
        "role": {
          "tr": "Gözde gösterilerinizi dinleyin",
          "en": "Listen to your favorite shows"
        }
      },
      {
        "id": "kasts",
        "role": {
          "tr": "Pod yayını uygulaması",
          "en": "Podcast application"
        }
      },
      {
        "id": "soundconverter",
        "role": {
          "tr": "Ses dosyalarını GStreamer destekli biçimler arasında toplu olarak dönüştüren GNOME uygulaması.",
          "en": "A GNOME application for batch-converting audio files between GStreamer-supported formats."
        }
      },
      {
        "id": "kid3",
        "role": {
          "tr": "Ses dosyalarının üst verisini düzenleyin",
          "en": "Edit audio file metadata"
        }
      }
    ],
    "extras": [
      {
        "id": "losslesscut",
        "role": {
          "tr": "Uzun kayıtlardan hızlı bölüm kesmek için."
        }
      },
      {
        "id": "mumble",
        "role": {
          "tr": "Düşük gecikmeli ekip sesli görüşmeleri için."
        }
      },
      {
        "id": "veracrypt",
        "role": {
          "tr": "Yayınlanmamış bölüm arşivini şifrelemek için."
        }
      },
      {
        "id": "syncthing",
        "role": {
          "tr": "Merkezi bulut sunucusu olmadan cihazlar arasında uçtan uca şifreli dosya eşitleme aracı.",
          "en": "Decentralized, continuous peer-to-peer file synchronization with end-to-end encryption."
        }
      },
      {
        "id": "restic",
        "role": {
          "tr": "Şifreli, tekilleştirmeli ve artımlı yedekler oluşturan hızlı yedekleme aracı.",
          "en": "A fast, secure backup program with encryption, deduplication, and incremental snapshots."
        }
      },
      {
        "id": "mat2",
        "role": {
          "tr": "Belgelerden ve görsellerden gizli meta verileri temizleyen komut satırı aracı.",
          "en": "A command-line utility that strips metadata from documents, images, audio, and video files."
        }
      }
    ],
    "steps": [
      {
        "title": {
          "tr": "Bölüm formatı ve ekipman testi",
          "en": "Episode format and equipment test"
        },
        "text": {
          "tr": "Bölüm süresi, bölüm başlıkları, açılış/kapanış ve konuk akışını planlayın; mikrofon kazancını odadaki gürültü tabanına göre ayarlayın.",
          "en": "Plan episode length, segments, intro/outro, and guest flow; set microphone gain against the room noise floor."
        }
      },
      {
        "title": {
          "tr": "Ses seviyesi ve yedek kayıt",
          "en": "Audio levels and backup recording"
        },
        "text": {
          "tr": "Test kaydında tepe seviyesini -6 dB civarında tutun, ikinci bir kayıt cihazı veya OBS yedeği alın ve kayıt diskini kontrol edin.",
          "en": "Keep peaks around -6 dB in a test recording, run a second recorder or OBS backup, and check the recording disk."
        }
      },
      {
        "title": {
          "tr": "Uzaktan konuk bağlantısı",
          "en": "Remote guest connection"
        },
        "text": {
          "tr": "Konukla Jitsi veya güvenli bir kanal üzerinden bağlantı testi yapın; her iki tarafın yerel kayıt almasını ve kulaklık kullanmasını isteyin.",
          "en": "Test the connection with the guest over Jitsi or a secure channel; ask both sides to record locally and use headphones."
        }
      },
      {
        "title": {
          "tr": "Düzenleme ve ses iyileştirme",
          "en": "Editing and audio cleanup"
        },
        "text": {
          "tr": "Gürültü azaltma, EQ, kompresör ve loudness normalizasyonu uygulayın; gereksiz duraklamaları kesin ve bölümü -16 LUFS civarına getirin.",
          "en": "Apply noise reduction, EQ, compression, and loudness normalisation; cut dead air and bring the episode to around -16 LUFS."
        }
      },
      {
        "title": {
          "tr": "Yayın ve dağıtım",
          "en": "Publishing and distribution"
        },
        "text": {
          "tr": "MP3/Opus ve video çıktılarını hazırlayın, bölüm açıklaması ve bölüm işaretlerini ekleyin; platform yükleme ve RSS beslemesini doğrulayın.",
          "en": "Prepare MP3/Opus and video outputs, add show notes and chapters, and verify platform uploads and the RSS feed."
        }
      },
      {
        "title": {
          "tr": "İzin, telif ve arşiv",
          "en": "Consent, copyright, and archive"
        },
        "text": {
          "tr": "Konuk yayın iznini yazılı alın, kullanılan müzik lisanslarını kaydedin; ham kayıtları ve yayınlanan sürümü şifreli arşivde iki yerde saklayın.",
          "en": "Get written guest consent, record music licences, and keep raw recordings and published episodes in an encrypted archive in two places."
        }
      },
      {
        "title": {
          "tr": "Bölüm planı, soru listesi ve konuk brifingi hazırlayın",
          "en": "Prepare the episode plan, questions, and guest brief"
        },
        "text": {
          "tr": "Bölümün hedefini, zaman çizelgesini ve soru sırasını yazın; konuğa kayıt süresi, kullanılacak platform ve yayın tarihini önceden bildirin.",
          "en": "Write the episode goal, timeline, and question order; tell the guest the recording length, platform to be used, and release date in advance."
        }
      },
      {
        "title": {
          "tr": "Uzaktan kayıtta çift taraflı yerel kayıt alın",
          "en": "Capture double-ended local recordings for remote interviews"
        },
        "text": {
          "tr": "Her iki tarafta da yerel kayıt başlatın, görüşme bağlantısı için kulaklık kullanın ve kayıt sonrası ham dosyaları aynı ada/numarayla eşleştirin.",
          "en": "Start a local recording on both sides, use headphones for the call, and match raw files after recording with the same name/number."
        }
      },
      {
        "title": {
          "tr": "Gürültü azaltma, EQ ve loudness zincirini uygulayın",
          "en": "Apply noise reduction, EQ, and loudness chain"
        },
        "text": {
          "tr": "Kanal bazında gürültü profili çıkarıp hafif denoise uygulayın, 80-100 Hz altını temizleyen high-pass ve kontrollü kompresyon kullanın; hedef loudness'ı -16 LUFS olarak doğrulayın.",
          "en": "Capture a noise profile and apply light denoise per channel, use a high-pass filter below 80-100 Hz and controlled compression, and verify target loudness at -16 LUFS."
        }
      },
      {
        "title": {
          "tr": "Transkript, bölüm başlıkları ve gösteri notları hazırlayın",
          "en": "Create transcript, chapters, and show notes"
        },
        "text": {
          "tr": "Her bölüm için zaman damgalı başlıklar ve kısa gösteri notları hazırlayın; konuşulan adları ve bağlantıları kontrol edip erişilebilir bir transkript yayınlayın.",
          "en": "Prepare timestamped chapters and short show notes per episode; check names and links and publish an accessible transcript."
        }
      },
      {
        "title": {
          "tr": "RSS barındırma, dizin ve analitik gizliliğini yönetin",
          "en": "Manage RSS hosting, directories, and analytics privacy"
        },
        "text": {
          "tr": "Kendi barındırılan veya güvenilir bir podcast hostuna yükleyin, RSS'i doğrulayın ve dizinlere gönderin; izleyici takibi yapan analitikleri en aza indirin ve dinleyiciye bilgi verin.",
          "en": "Upload to self-hosted or reputable podcast hosting, validate the RSS feed, and publish to directories; minimise tracking analytics and inform listeners."
        }
      },
      {
        "title": {
          "tr": "Onay, müzik lisansı ve sponsor açıklamasını arşivleyin",
          "en": "Archive consent, music licences, and sponsorship disclosure"
        },
        "text": {
          "tr": "Konuk onay kaydını/ismini, kullanılan müzik ve efekt lisanslarını, sponsorluk anlaşması ve bölüm içi açıklama metnini bölüm klasöründe saklayın.",
          "en": "Store the guest consent record/name, licences for music and effects, sponsorship agreement, and in-episode disclosure text in the episode folder."
        }
      }
    ],
    "commands": [
      {
        "label": {
          "tr": "Ubuntu Studio",
          "en": "Ubuntu Studio"
        },
        "cmd": "sudo apt install audacity obs-studio ffmpeg kdenlive",
        "note": {
          "tr": "Kayıt, yayın ve kurgu araçları.",
          "en": "Recording, streaming, and editing tools."
        }
      },
      {
        "label": {
          "tr": "Ses normalizasyonu",
          "en": "Loudness normalisation"
        },
        "cmd": "ffmpeg -i bolum.wav -af loudnorm=I=-16:TP=-1.5:LRA=11 bolum.mp3",
        "note": {
          "tr": "Bölümü yayın standardına yaklaştırır.",
          "en": "Brings the episode close to broadcast loudness."
        }
      },
      {
        "label": {
          "tr": "Ses seviyesi",
          "en": "Audio levels"
        },
        "cmd": "ffmpeg -i bolum.wav -af volumedetect -f null -",
        "note": {
          "tr": "Ortalama ve tepe ses seviyesini ölçer.",
          "en": "Measures mean and peak audio levels."
        }
      },
      {
        "label": {
          "tr": "Tenacity — Flatpak",
          "en": "Tenacity — Flatpak"
        },
        "cmd": "flatpak install flathub org.tenacityaudio.Tenacity",
        "note": {
          "tr": "Tenacity için doğrulanmış kurulum komutu.",
          "en": "Verified install command for Tenacity."
        }
      },
      {
        "label": {
          "tr": "Sonic Visualiser — APT (Debian/Ubuntu)",
          "en": "Sonic Visualiser — APT (Debian/Ubuntu)"
        },
        "cmd": "sudo apt install sonic-visualiser",
        "note": {
          "tr": "Sonic Visualiser için doğrulanmış kurulum komutu.",
          "en": "Verified install command for Sonic Visualiser."
        }
      },
      {
        "label": {
          "tr": "Carla — APT (Debian/Ubuntu)",
          "en": "Carla — APT (Debian/Ubuntu)"
        },
        "cmd": "sudo apt install carla",
        "note": {
          "tr": "Carla için doğrulanmış kurulum komutu.",
          "en": "Verified install command for Carla."
        }
      }
    ],
    "checklist": {
      "tr": [
        "Mikrofon ve gürültü tabanı test edildi",
        "Yedek kayıt alındı",
        "Uzaktan konuk bağlantısı denendi",
        "Loudness ve temizlik uygulandı",
        "Konuk izni ve arşiv yedeği tamamlandı",
        "Bölüm planı, soru listesi ve konuk brifingi hazırlandı",
        "Uzaktan kayıtta her iki tarafta yerel kayıt alındı",
        "Gürültü azaltma, EQ ve -16 LUFS loudness doğrulandı",
        "Transkript, bölüm başlıkları ve gösteri notları yayınlandı",
        "Konuk onayı, müzik lisansı ve sponsor açıklaması arşivlendi"
      ],
      "en": [
        "Microphone and noise floor tested",
        "Backup recording captured",
        "Remote guest connection tested",
        "Loudness and cleanup applied",
        "Guest consent and archive backup completed",
        "Episode plan, question list, and guest brief prepared",
        "Local recording captured on both sides for remote interviews",
        "Noise reduction, EQ, and -16 LUFS loudness verified",
        "Transcript, chapters, and show notes published",
        "Guest consent, music licences, and sponsorship disclosure archived"
      ]
    },
    "pitfalls": {
      "tr": [
        "Kulaklık kullanmamak yankı ve geri besleme kaydına yol açar.",
        "Tek kayıt cihazına güvenmek teknik arızada bölümü kaybettirir.",
        "Yayın izni olmadan konuk sesini yayınlamak hukuki sorun doğurur.",
        "Kulaklık kullanmadan hoparlörle görüşme yapmak kayıtta yankı ve geri besleme oluşturur.",
        "Tek bir kayıt cihazına güvenip yedek kayıt almamak cihaz arızasında bölümü tamamen kaybettirir.",
        "Konuğun sesini ve içeriğini yayınlamadan önce yazılı onay almamak hukuki ve etik sorun doğurur."
      ],
      "en": [
        "Not using headphones causes echo and feedback in the recording.",
        "Relying on a single recorder loses the episode if it fails.",
        "Publishing a guest's voice without consent creates legal problems.",
        "Taking calls on speakers without headphones creates echo and feedback in the recording.",
        "Relying on a single recorder without a backup loses the episode entirely if the device fails.",
        "Publishing a guest's voice and content without written consent creates legal and ethical problems."
      ]
    },
    "articles": [
      "linux-desktop-audio-video-production",
      "game-recording-and-live-streaming-guide",
      "linux-hardware-drivers-troubleshooting",
      "opsec-and-digital-privacy-guide",
      "linux-backup-and-data-recovery",
      "self-hosted-email-server",
      "self-hosted-cloud-photos-nextcloud-immich",
      "open-source-licenses-guide",
      "linux-firewall-and-networking-basics",
      "software-supply-chain-security-provenance-guide"
    ],
    "categories": [
      "multimedia",
      "internet",
      "privacy",
      "system",
      "networking",
      "ai"
    ],
    "related": [
      "music",
      "youtuber",
      "writer",
      "gamer",
      "designer",
      "remote"
    ]
  }
]);
