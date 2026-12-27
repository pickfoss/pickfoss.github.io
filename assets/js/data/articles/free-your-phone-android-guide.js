window.LP = window.LP || {};

LP.data.addArticles([
{
    "id": "free-your-phone-android-guide",
    "category": "privacy-security",
    "order": 20,
    "icon": "smartphone",
    "tone": "teal",
    "published": "2026-12-26",
    "updated": "2026-12-26",
    "readingTime": 58,
    "level": {
      "tr": "Orta",
      "en": "Intermediate"
    },
    "title": {
      "tr": "Telefonunu Özgürleştir: TWRP, GSI ROM'lar, Uyumlu Telefonlar ve Açık Kaynak Android Rehberi",
      "en": "Free Your Phone: TWRP, GSI ROMs, Compatible Phones and the Open-Source Android Guide"
    },
    "summary": {
      "tr": "Android telefonunuzu Google bağımlılığından kurtarmak için kapsamlı bir yol haritası: önyükleyici kilidini açmaktan TWRP ve özel kurtarmaya, LineageOS ve GrapheneOS gibi ROM'lardan GSI imajlarına, uyumlu telefon listelerinden bankacılık uygulamaları ve Play Integrity sorunlarına, yedeklemeden tuğlalaşmış cihazı kurtarmaya kadar tüm adımlar.",
      "en": "A complete roadmap to freeing your Android phone from Google lock-in: unlocking the bootloader, TWRP and custom recovery, ROMs such as LineageOS and GrapheneOS, GSI images, compatible phone families, banking apps and Play Integrity issues, backups, and recovering a bricked device."
    },
    "highlights": {
      "tr": [
        "Özel ROM, GSI ve yalnızca uygulama değiştirme yollarının dürüst karşılaştırması",
        "Önyükleyici kilidi, TWRP, fastboot ve GSI kurulumu için İngilizce yorumlu komutlar",
        "Pixel, Fairphone, Nothing, OnePlus, Xiaomi, Samsung ve diğer markalarda uyumluluk notları",
        "Bankacılık uygulamaları, Play Integrity, VoLTE, kamera ve tuğla kurtarma"
      ],
      "en": [
        "An honest comparison of custom ROMs, GSI images, and app-only de-Googling",
        "Commands with English comments for bootloader unlock, TWRP, fastboot, and GSI installation",
        "Compatibility notes for Pixel, Fairphone, Nothing, OnePlus, Xiaomi, Samsung, and others",
        "Banking apps, Play Integrity, VoLTE, camera quality, and recovering a bricked phone"
      ]
    },
    "tags": {
      "tr": [
        "Android",
        "GrapheneOS",
        "LineageOS",
        "TWRP",
        "GSI",
        "Gizlilik",
        "Özel ROM"
      ],
      "en": [
        "Android",
        "GrapheneOS",
        "LineageOS",
        "TWRP",
        "GSI",
        "Privacy",
        "Custom ROM"
      ]
    },
    "sections": [
      {
        "id": "why-free-your-phone",
        "icon": "smartphone",
        "title": {
          "tr": "Telefonu özgürleştirmek ne demek, neyi kazandırır, neyi kaybettirir?",
          "en": "What does freeing your phone mean, what do you gain, and what do you give up?"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "Bir Android telefonu özgürleştirmek tek bir düğmeye basmak değildir; birbirini etkileyen katmanlardan oluşur: hesap ve bulut bağımlılığı, uygulama mağazası, işletim sistemi, ağ ve son olarak donanım. Yalnızca F-Droid kurmak başlangıçtır; asıl fark, cihazın yazılımı üzerinde ne kadar kontrolünüz olduğuyla ilgilidir. Özel ROM'lar, GSI imajları ve GrapheneOS gibi gizlilik odaklı sistemler bu kontrolü artırır; karşılığında uyumluluk, güncelleme ve güvenlik sorumluluğunun bir kısmını size devreder.",
              "en": "Freeing an Android phone is not a single button press; it is a set of interacting layers: account and cloud dependence, the app store, the operating system, the network, and finally the hardware. Installing F-Droid is only a start; the real difference is how much control you have over the device software. Custom ROMs, GSI images, and privacy-focused systems such as GrapheneOS increase that control, while shifting part of the compatibility, update, and security responsibility to you."
            }
          },
          {
            "type": "table",
            "headers": {
              "tr": [
                "Konu",
                "Stok Android'de durum",
                "Özgürleştirilmiş cihazda durum"
              ],
              "en": [
                "Topic",
                "Stock Android situation",
                "Free phone situation"
              ]
            },
            "rows": {
              "tr": [
                [
                  "Hesap zorunluluğu",
                  "Çoğu cihazda Google hesabı kurulumda istenir; bazı özellikler hesapsız çalışmaz.",
                  "Google hesabı isteğe bağlıdır; sandboxed Play Services veya microG ile seçici çalışır."
                ],
                [
                  "Uygulama kaynağı",
                  "Play Store baskındır; APK yükleme kısıtlanabilir.",
                  "F-Droid, Aurora Store, Obtainium ve doğrudan APK kullanılabilir."
                ],
                [
                  "Güncellemeler",
                  "Üretici ve Google dağıtır; cihaz ömrü üretici desteğine bağlıdır.",
                  "Topluluk veya proje dağıtır; güvenlik yamaları gecikebilir ya da cihaz desteği kesilebilir."
                ],
                [
                  "Bankacılık ve DRM",
                  "Genellikle sorunsuz; Play Integrity ve Widevine L1 hazırdır.",
                  "Bazı bankacılık, ödeme, kurumsal ve video uygulamaları engelleyebilir."
                ],
                [
                  "Garanti ve risk",
                  "Standart destek vardır.",
                  "Önyükleyici kilidi garanti ve Knox sayaçlarını etkileyebilir; hata riski size aittir."
                ]
              ],
              "en": [
                [
                  "Account requirement",
                  "Most devices ask for a Google account during setup; some features do not work without one.",
                  "A Google account is optional; with sandboxed Play Services or microG it works selectively."
                ],
                [
                  "App source",
                  "Play Store dominates; sideloading APKs may be restricted.",
                  "F-Droid, Aurora Store, Obtainium, and direct APKs are available."
                ],
                [
                  "Updates",
                  "Vendor and Google deliver them; device life depends on vendor support.",
                  "The community or project delivers them; security patches may lag or support may end."
                ],
                [
                  "Banking and DRM",
                  "Usually works out of the box; Play Integrity and Widevine L1 are ready.",
                  "Some banking, payment, enterprise, and video apps may refuse to run."
                ],
                [
                  "Warranty and risk",
                  "Standard support exists.",
                  "Bootloader unlocking may affect warranty and Knox counters; mistakes are your responsibility."
                ]
              ]
            }
          },
          {
            "type": "callout",
            "tone": "warn",
            "title": {
              "tr": "Tek cihazınız buysa acele etmeyin",
              "en": "Do not rush if this is your only phone"
            },
            "text": {
              "tr": "Önyükleyici kilidini açmak çoğu cihazda tüm verileri siler; bazı markalarda garanti ve Knox gibi sayaçlar kalıcı olarak etkilenir. Bankacılık, e-Devlet, kurumsal VPN veya kimlik doğrulama uygulamalarına bağımlıysanız önce yedek alın, cihazınızın modeline özel kılavuzu okuyun ve mümkünse ikinci bir telefonla yolu test edin.",
              "en": "Unlocking the bootloader wipes all data on most devices; on some brands warranty and counters such as Knox are permanently affected. If you depend on banking, government, enterprise VPN, or authenticator apps, back up first, read the model-specific guide for your exact device, and if possible test the path with a second phone."
            }
          },
          {
            "type": "checklist",
            "items": [
              {
                "tr": "Amacınızı yazın: yalnızca Google uygulamalarından mı kurtulmak istiyorsunuz, yoksa yazılım güncellemelerini ve çekirdeği de kontrol etmek mi istiyorsunuz?",
                "en": "Write down your goal: do you only want to remove Google apps, or do you want control over updates and the kernel too?"
              },
              {
                "tr": "Cihazınızın tam model kodunu, bölge sürümünü ve operatör kilidi olup olmadığını öğrenin.",
                "en": "Find out your exact model code, regional variant, and whether the device is carrier-locked."
              },
              {
                "tr": "Kritik uygulamalarınızı listeleyin: bankacılık, kimlik doğrulayıcı, e-Devlet, kurumsal e-posta, araç kiralama ve otopark uygulamaları.",
                "en": "List your critical apps: banking, authenticators, government, enterprise email, car rental, and parking apps."
              },
              {
                "tr": "Kullanacağınız ROM veya GSI için resmî uyumluluk listesini ve son güncelleme tarihini kontrol edin.",
                "en": "Check the official compatibility list and last update date for the ROM or GSI you plan to use."
              }
            ]
          }
        ]
      },
      {
        "id": "before-you-start",
        "icon": "shield-check",
        "title": {
          "tr": "Başlamadan önce: cihaz kimliği, kilitler ve geri dönüş planı",
          "en": "Before you start: device identity, locks, and a rollback plan"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "Aynı pazarlama adıyla satılan telefonların farklı bölgesel kodları, farklı çipler, farklı önyükleyici politikaları ve hatta farklı kurtarma bölümleri olabilir. Örneğin bir Xiaomi modelinin Çin, Hindistan ve Global sürümleri farklı yazılım ve kilit kurallarına sahip olabilir; Samsung'da Exynos ve Snapdragon sürümlerinin önyükleyici durumu değişir. Bu yüzden ilk kural: pazarlama adına değil, ayarlardaki derleme numarasına ve `fastboot getvar product` çıktısına güvenin.",
              "en": "Phones sold under the same marketing name can have different regional codes, chips, bootloader policies, and even recovery partitions. For example, China, India, and Global versions of a Xiaomi model may follow different software and unlock rules; on Samsung, Exynos and Snapdragon variants differ in bootloader state. The first rule is therefore: trust the build number in settings and the `fastboot getvar product` output, not the marketing name."
            }
          },
          {
            "type": "table",
            "headers": {
              "tr": [
                "Kontrol",
                "Neden önemli?",
                "Nasıl öğrenilir?"
              ],
              "en": [
                "Check",
                "Why it matters",
                "How to find it"
              ]
            },
            "rows": {
              "tr": [
                [
                  "Model kodu ve bölge",
                  "Yanlış firmware tuğlaya veya bootloop'a yol açar.",
                  "Ayarlar → Telefon hakkında → Model; kutu etiketi; `adb shell getprop ro.product.device`."
                ],
                [
                  "Bootloader kilidi",
                  "Kilit açılamıyorsa ROM veya GSI yüklenemez.",
                  "Geliştirici seçeneklerinde OEM kilit açma anahtarı; markanın resmî kilit açma aracı."
                ],
                [
                  "Operatör kilidi",
                  "SIM kilidi bazen önyükleyici kilidinden ayrıdır.",
                  "Başka bir operatör SIM'i takıp deneyin veya operatörünüzden kilit durumunu sorun."
                ],
                [
                  "A/B partition yapısı",
                  "Yanlış slot veya yanlış recovery imajı bootloop yapar.",
                  "`adb shell getprop ro.boot.slot_suffix` boşsa A-only, `_a`/`_b` ise A/B."
                ],
                [
                  "Project Treble / GSI",
                  "GSI yüklemek için Treble desteği ve doğru mimari şarttır.",
                  "`adb shell getprop ro.treble.enabled` ve `ro.product.cpu.abi`."
                ],
                [
                  "Güncel stok yazılım",
                  "Geri dönüş için aynı sürüm veya daha yeni stok firmware gerekir.",
                  "Üreticinin resmî indirme sayfası; sürüm numarası ve SHA-256 doğrulaması."
                ]
              ],
              "en": [
                [
                  "Model code and region",
                  "Wrong firmware can brick the phone or cause a bootloop.",
                  "Settings → About phone → Model; box label; `adb shell getprop ro.product.device`."
                ],
                [
                  "Bootloader lock",
                  "If it cannot be unlocked, no ROM or GSI can be installed.",
                  "OEM unlocking toggle in Developer options; the vendor's official unlock tool."
                ],
                [
                  "Carrier lock",
                  "A SIM lock can be separate from the bootloader lock.",
                  "Try another carrier SIM or ask your operator for the lock state."
                ],
                [
                  "A/B partition layout",
                  "The wrong slot or recovery image causes a bootloop.",
                  "`adb shell getprop ro.boot.slot_suffix`: empty means A-only, `_a`/`_b` means A/B."
                ],
                [
                  "Project Treble / GSI",
                  "GSI requires Treble support and the correct architecture.",
                  "`adb shell getprop ro.treble.enabled` and `ro.product.cpu.abi`."
                ],
                [
                  "Current stock firmware",
                  "Rolling back needs the same or newer stock firmware.",
                  "The vendor's official download page; version number and SHA-256 check."
                ]
              ]
            }
          },
          {
            "type": "callout",
            "tone": "info",
            "title": {
              "tr": "Geri dönüş planı olmadan başlamayın",
              "en": "Do not start without a rollback plan"
            },
            "text": {
              "tr": "Cihazınızın stok firmware'ini, sürücülerini ve kurtarma yöntemini önceden indirin. Pixel'de fabrika imajı ve Android Flash Tool, Xiaomi'de Fastboot ROM ve Mi Flash, Samsung'da Odin ve üç parçalı firmware, MediaTek cihazlarda SP Flash Tool gerekir. Bu araçları cihaz açıkken indirip doğrulayın; cihaz açılmadığında panikle yanlış dosya aramayın.",
              "en": "Download your stock firmware, drivers, and recovery method before you start. Pixel needs factory images or Android Flash Tool, Xiaomi needs a Fastboot ROM and Mi Flash, Samsung needs Odin and multi-file firmware, and MediaTek devices need SP Flash Tool. Download and verify these tools while the phone still boots, so you do not search in a panic with a dead device."
            }
          },
          {
            "type": "p",
            "text": {
              "tr": "Huawei ve Honor'un birçok modeli, Samsung'un ABD operatörlü Snapdragon sürümleri, bazı Motorola ve Oppo/Realme cihazları resmî önyükleyici kilidi açmaya izin vermez veya çok kısıtlıdır. Bu cihazlarda yalnızca uygulama değiştirme, debloat ve gizlilik ayarları yoluyla ilerlemek daha gerçekçidir. Kilit açma politikaları zamanla değişir; bu rehberdeki yöntemleri uygulamadan önce üreticinin güncel talimatlarını doğrulayın.",
              "en": "Many Huawei and Honor models, US carrier Snapdragon Samsung variants, and some Motorola and Oppo/Realme devices do not allow official bootloader unlocking, or allow it only in a very limited way. On those phones the realistic route is app replacement, debloating, and privacy settings. Unlock policies change over time; verify the vendor's current instructions before following any procedure in this guide."
            }
          }
        ]
      },
      {
        "id": "paths-and-terms",
        "icon": "layers",
        "title": {
          "tr": "Hangi yol size uygun? Kavramlar ve yöntemlerin karşılaştırması",
          "en": "Which path fits you? Concepts and a comparison of methods"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "Özgürleştirme tek basamaklı bir merdiven değil, farklı risk ve emek düzeylerine sahip yollardır. Şifre yöneticisi ve iki adımlı doğrulamayı düzelterek başlamak, önyükleyici kilidini açmadan önce Google ayarlarını kısıtlamak veya yeni bir Pixel'e GrapheneOS kurmak arasında ciddi farklar vardır. Aşağıdaki tablo, amacınıza göre hangi yolun mantıklı olduğunu gösterir.",
              "en": "Freeing a phone is not a single ladder; it is a set of paths with different risk and effort levels. Fixing password managers and two-factor authentication first, restricting Google settings without unlocking the bootloader, or installing GrapheneOS on a new Pixel are very different choices. The table below helps you pick the path that matches your goal."
            }
          },
          {
            "type": "table",
            "headers": {
              "tr": [
                "Yol",
                "Zorluk",
                "Gizlilik / kontrol",
                "Güncelleme",
                "Risk"
              ],
              "en": [
                "Path",
                "Difficulty",
                "Privacy / control",
                "Updates",
                "Risk"
              ]
            },
            "rows": {
              "tr": [
                [
                  "Yalnızca uygulama değişimi ve debloat",
                  "Düşük",
                  "Orta; Google servisleri çalışmaya devam eder.",
                  "Üreticinin normal OTA'sı",
                  "Düşük; geri alınabilir."
                ],
                [
                  "Özel ROM (LineageOS, crDroid, /e/OS, iodé)",
                  "Orta-yüksek",
                  "Yüksek; cihaz yazılımı topluluk tarafından derlenir.",
                  "Aylık/haftalık topluluk yamaları",
                  "Orta-yüksek; bankacılık ve VoLTE sorunları."
                ],
                [
                  "GrapheneOS veya CalyxOS",
                  "Orta",
                  "Çok yüksek; güvenlik sertleştirme odaklı.",
                  "Düzenli ve hızlı",
                  "Orta; Pixel donanımı ve bazı uygulama uyumsuzlukları."
                ],
                [
                  "GSI (Generic System Image)",
                  "Orta-yüksek",
                  "Orta-yüksek; cihaza özel sürücülerle uyum sınırlıdır.",
                  "GSI projesine bağlı",
                  "Yüksek; kamera, VoLTE, sensör ve bootloop riski."
                ],
                [
                  "Root (Magisk / KernelSU / APatch)",
                  "Yüksek",
                  "İsteğe bağlı; en güçlü kontrol.",
                  "ROM'a ve modüllere bağlı",
                  "Yüksek; Play Integrity, OTA ve güvenlik riski."
                ]
              ],
              "en": [
                [
                  "App replacement and debloating only",
                  "Low",
                  "Medium; Google services keep running.",
                  "Vendor's normal OTA",
                  "Low; reversible."
                ],
                [
                  "Custom ROM (LineageOS, crDroid, /e/OS, iodé)",
                  "Medium-high",
                  "High; device software is built by the community.",
                  "Monthly/weekly community patches",
                  "Medium-high; banking and VoLTE issues."
                ],
                [
                  "GrapheneOS or CalyxOS",
                  "Medium",
                  "Very high; security hardening focused.",
                  "Regular and fast",
                  "Medium; Pixel hardware and some app incompatibilities."
                ],
                [
                  "GSI (Generic System Image)",
                  "Medium-high",
                  "Medium-high; device-specific driver support is limited.",
                  "Depends on the GSI project",
                  "High; camera, VoLTE, sensors, and bootloop risk."
                ],
                [
                  "Root (Magisk / KernelSU / APatch)",
                  "High",
                  "Optional; maximum control.",
                  "Depends on ROM and modules",
                  "High; Play Integrity, OTA, and security risk."
                ]
              ]
            }
          },
          {
            "type": "list",
            "items": [
              {
                "tr": "Bootloader (önyükleyici): Telefon açılırken çalışan ilk küçük yazılımdır; işletim sistemini yükler ve imza doğrulaması yapar.",
                "en": "Bootloader: The first small program that runs when the phone powers on; it loads the operating system and verifies signatures."
              },
              {
                "tr": "Fastboot: Bilgisayardan önyükleyiciyle konuşan protokol ve araçtır; ROM, recovery ve boot imajları buradan yazılır.",
                "en": "Fastboot: The protocol and tool that talk to the bootloader from a computer; ROMs, recoveries, and boot images are flashed through it."
              },
              {
                "tr": "Recovery: Stok kurtarma menüsünün yerine geçen TWRP gibi özel kurtarma, yedek, zip yükleme ve veri biçimlendirme sağlar.",
                "en": "Recovery: A custom recovery such as TWRP replaces the stock recovery menu and provides backup, zip flashing, and data formatting."
              },
              {
                "tr": "A/B slot: Güncellemelerde yedek olarak kullanılan iki sistem bölümüdür; yanlış slot bootloop yapabilir.",
                "en": "A/B slot: The two system slots used for update rollback; flashing the wrong slot can cause a bootloop."
              },
              {
                "tr": "Project Treble ve GSI: Android 8'den itibaren sistem ile üretici sürücülerini ayıran mimari ve bu sayede üretilen genel sistem imajıdır.",
                "en": "Project Treble and GSI: The architecture since Android 8 that separates the system from vendor drivers, and the generic system image built on it."
              },
              {
                "tr": "Play Integrity: Google'ın uygulamalara cihazın yazılım bütünlüğünü doğrulama servisidir; kilidi açılmış veya root'lu cihazları bazı uygulamalar reddeder.",
                "en": "Play Integrity: Google's service that lets apps verify device software integrity; some apps reject unlocked or rooted devices."
              }
            ]
          },
          {
            "type": "callout",
            "tone": "tip",
            "title": {
              "tr": "Önce düşük riskli adımları deneyin",
              "en": "Try the low-risk steps first"
            },
            "text": {
              "tr": "Henüz hazır değilseniz Google hesabınızdaki reklam kimliğini sıfırlayın, konum geçmişini kapatın, F-Droid ve Aurora Store'u deneyin, gereksiz Google uygulamalarını devre dışı bırakın. Bu adımlar size özel ROM'un getireceği zorlukları ve gerçekten ihtiyacınız olup olmadığını gösterir.",
              "en": "If you are not ready yet, reset your advertising ID, turn off location history, try F-Droid and Aurora Store, and disable unneeded Google apps. These steps teach you the friction a custom ROM will bring and whether you actually need one."
            }
          }
        ]
      },
      {
        "id": "backup-and-prepare",
        "icon": "archive",
        "title": {
          "tr": "Yedekleme ve geçiş hazırlığı: silinecek her şeyi kurtarın",
          "en": "Backup and migration prep: save everything that will be erased"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "Önyükleyici kilidini açmak ve veri bölümünü biçimlendirmek cihazdaki her şeyi siler. En sık yaşanan kayıp fotoğraflar değil, iki adımlı doğrulama uygulamasının tohumları, Signal yedekleri, WhatsApp sohbetleri, eSIM profili ve bankacılık uygulamalarının cihaz bağlı cihaz kayıtlarıdır. Bu yüzden yedekleme adımını kurulumdan önce eksiksiz tamamlayın; kurtarma anahtarlarınızı farklı bir cihazda veya kâğıtta saklayın.",
              "en": "Unlocking the bootloader and formatting the data partition erases everything on the device. The most common losses are not photos but two-factor authenticator seeds, Signal backups, WhatsApp chats, the eSIM profile, and device-bound registrations in banking apps. Complete the backup step fully before installation; keep recovery keys on another device or on paper."
            }
          },
          {
            "type": "checklist",
            "items": [
              {
                "tr": "Google hesabındaki kişileri, takvimi ve notları dışa aktarın; başka bir hesap veya yerel dosya olarak saklayın.",
                "en": "Export contacts, calendar, and notes from your Google account; store them in another account or as local files."
              },
              {
                "tr": "Kimlik doğrulayıcı uygulamanızın hesap aktarımı veya yedekleme özelliğini kullanın; yoksa her hesap için yedek kodları ve alternatif giriş yöntemini hazırlayın.",
                "en": "Use your authenticator app's account transfer or backup feature; if it has none, prepare recovery codes and an alternative sign-in method for every account."
              },
              {
                "tr": "Signal'in şifreli yedeğini alın ve yedek parolasını güvenli bir yere kaydedin; WhatsApp'ı sohbet aktarımıyla başka cihaza taşıyın.",
                "en": "Create a Signal encrypted backup and save its passphrase somewhere safe; move WhatsApp chats to another device with its transfer tool."
              },
              {
                "tr": "Fotoğraf, video, belge ve indirilenleri bilgisayara veya harici diske kopyalayın; bulut yedeğini çevrimdışı olarak da doğrulayın.",
                "en": "Copy photos, videos, documents, and downloads to a computer or external drive; verify that the cloud backup is also available offline."
              },
              {
                "tr": "Operatörünüzden eSIM QR kodunu veya etkinleştirme bilgilerini tekrar alın; fiziksel SIM varsa pin kodunu hatırlayın.",
                "en": "Ask your operator for the eSIM QR code or activation details again; if you use a physical SIM, remember its PIN."
              },
              {
                "tr": "Kullandığınız uygulamaların listesini çıkarın ve hangi hesaplara hangi e-posta ile giriş yaptığınızı not edin.",
                "en": "Make a list of your apps and note which email address is tied to each account."
              },
              {
                "tr": "Cihazdaki şifreleri ve oturumları düşünün: yeni cihazda yeniden giriş yapmanız gerekecek her uygulama için kurtarma yolunuz olsun.",
                "en": "Think about passwords and sessions: have a recovery path for every app you will need to sign in to again on the new setup."
              }
            ]
          },
          {
            "type": "code",
            "label": {
              "tr": "Paylaşılan depolamayı ve uygulama listesini yedekleme",
              "en": "Back up shared storage and the app list"
            },
            "text": "# Verify the connected device and its Android version\nadb devices\nadb shell getprop ro.build.version.release\n\n# Copy shared storage (photos, downloads, documents) to a local backup folder\nmkdir -p ~/phone-backup/sdcard\nadb pull /sdcard/ ~/phone-backup/sdcard/\n\n# Save the installed package list so you can reinstall the same apps later\nadb shell pm list packages > ~/phone-backup/packages.txt",
            "note": {
              "tr": "`adb pull` yalnızca paylaşılan depolamayı kopyalar; uygulama verilerini, şifreli depolamayı ve iki adımlı doğrulayıcıyı yedeklemez. Bunlar için uygulamanın kendi dışa aktarma aracını kullanın.",
              "en": "`adb pull` copies shared storage only; it does not back up app data, encrypted storage, or two-factor authenticators. Use each app's own export tool for those."
            }
          },
          {
            "type": "callout",
            "tone": "warn",
            "title": {
              "tr": "IMEI ve kalıcı bölüm yedeği konusunda dikkatli olun",
              "en": "Be careful with IMEI and persistent partition backups"
            },
            "text": {
              "tr": "TWRP içindeki EFS, modem veya kalıcı bölüm yedekleri yanlış cihaza geri yüklenirse şebeke ve IMEI sorunlarına yol açabilir. Bu yedekleri yalnızca aynı cihazda, aynı firmware sürümünde ve gerçekten ihtiyaç duyduğunuzda kullanın; yedeği bilgisayarda şifreli bir klasörde saklayın. IMEI değiştirmek birçok ülkede yasal kısıtlamalara tabidir.",
              "en": "EFS, modem, or persistent partition backups from TWRP can cause network and IMEI problems if restored to the wrong device. Restore them only on the same device, with the same firmware version, and only when truly needed; keep the backup in an encrypted folder on your computer. Changing IMEI is subject to legal restrictions in many countries."
            }
          }
        ]
      },
      {
        "id": "bootloader-unlock",
        "icon": "key",
        "title": {
          "tr": "Önyükleyici kilidini açmak: marka politikaları ve adımlar",
          "en": "Unlocking the bootloader: vendor policies and steps"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "Önyükleyici kilidi açılmadan özel ROM, TWRP veya GSI yüklenemez. Ancak her üretici aynı kolaylığı sunmaz: Google Pixel ve Fairphone geliştirici dostudur; Xiaomi hesap ve bekleme süresi ister; Samsung'da Knox sayacı tetiklenir ve ABD Snapdragon modellerinde kilit çoğu zaman açılamaz. Aşağıdaki tablo genel eğilimi özetler, kesin adımlar için mutlaka cihazınızın modeline özel resmî talimatı okuyun.",
              "en": "No custom ROM, TWRP, or GSI can be installed until the bootloader is unlocked. But vendors do not offer the same ease: Google Pixel and Fairphone are developer-friendly; Xiaomi requires an account and a waiting period; on Samsung the Knox counter trips and US Snapdragon models often cannot be unlocked at all. The table summarizes the general pattern; always read the official model-specific instructions for exact steps."
            }
          },
          {
            "type": "table",
            "headers": {
              "tr": [
                "Marka / aile",
                "Kilit açma durumu",
                "Dikkat edilecekler"
              ],
              "en": [
                "Brand / family",
                "Unlock status",
                "Things to watch"
              ]
            },
            "rows": {
              "tr": [
                [
                  "Google Pixel",
                  "Resmî olarak kolay: Geliştirici seçenekleri → OEM kilit açma → `fastboot flashing unlock`.",
                  "Veri silinir; yeniden kilitlemek için stok imaj veya GrapheneOS gerekir."
                ],
                [
                  "Fairphone",
                  "Resmî desteklenir; web sitesinde adım adım kılavuz vardır.",
                  "Garanti koşullarını kontrol edin; cihaza özel kod kullanın."
                ],
                [
                  "Xiaomi / Redmi / Poco",
                  "Mi Unlock hesabı, SIM doğrulaması ve bekleme süresi gerekir; Çin/Global kuralları değişir.",
                  "HyperOS sürümleri ve bekleme süresi sık değişir; resmî başvuru sayfasını izleyin."
                ],
                [
                  "Samsung",
                  "Bazı Exynos/uluslararası modellerde `OEM unlock` vardır; ABD Snapdragon ve operatörlü modellerde çoğunlukla kilitlidir.",
                  "Knox sayacı 0x1 olur; Samsung Pay, Secure Folder ve bazı bankacılık uygulamaları çalışmaz."
                ],
                [
                  "OnePlus / Nothing / Motorola",
                  "Modele göre değişir; resmî web aracı veya `fastboot oem unlock` olabilir.",
                  "Operatör kilidi ayrı olabilir; unlock kodu bazen bölgeye göre sınırlıdır."
                ],
                [
                  "Huawei / Honor",
                  "Birçok modelde resmî kilit açma kapalıdır.",
                  "Zorlama yöntemler risklidir ve güncellemelerle kapanabilir; özel ROM desteği çok sınırlıdır."
                ]
              ],
              "en": [
                [
                  "Google Pixel",
                  "Officially easy: Developer options → OEM unlocking → `fastboot flashing unlock`.",
                  "Data is wiped; relocking needs the stock image or GrapheneOS."
                ],
                [
                  "Fairphone",
                  "Officially supported; the website provides a step-by-step guide.",
                  "Check warranty terms; use the device-specific code."
                ],
                [
                  "Xiaomi / Redmi / Poco",
                  "Requires a Mi Unlock account, SIM verification, and a waiting period; China/Global rules differ.",
                  "HyperOS versions and waiting times change often; follow the official application page."
                ],
                [
                  "Samsung",
                  "Some Exynos/international models expose `OEM unlock`; US Snapdragon and carrier models are usually locked.",
                  "The Knox counter becomes 0x1; Samsung Pay, Secure Folder, and some banking apps stop working."
                ],
                [
                  "OnePlus / Nothing / Motorola",
                  "Varies by model; may use an official web tool or `fastboot oem unlock`.",
                  "A carrier lock may be separate; unlock codes are sometimes region-limited."
                ],
                [
                  "Huawei / Honor",
                  "Official unlocking is closed on many models.",
                  "Forced methods are risky and can break with updates; custom ROM support is very limited."
                ]
              ]
            }
          },
          {
            "type": "code",
            "label": {
              "tr": "Pixel ve fastboot destekli cihazlarda genel kilit açma akışı",
              "en": "Generic unlock flow on Pixel and fastboot-capable devices"
            },
            "text": "# 1) Enable Developer options: tap the build number seven times\n# 2) Turn on OEM unlocking and USB debugging in Developer options\n\n# Confirm the computer sees the phone and the bootloader is reachable\nadb devices\nadb reboot bootloader\nfastboot devices\n\n# Read the exact product codename and current slot before flashing anything\nfastboot getvar product\nfastboot getvar current-slot\n\n# Unlock the bootloader (this wipes user data; confirm on the phone screen)\nfastboot flashing unlock\n\n# On some older devices the equivalent command is:\nfastboot oem unlock",
            "note": {
              "tr": "Ekranda silme onayı istenir. `flashing unlock_critical` komutunu yalnızca cihazın kılavuzu açıkça istiyorsa kullanın. Xiaomi'de bu adımlar Mi Unlock aracı ve bekleme süresiyle yapılır; Samsung'da Odin ile stok firmware yükleme akışı farklıdır.",
              "en": "The phone asks you to confirm the wipe on screen. Use `flashing unlock_critical` only when your device guide explicitly calls for it. On Xiaomi this process uses the Mi Unlock tool and a waiting period; on Samsung the Odin stock firmware flow is different."
            }
          },
          {
            "type": "callout",
            "tone": "warn",
            "title": {
              "tr": "Kilidi rastgele geri kapatmayın",
              "en": "Do not relock the bootloader casually"
            },
            "text": {
              "tr": "Özel ROM veya GSI yüklüyken `fastboot flashing lock` komutunu çalıştırmak, imza doğrulaması başarısız olduğu için cihazı açılmaz hâle getirebilir. Yeniden kilitleme yalnızca stok imaj yüklüyken veya GrapheneOS gibi kendi imzasıyla yeniden kilitlenmeyi destekleyen bir sistemde yapılmalıdır. Kilidi açık bırakmak da doğrulamalı önyüklemeyi zayıflatır; fiziksel erişimi olan biri cihaza yazılım yükleyebilir.",
              "en": "Running `fastboot flashing lock` while a custom ROM or GSI is installed can leave the phone unbootable because signature verification fails. Relock only with the stock image installed, or on a system such as GrapheneOS that explicitly supports relocking with its own signature. Leaving the bootloader unlocked also weakens verified boot; someone with physical access can flash software."
            }
          }
        ]
      },
      {
        "id": "adb-fastboot-tools",
        "icon": "terminal",
        "title": {
          "tr": "Araç çantası: ADB, fastboot, sürücüler ve güvenli komutlar",
          "en": "Toolbox: ADB, fastboot, drivers, and safe commands"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "Android platform-tools içindeki `adb` ve `fastboot`, cihazla bilgisayar arasındaki tüm işlemlerin temelidir. Linux'ta dağıtımın paket yöneticisinden kurulabilir veya Google'ın resmî platform-tools arşivi indirilebilir. Windows'ta üreticinin USB sürücüsü ve platform-tools gerekir; macOS'ta Homebrew ya da resmî arşiv yeterlidir. Linux'ta cihaz `no permissions` veya `unauthorized` görünüyorsa udev kurallarını ekleyip kullanıcıyı `plugdev` grubuna alın.",
              "en": "`adb` and `fastboot` from the Android platform-tools are the foundation of every computer-to-phone operation. On Linux they can be installed from your distribution's package manager or by downloading Google's official platform-tools archive. Windows needs the vendor USB driver plus platform-tools; macOS can use Homebrew or the official archive. On Linux, if the device shows `no permissions` or `unauthorized`, add udev rules and put your user in the `plugdev` group."
            }
          },
          {
            "type": "code",
            "label": {
              "tr": "Araç kurulumu ve bağlantı doğrulaması",
              "en": "Install the tools and verify the connection"
            },
            "text": "# Debian / Ubuntu / Linux Mint\nsudo apt install android-tools-adb android-tools-fastboot\n\n# Fedora\n# sudo dnf install android-tools\n\n# Arch Linux\n# sudo pacman -S android-tools\n\n# Verify the tools\nadb version\nfastboot --version\n\n# Start the ADB daemon and authorize this computer on the phone screen\nadb start-server\nadb devices\n\n# Reboot into the bootloader and confirm fastboot sees the device\nadb reboot bootloader\nfastboot devices",
            "note": {
              "tr": "Telefon ekranında “Bu bilgisayara güvenilsin mi?” sorusunu onaylayın. `fastboot devices` boş dönüyorsa kabloyu, USB portunu, sürücüyü ve udev kurallarını kontrol edin. Şarj kablosu değil, veri kablosu kullanın.",
              "en": "Confirm the “Allow USB debugging?” prompt on the phone. If `fastboot devices` returns nothing, check the cable, USB port, driver, and udev rules. Use a data cable, not a charge-only cable."
            }
          },
          {
            "type": "table",
            "headers": {
              "tr": [
                "Komut",
                "Ne yapar?",
                "Ne zaman kullanılır?"
              ],
              "en": [
                "Command",
                "What it does",
                "When to use it"
              ]
            },
            "rows": {
              "tr": [
                [
                  "`adb shell getprop ro.product.device`",
                  "Cihazın gerçek kod adını yazdırır.",
                  "ROM indirmeden önce model doğrulamak için."
                ],
                [
                  "`fastboot getvar all`",
                  "Önyükleyici değişkenlerini ve bölümleri listeler.",
                  "Slot, ürün adı ve kilit durumunu görmek için."
                ],
                [
                  "`fastboot boot recovery.img`",
                  "İmajı kalıcı yazmadan geçici olarak önyükler.",
                  "TWRP'yi denemek veya brick önlemek için."
                ],
                [
                  "`fastboot flash boot boot.img`",
                  "Belirtilen bölüme imaj yazar.",
                  "Yalnızca cihaz kılavuzundaki bölüm adıyla."
                ],
                [
                  "`fastboot -w`",
                  "Kullanıcı verisini siler ve biçimlendirir.",
                  "ROM/GSI sonrası temiz kurulum için."
                ],
                [
                  "`fastboot --set-active=_a`",
                  "Aktif slotu değiştirir.",
                  "A/B cihazda bootloop sonrası diğer slotu denemek için."
                ],
                [
                  "`fastboot reboot`",
                  "Cihazı normal başlatır.",
                  "İşlem bittikten sonra."
                ]
              ],
              "en": [
                [
                  "`adb shell getprop ro.product.device`",
                  "Prints the real device codename.",
                  "To verify the model before downloading a ROM."
                ],
                [
                  "`fastboot getvar all`",
                  "Lists bootloader variables and partitions.",
                  "To inspect the slot, product name, and lock state."
                ],
                [
                  "`fastboot boot recovery.img`",
                  "Boots an image temporarily without flashing it.",
                  "To test TWRP or avoid a brick."
                ],
                [
                  "`fastboot flash boot boot.img`",
                  "Writes an image to the named partition.",
                  "Only with the partition name from your device guide."
                ],
                [
                  "`fastboot -w`",
                  "Wipes and formats user data.",
                  "For a clean install after a ROM/GSI."
                ],
                [
                  "`fastboot --set-active=_a`",
                  "Switches the active slot.",
                  "To try the other slot after a bootloop on A/B devices."
                ],
                [
                  "`fastboot reboot`",
                  "Reboots the phone normally.",
                  "After the work is done."
                ]
              ]
            }
          },
          {
            "type": "code",
            "label": {
              "tr": "İndirilen dosyaların bütünlüğünü doğrulama",
              "en": "Verify the integrity of downloaded files"
            },
            "text": "# Check hashes against the official download page before flashing\nsha256sum lineage-*.zip recovery.img\n\n# Show partition names and sizes for reference\nfastboot getvar partition-size:boot\nfastboot getvar partition-size:system",
            "note": {
              "tr": "Doğrulama toplamı eşleşmiyorsa dosyayı silin ve yeniden indirin. Bozuk ROM, bootloop ve veri kaybının en yaygın nedenlerinden biridir.",
              "en": "If a checksum does not match, delete the file and download it again. A corrupted ROM is one of the most common causes of bootloops and data loss."
            }
          }
        ]
      },
      {
        "id": "twrp-recovery",
        "icon": "hard-drive",
        "title": {
          "tr": "TWRP ve özel kurtarma: yedek, zip yükleme ve sınırları",
          "en": "TWRP and custom recovery: backups, zip flashing, and limits"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "Kurtarma (recovery) bölümü, telefon açılmadığında veya yeni bir sistem yüklemek istediğinizde devreye giren küçük bir ortamdır. Stok kurtarma yalnızca üreticinin imzalı güncellemelerini kabul eder; TWRP, OrangeFox veya Lineage Recovery gibi özel kurtarmalar ise zip paketleri yükleyebilir, bölüm yedekleri alabilir, dosya yönetimi yapabilir ve veri bölümünü biçimlendirebilir. Ancak özel kurtarma sihirli bir kurtarıcı değildir: yanlış cihaz için derlenmiş imaj ya da uyumsuz yedek, sorunu büyütebilir.",
              "en": "The recovery partition is a small environment that starts when the phone will not boot or when you want to install a new system. Stock recovery accepts only vendor-signed updates; custom recoveries such as TWRP, OrangeFox, or Lineage Recovery can flash zip packages, create partition backups, manage files, and format the data partition. A custom recovery is not a magic rescue tool, though: an image built for the wrong device or an incompatible backup can make things worse."
            }
          },
          {
            "type": "p",
            "text": {
              "tr": "Modern cihazlarda kurtarma mimarisi değişti: A/B slotlu telefonlarda ayrı bir `recovery` bölümü olmayabilir ve kurtarma çekirdeğin içinde gelir; bazı cihazlarda `init_boot` veya `vendor_boot` imajları vardır. TWRP'yi kalıcı olarak `boot` bölümüne yazmak, telefonun hiç açılmamasına yol açabilir. Önce `fastboot boot twrp.img` ile geçici olarak önyükleyin, cihazın resmî forumundaki veya wiki'sindeki bölüm adlarını doğrulayın; TWRP resmî olarak desteklenmiyorsa OrangeFox veya LineageOS'un kendi kurtarmasını tercih edin.",
              "en": "Recovery architecture has changed on modern devices: A/B slot phones may not have a separate `recovery` partition, with recovery living inside the boot image, and some devices ship `init_boot` or `vendor_boot` images. Permanently flashing TWRP to the `boot` partition can stop the phone from booting at all. First boot it temporarily with `fastboot boot twrp.img`, verify the partition names in the device's official forum or wiki, and prefer OrangeFox or LineageOS's own recovery when TWRP is not officially supported."
            }
          },
          {
            "type": "code",
            "label": {
              "tr": "TWRP'yi geçici önyükleme ve gerekirse kalıcı yazma",
              "en": "Boot TWRP temporarily and flash permanently only if required"
            },
            "text": "# Test TWRP without overwriting any partition\nfastboot boot twrp.img\n\n# If your device guide confirms a separate recovery partition, flash it\n# fastboot flash recovery twrp.img\n\n# Reboot into recovery with ADB once TWRP is running\nadb devices\nadb reboot recovery\n\n# Example backup command from TWRP shell (run only after checking mount points)\nadb shell twrp backup boot system data",
            "note": {
              "tr": "`fastboot boot` geçici önyükleme yapar ve yeniden başlatınca kaybolur. Kalıcı yazma komutunu cihazınızın bölüm adı `recovery` ise kullanın; A/B cihazlarda genellikle `boot` veya `vendor_boot` içindeki kurtarma imajının talimatına uyulur.",
              "en": "`fastboot boot` boots temporarily and disappears after a restart. Use the permanent flash command only when your device's partition is named `recovery`; A/B devices usually require following the instructions for the recovery image inside `boot` or `vendor_boot`."
            }
          },
          {
            "type": "table",
            "headers": {
              "tr": [
                "TWRP ne yapar?",
                "Sınırları ve riskleri"
              ],
              "en": [
                "What TWRP does",
                "Limits and risks"
              ]
            },
            "rows": {
              "tr": [
                [
                  "Boot, system, data, vendor gibi bölümlerin yedeğini alır.",
                  "Yedeği geri yüklerken bölüm boyutları, slot ve şifreleme uyuşmazsa bootloop olur."
                ],
                [
                  "Özel ROM, GApps, microG veya kök paketlerini zip olarak yükler.",
                  "Yanlış mimari veya yanlış Android sürümü için derlenmiş zip sistemi bozar."
                ],
                [
                  "Dosya yöneticisi, terminal ve log görüntüleme sağlar.",
                  "Şifreli veri bölümü PIN/desen olmadan açılmaz; bazı cihazlarda şifre çözme desteklenmez."
                ],
                [
                  "Dalvik/ART önbelleğini temizler ve veri biçimlendirir.",
                  "Yanlış advanced wipe işlemi IMEI, modem veya kalıcı veriyi silebilir."
                ]
              ],
              "en": [
                [
                  "Creates backups of partitions such as boot, system, data, and vendor.",
                  "Restoring across different partition sizes, slots, or encryption fails into a bootloop."
                ],
                [
                  "Flashes zip packages for custom ROMs, GApps, microG, or root.",
                  "A zip built for the wrong architecture or Android version corrupts the system."
                ],
                [
                  "Provides a file manager, terminal, and log viewer.",
                  "The encrypted data partition does not open without the PIN/pattern; decryption is unsupported on some devices."
                ],
                [
                  "Wipes Dalvik/ART cache and formats data.",
                  "The wrong advanced wipe can erase IMEI, modem, or persistent data."
                ]
              ]
            }
          },
          {
            "type": "callout",
            "tone": "warn",
            "title": {
              "tr": "Yedeğinizi test edin",
              "en": "Test your backup"
            },
            "text": {
              "tr": "Aldığınız TWRP yedeğini hiç geri yükleme yapmadan kullanılamaz sayın. Mümkünse yedeği bilgisayara kopyalayın, dosya boyutunu ve MD5/SHA256 değerini not edin. Geri yükleme yapacaksanız ROM'u ilk kurduktan hemen sonra, aynı TWRP sürümüyle ve aynı slot üzerinde deneyin; farklı bir ROM üzerine eski `data` yedeği geri yüklemek uygulama çökmelerine yol açar.",
              "en": "Treat a TWRP backup as unverified until you restore it once. If possible copy it to a computer, record the file size and MD5/SHA256 hash, and test a restore right after installing the ROM with the same TWRP version and slot; restoring an old `data` backup over a different ROM causes app crashes."
            }
          }
        ]
      },
      {
        "id": "custom-roms",
        "icon": "package",
        "title": {
          "tr": "Özel ROM aileleri: LineageOS, GrapheneOS, CalyxOS, /e/OS ve diğerleri",
          "en": "Custom ROM families: LineageOS, GrapheneOS, CalyxOS, /e/OS, and others"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "Özel ROM, üreticinin Android sürümü yerine topluluk veya vakıf tarafından derlenen bir işletim sistemidir. Her ROM'un amacı farklıdır: bazıları eski cihazlara yeni Android getirir, bazıları Google servislerini hiç istemez, bazıları ise güvenlik sertleştirmesini öne koyar. ROM seçerken yalnızca özellik listesine değil, son güncelleme tarihine, güvenlik yaması düzenine, maintainerın etkinliğine ve imza doğrulama talimatlarına bakın.",
              "en": "A custom ROM is an operating system built by a community or foundation instead of the device vendor's Android. ROMs have different goals: some bring a newer Android to older phones, some avoid Google services entirely, and some prioritize security hardening. When choosing, look not only at the feature list but also at the last update date, security patch cadence, maintainer activity, and signature verification instructions."
            }
          },
          {
            "type": "table",
            "headers": {
              "tr": [
                "ROM / proje",
                "Odak noktası",
                "Cihaz desteği",
                "Neye dikkat?"
              ],
              "en": [
                "ROM / project",
                "Focus",
                "Device support",
                "What to watch"
              ]
            },
            "rows": {
              "tr": [
                [
                  "LineageOS",
                  "Açık kaynak, sade Android; birçok cihazda resmî destek.",
                  "Geniş; wiki'deki resmî model listesine bakın.",
                  "GApps dahil değildir; microG veya sandboxed Play ayrıca eklenir. Bazı cihazlarda haftalık, bazılarında aylık derleme."
                ],
                [
                  "GrapheneOS",
                  "Güvenlik ve gizlilik sertleştirmesi; sandboxed Play Services.",
                  "Resmî olarak yalnızca desteklenen Google Pixel modelleri.",
                  "Banka uygulamalarında genellikle iyi uyum; önyükleyici yeniden kilitlenebilir. Pixel dışı cihazlara resmî kurulum yoktur."
                ],
                [
                  "CalyxOS",
                  "Gizlilik odaklı, microG veya istemci seçenekleriyle kullanım kolaylığı.",
                  "Pixel ve sınırlı sayıda Fairphone gibi cihazlar.",
                  "Cihaz listesi ve destek durumu zamanla değişir; kurulum öncesi doğrulayın."
                ],
                [
                  "/e/OS ve iodéOS",
                  "Google'dan arındırılmış, hazır uygulama mağazası ve bulut hizmeti olan sistemler.",
                  "Mağazadan satılan cihazlar ve bazı topluluk portları.",
                  "Kapalı bileşenler ve abonelik politikaları projeye göre değişir; kendi bulut sunucunuza güvenip güvenmeyeceğinizi değerlendirin."
                ],
                [
                  "crDroid, RisingOS, Evolution X",
                  "Özelleştirme ve ek özellikler.",
                  "Cihaza özel topluluk derlemeleri.",
                  "Güncelleme sıklığı ve maintainer güvenilirliği değişkendir; günlük cihazda temkinli olun."
                ]
              ],
              "en": [
                [
                  "LineageOS",
                  "Open-source, clean Android; official support on many devices.",
                  "Broad; check the official model list in the wiki.",
                  "GApps are not included; add microG or sandboxed Play separately. Some devices get weekly builds, others monthly."
                ],
                [
                  "GrapheneOS",
                  "Security and privacy hardening; sandboxed Play Services.",
                  "Officially only supported Google Pixel models.",
                  "Usually good banking-app compatibility; the bootloader can be relocked. No official install on non-Pixel devices."
                ],
                [
                  "CalyxOS",
                  "Privacy-focused, ease of use with microG or app options.",
                  "Pixel and a limited set of devices such as Fairphone.",
                  "The device list and support status change; verify before installing."
                ],
                [
                  "/e/OS and iodéOS",
                  "De-Googled systems with a ready app store and cloud service.",
                  "Devices sold in their stores and some community ports.",
                  "Closed components and subscription policies vary; evaluate whether you trust the project's cloud."
                ],
                [
                  "crDroid, RisingOS, Evolution X",
                  "Customisation and extra features.",
                  "Device-specific community builds.",
                  "Update frequency and maintainer reliability vary; be cautious on a daily driver."
                ]
              ]
            }
          },
          {
            "type": "p",
            "text": {
              "tr": "GrapheneOS, Pixel'in donanım güvenlik özelliklerini (Titan M, güvenli önyükleme, donanım destekli anahtar deposu) kullanacak şekilde tasarlanır; bu yüzden başka markada aynı deneyimi vermez. LineageOS ise geniş cihaz yelpazesi ve sade yapısıyla eski telefonları canlandırmak için güçlü bir seçenektir; ancak güvenlik yamaları cihaz maintainerına ve vendor blob'larına bağlıdır. Google Play Services'i hiç istemiyorsanız sandboxed Play Services (GrapheneOS), microG veya hiç Play olmadan F-Droid/Aurora/Obtainium kullanabilirsiniz. Uygulama uyumluluğu ile gizlilik arasında seçim yapmak zorunda kalacağınız noktalar olacaktır.",
              "en": "GrapheneOS is designed to use Pixel hardware security features (Titan M, secure boot, hardware-backed keystore), so it does not deliver the same experience on another brand. LineageOS, with its wide device range and clean structure, is a strong option for reviving older phones; however, security patches depend on the device maintainer and vendor blobs. If you do not want Google Play Services at all, you can use sandboxed Play Services (GrapheneOS), microG, or no Play at all with F-Droid/Aurora/Obtainium. Expect points where you must trade app compatibility against privacy."
            }
          },
          {
            "type": "callout",
            "tone": "info",
            "title": {
              "tr": "Resmî olmayan derlemelerden kaçının",
              "en": "Avoid unofficial builds without a trust reason"
            },
            "text": {
              "tr": "İnternette “en hızlı ROM” diye paylaşılan kapalı kaynak derlemeler, içine eklenmiş zararlı yazılım, reklam kimliği veya gizli erişim içerebilir. Yalnızca projenin resmî sitesinde veya tanınmış topluluk deposunda yayınlanan, imzası ve SHA-256 değeri doğrulanabilen derlemeleri kullanın. Telefonunuzu bankacılık veya iş için kullanıyorsanız kaynağı belirsiz ROM'lardan uzak durun.",
              "en": "Closed-source builds shared online as “the fastest ROM” can contain added malware, advertising IDs, or hidden access. Use only builds published on the project's official site or a reputable community repository, with a verifiable signature and SHA-256 hash. If you use the phone for banking or work, stay away from ROMs with unknown provenance."
            }
          }
        ]
      },
      {
        "id": "gsi-roms",
        "icon": "layers",
        "title": {
          "tr": "GSI (Generic System Image) rehberi: Project Treble'in gücü ve sınırları",
          "en": "GSI (Generic System Image) guide: the power and limits of Project Treble"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "GSI, belirli bir telefon modeli için değil, Project Treble uyumlu birçok cihazda çalışacak şekilde derlenmiş genel sistem imajıdır. Android 8'den itibaren sistem yazılımı ile üreticinin donanım sürücülerini içeren `vendor` bölümü ayrıldı; GSI yalnızca `system` tarafını değiştirir. Bu sayede resmî ROM desteği olmayan bir telefon veya tablet için bile yeni Android sürümü veya LineageOS tabanlı bir sistem deneyebilirsiniz. Ancak sürücüler eski kaldığı için kamera, VoLTE, parmak izi, NFC ve sensörler gibi donanıma bağlı özellikler eksik veya bozuk çalışabilir.",
              "en": "A GSI is a generic system image built to run on many Project Treble-compatible devices instead of one specific phone model. Since Android 8, system software has been separated from the `vendor` partition that holds the vendor's hardware drivers; a GSI replaces only the `system` side. This lets you try a newer Android version or a LineageOS-based system even on a phone or tablet without official ROM support. But because the drivers remain old, hardware-dependent features such as the camera, VoLTE, fingerprint, NFC, and sensors may be missing or broken."
            }
          },
          {
            "type": "table",
            "headers": {
              "tr": [
                "GSI türü / terim",
                "Anlamı"
              ],
              "en": [
                "GSI type / term",
                "Meaning"
              ]
            },
            "rows": {
              "tr": [
                [
                  "`arm64-ab` / `arm64-aonly`",
                  "64 bit ARM işlemci; `ab` A/B slotlu, `aonly` tek slotlu cihazlar içindir. Çoğu yeni cihaz `arm64-ab` kullanır."
                ],
                [
                  "`arm32` / `x86`",
                  "Daha eski 32 bit ARM veya Intel/AMD tabletler için nadir imajlar."
                ],
                [
                  "Dinamik bölümler",
                  "`super` içinde mantıksal `system`, `vendor`, `product` bölümleri vardır; fastbootd gerekir."
                ],
                [
                  "`vbmeta` doğrulaması",
                  "İmzasız GSI bazen `--disable-verity --disable-verification` ile vbmeta yazmayı gerektirir; bu güvenlik doğrulamasını kapatır."
                ],
                [
                  "GSI vs cihaza özel ROM",
                  "GSI hızlı deneme ve desteklenmeyen cihaz içindir; resmî ROM güncellemeleri ve donanım optimizasyonu daha iyidir."
                ]
              ],
              "en": [
                [
                  "`arm64-ab` / `arm64-aonly`",
                  "64-bit ARM CPU; `ab` is for A/B slot devices and `aonly` for single-slot devices. Most modern phones use `arm64-ab`."
                ],
                [
                  "`arm32` / `x86`",
                  "Rare images for older 32-bit ARM or Intel/AMD tablets."
                ],
                [
                  "Dynamic partitions",
                  "Logical `system`, `vendor`, and `product` partitions live inside `super`; fastbootd is required."
                ],
                [
                  "`vbmeta` verification",
                  "An unsigned GSI may require flashing vbmeta with `--disable-verity --disable-verification`; this turns off security verification."
                ],
                [
                  "GSI vs device-specific ROM",
                  "GSI is for quick testing and unsupported devices; official ROM updates and hardware optimisation are better."
                ]
              ]
            }
          },
          {
            "type": "code",
            "label": {
              "tr": "GSI uyumluluğunu telefondan kontrol etme",
              "en": "Check GSI compatibility from the phone"
            },
            "text": "# Read the properties that decide which GSI image you can use\nadb shell getprop ro.treble.enabled\nadb shell getprop ro.product.cpu.abi\nadb shell getprop ro.boot.slot_suffix\nadb shell getprop ro.build.version.release\nadb shell getprop ro.build.version.sdk\n\n# Check whether the device uses dynamic partitions\nadb shell ls -l /dev/block/by-name/ | grep -E \"super|system|vendor\"",
            "note": {
              "tr": "`ro.treble.enabled` değeri `true` değilse GSI çalışmaz. `arm64` + `_a`/`_b` çıktısı `arm64-ab`, boş slot çıktısı `arm64-aonly` demektir. Android sürümü GSI'nin hedef sürümüyle aynı veya daha düşük olmalıdır; vendor uyumluluğu için GSI yapımcısının notlarını okuyun.",
              "en": "If `ro.treble.enabled` is not `true`, GSI will not boot. `arm64` plus `_a`/`_b` means `arm64-ab`; an empty slot means `arm64-aonly`. The device's Android version should match or be lower than the GSI target; read the GSI builder's vendor compatibility notes."
            }
          },
          {
            "type": "code",
            "label": {
              "tr": "Dinamik bölümlü cihazda örnek GSI kurulumu",
              "en": "Example GSI installation on a dynamic-partition device"
            },
            "text": "# Reboot to bootloader, then switch to fastbootd for logical partitions\nadb reboot bootloader\nfastboot reboot fastboot\n\n# Confirm fastbootd is active (is-userspace should be yes)\nfastboot getvar is-userspace\n\n# Flash the GSI system image built for your device architecture\nfastboot flash system system-arm64-ab.img\n\n# Wipe user data (the first boot after a GSI requires a clean data partition)\nfastboot -w\n\n# Reboot and wait; the first boot can take several minutes\nfastboot reboot",
            "note": {
              "tr": "Bu komutlar yalnızca fastboot destekli ve bootloader kilidi açık cihazlar içindir. Samsung'ta Odin, MediaTek'te SP Flash Tool gerekir; bu araçlarda yanlış dosya seçmek cihazı tuğlalaştırabilir. Flash öncesi `fastboot getvar current-slot` ve `getvar product` çıktısını saklayın.",
              "en": "These commands are only for fastboot-capable devices with an unlocked bootloader. Samsung needs Odin and MediaTek needs SP Flash Tool; the wrong file in those tools can brick the phone. Save the output of `fastboot getvar current-slot` and `getvar product` before flashing."
            }
          },
          {
            "type": "callout",
            "tone": "warn",
            "title": {
              "tr": "GSI her cihazda günlük kullanıma uygun değildir",
              "en": "GSI is not daily-driver ready on every device"
            },
            "text": {
              "tr": "GSI yükledikten sonra en sık görülen sorunlar: açılışta bootloop, SIM yok, arama yapılamaması (VoLTE/IMS eksikliği), kamera çökmesi, ışık sensörü ve otomatik parlaklık çalışmaması, şarj hızı düşmesi ve bankacılık uygulamalarının reddetmesidir. Bu sorunlar telefon modeline göre değişir; bazıları `phh-treble` yamaları veya vendor fix zip'leriyle çözülür, bazıları çözülemez. Denemeden önce stok firmware ile geri dönüş yolunuzun hazır olduğundan emin olun.",
              "en": "The most common issues after installing a GSI are: a bootloop on first start, no SIM, calls not working (missing VoLTE/IMS), camera crashes, broken light sensor and auto-brightness, slow charging, and banking apps refusing to run. These vary by phone model; some are fixed with `phh-treble` patches or vendor fix zips, while others cannot be fixed. Make sure you have a stock-firmware rollback path before trying."
            }
          }
        ]
      },
      {
        "id": "compatible-phones",
        "icon": "filter",
        "title": {
          "tr": "Uyumlu telefonlar: hangi marka ve modeller gerçekten uygun?",
          "en": "Compatible phones: which brands and models actually fit?"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "“Hangi telefon özgürleştirmeye en uygun?” sorusunun cevabı tek bir marka değil, üç kritere bağlıdır: önyükleyici resmî olarak açılabiliyor mu, cihaz için güncel ve imzalı bir ROM/GSI var mı, ve donanım sürücüleri (vendor blob'ları) yeterince stabilize çalışıyor mu? Fiyatı veya popülerliği yüksek bir telefon bu üçlüyü sağlamıyorsa özgürleştirme deneyimi hüsran olabilir. Aşağıdaki tablo eğilimleri özetler; satın almadan veya kurulum yapmadan önce ilgili projenin resmî destek listesine bakın.",
              "en": "The answer to “which phone is best for freeing?” is not a single brand; it depends on three criteria: can the bootloader be unlocked officially, is there a current signed ROM/GSI for the device, and do the hardware drivers (vendor blobs) work stably enough? A popular or expensive phone that fails these three can make the experience miserable. The table below summarizes trends; before buying or installing, check the relevant project's official support list."
            }
          },
          {
            "type": "table",
            "headers": {
              "tr": [
                "Telefon ailesi",
                "Öne çıkan avantaj",
                "Başlıca risk / not"
              ],
              "en": [
                "Phone family",
                "Main advantage",
                "Main risk / note"
              ]
            },
            "rows": {
              "tr": [
                [
                  "Google Pixel (desteklenen modeller)",
                  "GrapheneOS, CalyxOS ve LineageOS için en olgun ekosistem; kolay resmî kilit açma.",
                  "Operatörlü modellerde OEM kilidi gri olabilir; mucize beklemeyin, doğrudan Google'dan veya kilitsiz alın. Donanım onarımı pahalıdır."
                ],
                [
                  "Fairphone (4/5/6 ve desteklenenler)",
                  "Onarılabilir tasarım, uzun garanti, resmî kilit açma ve CalyxOS/LineageOS desteği.",
                  "Türkiye'de satış ve servis sınırlıdır; performans amiral gemisi değildir."
                ],
                [
                  "Nothing / OnePlus",
                  "LineageOS ve bazı gizlilik projeleri topluluk desteği verir; amiral gemisi donanım.",
                  "Bölgeye/operatöre göre kilit kuralları değişir; OxygenOS/ColorOS birleşmesi sonrası ROM uyumu dikkat ister."
                ],
                [
                  "Xiaomi / Redmi / Poco",
                  "Türkiye'de yaygın, büyük topluluk, birçok cihaz için LineageOS ve GSI denemesi.",
                  "Mi Unlock hesabı ve bekleme süresi; Çin/Global firmware karışıklığı; anti-rollback koruması eski firmware yüklemeyi tuğlaya çevirebilir."
                ],
                [
                  "Samsung (Exynos ve uluslararası modeller)",
                  "Bazı modellerde LineageOS desteği ve geniş yedek parça ağı.",
                  "Knox sayacı kalıcı tetiklenir; Samsung Pay/Secure Folder çalışmaz; ABD Snapdragon modelleri çoğunlukla kilitlidir."
                ],
                [
                  "Motorola / Sony / Asus",
                  "Bazı modellerde resmî kilit açma ve sade Android tabanı.",
                  "Model bazında destek çok değişken; operatör kilidi ve güncelleme ömrü sınırlı olabilir."
                ],
                [
                  "Huawei / Honor",
                  "Donanım ve fiyat cazip olabilir.",
                  "Resmî önyükleyici kilidi çoğunlukla kapalı; ROM ve GSI desteği çok sınırlı. Günlük kullanımda yalnızca uygulama düzeyinde gizlilik önerilir."
                ],
                [
                  "MediaTek ve giriş seviyesi tabletler",
                  "Ucuz cihazlarda GSI denemesi mümkündür.",
                  "SP Flash Tool ve dağınık vendor dosyaları; yanlış preloader tuğlaya yol açar. Deneyim gerektirir."
                ],
                [
                  "iPhone",
                  "Gizlilik ayarları güçlüdür.",
                  "Özel ROM, TWRP veya GSI yoktur; bu rehberdeki yöntemler uygulanamaz."
                ]
              ],
              "en": [
                [
                  "Google Pixel (supported models)",
                  "The most mature ecosystem for GrapheneOS, CalyxOS, and LineageOS; easy official unlock.",
                  "Carrier models may have OEM unlocking greyed out; buy directly from Google or unlocked. Hardware repair is expensive."
                ],
                [
                  "Fairphone (4/5/6 and supported)",
                  "Repairable design, long warranty, official unlock, and CalyxOS/LineageOS support.",
                  "Limited sales and service in some countries; performance is not flagship level."
                ],
                [
                  "Nothing / OnePlus",
                  "Community support for LineageOS and some privacy projects; flagship hardware.",
                  "Lock rules vary by region/carrier; ROM compatibility needs care after the OxygenOS/ColorOS merge."
                ],
                [
                  "Xiaomi / Redmi / Poco",
                  "Widely available, large community, LineageOS and GSI attempts for many devices.",
                  "Mi Unlock account and waiting period; China/Global firmware confusion; anti-rollback protection can brick an older firmware flash."
                ],
                [
                  "Samsung (Exynos and international models)",
                  "LineageOS support on some models and a broad spare-parts network.",
                  "The Knox counter trips permanently; Samsung Pay/Secure Folder stop working; US Snapdragon models are usually locked."
                ],
                [
                  "Motorola / Sony / Asus",
                  "Official unlocking on some models and a clean Android base.",
                  "Support varies heavily by model; carrier locks and short update lives are common."
                ],
                [
                  "Huawei / Honor",
                  "Hardware and price can be attractive.",
                  "Official bootloader unlocking is mostly closed; ROM and GSI support is very limited. For daily use, only app-level privacy is realistic."
                ],
                [
                  "MediaTek and budget tablets",
                  "GSI testing is possible on cheap devices.",
                  "SP Flash Tool and scattered vendor files; the wrong preloader can brick the device. Requires experience."
                ],
                [
                  "iPhone",
                  "Privacy settings are strong.",
                  "No custom ROM, TWRP, or GSI; the methods in this guide do not apply."
                ]
              ]
            }
          },
          {
            "type": "checklist",
            "items": [
              {
                "tr": "LineageOS wiki'de cihazınızın kod adını arayın; son derleme tarihi son 3 ay içinde mi?",
                "en": "Search your device codename in the LineageOS wiki; was the last build within the last three months?"
              },
              {
                "tr": "GrapheneOS için yalnızca resmî desteklenen Pixel listesine bakın; “uyumlu” diyen üçüncü taraf sitelere güvenmeyin.",
                "en": "For GrapheneOS, check only the official supported Pixel list; do not trust third-party sites claiming compatibility."
              },
              {
                "tr": "Cihazın bootloader kilidinin operatör tarafından kapatılmadığını satın almadan önce satıcıya sorun.",
                "en": "Before buying, ask the seller whether the bootloader is carrier-locked."
              },
              {
                "tr": "ROM'un imza doğrulama talimatı ve kaynak kodu bağlantısı var mı? Yoksa o ROM'u günlük kullanmayın.",
                "en": "Does the ROM have signature verification instructions and a source code link? If not, do not use it as a daily driver."
              }
            ]
          },
          {
            "type": "callout",
            "tone": "warn",
            "title": {
              "tr": "Anti-rollback ve firmware sürümü",
              "en": "Anti-rollback and firmware version"
            },
            "text": {
              "tr": "Bazı Xiaomi ve Samsung cihazlarda önyükleyici, eski firmware sürümüne dönmeyi engelleyen bir anti-rollback sayacı tutar. Yanlışlıkla daha eski bir stok ROM yüklemek kalıcı tuğlaya yol açabilir. Özel ROM'a geçmeden önce mevcut firmware sürümünüzü not edin ve geri dönüş için aynı ya da daha yeni sürümü kullanın.",
              "en": "Some Xiaomi and Samsung devices keep an anti-rollback counter in the bootloader that blocks flashing older firmware. Flashing an older stock ROM by mistake can cause a permanent brick. Record your current firmware version before moving to a custom ROM and use the same or a newer version for rollback."
            }
          }
        ]
      },
      {
        "id": "install-steps",
        "icon": "download",
        "title": {
          "tr": "Kurulum adımları: LineageOS örneği ve GrapheneOS web yükleyicisi",
          "en": "Installation steps: a LineageOS example and the GrapheneOS web installer"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "Aşağıdaki akış, LineageOS'un resmî kurulum mantığını temsil eden bir örnektir; cihazınızın wiki sayfasındaki dosya adları, bölümler ve sıra farklı olabilir. GrapheneOS'ta ise en güvenilir yol tarayıcıdan çalışan resmî web yükleyicisini kullanmaktır: cihazı USB ile bağlarsınız, yükleyici imajları indirir, doğrular, yazar ve sonunda önyükleyiciyi yeniden kilitler. LineageOS'ta önyükleyiciyi yalnızca stok firmware'e döndüğünüzde yeniden kilitleyin.",
              "en": "The flow below is an example representing LineageOS's official installation logic; file names, partitions, and order may differ on your device's wiki page. For GrapheneOS, the most reliable route is the official browser-based web installer: connect the phone over USB, and the installer downloads, verifies, flashes the images, and relocks the bootloader at the end. On LineageOS, relock only after returning to stock firmware."
            }
          },
          {
            "type": "code",
            "label": {
              "tr": "LineageOS kurulum akışı (temsili örnek)",
              "en": "LineageOS installation flow (representative example)"
            },
            "text": "# 1) Download the ROM, recovery, and optional add-ons for your exact codename\n#    from the official LineageOS wiki page, then verify their checksums\nsha256sum lineage-*.zip recovery.img\n\n# 2) Boot to bootloader and flash the recovery image exactly as the wiki says\nadb reboot bootloader\nfastboot devices\nfastboot flash recovery recovery.img\n\n# 3) Boot into recovery, then format data (this erases all user data)\nfastboot reboot recovery\n# In recovery: Factory reset -> Format data/factory reset\n\n# 4) Sideload the ROM zip from the computer\nadb devices\nadb sideload lineage-*.zip\n\n# 5) Optional: sideload add-ons (for example MicroG or a camera addon)\n#    in the same recovery session, in the order the wiki specifies\n\n# 6) Reboot to system. First boot can take several minutes\nadb reboot",
            "note": {
              "tr": "A/B cihazlarda wiki genellikle `dtbo`, `boot` ve `vendor_boot` imajlarını ayrı ayrı yazdırır. Samsung gibi fastboot kullanmayan cihazlarda Odin, Xiaomi'de Mi Flash/Fastboot ROM akışı geçerlidir. Her komuttan önce cihazın resmî kılavuzundaki bölüm adını doğrulayın.",
              "en": "On A/B devices the wiki usually flashes `dtbo`, `boot`, and `vendor_boot` images separately. Devices without fastboot such as Samsung use Odin, and Xiaomi uses Mi Flash/Fastboot ROM flows. Verify the partition name in the device's official guide before every command."
            }
          },
          {
            "type": "checklist",
            "items": [
              {
                "tr": "GrapheneOS'ta web yükleyiciyi Chromium tabanlı bir tarayıcıda açın ve yalnızca `grapheneos.org` adresinden indirilen yükleyiciyi kullanın.",
                "en": "For GrapheneOS, open the web installer in a Chromium-based browser and use only the installer downloaded from `grapheneos.org`."
              },
              {
                "tr": "Kurulum sırasında USB kablosunu oynatmayın, bilgisayarı uyku moduna almayın ve pilin en az %50 olduğundan emin olun.",
                "en": "Do not move the USB cable during installation, do not let the computer sleep, and keep the battery above 50%."
              },
              {
                "tr": "İlk açılışta SIM takılı olmasın; kurulum tamamlanıp ağ ayarlarını kontrol edene kadar bekleyin.",
                "en": "Keep the SIM out during the first boot; wait until setup finishes and check network settings before inserting it."
              },
              {
                "tr": "Kurulumdan sonra ekran kilidi, şifreleme ve yedekleme ayarlarını hemen yapılandırın.",
                "en": "After installation, configure screen lock, encryption, and backups right away."
              }
            ]
          },
          {
            "type": "callout",
            "tone": "info",
            "title": {
              "tr": "GrapheneOS neden web yükleyici öneriyor?",
              "en": "Why does GrapheneOS recommend the web installer?"
            },
            "text": {
              "tr": "Web yükleyici, indirdiği her imajın imzasını ve hash'ini otomatik doğrular, cihazın tam modelini kontrol eder ve yanlış dosya yazma riskini azaltır. Komut satırından kurulum da mümkündür; ancak resmî adımları takip etmek ve yükleme sonrası imza doğrulamasını atlamamak şarttır. GrapheneOS dışındaki ROM'larda önyükleyici kilidini rastgele kapatmayın.",
              "en": "The web installer automatically verifies the signature and hash of every image it downloads, checks the exact device model, and reduces the risk of flashing the wrong file. Command-line installation is possible too, but following the official steps and never skipping post-install signature verification is essential. Do not casually relock the bootloader on ROMs other than GrapheneOS."
            }
          }
        ]
      },
      {
        "id": "post-install-and-apps",
        "icon": "sparkles",
        "title": {
          "tr": "Kurulum sonrası: uygulamalar, bankacılık, Play Integrity ve root",
          "en": "After installation: apps, banking, Play Integrity, and root"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "Özgürleştirilmiş bir telefonda ilk açılıştan sonra en önemli iş uygulama kaynaklarınızı kurmaktır. F-Droid özgür yazılımların imzalı deposudur; Aurora Store Google hesabı olmadan Play Store uygulamalarını indirir; Obtainium ise geliştiricilerin GitHub/GitLab sürümlerini doğrudan takip eder. Google servislerine ihtiyaç duyan uygulamalar için GrapheneOS'un sandboxed Play Services'i veya microG kullanılabilir. Her uygulamayı yalnızca güvendiğiniz kaynaktan yükleyin ve APK imzalarını doğrulamayı alışkanlık hâline getirin.",
              "en": "On a freed phone the most important task after first boot is setting up app sources. F-Droid is a signed repository of free software; Aurora Store downloads Play Store apps without a Google account; Obtainium follows developers' GitHub/GitLab releases directly. For apps that need Google services, use GrapheneOS's sandboxed Play Services or microG. Install every app only from a source you trust and make APK signature verification a habit."
            }
          },
          {
            "type": "table",
            "headers": {
              "tr": [
                "İşlev",
                "Google uygulaması",
                "Açık kaynak / gizlilik dostu alternatif"
              ],
              "en": [
                "Function",
                "Google app",
                "Open-source / privacy-friendly alternative"
              ]
            },
            "rows": {
              "tr": [
                [
                  "Uygulama mağazası",
                  "Play Store",
                  "F-Droid, Aurora Store, Obtainium"
                ],
                [
                  "E-posta",
                  "Gmail",
                  "Thunderbird (K-9 Mail), FairEmail"
                ],
                [
                  "Harita ve navigasyon",
                  "Google Maps",
                  "Organic Maps, OsmAnd"
                ],
                [
                  "Tarayıcı",
                  "Chrome",
                  "Firefox, Vanadium (GrapheneOS), Brave"
                ],
                [
                  "Fotoğraf ve galeri",
                  "Google Photos",
                  "Immich (kendi sunucunuz), Ente, Fossify Gallery"
                ],
                [
                  "Klavye",
                  "Gboard",
                  "HeliBoard, OpenBoard, FUTO Keyboard"
                ],
                [
                  "Kamera",
                  "Google Camera",
                  "Open Camera, cihaza uygun GCam portu"
                ],
                [
                  "Bulut ve yedek",
                  "Google Drive",
                  "Nextcloud, Syncthing, kendi NAS'ınız"
                ]
              ],
              "en": [
                [
                  "App store",
                  "Play Store",
                  "F-Droid, Aurora Store, Obtainium"
                ],
                [
                  "Email",
                  "Gmail",
                  "Thunderbird (K-9 Mail), FairEmail"
                ],
                [
                  "Maps and navigation",
                  "Google Maps",
                  "Organic Maps, OsmAnd"
                ],
                [
                  "Browser",
                  "Chrome",
                  "Firefox, Vanadium (GrapheneOS), Brave"
                ],
                [
                  "Photos and gallery",
                  "Google Photos",
                  "Immich (self-hosted), Ente, Fossify Gallery"
                ],
                [
                  "Keyboard",
                  "Gboard",
                  "HeliBoard, OpenBoard, FUTO Keyboard"
                ],
                [
                  "Camera",
                  "Google Camera",
                  "Open Camera, a GCam port for your device"
                ],
                [
                  "Cloud and backup",
                  "Google Drive",
                  "Nextcloud, Syncthing, your own NAS"
                ]
              ]
            }
          },
          {
            "type": "p",
            "text": {
              "tr": "Bankacılık, ödeme ve kurumsal uygulamalar Play Integrity kontrolüne güvenir. Önyükleyici kilidi açık veya cihaz root'luysa bazı uygulamalar “güvenli olmayan cihaz” diyerek açılmayı reddeder. GrapheneOS'un sandboxed Play Services'i birçok bankacılık uygulamasında çalışır; LineageOS ve GSI'da ise uygulamaya göre değişir. Root ihtiyacınız yoksa kesinlikle root yapmayın. Root yapacaksanız Magisk, KernelSU veya APatch arasından ROM'unuzla uyumlu olanı seçin; her güncellemede boot imajını yeniden yamalamanız gerekebileceğini unutmayın.",
              "en": "Banking, payment, and enterprise apps rely on Play Integrity checks. If the bootloader is unlocked or the device is rooted, some apps refuse to open with a “device not secure” message. GrapheneOS's sandboxed Play Services works with many banking apps; on LineageOS and GSI results vary by app. If you do not need root, do not root. If you do, choose Magisk, KernelSU, or APatch in a version compatible with your ROM, and remember you may need to patch the boot image again after every update."
            }
          },
          {
            "type": "code",
            "label": {
              "tr": "Magisk ile root'lu boot imajı yazma (temsili örnek)",
              "en": "Flashing a Magisk-patched boot image (representative example)"
            },
            "text": "# Extract boot.img from the exact ROM zip you installed, then copy it to the phone\n# Open the Magisk app, choose Install -> Select and Patch a File, and patch boot.img\n\n# Pull the patched image back to the computer\nadb pull /sdcard/Download/magisk_patched-*.img .\n\n# Flash the patched boot image in bootloader mode (back up the original boot.img first)\nadb reboot bootloader\nfastboot flash boot magisk_patched-*.img\nfastboot reboot",
            "note": {
              "tr": "Bu adımlar ROM'a ve cihaza göre değişir; A/B cihazlarda aktif slotun boot imajını yamalamak gerekir. Yanlış boot imajı bootloop yapar; orijinal `boot.img` dosyasını her zaman saklayın. Root, Play Integrity'yi daha da zorlaştırır ve OTA güncellemelerini engelleyebilir.",
              "en": "These steps depend on the ROM and device; on A/B devices you must patch the active slot's boot image. The wrong boot image causes a bootloop; always keep the original `boot.img`. Root makes Play Integrity harder and can block OTA updates."
            }
          },
          {
            "type": "callout",
            "tone": "warn",
            "title": {
              "tr": "Bankacılık ve kimlik uygulamalarını önce test edin",
              "en": "Test banking and identity apps first"
            },
            "text": {
              "tr": "Günlük kullandığınız bankacılık, e-Devlet, kimlik doğrulama ve kurumsal VPN uygulamalarını yeni kurulumda ilk gün test edin. Çalışmayan bir uygulama kritikse stok yazılıma dönüş planınızı devreye alın; gerekirse ikinci bir telefonu yalnızca bu uygulamalar için tutun. Root gizleme modülleri her uygulamada işe yaramaz ve güncellemelerle bozulabilir.",
              "en": "Test your daily banking, government, authenticator, and enterprise VPN apps on day one of the new setup. If a critical app does not work, use your stock-software rollback plan; if needed, keep a second phone only for those apps. Root-hiding modules do not work in every app and can break with updates."
            }
          }
        ]
      },
      {
        "id": "troubleshooting",
        "icon": "alert-circle",
        "title": {
          "tr": "Sorun giderme: bootloop, bağlantı hatası ve stok yazılıma dönüş",
          "en": "Troubleshooting: bootloops, connection errors, and returning to stock"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "Özgürleştirme sırasında en sık görülen sorunlar panik gerektirmez: bootloop, fastboot'un cihazı görmemesi, TWRP'nin veriyi çözememesi veya ROM'un açılışta takılması. Önce sakin olun ve neyi en son değiştirdiğinizi not edin: hangi imajı, hangi slot'a, hangi komutla yazdınız? Cihazı zorla kapatıp yeniden başlatmak, farklı bir USB kablosu/portu denemek ve doğru stok firmware'i hazır bulundurmak çoğu sorunu çözer. Cihazın tuğla olduğunu düşündüğünüzde bile genellikle bootloader veya EDL moduna erişim açıktır.",
              "en": "The most common issues during freeing are not cause for panic: a bootloop, fastboot not detecting the phone, TWRP failing to decrypt data, or a ROM hanging on boot. Stay calm and note what you changed last: which image, to which slot, with which command? Forcing a power cycle, trying a different USB cable/port, and keeping the correct stock firmware ready solves most cases. Even when you think the phone is bricked, bootloader or EDL mode is usually still reachable."
            }
          },
          {
            "type": "table",
            "headers": {
              "tr": [
                "Belirti",
                "Olası neden",
                "İlk denenecek"
              ],
              "en": [
                "Symptom",
                "Likely cause",
                "First thing to try"
              ]
            },
            "rows": {
              "tr": [
                [
                  "Fastboot cihazı görmüyor",
                  "Sürücü, kablo, USB portu veya udev kuralı eksik.",
                  "Farklı veri kablosu ve doğrudan USB portu deneyin; `fastboot devices` ve `dmesg` çıktısına bakın."
                ],
                [
                  "`waiting for any device` / `unauthorized`",
                  "Telefonda USB hata ayıklama onayı verilmemiş.",
                  "Ekranı açıp RSA parmak izi onayını kabul edin; `adb kill-server && adb start-server`."
                ],
                [
                  "Açılışta logo döngüsü",
                  "Yanlış ROM, yanlış slot, veri uyumsuzluğu veya vbmeta doğrulaması.",
                  "Recovery'de veri biçimlendirin; A/B ise diğer slotu deneyin; olmazsa stok firmware'e dönün."
                ],
                [
                  "TWRP veri bölümünü açamıyor",
                  "Şifreli depolama, PIN isteniyor veya TWRP sürümü uyumsuz.",
                  "PIN/desen girmeyi deneyin; resmî Lineage Recovery veya güncel TWRP kullanın."
                ],
                [
                  "ROM yüklendi ama VoLTE/arama yok",
                  "GSI veya ROM vendor/IMS yapılandırması uyumsuz.",
                  "APN/IMS ayarlarını kontrol edin; cihaza özel ROM'a veya stoğa dönün."
                ],
                [
                  "Yanlış firmware sonrası hiç açılmıyor",
                  "Anti-rollback veya bozuk bootloader yazımı.",
                  "Cihaza özel kurtarma modu (EDL/Download) ve resmî araçla stok yazılımı yükleyin; rastgele araç kullanmayın."
                ]
              ],
              "en": [
                [
                  "Fastboot does not see the device",
                  "Missing driver, cable, USB port, or udev rule.",
                  "Try another data cable and a direct USB port; inspect `fastboot devices` and `dmesg` output."
                ],
                [
                  "`waiting for any device` / `unauthorized`",
                  "USB debugging approval was not given on the phone.",
                  "Unlock the screen and accept the RSA fingerprint prompt; `adb kill-server && adb start-server`."
                ],
                [
                  "Boot logo loop",
                  "Wrong ROM, wrong slot, data mismatch, or vbmeta verification.",
                  "Format data in recovery; try the other slot on A/B devices; if that fails, return to stock firmware."
                ],
                [
                  "TWRP cannot mount data",
                  "Encrypted storage, PIN prompt, or an incompatible TWRP build.",
                  "Try entering the PIN/pattern; use official Lineage Recovery or a current TWRP build."
                ],
                [
                  "ROM boots but VoLTE/calls fail",
                  "GSI or ROM vendor/IMS configuration mismatch.",
                  "Check APN/IMS settings; return to a device-specific ROM or stock."
                ],
                [
                  "Phone is completely dead after wrong firmware",
                  "Anti-rollback or a bad bootloader flash.",
                  "Use the device-specific recovery mode (EDL/Download) and official tool to restore stock; do not use random tools."
                ]
              ]
            }
          },
          {
            "type": "code",
            "label": {
              "tr": "A/B cihazda diğer slotu deneme ve yeniden başlatma",
              "en": "Trying the other slot on an A/B device and rebooting"
            },
            "text": "# Read the current slot first; never guess\nfastboot getvar current-slot\n\n# Example: switch from slot A to slot B and reboot\nfastboot --set-active=_b\nfastboot reboot\n\n# Return to bootloader if the device still does not boot\n# adb reboot bootloader",
            "note": {
              "tr": "Slot değiştirme yalnızca A/B cihazlarda çalışır ve veri kaybına yol açabilir. Slot B'de eski veya yarım kalmış bir sistem varsa yine bootloop olabilir; bu durumda stok firmware ile temiz kurulum yapın.",
              "en": "Slot switching works only on A/B devices and can cause data loss. If slot B contains an older or incomplete system, it may bootloop too; in that case do a clean stock firmware install."
            }
          },
          {
            "type": "callout",
            "tone": "warn",
            "title": {
              "tr": "Ücretli “uzaktan kilit açma” hizmetlerine dikkat",
              "en": "Beware of paid “remote unlock” services"
            },
            "text": {
              "tr": "İnternette cihazı uzaktan açtığını söyleyen kişiler, genellikle çalınmış veya kırılmış araçlar kullanır; cihazınıza kalıcı zarar verebilir, hesap bilgilerinizi isteyebilir veya cihazı başkasının erişimine açabilir. Resmî üretici araçları ve topluluk tarafından doğrulanmış yöntemler dışında cihazınızı kimseye emanet etmeyin.",
              "en": "People who claim they can unlock your phone remotely often use leaked or cracked tools; they can permanently damage the device, ask for your account credentials, or leave access open to someone else. Do not hand your device to anyone outside official vendor tools and community-verified methods."
            }
          }
        ]
      },
      {
        "id": "security-and-checklist",
        "icon": "shield-check",
        "title": {
          "tr": "Güvenlik özeti, kontrol listesi ve sonraki adımlar",
          "en": "Security summary, checklist, and next steps"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "Özgür bir telefon otomatik olarak güvenli telefon değildir. Kilidi açık bir önyükleyici, fiziksel erişimi olan birinin cihaz yazılımını değiştirmesine izin verir; bu yüzden mümkünse GrapheneOS gibi kendi imzasıyla yeniden kilitlenebilen bir sistem kullanın. Güncellemeleri ertelemeyin, uygulamaları yalnızca güvenilir kaynaklardan yükleyin, ekran kilidi ve şifrelemeyi açık tutun ve yedeklerinizi düzenli olarak çevrimdışı kopyalayın. Gizlilik ayarları için sitedeki kapsamlı gizlilik ve güvenlik rehberiyle birlikte okuyun.",
              "en": "A free phone is not automatically a secure phone. An unlocked bootloader lets anyone with physical access change the device software; if possible therefore use a system such as GrapheneOS that can be relocked with its own signature. Do not postpone updates, install apps only from trusted sources, keep screen lock and encryption enabled, and regularly copy backups offline. Read this together with the site's comprehensive privacy and security guide for privacy settings."
            }
          },
          {
            "type": "checklist",
            "items": [
              {
                "tr": "Cihazımın tam modelini, kod adını ve firmware sürümünü not ettim; stok firmware indirip doğruladım.",
                "en": "I recorded my exact model, codename, and firmware version, and downloaded and verified the stock firmware."
              },
              {
                "tr": "Kişiler, fotoğraflar, mesajlar, iki adımlı doğrulayıcı ve eSIM bilgilerim güvenli bir yedeğe sahip.",
                "en": "My contacts, photos, messages, two-factor authenticator, and eSIM details have a safe backup."
              },
              {
                "tr": "Önyükleyici kilidini resmî yolla açtım; cihazın garanti ve Knox etkilerini biliyorum.",
                "en": "I unlocked the bootloader through the official method and understand the warranty and Knox implications."
              },
              {
                "tr": "Kurduğum ROM'un resmî kaynağını, imzasını ve son güncelleme tarihini doğruladım.",
                "en": "I verified the official source, signature, and last update date of the ROM I installed."
              },
              {
                "tr": "TWRP veya özel kurtarma imajını geçici önyüklemeyle test ettim; kalıcı yazmadan önce bölüm adını doğruladım.",
                "en": "I tested TWRP or the custom recovery image with a temporary boot and confirmed the partition name before flashing permanently."
              },
              {
                "tr": "F-Droid, Aurora Store ve Obtainium'dan uygulamalarımı kurdum; kritik bankacılık ve kimlik uygulamalarını test ettim.",
                "en": "I installed my apps from F-Droid, Aurora Store, and Obtainium and tested critical banking and identity apps."
              },
              {
                "tr": "Gereksiz root/modül kullanmıyorum; kullanıyorsam Play Integrity ve OTA risklerini biliyorum.",
                "en": "I avoid unnecessary root/modules; if I use them, I understand the Play Integrity and OTA risks."
              },
              {
                "tr": "Ekran kilidi, şifreleme, otomatik güncelleme ve düzenli yedekleme ayarlarım açık.",
                "en": "Screen lock, encryption, automatic updates, and regular backups are enabled."
              },
              {
                "tr": "Kaybolma veya çalınma durumunda cihazı uzaktan silme ve hesap oturumlarını kapatma planım var.",
                "en": "I have a plan to remote-wipe the device and revoke account sessions if it is lost or stolen."
              },
              {
                "tr": "Sorun çıkarsa stok firmware ile geri dönüş adımlarını ve gerekli araçları biliyorum.",
                "en": "I know the stock-firmware rollback steps and the required tools if something goes wrong."
              }
            ]
          },
          {
            "type": "links",
            "items": [
              {
                "href": "article.html?id=privacy-and-security-guide",
                "external": false,
                "label": {
                  "tr": "Gizlilik ve güvenlik rehberi",
                  "en": "Privacy and security guide"
                },
                "text": {
                  "tr": "Tehdit modeli, hesap güvenliği, tarayıcı, VPN/Tor, şifreleme ve olay müdahalesi için kapsamlı devam rehberi.",
                  "en": "A comprehensive follow-up on threat modelling, account security, browsers, VPN/Tor, encryption, and incident response."
                }
              },
              {
                "href": "article.html?id=build-your-own-home-server",
                "external": false,
                "label": {
                  "tr": "Kendi ev sunucunu kur",
                  "en": "Build your own home server"
                },
                "text": {
                  "tr": "Immich ve Nextcloud ile fotoğraf ve dosyalarınızı Google bulutundan kendi sunucunuza taşıyın.",
                  "en": "Move photos and files from Google cloud to your own server with Immich and Nextcloud."
                }
              },
              {
                "href": "category.html?k=privacy",
                "external": false,
                "label": {
                  "tr": "Gizlilik ve güvenlik uygulamaları",
                  "en": "Privacy and security apps"
                },
                "text": {
                  "tr": "Parola yöneticileri, şifreleme araçları, VPN istemcileri ve diğer açık kaynak gizlilik uygulamalarını karşılaştırın.",
                  "en": "Compare password managers, encryption tools, VPN clients, and other open-source privacy apps."
                }
              }
            ]
          },
          {
            "type": "cta",
            "title": {
              "tr": "Gizlilik rehberiyle devam edin",
              "en": "Continue with the privacy guide"
            },
            "text": {
              "tr": "Telefonunuzu özgürleştirdiyseniz bir sonraki adım hesap güvenliği, tarayıcı sertleştirmesi ve iletişim hijyenidir. Kapsamlı gizlilik ve güvenlik rehberini okuyun.",
              "en": "Once your phone is free, the next step is account security, browser hardening, and communication hygiene. Read the comprehensive privacy and security guide."
            },
            "actions": [
              {
                "href": "article.html?id=privacy-and-security-guide",
                "icon": "shield-check",
                "label": {
                  "tr": "Gizlilik ve güvenlik rehberini aç",
                  "en": "Open the privacy and security guide"
                }
              },
              {
                "href": "app-search.html",
                "kind": "secondary",
                "icon": "search",
                "label": {
                  "tr": "Gizlilik uygulamalarını ara",
                  "en": "Search privacy apps"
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
              "tr": "Aşağıdaki iki ana video, bu rehberdeki adımları görsel olarak takip etmenize yardımcı olur. İlk video İngilizce olarak Pixel cihaza GrapheneOS kurulumunu ve temel gizlilik ayarlarını gösterir; ikinci video Türkçe olarak Samsung bir cihaza LineageOS kurulumunu uygulamalı anlatır.",
              "en": "The two main videos below help you follow the steps in this guide visually. The first video shows a GrapheneOS installation and basic privacy setup on a Pixel in English; the second walks through installing LineageOS on a Samsung device in Turkish."
            }
          },
          {
            "type": "videos",
            "items": [
              {
                "id": "ZAZlmYKrwfk",
                "url": "https://www.youtube.com/watch?v=ZAZlmYKrwfk",
                "title": {
                  "tr": "How to install GrapheneOS on Google Pixel 7/7a/8/8a/9/9a + Setup for new users",
                  "en": "How to install GrapheneOS on Google Pixel 7/7a/8/8a/9/9a + Setup for new users"
                },
                "source": {
                  "tr": "Side Of Burritos (İngilizce)",
                  "en": "Side Of Burritos (English)"
                },
                "description": {
                  "tr": "Pixel cihazda GrapheneOS web yükleyicisiyle kurulumu, ilk açılış ayarlarını ve gizlilik odaklı temel yapılandırmayı adım adım gösterir.",
                  "en": "Shows a step-by-step GrapheneOS web installer installation on a Pixel, first-boot setup, and essential privacy-focused configuration."
                }
              },
              {
                "id": "Erx7tuCa6tU",
                "url": "https://www.youtube.com/watch?v=Erx7tuCa6tU",
                "title": {
                  "tr": "SAMSUNG Galaxy S10+ – Özel ROM (LineageOS) Nasıl Kurulur",
                  "en": "SAMSUNG Galaxy S10+ – Özel ROM (LineageOS) Nasıl Kurulur"
                },
                "source": {
                  "tr": "HardReset_tr (Türkçe)",
                  "en": "HardReset_tr (Turkish)"
                },
                "description": {
                  "tr": "Türkçe anlatımla Samsung Galaxy S10+ üzerinde özel ROM kurulum sürecini, kurtarma adımlarını ve dikkat edilmesi gereken noktaları gösterir.",
                  "en": "A Turkish walkthrough of installing a custom ROM on a Samsung Galaxy S10+, including recovery steps and points to watch."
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
              "tr": "İki ek kaynak: ilki İngilizce olarak Samsung veya uyumlu bir Android cihaza GSI ROM kurulumunu gösterir, ikincisi Türkçe olarak GSI rom nasıl yüklenir sorusunu uygulamalı yanıtlar.",
              "en": "Two extras: the first shows a GSI ROM installation on a Samsung or compatible Android phone in English, while the second answers how to install a GSI ROM in Turkish with a hands-on walkthrough."
            },
            "items": [
              {
                "id": "fS6LDkUIh2U",
                "url": "https://www.youtube.com/watch?v=fS6LDkUIh2U",
                "title": {
                  "tr": "How to Install Android 16 GSI ROM on Samsung or ANY Android Phone!",
                  "en": "How to Install Android 16 GSI ROM on Samsung or ANY Android Phone!"
                },
                "source": {
                  "tr": "RGB Tech Official (İngilizce)",
                  "en": "RGB Tech Official (English)"
                },
                "description": {
                  "tr": "Uyumlu bir Android telefon veya Samsung cihazda GSI ROM indirme, yazma ve ilk açılış adımlarını gösterir; cihazınıza özel komutları doğrulamanız gerektiğini unutmayın.",
                  "en": "Demonstrates downloading, flashing, and first-booting a GSI ROM on a compatible Android phone or Samsung device; remember to verify your device-specific commands."
                }
              },
              {
                "id": "YXReOo9LKg4",
                "url": "https://www.youtube.com/watch?v=YXReOo9LKg4",
                "title": {
                  "tr": "gsı rom nasıl yüklenir",
                  "en": "gsı rom nasıl yüklenir"
                },
                "source": {
                  "tr": "Araştırmacı (Türkçe)",
                  "en": "Araştırmacı (Turkish)"
                },
                "description": {
                  "tr": "Türkçe anlatımla GSI ROM nedir, uyumluluk nasıl kontrol edilir ve kurulum sırasında hangi adımlar izlenir sorularına değinir.",
                  "en": "A Turkish-language walkthrough covering what a GSI ROM is, how to check compatibility, and which steps to follow during installation."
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
              "tr": "Kurulum öncesi cihaz uyumluluğunu, imaj doğrulamasını ve kurtarma adımlarını kontrol etmek için aşağıdaki sekiz güvenilir kaynağı kullanabilirsiniz. Üçüncü taraf bloglar veya rastgele forum mesajları yerine bu projelerin resmî belgelerini esas alın.",
              "en": "Use the eight trusted resources below to verify device compatibility, image signatures, and recovery steps before installation. Rely on these projects' official documentation rather than third-party blogs or random forum posts."
            }
          },
          {
            "type": "links",
            "items": [
              {
                "href": "https://grapheneos.org/install/",
                "external": true,
                "label": "GrapheneOS — Installation",
                "text": {
                  "tr": "Desteklenen Pixel modelleri, web yükleyicisi ve komut satırı kurulumu için resmî adımlar.",
                  "en": "Official steps for supported Pixel models, the web installer, and command-line installation."
                }
              },
              {
                "href": "https://wiki.lineageos.org/",
                "external": true,
                "label": "LineageOS Wiki",
                "text": {
                  "tr": "Cihaz kod adları, resmî destek listesi, kurulum ve güncelleme kılavuzları.",
                  "en": "Device codenames, the official support list, installation, and update guides."
                }
              },
              {
                "href": "https://twrp.me/",
                "external": true,
                "label": "Team Win Recovery Project (TWRP)",
                "text": {
                  "tr": "Desteklenen cihazlar ve resmî TWRP imajları; resmi olmayan derlemeleri doğrulayın.",
                  "en": "Supported devices and official TWRP images; verify unofficial builds carefully."
                }
              },
              {
                "href": "https://developer.android.com/topic/generic-system-image",
                "external": true,
                "label": "Android — Generic System Images",
                "text": {
                  "tr": "Project Treble ve GSI imaj türleri, mimariler ve uyumluluk gereksinimleri hakkında resmî AOSP belgeleri.",
                  "en": "Official AOSP documentation on Project Treble, GSI image types, architectures, and compatibility requirements."
                }
              },
              {
                "href": "https://calyxos.org/",
                "external": true,
                "label": "CalyxOS",
                "text": {
                  "tr": "Gizlilik odaklı Android dağıtımı, desteklenen cihazlar ve kurulum yönergeleri.",
                  "en": "Privacy-focused Android distribution, supported devices, and installation instructions."
                }
              },
              {
                "href": "https://f-droid.org/",
                "external": true,
                "label": "F-Droid",
                "text": {
                  "tr": "Özgür ve açık kaynak Android uygulamalarının imzalı mağazası ve kaynak kod deposu.",
                  "en": "The signed store and source repository for free and open-source Android apps."
                }
              },
              {
                "href": "https://gitlab.com/AuroraOSS/AuroraStore",
                "external": true,
                "label": "Aurora Store (GitLab)",
                "text": {
                  "tr": "Google hesabı gerektirmeden Play Store uygulamalarını indiren açık kaynak istemcinin kaynak kodu.",
                  "en": "Source repository for the open-source client that downloads Play Store apps without a Google account."
                }
              },
              {
                "href": "https://developers.google.com/android/images",
                "external": true,
                "label": "Google — Pixel Factory Images",
                "text": {
                  "tr": "Pixel cihazları stok yazılıma döndürmek veya yeniden kilitlemek için resmî fabrika imajları.",
                  "en": "Official factory images for returning Pixel devices to stock or relocking the bootloader."
                }
              }
            ]
          }
        ]
      }
    ]
  }
]);
