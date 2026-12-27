window.LP = window.LP || {};

LP.data.addArticles([
{
    "id": "linux-game-console",
    "order": 21,
    "category": "gaming",
    "icon": "monitor",
    "tone": "teal",
    "published": "2026-12-26",
    "updated": "2026-12-26",
    "readingTime": 24,
    "level": {
      "tr": "Başlangıç",
      "en": "Beginner"
    },
    "title": {
      "tr": "Linux'u Oyun Konsoluna Çevir: Bazzite, ChimeraOS, Steam Game Mode ve EmuDeck Rehberi",
      "en": "Turn Linux into a Game Console: Bazzite, ChimeraOS, Steam Game Mode and EmuDeck Guide"
    },
    "summary": {
      "tr": "Eski bir masaüstü, mini PC veya el konsolunu koltukta oynanan gerçek bir oyun konsoluna dönüştürmek için eksiksiz rehber: Bazzite ve ChimeraOS kurulumu, Steam Game Mode, kontrolcü, EmuDeck ve RetroArch ile emülasyon, Moonlight/Sunshine yayını, bakım ve sorun giderme.",
      "en": "A complete guide to turning an old desktop, mini PC or handheld into a real couch game console: installing Bazzite and ChimeraOS, Steam Game Mode, controllers, emulation with EmuDeck and RetroArch, Moonlight/Sunshine streaming, maintenance and troubleshooting."
    },
    "highlights": {
      "tr": [
        "Bazzite, ChimeraOS, SteamOS ve emülasyon dağıtımlarının karşılaştırması",
        "USB hazırlama, kurulum, Steam Game Mode ve ilk oyun deneyimi",
        "EmuDeck, RetroArch, Steam ROM Manager ve yasal ROM yönetimi",
        "Kontrolcü, televizyon yayını, bakım ve sık sorunların çözümü"
      ],
      "en": [
        "Bazzite, ChimeraOS, SteamOS and emulation distros compared",
        "USB preparation, installation, Steam Game Mode and first-game experience",
        "EmuDeck, RetroArch, Steam ROM Manager and legal ROM management",
        "Controllers, TV streaming, maintenance and common fixes"
      ]
    },
    "tags": {
      "tr": [
        "Linux",
        "Oyun",
        "Bazzite",
        "ChimeraOS",
        "EmuDeck",
        "Konsol",
        "RetroArch"
      ],
      "en": [
        "Linux",
        "Gaming",
        "Bazzite",
        "ChimeraOS",
        "EmuDeck",
        "Console",
        "RetroArch"
      ]
    },
    "sections": [
      {
        "id": "why-console",
        "icon": "gamepad-2",
        "title": {
          "tr": "Neden Linux'u oyun konsoluna çevirelim?",
          "en": "Why turn Linux into a game console?"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "Kullanılmayan bir masaüstü, ucuz bir mini PC veya el konsolu, doğru yazılımla televizyona bağlanan gerçek bir oyun konsoluna dönüşebilir. Tek tuşla açılan Steam Game Mode, kontrolcüyle gezinme, büyük ekranda oyun ve emülasyon kütüphanesi; bütün bunlar ücretsiz ve açık kaynak tabanlı bir sistemde mümkün. Ayrıca cihaz sizin kontrolünüzde kalır: mağaza kilidi yok, reklam yok, istediğiniz emülatörü ve medya uygulamasını kurabilirsiniz.",
              "en": "An unused desktop, a cheap mini PC or a handheld can become a real TV-connected game console with the right software. Steam Game Mode that boots into a controller-friendly interface, big-screen gaming and an emulation library are all possible on a free, open-source-based system. The device stays under your control too: no store lock-in, no ads, and you can install the emulators and media apps you want."
            }
          },
          {
            "type": "table",
            "headers": {
              "tr": [
                "Cihaz",
                "Avantaj",
                "Dikkat"
              ],
              "en": [
                "Device",
                "Advantage",
                "Caveat"
              ]
            },
            "rows": {
              "tr": [
                [
                  "Eski masaüstü + ekran kartı",
                  "Evdeki parçayı değerlendirir; güçlü olabilir",
                  "Gürültü, elektrik tüketimi, boyut"
                ],
                [
                  "Mini PC (Ryzen/Intel)",
                  "Sessiz, küçük, düşük güç",
                  "Ağır AAA oyunlarda GPU sınırı; RAM/soğutma kontrolü"
                ],
                [
                  "El konsolu (Steam Deck, ROG Ally vb.)",
                  "Taşınabilir; TV'ye bağlanabilir",
                  "Bazı modellerde çift önyükleme ve sürücü uğraşı"
                ],
                [
                  "Raspberry Pi / ARM",
                  "Düşük güç, retro emülasyon ve medya",
                  "Modern PC oyunları ve Steam sınırlı"
                ]
              ],
              "en": [
                [
                  "Old desktop + GPU",
                  "Reuses existing parts; can be powerful",
                  "Noise, power draw, size"
                ],
                [
                  "Mini PC (Ryzen/Intel)",
                  "Quiet, small, low power",
                  "GPU limits on heavy AAA titles; check RAM/cooling"
                ],
                [
                  "Handheld (Steam Deck, ROG Ally, etc.)",
                  "Portable; can connect to a TV",
                  "Dual boot and drivers can be fiddly on some models"
                ],
                [
                  "Raspberry Pi / ARM",
                  "Low power, retro emulation and media",
                  "Modern PC games and Steam are limited"
                ]
              ]
            }
          },
          {
            "type": "callout",
            "tone": "info",
            "title": {
              "tr": "Konsol deneyimi masaüstünü silmek zorunda değil",
              "en": "A console experience does not have to erase the desktop"
            },
            "text": {
              "tr": "Bazzite'nin masaüstü sürümü hem normal masaüstü hem Steam Game Mode sunar. Yalnızca koltuktan oyun oynayacaksanız ChimeraOS gibi daha kapalı bir konsol deneyimi seçebilir, isterseniz ikisini çift önyüklemeyle yan yana kurabilirsiniz.",
              "en": "The desktop edition of Bazzite offers both a normal desktop and Steam Game Mode. If you only want couch gaming, choose a more appliance-like console experience such as ChimeraOS, or dual-boot both."
            }
          }
        ]
      },
      {
        "id": "choose-os",
        "icon": "layers",
        "title": {
          "tr": "Hangi sistem: Bazzite, ChimeraOS, SteamOS veya emülasyon dağıtımı?",
          "en": "Which system: Bazzite, ChimeraOS, SteamOS or an emulation distro?"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "Konsol için en yaygın seçenekler Bazzite ve ChimeraOS'tur. Bazzite, Fedora Atomik tabanlıdır; AMD, Intel ve NVIDIA kartlarda çalışır, masaüstü ve el konsolu görünümleri vardır ve sistem güncellemelerini atomik olarak geri alabilir. ChimeraOS ise doğrudan televizyona bağlanan, Steam Big Picture/Game Mode ile açılan daha yalın bir konsol sistemi sunar; öncelikle AMD ve Intel GPU'lara odaklanır. SteamOS resmî olarak Steam Deck ve Valve donanımıyla gelir; masaüstü PC'lere resmî genel kurulum imajı sınırlıdır.",
              "en": "The most common console choices are Bazzite and ChimeraOS. Bazzite is based on Fedora Atomic; it works on AMD, Intel and NVIDIA cards, offers desktop and handheld images, and can roll back system updates atomically. ChimeraOS provides a leaner console system that boots into Steam Big Picture/Game Mode on a TV and focuses primarily on AMD and Intel GPUs. SteamOS ships officially with Steam Deck and Valve hardware; official general-purpose PC installer images are limited."
            }
          },
          {
            "type": "table",
            "headers": {
              "tr": [
                "Sistem",
                "Taban",
                "Kimler için?",
                "Artı / eksi"
              ],
              "en": [
                "System",
                "Base",
                "Best for",
                "Pros / cons"
              ]
            },
            "rows": {
              "tr": [
                [
                  "Bazzite",
                  "Fedora Atomic",
                  "Hem masaüstü hem konsol; NVIDIA dahil",
                  "Geri alma, geniş donanım; Fedora öğrenme eğrisi"
                ],
                [
                  "ChimeraOS",
                  "Arch tabanlı",
                  "Sadece TV'ye bağlı oyun konsolu",
                  "Basit, kutudan konsol; sınırlı masaüstü, AMD/Intel odaklı"
                ],
                [
                  "SteamOS",
                  "Arch tabanlı",
                  "Steam Deck ve uyumlu el konsolları",
                  "Resmî destek; genel PC'lerde resmî kurulum sınırlı"
                ],
                [
                  "Batocera / Recalbox",
                  "Özel",
                  "Retro emülasyon ve medya kutusu",
                  "Emülasyon için harika; modern PC oyunları sınırlı"
                ],
                [
                  "Normal dağıtım + Steam",
                  "Herhangi biri",
                  "Masaüstünü de aktif kullanacaklar",
                  "Esnek; konsol deneyimi elle kurulur"
                ]
              ],
              "en": [
                [
                  "Bazzite",
                  "Fedora Atomic",
                  "Both desktop and console; includes NVIDIA",
                  "Rollbacks, broad hardware; Fedora learning curve"
                ],
                [
                  "ChimeraOS",
                  "Arch-based",
                  "Dedicated TV game console",
                  "Simple console out of the box; limited desktop, AMD/Intel focus"
                ],
                [
                  "SteamOS",
                  "Arch-based",
                  "Steam Deck and supported handhelds",
                  "Official support; general PC installer is limited"
                ],
                [
                  "Batocera / Recalbox",
                  "Custom",
                  "Retro emulation and media box",
                  "Great for emulation; limited modern PC games"
                ],
                [
                  "Regular distro + Steam",
                  "Any distro",
                  "People who also use a desktop",
                  "Flexible; console experience needs manual setup"
                ]
              ]
            }
          },
          {
            "type": "callout",
            "tone": "tip",
            "title": {
              "tr": "NVIDIA kartınız varsa Bazzite ile başlayın",
              "en": "If you have an NVIDIA card, start with Bazzite"
            },
            "text": {
              "tr": "ChimeraOS ve bazı konsol dağıtımları NVIDIA için sınırlı destek sunar. NVIDIA GPU'lu bir sistemde Bazzite'nin NVIDIA imajı daha az sürpriz çıkarır. AMD APU'lu mini PC'lerde iki sistem de genellikle iyi çalışır.",
              "en": "ChimeraOS and some console distros offer limited NVIDIA support. On a system with an NVIDIA GPU, Bazzite's NVIDIA image causes fewer surprises. On AMD APU mini PCs, both systems usually work well."
            }
          }
        ]
      },
      {
        "id": "hardware",
        "icon": "cpu",
        "title": {
          "tr": "Donanım seçimi ve hazırlık",
          "en": "Hardware choice and preparation"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "Bu kurulum için elinizdeki masaüstünü veya yeni bir mini PC'yi değerlendirebilirsiniz. Modern PC oyunları için giriş seviyesi bile olsa ayrı bir GPU ya da güçlü bir APU (örneğin Ryzen 6000/7000/8000 serisi) gerekir. Retro emülasyon için çok daha mütevazı donanım yeterlidir. Kurulumdan önce mevcut verilerinizi yedekleyin; sistem diski silinecektir.",
              "en": "You can use an existing desktop or a new mini PC. Modern PC games need a dedicated GPU or a strong APU (such as Ryzen 6000/7000/8000 series), even at entry level. Retro emulation needs far more modest hardware. Back up existing data before installation; the system disk will be erased."
            }
          },
          {
            "type": "checklist",
            "items": [
              {
                "tr": "Cihazda en az 8 GB RAM (tercihen 16 GB) ve 64 GB+ depolama var.",
                "en": "The device has at least 8 GB RAM (preferably 16 GB) and 64 GB+ storage."
              },
              {
                "tr": "Grafik birimi Bazzite/ChimeraOS tarafından destekleniyor (AMD/Intel/NVIDIA kontrol edildi).",
                "en": "The GPU is supported by Bazzite/ChimeraOS (AMD/Intel/NVIDIA checked)."
              },
              {
                "tr": "USB klavye/fare ve bir oyun kontrolcüsü hazır.",
                "en": "A USB keyboard/mouse and a game controller are ready."
              },
              {
                "tr": "Kurulum USB'si için 8 GB+ bellek ve önemli verilerin yedeği var.",
                "en": "There is an 8 GB+ USB drive for installation and a backup of important data."
              },
              {
                "tr": "Hedef diski ve varsa Windows çift önyükleme planını belirledim.",
                "en": "I identified the target disk and any Windows dual-boot plan."
              },
              {
                "tr": "Televizyon/monitör bağlantısı ve ses çıkışı (HDMI) hazır.",
                "en": "TV/monitor connection and audio output (HDMI) are ready."
              }
            ]
          },
          {
            "type": "p",
            "text": {
              "tr": "Kontrolcü seçimi deneyimi doğrudan etkiler. Xbox kablolu/kablosuz kolları, DualSense/DualShock 4, 8BitDo ve Switch Pro kolları Linux çekirdeğinde genellikle tanınır; bazı kablosuz modeller için ek sürücü veya Bluetooth ayarı gerekebilir. Steam Input çoğu oyunun kontrolcü desteğini kendiliğinden düzeltir.",
              "en": "Controller choice directly affects the experience. Wired/wireless Xbox controllers, DualSense/DualShock 4, 8BitDo and Switch Pro controllers are generally recognised by the Linux kernel; some wireless models may need an extra driver or Bluetooth configuration. Steam Input fixes controller support for most games automatically."
            }
          }
        ]
      },
      {
        "id": "install-bazzite",
        "icon": "download",
        "title": {
          "tr": "Bazzite kurulumu: USB'den konsola",
          "en": "Installing Bazzite: from USB to console"
        },
        "blocks": [
          {
            "type": "steps",
            "items": [
              {
                "tr": "Bazzite'nin resmî indirme sayfasından cihazınıza uygun imajı seçin: masaüstü veya el konsolu, AMD/Intel veya NVIDIA.",
                "en": "On Bazzite's official download page choose the image for your device: desktop or handheld, AMD/Intel or NVIDIA."
              },
              {
                "tr": "İndirdiğiniz ISO dosyasının SHA-256 özetini indirme sayfasındaki değerle karşılaştırın.",
                "en": "Compare the SHA-256 checksum of the downloaded ISO with the value on the download page."
              },
              {
                "tr": "ISO'yu Ventoy, balenaEtcher veya Fedora Media Writer ile USB'ye yazın; USB'deki veriler silinecek.",
                "en": "Write the ISO to a USB drive with Ventoy, balenaEtcher or Fedora Media Writer; USB data will be erased."
              },
              {
                "tr": "Cihazı USB'den başlatın, dil/klavye seçin ve disk bölümlemesini dikkatle seçin.",
                "en": "Boot from USB, choose language/keyboard and select disk partitioning carefully."
              },
              {
                "tr": "Kurulum tamamlanınca yeniden başlatın, Steam hesabınızda oturum açın ve ilk güncellemeleri alın.",
                "en": "When installation finishes, reboot, sign in to Steam and apply initial updates."
              }
            ]
          },
          {
            "type": "code",
            "label": {
              "tr": "ISO doğrulama ve USB yazma (Linux istemcide)",
              "en": "Verifying the ISO and writing USB (on a Linux client)"
            },
            "text": "# Verify the downloaded image before writing it to a USB drive\nsha256sum ~/Downloads/bazzite-*.iso\n\n# Write to /dev/sdX with dd (replace sdX; this ERASES the target USB)\nlsblk\nsudo dd if=~/Downloads/bazzite-*.iso of=/dev/sdX bs=4M status=progress conv=fsync\n\n# Or use a graphical writer such as Fedora Media Writer / balenaEtcher / Ventoy",
            "note": {
              "tr": "`dd` hedefini yanlış seçmek disk verisini geri dönüşü olmadan siler. `lsblk` çıktısından USB'nin adını doğrulayın; `of=/dev/sdX` yerine yanlışlıkla sistem diskini yazmayın.",
              "en": "`dd` with the wrong target erases disk data irreversibly. Confirm the USB device name from `lsblk`; never write to the system disk by mistake."
            }
          },
          {
            "type": "callout",
            "tone": "warn",
            "title": {
              "tr": "Kurulum öncesi BitLocker ve veri yedeği",
              "en": "BitLocker and data backups before installation"
            },
            "text": {
              "tr": "Windows kuracağınız diski küçültüp yanına Linux kuracaksanız BitLocker kurtarma anahtarınızı kaydedin ve disk bölümlerini yedekleyin. Yalnızca konsol kuracaksanız bile oyun kayıtları ve kişisel dosyalar başka bir diske kopyalanmış olmalı.",
              "en": "If you will shrink the Windows disk and install Linux alongside it, save your BitLocker recovery key and back up partitions. Even for a console-only build, copy game saves and personal files to another drive first."
            }
          }
        ]
      },
      {
        "id": "first-boot",
        "icon": "monitor",
        "title": {
          "tr": "İlk açılış, Steam Game Mode ve kontrolcü",
          "en": "First boot, Steam Game Mode and controller"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "İlk açılışta Bazzite sizi masaüstüne veya doğrudan Steam Game Mode'a alabilir. Masaüstünde güncellemeleri tamamlayın, Steam'e giriş yapın ve Ayarlar → Uyumluluk'tan Steam Play'i etkinleştirin. Game Mode'a geçtiğinizde arayüz tamamen kontrolcüyle kullanılabilir hale gelir; oyun kütüphanesi, mağaza ve ayarlar büyük ekran için düzenlenmiştir. Klavye/fare gerekirse masaüstüne dönmek için Steam menüsündeki 'Masaüstüne Geç' seçeneğini kullanın.",
              "en": "On first boot Bazzite may take you to the desktop or straight into Steam Game Mode. On the desktop, finish updates, sign in to Steam and enable Steam Play under Settings → Compatibility. In Game Mode the interface becomes fully controller-friendly; library, store and settings are arranged for a big screen. If you need keyboard/mouse, use 'Switch to Desktop' in the Steam menu to return to the desktop."
            }
          },
          {
            "type": "code",
            "label": {
              "tr": "Kontrolcü ve sistem durumunu doğrulama",
              "en": "Checking controller and system status"
            },
            "text": "# List connected input devices and test a controller\nlsusb\nsudo evtest\n\n# Bluetooth controller pairing (enter bluetoothctl, then run these)\nbluetoothctl\n# power on\n# agent on\n# default-agent\n# scan on\n# pair <MAC_ADDRESS>\n# trust <MAC_ADDRESS>\n# connect <MAC_ADDRESS>\n\n# Check GPU/driver and system information\nlspci -k | grep -EA3 'VGA|3D|Display'\nfastfetch 2>/dev/null || neofetch 2>/dev/null || true",
            "note": {
              "tr": "`evtest` ve `bluetoothctl` sırasıyla komut satırı araçlarıdır; `bluetoothctl` içindeki komutları etkileşimli olarak yazmanız gerekir. Kablosuz kontrolcü gecikmesi sorun olursa kablolu bağlantı veya 2.4 GHz alıcı daha kararlı olur.",
              "en": "`evtest` and `bluetoothctl` are command-line tools; commands inside `bluetoothctl` must be typed interactively. If wireless controller latency is a problem, a wired connection or 2.4 GHz dongle is more stable."
            }
          },
          {
            "type": "p",
            "text": {
              "tr": "Steam Game Mode'da oyun başına Proton sürümünü, çözünürlüğü, FSR ölçeklemesini ve kontrolcü düzenini ayarlayabilirsiniz. Game Mode'un kendi ekran görüntüsü/kayıt araçları ve performans katmanı (MangoHud) da bulunur. İlk oyunda büyük bir indirme yapmadan önce küçük bir ücretsiz oyun veya mevcut kütüphanenizden bir yapıtla sistemin sesini, kontrolcüsünü ve ağ bağlantısını test edin.",
              "en": "In Steam Game Mode you can configure per-game Proton version, resolution, FSR scaling and controller layout. Game Mode also has its own screenshot/recording tools and performance overlay (MangoHud). Before a large download, test audio, controller and networking with a small free game or an existing library title."
            }
          }
        ]
      },
      {
        "id": "chimeraos",
        "icon": "server",
        "title": {
          "tr": "ChimeraOS: yalnızca koltuk için daha yalın bir alternatif",
          "en": "ChimeraOS: a leaner couch-only alternative"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "ChimeraOS, açıldığında doğrudan Steam Game Mode'a giren ve masaüstünü arka planda bırakan bir konsol işletim sistemidir. Kurulumu Bazzite'e benzer: resmî ISO'yu USB'ye yazıp başlatın, diski seçin ve kurulumu tamamlayın. Güncellemeleri otomatik yönetir; bu yüzden cihazı bir konsol gibi kullanıp yazılımla uğraşmamak isteyenler için uygundur. Ancak dosya yöneticisi, tarayıcı veya ofis gibi masaüstü işleri ikincil plandadır ve NVIDIA desteği Bazzite kadar geniş değildir.",
              "en": "ChimeraOS is a console operating system that boots straight into Steam Game Mode and keeps the desktop in the background. Installation is similar to Bazzite: write the official ISO to USB, boot, choose the disk and finish setup. It manages updates automatically, making it suitable for people who want a console-like appliance without tinkering. However, desktop tasks such as file management, browsing or office work are secondary, and NVIDIA support is not as broad as Bazzite's."
            }
          },
          {
            "type": "table",
            "headers": {
              "tr": [
                "İhtiyaç",
                "Bazzite",
                "ChimeraOS"
              ],
              "en": [
                "Need",
                "Bazzite",
                "ChimeraOS"
              ]
            },
            "rows": {
              "tr": [
                [
                  "Masaüstüne de erişim",
                  "Evet, tam masaüstü",
                  "Sınırlı, konsol odaklı"
                ],
                [
                  "NVIDIA GPU",
                  "Resmî imajlarla desteklenir",
                  "Öncelikli değil; uyumluluğu kontrol edin"
                ],
                [
                  "Otomatik geri alma",
                  "Atomik güncelleme ve rollback",
                  "Sınırlı"
                ],
                [
                  "Kurulum kolaylığı",
                  "Grafik kurulum, seçenek bol",
                  "Daha yalın, hızlı konsol kurulumu"
                ]
              ],
              "en": [
                [
                  "Access to desktop",
                  "Yes, full desktop",
                  "Limited, console-focused"
                ],
                [
                  "NVIDIA GPU",
                  "Supported with official images",
                  "Not a priority; check compatibility"
                ],
                [
                  "Automatic rollback",
                  "Atomic updates and rollback",
                  "Limited"
                ],
                [
                  "Ease of installation",
                  "Graphical installer, many options",
                  "Leaner, faster console setup"
                ]
              ]
            }
          },
          {
            "type": "callout",
            "tone": "info",
            "title": {
              "tr": "İkisini denemek için ayrı USB kullanın",
              "en": "Use separate USBs to try both"
            },
            "text": {
              "tr": "Karar vermeden önce iki sistemi de canlı USB veya ayrı bir diske kurarak deneyebilirsiniz. Wi-Fi, ses, kontrolcü ve uyku modu sizin donanımınızda nasıl çalışıyorsa kararınızı buna göre verin.",
              "en": "Before deciding, try both systems from a live USB or a separate disk. Base your choice on how Wi-Fi, audio, controllers and suspend behave on your specific hardware."
            }
          }
        ]
      },
      {
        "id": "emulation-emudeck",
        "icon": "archive",
        "title": {
          "tr": "EmuDeck, RetroArch ve retro oyun kütüphanesi",
          "en": "EmuDeck, RetroArch and a retro game library"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "Linux konsolunun en güçlü yanlarından biri retro emülasyondur. EmuDeck, RetroArch çekirdeklerini, bağımsız emülatörleri, Steam ROM Manager'i ve kontrolcü profillerini tek bir kurulumda düzenler. Kurulumdan sonra oyunlarınızı Steam kütüphanesine kapak resimleriyle ekleyebilir, televizyondan kontrolcüyle açabilirsiniz. Emülatörler yasal olarak kendi kasetlerinizden/disc'lerinizden aldığınız yedeklerle kullanılmalıdır; internetten ROM indirmek birçok ülkede telif hakkı ihlalidir.",
              "en": "Retro emulation is one of the strongest sides of a Linux console. EmuDeck organises RetroArch cores, standalone emulators, Steam ROM Manager and controller profiles in one setup. After installation you can add your games to the Steam library with cover art and launch them with a controller from the TV. Emulators should legally be used with backups made from your own cartridges/discs; downloading ROMs from the internet is copyright infringement in many countries."
            }
          },
          {
            "type": "table",
            "headers": {
              "tr": [
                "Sistem / araç",
                "Ne sağlar?",
                "Not"
              ],
              "en": [
                "System / tool",
                "What it provides",
                "Note"
              ]
            },
            "rows": {
              "tr": [
                [
                  "RetroArch + libretro çekirdekleri",
                  "Tek arayüzde onlarca retro sistem",
                  "Çekirdek güncellemelerini takip edin"
                ],
                [
                  "EmuDeck",
                  "Kurulum, yapılandırma, Steam entegrasyonu",
                  "Hangi sistemlerin kurulacağını siz seçersiniz"
                ],
                [
                  "Steam ROM Manager",
                  "ROM'ları kapak resimleriyle Steam'e ekler",
                  "Yanlış eşleşmeleri elle düzeltin"
                ],
                [
                  "Bağımsız emülatörler",
                  "Dolphin, PCSX2, PPSSPP, MAME vb.",
                  "BIOS ve ayar gereksinimlerini kontrol edin"
                ]
              ],
              "en": [
                [
                  "RetroArch + libretro cores",
                  "Dozens of retro systems in one UI",
                  "Keep core updates under control"
                ],
                [
                  "EmuDeck",
                  "Install, configuration, Steam integration",
                  "You choose which systems to install"
                ],
                [
                  "Steam ROM Manager",
                  "Adds ROMs to Steam with artwork",
                  "Fix mismatches manually"
                ],
                [
                  "Standalone emulators",
                  "Dolphin, PCSX2, PPSSPP, MAME, etc.",
                  "Check BIOS and configuration requirements"
                ]
              ]
            }
          },
          {
            "type": "code",
            "label": {
              "tr": "EmuDeck kurulumu ve ROM klasörü",
              "en": "Installing EmuDeck and the ROM folder"
            },
            "text": "# Download EmuDeck from its official site and run the installer.\n# On Linux it can also be installed with the official AppImage/script from emudeck.com.\n# After installation, keep legally dumped ROMs in the EmuDeck folders:\n#   ~/Emulation/roms/<system>/\n#   ~/Emulation/bios/\n# Never download BIOS files from random sites; dump them from your own hardware.\n\n# Example: list the systems EmuDeck created\nls ~/Emulation/roms/ 2>/dev/null\n\n# Verify controller input before configuring emulator hotkeys\nsudo evtest",
            "note": {
              "tr": "ROM ve BIOS dosyaları için kaynak ve lisansı mutlaka doğrulayın. Switch, PS3 gibi daha yeni sistemlerde emülatörlerin yasal durumu ve güncelliği değişebilir; resmî proje belgelerini kontrol edin.",
              "en": "Always verify the source and licence of ROM and BIOS files. For newer systems such as Switch or PS3, the legal status and maintenance of emulators change; check official project documentation."
            }
          },
          {
            "type": "callout",
            "tone": "warn",
            "title": {
              "tr": "ROM sitelerinden gelen dosyalara güvenmeyin",
              "en": "Do not trust files from random ROM sites"
            },
            "text": {
              "tr": "Rastgele ROM siteleri zararlı yazılım veya bozuk imaj dağıtabilir. Kendi oyunlarınızdan yasal yolla çıkardığınız yedekleri kullanın; emülatör ve BIOS dosyalarını yalnızca resmî proje kaynaklarından indirin.",
              "en": "Random ROM sites can distribute malware or corrupted images. Use backups legally dumped from your own games; download emulators and BIOS files only from official project sources."
            }
          }
        ]
      },
      {
        "id": "controller-streaming",
        "icon": "gamepad-2",
        "title": {
          "tr": "Kontrolcü, televizyon ve yayın (Moonlight/Sunshine)",
          "en": "Controllers, TV and streaming (Moonlight/Sunshine)"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "Konsol deneyiminin olmazsa olmazı kontrolcüdür. Steam Input, Xbox, PlayStation, Switch Pro ve 8BitDo kollarını oyun başına eşleyebilir; bazı oyunlar için topluluk kontrolcü profillerini kullanabilirsiniz. Kablosuz bağlantıda Bluetooth menzili ve gecikme sorun olursa USB-C kablosu veya 2.4 GHz alıcı daha iyi sonuç verir. Televizyona bağlıyken sesin HDMI'dan çıktığından ve ekranın doğru yenileme hızında çalıştığından emin olun.",
              "en": "A controller is essential to the console experience. Steam Input can map Xbox, PlayStation, Switch Pro and 8BitDo pads per game, and community controller profiles exist for some titles. If Bluetooth range or latency is a problem, a USB-C cable or 2.4 GHz receiver works better. With a TV, confirm audio is going through HDMI and the display is running at the right refresh rate."
            }
          },
          {
            "type": "p",
            "text": {
              "tr": "Daha güçlü bir oyun bilgisayarınız varsa veya konsolda ağır oyunları başka bir makineden oynamak istiyorsanız Moonlight/Sunshine ikilisi işinize yarar. Sunshine, Windows veya Linux'taki oyun bilgisayarında yayın sunucusu olur; Moonlight ise konsolda istemci olarak çalışır. Böylece düşük güçlü mini PC'yi yalnızca 'ekran ve kontrolcü' olarak kullanabilirsiniz.",
              "en": "If you have a stronger gaming PC, or want to play heavy titles streamed from another machine, Moonlight/Sunshine is useful. Sunshine runs as the streaming host on a Windows or Linux gaming PC; Moonlight runs as the client on the console. This lets a low-power mini PC act purely as a screen and controller."
            }
          },
          {
            "type": "table",
            "headers": {
              "tr": [
                "İşlev",
                "Araç",
                "Not"
              ],
              "en": [
                "Function",
                "Tool",
                "Note"
              ]
            },
            "rows": {
              "tr": [
                [
                  "Kontrolcü eşleme",
                  "Steam Input",
                  "Oyun başına düzenleme ve topluluk profilleri"
                ],
                [
                  "Oyun yayını",
                  "Sunshine + Moonlight",
                  "Ana makinede yüksek bit hızı ve düşük gecikme ayarı"
                ],
                [
                  "Medya merkezi",
                  "Kodi / Jellyfin",
                  "Dizi/film ve müzik için TV arayüzü"
                ],
                [
                  "Ekran / uyku",
                  "HDMI-CEC, otomatik giriş",
                  "Destek donanıma bağlıdır; televizyon kumandasıyla uyandırma"
                ]
              ],
              "en": [
                [
                  "Controller mapping",
                  "Steam Input",
                  "Per-game layout and community profiles"
                ],
                [
                  "Game streaming",
                  "Sunshine + Moonlight",
                  "Tune bitrate and latency on the host"
                ],
                [
                  "Media centre",
                  "Kodi / Jellyfin",
                  "TV interface for shows, films and music"
                ],
                [
                  "Display / suspend",
                  "HDMI-CEC, auto-login",
                  "Hardware-dependent; wake with TV remote"
                ]
              ]
            }
          },
          {
            "type": "callout",
            "tone": "tip",
            "title": {
              "tr": "Konsolu yatarken açık bırakmayın",
              "en": "Do not leave the console running idle"
            },
            "text": {
              "tr": "Uyku modu, televizyon kapandığında sistemi uyutabilir veya enerji tasarrufu sağlar. Bazzite ve ChimeraOS'ta uyku/uyandırma davranışını kendi donanımınızda test edin; bazı Wi-Fi ve Bluetooth yongaları uykudan sonra yeniden bağlanmayabilir.",
              "en": "Suspend can put the system to sleep when the TV turns off or save energy. Test suspend/resume behaviour on your hardware with Bazzite and ChimeraOS; some Wi-Fi and Bluetooth chips may fail to reconnect after wake."
            }
          }
        ]
      },
      {
        "id": "media-family",
        "icon": "users",
        "title": {
          "tr": "Medya, aile kullanımı ve çocuk modu",
          "en": "Media, family use and kid mode"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "Linux konsolunuz aynı zamanda bir medya merkezi olabilir: Kodi ile yerel film/müzik arşivi, Jellyfin istemcisiyle ev sunucunuzdaki medya, Spotify yerine açık kaynak müzik oynatıcıları veya YouTube istemcileri kullanabilirsiniz. Çocuklar için ayrı Steam hesapları, ebeveyn denetimleri ve sınırlı oturumlar düşünebilirsiniz. Oyun kayıtlarınızı ve emülasyon arşivinizi düzenli olarak yedeklemek, aile bireylerinin yanlışlıkla silmesine karşı da koruma sağlar.",
              "en": "Your Linux console can also be a media centre: use Kodi for a local film/music library, a Jellyfin client for media on your home server, open-source music players instead of Spotify, or YouTube clients. For children, consider separate Steam accounts, parental controls and limited sessions. Backing up saves and your emulation archive regularly also protects against accidental deletion by family members."
            }
          },
          {
            "type": "links",
            "title": {
              "tr": "Ev sunucusu ve medya için ilgili rehber",
              "en": "Related guide for home servers and media"
            },
            "items": [
              {
                "href": "article.html?id=build-your-own-home-server",
                "external": false,
                "label": {
                  "tr": "Kendi ev sunucunu kur",
                  "en": "Build your own home server"
                },
                "text": {
                  "tr": "Jellyfin, Nextcloud ve yedekleme ile ev medya/oyun arşivi",
                  "en": "Jellyfin, Nextcloud and backups for a home media/game archive"
                }
              }
            ]
          },
          {
            "type": "callout",
            "tone": "warn",
            "title": {
              "tr": "Çocuk hesaplarında ödeme bilgisi bırakmayın",
              "en": "Do not leave payment details on child accounts"
            },
            "text": {
              "tr": "Steam hesabında kayıtlı kart veya cüzdan bakiyesi varsa çocukların yanlışlıkla oyun satın almasını engellemek için Steam Family/Parental Controls özelliklerini kullanın ve ekran süresi kurallarını konuşun.",
              "en": "If a Steam account has a saved card or wallet balance, use Steam Family/Parental Controls to prevent accidental purchases by children and agree on screen-time rules."
            }
          }
        ]
      },
      {
        "id": "maintenance",
        "icon": "activity",
        "title": {
          "tr": "Güncelleme, geri alma ve bakım",
          "en": "Updates, rollbacks and maintenance"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "Konsol cihazları uzun süre kapalı kalıp açıldığında güncelleme yığabilir. Bazzite'da sistem güncellemelerini düzenli aralıklarla yapın, büyük güncellemeden önce önemli kayıtları yedekleyin. Atomik sistemlerde sorun çıkarsa önceki sürüme dönmek mümkündür; ancak kişisel dosyalar, oyun kayıtları ve `/home` verileri geri alma kapsamında değildir. ChimeraOS da otomatik güncelleme yapar; konsolu asla güncelleme sırasında zorla kapatmayın.",
              "en": "Console devices may accumulate updates when left off for a long time. Apply system updates regularly on Bazzite and back up important saves before major updates. Atomic systems allow returning to a previous deployment if something breaks; personal files, saves and `/home` data are not restored by a rollback. ChimeraOS also updates automatically; never hard-power-off during an update."
            }
          },
          {
            "type": "list",
            "items": [
              {
                "tr": "Oyun kayıtlarını ve emülasyon ROM/BIOS arşivini harici diske veya ev sunucusuna yedekleyin.",
                "en": "Back up game saves and the emulation ROM/BIOS archive to an external drive or home server."
              },
              {
                "tr": "Depolama alanı dolduğunda shader önbelleğini ve eski oyun kurulumlarını temizleyin.",
                "en": "When storage fills up, clear shader caches and remove old game installs."
              },
              {
                "tr": "Cihazın havalandırmasını tozdan temizleyin; sıcaklık ve fan sesini izleyin.",
                "en": "Clean dust from the vents; monitor temperatures and fan noise."
              },
              {
                "tr": "Büyük güncellemelerden sonra kontrolcü, ses ve Wi-Fi'yi kontrol edin.",
                "en": "After major updates, check controller, audio and Wi-Fi."
              },
              {
                "tr": "Disk şifrelemesi gerekiyorsa kurulum sırasında etkinleştirin; sonradan taşınan veriler şifresiz kalabilir.",
                "en": "If disk encryption is required, enable it during installation; data copied later may remain unencrypted."
              }
            ]
          }
        ]
      },
      {
        "id": "troubleshooting",
        "icon": "bug",
        "title": {
          "tr": "Sık sorunlar ve çözümleri",
          "en": "Common problems and fixes"
        },
        "blocks": [
          {
            "type": "table",
            "headers": {
              "tr": [
                "Sorun",
                "Olası neden",
                "Çözüm"
              ],
              "en": [
                "Problem",
                "Likely cause",
                "Fix"
              ]
            },
            "rows": {
              "tr": [
                [
                  "Siyah ekran / görüntü yok",
                  "Yanlış GPU imajı, çözünürlük veya HDMI",
                  "Uygun imajı kontrol edin, televizyon girişini ve kabloyu değiştirin"
                ],
                [
                  "Ses gelmiyor",
                  "Ses çıkışı yanlış cihazda",
                  "Ayarlar → Ses'ten HDMI/DisplayPort çıkışını seçin"
                ],
                [
                  "Kontrolcü çalışmıyor",
                  "Bluetooth eşleşmesi veya Steam Input kapalı",
                  "Kablolu bağlayın, `evtest` ile doğrulayın, Steam Input'u açın"
                ],
                [
                  "Wi-Fi bağlanmıyor",
                  "Sürücü/firmware veya uyku sonrası sorun",
                  "Kablolu Ethernet deneyin, güncelleme ve uyku ayarını kontrol edin"
                ],
                [
                  "Emülatör BIOS hatası",
                  "Eksik veya yanlış BIOS",
                  "Kendi cihazınızdan yasal BIOS dump'ı alın"
                ],
                [
                  "Oyun düşük FPS",
                  "Çözünürlük/FSR, sürücü, güç modu",
                  "Çözünürlüğü düşürün, FSR açın, güncellemeleri yükleyin"
                ]
              ],
              "en": [
                [
                  "Black screen / no display",
                  "Wrong GPU image, resolution or HDMI",
                  "Check the correct image, TV input and cable"
                ],
                [
                  "No audio",
                  "Output routed to wrong device",
                  "Select HDMI/DisplayPort output in Settings → Sound"
                ],
                [
                  "Controller not working",
                  "Bluetooth pairing or Steam Input off",
                  "Connect by cable, verify with `evtest`, enable Steam Input"
                ],
                [
                  "Wi-Fi will not connect",
                  "Driver/firmware or post-suspend issue",
                  "Try wired Ethernet, check updates and suspend settings"
                ],
                [
                  "Emulator BIOS error",
                  "Missing or wrong BIOS",
                  "Use a legal BIOS dump from your own device"
                ],
                [
                  "Low FPS in games",
                  "Resolution/FSR, driver, power mode",
                  "Lower resolution, enable FSR, install updates"
                ]
              ]
            }
          },
          {
            "type": "callout",
            "tone": "warn",
            "title": {
              "tr": "Anti-cheat oyunları konsolda da çalışmaz",
              "en": "Anti-cheat games do not work on the console either"
            },
            "text": {
              "tr": "Bazzite veya ChimeraOS kurmak kernel anti-cheatli oyunların Linux desteğini sihirli biçimde açmaz. Hangi oyunların çalıştığını öğrenmek için Windows oyunları rehberimizdeki ProtonDB ve anti-cheat bölümlerine bakın.",
              "en": "Installing Bazzite or ChimeraOS does not magically enable Linux support for kernel anti-cheat games. See the ProtonDB and anti-cheat sections in our Windows games guide to learn which titles work."
            }
          }
        ]
      },
      {
        "id": "checklist",
        "icon": "list",
        "title": {
          "tr": "Konsol kurulum kontrol listesi",
          "en": "Console setup checklist"
        },
        "blocks": [
          {
            "type": "checklist",
            "items": [
              {
                "tr": "Cihazın GPU'suna uygun Bazzite/ChimeraOS imajını seçtim ve ISO özetini doğruladım.",
                "en": "I chose the Bazzite/ChimeraOS image matching my GPU and verified the ISO checksum."
              },
              {
                "tr": "Verileri yedekledim, gerekirse Windows için BitLocker kurtarma anahtarını kaydettim.",
                "en": "I backed up data and saved the BitLocker recovery key for Windows if needed."
              },
              {
                "tr": "Kurulumdan sonra güncellemeleri yaptım ve Steam Game Mode'a giriş yaptım.",
                "en": "I applied updates after installation and signed in to Steam Game Mode."
              },
              {
                "tr": "Kontrolcüyü test ettim; ses ve Wi-Fi/Ethernet çalışıyor.",
                "en": "I tested the controller; audio and Wi-Fi/Ethernet work."
              },
              {
                "tr": "İlk oyunu Proton ile çalıştırdım ve performansı kontrol ettim.",
                "en": "I launched a first game with Proton and checked performance."
              },
              {
                "tr": "EmuDeck kurulumunu yaptım ve yalnızca yasal ROM/BIOS kaynakları kullandım.",
                "en": "I installed EmuDeck and used only legal ROM/BIOS sources."
              },
              {
                "tr": "Oyun kayıtları ve ROM arşivi için yedekleme düzeni kurdum.",
                "en": "I set up backups for game saves and the ROM archive."
              },
              {
                "tr": "Uyku/uyandırma, HDMI ses ve aile kullanımı ayarlarını test ettim.",
                "en": "I tested suspend/resume, HDMI audio and family-use settings."
              }
            ]
          },
          {
            "type": "links",
            "title": {
              "tr": "İlgili rehberler",
              "en": "Related guides"
            },
            "items": [
              {
                "href": "article.html?id=windows-games-on-linux",
                "external": false,
                "label": {
                  "tr": "Windows oyunlarını Linux'ta oynamak",
                  "en": "Playing Windows games on Linux"
                },
                "text": {
                  "tr": "Hangi oyun çalışır, hangisi kabus olur?",
                  "en": "Which games work and which are a nightmare?"
                }
              },
              {
                "href": "article.html?id=linux-gaming-guide",
                "external": false,
                "label": {
                  "tr": "Linux oyun rehberi",
                  "en": "Linux gaming guide"
                },
                "text": {
                  "tr": "Steam, Proton, Lutris ve performans araçlarının ayrıntısı",
                  "en": "Detailed Steam, Proton, Lutris and performance tools"
                }
              }
            ]
          }
        ]
      },
      {
        "id": "video-resources",
        "icon": "clapperboard",
        "title": {
          "tr": "Videolu kaynaklar ve rehberler",
          "en": "Video sources and guides"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "Yazılı adımları görsel olarak takip etmek isterseniz aşağıdaki iki videoyu kullanabilirsiniz. İlk video İngilizce olarak eski bir mini ofis PC'sini Bazzite ile oyun konsoluna çevirmeyi gösterir; ikinci video Türkçe olarak Bazzite Linux'u oyun konsolu olarak kurmayı anlatır.",
              "en": "Use the two videos below to follow the written steps visually. The first shows turning a small office PC into a Bazzite game console in English; the second explains setting up Bazzite Linux as a game console in Turkish."
            }
          },
          {
            "type": "videos",
            "items": [
              {
                "id": "1fBl8c6DLx4",
                "url": "https://www.youtube.com/watch?v=1fBl8c6DLx4",
                "title": {
                  "tr": "Let’s Build a Bazzite Box! - Turn a Mini Office PC Into a Game Console",
                  "en": "Let’s Build a Bazzite Box! - Turn a Mini Office PC Into a Game Console"
                },
                "source": {
                  "tr": "Pixels & Polymer (İngilizce)",
                  "en": "Pixels & Polymer (English)"
                },
                "description": {
                  "tr": "Mini bir ofis bilgisayarını Bazzite ve oyun bileşenleriyle konsola dönüştürme sürecini gösterir.",
                  "en": "Shows turning a small office PC into a console with Bazzite and gaming components."
                }
              },
              {
                "id": "r9uMKX4l2Sc",
                "url": "https://www.youtube.com/watch?v=r9uMKX4l2Sc",
                "title": {
                  "tr": "Yeni Oyun Konsolum 0 Lira - Bazzite Linux",
                  "en": "Yeni Oyun Konsolum 0 Lira - Bazzite Linux"
                },
                "source": {
                  "tr": "Yusuf İpek (Türkçe)",
                  "en": "Yusuf İpek (Turkish)"
                },
                "description": {
                  "tr": "Türkçe olarak Bazzite Linux'u oyun konsolu deneyimine dönüştürmeyi anlatır.",
                  "en": "Explains turning Bazzite Linux into a game console experience in Turkish."
                }
              }
            ]
          },
          {
            "type": "videos",
            "title": {
              "tr": "Ek videolar",
              "en": "Extra videos"
            },
            "text": {
              "tr": "İki ek kaynak: ilki İngilizce olarak EmuDeck ile emülasyon kurulumunu kapsamlı biçimde gösterir; ikincisi Türkçe olarak Steam Deck üzerinde EmuDeck kurulum rehberini sunar.",
              "en": "Two extras: the first is a detailed English guide to emulation setup with EmuDeck; the second is a Turkish EmuDeck installation guide on Steam Deck."
            },
            "items": [
              {
                "id": "89-LRCob6H8",
                "url": "https://www.youtube.com/watch?v=89-LRCob6H8",
                "title": {
                  "tr": "Steam Deck Emulation Guide [EmuDeck 2025]",
                  "en": "Steam Deck Emulation Guide [EmuDeck 2025]"
                },
                "source": {
                  "tr": "Retro Game Corps (İngilizce)",
                  "en": "Retro Game Corps (English)"
                },
                "description": {
                  "tr": "EmuDeck, RetroArch ve emülatör yapılandırmasını kapsamlı biçimde gösterir.",
                  "en": "A comprehensive walkthrough of EmuDeck, RetroArch and emulator configuration."
                }
              },
              {
                "id": "VFK66QerwC0",
                "url": "https://www.youtube.com/watch?v=VFK66QerwC0",
                "title": {
                  "tr": "Steam Deck EmuDeck Kurulum Rehberi",
                  "en": "Steam Deck EmuDeck Kurulum Rehberi"
                },
                "source": {
                  "tr": "Babürler (Türkçe)",
                  "en": "Babürler (Turkish)"
                },
                "description": {
                  "tr": "Türkçe olarak EmuDeck kurulumunu ve temel ayarlarını anlatır.",
                  "en": "Explains EmuDeck installation and basic settings in Turkish."
                }
              }
            ]
          }
        ]
      },
      {
        "id": "additional-resources",
        "icon": "link",
        "title": {
          "tr": "Ek kaynaklar ve güvenilir bağlantılar",
          "en": "Additional resources and trusted links"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "Kurulum imajlarını, emülatör belgelerini ve oyun yayını araçlarını resmî kaynaklardan doğrulamak için aşağıdaki sekiz güvenilir bağlantıyı kullanabilirsiniz. İndirdiğiniz her ISO'nun özetini ve kaynağını kontrol edin.",
              "en": "Use the eight trusted sources below to verify installation images, emulator documentation and game streaming tools from official sources. Check the checksum and origin of every ISO you download."
            }
          },
          {
            "type": "links",
            "items": [
              {
                "href": "https://docs.bazzite.gg/",
                "external": true,
                "label": "Bazzite Documentation",
                "text": {
                  "tr": "Bazzite kurulumu, donanım desteği ve güncelleme/geri alma belgeleri.",
                  "en": "Bazzite installation, hardware support and update/rollback documentation."
                }
              },
              {
                "href": "https://chimeraos.org/",
                "external": true,
                "label": "ChimeraOS",
                "text": {
                  "tr": "Konsol odaklı ChimeraOS projesinin resmî sitesi ve indirme kaynağı.",
                  "en": "Official site and download source for the console-focused ChimeraOS project."
                }
              },
              {
                "href": "https://www.emudeck.com/",
                "external": true,
                "label": "EmuDeck",
                "text": {
                  "tr": "EmuDeck kurulumu, desteklenen sistemler ve yapılandırma rehberleri.",
                  "en": "EmuDeck installation, supported systems and configuration guides."
                }
              },
              {
                "href": "https://www.retroarch.com/",
                "external": true,
                "label": "RetroArch",
                "text": {
                  "tr": "RetroArch emülasyon arayüzünün resmî sitesi.",
                  "en": "Official site of the RetroArch emulation front-end."
                }
              },
              {
                "href": "https://docs.libretro.com/",
                "external": true,
                "label": "libretro Documentation",
                "text": {
                  "tr": "RetroArch çekirdekleri ve emülasyon ayarları için resmî belgeler.",
                  "en": "Official documentation for RetroArch cores and emulation settings."
                }
              },
              {
                "href": "https://moonlight-stream.org/",
                "external": true,
                "label": "Moonlight Game Streaming",
                "text": {
                  "tr": "Oyun bilgisayarınızdan televizyona düşük gecikmeli yayın istemcisi.",
                  "en": "Low-latency streaming client from your gaming PC to the TV."
                }
              },
              {
                "href": "https://app.lizardbyte.dev/Sunshine/",
                "external": true,
                "label": "Sunshine",
                "text": {
                  "tr": "Moonlight için açık kaynak oyun yayın sunucusu.",
                  "en": "Open-source game streaming host for Moonlight."
                }
              },
              {
                "href": "https://github.com/ValveSoftware/gamescope",
                "external": true,
                "label": "Gamescope (GitHub)",
                "text": {
                  "tr": "Steam Game Mode'un bileşeni olan mikro besteci ve oyun penceresi aracı.",
                  "en": "Micro-compositor and gaming window tool that powers Steam Game Mode."
                }
              }
            ]
          }
        ]
      }
    ]
  }
]);
