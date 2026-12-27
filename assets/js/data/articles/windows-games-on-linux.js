window.LP = window.LP || {};

LP.data.addArticles([
{
    "id": "windows-games-on-linux",
    "order": 25,
    "category": "gaming",
    "icon": "gamepad-2",
    "tone": "amber",
    "published": "2026-12-26",
    "updated": "2026-12-26",
    "readingTime": 41,
    "level": {
      "tr": "Orta",
      "en": "Intermediate"
    },
    "title": {
      "tr": "Windows Oyunlarını Linux'ta Oynamak: Hangi Oyun Çalışır, Hangi Oyun Kabus?",
      "en": "Playing Windows Games on Linux: Which Games Work and Which Are a Nightmare?"
    },
    "summary": {
      "tr": "Steam Proton, Wine, Lutris, Heroic ve Bottles ile Windows oyunlarını Linux'ta çalıştırmanın dürüst rehberi: hangi oyunlar sorunsuz çalışır, hangileri kabus olur, anti-cheat gerçeği, performans ayarları, sorun giderme ve neden sorunun Linux değil şirketlerin ve tekelin olduğu.",
      "en": "An honest guide to running Windows games on Linux with Steam Proton, Wine, Lutris, Heroic and Bottles: which games run smoothly, which are a nightmare, the anti-cheat reality, performance tuning, troubleshooting, and why the problem is vendors and monopoly, not Linux."
    },
    "highlights": {
      "tr": [
        "Proton, Wine, DXVK, VKD3D, Lutris, Heroic ve Bottles katmanlarını anlama",
        "Hangi oyun türleri çalışır, hangileri kabus olur; güncel uyumluluk kontrolü",
        "Anti-cheat gerçeği: teknik engel değil, şirketlerin ve tekelin tercihi",
        "Proton GE, önek yönetimi, performans ayarları ve adım adım sorun giderme"
      ],
      "en": [
        "Understand Proton, Wine, DXVK, VKD3D, Lutris, Heroic and Bottles",
        "Which game types work and which are nightmares; checking current compatibility",
        "The anti-cheat truth: a vendor and monopoly choice, not a technical Linux failure",
        "Proton GE, prefix management, performance tuning and step-by-step troubleshooting"
      ]
    },
    "tags": {
      "tr": [
        "Linux",
        "Oyun",
        "Proton",
        "Wine",
        "Lutris",
        "Anti-Cheat",
        "Steam"
      ],
      "en": [
        "Linux",
        "Gaming",
        "Proton",
        "Wine",
        "Lutris",
        "Anti-Cheat",
        "Steam"
      ]
    },
    "sections": [
      {
        "id": "why-linux-gaming",
        "icon": "gamepad-2",
        "title": {
          "tr": "Windows oyunları Linux'ta nasıl çalışır?",
          "en": "How do Windows games run on Linux?"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "Linux oyunlarının büyük bölümü artık Windows için yazılmış oyunları doğrudan çalıştırabilir. Bunun nedeni Windows'u taklit eden sihirli bir katman değil; Wine'ın Windows API çağrılarını Linux karşılıklarına çevirmesi, DXVK ve VKD3D'nin DirectX çağrılarını Vulkan'a dönüştürmesi ve Valve'ın bu bileşenleri Proton adıyla oyunlara özel yamalarla paketlemesidir. Sonuçta oyun, Linux çekirdeği ve Vulkan sürücüsü üzerinde çalışır.",
              "en": "Most Linux gaming today can run games written for Windows directly. This is not magic emulation: Wine translates Windows API calls into Linux equivalents, DXVK and VKD3D translate DirectX calls into Vulkan, and Valve packages these components with game-specific patches as Proton. The game ends up running on the Linux kernel and Vulkan driver."
            }
          },
          {
            "type": "table",
            "headers": {
              "tr": [
                "Katman",
                "Görevi",
                "Örnek"
              ],
              "en": [
                "Layer",
                "Role",
                "Example"
              ]
            },
            "rows": {
              "tr": [
                [
                  "Wine",
                  "Windows API ve sistem çağrılarını çevirir",
                  "Dosya, pencere, kayıt defteri, ses, DLL yükleme"
                ],
                [
                  "DXVK / VKD3D",
                  "Direct3D 9–12 çağrılarını Vulkan'a çevirir",
                  "DirectX 11 oyununu Vulkan üzerinde çalıştırma"
                ],
                [
                  "Proton",
                  "Valve'ın Wine + DXVK + VKD3D + yamalar paketi",
                  "Steam Play ve Steam dışı oyunlarda kullanılır"
                ],
                [
                  "Lutris / Heroic / Bottles",
                  "Önek, kurulum, launcher ve yapılandırma yöneticileri",
                  "Epic, GOG, Ubisoft, EA, Battle.net oyunları"
                ]
              ],
              "en": [
                [
                  "Wine",
                  "Translates Windows APIs and system calls",
                  "Files, windows, registry, audio, DLL loading"
                ],
                [
                  "DXVK / VKD3D",
                  "Translates Direct3D 9–12 calls to Vulkan",
                  "Running a DirectX 11 game on Vulkan"
                ],
                [
                  "Proton",
                  "Valve's Wine + DXVK + VKD3D + patches bundle",
                  "Used by Steam Play and non-Steam launchers"
                ],
                [
                  "Lutris / Heroic / Bottles",
                  "Prefix, installer, launcher and configuration managers",
                  "Epic, GOG, Ubisoft, EA and Battle.net games"
                ]
              ]
            }
          },
          {
            "type": "p",
            "text": {
              "tr": "Bu katmanlar olgunlaştığı için birçok oyun kutudan çıkar çıkmaz çalışır; bazıları ise ek ayar, eski bir Proton sürümü veya topluluk yaması ister. Rehberin geri kalanı bu farkı dürüstçe ayırmaya ve hangi oyunun neden çalışmadığını anlamanıza yardımcı olur.",
              "en": "Because these layers have matured, many games work out of the box; others need extra configuration, an older Proton version or a community patch. The rest of this guide honestly separates those cases and helps you understand why a particular game fails."
            }
          }
        ]
      },
      {
        "id": "what-works",
        "icon": "circle-help",
        "title": {
          "tr": "Hangi oyun çalışır, hangisi kabus olur?",
          "en": "Which games work, and which are a nightmare?"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "Oyunun çalışıp çalışmayacağını tahmin etmenin en güvenilir yolu ProtonDB ve Are We Anti-Cheat Yet gibi topluluk veritabanlarına bakmaktır. Oyunun mağaza sayfasındaki Steam Deck rozeti (Verified/Playable/Unsupported) iyi bir ilk işarettir; ancak doğrudan ProtonDB raporlarıyla birlikte değerlendirilmelidir. Aşağıdaki tablo genel eğilimi özetler; her oyunun sürümüne ve güncellemesine göre durum değişebilir.",
              "en": "The most reliable way to predict whether a game will run is to check community databases such as ProtonDB and Are We Anti-Cheat Yet. The Steam Deck badge (Verified/Playable/Unsupported) on a store page is a useful first signal, but should be read alongside ProtonDB reports. The table below summarises general tendencies; status can change with each game update."
            }
          },
          {
            "type": "table",
            "headers": {
              "tr": [
                "Oyun türü",
                "Beklenti",
                "Neden / ne kontrol edilmeli?"
              ],
              "en": [
                "Game type",
                "Expectation",
                "Why / what to check?"
              ]
            },
            "rows": {
              "tr": [
                [
                  "Tek oyunculu AAA ve indie oyunlar",
                  "Çoğunlukla iyi veya mükemmel çalışır",
                  "ProtonDB'de Platinum/Gold raporları; cutscene, DRM, launcher kontrolü"
                ],
                [
                  "Steam Deck Verified / Playable",
                  "Yüksek olasılıkla çalışır",
                  "Valve'ın test ettiği oyunlar; yine de güncelleme sonrası kontrol edin"
                ],
                [
                  "Eski Windows oyunları",
                  "Genellikle iyi; bazıları ek DLL ister",
                  "DirectX 9, ses codec'i, eski launcher veya CD kontrolü"
                ],
                [
                  "EAC / BattlEye destekli çok oyunculu oyunlar",
                  "Geliştirici Proton'u açtıysa çalışır",
                  "Are We Anti-Cheat Yet kaydı; oyunun Linux desteğini onaylaması gerekir"
                ],
                [
                  "Kernel seviyesi anti-cheat kullanan oyunlar",
                  "Genellikle kabus; çalışmaz",
                  "Vanguard, Ricochet, FACEIT/ESEA, özel sürücü isteyen korumalar"
                ],
                [
                  "Xbox Game Pass / Microsoft Store",
                  "Doğal olarak desteklenmez",
                  "Windows mağaza ve oyun servisi entegrasyonu; bulut oyun alternatifi"
                ]
              ],
              "en": [
                [
                  "Single-player AAA and indie games",
                  "Usually works well or perfectly",
                  "Platinum/Gold reports on ProtonDB; check cutscenes, DRM, launchers"
                ],
                [
                  "Steam Deck Verified / Playable",
                  "High chance of working",
                  "Games tested by Valve; still recheck after updates"
                ],
                [
                  "Older Windows games",
                  "Often fine; some need extra DLLs",
                  "DirectX 9, audio codecs, old launchers or disc checks"
                ],
                [
                  "Multiplayer games with EAC / BattlEye",
                  "Works if the developer enabled Proton",
                  "Are We Anti-Cheat Yet entry; the game must opt in to Linux support"
                ],
                [
                  "Games using kernel-level anti-cheat",
                  "Usually a nightmare; does not run",
                  "Vanguard, Ricochet, FACEIT/ESEA and protections requiring drivers"
                ],
                [
                  "Xbox Game Pass / Microsoft Store",
                  "Not natively supported",
                  "Windows Store and gaming service integration; cloud gaming alternative"
                ]
              ]
            }
          },
          {
            "type": "p",
            "text": {
              "tr": "Örnek vermek gerekirse Cyberpunk 2077, Elden Ring, Baldur's Gate 3, The Witcher 3 gibi büyük tek oyunculu yapımlar topluluk raporlarında sıkça iyi sonuç verir. Buna karşılık Valorant, League of Legends, Fortnite, Destiny 2, Rainbow Six Siege, Call of Duty serisi gibi çevrimiçi oyunlar kernel anti-cheat veya şirket politikaları nedeniyle çoğunlukla engellenir. Bu liste sabit değildir; oyun güncellemeleri desteği açabilir veya kapatabilir.",
              "en": "For example, major single-player titles such as Cyberpunk 2077, Elden Ring, Baldur's Gate 3 and The Witcher 3 frequently get good community reports. In contrast, online titles such as Valorant, League of Legends, Fortnite, Destiny 2, Rainbow Six Siege and the Call of Duty series are mostly blocked by kernel anti-cheat or vendor policy. This list is not fixed; game updates can enable or remove support."
            }
          },
          {
            "type": "callout",
            "tone": "info",
            "title": {
              "tr": "Karar vermeden önce iki dakika araştırın",
              "en": "Spend two minutes checking before buying"
            },
            "text": {
              "tr": "Oyunu satın almadan önce ProtonDB'de oyunun adını arayın, Steam Deck rozetine ve son tarihli raporlara bakın. Çok oyunculu oyunsa Are We Anti-Cheat Yet sayfasını açın. Bu iki kontrol çoğu hayal kırıklığını önler.",
              "en": "Before buying, search the game on ProtonDB, check its Steam Deck badge and recent reports. If it is multiplayer, open its Are We Anti-Cheat Yet entry. These two checks prevent most disappointment."
            }
          }
        ]
      },
      {
        "id": "anticheat-truth",
        "icon": "shield-check",
        "title": {
          "tr": "Anti-cheat gerçeği: Suç Linux'ta değil, şirketlerde ve tekelde",
          "en": "The anti-cheat truth: the fault is vendors and monopoly, not Linux"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "Anti-cheatli oyunların Linux'ta çalışmaması Linux'un teknik bir eksikliği değildir. Kernel seviyesinde çalışan anti-cheat yazılımları Windows çekirdeğine doğrudan bağlanacak şekilde tasarlanmıştır; Linux'ta da benzeri teknik olarak yapılabilir, nitekim Easy Anti-Cheat ve BattlEye'nin Linux/Proton desteği zaten vardır. Sorun, bu desteğin oyun geliştiricisi veya yayıncısı tarafından oyun başına açılmasıdır. Yani engelin büyük kısmı teknik değil, ticari ve stratejik bir tercihtir.",
              "en": "Anti-cheat games failing on Linux is not a technical deficiency of Linux. Kernel-level anti-cheat software is designed to hook directly into the Windows kernel; the equivalent is technically possible on Linux, and Easy Anti-Cheat and BattlEye already have Linux/Proton support. The problem is that the developer or publisher must enable that support per game. Most of the barrier is therefore a commercial and strategic choice, not a technical impossibility."
            }
          },
          {
            "type": "p",
            "text": {
              "tr": "Burada açıkça söylemek gerekir: sorun Linux kullanıcılarının ikinci sınıf müşteri sayılması, oyun pazarının birkaç dev şirketin ve kapalı ekosistemlerin tekelinde olmasıdır. Valve'ın Steam Deck ile Proton'u ciddiye alması, oyunların Linux'ta pekâlâ çalışabildiğini gösterdi. Buna rağmen bazı yayıncılar kernel anti-cheat'i desteklememeyi, Linux oyuncularını dışlamayı ya da rekabetçi avantajını korumak için platform kilidi kullanmayı seçiyor. Bu bir 'Linux oyunları sevmez' hikâyesi değil; desteklemeyen şirketlerin ve tekelci iş modelinin sonucudur.",
              "en": "It must be said plainly: the problem is that Linux users are treated as second-class customers and the game market is dominated by a handful of giants and closed ecosystems. Valve taking Proton seriously with the Steam Deck proved that games can absolutely run on Linux. Yet some publishers choose not to support kernel anti-cheat on Linux, exclude Linux players or keep platform lock-in to protect their advantage. This is not a story of 'Linux doesn't like games'; it is the result of vendors that refuse support and a monopolistic business model."
            }
          },
          {
            "type": "table",
            "headers": {
              "tr": [
                "Anti-cheat türü",
                "Linux/Proton durumu",
                "Gerçek sorumlu"
              ],
              "en": [
                "Anti-cheat type",
                "Linux/Proton status",
                "Who is really responsible"
              ]
            },
            "rows": {
              "tr": [
                [
                  "Sunucu taraflı kontroller",
                  "Genellikle sorunsuz",
                  "Oyunun kendi sunucu mantığı; istemci platformu önemli değil"
                ],
                [
                  "EAC / BattlEye",
                  "Destek mevcut; geliştirici açarsa çalışır",
                  "Oyun yayıncısının destek bayrağını açmaması"
                ],
                [
                  "Kernel seviyesi anti-cheat",
                  "Çoğunlukla Windows'a kilitli",
                  "Windows çekirdeğine bağımlı tasarım ve Linux desteği vermeyen şirket"
                ],
                [
                  "Mağaza / ekosistem kilidi",
                  "Yapay engeller",
                  "Tekelci iş modeli ve platform dışlaması"
                ]
              ],
              "en": [
                [
                  "Server-side checks",
                  "Usually fine",
                  "The game's own server logic; client platform is irrelevant"
                ],
                [
                  "EAC / BattlEye",
                  "Support exists; works if the developer enables it",
                  "The publisher not turning on the support flag"
                ],
                [
                  "Kernel-level anti-cheat",
                  "Mostly locked to Windows",
                  "Windows-kernel-dependent design and the vendor refusing Linux support"
                ],
                [
                  "Store / ecosystem lock-in",
                  "Artificial barriers",
                  "Monopolistic business model and platform exclusion"
                ]
              ]
            }
          },
          {
            "type": "callout",
            "tone": "warn",
            "title": {
              "tr": "Bu bir Linux kusuru değil, bilinçli bir dışlamadır",
              "en": "This is not a Linux flaw; it is deliberate exclusion"
            },
            "text": {
              "tr": "Bir oyun Linux'ta anti-cheat yüzünden açılmıyorsa önce Are We Anti-Cheat Yet kaydına bakın: destek 'No' ise suçlu Linux çekirdeği veya Proton değil, oyunu Linux'ta desteklememeyi seçen şirkettir. Kernel anti-cheat ayrıca Windows'ta da gizlilik ve güvenlik riski taşır; Linux tarafında bu riski almak zorunda değilsiniz.",
              "en": "If a game fails to start because of anti-cheat, check Are We Anti-Cheat Yet first: if support is 'No', the culprit is not the Linux kernel or Proton but the company choosing not to support Linux. Kernel anti-cheat also carries privacy and security risks on Windows; you are not obligated to accept that risk on Linux."
            }
          }
        ]
      },
      {
        "id": "steam-play-proton",
        "icon": "download",
        "title": {
          "tr": "Steam Play ve Proton ile ilk oyunu çalıştırmak",
          "en": "Running your first game with Steam Play and Proton"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "Steam, Linux'ta Proton'u yönetmek için en kolay yoldur. Steam'i kurduktan sonra Ayarlar → Uyumluluk bölümünden 'Diğer tüm başlıklar için Steam Play'i etkinleştir' seçeneğini açmanız gerekir; aksi halde Steam yalnızca yerel Linux sürümü olan oyunları gösterir. Oyunu indirdikten sonra Steam gerekli Proton sürümünü kendisi indirir. Bir oyun açılmazsa önce Proton sürümünü değiştirmeyi deneyin.",
              "en": "Steam is the easiest way to manage Proton on Linux. After installing Steam, enable 'Enable Steam Play for all other titles' under Settings → Compatibility; otherwise Steam only offers games with native Linux builds. Steam downloads the required Proton version after you install a game. If a game fails to launch, try changing its Proton version first."
            }
          },
          {
            "type": "code",
            "label": {
              "tr": "Steam kurulumu ve faydalı başlatma seçenekleri",
              "en": "Steam installation and useful launch options"
            },
            "text": "# Debian/Ubuntu (enable 32-bit architectures if your system needs it)\nsudo dpkg --add-architecture i386\nsudo apt update && sudo apt install -y steam-installer\n\n# Fedora/RHEL family: enable RPM Fusion first, then\nsudo dnf install -y steam\n\n# Flatpak alternative\nflatpak install flathub com.valvesoftware.Steam\n\n# Steam launch options examples (game Properties > Launch Options):\n# PROTON_LOG=1 %command%\n# MANGOHUD=1 gamemoderun %command%\n# WINE_FULLSCREEN_FSR=1 %command%",
            "note": {
              "tr": "Steam tescilli bir uygulamadır; Flatpak sürümünde oyun klasörlerinize erişim izinlerini kontrol edin. Dağıtımınızda paket adı farklıysa Steam'in resmî Linux kurulum sayfasına bakın.",
              "en": "Steam is proprietary; with the Flatpak build, check filesystem permissions for your game folders. If your distribution uses different package names, see Steam's official Linux installation page."
            }
          },
          {
            "type": "p",
            "text": {
              "tr": "Proton sürümleri arasında Stable, Experimental, Hotfix ve Proton GE bulunur. Yeni oyunlar genellikle güncel Proton'la daha iyi çalışır; bazı eski oyunlar ise belirli bir sürümü ister. ProtonDB'de bir oyunun sayfasını açıp raporlarda hangi Proton sürümünün kullanıldığına bakmak en pratik yöntemdir. Proton GE, topluluk tarafından hazırlanan ek yamalar içerir ve medya codec'leri veya yeni oyun düzeltmeleri için faydalı olabilir.",
              "en": "Proton versions include Stable, Experimental, Hotfix and Proton GE. New games usually work better with current Proton; some older games require a specific version. The most practical method is to open the game's ProtonDB page and note which Proton version the reports use. Proton GE is a community build with extra patches and can help with media codecs or newer game fixes."
            }
          },
          {
            "type": "links",
            "title": {
              "tr": "Oyunu çalıştırmadan önce kontrol edin",
              "en": "Check before launching"
            },
            "items": [
              {
                "href": "https://www.protondb.com/",
                "external": true,
                "label": "ProtonDB",
                "text": {
                  "tr": "Kullanıcıların oyun başına Proton raporları ve önerilen sürümler.",
                  "en": "User reports and recommended Proton versions per game."
                }
              },
              {
                "href": "https://areweanticheatyet.com/",
                "external": true,
                "label": "Are We Anti-Cheat Yet?",
                "text": {
                  "tr": "Oyunların anti-cheat destek durumlarını güncel olarak listeler.",
                  "en": "Tracks current anti-cheat support status for games."
                }
              }
            ]
          }
        ]
      },
      {
        "id": "non-steam-launchers",
        "icon": "package",
        "title": {
          "tr": "Lutris, Heroic ve Bottles: Steam dışı oyunlar",
          "en": "Lutris, Heroic and Bottles: games outside Steam"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "Steam dışındaki oyunlar için Lutris, Heroic Games Launcher ve Bottles en yaygın araçlardır. Lutris, kurulum betikleri (install script) sayesinde Wine yapılandırmasını otomatikleştirir; Heroic Epic Games, GOG ve Amazon Games hesaplarını yönetir; Bottles ise oyunları ve Windows uygulamalarını sandbox içinde ayrı şişelerde (bottle) çalıştırmaya odaklanır. Bu araçlar Windows oyunlarını 'bedava' yapmaz; yalnızca Wine/Proton yapılandırmasını kolaylaştırır.",
              "en": "For games outside Steam, Lutris, Heroic Games Launcher and Bottles are the most common tools. Lutris automates Wine configuration through install scripts; Heroic manages Epic Games, GOG and Amazon Games accounts; Bottles focuses on running games and Windows applications in isolated sandboxed bottles. These tools do not make Windows games 'free'; they simplify Wine/Proton configuration."
            }
          },
          {
            "type": "table",
            "headers": {
              "tr": [
                "Araç",
                "En uygun olduğu durum",
                "Dikkat edilmesi gereken"
              ],
              "en": [
                "Tool",
                "Best for",
                "What to watch"
              ]
            },
            "rows": {
              "tr": [
                [
                  "Lutris",
                  "GOG, eski oyunlar, kurulum betikli oyunlar",
                  "Topluluk betiklerini çalıştırmadan önce okuyun; sudo isteyen betiklerden kaçının"
                ],
                [
                  "Heroic Games Launcher",
                  "Epic, GOG ve Amazon hesapları",
                  "Proton/GE sürümünü ve prefix'i oyun başına seçin; anti-cheat oyunları yine çalışmaz"
                ],
                [
                  "Bottles",
                  "Windows uygulamaları, izole şişeler, deneme",
                  "Flatpak sandbox izinlerini gereğinden fazla açmayın"
                ],
                [
                  "Itch / native mağazalar",
                  "Bağımsız oyunlar ve Linux sürümleri",
                  "Önce yerel Linux sürümü olup olmadığına bakın"
                ]
              ],
              "en": [
                [
                  "Lutris",
                  "GOG, older games, scripted installs",
                  "Read community scripts before running; avoid scripts that ask for sudo"
                ],
                [
                  "Heroic Games Launcher",
                  "Epic, GOG and Amazon accounts",
                  "Choose Proton/GE per game; anti-cheat titles still will not run"
                ],
                [
                  "Bottles",
                  "Windows apps, isolated bottles, experiments",
                  "Do not over-grant Flatpak sandbox permissions"
                ],
                [
                  "Itch / native stores",
                  "Indie games and Linux builds",
                  "Check whether a native Linux build exists first"
                ]
              ]
            }
          },
          {
            "type": "code",
            "label": {
              "tr": "Flatpak ile oyun yöneticilerini kurma",
              "en": "Installing game managers with Flatpak"
            },
            "text": "# Install the three common game managers from Flathub\nflatpak install flathub net.lutris.Lutris\nflatpak install flathub com.heroicgameslauncher.hgl\nflatpak install flathub com.usebottles.bottles\n\n# List installed Flatpaks and check their permissions if something cannot access files\nflatpak list --app\nflatpak info --show-permissions net.lutris.Lutris",
            "note": {
              "tr": "Flatpak uygulama kimlikleri sürüme göre değişebilir; Flathub sayfasındaki güncel kimliği doğrulayın. Oyun dosyalarınızı her uygulamaya açmak yerine yalnızca gerekli klasörlere erişim verin.",
              "en": "Flatpak app IDs can change; verify the current ID on the Flathub page. Grant access only to the folders you need instead of exposing your entire home directory."
            }
          },
          {
            "type": "p",
            "text": {
              "tr": "Lutris kurulum betikleri topluluk tarafından yazılır; her betik güvenilir değildir. Bir betiği çalıştırmadan önce hangi dosyaları indirdiğine, hangi komutları çalıştırdığına ve neden sudo istediğine bakın. Oyunu resmî mağazasından veya kendi hesabınızdan kurun; korsan oyun ve 'ücretsiz anahtar' paketleri Linux'ta da en yaygın zararlı yazılım kaynaklarındandır.",
              "en": "Lutris install scripts are written by the community; not every script is trustworthy. Before running one, review what files it downloads, which commands it runs and why it needs sudo. Install games from their official store or your own account; pirated games and 'free key' bundles are common malware sources on Linux too."
            }
          }
        ]
      },
      {
        "id": "prefixes-files",
        "icon": "folder",
        "title": {
          "tr": "Wine önekleri, bağımlılıklar ve kayıt dosyaları",
          "en": "Wine prefixes, dependencies and save files"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "Wine her oyun veya uygulama için ayrı bir önek (prefix) kullanır: içinde sahte bir `C:` sürücüsü, kayıt defteri, DLL'ler ve oyunun Windows tarafındaki dosyaları bulunur. Steam'de bunlar `steamapps/compatdata/<appid>/pfx` altındadır. Bir oyun bozulduğunda öneki silmek oyunu sıfırlar ama kayıt dosyalarınızı da silebilir; bu yüzden önce kayıtların nerede olduğunu öğrenin ve yedek alın.",
              "en": "Wine gives each game or application its own prefix: a fake `C:` drive, registry, DLLs and Windows-side game files live inside. In Steam these are under `steamapps/compatdata/<appid>/pfx`. Deleting a prefix resets a game but may also erase saves; learn where saves live and back them up first."
            }
          },
          {
            "type": "code",
            "label": {
              "tr": "Protontricks ve önek inceleme",
              "en": "Protontricks and prefix inspection"
            },
            "text": "# Install Protontricks (Flatpak or distribution package)\nflatpak install flathub com.github.Matoking.protontricks\n\n# List Steam games that have a Proton prefix\nflatpak run com.github.Matoking.protontricks --list\n\n# Install common dependencies into one game's prefix (replace APPID)\nflatpak run com.github.Matoking.protontricks APPID vcrun2022 dotnet48\n\n# Inspect a prefix's drive_c and open Wine's registry editor\nls ~/.steam/steam/steamapps/compatdata/APPID/pfx/drive_c/\nWINEPREFIX=~/.local/share/wineprefixes/my-game winecfg",
            "note": {
              "tr": "Her oyuna rastgele `winetricks` paketi kurmak çakışma yaratabilir. Önce ProtonDB veya oyun topluluğunun önerdiği bağımlılıkları uygulayın; her değişiklikten önce önek klasörünü yedekleyin.",
              "en": "Installing random `winetricks` packages into every game can cause conflicts. Apply only dependencies recommended by ProtonDB or the game community, and back up the prefix folder before each change."
            }
          },
          {
            "type": "list",
            "items": [
              {
                "tr": "Kayıt dosyalarını önek içinde veya Steam Cloud'da kontrol edin; kritik kayıtları düzenli yedekleyin.",
                "en": "Check saves inside the prefix or Steam Cloud; back up critical saves regularly."
              },
              {
                "tr": "Bir oyunu sıfırlamadan önce `compatdata/<appid>` klasörünü yedekleyin.",
                "en": "Back up the `compatdata/<appid>` folder before resetting a game."
              },
              {
                "tr": "Gereksiz DLL kopyalamayın; DLL çakışmaları oyunu tamamen açılamaz hale getirebilir.",
                "en": "Do not copy DLLs randomly; DLL conflicts can prevent a game from starting."
              },
              {
                "tr": "Oyun güncellemesi sonrası çalışmıyorsa önce Proton sürümünü değiştirin, sonra dosya bütünlüğünü doğrulayın.",
                "en": "If a game breaks after an update, switch the Proton version first, then verify file integrity."
              }
            ]
          }
        ]
      },
      {
        "id": "graphics-performance",
        "icon": "zap",
        "title": {
          "tr": "Grafik sürücüleri, performans ve görüntü ayarları",
          "en": "Graphics drivers, performance and display settings"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "Linux'ta oyun performansının temeli doğru Vulkan sürücüsüdür. AMD kartlarda açık kaynak Mesa RADV sürücüsü, Intel'de ANV, NVIDIA'da resmî sürücü kullanılır. Eski veya kısıtlı sürücüler, 32-bit kütüphanelerin eksikliği ve shader önbelleği sorunları oyunların açılmamasına ya da düşük performansa yol açabilir. Oyun gereksinimlerini karşılamayan bir donanımda yazılım ayarı mucize yaratmaz; önce sürücü ve Vulkan desteğini doğrulayın.",
              "en": "Game performance on Linux rests on the right Vulkan driver. AMD cards use the open-source Mesa RADV driver, Intel uses ANV and NVIDIA uses the official driver. Old or restricted drivers, missing 32-bit libraries and shader-cache issues can prevent games from launching or cause low performance. Software tweaks cannot perform miracles on hardware below requirements; verify driver and Vulkan support first."
            }
          },
          {
            "type": "code",
            "label": {
              "tr": "Sürücü ve performans tanılama",
              "en": "Driver and performance diagnostics"
            },
            "text": "# Check GPU driver, Vulkan devices and OpenGL renderer\nvulkaninfo --summary 2>/dev/null | head -40\nglxinfo -B 2>/dev/null | grep -E 'OpenGL renderer|OpenGL version'\n\n# Check 32-bit graphics libraries on Debian/Ubuntu (common requirement)\ndpkg -l | grep -E 'mesa-vulkan-drivers|libvulkan1|vulkan-tools'\n\n# Launch a Steam game with MangoHud and GameMode\n# In Steam: Properties > Launch Options\nMANGOHUD=1 gamemoderun %command%\n\n# Capture a Proton debug log when a game fails\nPROTON_LOG=1 %command%\n# Log: ~/steam-<appid>.log (or current directory in some builds)",
            "note": {
              "tr": "32-bit kütüphaneler bazı 32-bit oyunlar için zorunludur; `i386` mimarisini eklemeden oyunlar sessizce açılmayabilir. NVIDIA kullanıyorsanız dağıtımınızın resmî NVIDIA sürücü paketini ve Vulkan bileşenini kurun.",
              "en": "32-bit libraries are required by some 32-bit games; without the `i386` architecture they may fail silently. On NVIDIA, install your distribution's official NVIDIA driver and Vulkan package."
            }
          },
          {
            "type": "table",
            "headers": {
              "tr": [
                "Belirti",
                "Olası neden",
                "İlk deneme"
              ],
              "en": [
                "Symptom",
                "Likely cause",
                "First try"
              ]
            },
            "rows": {
              "tr": [
                [
                  "Oyun açılmıyor / siyah ekran",
                  "Proton sürümü veya eksik bağımlılık",
                  "Başka Proton sürümü ve `PROTON_LOG=1`"
                ],
                [
                  "Düşük FPS / takılma",
                  "Sürücü, shader derleme, güç profili",
                  "Vulkan sürücüsünü güncelle, MangoHud/GameMode dene"
                ],
                [
                  "Metin veya video bozuk",
                  "Codec / Proton GE eksikliği",
                  "Proton GE veya oyunun önerdiği sürüm"
                ],
                [
                  "Kontrolcü çalışmıyor",
                  "Steam Input veya izin",
                  "Steam Input'u aç, `evtest` ile cihazı doğrula"
                ]
              ],
              "en": [
                [
                  "Game does not launch / black screen",
                  "Proton version or missing dependency",
                  "Try another Proton version and `PROTON_LOG=1`"
                ],
                [
                  "Low FPS / stutter",
                  "Driver, shader compilation, power profile",
                  "Update Vulkan driver, try MangoHud/GameMode"
                ],
                [
                  "Broken text or video",
                  "Missing codec / Proton GE",
                  "Use Proton GE or the version recommended by the game"
                ],
                [
                  "Controller not working",
                  "Steam Input or permissions",
                  "Enable Steam Input and verify the device with `evtest`"
                ]
              ]
            }
          }
        ]
      },
      {
        "id": "launchers-drm",
        "icon": "key",
        "title": {
          "tr": "Mağazalar, başlatıcılar ve DRM engelleri",
          "en": "Stores, launchers and DRM hurdles"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "Birçok Windows oyunu Steam dışında EA App, Ubisoft Connect, Battle.net, Epic Games Store veya GOG Galaxy gibi başlatıcılara bağımlıdır. Bu başlatıcıların bazıları Wine/Proton altında çalışır; bazıları ise güncelleme sonrası bozulabilir veya ek bağımlılık ister. Oyunun asıl exe'sini değil, başlatıcıyı kurup oyunu onun üzerinden açmak çoğu zaman gerekir. Steam dışı oyunlarda Heroic veya Lutris bu zinciri yönetmeyi kolaylaştırır.",
              "en": "Many Windows games depend on launchers such as EA App, Ubisoft Connect, Battle.net, Epic Games Store or GOG Galaxy. Some of these launchers work under Wine/Proton; others can break after updates or need extra dependencies. Often you must install the launcher and start the game through it, not run the game's exe directly. Heroic or Lutris make this chain easier for non-Steam games."
            }
          },
          {
            "type": "table",
            "headers": {
              "tr": [
                "Servis",
                "Linux'ta durum",
                "Pratik yaklaşım"
              ],
              "en": [
                "Service",
                "Status on Linux",
                "Practical approach"
              ]
            },
            "rows": {
              "tr": [
                [
                  "Steam",
                  "Birinci sınıf destek",
                  "Proton ve Steam Play ayarlarıyla kullanın"
                ],
                [
                  "Epic / GOG / Amazon",
                  "Heroic veya Lutris ile çoğunlukla çalışır",
                  "Heroic'te Proton sürümünü oyun başına seçin"
                ],
                [
                  "EA App / Ubisoft Connect",
                  "Değişken; ek bağımlılık ister",
                  "Lutris/Heroic kurulum betiği ve güncel rehber"
                ],
                [
                  "Battle.net",
                  "Çoğunlukla çalışır ama kırılgandır",
                  "Bottles/Lutris ile ayrı önek; güncelleme sonrası test"
                ],
                [
                  "Xbox Game Pass / Microsoft Store",
                  "Doğal destek yok",
                  "Cloud gaming veya Windows dual-boot"
                ]
              ],
              "en": [
                [
                  "Steam",
                  "First-class support",
                  "Use Proton and Steam Play settings"
                ],
                [
                  "Epic / GOG / Amazon",
                  "Mostly works via Heroic or Lutris",
                  "Choose Proton per game in Heroic"
                ],
                [
                  "EA App / Ubisoft Connect",
                  "Variable; needs extra dependencies",
                  "Use Lutris/Heroic installers and current guides"
                ],
                [
                  "Battle.net",
                  "Often works but fragile",
                  "Separate prefix via Bottles/Lutris; test after updates"
                ],
                [
                  "Xbox Game Pass / Microsoft Store",
                  "No native support",
                  "Cloud gaming or Windows dual-boot"
                ]
              ]
            }
          },
          {
            "type": "callout",
            "tone": "warn",
            "title": {
              "tr": "Denuvo ve anti-tamper her zaman uyumlu değil",
              "en": "Denuvo and anti-tamper are not always compatible"
            },
            "text": {
              "tr": "Bazı oyunlardaki DRM ve anti-tamper katmanları çevrimdışı veya çevrimiçi doğrulama gerektirebilir; oyun güncellemeleri Proton'u bozabilir. Oyunu satın almadan önce ProtonDB'deki güncel raporlara bakın ve iade süresini kaçırmayın.",
              "en": "DRM and anti-tamper layers in some games require online or offline verification; game updates can break Proton. Check recent ProtonDB reports before buying and keep the refund window in mind."
            }
          }
        ]
      },
      {
        "id": "anticheat-workarounds",
        "icon": "shield-check",
        "title": {
          "tr": "Anti-cheat engelinde gerçekten işe yarayan seçenekler",
          "en": "Options that actually work when anti-cheat blocks you"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "Kernel anti-cheatli bir oyunu Linux'ta çalıştırmak için 'bypass' araçları aramak genellikle zaman kaybıdır; üstelik hesap yasağı, kötü amaçlı yazılım ve oyun sözleşmesi ihlali riski taşır. Gerçekçi seçenekler sınırlıdır: oyun destekliyorsa EAC/BattlEye Proton desteğini kullanmak, çift önyüklemeli Windows kurmak, oyunu başka bir cihazda/cihazda bulut oyunla oynamak veya başka bir oyun tercih etmek. Linux topluluğunun baskısı ve Steam Deck pazarı, geliştiricileri destek açmaya iten en etkili güçtür.",
              "en": "Looking for 'bypass' tools to run a kernel anti-cheat game on Linux is usually a waste of time and risks account bans, malware and terms-of-service violations. The realistic options are limited: use EAC/BattlEye Proton support if the game enables it, dual-boot Windows, play through cloud gaming on another device, or choose another game. Community pressure and the Steam Deck market are the most effective forces pushing developers to enable support."
            }
          },
          {
            "type": "table",
            "headers": {
              "tr": [
                "Çözüm",
                "Ne zaman işe yarar?",
                "Bedeli / riski"
              ],
              "en": [
                "Option",
                "When does it work?",
                "Cost / risk"
              ]
            },
            "rows": {
              "tr": [
                [
                  "Geliştirici desteği açtıysa EAC/BattlEye",
                  "Oyun Are We Anti-Cheat Yet'te destekli görünüyorsa",
                  "Bazı oyunlarda kısmi özellik veya performans farkı"
                ],
                [
                  "Windows dual-boot",
                  "Tüm anti-cheat oyunları için en güvenilir yol",
                  "Disk alanı, güncelleme yükü, yeniden başlatma"
                ],
                [
                  "Bulut oyun",
                  "Güçlü internet ve uygun bölge varsa",
                  "Abonelik, gecikme, veri kullanımı"
                ],
                [
                  "Bypass / sahte çözümler",
                  "Neredeyse hiçbir zaman güvenilir değil",
                  "Ban, kötü amaçlı yazılım, hesap kaybı"
                ]
              ],
              "en": [
                [
                  "EAC/BattlEye when developer opts in",
                  "When the game is listed as supported on Are We Anti-Cheat Yet",
                  "Partial features or performance differences in some titles"
                ],
                [
                  "Windows dual-boot",
                  "Most reliable for all anti-cheat games",
                  "Disk space, update overhead, rebooting"
                ],
                [
                  "Cloud gaming",
                  "With strong internet and nearby region",
                  "Subscription, latency, data usage"
                ],
                [
                  "Bypass / fake workarounds",
                  "Almost never reliable",
                  "Bans, malware, account loss"
                ]
              ]
            }
          },
          {
            "type": "callout",
            "tone": "tip",
            "title": {
              "tr": "Geliştiriciye ve yayıncıya baskı yapın",
              "en": "Put pressure on developers and publishers"
            },
            "text": {
              "tr": "Hangi oyunun Linux desteği olmadığını Are We Anti-Cheat Yet üzerinden paylaşın, Steam forumlarında ve resmî geri bildirim kanallarında Linux/Steam Deck desteği talep edin. Bireysel kullanıcı sesi küçük görünse de topluluk talebi ve Steam Deck'in ticari başarısı karar vericileri etkiler.",
              "en": "Share which games lack Linux support via Are We Anti-Cheat Yet and ask for Linux/Steam Deck support on Steam forums and official feedback channels. Individual voices may seem small, but community demand and the Steam Deck's commercial success influence decision-makers."
            }
          }
        ]
      },
      {
        "id": "troubleshooting",
        "icon": "bug",
        "title": {
          "tr": "Sorun giderme: açılmayan oyun, siyah ekran ve kilitlenmeler",
          "en": "Troubleshooting: games that will not start, black screens and freezes"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "Bir oyun açılmıyorsa önce hatanın nerede olduğunu ayırın: Steam mi başlatamıyor, Proton mu çöküyor, oyun mu başlatıcıda kalıyor, yoksa anti-cheat mi engelliyor? `PROTON_LOG=1` ile başlatmak çoğu zaman gerçek hatayı log dosyasına yazar. ProtonDB'de aynı oyun için yazılan son çözümler çoğu zaman sizden önce aynı sorunu yaşayan birinin çözümünü içerir.",
              "en": "If a game will not start, first separate where the failure occurs: Steam cannot launch it, Proton crashes, the game hangs in a launcher or anti-cheat blocks it. Launching with `PROTON_LOG=1` usually writes the real error to a log file. Recent ProtonDB reports for the same game often contain a fix from someone who hit the same problem before you."
            }
          },
          {
            "type": "table",
            "headers": {
              "tr": [
                "Sorun",
                "Kontrol edilecekler",
                "Çözüm"
              ],
              "en": [
                "Problem",
                "What to check",
                "Fix"
              ]
            },
            "rows": {
              "tr": [
                [
                  "Oyun hiç başlamıyor",
                  "Proton sürümü, dosya bütünlüğü, anti-cheat",
                  "Proton değiştir, dosyaları doğrula, anti-cheat durumuna bak"
                ],
                [
                  "Launcher açılıyor, oyun açılmıyor",
                  "Başlatıcı içinden oyunu başlatma, ek DLL",
                  "Başlatıcıyı önek içinde çalıştır, gerekli bağımlılığı kur"
                ],
                [
                  "Performans düşük",
                  "Sürücü, çözünürlük, ölçekleme, arka plan",
                  "Vulkan sürücüsünü güncelle, FSR/çözünürlük düşür, MangoHud ile ölç"
                ],
                [
                  "Ses yok / bozuk",
                  "PulseAudio/PipeWire, Proton sürümü",
                  "Proton GE dene, oyun içi ses aygıtını değiştir"
                ],
                [
                  "Kontrolcü tanınmıyor",
                  "Steam Input, udev izinleri, kablosuz",
                  "Steam Input'u aç, `evtest`/`bluetoothctl` ile doğrula"
                ]
              ],
              "en": [
                [
                  "Game never starts",
                  "Proton version, file integrity, anti-cheat",
                  "Change Proton, verify files, check anti-cheat status"
                ],
                [
                  "Launcher opens, game does not",
                  "Start from the launcher, missing DLL",
                  "Run the launcher inside the prefix and install needed dependencies"
                ],
                [
                  "Low performance",
                  "Driver, resolution, scaling, background",
                  "Update Vulkan driver, lower resolution/FSR, measure with MangoHud"
                ],
                [
                  "No or broken audio",
                  "PulseAudio/PipeWire, Proton version",
                  "Try Proton GE and change the in-game audio device"
                ],
                [
                  "Controller not detected",
                  "Steam Input, udev permissions, wireless",
                  "Enable Steam Input and verify with `evtest`/`bluetoothctl`"
                ]
              ]
            }
          },
          {
            "type": "code",
            "label": {
              "tr": "Log toplama ve hızlı kontroller",
              "en": "Collecting logs and quick checks"
            },
            "text": "# Start a game with Proton logging from Steam launch options:\n# PROTON_LOG=1 %command%\n\n# Find recent Proton logs (path can vary by Steam install)\nfind ~/.steam ~/.local/share/Steam -maxdepth 3 -name 'steam-*.log' -mmin -30 2>/dev/null\n\n# Verify Vulkan, GPU and running compositor/game processes\nvulkaninfo --summary 2>/dev/null | head -30\nnvidia-smi 2>/dev/null || rocm-smi 2>/dev/null\nps aux | grep -Ei 'steam|proton|wine' | head -20\n\n# Controller test (install evtest first)\nsudo evtest",
            "note": {
              "tr": "Loglarda kullanıcı adı, dosya yolu veya sistem bilgisi görünebilir; bir foruma yapıştırmadan önce kişisel bilgileri temizleyin.",
              "en": "Logs may contain usernames, file paths or system details; redact personal information before pasting them into a forum."
            }
          },
          {
            "type": "steps",
            "items": [
              {
                "tr": "Oyunun ProtonDB ve Are We Anti-Cheat Yet sayfalarını kontrol edin.",
                "en": "Check the game's ProtonDB and Are We Anti-Cheat Yet pages."
              },
              {
                "tr": "Steam'de dosya bütünlüğünü doğrulayın ve farklı bir Proton sürümü deneyin.",
                "en": "Verify file integrity in Steam and try another Proton version."
              },
              {
                "tr": "Log dosyasını inceleyin; hata mesajını ProtonDB'de arayın.",
                "en": "Inspect the log and search the error message on ProtonDB."
              },
              {
                "tr": "Gerekirse öneki yedekleyip yeni bir önekle test edin.",
                "en": "If needed, back up the prefix and test with a fresh prefix."
              },
              {
                "tr": "Sorun anti-cheat ise bypass denemeyin; alternatifleri değerlendirin.",
                "en": "If the issue is anti-cheat, do not attempt a bypass; evaluate alternatives."
              }
            ]
          }
        ]
      },
      {
        "id": "legal-safety",
        "icon": "lock",
        "title": {
          "tr": "Güvenlik, yasal oyun ve performans ipuçları",
          "en": "Security, legitimate games and performance tips"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "Linux'ta oyun yüklerken de Windows'taki kadar dikkatli olun: oyunları yalnızca Steam, Epic, GOG, itch.io gibi resmî mağazalardan veya güvendiğiniz geliştiricinin sitesinden indirin. Korsan oyunlar, 'ücretsiz anahtar' siteleri, bilinmeyen Discord bağlantıları ve rastgele trainer'lar hesap ve veri güvenliğinizi tehdit eder. Lutris betiklerini ve Bottles şişelerine eklenen DLL'leri çalıştırmadan önce inceleyin.",
              "en": "Be as careful installing games on Linux as on Windows: download games only from official stores such as Steam, Epic, GOG or itch.io, or from the developer's trusted site. Pirated games, 'free key' sites, random Discord links and unknown trainers threaten your account and data. Review Lutris scripts and DLLs added to Bottles before running them."
            }
          },
          {
            "type": "list",
            "items": [
              {
                "tr": "Oyun kayıtlarınızı ve öneklerinizi düzenli yedekleyin; Steam Cloud tek başına yeterli değildir.",
                "en": "Back up saves and prefixes regularly; Steam Cloud alone is not enough."
              },
              {
                "tr": "Laptopta oyun oynarken güç profilini ve fan eğrisini ayarlayın; sıcaklıkları izleyin.",
                "en": "On laptops adjust the power profile and fan curve; monitor temperatures."
              },
              {
                "tr": "Proton GE gibi topluluk araçlarını resmî GitHub sürümlerinden indirin.",
                "en": "Download community tools such as Proton GE from their official GitHub releases."
              },
              {
                "tr": "Çevrimiçi oyunlarda anti-cheat kurallarına uyun; bypass araçları hesabınızı riske atar.",
                "en": "Follow anti-cheat rules in online games; bypass tools risk your account."
              }
            ]
          },
          {
            "type": "callout",
            "tone": "warn",
            "title": {
              "tr": "Korsan oyun ve sahte Proton paketleri",
              "en": "Pirated games and fake Proton packages"
            },
            "text": {
              "tr": "İnternette 'Proton ile her oyunu açan paket' adı altında paylaşılan dosyalar zararlı yazılım içerebilir. Proton'u yalnızca Steam üzerinden, Proton GE'yi resmî GitHub sürümlerinden veya ProtonUp-Qt/ProtonPlus gibi güvenilir yöneticilerden kurun.",
              "en": "Files shared as 'a package that runs every game with Proton' may contain malware. Install Proton only through Steam, and Proton GE from official GitHub releases or trusted managers such as ProtonUp-Qt/ProtonPlus."
            }
          }
        ]
      },
      {
        "id": "checklist",
        "icon": "list",
        "title": {
          "tr": "Karar ve kurulum kontrol listesi",
          "en": "Decision and setup checklist"
        },
        "blocks": [
          {
            "type": "checklist",
            "items": [
              {
                "tr": "Oyun türünü ve Steam Deck rozetini kontrol ettim; ProtonDB'de son raporlara baktım.",
                "en": "I checked the game type and Steam Deck badge, and reviewed recent ProtonDB reports."
              },
              {
                "tr": "Çok oyunculu oyunsa Are We Anti-Cheat Yet kaydını ve destek durumunu doğruladım.",
                "en": "For multiplayer games I checked Are We Anti-Cheat Yet and the support status."
              },
              {
                "tr": "Steam Play'i tüm başlıklar için açtım ve uygun Proton sürümünü seçtim.",
                "en": "I enabled Steam Play for all titles and selected an appropriate Proton version."
              },
              {
                "tr": "Steam dışı oyunlar için Lutris/Heroic/Bottles tercihini ve güvenlik notlarını inceledim.",
                "en": "For non-Steam games I reviewed the Lutris/Heroic/Bottles choice and security notes."
              },
              {
                "tr": "Vulkan sürücüsünü, 32-bit kütüphaneleri ve oyun öncesi tanılama komutlarını kontrol ettim.",
                "en": "I verified the Vulkan driver, 32-bit libraries and pre-game diagnostics."
              },
              {
                "tr": "Kayıt dosyalarını ve önekleri yedekledim; gerekirse geri dönüş planım var.",
                "en": "I backed up saves and prefixes and have a rollback plan if needed."
              },
              {
                "tr": "Anti-cheat engelinde bypass denemeden gerçekçi alternatifleri değerlendirdim.",
                "en": "For anti-cheat blocks I considered realistic alternatives instead of bypasses."
              },
              {
                "tr": "Oyunu resmî mağazasından edindim; korsan/trainer kaynaklı risklerden kaçındım.",
                "en": "I obtained the game from an official store and avoided piracy/trainer risks."
              }
            ]
          },
          {
            "type": "links",
            "title": {
              "tr": "İlgili PickFOSS rehberleri",
              "en": "Related PickFOSS guides"
            },
            "items": [
              {
                "href": "article.html?id=linux-gaming-guide",
                "external": false,
                "label": {
                  "tr": "Linux oyun rehberi",
                  "en": "Linux gaming guide"
                },
                "text": {
                  "tr": "Steam, Proton sürümleri, Wine, Lutris ve dağıtım karşılaştırması",
                  "en": "Steam, Proton versions, Wine, Lutris and distro comparison"
                }
              },
              {
                "href": "article.html?id=linux-game-console",
                "external": false,
                "label": {
                  "tr": "Linux'u oyun konsoluna çevir",
                  "en": "Turn Linux into a game console"
                },
                "text": {
                  "tr": "Bazzite, ChimeraOS, EmuDeck ve koltukta oyun deneyimi",
                  "en": "Bazzite, ChimeraOS, EmuDeck and couch gaming"
                }
              },
              {
                "href": "article.html?id=linux-firewall-and-networking-basics",
                "external": false,
                "label": {
                  "tr": "Güvenlik duvarı ve ağ temelleri",
                  "en": "Firewall and networking basics"
                },
                "text": {
                  "tr": "İndirdiğiniz dosyaları ve ağ erişimini güvenli tutma",
                  "en": "Keeping downloads and network access secure"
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
              "tr": "Yazılı adımları görsel olarak takip etmek isterseniz aşağıdaki iki videoyu kullanabilirsiniz. İlk video İngilizce olarak Linux'ta Steam, Epic, Ubisoft, Origin, Battle.net ve GOG oyunlarını nasıl çalıştıracağınızı kapsamlı biçimde anlatır; ikinci video Türkçe olarak Linux'ta oyun oynamak için bilmeniz gereken her şeyi güncel bir bakışla özetler.",
              "en": "Use the two videos below to follow the written steps visually. The first is a comprehensive English guide to playing Steam, Epic, Ubisoft, Origin, Battle.net and GOG games on Linux; the second summarises everything you need to know about gaming on Linux in Turkish."
            }
          },
          {
            "type": "videos",
            "items": [
              {
                "id": "v9tb1gTTbJE",
                "url": "https://www.youtube.com/watch?v=v9tb1gTTbJE",
                "title": {
                  "tr": "THE GAMING ON LINUX GUIDE: How to play anything: Steam, Epic, Ubisoft, Origin, Battle.net, GoG...",
                  "en": "THE GAMING ON LINUX GUIDE: How to play anything: Steam, Epic, Ubisoft, Origin, Battle.net, GoG..."
                },
                "source": {
                  "tr": "The Linux Experiment (İngilizce)",
                  "en": "The Linux Experiment (English)"
                },
                "description": {
                  "tr": "Steam, Epic, Ubisoft, Origin, Battle.net ve GOG oyunlarını Linux'ta çalıştırmak için kapsamlı rehber.",
                  "en": "A comprehensive guide to running Steam, Epic, Ubisoft, Origin, Battle.net and GOG games on Linux."
                }
              },
              {
                "id": "n9fhjlIxvjU",
                "url": "https://www.youtube.com/watch?v=n9fhjlIxvjU",
                "title": {
                  "tr": "Linux'ta Oyun Oynamak İçin Bilmen Gereken HER ŞEY",
                  "en": "Linux'ta Oyun Oynamak İçin Bilmen Gereken HER ŞEY"
                },
                "source": {
                  "tr": "Yusuf İpek (Türkçe)",
                  "en": "Yusuf İpek (Turkish)"
                },
                "description": {
                  "tr": "Linux'ta oyun oynamaya başlarken bilinmesi gereken temel kavramları ve pratik yolları anlatır.",
                  "en": "Explains the essential concepts and practical paths for getting started with gaming on Linux."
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
              "tr": "İki ek kaynak: ilki İngilizce olarak Linux anti-cheat durumunu 2026 itibarıyla değerlendirir ve hangi oyunların gerçekten çalıştığını tartışır; ikincisi Türkçe olarak bir dizüstü bilgisayarda Linux'ta oyun kurulumu ve FPS testini gösterir.",
              "en": "Two extras: the first reviews the Linux anti-cheat landscape in 2026 and discusses which games actually work in English; the second demonstrates game setup and an FPS test on a laptop in Turkish."
            },
            "items": [
              {
                "id": "a4GB11Sd8HM",
                "url": "https://www.youtube.com/watch?v=a4GB11Sd8HM",
                "title": {
                  "tr": "Linux Anti-Cheat in 2026 | Things Are Improving! But Which Ones Actually Work?",
                  "en": "Linux Anti-Cheat in 2026 | Things Are Improving! But Which Ones Actually Work?"
                },
                "source": {
                  "tr": "LinuxNext (İngilizce)",
                  "en": "LinuxNext (English)"
                },
                "description": {
                  "tr": "Anti-cheat desteklerindeki değişimi ve hangi oyunların Linux'ta gerçekten çalıştığını inceler.",
                  "en": "Reviews changes in anti-cheat support and which games actually work on Linux."
                }
              },
              {
                "id": "TKoUAVrGgwM",
                "url": "https://www.youtube.com/watch?v=TKoUAVrGgwM",
                "title": {
                  "tr": "Linux'ta Oyun Nasıl Oynanır? Laptopta Kolay Kurulum Rehberi ve FPS Testi",
                  "en": "Linux'ta Oyun Nasıl Oynanır? Laptopta Kolay Kurulum Rehberi ve FPS Testi"
                },
                "source": {
                  "tr": "Frekans TV (Türkçe)",
                  "en": "Frekans TV (Turkish)"
                },
                "description": {
                  "tr": "Türkçe olarak dizüstü bilgisayarda Linux oyun kurulumunu ve FPS testini gösterir.",
                  "en": "Shows Linux game setup and an FPS test on a laptop in Turkish."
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
              "tr": "Oyun uyumluluğunu doğrulamak, Proton sürümlerini takip etmek ve topluluk çözümlerine ulaşmak için aşağıdaki sekiz güvenilir kaynağı kullanabilirsiniz. Satın alma öncesi güncel ProtonDB ve anti-cheat kayıtlarını kontrol etmeyi alışkanlık haline getirin.",
              "en": "Use the eight trusted sources below to verify game compatibility, track Proton versions and reach community solutions. Make a habit of checking current ProtonDB and anti-cheat records before buying."
            }
          },
          {
            "type": "links",
            "items": [
              {
                "href": "https://www.protondb.com/",
                "external": true,
                "label": "ProtonDB",
                "text": {
                  "tr": "Oyun başına topluluk uyumluluk raporları ve önerilen Proton sürümleri.",
                  "en": "Community compatibility reports and recommended Proton versions per game."
                }
              },
              {
                "href": "https://areweanticheatyet.com/",
                "external": true,
                "label": "Are We Anti-Cheat Yet?",
                "text": {
                  "tr": "Oyunların anti-cheat destek durumunu ve nedenlerini güncel olarak izler.",
                  "en": "Tracks anti-cheat support status and reasons for games."
                }
              },
              {
                "href": "https://github.com/ValveSoftware/Proton",
                "external": true,
                "label": "ValveSoftware/Proton (GitHub)",
                "text": {
                  "tr": "Proton kaynak kodu, sürüm notları ve sorun takibi.",
                  "en": "Proton source code, release notes and issue tracking."
                }
              },
              {
                "href": "https://github.com/GloriousEggroll/proton-ge-custom",
                "external": true,
                "label": "Proton GE Custom (GitHub)",
                "text": {
                  "tr": "Topluluk yamaları içeren Proton GE sürümlerinin resmî deposu.",
                  "en": "Official repository for Proton GE builds with community patches."
                }
              },
              {
                "href": "https://www.winehq.org/",
                "external": true,
                "label": "WineHQ",
                "text": {
                  "tr": "Wine projesinin resmî sitesi, belgeleri ve uygulama veritabanı.",
                  "en": "Official Wine project site, documentation and application database."
                }
              },
              {
                "href": "https://lutris.net/",
                "external": true,
                "label": "Lutris",
                "text": {
                  "tr": "Kurulum betikleri, oyun kütüphanesi ve topluluk veritabanı.",
                  "en": "Install scripts, game library and community database."
                }
              },
              {
                "href": "https://heroicgameslauncher.com/",
                "external": true,
                "label": "Heroic Games Launcher",
                "text": {
                  "tr": "Epic, GOG ve Amazon oyunlarını Linux'ta yönetmek için açık kaynak başlatıcı.",
                  "en": "Open-source launcher for managing Epic, GOG and Amazon games on Linux."
                }
              },
              {
                "href": "https://www.pcgamingwiki.com/wiki/Home",
                "external": true,
                "label": "PCGamingWiki",
                "text": {
                  "tr": "Oyunların motoru, DRM, anti-cheat ve sorun giderme notları.",
                  "en": "Game engine, DRM, anti-cheat and troubleshooting notes."
                }
              }
            ]
          }
        ]
      }
    ]
  }
]);
