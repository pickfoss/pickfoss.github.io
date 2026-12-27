window.LP = window.LP || {};

LP.data.addArticles([
{
    "id": "revive-old-laptop-linux-guide",
    "category": "install-hardware",
    "order": 4,
    "icon": "monitor",
    "tone": "amber",
    "published": "2026-12-26",
    "updated": "2026-12-26",
    "readingTime": 16,
    "level": {
      "tr": "Başlangıç",
      "en": "Beginner"
    },
    "title": {
      "tr": "Eski Laptopunu Canlandır: Hafif Linux Dağıtımları, Yükseltme ve Kurulum Rehberi",
      "en": "Revive Your Old Laptop: Lightweight Linux Distros, Upgrades and Installation Guide"
    },
    "summary": {
      "tr": "Çekmecede bekleyen eski dizüstü bilgisayarınızı güvenli ve kullanışlı bir makineye dönüştürmek için pratik bir yol haritası: donanımı değerlendirme, SSD ve RAM yükseltmesi, sitedeki hafif dağıtımlar arasından seçim, canlı USB testi, kurulum ve hızlandırma ayarları.",
      "en": "A practical roadmap to turn the old laptop in your drawer into a safe, useful machine: assessing the hardware, SSD and RAM upgrades, choosing among the site's lightweight distros, live USB testing, installation, and speed tweaks."
    },
    "highlights": {
      "tr": [
        "Donanımı ücretsiz komutlarla değerlendirme ve yükseltme maliyeti karşılaştırması",
        "Sitedeki dağıtım kataloğuna bağlı hafif dağıtım seçim tablosu",
        "Canlı USB testi, 32-bit/legacy önyükleme ve kurulum sonrası hızlandırma",
        "Eski Mac, Chromebook ve 32-bit cihazlar için özel notlar"
      ],
      "en": [
        "Assessing hardware with free commands and comparing upgrade costs",
        "A lightweight distro selection table linked to the site's catalogue",
        "Live USB testing, 32-bit/legacy boot, and post-install speed tweaks",
        "Special notes for old Macs, Chromebooks, and 32-bit machines"
      ]
    },
    "tags": {
      "tr": [
        "Linux",
        "Eski Laptop",
        "Hafif Dağıtımlar",
        "SSD",
        "RAM",
        "XFCE",
        "Geri Dönüşüm"
      ],
      "en": [
        "Linux",
        "Old Laptop",
        "Lightweight Distros",
        "SSD",
        "RAM",
        "XFCE",
        "Upcycling"
      ]
    },
    "sections": [
      {
        "id": "why-revive",
        "icon": "monitor",
        "title": {
          "tr": "Neden eski bir laptopu canlandırmalısınız?",
          "en": "Why should you revive an old laptop?"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "Yedi-sekiz yaşındaki bir dizüstü bilgisayarın çoğu zaman tek sorunu işletim sisteminin şişmesi ve mekanik diskin yavaşlığıdır. Hafif bir Linux dağıtımı, küçük bir SSD ve yeterli RAM ile bu cihazlar web, ofis, e-posta, not alma ve medya oynatma gibi işleri rahatça yapabilir. Üstelik e-atığı azaltır, yeni cihaz maliyetinden kurtarır ve özgür yazılım öğrenmek için düşük riskli bir deneme alanı sunar. Ancak her eski cihaz kurtarılamaz: kırık ekran, arızalı anakart veya güvenlik güncellemesi almayan donanım sınırları belirler.",
              "en": "Most seven- or eight-year-old laptops suffer mainly from a bloated operating system and a slow mechanical disk. A lightweight Linux distribution, a small SSD, and enough RAM can let these machines handle web, office, email, note-taking, and media playback comfortably. It also reduces e-waste, avoids the cost of a new device, and provides a low-risk playground for learning free software. Not every old machine can be saved, though: a broken screen, faulty mainboard, or hardware without security updates sets the limits."
            }
          },
          {
            "type": "table",
            "headers": {
              "tr": [
                "Kullanım",
                "Eski laptopta beklenti",
                "Not"
              ],
              "en": [
                "Use",
                "Expectation on an old laptop",
                "Note"
              ]
            },
            "rows": {
              "tr": [
                [
                  "Web, e-posta, ofis",
                  "Genellikle akıcı çalışır.",
                  "Tarayıcıda çok sekme açmak RAM sınırına takılır."
                ],
                [
                  "Video izleme",
                  "720p/1080p yerel videolar sorunsuz; modern DRM'li platformlar ağır olabilir.",
                  "Donanım hızlandırma sürücülerini kontrol edin."
                ],
                [
                  "Kod, terminal, not",
                  "Çok uygun; hafif editörler ve terminal yeterlidir.",
                  "Ağır IDE ve sanal makineler RAM ister."
                ],
                [
                  "Oyun",
                  "Yalnızca eski veya hafif oyunlar.",
                  "Linux oyun rehberindeki Proton araçları sınırlı donanımda yavaş kalır."
                ],
                [
                  "Pil ve taşınabilirlik",
                  "Ömrünü doldurmuş pil hızlı biter.",
                  "Yeni pil fiyatı cihazın değerini geçebilir."
                ]
              ],
              "en": [
                [
                  "Web, email, office",
                  "Usually runs smoothly.",
                  "Many browser tabs hit the RAM limit."
                ],
                [
                  "Video playback",
                  "Local 720p/1080p video is fine; modern DRM platforms may be heavy.",
                  "Check hardware-acceleration drivers."
                ],
                [
                  "Code, terminal, notes",
                  "A great fit; lightweight editors and a terminal are enough.",
                  "Heavy IDEs and virtual machines need RAM."
                ],
                [
                  "Gaming",
                  "Only old or lightweight games.",
                  "Proton tools from the Linux gaming guide are slow on limited hardware."
                ],
                [
                  "Battery and portability",
                  "An aged battery drains quickly.",
                  "A new battery may cost more than the laptop is worth."
                ]
              ]
            }
          },
          {
            "type": "callout",
            "tone": "warn",
            "title": {
              "tr": "Güvenlik ömrü dolmuş cihazı bankacılık için kullanmayın",
              "en": "Do not use an end-of-life device for banking"
            },
            "text": {
              "tr": "Üretici desteği bitmiş bir cihazda Linux çalışsa bile bazı donanım güvenlik açıkları (eski Wi-Fi kartı, Bluetooth yongası, güncellenmeyen firmware) yamalanamaz. Bu laptopu ikincil cihaz, not alma, medya veya çocuklar için kullanmak daha güvenlidir. Bankacılık, e-Devlet ve iş hesapları için güncel destekli ana cihazınızı kullanın.",
              "en": "Even if Linux runs on a device whose vendor support has ended, some hardware security issues (old Wi-Fi cards, Bluetooth chips, unpatched firmware) cannot be fixed. Use that laptop as a secondary device for notes, media, or children. Keep banking, government, and work accounts on your current, supported main device."
            }
          }
        ]
      },
      {
        "id": "assess-hardware",
        "icon": "cpu",
        "title": {
          "tr": "Donanımı değerlendirme: ne var, ne yükseltilebilir?",
          "en": "Assessing hardware: what is there and what can be upgraded?"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "Kuruluma başlamadan önce cihazın gerçek sınırlarını öğrenmek için ücretsiz araçlar yeterlidir. Windows'ta Görev Yöneticisi ve sistem bilgisi, Linux'ta ise birkaç terminal komutu işlemci, RAM, disk, ana kart ve pil bilgisini verir. Bu bilgiler hangi dağıtımı ve masaüstünü seçeceğinizi belirler: 4 GB RAM varsa XFCE/LXQt, 2 GB veya altındaysa daha da hafif bir ortam ya da hafif bir dağıtım gerekir.",
              "en": "Free tools are enough to learn the machine's real limits before installation. On Windows, Task Manager and system information; on Linux, a few terminal commands reveal the CPU, RAM, disk, mainboard, and battery. This decides which distribution and desktop you choose: with 4 GB of RAM pick XFCE/LXQt, and with 2 GB or less you need an even lighter environment or a lightweight distro."
            }
          },
          {
            "type": "code",
            "label": {
              "tr": "Donanım bilgisi toplama komutları (Linux)",
              "en": "Commands to collect hardware information (Linux)"
            },
            "text": "# CPU model, cores, and architecture\nlscpu | grep -E \"Model name|CPU\\(s\\)|Architecture\"\n\n# RAM size and current usage\nfree -h\n\n# Storage devices, model, and size\nlsblk -o NAME,MODEL,SIZE,ROTA\n\n# Battery health (if a battery is detected)\nupower -i $(upower -e | grep battery) | grep -E \"state|percentage|capacity\"\n\n# Wi-Fi and graphics hardware\nlspci | grep -E \"Network|VGA|3D\"",
            "note": {
              "tr": "`lsblk` çıktısındaki `ROTA` değeri `1` ise disk mekanik HDD'dir; `0` ise SSD'dir. Windows'ta aynı bilgilere `msinfo32`, Görev Yöneticisi → Performans ve `wmic`/PowerShell komutlarıyla ulaşabilirsiniz.",
              "en": "In `lsblk` output, `ROTA` value `1` means a mechanical HDD and `0` means an SSD. On Windows you can reach the same information with `msinfo32`, Task Manager → Performance, and PowerShell commands."
            }
          },
          {
            "type": "table",
            "headers": {
              "tr": [
                "Yükseltme",
                "Nasıl anlaşılır?",
                "Etkisi ve maliyeti"
              ],
              "en": [
                "Upgrade",
                "How to check",
                "Impact and cost"
              ]
            },
            "rows": {
              "tr": [
                [
                  "HDD → SSD",
                  "`lsblk` ve cihazın SATA/mSATA/M.2 yuvası; model kılavuzu.",
                  "En büyük hız artışı. Küçük SATA SSD ucuzdur; klonlama veya temiz kurulum gerekir."
                ],
                [
                  "RAM artırma",
                  "Yuva sayısı ve DDR tipi; `dmidecode -t memory` (root).",
                  "Tarayıcı ve çoklu görev için belirgin rahatlama. Lehimli RAM yükseltilemez."
                ],
                [
                  "Pil değişimi",
                  "`upower` veya üretici aracı; şişmiş pil var mı?",
                  "Taşınabilirlik için gerekli; yan sanayi piller riskli olabilir."
                ],
                [
                  "Fan ve termal macun",
                  "Aşırı ısınma, yüksek fan sesi, tozlanma.",
                  "Ucuz ve etkili; dikkatli yapılmazsa vida veya soket zarar görür."
                ],
                [
                  "Wi-Fi kartı / RAM / SSD uyumu",
                  "Cihaz servis kılavuzu ve parça numarası.",
                  "Bios whitelist'i olan eski cihazlarda uyumsuz kart çalışmayabilir."
                ]
              ],
              "en": [
                [
                  "HDD → SSD",
                  "`lsblk` and the device's SATA/mSATA/M.2 slot; model manual.",
                  "The biggest speed boost. A small SATA SSD is cheap; cloning or a clean install is needed."
                ],
                [
                  "Adding RAM",
                  "Slot count and DDR type; `dmidecode -t memory` (root).",
                  "Noticeable relief for browser and multitasking. Soldered RAM cannot be upgraded."
                ],
                [
                  "Battery replacement",
                  "`upower` or the vendor tool; is the battery swollen?",
                  "Needed for portability; third-party batteries can be risky."
                ],
                [
                  "Fan and thermal paste",
                  "Overheating, loud fan, dust buildup.",
                  "Cheap and effective; careless work can damage screws or sockets."
                ],
                [
                  "Wi-Fi card / RAM / SSD compatibility",
                  "Service manual and part number.",
                  "Old devices with a BIOS whitelist may reject incompatible cards."
                ]
              ]
            }
          },
          {
            "type": "checklist",
            "items": [
              {
                "tr": "Cihazın modelini ve servis kılavuzunu internette buldum; RAM ve disk yuvasını öğrendim.",
                "en": "I found the model and service manual online and checked the RAM and disk slots."
              },
              {
                "tr": "Diskin sağlığını kontrol ettim (`smartctl -a /dev/sdX`); bozuk sektör varsa önce disk değişmeli.",
                "en": "I checked disk health (`smartctl -a /dev/sdX`); if there are bad sectors, the disk must be replaced first."
              },
              {
                "tr": "Pil şişmiş, çatlamış veya aşırı ısınıyorsa cihazı açmadan önce güvenli bir yerde değerlendirin.",
                "en": "If the battery is swollen, cracked, or overheating, handle it safely before opening the laptop."
              },
              {
                "tr": "Yükseltme bütçesi yeni bir giriş seviyesi cihazın yarısını geçiyorsa ikinci el değerlendirmeyi düşünün.",
                "en": "If the upgrade budget exceeds half the price of a new entry-level device, consider a used replacement."
              }
            ]
          }
        ]
      },
      {
        "id": "choose-distro",
        "icon": "layers",
        "title": {
          "tr": "Hafif dağıtım seçimi: sitedeki katalogdan karşılaştırma",
          "en": "Choosing a lightweight distro: a comparison from the site's catalogue"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "Eski laptoplar için en iyi dağıtım, donanımınıza ve deneyiminize göre değişir. 4 GB RAM'li bir makinede Linux Mint Xfce veya Xubuntu rahat çalışırken, 2 GB RAM'li çok eski bir cihazda antiX, Puppy Linux veya hafif bir pencere yöneticisiyle kurulmuş Debian daha mantıklıdır. Sitedeki dağıtım kataloğunda her dağıtımın tabanı, paket yöneticisi, masaüstü ve zorluk derecesi zaten listeleniyor; aşağıdaki tablo bu katalogdaki uygun adayları özetler.",
              "en": "The best distro for an old laptop depends on your hardware and experience. On a 4 GB machine Linux Mint Xfce or Xubuntu runs comfortably, while a very old 2 GB device is better served by antiX, Puppy Linux, or Debian with a light window manager. The site's distro catalogue already lists each distro's base, package manager, desktop, and ease rating; the table below summarizes suitable candidates from that catalogue."
            }
          },
          {
            "type": "table",
            "headers": {
              "tr": [
                "Dağıtım",
                "Önerilen minimum",
                "Neden seçilir?",
                "Dikkat"
              ],
              "en": [
                "Distro",
                "Suggested minimum",
                "Why choose it",
                "Watch out"
              ]
            },
            "rows": {
              "tr": [
                [
                  "Linux Mint (Xfce)",
                  "4 GB RAM, 64 bit",
                  "Tanıdık arayüz, geniş Türkçe topluluk, kurulum sonrası hazır araçlar.",
                  "Cinnamon arayüzü eski donanımda ağır kalır; Xfce sürümünü seçin."
                ],
                [
                  "Xubuntu / Lubuntu",
                  "4 GB / 2 GB RAM",
                  "Ubuntu tabanı, uzun destek, hafif XFCE ve LXQt masaüstleri.",
                  "Snap paketleri ilk açılışta yavaş hissettirebilir; gereksiz uygulamaları kaldırın."
                ],
                [
                  "MX Linux",
                  "2-4 GB RAM",
                  "Debian tabanlı, XFCE ile hafif, donanım tanımada güçlü araçlar.",
                  "Türkiye'deki kullanıcı topluluğu Mint/Ubuntu kadar büyük değildir."
                ],
                [
                  "antiX",
                  "512 MB - 2 GB",
                  "Çok eski 32/64 bit makineler için IceWM/Fluxbox seçenekleri.",
                  "Arayüz alışılmadık gelebilir; yeni başlayanlar zorlanabilir."
                ],
                [
                  "Debian (XFCE/LXQt)",
                  "2 GB RAM",
                  "Kararlı, gereksiz yazılım yok, uzun destek.",
                  "Kurulumda firmware deposunu açmayı unutmayın; hazır sürücüler sınırlıdır."
                ],
                [
                  "Puppy Linux",
                  "512 MB+",
                  "RAM'den çalışabilen ultra hafif kurtarma ve eski cihaz denemeleri.",
                  "Kalıcı depolama ve günlük kullanım için ayar ister."
                ]
              ],
              "en": [
                [
                  "Linux Mint (Xfce)",
                  "4 GB RAM, 64-bit",
                  "Familiar interface, large community, ready tools after install.",
                  "The Cinnamon desktop is heavy on old hardware; choose the Xfce edition."
                ],
                [
                  "Xubuntu / Lubuntu",
                  "4 GB / 2 GB RAM",
                  "Ubuntu base, long support, lightweight XFCE and LXQt desktops.",
                  "Snap packages may feel slow at first boot; remove unneeded apps."
                ],
                [
                  "MX Linux",
                  "2-4 GB RAM",
                  "Debian-based, light with XFCE, strong hardware-detection tools.",
                  "Its user community is smaller than Mint/Ubuntu in some regions."
                ],
                [
                  "antiX",
                  "512 MB - 2 GB",
                  "IceWM/Fluxbox options for very old 32/64-bit machines.",
                  "The interface may feel unfamiliar; beginners may struggle."
                ],
                [
                  "Debian (XFCE/LXQt)",
                  "2 GB RAM",
                  "Stable, no bloat, long support.",
                  "Remember to enable the firmware repository during install; preinstalled drivers are limited."
                ],
                [
                  "Puppy Linux",
                  "512 MB+",
                  "Ultra-light live or recovery use for old hardware experiments.",
                  "Needs configuration for persistent storage and daily use."
                ]
              ]
            }
          },
          {
            "type": "callout",
            "tone": "tip",
            "title": {
              "tr": "Önce canlı USB'de deneyin",
              "en": "Try it from a live USB first"
            },
            "text": {
              "tr": "Kuruluma geçmeden önce ISO'yu USB'ye yazıp canlı oturumda açın. Wi-Fi, ses, ekran parlaklığı, dokunmatik yüzey, klavye ve uyku modunu test edin. Canlı USB'de bile akıcı değilse daha hafif bir masaüstü veya dağıtım deneyin. Kararsızsanız sitedeki Linux seçiciyi kullanarak birkaç soruda size uygun adayları görebilirsiniz.",
              "en": "Before installing, write the ISO to a USB and boot a live session. Test Wi-Fi, sound, brightness, touchpad, keyboard, and suspend. If it is not smooth even on the live USB, try a lighter desktop or distro. If unsure, use the Linux chooser on this site to see candidate distros in a few questions."
            }
          }
        ]
      },
      {
        "id": "backup-and-install",
        "icon": "download",
        "title": {
          "tr": "Verileri yedekleme, canlı USB ve kurulum adımları",
          "en": "Backing up data, live USB, and installation steps"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "Eski laptopta önce yapılacak iş, içindeki fotoğraf, belge ve şifreleri harici bir diske yedeklemektir. Disk sağlığı bozuksa veya sektör hataları varsa veri kurtarma pahalıya gelebilir; bu yüzden kopyalama sırasında hata alırsanız diski zorlamayın. Kurulum medyasını hazırlamak, ISO doğrulamak ve canlı USB'yi test etmek için sitedeki Linux kurulum rehberindeki adımları aynen kullanabilirsiniz; burada yalnızca eski cihazlara özel noktaları vurguluyorum.",
              "en": "The first task on an old laptop is to back up the photos, documents, and passwords it holds to an external drive. If disk health is poor or there are bad sectors, data recovery can get expensive; if copying produces errors, stop forcing the disk. To prepare installation media, verify the ISO, and test the live USB, follow the steps in the site's Linux installation guide; here I highlight only the points specific to old machines."
            }
          },
          {
            "type": "code",
            "label": {
              "tr": "ISO doğrulama ve Linux'ta USB'ye yazma (dikkatli kullanın)",
              "en": "Verify the ISO and write it to USB on Linux (use with care)"
            },
            "text": "# Verify the downloaded ISO against the checksum published by the distro\nsha256sum linuxmint-*.iso\n\n# Identify the USB device with lsblk BEFORE writing; use the whole disk, not a partition\nlsblk\n\n# Write the ISO to /dev/sdX (replace X with the correct device letter!)\nsudo dd if=linuxmint-*.iso of=/dev/sdX bs=4M status=progress conv=fsync\nsync",
            "note": {
              "tr": "`/dev/sdX` yanlış seçilirse ana diskinizi veya harici diskinizi tamamen silersiniz. `dd` yerine Ventoy, balenaEtcher veya dağıtımın önerdiği grafik yazıcıyı kullanmak daha güvenlidir. Rufus ve Ventoy Windows'ta da çalışır.",
              "en": "The wrong `/dev/sdX` erases your main or external disk completely. Using Ventoy, balenaEtcher, or the distro's recommended graphical writer is safer than `dd`. Rufus and Ventoy also run on Windows."
            }
          },
          {
            "type": "table",
            "headers": {
              "tr": [
                "Ayar",
                "Eski cihazda seçim",
                "Not"
              ],
              "en": [
                "Setting",
                "Choice on an old device",
                "Note"
              ]
            },
            "rows": {
              "tr": [
                [
                  "Önyükleme modu",
                  "UEFI varsa UEFI; değilse Legacy/BIOS.",
                  "32-bit UEFI olan bazı eski tabletler yalnızca özel bootia32 desteğiyle açılır."
                ],
                [
                  "Secure Boot",
                  "Uyumlu dağıtımlarda açık kalabilir; açılmıyorsa kapatın.",
                  "Kapatmak diğer işletim sistemlerini etkileyebilir; not alın."
                ],
                [
                  "Disk bölümleme",
                  "Tüm diski silip tek Linux kurulumu en hafif ve güvenli yoldur.",
                  "Windows'u tutacaksanız önce yedek ve BitLocker anahtarı alın."
                ],
                [
                  "Takas (swap)",
                  "4 GB altı RAM'de 2-4 GB takas dosyası veya zram faydalıdır.",
                  "SSD ömrü için aşırı takas yazımından kaçının."
                ],
                [
                  "Kurulum sonrası",
                  "Güncellemeleri yapın, gereksiz servisleri kapatın.",
                  "İlk açılışta Wi-Fi firmware'i ayrıca kurmak gerekebilir."
                ]
              ],
              "en": [
                [
                  "Boot mode",
                  "UEFI if available; otherwise Legacy/BIOS.",
                  "Some old tablets with 32-bit UEFI boot only with special bootia32 support."
                ],
                [
                  "Secure Boot",
                  "Can stay on with compatible distros; turn it off if boot fails.",
                  "Disabling it may affect other operating systems; note the change."
                ],
                [
                  "Disk partitioning",
                  "Wiping the disk for Linux only is the lightest and safest route.",
                  "If keeping Windows, back up first and save the BitLocker key."
                ],
                [
                  "Swap",
                  "On machines under 4 GB RAM, a 2-4 GB swap file or zram helps.",
                  "Avoid excessive swap writes for SSD longevity."
                ],
                [
                  "After install",
                  "Run updates and disable unneeded services.",
                  "Wi-Fi firmware may need an extra install after first boot."
                ]
              ]
            }
          },
          {
            "type": "callout",
            "tone": "info",
            "title": {
              "tr": "Kurulum rehberiyle birlikte okuyun",
              "en": "Read together with the installation guide"
            },
            "text": {
              "tr": "USB yazıcıları, ISO doğrulaması, Secure Boot, dual boot ve disk adları konusunda bu sitedeki Linux kurulum rehberi çok daha ayrıntılıdır. Bu makale onun eski donanıma uyarlanmış özetidir. Kurulumda bir hata alırsanız önce o rehberdeki sorun giderme bölümüne bakın.",
              "en": "The Linux installation guide on this site covers USB writers, ISO verification, Secure Boot, dual boot, and disk names in far more detail. This article is its adaptation for old hardware. If installation fails, check the troubleshooting section in that guide first."
            }
          }
        ]
      },
      {
        "id": "hardware-upgrades",
        "icon": "hard-drive",
        "title": {
          "tr": "SSD, RAM ve termal bakım: en çok fark yaratan yükseltmeler",
          "en": "SSD, RAM, and thermal care: the upgrades that matter most"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "Eski bir laptopta Linux kurmak tek başına yeterli olmayabilir; mekanik disk hâlâ darboğazdır. 240-480 GB'lık küçük bir SATA SSD çoğu cihazda açılış ve uygulama hızını birkaç kat artırır. RAM yuvası varsa 4 GB'dan 8 GB'a çıkmak özellikle tarayıcıda çok sekme açmayı mümkün kılar. Ancak lehimli RAM, whitelist'e takılan Wi-Fi kartı veya yuvası olmayan cihazlarda boşa para harcamayın; açmadan önce servis kılavuzunu okuyun.",
              "en": "Installing Linux alone may not be enough on an old laptop; a mechanical disk is still a bottleneck. A small 240-480 GB SATA SSD often multiplies boot and app-launch speed. If there is a RAM slot, going from 4 GB to 8 GB makes many browser tabs possible. Do not waste money on soldered RAM, whitelist-locked Wi-Fi cards, or devices without slots; read the service manual before opening the case."
            }
          },
          {
            "type": "checklist",
            "items": [
              {
                "tr": "Cihazı açmadan önce fişten çekin, pil kablosunu sökün ve vidaları düzenli bir kaba ayırın.",
                "en": "Before opening, unplug the charger, disconnect the battery cable, and keep screws organized in a tray."
              },
              {
                "tr": "SSD'nin SATA, mSATA veya M.2 olduğunu doğrulayın; uyumlu modeli kılavuzdan seçin.",
                "en": "Confirm whether the slot is SATA, mSATA, or M.2 and choose a compatible model from the manual."
              },
              {
                "tr": "RAM'in DDR3/DDR4 tipini, frekansını ve yuva sayısını kontrol edin; mümkünse aynı özellikte ikinci modül ekleyin.",
                "en": "Check the RAM DDR3/DDR4 type, frequency, and slot count; if possible add a matching second module."
              },
              {
                "tr": "Fanı ve hava kanallarını basınçlı hava ile temizleyin; kurumuş termal macunu yenileyin.",
                "en": "Clean the fan and vents with compressed air and renew dried thermal paste."
              },
              {
                "tr": "Eski diski yedek olarak saklayın veya güvenli silme sonrası geri dönüşüme verin.",
                "en": "Keep the old disk as a backup or securely wipe it before recycling."
              }
            ]
          },
          {
            "type": "callout",
            "tone": "warn",
            "title": {
              "tr": "Pil güvenliği",
              "en": "Battery safety"
            },
            "text": {
              "tr": "Şişmiş, aşırı ısınan veya sıvı teması olmuş pilleri zorlamayın; onları delmeyin, ateşe atmayın ve yetkili toplama noktasına götürün. Yeni pil alırken marka/model uyumunu ve garanti koşullarını kontrol edin. Mümkünse adaptörle kullanırken pili %50-70 civarında tutacak şarj sınırı ayarlarını kullanın.",
              "en": "Do not force swollen, overheating, or liquid-damaged batteries; do not puncture or incinerate them, and take them to an authorized collection point. When buying a battery, verify model compatibility and warranty terms. If possible, use charge-limit settings while on the charger to keep the battery around 50-70%."
            }
          }
        ]
      },
      {
        "id": "tweaks-and-apps",
        "icon": "zap",
        "title": {
          "tr": "Kurulum sonrası hızlandırma ve hafif uygulama seçimi",
          "en": "Post-install speed tweaks and lightweight app choices"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "Kurulumdan sonra cihazı hızlandırmanın yolu daha az süs ve daha az arka plan servisidir. Masaüstü efektlerini ve kompozitörü kapatmak, açılışta çalışan uygulamaları azaltmak, tek seferde onlarca sekme yerine hafif bir tarayıcı ve reklam engelleyici kullanmak görünür fark yaratır. Sitedeki kategorilerden hafif uygulamaları seçebilirsiniz: Xfce/LXQt araçları, LibreOffice, VLC, qBittorrent, Geany veya Mousepad gibi düşük kaynak tüketen alternatifler eski cihazda daha akıcı çalışır.",
              "en": "After installation, the way to speed up the machine is less decoration and fewer background services. Turning off desktop effects and the compositor, reducing startup apps, and using a lighter browser with a content blocker instead of dozens of tabs makes a visible difference. Pick lightweight apps from the site's categories: Xfce/LXQt tools, LibreOffice, VLC, qBittorrent, Geany or Mousepad, and other minimal choices."
            }
          },
          {
            "type": "code",
            "label": {
              "tr": "Takas, zram ve SSD TRIM ayarları (örnek)",
              "en": "Swap, zram, and SSD TRIM setup (example)"
            },
            "text": "# See whether swap and zram are already active\nswapon --show\nzramctl\n\n# Create a 2 GB swap file only if you have no swap at all\nsudo fallocate -l 2G /swapfile\nsudo chmod 600 /swapfile\nsudo mkswap /swapfile\nsudo swapon /swapfile\n# Add this line to /etc/fstab to keep it after reboot:\n# /swapfile none swap sw 0 0\n\n# Enable the weekly TRIM timer for SATA SSDs (check the unit name on your distro)\nsudo systemctl enable --now fstrim.timer\n\n# Remove unused packages and old kernels after updates\nsudo apt autoremove --purge",
            "note": {
              "tr": "Swap dosyası oluşturmadan önce `free -h` ve `df -h` ile yeterli disk alanınız olduğundan emin olun. Zram paketi dağıtıma göre `zram-tools`, `systemd-zram-generator` veya `zram-generator` adıyla gelir; RAM 2 GB'ın altındaysa zram swap dosyasından daha hızlı nefes aldırır.",
              "en": "Before creating a swap file, confirm free disk space with `free -h` and `df -h`. The zram package is named `zram-tools`, `systemd-zram-generator`, or `zram-generator` depending on the distro; under 2 GB of RAM, zram gives relief faster than a swap file."
            }
          },
          {
            "type": "table",
            "headers": {
              "tr": [
                "Ayar",
                "Etkisi",
                "Nasıl yapılır?"
              ],
              "en": [
                "Tweak",
                "Effect",
                "How"
              ]
            },
            "rows": {
              "tr": [
                [
                  "Kompozitör / efektler",
                  "GPU'suz eski cihazlarda pencere hareketleri hızlanır.",
                  "XFCE Ayarlar → Pencere Yöneticisi → Kompozitör'ü kapatın."
                ],
                [
                  "Açılış uygulamaları",
                  "Açılış süresi kısalır, boşta RAM kullanımı düşer.",
                  "Oturum ve Başlangıç → gereksizleri kaldırın."
                ],
                [
                  "Tarayıcı",
                  "En büyük RAM tüketicisini kontrol altına alır.",
                  "Firefox/LibreWolf + uBlock Origin; donanım hızlandırmayı test edin."
                ],
                [
                  "Günlük kayıtları",
                  "Disk dolmasını ve yazma yükünü azaltır.",
                  "journald `SystemMaxUse=100M` ayarı; gereksiz servisleri devre dışı bırakın."
                ],
                [
                  "Uyku ve güç",
                  "Dizüstünde pil ömrünü uzatır.",
                  "TLP veya dağıtımın güç profili aracını kullanın; `powertop` ile ölçün."
                ]
              ],
              "en": [
                [
                  "Compositor / effects",
                  "Window movement gets faster on old GPUs.",
                  "XFCE Settings → Window Manager → disable compositing."
                ],
                [
                  "Startup apps",
                  "Shortens boot time and lowers idle RAM.",
                  "Session and Startup → remove unneeded entries."
                ],
                [
                  "Browser",
                  "Brings the biggest RAM consumer under control.",
                  "Firefox/LibreWolf + uBlock Origin; test hardware acceleration."
                ],
                [
                  "Journal logs",
                  "Reduces disk usage and writes.",
                  "Set journald `SystemMaxUse=100M`; disable unnecessary services."
                ],
                [
                  "Sleep and power",
                  "Extends battery life on a laptop.",
                  "Use TLP or the distro's power-profile tool; measure with `powertop`."
                ]
              ]
            }
          }
        ]
      },
      {
        "id": "special-devices",
        "icon": "monitor",
        "title": {
          "tr": "Özel cihazlar: eski Mac, Chromebook, 32-bit ve ARM",
          "en": "Special devices: old Macs, Chromebooks, 32-bit, and ARM"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "Her eski dizüstü aynı değildir; bazı cihazlar standart PC mimarisinden sapar ve ek adımlar gerektirir. Eski Intel Mac'lerde klavye, Wi-Fi ve ekran parlaklığı için ek sürücüler gerekebilir; Apple Silicon Mac'lerde Linux desteği (Asahi Linux gibi projeler) gelişmekte olsa da günlük kullanım için hâlâ sınırlıdır. Chromebook'lar ise yalnızca ARM değil, yazılım önyükleme koruması nedeniyle de özeldir: çoğu Intel/AMD modelde geliştirici modu ve coreboot (MrChromebox) firmware'i yazılarak normal Linux kurulabilir, ancak bu işlem cihazı tuğlalaştırabilir.",
              "en": "Not every old laptop is the same; some devices diverge from standard PC architecture and need extra steps. Old Intel Macs may need extra drivers for keyboard, Wi-Fi, and brightness; on Apple Silicon Macs, Linux support (projects such as Asahi Linux) is improving but still limited for daily use. Chromebooks are special not only because of ARM but also because of firmware write protection: on many Intel/AMD models you can install normal Linux after enabling developer mode and flashing coreboot (MrChromebox) firmware, but the process can brick the device."
            }
          },
          {
            "type": "table",
            "headers": {
              "tr": [
                "Cihaz türü",
                "Yaklaşım",
                "Risk / not"
              ],
              "en": [
                "Device type",
                "Approach",
                "Risk / note"
              ]
            },
            "rows": {
              "tr": [
                [
                  "Intel Mac (2012 öncesi/2017)",
                  "Canlı USB ile test; Wi-Fi/Broadcom firmware, klavye arka ışığı ve ses sürücülerini kontrol edin.",
                  "T2 çipli 2018+ Mac'lerde kurulum karmaşıktır; bu rehberdeki standart yöntemler doğrudan uygulanmaz."
                ],
                [
                  "Chromebook (Intel/AMD)",
                  "Geliştirici modu, firmware yedeği, MrChromebox/coreboot; ardından normal Linux ISO.",
                  "Firmware yazımı yanlış yapılırsa cihaz açılmaz; ARM Chromebook'lar çoğunlukla desteklenmez."
                ],
                [
                  "32-bit eski netbook",
                  "antiX, Puppy Linux veya 32-bit destekli hafif dağıtım.",
                  "Birçok popüler dağıtım artık 32-bit imaj yayınlamıyor; indirmeden önce doğrulayın."
                ],
                [
                  "ARM dizüstü / tek kart bilgisayar",
                  "Cihaza özel dağıtım veya topluluk portu (Raspberry Pi OS, Ubuntu ARM vb.).",
                  "Uygulama depoları sınırlı olabilir; x86 uygulamaları çalışmaz."
                ],
                [
                  "Eski Windows tablet",
                  "32-bit UEFI desteği olan hafif dağıtım ve canlı USB testi.",
                  "Dokunmatik ekran ve sürücüler sorun çıkarabilir; klavye/fare yedeği bulundurun."
                ]
              ],
              "en": [
                [
                  "Intel Mac (pre-2012/2017)",
                  "Test with a live USB; check Wi-Fi/Broadcom firmware, keyboard backlight, and sound drivers.",
                  "2018+ Macs with a T2 chip need a complex install; standard methods in this guide do not apply directly."
                ],
                [
                  "Chromebook (Intel/AMD)",
                  "Developer mode, firmware backup, MrChromebox/coreboot; then boot a normal Linux ISO.",
                  "Wrong firmware flashing can brick the device; ARM Chromebooks are mostly unsupported."
                ],
                [
                  "32-bit old netbook",
                  "antiX, Puppy Linux, or a lightweight distro with 32-bit support.",
                  "Many popular distros no longer publish 32-bit images; verify before downloading."
                ],
                [
                  "ARM laptop / single-board computer",
                  "Device-specific distro or community port (Raspberry Pi OS, Ubuntu ARM, etc.).",
                  "App repositories may be limited; x86 apps will not run."
                ],
                [
                  "Old Windows tablet",
                  "A lightweight distro with 32-bit UEFI support and a live USB test.",
                  "Touchscreen and drivers may fail; keep a USB keyboard/mouse handy."
                ]
              ]
            }
          },
          {
            "type": "callout",
            "tone": "warn",
            "title": {
              "tr": "Firmware yazmadan önce yedek alın",
              "en": "Back up firmware before flashing"
            },
            "text": {
              "tr": "Chromebook veya benzeri bir cihazda firmware yazmadan önce cihazın özgün firmware yedeğini ve stok kurtarma imajını alın. Pilin yeterli olduğundan emin olun; işlem sırasında elektrik kesintisi cihazı kullanılmaz hâle getirebilir. Bu tür cihazlarda canlı USB'den kurulum yapmadan önce klavye, dokunmatik yüzey ve Wi-Fi'yi test edin.",
              "en": "Before flashing firmware on a Chromebook or similar device, back up the original firmware and the stock recovery image. Make sure the battery is charged; a power loss during the process can make the device unusable. On these devices, test keyboard, touchpad, and Wi-Fi from the live USB before installing."
            }
          }
        ]
      },
      {
        "id": "security-and-next-steps",
        "icon": "shield-check",
        "title": {
          "tr": "Güvenlik, bakım ve sonraki adımlar",
          "en": "Security, maintenance, and next steps"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "Eski bir cihazı canlandırdıktan sonra onu güncel tutmak, ilk kurulumdan daha önemlidir. Dağıtımın destek süresi dolmadan bir sonraki sürüme geçmeyi planlayın, tarayıcıyı güncel tutun, eklentilerinizi gözden geçirin ve yedeklerinizi düzenli olarak çevrimdışı bir diske kopyalayın. Eski laptop çocuklar veya misafirler için kullanılacaksa ayrı bir kullanıcı hesabı oluşturun; ana hesaplarınızı bu cihazda açık bırakmayın. Cihazı vermeden veya geri dönüşüme göndermeden önce diskini güvenli biçimde silin.",
              "en": "After reviving an old device, keeping it updated matters more than the first install. Plan an upgrade before your distro's support ends, keep the browser current, review your extensions, and copy backups regularly to an offline disk. If the laptop is for children or guests, create a separate user account; do not leave your main accounts signed in. Securely wipe the disk before giving the device away or recycling it."
            }
          },
          {
            "type": "checklist",
            "items": [
              {
                "tr": "Dağıtımın destek süresini ve güncelleme politikasını kontrol ettim; bir sonraki sürüme yükseltme tarihini not ettim.",
                "en": "I checked the distro's support period and update policy and noted when to upgrade to the next release."
              },
              {
                "tr": "Tarayıcı, Flatpak/Snap veya sistem paketlerini güncelledim; kullanılmayan uygulamaları kaldırdım.",
                "en": "I updated the browser, Flatpak/Snap or system packages, and removed unused apps."
              },
              {
                "tr": "Önemli verilerimi harici diske veya kendi sunucuma yedekledim; geri yüklemeyi bir kez denedim.",
                "en": "I backed up important data to an external disk or my own server and tested a restore once."
              },
              {
                "tr": "Ekran kilidi, kullanıcı parolası ve otomatik güncellemeler açık.",
                "en": "Screen lock, user password, and automatic updates are enabled."
              },
              {
                "tr": "Eski cihazda bankacılık veya kritik hesaplar yerine ikincil hesaplar kullanıyorum.",
                "en": "On the old device I use secondary accounts instead of banking or critical accounts."
              },
              {
                "tr": "Pil, fan ve sıcaklıkları düzenli kontrol ediyorum; aşırı ısınma varsa temizlik yapıyorum.",
                "en": "I regularly check battery, fan, and temperatures and clean when overheating appears."
              },
              {
                "tr": "Cihazı satmadan veya geri dönüşüme vermeden önce diski güvenli sildim / şifreli kurulum kullandım.",
                "en": "Before selling or recycling, I securely wiped the disk or used full-disk encryption."
              }
            ]
          },
          {
            "type": "links",
            "items": [
              {
                "href": "article.html?id=linux-installation-guide",
                "external": false,
                "label": {
                  "tr": "Linux kurulumuna detaylı başlangıç",
                  "en": "A detailed guide to installing Linux"
                },
                "text": {
                  "tr": "USB yazıcıları, ISO doğrulama, Secure Boot, dual boot ve ilk açılış adımları için tam kurulum rehberi.",
                  "en": "The complete installation guide for USB writers, ISO verification, Secure Boot, dual boot, and first boot."
                }
              },
              {
                "href": "article.html?id=linux-post-install-first-10-steps",
                "external": false,
                "label": {
                  "tr": "Linux kurulumundan sonra ilk 10 adım",
                  "en": "After installing Linux: the first 10 steps"
                },
                "text": {
                  "tr": "Güncellemeler, sürücüler, Flatpak, temel uygulamalar ve güvenlik ayarları için kurulum sonrası kontrol listesi.",
                  "en": "A post-install checklist for updates, drivers, Flatpak, essential apps, and security settings."
                }
              },
              {
                "href": "chooser.html",
                "external": false,
                "label": {
                  "tr": "Linuxunu Seç testi",
                  "en": "Choose Your Linux quiz"
                },
                "text": {
                  "tr": "Hızlı veya detaylı testle donanımınıza ve kullanım amacınıza uygun dağıtımları görün.",
                  "en": "Use the quick or detailed quiz to see distros that match your hardware and purpose."
                }
              },
              {
                "href": "distro.html?id=antix",
                "external": false,
                "label": {
                  "tr": "antiX dağıtım sayfası",
                  "en": "antiX distribution page"
                },
                "text": {
                  "tr": "Çok eski ve düşük kaynaklı cihazlar için antiX'in özelliklerine ve kurulum notlarına bakın.",
                  "en": "See antiX's features and installation notes for very old, low-resource machines."
                }
              }
            ]
          },
          {
            "type": "cta",
            "title": {
              "tr": "Kuruluma hazırsanız devam edin",
              "en": "Ready to install? Continue"
            },
            "text": {
              "tr": "Dağıtımınızı ve donanımınızı netleştirdiyseniz USB hazırlama ve kurulum adımları için tam kurulum rehberine, ilk ayarlar için kurulum sonrası rehbere geçin.",
              "en": "Once your distro and hardware are clear, move to the full installation guide for USB creation and setup, then the post-install guide for first settings."
            },
            "actions": [
              {
                "href": "article.html?id=linux-installation-guide",
                "icon": "download",
                "label": {
                  "tr": "Linux kurulum rehberini aç",
                  "en": "Open the Linux installation guide"
                }
              },
              {
                "href": "distros.html",
                "kind": "secondary",
                "icon": "layers",
                "label": {
                  "tr": "Tüm dağıtımlara göz at",
                  "en": "Browse all distros"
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
              "tr": "Aşağıdaki iki ana video, hafif dağıtım seçeneklerini ve eski bir dizüstünü canlandırma sürecini görsel olarak gösterir. İlk video İngilizce olarak 2026 için önerilen hafif dağıtımları karşılaştırır; ikinci video Türkçe olarak çok eski bir bilgisayar için üç dağıtım önerir.",
              "en": "The two main videos below visually present lightweight distributions and the process of reviving an old laptop. The first compares recommended lightweight distros for 2026 in English; the second recommends three distros for a very old computer in Turkish."
            }
          },
          {
            "type": "videos",
            "items": [
              {
                "id": "Hp8iOIlu3Cs",
                "url": "https://www.youtube.com/watch?v=Hp8iOIlu3Cs",
                "title": {
                  "tr": "Top 5 Lightweight Linux Distros to Revive Your Old PC in 2026",
                  "en": "Top 5 Lightweight Linux Distros to Revive Your Old PC in 2026"
                },
                "source": {
                  "tr": "PulsarTECH (İngilizce)",
                  "en": "PulsarTECH (English)"
                },
                "description": {
                  "tr": "Eski bilgisayarları canlandırmak için 2026 itibarıyla öne çıkan beş hafif Linux dağıtımını karşılaştırır.",
                  "en": "Compares five lightweight Linux distributions that stand out in 2026 for reviving old computers."
                }
              },
              {
                "id": "GVfAL1PwXC0",
                "url": "https://www.youtube.com/watch?v=GVfAL1PwXC0",
                "title": {
                  "tr": "Patates Bilgisayarın İçin 3 Linux Dağıtımı",
                  "en": "Patates Bilgisayarın İçin 3 Linux Dağıtımı"
                },
                "source": {
                  "tr": "Yusuf İpek (Türkçe)",
                  "en": "Yusuf İpek (Turkish)"
                },
                "description": {
                  "tr": "Düşük donanımlı bilgisayarlarda kullanılabilecek üç hafif Linux dağıtımını Türkçe olarak anlatır.",
                  "en": "Discusses three lightweight Linux distros for low-spec computers in Turkish."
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
              "tr": "İki ek kaynak: ilki İngilizce olarak eski bir ThinkPad üzerinde Linux Mint deneyimini anlatır, ikincisi Türkçe olarak MX Linux kurulumunu ve yükseltme sürecini gösterir.",
              "en": "Two extras: the first shares a Linux Mint experience on an old ThinkPad in English, while the second shows an MX Linux installation and upgrade process in Turkish."
            },
            "items": [
              {
                "id": "CbOp4DRYBGo",
                "url": "https://www.youtube.com/watch?v=CbOp4DRYBGo",
                "title": {
                  "tr": "Should you install Linux on an old laptop? - Testing Mint on an old Thinkpad",
                  "en": "Should you install Linux on an old laptop? - Testing Mint on an old Thinkpad"
                },
                "source": {
                  "tr": "Quin's Tech Corner (İngilizce)",
                  "en": "Quin's Tech Corner (English)"
                },
                "description": {
                  "tr": "Eski bir ThinkPad'de Linux Mint deneyimini ve eski donanımda karşılaşılan günlük performansı değerlendirir.",
                  "en": "Evaluates the Linux Mint experience on an old ThinkPad and the everyday performance on old hardware."
                }
              },
              {
                "id": "86sow-f-_JU",
                "url": "https://www.youtube.com/watch?v=86sow-f-_JU",
                "title": {
                  "tr": "Eski Laptopu Canlandırdım! MX Linux Kurulumu ve Yükseltme Rehberi",
                  "en": "Eski Laptopu Canlandırdım! MX Linux Kurulumu ve Yükseltme Rehberi"
                },
                "source": {
                  "tr": "Umut Ve (Türkçe)",
                  "en": "Umut Ve (Turkish)"
                },
                "description": {
                  "tr": "Türkçe anlatımla eski bir dizüstünde MX Linux kurulumunu, yükseltme adımlarını ve canlandırma sonuçlarını gösterir.",
                  "en": "Shows an MX Linux installation, upgrade steps, and the revival results on an old laptop in Turkish."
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
              "tr": "Dağıtımların resmî indirme sayfalarına, sistem gereksinimlerine ve USB yazma aracına ulaşmak için aşağıdaki sekiz kaynağı kullanabilirsiniz. ISO dosyalarını yalnızca dağıtımın kendi resmî sitesinden indirin.",
              "en": "Use the eight resources below to reach official download pages, system requirements, and the USB writer tool. Download ISO files only from each distribution's own official site."
            }
          },
          {
            "type": "links",
            "items": [
              {
                "href": "https://linuxmint.com/",
                "external": true,
                "label": "Linux Mint",
                "text": {
                  "tr": "Xfce, Cinnamon ve MATE sürümleriyle yeni başlayanlar için popüler, hafif bir dağıtım.",
                  "en": "A popular, lightweight distro for beginners with Xfce, Cinnamon, and MATE editions."
                }
              },
              {
                "href": "https://xubuntu.org/",
                "external": true,
                "label": "Xubuntu",
                "text": {
                  "tr": "Ubuntu tabanlı, Xfce masaüstüyle gelen resmî hafif sürüm.",
                  "en": "The official lightweight Ubuntu flavour with the Xfce desktop."
                }
              },
              {
                "href": "https://lubuntu.me/",
                "external": true,
                "label": "Lubuntu",
                "text": {
                  "tr": "Düşük kaynaklı makineler için LXQt masaüstünü kullanan Ubuntu sürümü.",
                  "en": "The Ubuntu flavour using the LXQt desktop for low-resource machines."
                }
              },
              {
                "href": "https://mxlinux.org/",
                "external": true,
                "label": "MX Linux",
                "text": {
                  "tr": "Debian tabanlı, XFCE ve Fluxbox sürümleri olan hafif ve araç odaklı dağıtım.",
                  "en": "A Debian-based, lightweight and tool-focused distro with XFCE and Fluxbox editions."
                }
              },
              {
                "href": "https://antixlinux.com/",
                "external": true,
                "label": "antiX Linux",
                "text": {
                  "tr": "Çok eski 32/64 bit bilgisayarlar için hafif, systemd'siz bir Debian tabanı.",
                  "en": "A lightweight Debian base without systemd for very old 32/64-bit computers."
                }
              },
              {
                "href": "https://www.debian.org/",
                "external": true,
                "label": "Debian",
                "text": {
                  "tr": "Kararlı, uzun destekli ve hafif masaüstü ortamlarıyla kurulabilen topluluk dağıtımı.",
                  "en": "A stable, long-supported community distribution that can be installed with lightweight desktops."
                }
              },
              {
                "href": "https://www.ventoy.net/",
                "external": true,
                "label": "Ventoy",
                "text": {
                  "tr": "Tek USB'de birden fazla ISO taşıyıp seçerek önyüklemeye olanak veren açık kaynak araç.",
                  "en": "An open-source tool that lets one USB carry multiple ISOs and boot from a menu."
                }
              },
              {
                "href": "https://xfce.org/",
                "external": true,
                "label": "Xfce",
                "text": {
                  "tr": "Eski donanımlarda düşük kaynak kullanan, hafif ve olgun masaüstü ortamı.",
                  "en": "A lightweight, mature desktop environment that uses few resources on old hardware."
                }
              }
            ]
          }
        ]
      }
    ]
  }
]);
