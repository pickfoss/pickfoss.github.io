window.LP = window.LP || {};

LP.data.addArticles([
{
    id: "linux-gaming-guide",
    category: "gaming",
    pinned: true,
    order: 6,
    icon: "gamepad-2",
    tone: "amber",
    published: "2026-12-23",
    updated: "2026-12-23",
    readingTime: 34,
    level: { tr: "Başlangıç", en: "Beginner" },
    title: {
      tr: "Linux'ta Oyun Rehberi: Steam, Proton, Lutris, Wine ve Heroic ile Adım Adım Oyun",
      en: "Linux Gaming Guide: Steam, Proton, Lutris, Wine, and Heroic Step by Step"
    },
    summary: {
      tr: "Linux'ta oyun oynamanın eksiksiz rehberi: Steam ve Steam Play, Proton sürümleri (Stable, Experimental, Hotfix, GE-Proton), Wine 11, Lutris, Heroic Games Launcher, Bottles, performans araçları, emülatörler ve Bazzite, CachyOS, Nobara karşılaştırmasıyla kurulum, ayar, güvenlik ve sorun giderme. İngilizce ve Türkçe video kaynakları dahil.",
      en: "The complete guide to gaming on Linux: Steam and Steam Play, Proton versions (Stable, Experimental, Hotfix, GE-Proton), Wine 11, Lutris, Heroic Games Launcher, Bottles, performance tools, emulators, and a comparison of Bazzite, CachyOS, and Nobara — with setup, tuning, security, troubleshooting, and English and Turkish video sources."
    },
    highlights: {
      tr: [
        "Steam, Steam Play ve Proton sürümleri: Stable 11.0-3, Experimental, Hotfix ve GE-Proton 11-19 ne zaman seçilmeli?",
        "Wine 11 ve prefix mantığı; winetricks, Protontricks, Bottles ve güvenli kullanım",
        "Lutris ve Heroic Games Launcher ile Steam dışı, Epic, GOG ve Amazon oyunları",
        "MangoHud, GameMode, Gamescope, HDR/VRR/FSR ve ölçülü performans ayarları",
        "Bazzite, CachyOS ve Nobara: üç oyun dağıtımının ayrıntılı karşılaştırması",
        "Anti-cheat gerçeği, yedekleme, güvenlik, sorun giderme ve İngilizce/Türkçe video kaynakları"
      ],
      en: [
        "Steam, Steam Play, and Proton versions: when to pick Stable 11.0-3, Experimental, Hotfix, or GE-Proton 11-19",
        "Wine 11 and the prefix model; winetricks, Protontricks, Bottles, and safe usage",
        "Lutris and Heroic Games Launcher for non-Steam, Epic, GOG, and Amazon games",
        "MangoHud, GameMode, Gamescope, HDR/VRR/FSR, and measured performance tuning",
        "Bazzite, CachyOS, and Nobara: a detailed comparison of three gaming distributions",
        "The anti-cheat reality, backups, security, troubleshooting, and English/Turkish video sources"
      ]
    },
    tags: {
      tr: ["Linux Oyun", "Steam", "Proton", "Wine", "Lutris", "Heroic", "Oyun", "Rehber"],
      en: ["Linux Gaming", "Steam", "Proton", "Wine", "Lutris", "Heroic", "Gaming", "Guide"]
    },
    sections: [
      {
        id: "why-linux-gaming",
        icon: "gamepad-2",
        title: {
          tr: "Linux'ta oyun oynamak 2026'da neden gerçekçi? Önce beklentileri netleştirin",
          en: "Is Linux gaming realistic in 2026? Setting expectations first"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "Linux'ta oyun oynamak artık bir deney değil, Steam Deck ve SteamOS sayesinde Valve'nin yıllardır üzerinde çalıştığı olgun bir alan. Steam'in Windows oyunlarını Linux'ta çalıştıran Steam Play/Proton katmanı, topluluk tarafından bakımı yapılan GE-Proton ve Wine-GE sürümleri, Lutris ve Heroic Games Launcher gibi başlatıcılar sayesinde Windows'ta oynadığınız oyunların büyük çoğunluğu Linux'ta da açılıyor. Ancak bu, “her oyun sorunsuz açılır” demek değil: özellikle çekirdek seviyesinde anti-cheat kullanan çevrimiçi oyunlar, bazı yeni çıkışlar ve kopya koruması tuhaf davranan başlıklar hâlâ Linux'ta çalışmayabilir.",
              en: "Gaming on Linux is no longer an experiment: thanks to the Steam Deck and SteamOS, it is a mature field Valve has invested in for years. Steam Play/Proton, which runs Windows games on Linux, community-maintained GE-Proton and Wine-GE builds, and launchers such as Lutris and Heroic Games Launcher mean the vast majority of games you played on Windows will also open on Linux. That does not mean every game will run flawlessly: online titles using kernel-level anti-cheat, some brand-new releases, and a few titles with unusual copy protection still may not work."
            }
          },
          {
            type: "table",
            headers: {
              tr: ["Oyun türü", "Önerilen yol", "Gerçekçi beklenti"],
              en: ["Game type", "Recommended path", "Realistic expectation"]
            },
            rows: {
              tr: [
                ["Linux için yerel çıkan oyunlar", "Steam, GOG, itch.io veya dağıtım deposu", "Genellikle doğrudan çalışır; performans Windows ile başa baş olabilir."],
                ["Steam'deki Windows oyunları (DirectX 9/10/11/12)", "Steam + Steam Play/Proton", "Çoğu oyun çalışır; oyun başına Proton sürümü değişebilir, ProtonDB'ye bakın."],
                ["Epic Games, GOG ve Amazon oyunları", "Heroic Games Launcher + Wine-GE veya GE-Proton", "Hesap ve indirme Heroic içinde; kurulum Steam kadar pürüzsüz olmayabilir."],
                ["Steam dışı .exe kurulumları ve eski oyunlar", "Lutris, Bottles veya doğrudan Wine", "Kurulum scripti veya prefix ayarı gerekir; biraz sabır ister."],
                ["Klasik konsol oyunları", "RetroArch, PCSX2, DuckStation, RPCS3, EmuDeck", "BIOS ve ROM dosyalarının yasal olarak sizin olması gerekir."],
                ["Çekirdek seviyesi anti-cheat kullanan çevrimiçi oyunlar", "Çoğunlukla Windows veya dual boot", "İstisnalar var ama evrensel destek yok; atlatma araçlarına güvenmeyin."]
              ],
              en: [
                ["Games released natively for Linux", "Steam, GOG, itch.io, or a distro repository", "Usually runs directly; performance can match Windows."],
                ["Windows games on Steam (DirectX 9/10/11/12)", "Steam + Steam Play/Proton", "Most run; the best Proton version varies per game, so check ProtonDB."],
                ["Epic Games, GOG, and Amazon games", "Heroic Games Launcher + Wine-GE or GE-Proton", "Accounts and downloads live in Heroic; setup may not be as seamless as Steam."],
                ["Non-Steam .exe installers and older games", "Lutris, Bottles, or plain Wine", "Needs an install script or prefix tweaks; some patience required."],
                ["Classic console games", "RetroArch, PCSX2, DuckStation, RPCS3, EmuDeck", "BIOS and ROM files must be legally yours."],
                ["Online games with kernel-level anti-cheat", "Usually Windows or dual boot", "Exceptions exist, but support is not universal; do not rely on bypass tools."]
              ]
            }
          },
          {
            type: "checklist",
            items: [
              {
                tr: "Oyunun Steam'de “Steam Deck Verified” veya “Playable” etiketi taşıması iyi bir başlangıç işaretidir; oyunun Linux'ta çalışacağına dair güçlü bir ipucudur.",
                en: "A game carrying the Steam Deck Verified or Playable badge is a good early sign that it will work on Linux."
              },
              {
                tr: "ProtonDB'de oyunun sayfasına bakın; son 30 gün içindeki raporlar ve kullanıcıların yazdığı başlatma seçenekleri en güncel bilgiyi verir.",
                en: "Check the game's ProtonDB page; reports from the last 30 days and user-posted launch options are the most current signal."
              },
              {
                tr: "Çevrimiçi rekabetçi oyun oynuyorsanız AreWeAntiCheatYet sitesinden oyunun anti-cheat durumunu mutlaka kontrol edin.",
                en: "If you play competitive online games, always check the game's anti-cheat status on AreWeAntiCheatYet."
              },
              {
                tr: "Yerel/Linux sürümü olan oyunları mümkünse yerel sürümden oynayın; Proton, Windows sürümünü çalıştırmak içindir, her zaman ilk tercih olmamalıdır.",
                en: "When a game has a native Linux build, prefer it where practical; Proton exists to run the Windows build and should not always be the first choice."
              }
            ]
          },
          {
            type: "callout",
            tone: "warn",
            title: {
              tr: "Her oyun açılmaz ve anti-cheat aşılamaz",
              en: "Not every game runs, and anti-cheat cannot be bypassed"
            },
            text: {
              tr: "Easy Anti-Cheat ve BattlEye gibi sistemlerin çekirdek seviyesindeki sürümleri Linux'ta çalışmayı desteklemez; oyunun Linux desteği geliştirici tarafından özellikle açılmadıkça oyun başlamaz. 2026'da bazı oyunlarda EAC için Linux desteği ve deneysel çekirdek çalışmaları görülse de bu evrensel bir çözüm değil, oyun bazlı bir istisnadır. Anti-cheat'ı devre dışı bırakma, sanal makinede gizleme veya korsan çalıştırıcılar hem hesap yasağına hem de güvenlik riskine yol açar; bu rehber bunları önermez.",
              en: "Kernel-level anti-cheat such as Easy Anti-Cheat and BattlEye does not support running under Linux unless the developer explicitly enables Linux support for that game. Even with some 2026 EAC Linux work and experimental kernels, this is not a universal fix but a per-game exception. Disabling anti-cheat, hiding a VM, or using cracked launchers risks account bans and malware; this guide does not recommend them."
            }
          },
          {
            type: "callout",
            tone: "tip",
            title: {
              tr: "Önce tek bir oyunla başlayın",
              en: "Start with one game"
            },
            text: {
              tr: "Dağıtım değiştirmek, onlarca Proton sürümü indirmek veya aynı anda beş başlatıcı kurmak yerine iyi çalıştığı bilinen tek bir oyunla başlayın. O oyunu çalıştırıp akıcı oynadıktan sonra ikinci oyuna, ardından Steam dışı bir oyuna geçin. Bu sıralama sorun çıktığında hangi değişikliğin sebep olduğunu bulmayı çok kolaylaştırır.",
              en: "Instead of hopping distributions, downloading dozens of Proton builds, or installing five launchers at once, start with a single game known to work well. Once it runs smoothly, move to a second game and then to one outside Steam. This order makes it far easier to identify what changed when something breaks."
            }
          }
        ]
      },
      {
        id: "concepts-and-layers",
        icon: "layers",
        title: {
          tr: "Teknoloji haritası: Linux, Vulkan, DXVK, Wine ve Proton nasıl birlikte çalışır?",
          en: "The technology map: how Linux, Vulkan, DXVK, Wine, and Proton fit together"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "Linux'ta oyun oynarken karşınıza çıkan araçların çoğu birbirinin alternatifi değil, aynı zincirin farklı halkalarıdır. Windows oyunları doğrudan Linux çekirdeğini anlamaz: DirectX çağrılarının Vulkan'a, Windows API'lerinin de Linux sistem çağrılarına çevrilmesi gerekir. Bu çeviriyi DXVK, VKD3D-Proton ve Wine yapar; Proton ise bunları Steam ile birlikte paketleyip oyunun tek tuşla açılmasını sağlar. Bu tabloyu anlamak, “neden bu oyun açılmıyor?” sorusunun cevabını yarı yarıya verir.",
              en: "Most tools you meet while gaming on Linux are not alternatives to each other; they are different links in the same chain. Windows games do not understand the Linux kernel directly: DirectX calls must be translated to Vulkan and Windows APIs to Linux system calls. DXVK, VKD3D-Proton, and Wine perform that translation, while Proton bundles them with Steam so a game starts with one click. Understanding this map answers half of every “why doesn't this game launch?” question."
            }
          },
          {
            type: "table",
            headers: {
              tr: ["Katman", "Görevi", "Nerede karşınıza çıkar?"],
              en: ["Layer", "What it does", "Where you meet it"]
            },
            rows: {
              tr: [
                ["Linux çekirdeği ve GPU sürücüsü", "Donanımı yönetir, Vulkan ve OpenGL sürücülerini sunar", "En altta çalışır; sürücü sorunları tüm oyunları etkiler."],
                ["Vulkan", "Modern GPU'ya düşük seviyeli grafik ve hesaplama API'si", "DXVK, VKD3D-Proton, Proton ve emülatörlerin ortak zemini."],
                ["DXVK", "Direct3D 9/10/11 çağrılarını Vulkan'a çevirir", "DirectX 9–11 Windows oyunlarının performansını belirler."],
                ["VKD3D-Proton", "Direct3D 12 çağrılarını Vulkan'a çevirir", "DirectX 12 oyunlarında kullanılır; DX12 oyunlarında DXVK yoktur."],
                ["Wine", "Windows API'lerini POSIX/Linux karşılıklarına çevirir; .exe çalıştırır", "DirectX dışındaki Windows bağımlılıkları, launcher'lar, ses ve giriş."],
                ["Proton", "Valve'nin Wine + DXVK + VKD3D-Proton + Steam entegrasyonu", "Steam'de oyun özelliklerindeki Uyumluluk sekmesi."],
                ["GE-Proton / Wine-GE", "Topluluk yamaları, ek medya kodekleri ve düzeltmelerle derlenmiş sürümler", "ProtonUp-Qt, ProtonPlus, Heroic ve Lutris'te seçilebilir."],
                ["Steam Linux Runtime", "Oyunun dağıtımdan bağımsız çalışması için kapsayıcı ortam", "Steam oyunlarının arka plandaki çalışma zamanı; genellikle görünmez."],
                ["Lutris, Heroic, Bottles", "Farklı kaynaklardan oyunları indirip uygun Wine/Proton ayarlarıyla başlatan yöneticiler", "Steam dışı oyunlar ve farklı mağazalar için kullanılır."],
                ["MangoHud, GameMode, Gamescope", "FPS ölçümü, sistem önceliği ve pencere/kompozisyon yönetimi", "Başlatma seçeneklerinde veya Bazzite/SteamOS içinde hazır gelir."]
              ],
              en: [
                ["Linux kernel and GPU driver", "Manages hardware and exposes Vulkan and OpenGL drivers", "Runs underneath everything; driver problems affect every game."],
                ["Vulkan", "Low-level graphics and compute API for modern GPUs", "The shared foundation for DXVK, VKD3D-Proton, Proton, and emulators."],
                ["DXVK", "Translates Direct3D 9/10/11 calls to Vulkan", "Determines performance for DirectX 9–11 Windows games."],
                ["VKD3D-Proton", "Translates Direct3D 12 calls to Vulkan", "Used by DirectX 12 games; DXVK does not handle DX12."],
                ["Wine", "Maps Windows APIs to POSIX/Linux equivalents and runs .exe files", "Non-DirectX Windows dependencies, launchers, audio, and input."],
                ["Proton", "Valve's integration of Wine + DXVK + VKD3D-Proton + Steam", "The Compatibility tab in a Steam game's Properties."],
                ["GE-Proton / Wine-GE", "Builds with community patches, extra media codecs, and fixes", "Selectable in ProtonUp-Qt, ProtonPlus, Heroic, and Lutris."],
                ["Steam Linux Runtime", "A container environment so games run consistently across distros", "The background runtime for Steam games; usually invisible."],
                ["Lutris, Heroic, Bottles", "Managers that install games from other sources and launch them with the right Wine/Proton settings", "Used for non-Steam games and other stores."],
                ["MangoHud, GameMode, Gamescope", "FPS monitoring, system priority, and window/compositing management", "Launch options, or included out of the box on Bazzite/SteamOS."]
              ]
            }
          },
          {
            type: "p",
            text: {
              tr: "En sık karıştırılan nokta, Wine'ın bir emülatör olmamasıdır. Wine, Windows'un tamamını taklit etmez; programların işletim sistemine yaptığı çağrıları Linux'un anlayacağı biçime çevirir. Bu nedenle bir oyun Wine'da “çalışıyor” görünse bile DirectX katmanı (DXVK/VKD3D), ses motoru, DRM veya anti-cheat gibi parçalardan biri eksik olduğunda durabilir. Proton ise Valve'nin oyunlar için özel olarak ayarladığı bu tarifi paketler; Steam dışı bir oyunu Proton ile çalıştırmak için Heroic, Lutris veya umu-launcher gibi araçlar gerekir.",
              en: "The most common confusion is thinking Wine is an emulator. Wine does not imitate all of Windows; it translates the operating system calls a program makes into something Linux understands. So even when a game appears to run under Wine, it can still stop if a piece such as the DirectX layer (DXVK/VKD3D), the audio engine, DRM, or anti-cheat is missing. Proton is Valve's recipe of these pieces tuned for games; running a non-Steam game with Proton requires a tool such as Heroic, Lutris, or umu-launcher."
            }
          },
          {
            type: "callout",
            tone: "info",
            title: {
              tr: "Wine bir emülatör değil, çeviri katmanıdır",
              en: "Wine is a translation layer, not an emulator"
            },
            text: {
              tr: "Wine'ın açılımı “Wine Is Not an Emulator”dır. Windows programlarını çalıştırırken CPU talimatlarını taklit etmez, sistem çağrılarını çevirir. Bu yüzden hem yerel hıza yakındır hem de her Windows programının çalışacağı garanti değildir. Emülatörler ise (RetroArch, PCSX2, DuckStation gibi) başka bir donanımın komut setini veya oyun konsolunun mimarisini taklit eder; bu rehberde ayrı bir bölümde ele alınırlar.",
              en: "Wine stands for “Wine Is Not an Emulator.” It does not emulate CPU instructions to run Windows programs; it translates system calls. That is why it can be close to native speed yet never guarantees every Windows program will run. Emulators such as RetroArch, PCSX2, and DuckStation do emulate another console's architecture and appear in their own section of this guide."
            }
          },
          {
            type: "callout",
            tone: "tip",
            title: {
              tr: "Hata ayıklarken katmanı karıştırmayın",
              en: "Do not change several layers at once when debugging"
            },
            text: {
              tr: "Oyun açılmıyorsa önce oyunun Steam/Proton zincirinde mi (Proton sürümü, Steam Linux Runtime, başlatma seçenekleri) yoksa Wine/prefix tarafında mı (Lutris, Heroic, Bottles, winetricks) sorun olduğunu belirleyin. Aynı anda hem Proton sürümünü değiştirip hem DXVK eklemek hem de başlatma seçeneği yazarsanız hangi değişikliğin işe yaradığını veya sorunu büyüttüğünü anlayamazsınız.",
              en: "When a game does not start, first determine whether the problem sits in the Steam/Proton chain (Proton version, Steam Linux Runtime, launch options) or in the Wine/prefix layer (Lutris, Heroic, Bottles, winetricks). If you change the Proton version, add a DXVK setting, and paste launch options all at once, you cannot tell which change helped or made things worse."
            }
          }
        ]
      },
      {
        id: "system-preparation",
        icon: "monitor",
        title: {
          tr: "Oyun öncesi sistem hazırlığı: sürücüler, Vulkan, 32-bit kütüphaneler ve disk",
          en: "Pre-game system setup: drivers, Vulkan, 32-bit libraries, and storage"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "Linux'ta oyun performansının büyük kısmı dağıtımdan değil, GPU sürücüsünden ve Vulkan yığınından gelir. Oyuna başlamadan önce ekran kartınızın doğru sürücüyle çalıştığını, Vulkan'ın kullanılabilir olduğunu ve Steam kütüphanenizin Linux dosya sisteminde durduğunu doğrulayın. Bu üç kontrol, ilerleyen bölümlerde “Proton sürümü çalışmıyor” sandığınız sorunların çoğunu baştan önler.",
              en: "Most gaming performance on Linux comes from the GPU driver and the Vulkan stack, not the distribution. Before starting a game, verify that your graphics card uses the right driver, that Vulkan is available, and that your Steam library lives on a Linux filesystem. These three checks prevent most of the problems you might later blame on “Proton not working.”"
            }
          },
          {
            type: "table",
            headers: {
              tr: ["Donanım", "Kurulması gereken", "Kontrol"],
              en: ["Hardware", "What to install", "Check"]
            },
            rows: {
              tr: [
                ["AMD", "Mesa sürücüleri (amdgpu çekirdek sürücüsü ve RADV Vulkan); ekstra amdgpu-pro paketi oyun için genellikle gerekmez.", "vulkaninfo --summary çıktısında RADV ve kart adı görünmeli."],
                ["Intel", "Mesa sürücüleri (ANV Vulkan, güncel sistemlerde xe/i915); modern kartlar Mesa'da iyi desteklenir.", "vulkaninfo --summary çıktısında Intel ANV görünmeli."],
                ["NVIDIA", "Güncel NVIDIA sürücüsü (proprietary veya açık çekirdek modüllü paket); Secure Boot açıksa modül imzası/MOK gerekebilir.", "nvidia-smi çalışmalı; vulkaninfo --summary NVIDIA cihazını göstermeli."]
              ],
              en: [
                ["AMD", "Mesa drivers (amdgpu kernel driver and RADV Vulkan); the extra amdgpu-pro stack is usually unnecessary for gaming.", "vulkaninfo --summary should list RADV and your card."],
                ["Intel", "Mesa drivers (ANV Vulkan, xe/i915 on newer systems); modern cards are well supported in Mesa.", "vulkaninfo --summary should list Intel ANV."],
                ["NVIDIA", "A current NVIDIA driver (proprietary or open kernel modules); Secure Boot may require module signing/MOK.", "nvidia-smi should work and vulkaninfo --summary should show the NVIDIA device."]
              ]
            }
          },
          {
            type: "code",
            label: {
              tr: "Debian, Ubuntu, Pardus ve Linux Mint için temel paketler",
              en: "Base packages for Debian, Ubuntu, Pardus, and Linux Mint"
            },
            text: "sudo dpkg --add-architecture i386\nsudo apt update\nsudo apt install vulkan-tools mesa-vulkan-drivers mangohud gamemode\nvulkaninfo --summary",
            note: {
              tr: "Steam'i Flatpak ile kullanacaksanız yine de Vulkan araçları ve güncel Mesa sürücüsü gerekir. Native Steam kullanacaksanız 32-bit i386 mimarisi ve ilgili 32-bit Mesa/NVIDIA paketleri de gerekir.",
              en: "Even if you use Flatpak Steam you still need Vulkan tools and a current Mesa driver. Native Steam also needs the 32-bit i386 architecture and matching 32-bit Mesa/NVIDIA packages."
            }
          },
          {
            type: "code",
            label: {
              tr: "Fedora ve Nobara için temel paketler",
              en: "Base packages for Fedora and Nobara"
            },
            text: "sudo dnf install vulkan-tools mesa-vulkan-drivers mangohud gamemode\nvulkaninfo --summary",
            note: {
              tr: "NVIDIA kullanıyorsanız RPM Fusion deposundan güncel NVIDIA sürücüsünü ve 32-bit Vulkan desteğini kurun. Nobara'da bu ayarların çoğu kutudan çıkar; yine de kontrol edin.",
              en: "On NVIDIA, install the current driver and 32-bit Vulkan support from the RPM Fusion repository. Nobara ships many of these settings out of the box, but verify them anyway."
            }
          },
          {
            type: "code",
            label: {
              tr: "Arch, CachyOS ve Arch tabanlı dağıtımlar",
              en: "Arch, CachyOS, and Arch-based distributions"
            },
            text: "sudo pacman -S --needed vulkan-tools mangohud lib32-mangohud gamemode lib32-gamemode\nsudo pacman -S --needed vulkan-radeon lib32-vulkan-radeon  # AMD\n# Intel: vulkan-intel lib32-vulkan-intel\nvulkaninfo --summary",
            note: {
              tr: "NVIDIA için nvidia-utils ve lib32-nvidia-utils paketlerini kurun. CachyOS gibi dağıtımlarda bu paketlerin çoğu kurulum sırasında seçilebilir veya CachyOS Hello üzerinden eklenebilir.",
              en: "On NVIDIA, install nvidia-utils and lib32-nvidia-utils. On distributions such as CachyOS, most of these packages can be selected during installation or added through CachyOS Hello."
            }
          },
          {
            type: "checklist",
            items: [
              {
                tr: "vulkaninfo --summary komutu hata vermeden GPU'nuzu listeliyor mu? Boşsa veya llvmpipe görünüyorsa yazılım render'ına düşmüşsünüz demektir; sürücüyü düzeltin.",
                en: "Does vulkaninfo --summary list your GPU without errors? If it is empty or shows llvmpipe, you have fallen back to software rendering; fix the driver."
              },
              {
                tr: "Oyun kütüphaneniz ext4, Btrfs veya XFS gibi Linux dosya sisteminde mi? NTFS bölümüne Steam kütüphanesi eklemek izin, sembolik bağlantı ve büyük/küçük harf sorunlarına yol açar.",
                en: "Does your game library sit on a Linux filesystem such as ext4, Btrfs, or XFS? Adding a Steam library on an NTFS partition causes permission, symlink, and case-sensitivity problems."
              },
              {
                tr: "Diskte oyun başına yer açın: büyük AAA oyunlar 100 GB'ı aşabilir; ayrıca shader önbelleği ve prefix'ler için ek alan bırakın.",
                en: "Leave room per game: large AAA titles can exceed 100 GB, and shader caches and prefixes need extra space too."
              },
              {
                tr: "Sisteminizi büyük ayarlardan önce anlık görüntüleyin (Btrfs snapshot veya Timeshift gibi); özellikle NVIDIA sürücüsü veya çekirdek güncellemesi sonrası geri dönmek işinizi kolaylaştırır.",
                en: "Snapshot your system before big changes (Btrfs snapshots or Timeshift); being able to roll back after an NVIDIA driver or kernel update saves the day."
              },
              {
                tr: "Güncellemeleri bekletmeyin: Mesa, Vulkan ve Proton geliştirmeleri oyun düzeltmeleriyle birlikte gelir; ancak büyük güncellemeden sonra ilk oyun testinizi not edin.",
                en: "Do not sit on updates: Mesa, Vulkan, and Proton improvements arrive with game fixes; still, note your first game test after a major update."
              }
            ]
          },
          {
            type: "callout",
            tone: "warn",
            title: {
              tr: "Oyun kütüphanesini NTFS'e kurmayın",
              en: "Do not install your game library on NTFS"
            },
            text: {
              tr: "Windows ile ortak kullandığınız NTFS diskine Steam kütüphanesi eklemek ilk bakışta pratik görünür; ancak Steam sembolik bağlantılar, çalıştırma izinleri ve büyük/küçük harfe duyarlı yollar kullanır. NTFS bağlantıları Linux izin modeliyle uyuşmadığı için oyunlar açılmaz, güncellemeler bozulur veya kütüphane kaybolur. Linux oyunlarını kendi ext4/Btrfs bölümünüzde tutun; Windows'taki oyun arşivini yalnızca veri olarak erişmek istiyorsanız ayrı bir disk kullanın.",
              en: "Adding a Steam library on an NTFS disk shared with Windows looks convenient, but Steam relies on symlinks, execute permissions, and case-sensitive paths. NTFS mappings do not match the Linux permission model, so games fail to start, updates break, or the library vanishes. Keep Linux games on their own ext4/Btrfs partition; if you only want to read a Windows game archive as data, use a separate disk."
            }
          },
          {
            type: "callout",
            tone: "tip",
            title: {
              tr: "Native Steam mi, Flatpak Steam mi?",
              en: "Native Steam or Flatpak Steam?"
            },
            text: {
              tr: "Flatpak Steam, tüm dağıtımlarda aynı çalışma zamanını kullandığı için özellikle Bazzite gibi değiştirilemez (immutable) sistemlerde ve yeni başlayanlarda daha öngörülebilirdir. Native Steam ise sisteminizdeki sürücüleri doğrudan kullanır ve bazı yardımcı araçlarla (MangoHud gibi) daha kolay entegre olur. İkisinden birini seçin, ikisini aynı anda kurup aynı kütüphaneyi paylaşmaya çalışmayın; kütüphane yolları ve izinler karışır.",
              en: "Flatpak Steam is more predictable, especially on immutable systems such as Bazzite and for newcomers, because it uses the same runtime across distributions. Native Steam uses your system drivers directly and integrates more easily with helpers such as MangoHud. Pick one; do not install both and point them at the same library, or paths and permissions will collide."
            }
          }
        ]
      },
      {
        id: "steam-and-steam-play",
        icon: "package",
        title: {
          tr: "Steam kurulumu ve Steam Play: ilk oyununuzu Linux'ta çalıştırın",
          en: "Installing Steam and enabling Steam Play: run your first game on Linux"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "Steam, Linux'ta oyun oynamanın en kolay ve en iyi desteklenen yoludur. Valve'nin Linux için hazırladığı Steam istemcisi, Steam Play aracılığıyla Windows oyunlarını Proton ile çalıştırır; Steam Deck de aynı altyapıyı kullanır. Kurulumda seçebileceğiniz iki ana yol vardır: Flatpak paketi veya dağıtımınızın kendi Steam paketi. Flatpak sürümü dağıtımdan bağımsız bir çalışma zamanı sunduğu için özellikle yeni başlayanlara ve Bazzite gibi imaja dayalı sistemlere önerilir.",
              en: "Steam is the easiest and best-supported way to play games on Linux. Valve's Linux client runs Windows games through Proton via Steam Play, and the Steam Deck uses the same stack. You have two main installation paths: the Flatpak package or your distribution's native Steam package. Flatpak offers a distribution-independent runtime, which makes it especially good for newcomers and image-based systems such as Bazzite."
            }
          },
          {
            type: "code",
            label: {
              tr: "Flatpak ile Steam kurulumu (çoğu dağıtımda önerilen)",
              en: "Install Steam with Flatpak (recommended on most distributions)"
            },
            text: "flatpak remote-add --if-not-exists flathub https://flathub.org/repo/flathub.flatpakrepo\nflatpak install flathub com.valvesoftware.Steam\nflatpak run com.valvesoftware.Steam",
            note: {
              tr: "Flatpak kurulu değilse önce dağıtımınızın paket yöneticisinden flatpak paketini kurun (örneğin Debian/Ubuntu/Pardus için sudo apt install flatpak, Fedora için sudo dnf install flatpak, Arch için sudo pacman -S flatpak). Kurulumdan sonra oturumu kapatıp açmanız gerekebilir.",
              en: "If Flatpak is not installed, first install it with your package manager (for example sudo apt install flatpak on Debian/Ubuntu/Pardus, sudo dnf install flatpak on Fedora, sudo pacman -S flatpak on Arch). You may need to log out and back in after installing it."
            }
          },
          {
            type: "table",
            headers: {
              tr: ["Dağıtım", "Native Steam notu", "Öneri"],
              en: ["Distribution", "Native Steam note", "Recommendation"]
            },
            rows: {
              tr: [
                ["Debian, Pardus, Linux Mint", "non-free/multiverse deposundan steam-installer paketi; 32-bit mimari eklenmelidir.", "Flatpak ile başlamak daha kolay olabilir."],
                ["Ubuntu", "steam-installer veya Valve'nin resmî .deb paketi; Snap sürümü ek kısıtlamalar getirebilir.", "Flatpak veya resmî .deb tercih edin."],
                ["Fedora", "RPM Fusion nonfree deposundan steam paketi; RPM Fusion'ı etkinleştirmek gerekir.", "Fedora'da native veya Flatpak ikisi de yaygındır."],
                ["Arch, CachyOS, EndeavourOS", "multilib deposundan steam ve lib32 paketleri; /etc/pacman.conf içinde multilib açık olmalı.", "Deneyimli kullanıcılar native Steam'i tercih edebilir."],
                ["Bazzite, SteamOS", "Steam sistem imajına dahil gelir, ek kurulum gerekmez.", "Flatpak Steam kurmayın; sistemdekini kullanın."],
                ["Nobara", "Steam ve oyun araçları büyük ölçüde hazır gelir.", "Kutudan çıkan Steam'i veya Flatpak'i kullanabilirsiniz."]
              ],
              en: [
                ["Debian, Pardus, Linux Mint", "steam-installer from the non-free/multiverse repository; add the 32-bit architecture first.", "Starting with Flatpak may be easier."],
                ["Ubuntu", "steam-installer or Valve's official .deb; the Snap edition can add extra restrictions.", "Prefer Flatpak or the official .deb."],
                ["Fedora", "steam from the RPM Fusion nonfree repository after enabling RPM Fusion.", "Both native and Flatpak are common on Fedora."],
                ["Arch, CachyOS, EndeavourOS", "steam and lib32 packages from the multilib repository; multilib must be enabled in /etc/pacman.conf.", "Experienced users can choose native Steam."],
                ["Bazzite, SteamOS", "Steam ships in the system image; no extra install needed.", "Do not install Flatpak Steam; use the included one."],
                ["Nobara", "Steam and gaming tools are mostly preinstalled.", "Use the bundled Steam or Flatpak."]
              ]
            }
          },
          {
            type: "steps",
            items: [
              {
                tr: "Steam'i açın, hesabınıza giriş yapın ve Steam Guard'ı etkinleştirin. Oyun kütüphanenizi Linux dosya sistemindeki bir klasöre (örneğin ~/Oyunlar veya ayrı bir ext4 bölümü) ekleyin; NTFS kullanmayın.",
                en: "Open Steam, sign in, and enable Steam Guard. Add your game library to a folder on a Linux filesystem (for example ~/Games or a separate ext4 partition); do not use NTFS."
              },
              {
                tr: "Ayarlar → Uyumluluk (Settings → Compatibility) bölümüne gidin. “Desteklenen başlıklar için Steam Play'i etkinleştir” seçeneği açık olmalı; ikinci seçenek olan “Diğer tüm başlıklar için Steam Play'i etkinleştir” seçeneğini de açın ve varsayılan araç olarak Proton 11.0-3 gibi güncel bir stable sürümü seçin.",
                en: "Go to Settings → Compatibility. Keep “Enable Steam Play for supported titles” on; also enable “Enable Steam Play for all other titles” and pick a current stable tool such as Proton 11.0-3 as the default."
              },
              {
                tr: "Oyunu yükleyin ve ilk başlatmada Vulkan gölgelendiricilerinin işlenmesini bekleyin. İlk açılışta birkaç dakika süren bu işlem normaldir; sonraki açılışlar hızlanır. Gölgelendirici ön önbelleğe almayı Ayarlar → İndirilenler bölümünden açık tutabilirsiniz.",
                en: "Install the game and let Vulkan shaders finish processing on the first launch. A few minutes on first start is normal; later launches are faster. You can keep shader pre-caching enabled under Settings → Downloads."
              },
              {
                tr: "Oyun açılmazsa kütüphanede oyuna sağ tıklayıp Özellikler → Uyumluluk bölümünden o oyuna özel farklı bir Proton sürümü zorlayın. Değiştirdiğiniz sürümü not edin; sorun çözülürse diğer oyunları etkilemeden kalır.",
                en: "If a game does not start, right-click it in the library, open Properties → Compatibility, and force a different Proton version for that game only. Note which version you picked; if it fixes the game, other titles remain unaffected."
              },
              {
                tr: "Oyun açılmadan önce ProtonDB'de son raporlara ve önerilen başlatma seçeneklerine bakın; çevrimiçi oyunlarda anti-cheat durumunu ayrıca kontrol edin.",
                en: "Before launching, check recent ProtonDB reports and suggested launch options; for online games, verify anti-cheat status separately."
              }
            ]
          },
          {
            type: "table",
            headers: {
              tr: ["Steam'de ne nerede?", "Türkçe arayüz", "İngilizce arayüz"],
              en: ["Where is it in Steam?", "Turkish UI", "English UI"]
            },
            rows: {
              tr: [
                ["Genel Steam Play ayarı", "Ayarlar → Uyumluluk", "Settings → Compatibility"],
                ["Oyun başına Proton sürümü", "Kütüphane → sağ tık → Özellikler → Uyumluluk", "Library → right-click → Properties → Compatibility"],
                ["Gölgelendirici önbelleği", "Ayarlar → İndirilenler → Gölgelendirici Ön Önbelleğe Alma", "Settings → Downloads → Shader Pre-Caching"],
                ["Başlatma seçenekleri", "Özellikler → Genel → Başlatma Seçenekleri", "Properties → General → Launch Options"],
                ["Kütüphane klasörleri", "Ayarlar → Depolama", "Settings → Storage"],
                ["Oyun dosyalarını doğrulama", "Özellikler → Kurulu Dosyalar → Oyun Dosyalarının Bütünlüğünü Doğrula", "Properties → Installed Files → Verify Integrity of Game Files"]
              ],
              en: [
                ["Global Steam Play setting", "Ayarlar → Uyumluluk", "Settings → Compatibility"],
                ["Per-game Proton version", "Kütüphane → sağ tık → Özellikler → Uyumluluk", "Library → right-click → Properties → Compatibility"],
                ["Shader cache", "Ayarlar → İndirilenler → Gölgelendirici Ön Önbelleğe Alma", "Settings → Downloads → Shader Pre-Caching"],
                ["Launch options", "Özellikler → Genel → Başlatma Seçenekleri", "Properties → General → Launch Options"],
                ["Library folders", "Ayarlar → Depolama", "Settings → Storage"],
                ["Verify game files", "Özellikler → Kurulu Dosyalar → Oyun Dosyalarının Bütünlüğünü Doğrula", "Properties → Installed Files → Verify Integrity of Game Files"]
              ]
            }
          },
          {
            type: "callout",
            tone: "warn",
            title: {
              tr: "Steam dışı .exe'yi Steam'e eklemek her zaman iyi fikir değildir",
              en: "Adding a non-Steam .exe to Steam is not always a good idea"
            },
            text: {
              tr: "Steam'in “Kitaplığa Steam Dışı Oyun Ekle” özelliği yalnızca bir kısayol oluşturur; oyunun kendi prefix'ini, bağımlılıklarını veya Wine sürümünü sizin için hazırlamaz. Steam dışı bir .exe'yi Steam üzerinden Proton ile çalıştırmak mümkündür ama başlatma seçenekleri ve prefix yönetimiyle uğraşmanız gerekir. Steam dışı oyunlar için Heroic, Lutris veya Bottles kullanmak çok daha az sürpriz üretir.",
              en: "Steam's “Add a Non-Steam Game” feature only creates a shortcut; it does not prepare the game's own prefix, dependencies, or Wine version. Running a non-Steam .exe through Steam with Proton is possible, but you must handle launch options and prefix management yourself. Heroic, Lutris, or Bottles produce far fewer surprises for non-Steam games."
            }
          },
          {
            type: "callout",
            tone: "tip",
            title: {
              tr: "Steam Client Beta'yı gereksiz yere açmayın",
              en: "Do not enable the Steam Client Beta without a reason"
            },
            text: {
              tr: "Steam'in beta istemcisi yeni düzeltmeleri erken getirir ama bazı güncellemelerde regresyon da yaşatabilir. Kararlı istemci çoğu oyuncu için yeterlidir. Beta'ya yalnızca belirli bir sorun için çözüm yazıyorsa geçin ve sorun çözülünce kararlı sürüme dönmeyi düşünün. Proton sürümlerini ise istemci beta ayarından bağımsız olarak oyun başına değiştirebilirsiniz.",
              en: "The Steam client beta brings fixes early but can also introduce regressions. The stable client is enough for most players. Join the beta only when release notes or a guide specifically recommend it for a problem, and consider returning to stable once it is fixed. Proton versions can be changed per game independently of the client beta setting."
            }
          }
        ]
      },
      {
        id: "proton-versions",
        icon: "layers",
        title: {
          tr: "Proton sürümleri: Stable, Experimental, Hotfix ve GE-Proton ne zaman seçilmeli?",
          en: "Proton versions: when to choose Stable, Experimental, Hotfix, or GE-Proton"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "Steam'deki Proton listesi ilk bakışta kalabalık görünür: numaralı kararlı sürümler, Proton Experimental, Proton Hotfix ve topluluk tarafından üretilen GE-Proton. Doğru strateji çok basittir: önce varsayılan kararlı sürümü deneyin, sorun varsa oyun başına tek bir alternatif seçin ve hangi sürümü neden seçtiğinizi not edin. Sürüm numaraları hızla değişir; aşağıdaki tablo Aralık 2026 başındaki durumu özetler, kesin güncel sürümü ilgili projenin sürüm sayfasından veya Steam arayüzünden doğrulayın.",
              en: "The Proton list in Steam looks crowded at first: numbered stable builds, Proton Experimental, Proton Hotfix, and the community-made GE-Proton. The right strategy is simple: try the default stable build first, then pick one alternative per game if needed, and note which version you chose and why. Version numbers change quickly; the table below reflects early December 2026, so confirm the exact current build on the project's releases page or in Steam."
            }
          },
          {
            type: "table",
            headers: {
              tr: ["Araç / sürüm", "Aralık 2026 durumu", "Ne zaman kullanılır?"],
              en: ["Tool / version", "Status in December 2026", "When to use it"]
            },
            rows: {
              tr: [
                ["Proton 11.0-3", "Valve kararlı sürümü (24 Kasım 2026); Steam'de varsayılan öneri.", "İlk deneme. Yeni oyunların ve güncel bağımlılıkların çoğu burada çalışır."],
                ["Proton 10.0-4", "Önceki kararlı dal (26 Ocak 2026).", "Proton 11'de gerileme yaşayan eski bir oyun veya eski bağımlılık için."],
                ["Proton Experimental", "Sürekli güncellenen deneysel dal.", "Yeni çıkan bir düzeltme kararlı sürüme henüz gelmediyse; oyun bazlı deneyin."],
                ["Proton Hotfix", "Valve'nin acil oyun düzeltmeleri dalı.", "Belirli bir oyunda kararlı sürümde bilinen bir hata varsa; sürüm notlarına bakın."],
                ["GE-Proton 11-19", "GloriousEggroll topluluk sürümü (14 Aralık 2026).", "Kararlı Proton'da açılmayan oyunlar, ek medya kodekleri, launcher'lar ve mod senaryoları."],
                ["Wine 11.0", "WineHQ kararlı sürümü (13 Ocak 2026); yıllık kararlı dal.", "Steam dışı oyunlarda, Lutris/Heroic/Bottles runner'ı veya doğrudan test için; Steam Proton'un yerine geçmez."],
                ["Lutris 0.5.23", "Kararlı sürüm (26 Kasım 2026).", "Steam dışı oyunların kurulum scriptleri ve Wine/Proton runner yönetimi."],
                ["Heroic 2.22.4", "Kararlı sürüm (15 Ekim 2026); 3.0.0 beta ayrı kanal.", "Epic Games, GOG ve Amazon oyunları."],
                ["ProtonUp-Qt 2.16.0 / ProtonPlus 0.6.10", "GE-Proton ve Wine-GE indirme araçları (Ekim/Aralık 2026).", "GE-Proton'u tek tıkla indirip Steam/Lutris/Heroic'e tanıtmak için."]
              ],
              en: [
                ["Proton 11.0-3", "Valve stable release (24 November 2026); Steam's default recommendation.", "First try. Most modern games and dependencies work here."],
                ["Proton 10.0-4", "Previous stable branch (26 January 2026).", "For an older game or dependency that regressed on Proton 11."],
                ["Proton Experimental", "Continuously updated experimental branch.", "When a new fix has not reached stable yet; test it per game."],
                ["Proton Hotfix", "Valve's urgent game-fix branch.", "For a specific title with a known issue on stable; read the release notes."],
                ["GE-Proton 11-19", "GloriousEggroll community build (14 December 2026).", "Games that fail on stable Proton, extra media codecs, launchers, and modding scenarios."],
                ["Wine 11.0", "WineHQ stable release (13 January 2026); annual stable branch.", "For non-Steam games as a Lutris/Heroic/Bottles runner or direct testing; it does not replace Steam Proton."],
                ["Lutris 0.5.23", "Stable release (26 November 2026).", "Non-Steam install scripts and Wine/Proton runner management."],
                ["Heroic 2.22.4", "Stable release (15 October 2026); 3.0.0 beta on a separate channel.", "Epic Games, GOG, and Amazon games."],
                ["ProtonUp-Qt 2.16.0 / ProtonPlus 0.6.10", "GE-Proton and Wine-GE download tools (October/December 2026).", "Downloading GE-Proton in one click and making it available to Steam/Lutris/Heroic."]
              ]
            }
          },
          {
            type: "code",
            label: {
              tr: "GE-Proton yöneticilerini Flatpak ile kurun (birini seçmeniz yeterli)",
              en: "Install GE-Proton managers via Flatpak (pick one)"
            },
            text: "flatpak install flathub net.davidotek.pupgui2\n# veya ProtonPlus:\nflatpak install flathub com.vysp3r.ProtonPlus",
            note: {
              tr: "ProtonUp-Qt ve ProtonPlus, GE-Proton, Wine-GE, Lutris-GE ve benzeri topluluk çalıştırıcılarını indirip doğru klasörlere yerleştirir. Tarayıcıdan rastgele Proton arşivi indirip elle kopyalamak yerine bu araçları kullanın; böylece sürümleri güncel tutmak ve gereksizlerini silmek kolaylaşır.",
              en: "ProtonUp-Qt and ProtonPlus download GE-Proton, Wine-GE, Lutris-GE, and similar community runners and place them in the right folders. Use these tools instead of downloading random Proton archives in a browser; keeping builds updated and removing unneeded ones becomes much easier."
            }
          },
          {
            type: "steps",
            items: [
              {
                tr: "ProtonUp-Qt'yi açın, “Add version” düğmesine basın ve uyumluluk aracı olarak GE-Proton'u seçin. Listedeki en güncel kararlı sürümü (örneğin GE-Proton11-19) indirin; beta veya sürüm adayı etiketli olanları mecbur kalmadıkça seçmeyin.",
                en: "Open ProtonUp-Qt, click “Add version,” and choose GE-Proton as the compatibility tool. Download the latest stable build in the list (for example GE-Proton11-19); avoid beta or release-candidate tags unless necessary."
              },
              {
                tr: "Steam'i tamamen kapatıp yeniden açın. GE-Proton, oyunun Özellikler → Uyumluluk bölümündeki listede görünmelidir. Görünmüyorsa ProtonUp-Qt'nin Steam klasörünü doğru tanıdığından emin olun; Flatpak Steam kullanıyorsanız araçta Flatpak Steam seçeneğini işaretlemeniz gerekebilir.",
                en: "Close Steam completely and reopen it. GE-Proton should appear in the game's Properties → Compatibility list. If it does not, verify that ProtonUp-Qt detected the correct Steam folder; with Flatpak Steam you may need to tick the Flatpak Steam option in the tool."
              },
              {
                tr: "GE-Proton'u global varsayılan yapmak yerine yalnızca gereken oyunda seçin. Böylece bir oyundaki düzeltme başka bir oyunda yeni sorun çıkarmaz ve sorun giderme daha kontrollü ilerler.",
                en: "Instead of making GE-Proton the global default, select it only for the game that needs it. A fix for one title then cannot introduce issues elsewhere, and troubleshooting stays controlled."
              },
              {
                tr: "Heroic ve Lutris de kendi Wine yöneticilerinden GE-Proton/Wine-GE indirebilir. Steam'de kullandığınız sürümle aynı olması gerekmez; her aracın runner ayarını ayrı düşünün.",
                en: "Heroic and Lutris can also download GE-Proton/Wine-GE from their own wine managers. They do not need to match the version used in Steam; treat each tool's runner setting separately."
              }
            ]
          },
          {
            type: "table",
            headers: {
              tr: ["Sorun veya durum", "İlk deneme", "Sonraki adım"],
              en: ["Symptom or situation", "First try", "Next step"]
            },
            rows: {
              tr: [
                ["Yeni oyun kararlı Proton'da açılmıyor", "Proton Experimental veya GE-Proton", "ProtonDB'de aynı oyun için güncel raporları ve başlatma seçeneklerini kontrol edin."],
                ["Ara sahneler siyah, ses var görüntü yok", "GE-Proton (medya kodekleri içerir)", "Oyun içi tam ekran yerine sınırlandırılmış pencere deneyin; gerekirse eski Proton dalına dönün."],
                ["Oyun başlatıcı (launcher) açılmıyor", "GE-Proton veya Wine-GE (Heroic/Lutris üzerinden)", "Launcher'ı ayrı bir prefix'te test edin; log dosyasına bakın."],
                ["Eski DirectX 9 oyunu bozuk görünüyor", "GE-Proton", "DXVK ayarlarını varsayılanda bırakın; yamalı veya 32-bit DLL karıştırmayın."],
                ["Anti-cheat hatası", "Hiçbir Proton sürümü çözmez", "Dual boot/Windows kullanın; bypass araçlarını denemeyin."],
                ["Bir güncellemeden sonra oyun bozuldu", "Önceki Proton sürümüne dönün", "Hata kaydını Proton GitHub'da bildirin; geçici çözüm için ProtonDB'ye bakın."]
              ],
              en: [
                ["A new game does not launch on stable Proton", "Proton Experimental or GE-Proton", "Check recent ProtonDB reports and launch options for the game."],
                ["Cutscenes are black but audio plays", "GE-Proton (includes media codecs)", "Try borderless/windowed mode; if needed, fall back to an older Proton branch."],
                ["A game launcher does not open", "GE-Proton or Wine-GE via Heroic/Lutris", "Test the launcher in its own prefix and inspect the log."],
                ["An old DirectX 9 game renders badly", "GE-Proton", "Keep DXVK defaults; do not mix patched or 32-bit DLLs."],
                ["Anti-cheat error", "No Proton version fixes it", "Use Windows or dual boot; do not try bypass tools."],
                ["A game broke after an update", "Switch back to the previous Proton version", "Report the regression on Proton GitHub; check ProtonDB for workarounds."]
              ]
            }
          },
          {
            type: "p",
            text: {
              tr: "ProtonDB'yi doğru okumak da bu işin parçasıdır. Bir oyunun sayfasında Platinum ve Gold raporları çoğunlukla sorunsuz çalıştığını, Silver ve Bronze ise oynanabildiğini ama küçük hatalar veya ayar gerektirebileceğini gösterir. Raporların tarihine, kullanılan Proton sürümüne, ekran kartına ve dağıtıma dikkat edin; aylar önce yazılmış bir “çalışıyor” notu bugünkü sürümlerde geçerli olmayabilir. Kullanıcıların paylaştığı başlatma seçeneklerini körü körüne kopyalamak yerine ne işe yaradığını okuyun.",
              en: "Reading ProtonDB properly is part of the job too. Platinum and Gold reports usually mean a game runs well, while Silver and Bronze indicate it is playable with minor issues or tweaks. Pay attention to the date, Proton build, GPU, and distro in each report; a “works” note from months ago may not hold on today's builds. Read what user-posted launch options do instead of copying them blindly."
            }
          },
          {
            type: "callout",
            tone: "tip",
            title: {
              tr: "Kararlı sürümde kalın, deneyleri tek oyuna indirin",
              en: "Stay on stable and confine experiments to one game"
            },
            text: {
              tr: "Proton 11.0-3 gibi kararlı bir sürüm çoğu oyun için en iyi başlangıçtır; Valve oyunları bu dalda test eder ve düzeltmeleri buraya taşır. Experimental veya GE-Proton'u yalnızca belirli bir oyun için gerektiğinde kullanın. Her sorunda önce farklı Proton sürümleri arasında zıplamak yerine sürücüyü, oyun dosyalarını ve ProtonDB notlarını kontrol edin.",
              en: "A stable build such as Proton 11.0-3 is the best start for most games; Valve tests titles on this branch and promotes fixes to it. Use Experimental or GE-Proton only when a specific game needs it. When something breaks, check the driver, game files, and ProtonDB notes before jumping between Proton versions."
            }
          },
          {
            type: "callout",
            tone: "warn",
            title: {
              tr: "Proton'u rastgele sitelerden indirmeyin",
              en: "Do not download Proton from random sites"
            },
            text: {
              tr: "Proton Valve'nin Steam istemcisiyle gelir; GE-Proton ve Wine-GE gibi topluluk sürümlerini yalnızca resmi GitHub sürümlerinden veya ProtonUp-Qt, ProtonPlus, Lutris, Heroic gibi güvenilir araçlar üzerinden indirin. Forumlarda paylaşılan “hızlandırılmış Proton” arşivleri zararlı yazılım içerebilir veya oyun hesaplarınızı riske atabilir. Sürüm notlarını okumak, yeni bir sürümün sizin oyununuzu bozup bozmadığını anlamanın en hızlı yoludur.",
              en: "Valve's Proton arrives with the Steam client; download community builds such as GE-Proton and Wine-GE only from official GitHub releases or trusted tools like ProtonUp-Qt, ProtonPlus, Lutris, and Heroic. “Accelerated Proton” archives shared on forums can contain malware or put your game accounts at risk. Reading release notes is the fastest way to know whether a new build might break your game."
            }
          }
        ]
      },
      {
        id: "proton-settings-and-protontricks",
        icon: "zap",
        title: {
          tr: "Proton başlatma seçenekleri, prefix yönetimi ve Protontricks",
          en: "Proton launch options, prefix management, and Protontricks"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "Başlatma seçenekleri, Steam'in oyunu başlatmadan önce çalıştırdığı komut ve ortam değişkenleridir. Özellik soldaki ortam değişkenleri veya sarmalayıcı komutlar, en sağda ise Steam'in oyun komutuyla değiştirdiği %command% yer tutucusu bulunur. Temiz bir başlangıç için hiçbir şey yazmadan test edin; yalnızca belirli bir ihtiyaç varsa tek bir seçenek ekleyin. Eski rehberlerden kopyalanan uzun başlatma seçenekleri çoğu zaman gereksizdir, hatta performansı düşürür veya oyunu bozar.",
              en: "Launch options are environment variables and wrapper commands Steam runs before starting a game. Environment variables sit on the left, wrapper commands in between, and the %command% placeholder at the right is replaced by Steam's game command. Start clean, with nothing at all, and add one option only when you have a specific need. Long launch-option strings copied from old guides are often unnecessary and can even hurt performance or break a game."
            }
          },
          {
            type: "code",
            label: {
              tr: "GameMode ve MangoHud'u birlikte başlatma",
              en: "Starting GameMode and MangoHud together"
            },
            text: "gamemoderun mangohud %command%",
            note: {
              tr: "gamemoderun sistemin oyun sırasında performans moduna geçmesini ister; mangohud ise FPS, kare süresi, GPU/CPU kullanımı gibi değerleri ekranda gösterir. İkisi de sistemde kurulu olmalıdır; Flatpak Steam kullanıyorsanız MangoHud'un Flatpak tarafındaki katman desteğini kontrol edin.",
              en: "gamemoderun asks the system to switch to performance mode while gaming; mangohud shows values such as FPS, frame time, and GPU/CPU load on screen. Both must be installed; with Flatpak Steam, verify that the Flatpak-side MangoHud layer is available."
            }
          },
          {
            type: "code",
            label: {
              tr: "Proton günlüğü açma (yalnızca sorun giderme sırasında)",
              en: "Enabling the Proton log (only while troubleshooting)"
            },
            text: "PROTON_LOG=1 %command%",
            note: {
              tr: "Oyunu bir kez açıp kapatın; ardından ev dizininde steam.log dosyasını inceleyin. Flatpak Steam'de günlük, uygulamanın kendi ev dizininde (~/.var/app/com.valvesoftware.Steam/steam.log) oluşur. Sorun çözülünce bu seçeneği kaldırın; sürekli açık bırakmak gereksiz disk yazımına yol açar.",
              en: "Start and close the game once, then inspect steam.log in your home directory. With Flatpak Steam the log appears inside the app's home (~/.var/app/com.valvesoftware.Steam/steam.log). Remove the option once the issue is solved; leaving it on causes needless disk writes."
            }
          },
          {
            type: "code",
            label: {
              tr: "DXVK tanılama katmanı ve Gamescope örneği",
              en: "DXVK diagnostic overlay and a Gamescope example"
            },
            text: "DXVK_HUD=fps,frametime,gpuload %command%\n# Gamescope ile belirli çözünürlük ve yenileme hızı:\ngamescope -W 2560 -H 1440 -r 165 -f -- %command%",
            note: {
              tr: "DXVK_HUD yalnızca tanılama içindir; FPS ve kare süresi ölçtükten sonra kapatın. Gamescope örneğindeki 2560, 1440 ve 165 değerlerini kendi ekranınıza göre değiştirin; -f tam ekran içindir. Her iki seçeneği aynı anda yazmak yerine ayrı ayrı test edin.",
              en: "DXVK_HUD is for diagnostics only; turn it off after measuring FPS and frame time. Replace 2560, 1440, and 165 in the Gamescope example with your display's values; -f means fullscreen. Test each option separately instead of stacking both at once."
            }
          },
          {
            type: "p",
            text: {
              tr: "Proton her Steam oyunu için ayrı bir Windows prefix'i (ön ek) oluşturur. Prefix, sahte bir C: sürücüsü, kayıt defteri ve oyunun Windows tarafındaki ayarlarını içerir. Yerel Steam'de bu klasörler ~/.local/share/Steam/steamapps/compatdata/<APPID>/pfx altındadır; Flatpak Steam'de aynı yol ~/.var/app/com.valvesoftware.Steam/.local/share/Steam/... altındadır. Oyunun Steam mağaza sayfası adresindeki sayı APPID'dir. Kayıt dosyalarınız bulut desteği yoksa bu prefix'in içinde, örneğin drive_c/users/steamuser/Documents altında olabilir.",
              en: "Proton creates a separate Windows prefix for each Steam game. A prefix holds a fake C: drive, the registry, and the game's Windows-side settings. On native Steam these folders live under ~/.local/share/Steam/steamapps/compatdata/<APPID>/pfx; on Flatpak Steam the same path sits under ~/.var/app/com.valvesoftware.Steam/.local/share/Steam/.... The number in the game's Steam store URL is the APPID. Without cloud saves, your saves may sit inside that prefix, for example under drive_c/users/steamuser/Documents."
            }
          },
          {
            type: "code",
            label: {
              tr: "Protontricks kurulumu ve kullanımı",
              en: "Installing and using Protontricks"
            },
            text: "flatpak install flathub com.github.Matoking.protontricks\nprotontricks -l\nprotontricks <APPID> vcrun2022 corefonts\nprotontricks --gui",
            note: {
              tr: "Protontricks, belirli bir Steam oyununun prefix'ine winetricks bileşenleri kurar (Visual C++ çalışma zamanları, yazı tipleri, .NET gibi). Önce -l ile oyunun APPID'sini doğrulayın. Flatpak Protontricks'in Steam klasörünü görememesi durumunda native sürümü kullanın veya Flatpak'a Steam dizini için erişim izni verin.",
              en: "Protontricks installs winetricks components (Visual C++ runtimes, fonts, .NET, etc.) into a specific Steam game's prefix. Use -l first to confirm the game's APPID. If Flatpak Protontricks cannot see your Steam folder, use the native package or grant the Flatpak access to the Steam directory."
            }
          },
          {
            type: "steps",
            items: [
              {
                tr: "Bozulan bir prefix'i sıfırlamak için önce Steam'i kapatın. Oyunun kayıtlarını ve ayarlarını yedekleyin; ardından compatdata/<APPID> klasörünü silmek yerine adını değiştirin (örneğin sonuna .bak ekleyin).",
                en: "To reset a broken prefix, close Steam first. Back up the game's saves and settings, then rename the compatdata/<APPID> folder instead of deleting it (for example add a .bak suffix)."
              },
              {
                tr: "Steam'i açıp oyun dosyalarını doğrulayın ve oyunu yeniden başlatın. Steam gerekli prefix'i ve çalışma zamanlarını baştan oluşturur. Yeni prefix çalışırsa eski klasörü bir süre sonra silebilirsiniz.",
                en: "Reopen Steam, verify the game files, and launch the game. Steam recreates the prefix and required runtimes from scratch. Once the new prefix works, you can delete the old folder after a while."
              },
              {
                tr: "Prefix'i silmek yerine yalnızca bir DLL veya ayar bozulduysa Protontricks ile bileşeni kaldırıp yeniden kurmayı deneyin; ancak çoğu durumda temiz prefix oluşturmak daha hızlıdır.",
                en: "If only a DLL or setting is corrupted, try uninstalling and reinstalling the component with Protontricks; in most cases, though, creating a fresh prefix is faster."
              }
            ]
          },
          {
            type: "callout",
            tone: "warn",
            title: {
              tr: "Başlatma seçeneği yağmuru yapmayın",
              en: "Do not pile on launch options"
            },
            text: {
              tr: "Eski forumlarda önerilen PROTON_USE_WINED3D=1, eski DXVK bayrakları veya rastgele LD_PRELOAD satırları güncel Proton sürümlerinde ya gereksizdir ya da performansı belirgin biçimde düşürür. Özellikle çevrimiçi oyunlarda ekran kartı sürücüsüne müdahale eden veya oyun sürecine DLL enjekte eden yöntemlerden uzak durun; bu tür müdahaleler anti-cheat tarafından yasaklama sebebi sayılabilir. Bir seçeneği eklediğinizde ne yaptığını bilin ve sonucu ölçün.",
              en: "Old forum suggestions such as PROTON_USE_WINED3D=1, outdated DXVK flags, or random LD_PRELOAD lines are either unnecessary on current Proton builds or noticeably slower. In online games especially, stay away from methods that hook GPU drivers or inject DLLs into the game process; such changes can be treated as bannable by anti-cheat. Know what an option does before adding it, and measure the result."
            }
          },
          {
            type: "callout",
            tone: "tip",
            title: {
              tr: "Günlük okumaya ilk hatadan başlayın",
              en: "Read the log from the first error"
            },
            text: {
              tr: "Proton günlüklerinde çok sayıda fixme satırı görürsünüz; bunların çoğu zararsızdır. Oyunun neden kapanmadan önce durduğunu anlamak için ilk err: satırına ve hemen ardından gelen birkaç satıra odaklanın. Eksik bir DLL, Vulkan cihazı bulunamadı hatası, disk alanı yetersizliği veya bir launcher'ın indirme hatası gibi ipuçları buradan çıkar. Log paylaşırken kullanıcı adı gibi kişisel bilgileri gizleyin.",
              en: "Proton logs contain many fixme lines; most are harmless. To understand why a game stopped before closing, focus on the first err: line and the few lines that follow. Clues such as a missing DLL, a Vulkan device not found error, low disk space, or a launcher download failure usually appear there. Redact personal details such as usernames before sharing a log."
            }
          }
        ]
      },
      {
        id: "wine-basics",
        icon: "box",
        title: {
          tr: "Wine: Windows oyunlarının çekirdeği, prefix'ler, winetricks ve Bottles",
          en: "Wine: the core of Windows gaming, prefixes, winetricks, and Bottles"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "Wine, Windows uygulamalarını Linux'ta çalıştıran açık kaynak uyumluluk katmanıdır ve Proton dahil neredeyse tüm Windows oyun araçlarının temelinde yatar. Wine 11.0 kararlı sürümü 13 Ocak 2026'da yayımlandı; her yıl bir kararlı sürüm, aralarda ise sürekli geliştirme sürümleri çıkar. Dağıtımların paket depolarındaki wine genellikle biraz eski olabilir; oyun için Lutris, Heroic veya Bottles'ın yönettiği Wine-GE veya Proton tabanlı çalıştırıcılar daha güncel düzeltmeler içerir. Doğrudan wine komutu ise küçük bir .exe denemek, bir hatayı izole etmek veya ileri düzey kurcalama yapmak için değerlidir.",
              en: "Wine is the open-source compatibility layer that runs Windows applications on Linux and underlies nearly every Windows gaming tool, Proton included. Wine 11.0 stable arrived on 13 January 2026; a stable release comes each year with development builds in between. Distro repositories often ship a slightly older wine; for gaming, Wine-GE or Proton-based runners managed by Lutris, Heroic, or Bottles carry fresher fixes. Plain wine commands are still valuable for trying a small .exe, isolating a bug, or advanced tinkering."
            }
          },
          {
            type: "p",
            text: {
              tr: "Wine'ın en önemli kavramı prefix'tir (WINE ön eki). Her prefix kendi sahte C: sürücüsüne, kayıt defterine, Windows sürüm ayarına ve DLL'lerine sahiptir; bu da bir oyunun ayarlarını diğerinden yalıtmanızı sağlar. Varsayılan prefix ~/.wine'dır ama oyunlar için ayrı prefix kullanmak neredeyse zorunludur. Örneğin Lutris her oyun için ~/Games altında bir klasör, Bottles her şişe için kendi dizinini oluşturur. Bir prefix'e kurulan Visual C++ çalışma zamanı, .NET sürümü veya d3dx düzeltmesi diğer oyunları etkilemez; bu hem hata ayıklamayı hem de temiz kaldırmayı kolaylaştırır.",
              en: "Wine's most important concept is the prefix. Each prefix has its own fake C: drive, registry, Windows version setting, and DLLs, letting you isolate one game's configuration from another. The default prefix is ~/.wine, but separate prefixes per game are nearly mandatory. Lutris creates a folder under ~/Games per game, and Bottles creates its own directory per bottle. A Visual C++ runtime, .NET version, or d3dx fix installed into one prefix does not affect other games, which simplifies both debugging and clean removal."
            }
          },
          {
            type: "code",
            label: {
              tr: "İzole bir Wine prefix'i oluşturup küçük bir kurulum çalıştırma",
              en: "Creating an isolated Wine prefix and running a small installer"
            },
            text: "export WINEPREFIX=\"$HOME/Games/prefixes/eski-oyun\"\nexport WINEARCH=win64\nwineboot -u\nwinetricks -q corefonts vcrun2022\nwine setup.exe",
            note: {
              tr: "Bu komutları tek bir terminal oturumunda çalıştırın; WINEPREFIX ve WINEARCH yalnızca o terminali etkiler. WINEARCH yalnızca prefix ilk kez oluşturulurken belirlenir; sonradan değiştirmek prefix'i bozar. winetricks bileşenleri internetten indirir; yalnızca güvenilir kaynaktan indirdiğiniz setup.exe dosyalarını çalıştırın.",
              en: "Run these commands in one terminal session; WINEPREFIX and WINEARCH only affect that terminal. WINEARCH is fixed when the prefix is first created; changing it later corrupts the prefix. winetricks components download from the internet; only run setup.exe files you obtained from a trusted source."
            }
          },
          {
            type: "table",
            headers: {
              tr: ["winetricks bileşeni", "Ne işe yarar?", "Dikkat"],
              en: ["winetricks component", "What it does", "Caution"]
            },
            rows: {
              tr: [
                ["vcrun2015 / vcrun2019 / vcrun2022", "Visual C++ çalışma zamanı kütüphaneleri; birçok oyun ve launcher bunlara ihtiyaç duyar.", "Oyunun istediği sürümü seçin; hepsini üst üste kurmak yerine gerekeni kurun."],
                ["dotnet48 ve türevleri", ".NET Framework uygulamaları için; bazı launcher'lar ve araçlar ister.", "Büyük indirme yapar, bazı prefix'lerde çakışabilir; oyunun gerçekten ihtiyacı var mı bakın."],
                ["corefonts / font bileşenleri", "Microsoft yazı tipleri; launcher ve arayüzlerde metin bozulmalarını düzeltir.", "Lisans notlarını dikkate alın; oyun içi font sorunu için genellikle zararsızdır."],
                ["d3dx9 ve eski DirectX bileşenleri", "DirectX 9 dönemi D3DX yardımcı kütüphaneleri; eski oyunlarda eksik DLL hatalarını çözer.", "DXVK'nın yerine geçmez; yalnızca eski oyun gerçekten D3DX kütüphanesi arıyorsa kurun."],
                ["xact / faudio bileşenleri", "Eski oyunların ses kütüphaneleri (XAudio2 gibi) için.", "Ses sorununda önce sistem sesinizi ve Proton sürümünü kontrol edin."],
                ["win10 / win11 ayarı", "Prefix'in bildirdiği Windows sürümünü değiştirir.", "Bazı eski oyunlar Windows 7 veya XP ister; oyun ayarına göre seçin."]
              ],
              en: [
                ["vcrun2015 / vcrun2019 / vcrun2022", "Visual C++ runtime libraries used by many games and launchers.", "Install the version the game needs; do not stack all of them unnecessarily."],
                ["dotnet48 and variants", ".NET Framework support for launchers and tools that require it.", "Large download and can conflict in some prefixes; confirm the game really needs it."],
                ["corefonts / font components", "Microsoft fonts that fix missing or broken text in launchers and UIs.", "Mind licensing notes; generally harmless for in-game font problems."],
                ["d3dx9 and legacy DirectX components", "DirectX 9-era D3DX helper libraries that fix missing DLL errors in old games.", "They do not replace DXVK; install only if an old game truly asks for D3DX."],
                ["xact / faudio components", "Legacy audio libraries such as XAudio2 for older games.", "Check system audio and the Proton version before adding audio components."],
                ["win10 / win11 setting", "Changes the Windows version reported by the prefix.", "Some old games want Windows 7 or XP; match the game's requirement."]
              ]
            }
          },
          {
            type: "p",
            text: {
              tr: "Bottles, Wine prefix'lerini grafik arayüzle yönetmenin en temiz yoludur. Her uygulama veya oyun için ayrı bir “şişe” oluşturur; Gaming hazır ayarı DXVK, VKD3D ve Esync gibi seçenekleri açar, Dependencies sekmesi eksik çalışma zamanlarını tek tıkla kurar ve anlık görüntüler (snapshot) ayarları bozmadan geri dönmenizi sağlar. Bottles özellikle Steam dışı küçük oyunlar, Windows araçları ve farklı Wine sürümlerini denemek isteyenler için uygundur; büyük bir kütüphaneyi yönetmek için Lutris veya Heroic daha pratik olabilir.",
              en: "Bottles is the cleanest way to manage Wine prefixes with a graphical interface. It creates a separate “bottle” per app or game; the Gaming preset enables DXVK, VKD3D, and Esync, the Dependencies tab installs missing runtimes in one click, and snapshots let you roll back without wrecking settings. Bottles suits non-Steam small games, Windows tools, and trying different Wine versions; Lutris or Heroic may be handier for managing a large library."
            }
          },
          {
            type: "code",
            label: {
              tr: "Bottles'ı Flatpak ile kurma",
              en: "Installing Bottles via Flatpak"
            },
            text: "flatpak install flathub com.usebottles.bottles\nflatpak run com.usebottles.bottles",
            note: {
              tr: "İlk açılışta Flatpak'ın gerektirdiği ek bileşenleri indirmesini bekleyin. Yeni şişe oluştururken oyun için Gaming, normal programlar için Application hazır ayarını seçin; kurulum dosyasını şişenin içinden çalıştırın.",
              en: "On first launch, wait for Flatpak to download any required extras. When creating a bottle, choose the Gaming preset for games and Application for normal programs; run installers from inside the bottle."
            }
          },
          {
            type: "table",
            headers: {
              tr: ["Araç", "Varsayılan prefix / veri konumu", "Not"],
              en: ["Tool", "Default prefix / data location", "Note"]
            },
            rows: {
              tr: [
                ["Ham Wine", "~/.wine (veya $WINEPREFIX)", "Komut satırı ve izole testler için; oyun yöneticisi değildir."],
                ["Steam (native)", "~/.local/share/Steam/steamapps/compatdata/<APPID>/pfx", "Proton her oyun için ayrı prefix açar."],
                ["Steam (Flatpak)", "~/.var/app/com.valvesoftware.Steam/.local/share/Steam/steamapps/compatdata/<APPID>/pfx", "Yollar Flatpak sandbox'ı içindedir; yedek alırken buna dikkat edin."],
                ["Lutris", "~/Games altında oyun başına klasör", "Kurulumda veya oyun ayarlarında prefix yolunu değiştirebilirsiniz."],
                ["Heroic", "Heroic'in oyun ayarlarında gösterilen prefix klasörü", "Her oyun için Wine sürümü, DXVK ve winetricks ayrı yönetilir."],
                ["Bottles (Flatpak)", "~/.var/app/com.usebottles.bottles/data/bottles/bottles/<bottle>", "Her şişe ayrı prefix, ayar ve anlık görüntü deposudur."]
              ],
              en: [
                ["Plain Wine", "~/.wine (or $WINEPREFIX)", "For the command line and isolated tests; not a game manager."],
                ["Steam (native)", "~/.local/share/Steam/steamapps/compatdata/<APPID>/pfx", "Proton creates one prefix per game."],
                ["Steam (Flatpak)", "~/.var/app/com.valvesoftware.Steam/.local/share/Steam/steamapps/compatdata/<APPID>/pfx", "Paths live inside the Flatpak sandbox; remember this when backing up."],
                ["Lutris", "A folder per game under ~/Games", "You can change the prefix path during setup or in the game's settings."],
                ["Heroic", "The prefix folder shown in the game's settings", "Wine version, DXVK, and winetricks are managed per game."],
                ["Bottles (Flatpak)", "~/.var/app/com.usebottles.bottles/data/bottles/bottles/<bottle>", "Each bottle is a separate prefix, settings store, and snapshot repository."]
              ]
            }
          },
          {
            type: "callout",
            tone: "warn",
            title: {
              tr: "Wine güvenlik sınırı değildir",
              en: "Wine is not a security boundary"
            },
            text: {
              tr: "Wine ile çalıştırdığınız Windows programı sizin Linux kullanıcınızın yetkileriyle çalışır; prefix sadece dosyaları yalıtmaz, kötü niyetli bir .exe ev dizininizdeki dosyalara erişebilir. Bu yüzden güvenmediğiniz kaynaklardan indirdiğiniz oyunları, yamaları ve trainer'ları çalıştırmayın; korsan oyun ve “aktivasyon aracı” paketleri en yaygın zararlı yazılım tuzaklarındandır. Bottles'ın Flatpak sandbox'ı ek bir katman sağlar ama tam bir sanal makine veya konteyner güvenliği sunmaz; şüpheli programları ayrı bir kullanıcı hesabında veya sanal makinede test etmeyi düşünün.",
              en: "A Windows program you run through Wine runs with your Linux user's privileges; a prefix isolates files, not privileges, so a malicious .exe can read files in your home directory. Never run games, patches, or trainers downloaded from untrusted sources; pirated games and “activation tool” bundles are among the most common malware traps. Bottles' Flatpak sandbox adds a layer but is not a full VM or container boundary; consider testing suspicious software under a separate user account or in a virtual machine."
            }
          },
          {
            type: "callout",
            tone: "tip",
            title: {
              tr: "Winetricks'i bir düzeltme listesi gibi değil, son çare gibi kullanın",
              en: "Treat winetricks as a last resort, not a checklist"
            },
            text: {
              tr: "Her yeni prefix'e on bileşen kurmak yerine oyun açılmadığında logda eksik olan DLL'i bulun ve yalnızca onu kurun. Gereksiz .NET, d3dx ve codec kurulumları prefix'i şişirir, oyunlar arasında çakışmalara yol açar ve hata ayıklamayı zorlaştırır. Bir prefix bozulduysa saatlerce tamir etmeye çalışmak yerine yedeği alıp temiz bir prefix oluşturmak genellikle daha hızlıdır.",
              en: "Instead of installing ten components into every new prefix, find the missing DLL in the log when a game fails and install only that. Unnecessary .NET, d3dx, and codec installs bloat the prefix, cause conflicts, and make debugging harder. If a prefix breaks, backing up saves and creating a clean prefix is usually faster than hours of repair."
            }
          }
        ]
      },
      {
        id: "lutris",
        icon: "gamepad-2",
        title: {
          tr: "Lutris: Steam dışı oyunlar, kurulum scriptleri ve runner yönetimi",
          en: "Lutris: non-Steam games, install scripts, and runner management"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "Lutris, Linux'ta Steam dışı oyunları tek bir kütüphanede toplamak ve her oyun için farklı Wine, Proton, DXVK, VKD3D, DOSBox veya ScummVM çalıştırıcılarını yönetmek için olgun bir platformdur. En güçlü yanı, lutris.net üzerindeki topluluk kurulum scriptleridir: bir oyunu aratıp tek tıkla kurabilir, gerekli Wine sürümü ve bağımlılıklar otomatik ayarlanabilir. 2026 sonu itibarıyla Lutris 0.5.23 kararlı sürümü kullanımdadır; GOG ve Epic gibi mağaza bağlantıları da desteklenir, ancak Epic/GOG için Heroic daha akıcı bir deneyim sunabilir.",
              en: "Lutris is a mature platform for bringing non-Steam games into one library and managing different Wine, Proton, DXVK, VKD3D, DOSBox, or ScummVM runners per game. Its strongest asset is the community install scripts on lutris.net: search for a game and install it in one click, with the right Wine version and dependencies configured automatically. Lutris 0.5.23 is the stable release as of late 2026; store connections such as GOG and Epic are supported, though Heroic often feels smoother for Epic and GOG."
            }
          },
          {
            type: "code",
            label: {
              tr: "Lutris'i Flatpak ile kurun (önerilen)",
              en: "Install Lutris via Flatpak (recommended)"
            },
            text: "flatpak install flathub net.lutris.Lutris\nflatpak run net.lutris.Lutris",
            note: {
              tr: "Arch/CachyOS'ta sudo pacman -S lutris, Fedora'da RPM Fusion etkinken sudo dnf install lutris da kullanılabilir; ancak Flatpak sürümü farklı dağıtımlarda aynı runner deneyimini verir ve sistem kütüphanelerini kirletmez. Flatpak Lutris'in oyun klasörlerine erişimi olduğundan emin olun.",
              en: "On Arch/CachyOS you can also use sudo pacman -S lutris, and on Fedora sudo dnf install lutris with RPM Fusion enabled; the Flatpak build gives the same runner experience across distributions and does not pollute system libraries. Verify that Flatpak Lutris can access your games folder."
            }
          },
          {
            type: "steps",
            items: [
              {
                tr: "Lutris'i ilk açtığınızda Runner tercihlerini kontrol edin. Wine sürümü listesinde Wine-GE veya Lutris-GE gibi güncel bir yapı seçin; DXVK'yı etkinleştirin. Sisteminizde Vulkan çalışmıyorsa Lutris de çalışmaz; önce sürücü kontrolünü tamamlayın.",
                en: "On first launch, check the runner preferences. Pick a current build such as Wine-GE or Lutris-GE in the Wine version list and enable DXVK. If Vulkan is not working on your system, Lutris will not either; finish the driver check first."
              },
              {
                tr: "lutris.net adresinde oyunun adını arayın, uyumluluk puanına ve scriptin son güncellemesine bakın. “Install” düğmesine bastığınızda script Lutris'te açılır; kurulum adımlarını ve indirilecek dosya listesini okuyun. Bazı scriptler sizden orijinal kurulum dosyasını veya mağaza hesabı girişini ister.",
                en: "Search for the game on lutris.net and review its compatibility rating and the script's last update. Clicking “Install” opens the script in Lutris; read the install steps and the list of downloads. Some scripts ask for the original installer file or a store login."
              },
              {
                tr: "Steam dışı bir kurulumu elle eklemek için sol üstteki artı düğmesinden “Yerel olarak yüklü oyun ekle”yi seçin. Runner olarak Wine'ı, Game options bölümünde çalıştırılacak .exe dosyasını ve prefix klasörünü belirtin.",
                en: "To add a non-Steam install manually, click the plus button and choose “Add locally installed game.” Select Wine as the runner, then set the .exe executable and prefix folder under Game options."
              },
              {
                tr: "Runner options bölümünde Wine sürümünü, DXVK'yı ve DirectX 12 oyunları için VKD3D'yı seçin. FSync, Esync ve Ntsync gibi eşitleme seçeneklerini varsayılanda bırakın; yalnızca sorun yaşarsanız tek tek deneyin. Her oyunun kendi prefix'ini kullanmayı alışkanlık edinin.",
                en: "In Runner options, choose the Wine version, enable DXVK, and enable VKD3D for DirectX 12 games. Leave synchronization options such as FSync, Esync, and Ntsync at defaults, testing one at a time only if problems appear. Make it a habit to give each game its own prefix."
              },
              {
                tr: "Kaydettikten sonra oyunu kütüphaneden başlatın. Açılmazsa önce Lutris'in runner ve DXVK ayarlarını, sonra oyunun başlatma komutunu ve log çıktısını kontrol edin. Lutris'in çalışma klasörlerini ~/Games gibi Linux dosya sistemindeki bir yere koyun.",
                en: "After saving, launch the game from the library. If it fails, check Lutris's runner and DXVK settings first, then the game's launch command and log output. Keep Lutris working folders on a Linux filesystem such as ~/Games."
              }
            ]
          },
          {
            type: "table",
            headers: {
              tr: ["Lutris seçeneği", "Ne yapar?", "Öneri"],
              en: ["Lutris option", "What it does", "Recommendation"]
            },
            rows: {
              tr: [
                ["Wine sürümü", "Oyunun çalıştırılacağı Wine/Wine-GE/Proton yapısını seçer", "Genel oyunlar için güncel Wine-GE; Proton gerektirenlerde Proton-GE deneyin."],
                ["DXVK", "DirectX 9/10/11 çağrılarını Vulkan'a çevirir", "DirectX 9–11 oyunlarında açık kalsın."],
                ["VKD3D", "DirectX 12 çağrılarını Vulkan'a çevirir", "Sadece DirectX 12 oyunlarında açın; DX9 oyunda gereksizdir."],
                ["Esync / FSync / Ntsync", "CPU iş parçacığı eşitlemesini hızlandırır", "Varsayılandan başlayın; birini açıp diğerini kapatarak deneyin."],
                ["System options / GameMode", "Oyun sırasında sistem önceliği ve ek ayarlar", "GameMode destekliyorsa açın; overlay'leri test ederek ekleyin."],
                ["Prefix", "Oyunun Windows ortamı (C: sürücüsü, kayıt defteri, DLL'ler)", "Her oyun için ayrı prefix; yedeği bu klasörden alın."],
                ["Lutris runtime", "Lutris'in taşınabilir kütüphane paketi", "Sorun çıkmadıkça açık bırakın; eski rehberlerdeki kapatma önerileri güncel değildir."]
              ],
              en: [
                ["Wine version", "Selects the Wine/Wine-GE/Proton build used to run the game", "Use current Wine-GE for most games; try Proton-GE for titles that need Proton."],
                ["DXVK", "Translates DirectX 9/10/11 calls to Vulkan", "Keep enabled for DirectX 9–11 games."],
                ["VKD3D", "Translates DirectX 12 calls to Vulkan", "Enable only for DirectX 12 games; unnecessary for DX9."],
                ["Esync / FSync / Ntsync", "Speeds up CPU thread synchronization", "Start with defaults; test one enabled and the others off."],
                ["System options / GameMode", "System priority and extra settings while playing", "Enable GameMode where supported; add overlays only after testing."],
                ["Prefix", "The game's Windows environment (C: drive, registry, DLLs)", "One prefix per game; back up saves from this folder."],
                ["Lutris runtime", "Lutris's portable library bundle", "Leave on unless it causes a specific problem; older advice to disable it is outdated."]
              ]
            }
          },
          {
            type: "callout",
            tone: "warn",
            title: {
              tr: "Kurulum scriptlerini körü kara çalıştırmayın",
              en: "Do not run install scripts blindly"
            },
            text: {
              tr: "Lutris scriptleri topluluk tarafından hazırlanır ve bakımı her zaman güncel olmayabilir. Script bir sudo komutu istiyorsa, bilinmeyen bir siteden dosya indiriyorsa veya sistem ayarlarını değiştiriyorsa durun ve script içeriğini okuyun. Mümkünse oyunun resmi dağıtıcısından indirilen kurulum dosyasını kendi prefix'inize elle kurmak daha güvenli olabilir. Bozuk bir script, oyunun hiç açılmamasından daha kötü sonuçlar doğurabilir.",
              en: "Lutris scripts are community-maintained and may not always be up to date. If a script asks for sudo, downloads files from an unknown site, or changes system settings, stop and read the script. Installing the official installer into your own prefix can be safer when in doubt. A broken script can cause worse results than a game that simply fails to start."
            }
          },
          {
            type: "callout",
            tone: "tip",
            title: {
              tr: "Lutris mi Heroic mi? İkisi de kalabilir",
              en: "Lutris or Heroic? Both can stay"
            },
            text: {
              tr: "Heroic'i Epic Games, GOG ve Amazon hesaplarınızı yönetmek ve mağazadan oyun indirmek için; Lutris'i Steam dışı .exe kurulumları, eski oyunlar, emülatör/ScummVM entegrasyonu ve topluluk scriptleri için kullanın. Aynı oyunu iki araçta da kurup iki farklı prefix'e sahip olmak kafa karıştırıcıdır; oyun başına tek bir araç seçin ve not tutun. İkisini birlikte kurmanın bir zararı yoktur.",
              en: "Use Heroic to manage Epic Games, GOG, and Amazon accounts and download store games; use Lutris for non-Steam .exe installs, older games, emulator/ScummVM integration, and community scripts. Installing the same game in both tools creates two prefixes and confusion; pick one tool per game and keep notes. There is no harm in having both installed."
            }
          }
        ]
      },
      {
        id: "heroic-games-launcher",
        icon: "download",
        title: {
          tr: "Heroic Games Launcher: Epic, GOG ve Amazon oyunlarını Linux'ta çalıştırın",
          en: "Heroic Games Launcher: play Epic, GOG, and Amazon games on Linux"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "Heroic Games Launcher, Epic Games Store, GOG ve Amazon Games oyunlarını Linux'a getiren açık kaynak bir başlatıcıdır. Kendi Wine yöneticisiyle Wine-GE veya GE-Proton gibi çalıştırıcıları indirir; DXVK, VKD3D, Esync/FSync ve winetricks bileşenlerini oyun başına yönetir. 2026 sonunda kararlı dal 2.22.4 iken 3.0.0 beta ayrı bir kanalda ilerliyor; günlük kullanımda kararlı sürümde kalın. Heroic özellikle Epic'teki ücretsiz oyunları ve GOG kütüphanesini Linux'ta oynamanın en pratik yoludur.",
              en: "Heroic Games Launcher is an open-source launcher that brings Epic Games Store, GOG, and Amazon Games titles to Linux. Its own Wine manager downloads runners such as Wine-GE or GE-Proton, and it manages DXVK, VKD3D, Esync/FSync, and winetricks components per game. As of late 2026 the stable branch is 2.22.4 while 3.0.0 beta advances on a separate channel; stay on stable for daily use. Heroic is the most practical way to play Epic's free games and a GOG library on Linux."
            }
          },
          {
            type: "code",
            label: {
              tr: "Heroic Games Launcher'ı Flatpak ile kurun",
              en: "Install Heroic Games Launcher via Flatpak"
            },
            text: "flatpak install flathub com.heroicgameslauncher.hgl\nflatpak run com.heroicgameslauncher.hgl",
            note: {
              tr: "Heroic'in kendi resmî sitesindeki AppImage ve paketleri de vardır; ancak Flatpak sürümü güncellemeleri ve Flatpak izinlerini merkezî yönetir. İlk açılışta dil, varsayılan kurulum klasörü ve Wine ayarlarını seçebilirsiniz.",
              en: "Heroic also offers AppImages and packages on its official site, but Flatpak centralizes updates and sandbox permissions. On first launch you can choose the language, default install folder, and Wine settings."
            }
          },
          {
            type: "steps",
            items: [
              {
                tr: "Heroic'i açın ve mağazalar bölümünden Epic Games, GOG veya Amazon hesabınıza giriş yapın. Giriş tarayıcıda veya Heroic'in kendi penceresinde tamamlanır; iki adımlı doğrulamayı etkinleştirin ve oturum bilgilerinizi kimseyle paylaşmayın.",
                en: "Open Heroic and sign in to your Epic Games, GOG, or Amazon account from the Stores section. Login completes in your browser or inside Heroic; enable two-factor authentication and never share session credentials."
              },
              {
                tr: "Kütüphaneyi yenileyip oyunu seçin ve Install deyin. Kurulum diski olarak Linux dosya sistemindeki bir klasörü seçin; NTFS veya ağ sürücüsü kullanmayın. İndirme ve kurulum sırasında Wine ayarlarını değiştirmeyin.",
                en: "Refresh the library, pick the game, and click Install. Choose a folder on a Linux filesystem; avoid NTFS or network drives. Do not change Wine settings while downloading and installing."
              },
              {
                tr: "Oyun ayarlarında Wine sürümünü seçin. Heroic'in Wine Manager bölümünden güncel bir Wine-GE veya GE-Proton indirebilirsiniz. DirectX 9–11 oyunları için DXVK'yı, DirectX 12 oyunları için VKD3D'yı açık bırakın; eski oyunlarda Windows sürümünü Windows 7 veya 10 yapmak gerekebilir.",
                en: "Choose the Wine version in the game's settings. Heroic's Wine Manager can download a current Wine-GE or GE-Proton build. Leave DXVK on for DirectX 9–11 games and enable VKD3D for DirectX 12; older titles may need the Windows version set to Windows 7 or 10."
              },
              {
                tr: "Gerekirse Winetricks düğmesiyle yalnızca eksik bileşeni kurun: Visual C++ çalışma zamanları (vcrun2019/2022), .NET veya ses kütüphaneleri gibi. Oyunun gerçekten istediği bileşeni kurmak için önce Heroic günlüklerine bakın.",
                en: "If needed, use the Winetricks button to install only the missing component: Visual C++ runtimes (vcrun2019/2022), .NET, or audio libraries. Check Heroic's logs first to see what the game actually asks for."
              },
              {
                tr: "Oyunu başlatın. İlk açılışta launcher güncellemesi veya shader derlemesi uzun sürebilir. Başarısız olursa Heroic'in log ekranını açın, sonra Wine sürümünü veya DXVK/VKD3D ayarını tek tek değiştirin.",
                en: "Launch the game. First start can take a while for launcher updates or shader compilation. If it fails, open Heroic's log view, then change the Wine version or DXVK/VKD3D setting one at a time."
              }
            ]
          },
          {
            type: "table",
            headers: {
              tr: ["Heroic oyun ayarı", "Öneri", "Sorun çıkarsa"],
              en: ["Heroic game setting", "Recommendation", "If it misbehaves"]
            },
            rows: {
              tr: [
                ["Wine Version", "Güncel Wine-GE veya GE-Proton; oyunun ProtonDB/heroic raporlarına bakın.", "Komşu bir sürüme geçin; tüm oyunlarda global değiştirmeyin."],
                ["Windows Version", "Varsayılan Windows 10; çok eski oyunlarda Windows 7 deneyin.", "Oyunun kendi belgelerindeki sürüme dönün."],
                ["DXVK", "DirectX 9–11 oyunlarında açık.", "Açıksa ve oyun açılmıyorsa DXVK sürümünü varsayılan yapın."],
                ["VKD3D", "DirectX 12 oyunlarında açık; DX9/11'de gerekmez.", "DX12 oyunu açılmıyorsa Proton-GE veya farklı VKD3D sürümü deneyin."],
                ["Esync / FSync", "Varsayılan; performans sorununda tek tek deneyin.", "İkisini de kapatıp kararlılığı test edin."],
                ["Winetricks", "Yalnızca logda eksik görünen bileşen.", "Prefix'i yedekleyip yeniden oluşturun."],
                ["Launch arguments", "Gerekmedikçe boş bırakın; GameMode/MangoHud varsa ayarlardan veya başlatma satırından ekleyin.", "Değişkenleri tek tek ekleyin."]
              ],
              en: [
                ["Wine Version", "Current Wine-GE or GE-Proton; check reports for the game.", "Switch to an adjacent build; do not change it globally for every game."],
                ["Windows Version", "Default Windows 10; try Windows 7 for very old games.", "Return to the version named in the game's documentation."],
                ["DXVK", "On for DirectX 9–11 games.", "If enabled and the game fails, reset DXVK to the default build."],
                ["VKD3D", "On for DirectX 12 games; not needed for DX9/11.", "If a DX12 game fails, try Proton-GE or another VKD3D build."],
                ["Esync / FSync", "Defaults; test one at a time if performance suffers.", "Disable both to check stability."],
                ["Winetricks", "Only the component missing from the log.", "Back up and recreate the prefix."],
                ["Launch arguments", "Leave empty unless needed; add GameMode/MangoHud from settings or the launch line.", "Add variables one at a time."]
              ]
            }
          },
          {
            type: "callout",
            tone: "tip",
            title: {
              tr: "Kayıt dosyalarını yedekleyin, bulut senkronizasyonuna güvenmeyin",
              en: "Back up save files; do not trust cloud sync alone"
            },
            text: {
              tr: "Epic ve GOG oyunlarının birçoğu bulut kaydını destekler ama Heroic'te senkronizasyon her zaman Windows'taki kadar kusursuz olmayabilir; özellikle Wine sürümü değiştirdiğinizde veya prefix'i sıfırladığınızda yerel kayıtlar kaybolabilir. Oyunun kayıt klasörünü (çoğunlukla prefix içindeki Documents/Saved Games gibi bir yol) düzenli olarak dışarı kopyalayın. Oyunun ayarlarında bulut kaydı açıksa bile ilk oturumda bir yedek almak iyi bir alışkanlıktır.",
              en: "Many Epic and GOG games support cloud saves, but syncing through Heroic may not always be as seamless as on Windows; local saves can disappear, especially after changing Wine versions or resetting a prefix. Copy the game's save folder (often a path such as Documents/Saved Games inside the prefix) elsewhere regularly. Even with cloud saves enabled, taking a backup after your first session is a good habit."
            }
          },
          {
            type: "callout",
            tone: "warn",
            title: {
              tr: "Çevrimiçi oyunlarda anti-cheat ve hesap güvenliği",
              en: "Anti-cheat and account security in online games"
            },
            text: {
              tr: "Heroic, Epic hesabınızla oyunu indirip başlatmanızı sağlar; ancak oyunun kendi anti-cheat'i (Easy Anti-Cheat, BattlEye, Epic Online Services'in korumalı oyunları) Linux'ta çalışmıyorsa Heroic bunu aşamaz. Hesap bilgilerinizi üçüncü taraf sitelerde paylaşan “bedava oyun” araçları kimlik avıdır. Oturumunuz süresi dolduğunda Heroic'te yeniden giriş yapmanız gerekebilir; bu normaldir.",
              en: "Heroic lets you download and launch a game with your Epic account, but it cannot bypass the game's own anti-cheat (Easy Anti-Cheat, BattlEye, or protected Epic Online Services titles) when that does not work on Linux. “Free game” tools asking for your credentials on third-party sites are phishing. When a session expires you may need to sign in again in Heroic; that is normal."
            }
          }
        ]
      },
      {
        id: "other-tools-and-emulators",
        icon: "grid-2x2",
        title: {
          tr: "Bottles, Faugus, umu-launcher ve emülatörler: geri kalan her şey",
          en: "Bottles, Faugus, umu-launcher, and emulators: everything else"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "Steam, Lutris ve Heroic günlük ihtiyacın büyük kısmını karşılar; ancak bazı senaryolar için daha sade veya daha özel araçlar vardır. Bottles'ı Windows uygulamaları ve küçük oyunlar için yalıtılmış ortam olarak, Faugus Launcher'ı hızlı bir Steam dışı başlatıcı olarak, RetroArch ve diğerlerini ise konsol oyunları için kullanabilirsiniz. Bu araçların ortak noktası, arka planda yine Wine/Proton ve Vulkan çalıştırmalarıdır; yani sürücü ve prefix temelleri aynıdır.",
              en: "Steam, Lutris, and Heroic cover most daily needs, but some scenarios benefit from simpler or more specialized tools. Use Bottles as an isolated environment for Windows apps and small games, Faugus Launcher as a quick non-Steam launcher, and RetroArch and friends for console games. All of them still run Wine/Proton and Vulkan underneath, so the driver and prefix fundamentals are the same."
            }
          },
          {
            type: "table",
            headers: {
              tr: ["Araç", "En iyi olduğu iş", "Kısa not"],
              en: ["Tool", "Best for", "Short note"]
            },
            rows: {
              tr: [
                ["Steam + Proton", "Steam kütüphanesi ve Windows oyunlarının çoğu", "Desteği Valve sağlar; oyun başına Proton seçilebilir."],
                ["Heroic Games Launcher", "Epic Games, GOG, Amazon", "Mağaza hesaplarını ve Wine yöneticisini bir arada tutar."],
                ["Lutris", "Steam dışı .exe, kurulum scriptleri, eski oyunlar", "Runner yönetimi güçlü; script güvenliğine dikkat."],
                ["Bottles", "Windows uygulamaları, küçük oyunlar, izole denemeler", "Gaming hazır ayarı ve şişe anlık görüntüleri."],
                ["Faugus Launcher", "Steam dışı oyunları sade arayüzle hızlı başlatma", "Lutris'e daha hafif bir alternatif arayanlar için."],
                ["umu-launcher", "Steam dışı oyunları Proton ile çalıştıran ortak altyapı", "Diğer başlatıcılar arka planda kullanır; doğrudan kurmak genellikle gerekmez."],
                ["Minigalaxy / itch.io", "GOG ve itch.io bağımsız oyunları", "Küçük kütüphaneler için sade istemciler."],
                ["RetroArch", "Çok sayıda klasik konsolu tek arayüzde toplamak", "BIOS ve ROM yasallığı; çekirdek (core) seçimi."],
                ["PCSX2 / DuckStation / RPCS3", "PS2 / PS1 / PS3 oyunları", "Sistem başına ayrı emülatör; BIOS/firmware gerekir."],
                ["ScummVM", "Klasik macera oyunları", "Dosya tabanlı, hafif ve çok uyumlu."]
              ],
              en: [
                ["Steam + Proton", "Your Steam library and most Windows games", "Valve-supported; Proton can be chosen per game."],
                ["Heroic Games Launcher", "Epic Games, GOG, Amazon", "Keeps store accounts and the Wine manager together."],
                ["Lutris", "Non-Steam .exe installs, scripts, older games", "Strong runner management; mind script safety."],
                ["Bottles", "Windows apps, small games, isolated tests", "Gaming preset and bottle snapshots."],
                ["Faugus Launcher", "Quickly launching non-Steam games from a simple UI", "For those wanting a lighter Lutris alternative."],
                ["umu-launcher", "Shared backend that runs non-Steam games with Proton", "Other launchers use it under the hood; installing it directly is rarely needed."],
                ["Minigalaxy / itch.io", "GOG and itch.io indie games", "Simple clients for smaller libraries."],
                ["RetroArch", "Many classic consoles under one interface", "BIOS/ROM legality; pick the right core."],
                ["PCSX2 / DuckStation / RPCS3", "PS2 / PS1 / PS3 games", "A dedicated emulator per system; BIOS/firmware needed."],
                ["ScummVM", "Classic adventure games", "File-based, light, and very compatible."]
              ]
            }
          },
          {
            type: "code",
            label: {
              tr: "Emülatörleri Flatpak ile kurma",
              en: "Installing emulators via Flatpak"
            },
            text: "flatpak install flathub org.libretro.RetroArch\nflatpak install flathub net.pcsx2.PCSX2\nflatpak install flathub org.duckstation.DuckStation\nflatpak install flathub net.rpcs3.RPCS3",
            note: {
              tr: "Emülatörler Flatpak'ta da güncel tutulur. Kurulumdan sonra BIOS/firmware dosyalarını emülatörün kendi klasörüne ekleyin; bazı sistemler (PS2, PS3) BIOS olmadan açılmaz. Steam Deck veya Bazzite el konsolu modunda EmuDeck gibi araçlar bu kurulumu otomatik yapabilir.",
              en: "Emulators are kept current on Flatpak too. After installation, place BIOS/firmware files in the emulator's own folder; some systems (PS2, PS3) will not start without them. On a Steam Deck or Bazzite handheld, tools such as EmuDeck can automate this setup."
            }
          },
          {
            type: "steps",
            items: [
              {
                tr: "Hangi sistemi oynayacağınızı belirleyin: PS1 için DuckStation, PS2 için PCSX2, PS3 için RPCS3, GameCube/Wii için Dolphin, genel retro için RetroArch. Tek bir emülatörün her şeyi yapmasını beklemek yerine sistem başına doğru aracı seçin.",
                en: "Decide which system you want to play: DuckStation for PS1, PCSX2 for PS2, RPCS3 for PS3, Dolphin for GameCube/Wii, and RetroArch for general retro. Choose the right tool per system instead of expecting one emulator to do everything."
              },
              {
                tr: "Oyun kumandanızı bağlayın ve emülatörün giriş ayarlarından eşleyin. PS4/PS5 kolu, Xbox kolu veya 8BitDo gibi kontroller çoğu emülatörde doğrudan tanınır; Steam Input'u emülatör içinde devre dışı bırakmak çift giriş sorunlarını önler.",
                en: "Connect your controller and map it in the emulator's input settings. PS4/PS5, Xbox, or 8BitDo controllers are recognized directly in most emulators; disabling Steam Input inside the emulator avoids duplicate-input issues."
              },
              {
                tr: "Oyununuzun yasal yedeğini kendi cihazınızdan (dump) alın, BIOS/firmware dosyalarını emülatörün belirttiği klasöre koyun. Görüntü ayarında 4K/1080p ölçekleme, doku filtreleme ve shader seçeneklerini donanımınıza göre açın.",
                en: "Dump your own legally owned game and firmware files into the folder the emulator expects. In display settings, enable resolution scaling, texture filtering, and shaders to suit your hardware."
              },
              {
                tr: "Oyunu açıp performansı gözlemleyin; takılma varsa Vulkan arka ucunu (varsa) seçin, çözünürlük ölçeğini düşürün veya ayarları kapatın. Kayıt dosyalarını ve memory card görüntülerini yedeklemeyi unutmayın.",
                en: "Start the game and watch performance; if it stutters, choose the Vulkan backend where available, lower resolution scale, or turn off effects. Back up save files and memory-card images."
              }
            ]
          },
          {
            type: "callout",
            tone: "warn",
            title: {
              tr: "ROM, BIOS ve telif hakları",
              en: "ROMs, BIOS files, and copyright"
            },
            text: {
              tr: "Emülatör yazılımlarının kendisi yasaldır; ancak oyun ROM'ları ve konsol BIOS dosyaları telif hakkına tabidir. Kendi sahip olduğunuz oyun kartuşlarının ve konsollarınızın yasal yedeğini (dump) almak birçok ülkede kişisel kullanım için kabul edilir; internetten ROM veya BIOS indirmek çoğu yargı alanında hukuka aykırıdır. Bu rehber hiçbir korsan ROM veya BIOS kaynağı önermez.",
              en: "Emulator software itself is legal, but game ROMs and console BIOS files are copyrighted. Dumping backups of cartridges and consoles you own is accepted for personal use in many countries; downloading ROMs or BIOS files from the internet is unlawful in most jurisdictions. This guide does not recommend any pirated ROM or BIOS source."
            }
          },
          {
            type: "callout",
            tone: "tip",
            title: {
              tr: "Faugus ve umu-launcher'ı ne zaman denemelisiniz?",
              en: "When to try Faugus and umu-launcher"
            },
            text: {
              tr: "Lutris arayüzü size ağır geliyor veya yalnızca tek bir .exe'yi hızlıca çalıştırmak istiyorsanız Faugus Launcher pratik bir seçenek olabilir. umu-launcher ise adını başlatıcıların loglarında görebileceğiniz bir altyapıdır: Steam dışı oyunları Proton çalışma zamanı ve Steam Linux Runtime ile çalıştırmayı standartlaştırır. Lutris ve Heroic gibi araçlar bunu arka planda kullanıyorsa, ayrıca kurmanız veya yapılandırmanız genellikle gerekmez.",
              en: "If the Lutris interface feels heavy or you only want to run a single .exe quickly, Faugus Launcher can be handy. umu-launcher is infrastructure you may see named in launcher logs: it standardizes running non-Steam games with the Proton runtime and Steam Linux Runtime. When tools such as Lutris and Heroic use it under the hood, you usually do not need to install or configure it separately."
            }
          }
        ]
      },
      {
        id: "performance-and-visual-settings",
        icon: "zap",
        title: {
          tr: "Performans ve görüntü: MangoHud, GameMode, Gamescope, HDR/VRR ve FSR",
          en: "Performance and display: MangoHud, GameMode, Gamescope, HDR/VRR, and FSR"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "Linux'ta oyun performansı çoğunlukla sürücü, Vulkan, Proton sürümü ve oyunun kendi ayarlarıyla belirlenir. MangoHud, GameMode ve Gamescope gibi araçlar ise ölçüm, sistem önceliği ve pencere/kompozisyon yönetimi konusunda yardımcı olur; sihirli FPS artışı sağlamazlar. Bu yüzden her rehberde gördüğünüz başlatma seçeneklerini üst üste eklemek yerine önce ölçün, tek bir değişkeni değiştirin ve sonucu kare süresi ve 1% low değerleriyle karşılaştırın.",
              en: "Gaming performance on Linux is mostly determined by the driver, Vulkan, the Proton version, and the game's own settings. Tools such as MangoHud, GameMode, and Gamescope help with measurement, system priority, and window/compositing management; they are not magic FPS boosts. Rather than stacking every launch option you see, measure first, change one variable, and compare results using frame times and 1% lows."
            }
          },
          {
            type: "table",
            headers: {
              tr: ["Araç", "Görevi", "Kullanım yeri"],
              en: ["Tool", "Purpose", "Where it is used"]
            },
            rows: {
              tr: [
                ["MangoHud", "FPS, kare süresi, GPU/CPU yükü ve sıcaklık katmanı", "Başlatma seçeneğinde mangohud sarmalayıcısı veya Lutris/Heroic ayarları."],
                ["GameMode", "Oyun sırasında CPU ayarlayıcısı ve süreç önceliği gibi iyileştirmeler", "gamemoderun %command% veya Lutris/Heroic anahtarı."],
                ["Gamescope", "Odaklanmış kompozitör; çözünürlük ölçekleme, kare sınırı, FSR, HDR desteği", "Steam başlatma seçeneği veya Bazzite/SteamOS oturumu."],
                ["GOverlay", "MangoHud ve benzeri katmanlar için grafik ayar arayüzü", "Masaüstünde yapılandırma dosyası düzenlemek yerine."],
                ["DXVK_HUD", "DXVK'nın kendi tanılama katmanı", "Yalnızca kısa süreli tanılama; sürekli açmayın."],
                ["VKBasalt", "Vulkan son işleme (keskinleştirme, renk) katmanı", "Çevrimiçi oyunlarda anti-cheat riski; dikkatli kullanın."]
              ],
              en: [
                ["MangoHud", "FPS, frame time, GPU/CPU load, and temperature overlay", "Launch option as a mangohud wrapper, or Lutris/Heroic settings."],
                ["GameMode", "Temporary CPU governor and process priority tweaks while gaming", "gamemoderun %command% or the Lutris/Heroic toggle."],
                ["Gamescope", "Focused compositor; resolution scaling, frame limiting, FSR, HDR support", "Steam launch option or the Bazzite/SteamOS session."],
                ["GOverlay", "Graphical configuration for MangoHud and similar layers", "On the desktop instead of editing config files by hand."],
                ["DXVK_HUD", "DXVK's own diagnostic overlay", "Short-lived diagnostics only; do not leave it on."],
                ["VKBasalt", "Vulkan post-processing (sharpening, color) layer", "Anti-cheat risk in online games; use with care."]
              ]
            }
          },
          {
            type: "code",
            label: {
              tr: "Performans ve görüntü için başlatma seçeneği örnekleri",
              en: "Example launch options for performance and display"
            },
            text: "# GameMode + MangoHud\ngamemoderun mangohud %command%\n\n# Gamescope ile sabit çözünürlük, yenileme ve tam ekran\ngamescope -W 2560 -H 1440 -r 144 -f -- %command%\n\n# Gamescope + GameMode + MangoHud birlikte\ngamescope -W 2560 -H 1440 -r 144 -f -- gamemoderun mangohud %command%",
            note: {
              tr: "2560, 1440 ve 144 değerlerini kendi ekranınıza göre değiştirin. Gamescope'u her oyunda açmak gerekmez; kompozitör takılması, çoklu monitör sorunları, yapay kare sınırı veya ölçekleme ihtiyacı varsa deneyin. Bu komutları Steam'de oyunun Özellikler → Genel → Başlatma Seçenekleri alanına tek satır olarak yazın.",
              en: "Replace 2560, 1440, and 144 with your display's values. Gamescope is not needed for every game; try it for compositor stutter, multi-monitor issues, software frame limiting, or scaling. Paste these commands as a single line into the game's Properties → General → Launch Options in Steam."
            }
          },
          {
            type: "steps",
            items: [
              {
                tr: "Önce ölçüm alın: MangoHud'u açıp oyunun birkaç dakikalık tipik bir bölümünde ortalama FPS, 1% low ve kare süresi grafiğine bakın. Yalnızca ortalama FPS yüksek diye oyun akıcı olmayabilir; kare süresindeki zıplamalar takılma hissinin asıl sebebidir.",
                en: "Measure first: enable MangoHud and look at average FPS, 1% lows, and the frame-time graph over a few typical minutes. High average FPS alone does not mean smooth gameplay; spikes in frame time cause the stutter you feel."
              },
              {
                tr: "Sürücü ve sistemi güncel tutun; AMD'de Mesa/RADV, Intel'de ANV, NVIDIA'da güncel sürücü büyük fark yaratır. Masaüstünde gereksiz arka plan uygulamalarını, tarayıcı sekmelerini ve kayıt/overlay yazılımlarını kapatın.",
                en: "Keep the driver and system current; Mesa/RADV on AMD, ANV on Intel, and a current NVIDIA driver make a big difference. Close unnecessary background apps, browser tabs, and recording/overlay software on the desktop."
              },
              {
                tr: "Önce oyun içi ayarları düşürün: gölgeler, yansımalar, alan derinliği ve doku kalitesi genellikle en pahalı ayarlardır. Oyunun sunduğu FSR/DLSS benzeri ölçekleme varsa onu kullanın; yoksa Gamescope'un ölçekleme seçeneklerini değerlendirin.",
                en: "Lower in-game settings first: shadows, reflections, depth of field, and texture quality are usually the most expensive. Use the game's built-in FSR/DLSS-style upscaling if available; otherwise consider Gamescope's scaling options."
              },
              {
                tr: "GameMode'u açın ve oyunun kare hızını ekran yenileme hızına göre sınırlayın (örneğin 144 Hz ekranda 138–141 FPS). Sabit kare sınırı, ekran kartının gereksiz yüksek kareler üretmesini ve coil whine/isınmayı azaltır; VRR varsa daha da pürüzsüz olur.",
                en: "Enable GameMode and cap the frame rate relative to your refresh rate (for example 138–141 FPS on a 144 Hz display). A steady cap stops the GPU from rendering wasteful extra frames and reduces coil whine/heat; with VRR it feels smoother still."
              },
              {
                tr: "Shader takılmalarına ilk açılışta sabredin: Vulkan pipeline derlemesi tamamlanınca düzelir. Steam'in gölgelendirici ön önbelleğe almasını açık bırakın; oyunun kendi shader önbelleğini sık sık silmek durumu kötüleştirir.",
                en: "Be patient with first-run shader stutter: it improves once Vulkan pipeline compilation finishes. Leave Steam's shader pre-caching on; frequently wiping the game's shader cache makes things worse."
              },
              {
                tr: "Son çare olarak oyun başına farklı Proton/GE-Proton sürümü deneyin. Sürücü, ayar ve aygıt değişmeden yalnızca Proton değiştirmek performansı bazen düzeltir bazen bozar; önceki ölçümle karşılaştırmadan karar vermeyin.",
                en: "As a last resort, try a different Proton/GE-Proton build per game. Changing only Proton, without changing the driver or settings, sometimes fixes and sometimes hurts performance; do not decide without comparing against your earlier measurement."
              }
            ]
          },
          {
            type: "callout",
            tone: "tip",
            title: {
              tr: "HDR ve VRR: donanım ve masaüstü desteklerse gerçekten güzel",
              en: "HDR and VRR: genuinely nice when hardware and desktop support them"
            },
            text: {
              tr: "HDR için HDR destekli bir ekran, uygun kablo, GPU sürücüsü, Wayland tabanlı güncel bir masaüstü (KDE Plasma veya GNOME) ve oyunun HDR desteği gerekir. Bazzite ve SteamOS, Gamescope oturumu sayesinde HDR ve VRR'ı en kolay sunan sistemlerdir. VRR (FreeSync/Adaptive Sync) için monitörün ayarı ve kompozitörün VRR desteği açık olmalıdır. HDR açıkken performans biraz düşebilir; desteklenmeyen oyunlarda zorlamak görüntüyü bozabilir.",
              en: "HDR needs an HDR display, a suitable cable, GPU driver support, a current Wayland desktop (KDE Plasma or GNOME), and HDR support in the game. Bazzite and SteamOS make HDR and VRR easiest through the Gamescope session. For VRR (FreeSync/Adaptive Sync), enable it on the monitor and ensure the compositor supports it. HDR can cost some performance, and forcing it in unsupported games can break the image."
            }
          },
          {
            type: "callout",
            tone: "warn",
            title: {
              tr: "Overlay, keskinleştirme ve DLL enjeksiyonu anti-cheat riski taşır",
              en: "Overlays, sharpening, and DLL injection carry anti-cheat risk"
            },
            text: {
              tr: "MangoHud ve GameMode yaygın olarak güvenli kabul edilse de bazı çok oyunculu oyunlar herhangi bir üçüncü taraf katmanı yasaklayabilir veya hile olarak algılayabilir. VKBasalt, ReShade, kaynak enjeksiyonu ve mod menüleri özellikle rekabetçi çevrimiçi oyunlarda hesap yasağı riskini artırır. Bir oyunda kullanacağınız aracın o oyunun kullanım koşullarına uygun olduğundan emin olun; kural ihlali sorumluluğu size aittir.",
              en: "MangoHud and GameMode are widely considered safe, but some multiplayer titles prohibit or flag any third-party layer. VKBasalt, ReShade, source injection, and mod menus raise ban risk especially in competitive online games. Make sure any tool you use in a game complies with that game's terms; rule violations are your responsibility."
            }
          }
        ]
      },
      {
        id: "distro-recommendations",
        icon: "layers",
        title: {
          tr: "Hangi dağıtım? Bazzite, CachyOS ve Nobara için ayrıntılı karşılaştırma",
          en: "Which distribution? A detailed comparison of Bazzite, CachyOS, and Nobara"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "Linux'ta oyun performansı büyük ölçüde ekran kartı sürücüsü, Vulkan yığını, Proton sürümü ve oyunun kendisine bağlıdır; dağıtımın payı çoğu zaman birkaç yüzde puanla sınırlıdır. Yine de dağıtım; çekirdek ve Mesa sürümünün güncelliği, masaüstü kompozitörü, oyun araçlarının kutudan çıkması ve güncelleme modeliyle günlük deneyimi belirler. PickFOSS dağıtım veritabanında 60 dağıtım arasından oyun odaklı üç tanesi öne çıkar: Bazzite, CachyOS ve Nobara. Aşağıda her birini kime uygun olduğu, güçlü yanları ve dikkat edilecekleriyle ele alıyoruz.",
              en: "Gaming performance on Linux depends mostly on the GPU driver, Vulkan stack, Proton version, and the game itself; the distribution's share is usually limited to a few percentage points. Still, the distro shapes the daily experience through how fresh the kernel and Mesa are, the desktop compositor, out-of-the-box gaming tools, and the update model. Among the 60 distributions in PickFOSS's distro database, three gaming-focused options stand out: Bazzite, CachyOS, and Nobara. Below we cover each one's audience, strengths, and caveats."
            }
          },
          {
            type: "table",
            headers: {
              tr: ["Dağıtım", "Taban ve yönetim", "Kime uygun?", "Güçlü yanları", "Dikkat edilecekler"],
              en: ["Distribution", "Base and management", "Who is it for?", "Strengths", "Caveats"]
            },
            rows: {
              tr: [
                ["Bazzite", "Fedora Atomic; rpm-ostree + Flatpak + Distrobox", "Yeni başlayanlar, el konsolu/HTPC isteyenler, düşük bakım isteyenler", "Steam, Proton, Gamescope, MangoHud, HDR/VRR araçları önceden yapılandırılmış; imaja dayalı geri alınabilir güncellemeler; SteamOS benzeri oyun modu", "Kök dosya sistemi salt okunur; sistem paketleri imaja katmanlanır. Kalıcı kurulumlar için Flatpak/Distrobox öğrenmek gerekir; güncellemeler yeniden başlatma ister."],
                ["CachyOS", "Arch Linux; pacman + AUR", "Orta ve ileri düzey kullanıcılar, performans ve özelleştirme peşinde olanlar", "x86-64-v3/v4 optimizasyonlu paketler, özel çekirdekler, Btrfs anlık görüntü araçları, KDE varsayılan; AUR ile geniş yazılım erişimi", "Yuvarlanan sürüm; güncellemeleri takip etmek gerekir. AUR ve katmanlı paketler kullanıcı sorumluluğundadır; saf Arch kadar yalın değildir."],
                ["Nobara", "Fedora; dnf/rpm + Flatpak (Nobara depoları)", "Fedora'nın güncelliğini oyun yamalarıyla isteyen, Arch karmaşasına girmek istemeyenler", "Oyun ve medya üretimi için çekirdek/sürücü/Mesa yamaları, Steam ve Proton araçlarına yakınlık, OBS için hazır ayarlar; GE-Proton geliştiricisinin projesi", "Sabit sürüm; sürüm yükseltmeleri ve Nobara'ya özel depoların gecikmeleri olabilir. Bazzite kadar izole, CachyOS kadar güncel değildir."]
              ],
              en: [
                ["Bazzite", "Fedora Atomic; rpm-ostree + Flatpak + Distrobox", "Beginners, handheld/HTPC users, and people who want low maintenance", "Steam, Proton, Gamescope, MangoHud, and HDR/VRR tools preconfigured; image-based rollback updates; SteamOS-like gaming mode", "The root filesystem is read-only; system packages are layered onto the image. You need to learn Flatpak/Distrobox for persistent installs, and updates require a reboot."],
                ["CachyOS", "Arch Linux; pacman + AUR", "Intermediate and advanced users chasing performance and customisation", "x86-64-v3/v4 optimised packages, custom kernels, Btrfs snapshot tools, KDE by default; broad software via the AUR", "Rolling release; you must follow updates. The AUR and layered packages are your responsibility; less minimal than vanilla Arch."],
                ["Nobara", "Fedora; dnf/rpm + Flatpak (Nobara repositories)", "People who want Fedora freshness with gaming patches but not Arch complexity", "Kernel/driver/Mesa patches for gaming and media creation, Steam and Proton tools close at hand, OBS-ready tweaks; from the GE-Proton developer", "Fixed release; major upgrades and Nobara-specific repositories can lag. Not as immutable as Bazzite nor as bleeding-edge as CachyOS."]
              ]
            }
          },
          {
            type: "p",
            text: {
              tr: "Bazzite, oyun için hazırlanmış Fedora Atomic tabanlı bir dağıtımdır. Aralık 2026 itibarıyla 45 sürüm hattındaki imaj güncellemeleri kullanılıyor; son yapılar çekirdek 7.3, Mesa 26.3, Gamescope 3.17 ve MangoHud 0.8.4 seviyesinde paketlerle geliyor. Masaüstü (KDE Plasma veya GNOME), el konsolu ve HTPC görünümleri; AMD, Intel ve NVIDIA için ayrı imajlar vardır. Steam, Proton ve Gamescope kutudan çıkar; isterseniz Steam Big Picture benzeri oyun moduyla açılır. Kök dosya sistemi imaja dayalıdır: sistem güncellemesi yeni bir imaj indirir, sorun çıkarsa önceki imaja dönebilirsiniz. Uygulama kurmak için Flatpak, sistemde komut satırı aracı gerektiren şeyler için Distrobox veya rpm-ostree katmanı kullanılır. Yeni başlayan ve uğraşmak istemeyen oyuncu için en rahat seçenektir.",
              en: "Bazzite is a gaming-ready distribution built on Fedora Atomic. As of December 2026 its 45-series image updates are in use; recent builds ship kernel 7.3, Mesa 26.3, Gamescope 3.17, and MangoHud 0.8.4. Desktop (KDE Plasma or GNOME), handheld, and HTPC images are available for AMD, Intel, and NVIDIA. Steam, Proton, and Gamescope arrive out of the box, optionally in a console-like gaming mode. Its root filesystem is image-based: a system update downloads a new image, and you can roll back to the previous one if something breaks. Install apps with Flatpak and use Distrobox or rpm-ostree layering for command-line system tools. It is the easiest choice for beginners who just want to play."
            }
          },
          {
            type: "p",
            text: {
              tr: "CachyOS, Arch Linux tabanlı ve performans için optimize edilmiş bir dağıtımdır. x86-64-v3/v4 talimat setlerine göre derlenmiş paket deposu, BORE gibi zamanlayıcı yamaları içeren çekirdek seçenekleri, KDE Plasma varsayılan masaüstü (Xfce, GNOME, Hyprland seçenekleriyle) ve Btrfs anlık görüntü/geri alma araçları sunar. Kurulum Calamares sihirbazıyla oldukça kolaydır; kurulum sonrası CachyOS Hello ve Paket Yöneticisi ile oyun paketleri eklenebilir. Yuvarlanan sürüm olduğu için güncellemeleri okuyarak yapmak, önemli değişiklik öncesi anlık görüntü almak gerekir. Kasım 2026'da CachyOS, Easy Anti-Cheat Linux v2 desteği için imzalı ve isteğe bağlı ayrı bir çekirdek (linux-cachyos-eac) duyurdu; bu yalnızca EAC'ın Linux desteğini açtığı oyunlarda ve deneysel koşullarda anlam taşır, genel bir anti-cheat çözümü değildir. Performans meraklısı, Arch/AUR ekosistemine aşina kullanıcı için en iyi seçenektir.",
              en: "CachyOS is an Arch Linux-based distribution optimised for performance. It provides a package repository built for x86-64-v3/v4 instruction sets, kernel options with scheduler patches such as BORE, KDE Plasma as the default desktop (plus Xfce, GNOME, and Hyprland options), and Btrfs snapshot/rollback tools. The Calamares installer makes setup straightforward, and CachyOS Hello and the Package Manager add gaming packages after install. Because it is rolling, read update notes and snapshot before major changes. In November 2026 CachyOS announced an optional signed separate kernel (linux-cachyos-eac) for Easy Anti-Cheat Linux v2 support; that only matters for games where EAC has enabled Linux support and remains experimental, not a general anti-cheat solution. It is the best pick for performance-minded users comfortable with Arch and the AUR."
            }
          },
          {
            type: "p",
            text: {
              tr: "Nobara Linux, GE-Proton'un geliştiricisi GloriousEggroll tarafından Fedora üzerine inşa edilen ve oyun, yayıncılık ile medya üretimi için yamalanmış bir dağıtımdır. Sabit sürüm modelini kullanır; Fedora'nın güncelliğini daha az kırılgan bir düzende sunarken çekirdek, sürücü ve Mesa tarafında oyun düzeltmelerini içerir. GNOME ve KDE sürümleri vardır; Steam, OBS Studio, medya kodekleri ve Flatpak desteği büyük ölçüde hazırdır. Nobara'nın kendi paket yöneticisi ve depoları ek oyun araçları getirir. Avantajı, Fedora tabanının kararlılığıyla oyun yamalarını birleştirmesidir; dikkat edilecek nokta ise sürüm yükseltmelerinin ve bazı paketlerin Fedora ana deposuna göre birkaç hafta geriden gelebilmesi ile sistemin Bazzite gibi atomik olmamasıdır. Fedora kullanmak isteyen ama kurulum sonrası uğraşmak istemeyen oyuncuya uygundur.",
              en: "Nobara Linux is built on Fedora by GloriousEggroll, the developer behind GE-Proton, and patched for gaming, streaming, and media creation. It follows a fixed-release model, delivering Fedora's freshness in a less fragile arrangement with kernel, driver, and Mesa gaming fixes. GNOME and KDE editions exist; Steam, OBS Studio, media codecs, and Flatpak support are largely ready. Nobara's own package manager and repositories add gaming tools. Its advantage is combining Fedora's stability with gaming patches; the caveat is that release upgrades and some packages can trail Fedora's main repositories by a few weeks, and the system is not atomic like Bazzite. It suits players who want Fedora without manual post-install tuning."
            }
          },
          {
            type: "checklist",
            items: [
              {
                tr: "Yeni başlayanım, konsol gibi bir oyun oturumu ve az bakım istiyorum: Bazzite ile başlayın. İmaja dayalı güncelleme ve geri alma, bozulan bir sürücüyü dakikalar içinde geri almanızı sağlar.",
                en: "I am new, want a console-like gaming session and low maintenance: start with Bazzite. Image-based updates and rollback let you recover from a bad driver in minutes."
              },
              {
                tr: "Arch, AUR ve çekirdek/performans ayarlarıyla uğraşmayı seviyorum: CachyOS sizin için. Güncelleme notlarını okumayı ve önemli değişiklik öncesi anlık görüntü almayı ihmal etmeyin.",
                en: "I enjoy Arch, the AUR, and kernel/performance tuning: CachyOS is for you. Read update notes and snapshot before major changes."
              },
              {
                tr: "Fedora'yı seviyorum ama oyunlar için kutudan çıkan yamaları istiyorum: Nobara'yı deneyin. KDE veya GNOME sürümünü masaüstü alışkanlığınıza göre seçin.",
                en: "I like Fedora but want gaming patches out of the box: try Nobara. Pick the KDE or GNOME edition based on your desktop habits."
              },
              {
                tr: "Zaten Ubuntu, Linux Mint, Fedora veya Pop!_OS kullanıyorsanız dağıtım değiştirmeye acele etmeyin: sürücü, Steam Play, Proton ve gerekirse GE-Proton ile bu rehberdeki her şeyi o sistemde de yapabilirsiniz.",
                en: "If you already run Ubuntu, Linux Mint, Fedora, or Pop!_OS, do not rush to switch: everything in this guide works there too with drivers, Steam Play, Proton, and GE-Proton if needed."
              },
              {
                tr: "El konsolu, TV'de oyun veya Raspberry Pi benzeri düşük güçlü bir cihaz düşünüyorsanız Bazzite'ın handheld/HTPC imajlarına bakın; Steam Deck'te ise SteamOS zaten bu iş için tasarlanmıştır.",
                en: "For a handheld, TV gaming, or a low-power device, look at Bazzite's handheld/HTPC images; on a Steam Deck, SteamOS is already purpose-built."
              }
            ]
          },
          {
            type: "callout",
            tone: "warn",
            title: {
              tr: "Dağıtım değiştirmek sihirli FPS getirmez",
              en: "Switching distributions does not magically add FPS"
            },
            text: {
              tr: "Oyun performansını asıl belirleyen ekran kartı sürücüsü, Vulkan arka ucu, Proton sürümü, oyun ayarları ve donanımınızdır. CachyOS'un optimizasyonlu paketleri veya Nobara'nın yamaları bazı oyunlarda küçük farklar yaratabilir; ancak bir dağıtımdan diğerine geçerken yaşayacağınız kurulum ve alışma maliyeti bu farkın çok üstündedir. Bir dağıtımı denemek istiyorsanız önce canlı USB'de veya ikinci bir diskte test edin; oyunlarınızı, yedeklerinizi ve hesap ayarlarınızı taşımadan karar vermeyin.",
              en: "Game performance is driven mainly by the GPU driver, Vulkan backend, Proton version, game settings, and your hardware. CachyOS's optimised packages or Nobara's patches may produce small differences in some games, but the installation and adjustment cost of switching distros outweighs that. To try a distro, test it from a live USB or a second disk first; do not decide before planning how to carry your games, backups, and account settings."
            }
          }
        ]
      },
      {
        id: "troubleshooting",
        icon: "alert-circle",
        title: {
          tr: "Sık karşılaşılan sorunlar ve adım adım teşhis",
          en: "Common problems and step-by-step troubleshooting"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "Bir oyun açılmadığında ya da bozuk göründüğünde ilk refleksimiz farklı Proton sürümleri, başlatma seçenekleri ve DXVK ayarları arasında koşturmak olur; bu genellikle sorunu büyütür. Bunun yerine sorunun hangi katmanda olduğunu daraltın: oyunun kendisi mi, Steam/Proton mu, Wine prefix'i mi, sürücü/Vulkan mı, yoksa disk mi? Aşağıdaki tablo en sık görülen belirtileri ve ilk deneyeceğiniz adımları özetler. Her adımda yalnızca bir şeyi değiştirip sonucu not edin.",
              en: "When a game fails to launch or looks broken, the first instinct is to jump between Proton versions, launch options, and DXVK settings; that usually makes things worse. Instead, narrow down which layer the problem sits in: the game itself, Steam/Proton, the Wine prefix, the driver/Vulkan, or the disk. The table below summarises the most common symptoms and first steps. Change one thing at a time and note the result."
            }
          },
          {
            type: "table",
            headers: {
              tr: ["Belirti", "Olası neden", "Çözüm yolu"],
              en: ["Symptom", "Likely cause", "How to fix"]
            },
            rows: {
              tr: [
                ["Oyun hiç başlamıyor veya anında kapanıyor", "Proton sürümü, eksik bağımlılık veya bozuk prefix", "Önce dosyaları doğrulayın; kararlı Proton yerine oyun için Experimental/GE-Proton deneyin; PROTON_LOG=1 ile günlüğe bakın; eksik VC++ bileşenini Protontricks ile kurun."],
                ["Siyah ekran, ses var", "Tam ekran/çözünürlük, codec veya kompozitör sorunu", "Oyunu pencere moduna alın, GE-Proton deneyin, gerekirse Gamescope kullanın; GPU sürücüsünü güncelleyin."],
                ["“Vulkan cihazı bulunamadı” veya düşük FPS", "Sürücü yok/eksik, 32-bit bileşen eksik veya yazılım render'ı", "vulkaninfo --summary çıktısını kontrol edin; Mesa/NVIDIA sürücüsünü ve 32-bit paketleri kurun; llvmpipe görünüyorsa sürücüyü düzeltin."],
                ["İlk dakikalarda takılma, sonra düzelme", "Shader/pipeline derleme takılması", "Bekleyin; Steam gölgelendirici ön önbelleğe almayı açık tutun; oyunun shader önbelleğini silmeyin."],
                ["Oyun açılıyor ama sürekli takılıyor", "GPU sürücüsü, güç profili, arka plan veya kare sınırı", "MangoHud ile kare süresini ölçün; gölge/yansıma ayarlarını düşürün; GameMode ve kare sınırı deneyin; sıcaklıkları kontrol edin."],
                ["Kol algılanmıyor", "Steam Input kapalı, izin veya sürücü", "Steam Input'u açın, Big Picture'te test edin; kabloyu/Bluetooth'u yeniden bağlayın; Xbox Bluetooth için xpadneo, DualSense için güncel çekirdek/Steam Input kullanın."],
                ["Epic/GOG girişi başarısız", "Heroic oturumu, WebView veya sistem saati", "Heroic'te yeniden giriş yapın, uygulamayı güncelleyin, sistem saatini kontrol edin; alternatif giriş yöntemini deneyin."],
                ["Kayıt ilerlemesi yok", "Bulut senkronizasyonu kapalı veya yanlış prefix", "Kayıt klasörünü prefix içinde bulup yedekleyin; doğru hesapla giriş yaptığınızdan emin olun; Windows'taki kayıtla karşılaştırın."],
                ["Ses yok veya cızırtılı", "PipeWire/PulseAudio yönlendirmesi, oyun ayarı veya Proton", "Sistem ses aygıtını ve oyun içi ses çıkışını kontrol edin; farklı çıkış deneyin; güncellemelerinizi yükleyin; gerekirse farklı Proton sürümü deneyin."],
                ["Steam kütüphanesi kayboldu veya oyunlar açılmıyor", "NTFS kitaplığı, izin veya sembolik bağlantı sorunu", "Kütüphaneyi Linux dosya sistemine taşıyın; Steam'de klasörü yeniden ekleyip dosyaları doğrulayın."],
                ["Anti-cheat hatası veya oyundan atılma", "Desteklenmeyen çekirdek seviyesi anti-cheat", "Linux'ta çözümü yoktur; Windows/dual boot kullanın. Atlatma, sanal makine gizleme veya enjeksiyon denemeyin."],
                ["Flatpak uygulaması oyun dosyasını göremiyor", "Flatpak sandbox izinleri", "Oyunu ev dizininde tutun; Flatseal veya flatpak override ile yalnızca gerekli klasöre erişim verin; tüm dosya sistemini açmayın."],
                ["Disk hızla doluyor", "Prefix'ler, shader önbelleği veya eski Proton sürümleri", "du -sh ile compatdata ve shadercache klasörlerini inceleyin; yedeklediğiniz eski prefix'leri ve kullanılmayan Proton sürümlerini silin."]
              ],
              en: [
                ["Game does not start or exits immediately", "Proton version, missing dependency, or broken prefix", "Verify files first; try Experimental/GE-Proton for that game; capture a PROTON_LOG=1 log; install the missing VC++ component with Protontricks."],
                ["Black screen but audio plays", "Fullscreen/resolution, codec, or compositor issue", "Switch the game to windowed mode, try GE-Proton, use Gamescope if needed, and update the GPU driver."],
                ["“No Vulkan device” or low FPS", "Missing driver, missing 32-bit pieces, or software rendering", "Check vulkaninfo --summary; install Mesa/NVIDIA drivers and 32-bit packages; if llvmpipe shows up, fix the driver."],
                ["Stutter in the first minutes, then smooth", "Shader/pipeline compilation", "Wait it out; keep Steam shader pre-caching on; do not delete the game's shader cache."],
                ["Game runs but constantly stutters", "GPU driver, power profile, background load, or no frame cap", "Measure frame time with MangoHud; lower shadows/reflections; try GameMode and a frame cap; check temperatures."],
                ["Controller is not detected", "Steam Input off, permissions, or driver", "Enable Steam Input and test in Big Picture; replug the cable/Bluetooth; use xpadneo for Xbox Bluetooth and current kernel/Steam Input for DualSense."],
                ["Epic/GOG login fails", "Heroic session, WebView, or system clock", "Sign in again in Heroic, update the app, check the system clock, and try the alternative login method."],
                ["Progress is not saved", "Cloud sync off or wrong prefix", "Find and back up the save folder inside the prefix; confirm the right account; compare with the Windows save."],
                ["No sound or crackling", "PipeWire/PulseAudio routing, in-game setting, or Proton", "Check the system audio device and in-game output; try another output; apply updates; try a different Proton version if needed."],
                ["Steam library vanished or games fail", "NTFS library, permissions, or symlink issue", "Move the library to a Linux filesystem; re-add the folder in Steam and verify files."],
                ["Anti-cheat error or kick", "Unsupported kernel-level anti-cheat", "There is no Linux fix; use Windows/dual boot. Do not attempt bypasses, VM hiding, or injection."],
                ["Flatpak app cannot see game files", "Flatpak sandbox permissions", "Keep games in your home folder; grant only the needed folder via Flatseal or flatpak override; do not open the whole filesystem."],
                ["Disk fills up quickly", "Prefixes, shader cache, or old Proton versions", "Inspect compatdata and shadercache with du -sh; delete backed-up old prefixes and unused Proton versions."]
              ]
            }
          },
          {
            type: "code",
            label: {
              tr: "Hızlı teşhis komutları",
              en: "Quick diagnostic commands"
            },
            text: "vulkaninfo --summary\nglxinfo -B            # mesa-utils paketi gerekir\ndf -h\nfree -h\nflatpak list --app | grep -Ei 'steam|heroic|lutris|bottles'",
            note: {
              tr: "vulkaninfo çıktısında GPU'nuzu görmüyorsanız veya llvmpipe yazıyorsa oyunların çoğu açılmaz; önce sürücüyü düzeltin. glxinfo -B yalnızca OpenGL bilgisini gösterir; Vulkan için vulkaninfo esastır. Disk doluluğu ve RAM yetersizliği de oyun çökmelerinin sık sebeplerindendir.",
              en: "If vulkaninfo does not show your GPU or reports llvmpipe, most games will not start; fix the driver first. glxinfo -B only shows OpenGL information; vulkaninfo is the key check for Vulkan. Full disks and insufficient RAM are also frequent causes of crashes."
            }
          },
          {
            type: "steps",
            items: [
              {
                tr: "Oyunun kayıtlarını yedekleyin. Ardından tüm başlatma seçeneklerini kaldırın, overlay'leri kapatın ve oyunu Steam'in önerdiği kararlı Proton sürümüyle bir kez başlatın. Böylece yıllar içinde biriken ayarların hangi soruna yol açtığını görürsünüz.",
                en: "Back up the game's saves. Remove every launch option, disable overlays, and launch once with Steam's default stable Proton. This reveals whether accumulated tweaks caused the problem."
              },
              {
                tr: "Oyun dosyalarını doğrulayın ve diskte yeterli alan olduğundan emin olun. Güncelleme yarım kaldıysa veya disk dolduysa belirti genellikle “anında kapanma”dır.",
                en: "Verify the game files and confirm free disk space. An interrupted update or full disk often presents as “exits instantly.”"
              },
              {
                tr: "Hâlâ açılmıyorsa o oyun için Proton Experimental ve GE-Proton'u sırayla deneyin. Her denemede PROTON_LOG=1 ile günlük alın, ilk err: satırına bakın ve ProtonDB'de aynı oyun için güncel bir çözüm var mı kontrol edin.",
                en: "If it still fails, try Proton Experimental and GE-Proton in turn for that game. Capture a log with PROTON_LOG=1 each time, read the first err: line, and check ProtonDB for a recent fix."
              },
              {
                tr: "Sorun devam ediyorsa prefix'i yenilemeyi deneyin: Steam kapalıyken compatdata/<APPID> klasörünü silmek yerine .bak uzantısıyla yeniden adlandırın, Steam'i açıp dosyaları doğrulayın ve oyunu başlatın. Kayıtlarınızın prefix içinde olabileceğini unutmayın.",
                en: "If the problem persists, refresh the prefix: with Steam closed, rename compatdata/<APPID> with a .bak suffix instead of deleting it, reopen Steam, verify files, and launch the game. Remember that saves may live inside the prefix."
              },
              {
                tr: "Hâlâ çözülmediyse sorunu netleştirin: GPU modeli, dağıtım, sürücü sürümü, Proton sürümü, oyunun Steam AppID'si ve günlükteki ilk hata. Bu bilgilerle Proton GitHub, oyunun forumları veya ProtonDB'de arama yapmak, rastgele ayar denemekten çok daha hızlı sonuç verir.",
                en: "If still unresolved, pin down the facts: GPU model, distro, driver version, Proton version, the game's Steam AppID, and the first error in the log. Searching Proton GitHub, game forums, or ProtonDB with those details beats random tweaking."
              }
            ]
          },
          {
            type: "callout",
            tone: "warn",
            title: {
              tr: "Prefix'i silmeden önce mutlaka yedek alın",
              en: "Always back up before deleting a prefix"
            },
            text: {
              tr: "Steam Cloud her oyunu kapsamaz; kayıt dosyaları çoğu zaman prefix içindeki Documents veya Saved Games klasöründe tutulur. compatdata klasörünü silmek o oyunun bulut dışı kayıtlarını ve ayarlarını geri dönüşü olmadan yok edebilir. Önce oyunun kayıt klasörünü başka bir yere kopyalayın; prefix'i yeniden adlandırmayı deneyin ve yeni prefix çalıştıktan sonra eski klasörü bir süre bekletip öyle silin.",
              en: "Steam Cloud does not cover every game; save files often live in Documents or Saved Games inside the prefix. Deleting the compatdata folder can permanently erase non-cloud saves and settings. Copy the game's save folder elsewhere first, try renaming the prefix, and wait until the new prefix works before deleting the old folder."
            }
          },
          {
            type: "callout",
            tone: "tip",
            title: {
              tr: "Sorun yokken ayar kurcalamayın",
              en: "Do not tweak what is not broken"
            },
            text: {
              tr: "Çalışan bir oyunda yeni bir Proton sürümüne geçmek, DXVK sürümünü değiştirmek veya on başlatma seçeneği eklemek gereksizdir. Güncellemelerden sonra oyununuz bozulmadıysa hiçbir şeyi değiştirmeden devam edin. Her değişikliği not etmek ve gerekirse geri almak, Linux oyunculuğunda en değerli alışkanlıktır.",
              en: "Switching a working game to a new Proton build, swapping DXVK, or adding ten launch options is unnecessary. If your game is fine after updates, keep going without changing anything. Noting every change and reverting when needed is the most valuable habit in Linux gaming."
            }
          }
        ]
      },
      {
        id: "security-and-maintenance",
        icon: "shield-check",
        title: {
          tr: "Güvenlik, güncelleme ve bakım: oyun kütüphanenizi sağlam tutmak",
          en: "Security, updates, and maintenance: keeping your game library healthy"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "Linux'muş gibi görünen her şey güvenli değildir; Wine ile çalıştırılan bir Windows oyunu veya launcher, sizin kullanıcı hesabınızın yetkileriyle çalışır ve ağa erişebilir. Güvenlik planınız üç basit alışkanlığa dayanır: hesapları korumak (iki adımlı doğrulama ve parola yöneticisi), güvenilmeyen çalıştırılabilir dosya ve scriptleri çalıştırmamak ve önemli verileri düzenli yedeklemek. Bu üçü, en pahalı güvenlik yazılımından daha çok iş görür.",
              en: "Not everything on Linux is automatically safe; a Windows game or launcher running under Wine uses your user account's privileges and can reach the network. Your security plan rests on three simple habits: protect accounts (two-factor authentication and a password manager), do not run untrusted executables or scripts, and back up important data regularly. Those three beat the most expensive security software."
            }
          },
          {
            type: "checklist",
            items: [
              {
                tr: "Steam, Epic Games, GOG ve Amazon hesaplarında iki adımlı doğrulamayı açın; her hesap için parola yöneticisinde farklı ve uzun bir parola kullanın.",
                en: "Enable two-factor authentication on Steam, Epic Games, GOG, and Amazon; use a unique long password in a password manager for each."
              },
              {
                tr: "Korsan oyunlar, ücretsiz skin/para hileleri, “trainer” ve “aktivasyon aracı” arşivleri en yaygın zararlı yazılım kaynaklarıdır. Bu tür içerikleri Linux'ta da çalıştırmayın; hem hesap yasağı hem de veri hırsızlığı riski taşır.",
                en: "Pirated games, free skin/currency cheats, trainers, and activation tools are leading malware sources. Do not run them on Linux either; they risk both account bans and data theft."
              },
              {
                tr: "Lutris kurulum scriptlerini çalıştırmadan önce okuyun; sudo isteyen, bilinmeyen adreslerden dosya indiren veya sistem dosyalarını değiştiren scriptleri çalıştırmayın. İndirdiğiniz kurulum dosyalarının resmi kaynaktan geldiğini doğrulayın.",
                en: "Read Lutris install scripts before running them; skip scripts that ask for sudo, download from unknown addresses, or modify system files. Verify installers come from official sources."
              },
              {
                tr: "Oyunları, başlatıcıları ve Wine prefix'lerini asla root/sudo ile çalıştırmayın; bu gereksiz yetki, bir hatayı veya zararlıyı tüm sisteme yayabilir.",
                en: "Never run games, launchers, or Wine prefixes as root/sudo; that unnecessary privilege can turn a mistake or malware into system-wide damage."
              },
              {
                tr: "Flatpak uygulamalarının izinlerini ara sıra gözden geçirin; bir oyun yöneticisi yalnızca ihtiyaç duyduğu oyun klasörüne erişmeli, tüm ev dizinine değil. Flatseal veya flatpak override ile izinleri daraltın.",
                en: "Review Flatpak app permissions occasionally; a game manager should access only its games folder, not your entire home directory. Tighten permissions with Flatseal or flatpak override."
              },
              {
                tr: "Güvenmediğiniz bir .exe veya betiği denemek istiyorsanız yalıtılmış bir yöntem kullanın: ayrı bir kullanıcı hesabı, Bottles'ın Flatpak sandbox'ı veya bir sanal makine. Wine'ın kendisi güvenlik sınırı değildir.",
                en: "To try an untrusted .exe or script, use isolation: a separate user account, Bottles' Flatpak sandbox, or a virtual machine. Wine itself is not a security boundary."
              }
            ]
          },
          {
            type: "p",
            text: {
              tr: "Bakım rutini haftalık veya aylık birkaç dakikadan ibarettir: sistem ve Flatpak güncellemelerini uygulayın, ekran kartı sürücüsünü ve Mesa'yı güncel tutun, Proton/GE-Proton sürümlerini güncelleyin ve kullanmadığınız eski sürümleri temizleyin. Büyük bir sürücü veya çekirdek güncellemesinden önce Btrfs anlık görüntüsü veya Timeshift yedeği almak, bir sorun çıktığında dakikalar içinde geri dönmenizi sağlar. Güncellemelerden sonra her oyunun bozulacağını varsaymayın; ama sorun çıkan bir oyunda ilk şüpheli olarak son güncellemeyi not edin.",
              en: "A maintenance routine takes a few minutes weekly or monthly: apply system and Flatpak updates, keep the GPU driver and Mesa current, refresh Proton/GE-Proton builds, and remove old unused ones. Taking a Btrfs snapshot or Timeshift backup before a big driver or kernel update lets you roll back within minutes if something breaks. Do not assume every update will break every game, but when a title fails, note the latest update as your first suspect."
            }
          },
          {
            type: "code",
            label: {
              tr: "Güncelleme, temizlik ve yedekleme için pratik komutlar",
              en: "Practical commands for updates, cleanup, and backups"
            },
            text: "flatpak update\nflatpak uninstall --unused\n\n# Steam prefix'lerinin ve oyun klasörlerinin boyutu:\ndu -sh ~/.local/share/Steam/steamapps/compatdata 2>/dev/null\ndu -sh ~/.var/app/com.valvesoftware.Steam/.local/share/Steam/steamapps/compatdata 2>/dev/null\ndu -sh ~/Games 2>/dev/null\n\n# Örnek: bir oyunun compatdata klasörünü yedekleme (Steam kapalıyken)\ntar -czf ~/Yedekler/steam-prefix-$(date +%F).tar.gz \\\n  ~/.local/share/Steam/steamapps/compatdata/<APPID>",
            note: {
              tr: "Yedekleme örneğindeki yolu kendi kurulumunuza göre düzeltin (Flatpak Steam'de ~/.var/app/... yolu). Yedeği başka bir diskte veya bulutta ayrıca saklayın ve ara sıra geri yüklemeyi deneyerek çalıştığını doğrulayın. flatpak uninstall --unused yalnızca artık hiçbir uygulamanın ihtiyaç duymadığı çalışma zamanlarını kaldırır; oyun verilerinize dokunmaz.",
              en: "Adjust the path in the backup example for your setup (the ~/.var/app/... path for Flatpak Steam). Keep a copy on another disk or in the cloud and occasionally test a restore. flatpak uninstall --unused only removes runtimes no app needs anymore; it does not touch game data."
            }
          },
          {
            type: "callout",
            tone: "tip",
            title: {
              tr: "Steam Cloud bir yedekleme değildir",
              en: "Steam Cloud is not a backup"
            },
            text: {
              tr: "Bulut kaydı yalnızca destekleyen oyunlarda, yalnızca hesabınızla eşleştiğinde ve çoğu zaman sürüm çakışmalarına açık biçimde çalışır. Heroic veya Lutris prefix'lerindeki kayıtlar, emülatörlerin memory card dosyaları, oyun modları ve ayarlar bulutun dışında kalabilir. Ayda bir kayıt klasörlerinizi dışarı kopyalayın; 3-2-1 kuralını (en az iki kopya farklı ortamda, biri çevrimdışı/uzak) uygulamak en sağlam yöntemdir.",
              en: "Cloud saves work only in supported games, only with the right account, and are prone to version conflicts. Saves inside Heroic or Lutris prefixes, emulator memory-card files, mods, and settings may stay outside the cloud. Copy your save folders out monthly; the 3-2-1 rule (at least three copies on two media types, one offsite) is the most robust approach."
            }
          },
          {
            type: "callout",
            tone: "warn",
            title: {
              tr: "“Linux'ta virüs yok” bir efsanedir",
              en: "“No viruses on Linux” is a myth"
            },
            text: {
              tr: "Linux masaüstü hedeflenmiş zararlı yazılım sayısı Windows'a göre daha azdır; ama bu rehberdeki Wine ve Proton kullanımı, Windows için yazılmış zararlı yazılımların kullanıcı yetkileriyle çalışmasına kapı açar. Tarayıcıdan indirdiğiniz “bedava oyun” paketleri, korsan DLC'ler ve rastgele Discord bağlantıları en riskli kaynaklardır. Şüpheli bir dosyayı çalıştırmadan önce kaynağını ve hash'ini doğrulayın; gerekirse VirusTotal gibi çevrimiçi tarayıcılarla kontrol edin.",
              en: "Desktop Linux sees less targeted malware than Windows, but using Wine and Proton opens a door for Windows malware to run with your user privileges. “Free game” bundles from browsers, pirated DLCs, and random Discord links are the riskiest sources. Verify a suspicious file's origin and hash before running it, and check it with online scanners such as VirusTotal when in doubt."
            }
          }
        ]
      },
      {
        id: "checklist-and-next-steps",
        icon: "list",
        title: {
          tr: "Baştan sona kontrol listesi ve sonraki adımlar",
          en: "End-to-end checklist and next steps"
        },
        blocks: [
          {
            type: "checklist",
            items: [
              {
                tr: "GPU sürücüsü ve Vulkan doğrulandı: vulkaninfo --summary ekran kartınızı gösteriyor, llvmpipe görünmüyor.",
                en: "GPU driver and Vulkan verified: vulkaninfo --summary shows your card and no llvmpipe."
              },
              {
                tr: "Steam kütüphanesi ext4/Btrfs gibi bir Linux dosya sisteminde; NTFS kullanılmıyor ve yeterli boş alan var.",
                en: "Steam library is on a Linux filesystem such as ext4/Btrfs, not NTFS, with enough free space."
              },
              {
                tr: "Steam Play, desteklenen ve desteklenmeyen tüm başlıklar için etkinleştirildi; ilk test oyunu kararlı Proton sürümüyle çalıştırıldı.",
                en: "Steam Play is enabled for supported and unsupported titles; the first test game runs on the stable Proton version."
              },
              {
                tr: "ProtonDB ve gerekiyorsa AreWeAntiCheatYet kontrol edildi; oyuna özel Proton sürümü seçildiyse bu not edildi.",
                en: "ProtonDB and, when relevant, AreWeAntiCheatYet were checked; any per-game Proton version is documented."
              },
              {
                tr: "ProtonUp-Qt veya ProtonPlus kuruldu ve gereken oyun için GE-Proton 11-19 gibi güncel bir sürüm indirildi.",
                en: "ProtonUp-Qt or ProtonPlus is installed and a current build such as GE-Proton 11-19 is downloaded where needed."
              },
              {
                tr: "Lutris (veya Bottles) kuruldu; Steam dışı en az bir oyun ya da .exe kendi prefix'inde çalıştırıldı.",
                en: "Lutris (or Bottles) is installed; at least one non-Steam game or .exe runs in its own prefix."
              },
              {
                tr: "Heroic Games Launcher kuruldu; Epic, GOG veya Amazon hesabı bağlandı ve kütüphane görüntülendi.",
                en: "Heroic Games Launcher is installed; an Epic, GOG, or Amazon account is connected and the library is visible."
              },
              {
                tr: "MangoHud ve GameMode ile en az bir oyunda FPS ve kare süresi ölçüldü; kare sınırı veya VRR ayarı ihtiyaca göre yapıldı.",
                en: "FPS and frame time were measured with MangoHud and GameMode in at least one game; frame cap or VRR was configured as needed."
              },
              {
                tr: "Sistem güncellemeleri, yedekleme ve zorunlu anti-cheat oyunları için dual boot/Windows senaryosu netleştirildi.",
                en: "System updates, backups, and the dual-boot/Windows fallback for mandatory anti-cheat games are planned."
              },
              {
                tr: "Kayıt dosyaları ve prefix'ler için yedek planı yazıldı; Steam Cloud'un tek başına yeterli olmadığı biliniyor.",
                en: "A backup plan for saves and prefixes is written down; Steam Cloud alone is known to be insufficient."
              }
            ]
          },
          {
            type: "steps",
            items: [
              {
                tr: "Bir oyun seçin ve yalnızca onu çalıştırın. İlk başarıdan önce ikinci bir Proton sürümü, overlay veya performans ayarı eklemeyin.",
                en: "Pick one game and run only that. Do not add a second Proton build, overlay, or performance tweak before your first success."
              },
              {
                tr: "İkinci aşamada Steam dışı bir oyunu Heroic veya Lutris ile kurun; farklı mağaza ve prefix mantığını deneyimleyin.",
                en: "Next, install a non-Steam game with Heroic or Lutris to learn store and prefix handling."
              },
              {
                tr: "Üçüncü aşamada MangoHud/GameMode ile ölçüm yapın ve gerçekten ihtiyacınız olan tek bir performans ayarını deneyin.",
                en: "Third, measure with MangoHud/GameMode and try the single performance setting you actually need."
              },
              {
                tr: "Dördüncü aşamada el konsolu, TV veya ikinci bir bilgisayar istiyorsanız Bazzite'ı canlı USB'de deneyin; günlük sisteminizi bozmadan test edin.",
                en: "Fourth, if you want a handheld, TV box, or second machine, try Bazzite from a live USB without touching your daily system."
              },
              {
                tr: "Kurulumunuzu sağlamlaştırın: yedeklerinizi alın, iki adımlı doğrulamayı açın ve çalışan ayarlarınızı bir not dosyasında belgeleyin.",
                en: "Solidify your setup: take backups, enable two-factor authentication, and document your working settings in a notes file."
              }
            ]
          },
          {
            type: "links",
            title: {
              tr: "PickFOSS içindeki ilgili sayfalar",
              en: "Related pages on PickFOSS"
            },
            items: [
              {
                href: "category.html?k=gaming",
                external: false,
                label: {
                  tr: "Oyun ve Emülasyon kategorisi",
                  en: "Gaming & Emulation category"
                },
                text: {
                  tr: "Steam, Lutris, Heroic, Bottles, ProtonUp-Qt, MangoHud, RetroArch ve daha fazlasının künyeleri ve kurulum komutları",
                  en: "Profiles and install commands for Steam, Lutris, Heroic, Bottles, ProtonUp-Qt, MangoHud, RetroArch, and more"
                }
              },
              {
                href: "app-search.html",
                external: false,
                label: {
                  tr: "Uygulama Ara",
                  en: "Find an App"
                },
                text: {
                  tr: "Bir oyun veya aracın Linux'ta ve Flathub'da bulunup bulunmadığını sorgulayın",
                  en: "Check whether a game or tool is available on Linux and Flathub"
                }
              },
              {
                href: "distros.html",
                external: false,
                label: {
                  tr: "Linux Dağıtımları",
                  en: "Linux Distributions"
                },
                text: {
                  tr: "Bazzite, CachyOS, Nobara ve diğer 57 dağıtımı filtreleyip karşılaştırın",
                  en: "Filter and compare Bazzite, CachyOS, Nobara, and 57 other distributions"
                }
              },
              {
                href: "chooser.html",
                external: false,
                label: {
                  tr: "Linuxunu Seç",
                  en: "Choose Your Linux"
                },
                text: {
                  tr: "Kullanım alışkanlıklarınıza göre en uygun dağıtımları bulun",
                  en: "Find distributions that match your usage habits"
                }
              },
              {
                href: "article.html?id=linux-installation-guide",
                external: false,
                label: {
                  tr: "Linux Kurulumuna Detaylı Başlangıç",
                  en: "A Detailed Guide to Installing Linux"
                },
                text: {
                  tr: "USB yazıcılar, ISO doğrulama, Secure Boot, dual boot ve ilk açılış",
                  en: "USB writers, ISO verification, Secure Boot, dual boot, and first boot"
                }
              },
              {
                href: "article.html?id=linux-post-install-first-10-steps",
                external: false,
                label: {
                  tr: "Kurulum Sonrası İlk 10 Adım",
                  en: "The First 10 Steps After Installing Linux"
                },
                text: {
                  tr: "Sürücüler, Flatpak, temel uygulamalar, terminal ve yedekleme rutini",
                  en: "Drivers, Flatpak, essential apps, terminal basics, and backup routine"
                }
              }
            ]
          },
          {
            type: "callout",
            tone: "tip",
            title: {
              tr: "Sırada ne var?",
              en: "What comes next?"
            },
            text: {
              tr: "Oyunlarınızı Linux'a taşıdıktan sonra sıradaki adım, arkadaşlarınızla oynamak için kendi oyun sunucunuzu veya mod sunucunuzu kurmak olabilir. Kendi bilgisayarınızda bir ev sunucusu kurmayı anlatan rehberimiz Docker, uzak erişim, yedekleme ve güvenlik temellerini adım adım ele alıyor; oyun sunucusu barındırma mantığı da aynı altyapıya oturur.",
              en: "Once your games have moved to Linux, the next step might be hosting a game or mod server for friends. Our home-server guide walks through Docker, remote access, backups, and security on your own hardware; hosting a game server rests on the same foundation."
            }
          },
          {
            type: "cta",
            title: {
              tr: "Oyun araçlarını ve dağıtımları keşfedin",
              en: "Explore gaming tools and distributions"
            },
            text: {
              tr: "Oyun ve Emülasyon kategorisinde Steam, Lutris, Heroic, Bottles, ProtonUp-Qt ve diğer araçların kurulum komutlarına ulaşabilir; Linux Dağıtımları sayfasından size uygun dağıtımı seçebilirsiniz.",
              en: "Find install commands for Steam, Lutris, Heroic, Bottles, ProtonUp-Qt, and more in the Gaming & Emulation category, or pick the right distribution on the Linux Distributions page."
            },
            actions: [
              {
                label: {
                  tr: "Oyun ve Emülasyon",
                  en: "Gaming & Emulation"
                },
                href: "category.html?k=gaming",
                kind: "primary",
                icon: "gamepad-2"
              },
              {
                label: {
                  tr: "Dağıtımını Seç",
                  en: "Choose Your Distro"
                },
                href: "chooser.html",
                kind: "secondary",
                icon: "layers"
              }
            ]
          }
        ]
      },
      {
        id: "video-resources",
        icon: "clapperboard",
        title: {
          tr: "Videolu kaynaklar ve resmî belgeler",
          en: "Video sources and official documentation"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "Yazılı adımları görsel olarak takip etmek isterseniz aşağıdaki iki videoyu kullanabilirsiniz. İlk video İngilizce ve bir Linux'a yeni başlayanın oyun kurulumunu adım adım gösteriyor: önerilen paketler, ProtonPlus ile GE-Proton kurulumu, Steam'de varsayılan Proton seçimi, ProtonDB, başlatma seçenekleri, Lutris, Heroic ve Bottles. İkinci video Türkçe ve 2026 başında çekilmiş güncel bir rehber: Flatpak kurulumu, ProtonPlus, MangoHud, Steam'de oyun, Epic için Heroic, Steam dışı oyunlar ve EA/Ubisoft için Bottles ile Lutris'i anlatıyor.",
              en: "If you want to follow the written steps visually, use the two videos below. The first is in English and walks a Linux beginner through gaming setup step by step: recommended packages, installing GE-Proton with ProtonPlus, choosing Steam's default Proton, ProtonDB, launch options, Lutris, Heroic, and Bottles. The second is in Turkish, recorded in early 2026: Flatpak setup, ProtonPlus, MangoHud, playing a Steam game, Heroic for Epic, non-Steam titles, and Bottles vs. Lutris for EA/Ubisoft games."
            }
          },
          {
            type: "videos",
            items: [
              {
                id: "i-Qds_OwwG4",
                url: "https://www.youtube.com/watch?v=i-Qds_OwwG4",
                title: {
                  tr: "Linux for Beginners - Gaming on Linux! (Steam, Lutris, Heroic, etc.)",
                  en: "Linux for Beginners - Gaming on Linux! (Steam, Lutris, Heroic, etc.)"
                },
                source: {
                  tr: "Yuberz (İngilizce)",
                  en: "Yuberz (English)"
                },
                description: {
                  tr: "Önerilen paketler, ProtonPlus ile GE-Proton kurulumu, Steam'in varsayılan Proton sürümü, ProtonDB, başlatma seçenekleri, Windows sürümünü tercih etme, Lutris, Heroic ve Bottles kullanımını yaklaşık 12 dakikada gösteren başlangıç rehberi.",
                  en: "A beginner-friendly walkthrough covering recommended packages, installing GE-Proton with ProtonPlus, Steam's default Proton, ProtonDB, launch options, running the Windows version over native, and using Lutris, Heroic, and Bottles in about 12 minutes."
                }
              },
              {
                id: "KeENQ6pUMCA",
                url: "https://www.youtube.com/watch?v=KeENQ6pUMCA",
                title: {
                  tr: "Linux'ta Oyun Oynama Rehberi | Steam, ProtonPlus, Heroic, Bottles, Lutris, GOG, EA, Ubisoft Connect",
                  en: "Linux Oyun Rehberi: Steam, ProtonPlus, Heroic, Bottles, Lutris, GOG, EA, Ubisoft Connect"
                },
                source: {
                  tr: "xVentra (Türkçe)",
                  en: "xVentra (Turkish)"
                },
                description: {
                  tr: "Flatpak ile gerekli uygulamaların kurulumu, ProtonDB ve ProtonPlus, MangoHud ayarları, Steam'de oyun, Heroic ile Epic Games, Bottles ile Steam dışı oyunlar ve EA/Ubisoft, Lutris ile oyun odaklı alternatif anlatım.",
                  en: "A Turkish walkthrough covering Flatpak app setup, ProtonDB and ProtonPlus, MangoHud settings, playing on Steam, Epic Games via Heroic, non-Steam games and EA/Ubisoft via Bottles, and Lutris as the game-focused alternative."
                }
              }
            ]
          },
          {
            type: "links",
            title: {
              tr: "Resmî belgeler ve topluluk kaynakları",
              en: "Official docs and community resources"
            },
            items: [
              {
                href: "https://help.steampowered.com/en/faqs/view/4D0B-4B28-1A17-0A6B",
                external: true,
                label: "Steam Support — Steam Play",
                text: {
                  tr: "Steam Play ve Proton hakkında Valve'nin resmî destek yazısı",
                  en: "Valve's official support article on Steam Play and Proton"
                }
              },
              {
                href: "https://www.protondb.com/",
                external: true,
                label: "ProtonDB",
                text: {
                  tr: "Oyunların Linux/Proton uyumluluk raporları ve kullanıcı ipuçları",
                  en: "Community Linux/Proton compatibility reports and tips per game"
                }
              },
              {
                href: "https://github.com/ValveSoftware/Proton",
                external: true,
                label: "ValveSoftware/Proton",
                text: {
                  tr: "Resmî Proton kaynak kodu ve sürüm notları",
                  en: "Official Proton source and release notes"
                }
              },
              {
                href: "https://github.com/ValveSoftware/Proton/wiki/Changelog",
                external: true,
                label: "Proton Changelog",
                text: {
                  tr: "Hangi oyunların hangi Proton sürümüyle düzeltildiğini gösteren değişiklik günlüğü",
                  en: "Changelog showing which games were fixed in which Proton build"
                }
              },
              {
                href: "https://github.com/GloriousEggroll/proton-ge-custom",
                external: true,
                label: "GE-Proton (GloriousEggroll)",
                text: {
                  tr: "Topluluk Proton sürümleri, sürüm notları ve indirme bağlantıları",
                  en: "Community Proton builds, release notes, and downloads"
                }
              },
              {
                href: "https://www.winehq.org/",
                external: true,
                label: "WineHQ",
                text: {
                  tr: "Wine haberleri, sürüm notları ve indirme sayfaları",
                  en: "Wine news, release notes, and downloads"
                }
              },
              {
                href: "https://appdb.winehq.org/",
                external: true,
                label: "Wine AppDB",
                text: {
                  tr: "Windows uygulamalarının Wine uyumluluk veritabanı",
                  en: "Wine compatibility database for Windows applications"
                }
              },
              {
                href: "https://lutris.net/",
                external: true,
                label: "Lutris",
                text: {
                  tr: "Oyun kütüphanesi, kurulum scriptleri ve topluluk puanları",
                  en: "Game library, install scripts, and community ratings"
                }
              },
              {
                href: "https://github.com/lutris/docs",
                external: true,
                label: "Lutris Docs",
                text: {
                  tr: "Runner kurulumu, DXVK/VKD3D ve sorun giderme belgeleri",
                  en: "Runner setup, DXVK/VKD3D, and troubleshooting docs"
                }
              },
              {
                href: "https://heroicgameslauncher.com/",
                external: true,
                label: "Heroic Games Launcher",
                text: {
                  tr: "Epic, GOG ve Amazon oyunları için resmî site ve indirmeler",
                  en: "Official site and downloads for Epic, GOG, and Amazon games"
                }
              },
              {
                href: "https://github.com/Heroic-Games-Launcher/HeroicGamesLauncher/wiki",
                external: true,
                label: "Heroic Wiki",
                text: {
                  tr: "Linux hızlı başlangıç, Wine ayarları ve sık sorulan sorular",
                  en: "Linux quick start, Wine settings, and FAQ"
                }
              },
              {
                href: "https://usebottles.com/",
                external: true,
                label: "Bottles",
                text: {
                  tr: "Windows uygulamaları için şişe (prefix) yöneticisi",
                  en: "Bottle (prefix) manager for Windows apps and games"
                }
              },
              {
                href: "https://github.com/DavidoTek/ProtonUp-Qt",
                external: true,
                label: "ProtonUp-Qt",
                text: {
                  tr: "GE-Proton, Wine-GE ve benzeri runner'ları indirme aracı",
                  en: "Downloader for GE-Proton, Wine-GE, and similar runners"
                }
              },
              {
                href: "https://github.com/Vysp3r/ProtonPlus",
                external: true,
                label: "ProtonPlus",
                text: {
                  tr: "ProtonUp-Qt'ye alternatif modern runner yöneticisi",
                  en: "A modern runner manager as an alternative to ProtonUp-Qt"
                }
              },
              {
                href: "https://github.com/Matoking/protontricks",
                external: true,
                label: "Protontricks",
                text: {
                  tr: "Steam oyunu prefix'lerinde winetricks bileşenleri ve kabuk komutları",
                  en: "Winetricks components and shell access in Steam game prefixes"
                }
              },
              {
                href: "https://github.com/Winetricks/winetricks",
                external: true,
                label: "Winetricks",
                text: {
                  tr: "Wine bağımlılıkları ve ayarları için betik koleksiyonu",
                  en: "Script collection for Wine dependencies and settings"
                }
              },
              {
                href: "https://github.com/flightlessmango/MangoHud",
                external: true,
                label: "MangoHud",
                text: {
                  tr: "Vulkan/OpenGL oyunlarında FPS ve sistem izleme katmanı",
                  en: "FPS and system monitoring overlay for Vulkan/OpenGL games"
                }
              },
              {
                href: "https://github.com/FeralInteractive/gamemode",
                external: true,
                label: "GameMode",
                text: {
                  tr: "Oyun sırasında geçici sistem performans iyileştirmeleri",
                  en: "Temporary system performance optimisations while gaming"
                }
              },
              {
                href: "https://github.com/ValveSoftware/gamescope",
                external: true,
                label: "Gamescope",
                text: {
                  tr: "SteamOS'un kullandığı kompozitör; ölçekleme, kare sınırı ve HDR",
                  en: "The compositor used by SteamOS; scaling, frame limiting, and HDR"
                }
              },
              {
                href: "https://areweanticheatyet.com/",
                external: true,
                label: "AreWeAntiCheatYet",
                text: {
                  tr: "Oyunların anti-cheat uyumluluk durumunu topluluk veritabanı",
                  en: "Community database of game anti-cheat compatibility"
                }
              },
              {
                href: "https://wiki.archlinux.org/title/Steam",
                external: true,
                label: "Arch Wiki — Steam",
                text: {
                  tr: "Steam'in kurulumu, 32-bit kütüphaneler ve ayrıntılı sorun giderme",
                  en: "Steam installation, 32-bit libraries, and detailed troubleshooting"
                }
              },
              {
                href: "https://wiki.archlinux.org/title/Gaming",
                external: true,
                label: "Arch Wiki — Gaming",
                text: {
                  tr: "Wine, Proton, DXVK ve oyun araçları için kapsamlı teknik başvuru",
                  en: "Comprehensive technical reference for Wine, Proton, DXVK, and gaming tools"
                }
              },
              {
                href: "https://docs.bazzite.gg/",
                external: true,
                label: "Bazzite Docs",
                text: {
                  tr: "Bazzite imajları, oyun modu, Flatpak ve katmanlama rehberleri",
                  en: "Guides for Bazzite images, gaming mode, Flatpak, and layering"
                }
              },
              {
                href: "https://wiki.cachyos.org/",
                external: true,
                label: "CachyOS Wiki",
                text: {
                  tr: "CachyOS kurulumu, oyun ayarları, çekirdekler ve AUR notları",
                  en: "CachyOS installation, gaming setup, kernels, and AUR notes"
                }
              },
              {
                href: "https://nobaraproject.org/",
                external: true,
                label: "Nobara Project",
                text: {
                  tr: "Nobara indirmeleri, sürüm notları ve paket yöneticisi bilgileri",
                  en: "Nobara downloads, release notes, and package manager info"
                }
              },
              {
                href: "https://flathub.org/apps/com.valvesoftware.Steam",
                external: true,
                label: "Flathub — Steam",
                text: {
                  tr: "Steam Flatpak sayfası; izinler ve sürüm notları",
                  en: "Steam Flatpak page with permissions and release notes"
                }
              },
              {
                href: "https://www.pcgamingwiki.com/",
                external: true,
                label: "PCGamingWiki",
                text: {
                  tr: "Oyunların kayıt dosyası yolları, başlatma bayrakları ve teknik düzeltmeleri",
                  en: "Save-file paths, launch flags, and technical fixes for games"
                }
              }
            ]
          },
          {
            type: "videos",
            title: {
              tr: "Ek videolar",
              en: "Extra videos"
            },
            text: {
              tr: "Linux'ta oyun kurulumunu pekiştirmek için iki ek video: ilki İngilizce olarak Lutris ile Linux'ta oyun oynamayı, ikincisi Türkçe olarak Steam, Epic, Battle.net ve GOG gibi platformları Linux'ta çalıştırmayı anlatıyor.",
              en: "Two extras to reinforce gaming setup on Linux: the first shows using Lutris for gaming on Linux in English, the second covers running Steam, Epic, Battle.net, GOG, and other launchers on Linux in Turkish."
            },
            items: [
              {
                id: "k3b0w2yEo34",
                url: "https://www.youtube.com/watch?v=k3b0w2yEo34",
                title: {
                  tr: "How to Use Lutris for Gaming on Linux",
                  en: "How to Use Lutris for Gaming on Linux"
                },
                source: {
                  tr: "Chris Titus Tech (İngilizce)",
                  en: "Chris Titus Tech (English)"
                },
                description: {
                  tr: "Lutris kurulumu, oyun kütüphanesi ve Windows oyunlarını çalıştırma ayarları.",
                  en: "Installing Lutris, managing your game library, and configuring Windows games."
                }
              },
              {
                id: "P7Hb_dWSeVU",
                url: "https://www.youtube.com/watch?v=P7Hb_dWSeVU",
                title: {
                  tr: "Linux Oyun Oynama Rehberi - Her Şeyi Oyna: Steam, Epic, Origin, Ubisoft, Battle.net, GOG",
                  en: "Linux Gaming Guide - Play Everything: Steam, Epic, Origin, Ubisoft, Battle.net, GOG"
                },
                source: {
                  tr: "Yusuf İpek (Türkçe)",
                  en: "Yusuf İpek (Turkish)"
                },
                description: {
                  tr: "Farklı oyun platformlarını Linux'ta çalıştırma yöntemleri ve pratik ipuçları.",
                  en: "Ways to run different game platforms on Linux with practical tips."
                }
              }
            ]
          }
        ]
      },
      {
        id: "additional-resources",
        icon: "link",
        title: {
          tr: "Ek kaynaklar ve güvenilir kaynaklar",
          en: "Extra resources and trusted sources"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "Linux'ta oyun oynamayı güvenilir kaynaklardan araştırmak için resmî proje belgelerine, oyun uyumluluk veritabanlarına ve topluluk kaynaklarına aşağıdan ulaşabilirsiniz.",
              en: "To research Linux gaming from trusted sources, use the official project docs, game compatibility databases, and community resources below."
            }
          },
          {
            type: "links",
            items: [
              {
                href: "https://github.com/ValveSoftware/Proton",
                external: true,
                label: "Proton (GitHub)",
                text: {
                  tr: "Valve'ın Steam Play için Proton katmanının kaynak kodu ve sürüm notları",
                  en: "Source code and release notes for Valve's Proton layer for Steam Play"
                }
              },
              {
                href: "https://www.protondb.com/",
                external: true,
                label: "ProtonDB",
                text: {
                  tr: "Topluluk oy bildirimlerine dayalı oyun uyumluluk veritabanı",
                  en: "Community reports on game compatibility"
                }
              },
              {
                href: "https://lutris.net/",
                external: true,
                label: "Lutris",
                text: {
                  tr: "Oyun betikleri, kurulumlar ve topluluk veritabanı",
                  en: "Game scripts, installers, and community database"
                }
              },
              {
                href: "https://heroicgameslauncher.com/",
                external: true,
                label: "Heroic Games Launcher",
                text: {
                  tr: "Epic, GOG ve Amazon oyunları için açık kaynak başlatıcı",
                  en: "Open-source launcher for Epic, GOG, and Amazon games"
                }
              },
              {
                href: "https://wiki.winehq.org/",
                external: true,
                label: "WineHQ Wiki",
                text: {
                  tr: "Wine belgeleri, uygulama veritabanı ve sorun giderme",
                  en: "Wine documentation, application database, and troubleshooting"
                }
              },
              {
                href: "https://wiki.archlinux.org/title/Gaming",
                external: true,
                label: "Arch Wiki — Gaming",
                text: {
                  tr: "Sürücüler, Proton, Lutris ve performans araçları için ayrıntılı topluluk rehberi",
                  en: "Detailed community guide to drivers, Proton, Lutris, and performance tools"
                }
              },
              {
                href: "https://areweanticheatyet.com/",
                external: true,
                label: "Are We Anti-Cheat Yet?",
                text: {
                  tr: "Oyunların anti-cheat sistemlerinin Linux uyumluluğu",
                  en: "Linux compatibility of games' anti-cheat systems"
                }
              },
              {
                href: "https://www.pcgamingwiki.com/",
                external: true,
                label: "PCGamingWiki",
                text: {
                  tr: "Oyunların teknik düzeltmeleri, dosya yolları ve başlatma bayrakları",
                  en: "Technical fixes, file paths, and launch flags for games"
                }
              }
            ]
          }
        ]
      }
    ]
  }
]);
