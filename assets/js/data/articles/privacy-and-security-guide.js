window.LP = window.LP || {};

LP.data.addArticles([
{
    id: "privacy-and-security-guide",
    category: "privacy-security",
    order: 16,
    icon: "lock",
    tone: "ink",
    published: "2026-12-25",
    updated: "2026-12-25",
    readingTime: 41,
    level: { tr: "Orta", en: "Intermediate" },
    title: {
      tr: "Detaylı Gizlilik ve Mahremiyet İpuçları (Veriden Donanıma)",
      en: "Detailed Privacy and Security Tips: From Data to Hardware"
    },
    summary: {
      tr: "Tehdit modelinizden başlayıp hesaplar, tarayıcı, ağ, şifreleme, telefon, yedekleme ve donanım güvenliğine uzanan kapsamlı bir mahremiyet rehberi: hangi aracı neden kullanmalı, hangi ayarı değiştirmeli ve hangi hatalardan kaçınmalısınız?",
      en: "A comprehensive privacy guide that starts with your threat model and moves through accounts, browsers, networking, encryption, phones, backups, and hardware security: which tool to use and why, which setting to change, and which mistakes to avoid."
    },
    highlights: {
      tr: [
        "Tehdit modeli, veri envanteri ve 30 günlük uygulanabilir yol haritası",
        "Parola yöneticisi, 2FA/passkey, tarayıcı ve arama motoru sertleştirme",
        "LUKS, VeraCrypt, Cryptomator, DNS/VPN/Tor ve ağ izolasyonu",
        "Telefon, yedekleme, disk imhası, BIOS/TPM'den fiziksel güvenliğe donanım önlemleri"
      ],
      en: [
        "A threat model, a data inventory, and a practical 30-day roadmap",
        "Password managers, 2FA/passkeys, browser and search-engine hardening",
        "LUKS, VeraCrypt, Cryptomator, DNS/VPN/Tor, and network isolation",
        "Phone, backup, and drive disposal plus hardware measures from BIOS/TPM to physical security"
      ]
    },
    tags: {
      tr: ["Gizlilik", "Mahremiyet", "Güvenlik", "Şifreleme", "VPN", "Tor", "Donanım"],
      en: ["Privacy", "Security", "Encryption", "VPN", "Tor", "Hardware"]
    },
    sections: [
      {
        id: "threat-model",
        icon: "circle-help",
        title: {
          tr: "Tehdit modeli: kime karşı, neyi koruyorsunuz?",
          en: "Threat model: protecting what, from whom?"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "Gizlilik önlemleri kişiye ve bağlama göre değişir. Reklam takibinden rahatsız olan bir kullanıcının ihtiyaçlarıyla, cihazına el konulma riski taşıyan bir gazetecinin ihtiyaçları aynı değildir. Bu yüzden ilk adım araç indirmek değil, bir tehdit modeli kurmaktır: neyi koruyorsunuz, kimden koruyorsunuz, bu ne kadar olası, sonuçları ne kadar ağır ve ne kadar zahmete girmeye hazırsınız? EFF'nin Surveillance Self-Defense rehberi bu beş soruyu temel alır.",
              en: "Privacy measures depend on the person and the context. Someone annoyed by ad tracking has very different needs from a journalist whose device could be seized. That is why the first step is not downloading a tool but building a threat model: what are you protecting, from whom, how likely is it, how bad are the consequences, and how much trouble are you willing to go to? The EFF's Surveillance Self-Defense guide is built on these five questions."
            }
          },
          {
            type: "steps",
            items: [
              {
                tr: "Neyi korumak istiyorsunuz? Özel yazışmalar, fotoğraflar, banka hesapları, sağlık verileri, kaynak kodları, konum bilgisi… Listeyi somut varlıklar olarak yazın.",
                en: "What do you want to protect? Private conversations, photos, bank accounts, health data, source code, location data… Write the list as concrete assets."
              },
              {
                tr: "Kimden koruyorsunuz? Reklam şirketleri, veri simsarları, internet servis sağlayıcınız, hırsız, tanıdığınız biri, işveren, okul yönetimi veya devlet düzeyi bir aktör olabilir.",
                en: "From whom? It could be advertising companies, data brokers, your internet provider, a thief, someone you know, an employer, school administration, or a state-level actor."
              },
              {
                tr: "Bu tehdit ne kadar olası? Günlük hayatta en sık karşılaşılan riskler genelde hesap ele geçirme, dolandırıcılık, cihaz kaybı ve veri sızıntılarıdır; hedefli saldırılar daha nadirdir ama daha ağırdır.",
                en: "How likely is it? The risks you meet most often are account takeover, fraud, device loss, and data breaches; targeted attacks are rarer but far heavier."
              },
              {
                tr: "Sonuçları ne kadar ağır? Bir fotoğrafın sızması ile banka hesabınızın boşalması veya fiziksel güvenliğinizin tehdit edilmesi aynı önemde değildir.",
                en: "How bad are the consequences? A leaked photo, an emptied bank account, and a threat to your physical safety are not equally serious."
              },
              {
                tr: "Ne kadar zahmete değer? Her önlemi herkese uygulamak sürdürülemez; en yüksek etkili birkaç adımla başlayıp zamanla derinleşmek kalıcı sonuç verir.",
                en: "How much trouble is justified? Applying every measure to everyone is unsustainable; starting with the highest-impact steps and deepening over time produces lasting results."
              }
            ]
          },
          {
            type: "table",
            headers: {
              tr: ["Tehdit aktörü", "Tipik yetenek", "Öncelikli karşılık"],
              en: ["Threat actor", "Typical capability", "Priority response"]
            },
            rows: {
              tr: [
                ["Reklam ağları / veri simsarları", "Çerezler, parmak izi, konum, satın alma geçmişi", "Tarayıcı sertleştirme, izleyici engelleme, hesap ayarları"],
                ["İnternet servis sağlayıcı (İSS)", "DNS ve trafik meta verisi, IP adresi", "HTTPS, şifreli DNS (DoH/DoT), güvenilir VPN veya Tor"],
                ["Cihaz hırsızı / kayıp", "Fiziksel erişim, disk sökme", "Tam disk şifreleme, ekran kilidi, uzaktan silme, BIOS şifresi"],
                ["Dolandırıcı / kimlik avı", "Sahte e-posta, SMS, sosyal mühendislik", "Parola yöneticisi, 2FA/passkey, dikkatli alışkanlıklar"],
                ["Tanıdık / istismarcı kişi", "Çoğu zaman fiziksel veya hesap erişimi", "Güçlü ekran kilidi, ayrı hesaplar, cihaz izleme taraması"],
                ["İşveren / okul", "Yönetilen cihaz, ağ izleme", "İş ve kişisel veriyi ayırma, kişisel cihaz kullanma"],
                ["Hedefli / devlet düzeyi aktör", "Zararlı yazılım, fiziksel müdahale, veri toplama", "Qubes OS, Tails, Tor, donanım güvenliği, operasyonel disiplin"]
              ],
              en: [
                ["Ad networks / data brokers", "Cookies, fingerprinting, location, purchase history", "Browser hardening, tracker blocking, account settings"],
                ["Internet service provider (ISP)", "DNS and traffic metadata, IP address", "HTTPS, encrypted DNS (DoH/DoT), trusted VPN or Tor"],
                ["Device thief / loss", "Physical access, disk removal", "Full-disk encryption, screen lock, remote wipe, BIOS password"],
                ["Scammer / phishing", "Fake email, SMS, social engineering", "Password manager, 2FA/passkeys, careful habits"],
                ["Someone you know / abuser", "Often physical or account access", "Strong screen lock, separate accounts, stalkerware checks"],
                ["Employer / school", "Managed device, network monitoring", "Separate work and personal data, use personal devices"],
                ["Targeted / state-level actor", "Malware, physical tampering, data collection", "Qubes OS, Tails, Tor, hardware security, operational discipline"]
              ]
            }
          },
          {
            type: "callout",
            tone: "info",
            title: {
              tr: "Gizlilik ile güvenlik aynı şey değildir",
              en: "Privacy and security are not the same"
            },
            text: {
              tr: "Güvenlik, verinizin yetkisiz kişilerce değiştirilmesini veya ele geçirilmesini engeller; gizlilik ise hangi bilginin kim tarafından bilinebileceğini kontrol eder. Bir uygulama çok güvenli olabilir ama yine de sizi istediği kadar izleyebilir. Rehberdeki her öneri ikisini birlikte düşünür, ancak hangi amaca hizmet ettiğini bilmek doğru aracı seçmeyi kolaylaştırır.",
              en: "Security prevents unauthorised people from changing or taking your data; privacy controls who can know what about you. An app can be very secure and still track you as much as it likes. Every tip in this guide considers both, but knowing which goal a measure serves makes it easier to pick the right tool."
            }
          },
          {
            type: "callout",
            tone: "tip",
            title: {
              tr: "Mükemmellik değil, sürdürülebilirlik hedefleyin",
              en: "Aim for sustainability, not perfection"
            },
            text: {
              tr: "Hepsini bir haftada yapmaya çalışan kişiler genelde birkaç gün içinde eski alışkanlıklarına döner. Tehdit modelinize göre en yüksek etkili üç beş adımı seçin, bunları alışkanlık haline getirin ve sonraki katmana geçin. Bu rehberin sonundaki 30 günlük plan tam olarak bunun için hazırlandı.",
              en: "People who try to do everything in one week usually fall back into old habits within days. Pick the three to five highest-impact steps for your threat model, turn them into habits, and then move to the next layer. The 30-day plan at the end of this guide exists for exactly that reason."
            }
          }
        ]
      },
      {
        id: "data-inventory",
        icon: "database",
        title: {
          tr: "Veri envanteri: hangi bilginiz nerede duruyor?",
          en: "Data inventory: where does your information actually live?"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "Korumaya başlamadan önce korunacak şeyin nerede olduğunu bilmek gerekir. Çoğu kişi hesaplarını, telefonundaki uygulamaları, bulut yedeklerini, eski cihazları ve fotoğraf arşivini ayrı ayrı düşündüğü için bazı verilerin varlığını tamamen unutur. Basit bir envanter çıkarmak; hangi hesabın gerçekten gerekli olduğunu, hangi verinin şifrelenmesi gerektiğini ve hangi erişimin kapatılacağını gösterir.",
              en: "Before you start protecting something, you need to know where it is. Most people think about their accounts, phone apps, cloud backups, old devices, and photo archives separately, so they completely forget some data exists. A simple inventory shows which accounts are truly needed, which data must be encrypted, and which access should be closed."
            }
          },
          {
            type: "checklist",
            items: [
              {
                tr: "Hesaplar: e-posta, bankacılık, sosyal medya, alışveriş, oyun, devlet hizmetleri, abonelikler. Hangi e-posta adresiyle açıldıklarını not edin.",
                en: "Accounts: email, banking, social media, shopping, gaming, government services, subscriptions. Note which email address each is registered to."
              },
              {
                tr: "Tarayıcı: kayıtlı parolalar, otomatik doldurma verileri, kart bilgileri, geçmiş, yer imleri ve eklentiler.",
                en: "Browser: saved passwords, autofill data, card details, history, bookmarks, and extensions."
              },
              {
                tr: "Telefon: uygulamalar, fotoğraf galerisi, WhatsApp/Signal yedekleri, konum geçmişi, reklam kimliği, bulut senkronizasyonu.",
                en: "Phone: apps, photo gallery, WhatsApp/Signal backups, location history, advertising ID, cloud sync."
              },
              {
                tr: "Bulut ve cihazlar: Google Drive, iCloud, OneDrive, Dropbox, e-posta kutunuzdaki eski ekler, yedek diskler, eski telefon ve dizüstüler.",
                en: "Cloud and devices: Google Drive, iCloud, OneDrive, Dropbox, old attachments in your mailbox, backup drives, old phones and laptops."
              },
              {
                tr: "Mesajlaşma ve iletişim: hangi uygulamada kiminle yazıştığınız, e-posta arşivi, arama geçmişi, kişi listesi.",
                en: "Messaging and communication: who you talk to on which app, email archive, call history, contact list."
              },
              {
                tr: "Finans ve kimlik: banka uygulamaları, kart bilgileri, kimlik ve pasaport taramaları, faturalar, sözleşmeler.",
                en: "Finance and identity: banking apps, card details, scans of ID and passport, invoices, contracts."
              },
              {
                tr: "Ev ve IoT: akıllı hoparlör, kamera, priz, televizyon, araba uygulaması, çocuk oyuncakları ve bunların bulut hesapları.",
                en: "Home and IoT: smart speakers, cameras, plugs, TV, car apps, children's toys, and their cloud accounts."
              },
              {
                tr: "Eski hesaplar: yıllardır açmadığınız forumlar, deneme sürümleri, kullanmadığınız uygulamalar. Bunlar sızıntıların en sık kaynağıdır.",
                en: "Old accounts: forums you have not opened in years, trials, abandoned apps. These are the most common source of breaches."
              }
            ]
          },
          {
            type: "callout",
            tone: "tip",
            title: {
              tr: "Hesap verilerinizi kendiniz indirin",
              en: "Download your own account data"
            },
            text: {
              tr: "Google, Meta ve benzeri platformlarda “verilerimi indir” araçları hangi bilgilerin toplandığını görmenizi sağlar. Bu arşiv hem envanter için hem de eski hesapları kapatmadan önce saklamak istediğiniz fotoğraf ve belgeleri kurtarmak için işe yarar. Arşivi indirdikten sonra şifreli bir yerde saklayın, çünkü kendisi de hassas veri içerir.",
              en: "On Google, Meta, and similar platforms, “download your data” tools show you what information they hold. That archive is useful both for your inventory and for rescuing photos and documents you want to keep before closing old accounts. Store the archive encrypted afterwards, because it contains sensitive data itself."
            }
          },
          {
            type: "callout",
            tone: "warn",
            title: {
              tr: "Toplamadığınız veri sızmaz",
              en: "Data you do not collect cannot leak"
            },
            text: {
              tr: "En güçlü gizlilik önlemi veri toplamayı bırakmaktır. Gerekmediği hâlde verdiğiniz telefon numarası, doğum tarihi, adres veya konum izni bir gün bir sızıntıda veya veri simsarı listesinde karşınıza çıkar. Yeni bir hesap açarken veya form doldururken “bu alan gerçekten gerekli mi?” diye sormak çoğu araçtan daha değerlidir.",
              en: "The strongest privacy measure is not collecting data in the first place. A phone number, birth date, address, or location permission you handed over unnecessarily will one day show up in a breach or a data-broker list. Asking “is this field really required?” when signing up or filling a form is worth more than most tools."
            }
          }
        ]
      },
      {
        id: "account-security",
        icon: "key",
        title: {
          tr: "Hesap güvenliği: parola yöneticisi, 2FA ve passkey",
          en: "Account security: password managers, 2FA, and passkeys"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "Hesaplarınızın çoğu tek bir parolanın tekrarıyla korunuyorsa, bir sitedeki sızıntı tüm dijital hayatınızı açar. Çözüm daha karmaşık parolalar ezberlemek değil; her hesap için tekil, uzun ve rastgele parolaları sizin yerinize hatırlayacak bir parola yöneticisi kullanmaktır. Parola yöneticisi aynı zamanda kimlik avına karşı da yardımcı olur: sahte bir alan adında otomatik doldurma çalışmaz.",
              en: "If most of your accounts share one reused password, a breach on a single site opens your entire digital life. The answer is not memorising more complex passwords; it is using a password manager that remembers unique, long, random passwords for every account. A password manager also helps against phishing: autofill simply does not trigger on a look-alike domain."
            }
          },
          {
            type: "table",
            headers: {
              tr: ["Araç", "Güçlü yanı", "Dikkat edilmesi gereken"],
              en: ["Tool", "Strength", "Caveat"]
            },
            rows: {
              tr: [
                ["Bitwarden", "Açık kaynak, ücretsiz katman, çapraz platform, paylaşım", "Bulut tabanlı; çok gizli kasalar için kendiniz barındırın (Vaultwarden) veya dışa aktarımı koruyun"],
                ["KeePassXC", "Tamamen çevrimdışı, tek dosya, açık kaynak", "Dosyayı siz senkronize etmelisiniz; kaybolursa yedek şart"],
                ["Proton Pass", "E-posta diğer adları ve şifreli notlarla bütünleşik", "Proton ekosistemine bağımlılık"],
                ["Vaultwarden (kendi sunucunuz)", "Veri sizde, Bitwarden istemcileriyle uyumlu", "Sunucu güncellemesi, yedek ve TLS sorumluluğu sizde"],
                ["Tarayıcı parola yöneticisi", "Kurulum gerektirmez, kullanımı kolay", "Cihazlar arası taşınabilirlik ve dışa aktarma sınırlı; ana parola ve ekran kilidi şart"]
              ],
              en: [
                ["Bitwarden", "Open source, free tier, cross-platform, sharing", "Cloud-based; self-host (Vaultwarden) for sensitive vaults or protect exports"],
                ["KeePassXC", "Fully offline, single file, open source", "You sync the file yourself; backups are essential"],
                ["Proton Pass", "Integrated with email aliases and encrypted notes", "Tied to the Proton ecosystem"],
                ["Vaultwarden (self-hosted)", "Data stays with you, compatible with Bitwarden clients", "You own server updates, backups, and TLS"],
                ["Browser password manager", "No install, easy to use", "Limited portability/export; master password and screen lock required"]
              ]
            }
          },
          {
            type: "steps",
            items: [
              {
                tr: "Uzun ve akılda kalıcı bir ana parola seçin: rastgele 5-6 kelimeden oluşan bir cümle (ör. kelime-kelime-rakam-kelime) hem güçlü hem yazması kolaydır. Bu parolayı hiçbir yere yazmayın; isterseniz kâğıda yazıp güvenli bir yerde saklayın.",
                en: "Choose a long, memorable master passphrase: a random sequence of 5–6 words (e.g. word-word-number-word) is both strong and easy to type. Never reuse it anywhere; if you must, write it on paper and store it securely."
              },
              {
                tr: "Parola yöneticisini resmî mağazasından veya dağıtımınızın deposundan kurun; tarayıcı eklentisini etkinleştirin ve tüm mevcut parolaları içe aktarın.",
                en: "Install the password manager from its official store or your distribution's repository, enable the browser extension, and import your existing passwords."
              },
              {
                tr: "Her hesap için yöneticinin ürettiği en az 16 karakterlik parolayı kullanın; özellikle e-posta, bankacılık ve sosyal medyada tekrar eden parolaları hemen değiştirin.",
                en: "Use a generated password of at least 16 characters for every account; immediately change reused passwords, especially for email, banking, and social media."
              },
              {
                tr: "E-posta ve bankacılık başta olmak üzere kritik hesaplarda 2FA'yı açın. Uygulama tabanlı TOTP (Aegis, Ente Auth, Proton Authenticator) veya donanım anahtarı (YubiKey) SMS'ten çok daha güvenlidir.",
                en: "Turn on 2FA for critical accounts, starting with email and banking. App-based TOTP (Aegis, Ente Auth, Proton Authenticator) or a hardware key (YubiKey) is far safer than SMS."
              },
              {
                tr: "Yedekleme kodlarını yazdırın veya şifreli bir notta saklayın; telefonunuzu kaybettiğinizde hesaba girebilmek buna bağlıdır.",
                en: "Print recovery codes or store them in an encrypted note; getting back into your account after losing your phone depends on them."
              },
              {
                tr: "Destekleyen her yerde passkey kullanın. Passkey parola yerine cihazdaki özel anahtarla oturum açar; kimlik avına karşı dirençlidir ve parola sızıntılarından etkilenmez.",
                en: "Use passkeys wherever supported. A passkey signs in with a private key on your device instead of a password; it resists phishing and is unaffected by password breaches."
              }
            ]
          },
          {
            type: "code",
            label: {
              tr: "Parola yöneticisi kurulumu (Flatpak)",
              en: "Installing a password manager (Flatpak)"
            },
            text: "flatpak install flathub com.bitwarden.desktop\nflatpak install flathub org.keepassxc.KeePassXC",
            note: {
              tr: "Pardus, Ubuntu veya Fedora'da Flatpak kurulu değilse önce flatpak paketini yükleyin. Dağıtım depolarında da güncel sürümler bulunur: sudo apt install keepassxc gibi.",
              en: "If Flatpak is not installed on Pardus, Ubuntu, or Fedora, install the flatpak package first. Distribution repositories also carry current versions, e.g. sudo apt install keepassxc."
            }
          },
          {
            type: "callout",
            tone: "warn",
            title: {
              tr: "SMS ile 2FA iyi bir başlangıç, son durak değil",
              en: "SMS 2FA is a start, not the finish line"
            },
            text: {
              tr: "SMS kodları SIM kart değiştirme (SIM swap) ve operatör çalışanı yönlendirmesiyle ele geçirilebilir. Operatörünüzde SIM değişikliği için ek şifre veya uygulama kilidi açabiliyorsanız açın. Ayrıca beklenmedik 2FA onayı isteklerini asla onaylamayın; saldırganlar sizi bunaltıp yanlışlıkla onaylatmaya çalışabilir (MFA yorgunluğu).",
              en: "SMS codes can be intercepted through SIM swapping and operator social engineering. If your carrier offers a SIM-change PIN or app lock, enable it. Never approve unexpected 2FA prompts either; attackers may tire you out until you approve by mistake (MFA fatigue)."
            }
          },
          {
            type: "callout",
            tone: "tip",
            title: {
              tr: "Ana parolayı unutursanız kurtarma yolu sizin elinizde olsun",
              en: "Own your own recovery path for the master password"
            },
            text: {
              tr: "Parola yöneticisi sağlayıcıları ana parolayı sıfırlayamaz; sıfırlayabilen bir yapı uçtan uca şifreleme vaadini zedeler. Bu yüzden ana parolayı ve yedek kodları birbirinden ayrı en az iki yerde saklayın: biri evde kilitli bir çekmecede kâğıt, biri de güvendiğiniz bir kişide mühürlü zarf gibi.",
              en: "Password-manager providers cannot reset your master password; any that could would weaken the end-to-end encryption promise. Store the master password and recovery codes separately in at least two places: one on paper in a locked drawer, one with a trusted person as a sealed envelope, for example."
            }
          },
          {
            type: "links",
            title: {
              tr: "PickFOSS uygulama sayfaları",
              en: "PickFOSS app pages"
            },
            items: [
              {
                href: "app.html?id=bitwarden",
                label: "Bitwarden",
                text: {
                  tr: "Kurulum komutları, özellikler ve alternatifler",
                  en: "Install commands, features, and alternatives"
                }
              },
              {
                href: "app.html?id=keepassxc",
                label: "KeePassXC",
                text: {
                  tr: "Çevrimdışı parola kasası ve kurulum yöntemleri",
                  en: "Offline password vault and installation methods"
                }
              },
              {
                href: "app.html?id=gnupg",
                label: "GnuPG",
                text: {
                  tr: "Şifreleme ve imzalama için komut satırı araçları",
                  en: "Command-line tools for encryption and signing"
                }
              }
            ]
          }
        ]
      },
      {
        id: "browser",
        icon: "search",
        title: {
          tr: "Tarayıcı mahremiyeti: izleme, parmak izi ve eklentiler",
          en: "Browser privacy: tracking, fingerprinting, and extensions"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "Tarayıcı, dijital hayatınızın en büyük gözlem noktasıdır: ziyaret ettiğiniz siteler, aramalarınız, alışverişleriniz ve hatta fare hareketleriniz buradan geçer. Varsayılan ayarlarla Chrome veya Edge gibi tarayıcılar reklam profili oluşturmak için geniş veri toplar. Firefox veya onun gizlilik odaklı türevleriyle başlamak, ayarları sertleştirmek ve iyi bir içerik engelleyici eklemek çoğu kullanıcı için en yüksek getirili adımdır.",
              en: "The browser is the biggest observation point in your digital life: the sites you visit, your searches, your purchases, even your mouse movements pass through it. With default settings, browsers such as Chrome or Edge collect extensive data to build advertising profiles. Starting with Firefox or its privacy-focused derivatives, hardening the settings, and adding a good content blocker is the highest-yield step for most people."
            }
          },
          {
            type: "p",
            text: {
              tr: "İzlemenin iki katmanı vardır: çerezler ve parmak izi (fingerprinting). Çerezleri engellemek kolaydır; parmak izi ise ekran çözünürlüğü, yazı tipleri, WebGL, ses ve canvas özelliklerinden cihazınızı tanır. Tor Browser ve Mullvad Browser parmak izini tüm kullanıcıları aynı görünecek şekilde tekilleştirmeye çalışır; günlük tarayıcıda ise arkenfox veya LibreWolf gibi hazır profiller dengeyi sağlar.",
              en: "Tracking has two layers: cookies and fingerprinting. Blocking cookies is easy; fingerprinting identifies your device by screen resolution, fonts, WebGL, audio, and canvas characteristics. Tor Browser and Mullvad Browser try to make every user look the same; for a daily browser, prepared profiles such as arkenfox or LibreWolf strike a balance."
            }
          },
          {
            type: "table",
            headers: {
              tr: ["Tarayıcı", "En uygun kullanım", "Ödün / dikkat"],
              en: ["Browser", "Best use", "Trade-off / caveat"]
            },
            rows: {
              tr: [
                ["Firefox + uBlock Origin", "Günlük kullanım, bankacılık, iş", "Varsayılan ayarlar orta düzey; ETP'yi Katı yapın, telemetriyi kapatın"],
                ["LibreWolf", "Hazır sertleştirilmiş masaüstü tarayıcı", "Bazı siteler bozulabilir; Google hesabı senkronizasyonu yok"],
                ["Mullvad Browser", "İz bırakmadan gezinme, araştırma", "VPN veya Tor arkasında anlamlı; eklenti eklemek parmak izini bozar"],
                ["Tor Browser", "Hassas araştırma, sansür ve anonimlik", "Yavaş; hesaba giriş yapmak anonimliği bozar"],
                ["Brave", "Chromium uyumluluğu isteyenler", "Reklam ağı kapatılabilir; kaynak kod denetimi ve tartışmalar var"],
                ["Chrome / Edge", "Yalnızca kurumsal zorunluluk varsa", "Varsayılan veri toplama yüksek; ayrı profil kullanın"]
              ],
              en: [
                ["Firefox + uBlock Origin", "Daily use, banking, work", "Default settings are moderate; set ETP to Strict, disable telemetry"],
                ["LibreWolf", "Ready-hardened desktop browser", "Some sites may break; no Google account sync"],
                ["Mullvad Browser", "Low-footprint browsing and research", "Makes sense behind a VPN or Tor; extra extensions break fingerprint uniformity"],
                ["Tor Browser", "Sensitive research, censorship, anonymity", "Slow; signing into an account breaks anonymity"],
                ["Brave", "When Chromium compatibility is needed", "Ad network can be turned off; audits and controversies exist"],
                ["Chrome / Edge", "Only when required by work", "High default data collection; use a separate profile"]
              ]
            }
          },
          {
            type: "checklist",
            items: [
              {
                tr: "uBlock Origin kurun (Firefox, Chrome, Edge; Manifest V3 nedeniyle Chromium'da işlevi sınırlı olabilir). Reklam, izleyici ve zararlı alan adlarını büyük ölçüde engeller.",
                en: "Install uBlock Origin (Firefox, Chrome, Edge; its capabilities may be limited under Manifest V3 in Chromium). It blocks most ads, trackers, and malicious domains."
              },
              {
                tr: "Firefox'ta Ayarlar > Gizlilik ve Güvenlik bölümünde Gelişmiş İzleyici Korumayı “Katı” yapın; “Kendi kendine imzalı sertifikalar” ve HTTPS-only modunu açın.",
                en: "In Firefox Settings > Privacy & Security, set Enhanced Tracking Protection to “Strict”; enable “Only HTTPS” and HTTPS-Only mode."
              },
              {
                tr: "Telemetri ve araştırma verilerini kapatın: Firefox'ta about:config içinde toolkit.telemetry.enabled, datareporting.healthreport.uploadEnabled ve browser.ping-centre.telemetry değerlerini false yapın.",
                en: "Disable telemetry and studies: in Firefox about:config, set toolkit.telemetry.enabled, datareporting.healthreport.uploadEnabled, and browser.ping-centre.telemetry to false."
              },
              {
                tr: "İş, alışveriş, bankacılık ve kişisel sosyal medya için ayrı profiller veya çoklu hesap konteynerleri (Multi-Account Containers) kullanın; bir sitedeki çerez diğerine sızmasın.",
                en: "Use separate profiles or Multi-Account Containers for work, shopping, banking, and personal social media so cookies from one site cannot leak into another."
              },
              {
                tr: "Eklenti sayısını minimumda tutun ve yalnızca açık kaynak, aktif geliştirilen, gereksiz izin istemeyen eklentileri kurun. Eklentiler en sık kullanılan kimlik avı vektörlerinden biridir.",
                en: "Keep the number of extensions to a minimum and install only open-source, actively maintained add-ons that request few permissions. Extensions are one of the most common phishing vectors."
              },
              {
                tr: "Gizlilik dostu bir arama motoru seçin (sonraki bölümde) ve adres çubuğunda gelen arama önerilerini kapatın.",
                en: "Pick a privacy-friendly search engine (next section) and turn off search suggestions coming from the address bar."
              },
              {
                tr: "Tarayıcınızı ve eklentilerinizi otomatik güncellemede tutun; çoğu istismar bilinen eski sürüm açıkları üzerinden çalışır.",
                en: "Keep your browser and extensions on automatic updates; most exploits target known vulnerabilities in outdated versions."
              }
            ]
          },
          {
            type: "callout",
            tone: "warn",
            title: {
              tr: "Gizli pencere izlenmediğiniz anlamına gelmez",
              en: "Incognito mode does not mean you are not tracked"
            },
            text: {
              tr: "Gizli/özel pencere yalnızca yerel geçmişi ve çerezleri oturum sonunda siler. İnternet servis sağlayıcınız, işyeri ağınız, ziyaret ettiğiniz siteler ve parmak iziniz sizi görmeye devam eder. Gizli pencerede oturum açmak da hesabınızı o siteye ve reklam ağına bağlar.",
              en: "Private/incognito windows only clear local history and cookies when the session ends. Your ISP, workplace network, visited sites, and fingerprint still see you. Logging into an account in a private window also links it to that site and its ad network."
            }
          },
          {
            type: "callout",
            tone: "info",
            title: {
              tr: "Parmak izinizi kendiniz test edin",
              en: "Test your own fingerprint"
            },
            text: {
              tr: "EFF'in Cover Your Tracks (coveryourtracks.eff.org) ve AmIUnique (amiunique.org) siteleri tarayıcınızın ne kadar ayırt edilebilir olduğunu gösterir. Sonuç “benzersiz” çıkıyorsa reklam engelleyici tek başına yetmiyor demektir; LibreWolf, Mullvad Browser veya Tor Browser deneyin ve eklenti parmak izinizi azaltın.",
              en: "The EFF's Cover Your Tracks (coveryourtracks.eff.org) and AmIUnique (amiunique.org) show how distinguishable your browser is. If the result is “unique”, a content blocker alone is not enough; try LibreWolf, Mullvad Browser, or Tor Browser and reduce your extension fingerprint."
            }
          }
        ]
      },
      {
        id: "search-and-data-brokers",
        icon: "globe",
        title: {
          tr: "Arama motorları, veri simsarları ve hesap temizliği",
          en: "Search engines, data brokers, and account cleanup"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "Arama geçmişi, bir kişinin ilgi alanları, sağlık endişeleri, siyasi görüşleri ve hatta borç durumu hakkında şaşırtıcı derecede ayrıntılı bir profil sunar. Google, aramaları reklam hedeflemesi için kullanır; ayrıca çerezler, girişli hesaplar ve reklam kimlikleri üzerinden diğer sitelerdeki davranışlarla birleştirir. Arama motorunuzu değiştirmek tek başına yeterli olmasa da veri toplama yüzeyini belirgin biçimde daraltır.",
              en: "Search history paints a surprisingly detailed profile of a person's interests, health worries, political views, and even debt situation. Google uses searches for ad targeting and links them with behaviour on other sites through cookies, signed-in accounts, and advertising IDs. Changing search engines alone is not enough, but it noticeably reduces the data-collection surface."
            }
          },
          {
            type: "table",
            headers: {
              tr: ["Arama motoru", "Öne çıkanlar", "Notlar"],
              en: ["Search engine", "Highlights", "Notes"]
            },
            rows: {
              tr: [
                ["DuckDuckGo", "Kolay varsayılan, Bing tabanlı sonuçlar, temiz arayüz", "Microsoft ile anlaşma nedeniyle bazı aramalarda reklam ortaklığı tartışmaları var"],
                ["Startpage", "Google sonuçlarını proxy üzerinden, izlemeden sunar", "Bağımsız denetim önemli; bazı özellikler ücretli"],
                ["Brave Search", "Bağımsız dizin, reklamları kapatılabilir", "Bazı sonuçlar kalite olarak geride kalabilir"],
                ["SearXNG (kendi örneğiniz)", "Tam kontrol, sorguları karıştırır, kendi sunucunuzda", "Kurulum ve bakım gerektirir; halka açık örneklerin güvenilirliği değişir"],
                ["Google / Yandex / Bing", "En iyi sonuç kalitesi, harita ve çeviri ekosistemi", "Varsayılan olarak en yüksek profil oluşturma; girişsiz ve reklam ayarları kapalı kullanın"]
              ],
              en: [
                ["DuckDuckGo", "Easy default, Bing-based results, clean interface", "Some ad-partnership controversies with Microsoft"],
                ["Startpage", "Serves Google results through a proxy without tracking", "Independent audits matter; some features are paid"],
                ["Brave Search", "Independent index, ads can be turned off", "Some results may lag in quality"],
                ["SearXNG (self-hosted)", "Full control, mixes queries, runs on your own server", "Requires setup and maintenance; public instances vary in trustworthiness"],
                ["Google / Yandex / Bing", "Best result quality, maps and translation ecosystem", "Highest default profiling; use signed out with ad settings off"]
              ]
            }
          },
          {
            type: "checklist",
            items: [
              {
                tr: "Google hesabınız varsa Etkinlik Denetimi'nde Web ve Uygulama Etkinliği, Konum Geçmişi ve YouTube Geçmişi için otomatik silme süresini (3/18 ay) açın veya geçmişi duraklatın.",
                en: "If you have a Google account, enable auto-delete (3/18 months) or pause Web & App Activity, Location History, and YouTube History in Activity Controls."
              },
              {
                tr: "Google, Meta, TikTok, X gibi platformlarda reklam kişiselleştirmeyi kapatın ve “reklam kimliği”ni sıfırlayın; telefon ayarlarından reklam kimliğini silin.",
                en: "Turn off ad personalisation on Google, Meta, TikTok, and X, and reset your advertising ID; delete the advertising ID in phone settings."
              },
              {
                tr: "Kullanmadığınız hesapları kapatın. Silmeden önce fotoğraf ve belgelerinizi indirin; JustDeleteMe benzeri dizinler hangi hizmetin nasıl kapatılacağını gösterir.",
                en: "Close accounts you no longer use. Download photos and documents first; directories such as JustDeleteMe show how to close each service."
              },
              {
                tr: "Veri ihlali kontrolü yapın: haveibeenpwned.com adresinde e-posta adreslerinizi sorgulayın; sızan hesapların parolalarını ve oturumlarını değiştirin.",
                en: "Check for breaches: look up your email addresses on haveibeenpwned.com and change the passwords and sessions of any leaked accounts."
              },
              {
                tr: "Veri simsarlarına karşı: Türkiye'de KVKK kapsamında veri sorumlusuna başvurarak hangi verilerinizin işlendiğini öğrenme, düzeltme ve silinmesini talep etme hakkınız vardır. Yurt dışındaki simsarlar için opt-out formlarını veya DeleteMe/Optery gibi ücretli temizlik hizmetlerini değerlendirin.",
                en: "Against data brokers: under Turkish data protection law (KVKK) you can ask a data controller what is processed and request correction or deletion. For foreign brokers, consider opt-out forms or paid removal services such as DeleteMe or Optery."
              },
              {
                tr: "Sosyal medyada “herkese açık” paylaşımlarınızı gözden geçirin; eski gönderilerde adres, okul, işyeri, araç plakası ve konum etiketi kalmış olabilir.",
                en: "Review your public social-media posts; old ones may still reveal your address, school, workplace, licence plate, or location tags."
              }
            ]
          },
          {
            type: "callout",
            tone: "tip",
            title: {
              tr: "Aramada oturum açmayın",
              en: "Stay signed out when searching"
            },
            text: {
              tr: "Arama motorunuzda oturum açtığınız anda tüm aramalarınız kimliğinize bağlanır. Gizlilik odaklı bir motoru varsayılan yapın, alternatif olarak başka bir tarayıcıda oturumsuz arama yapın ve tarayıcının arama çubuğu önerilerini kapatın. Özellikle sağlık, hukuk ve finans aramalarını ayrı bir profilde yapmak iyi bir alışkanlıktır.",
              en: "The moment you sign in to your search engine, every query is tied to your identity. Make a privacy-focused engine your default, use a separate browser profile for signed-out searching, and turn off search-bar suggestions. Keeping health, legal, and financial searches in a dedicated profile is a good habit."
            }
          }
        ]
      },
      {
        id: "email-and-messaging",
        icon: "mail",
        title: {
          tr: "E-posta, e-posta diğer adları ve şifreli mesajlaşma",
          en: "Email, email aliases, and encrypted messaging"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "E-posta adresiniz dijital kimliğinizin anahtarıdır: parola sıfırlama bağlantıları, faturalar, banka yazışmaları ve kişisel belgeler oraya gelir. Bu yüzden e-posta hesabınız diğer tüm hesaplardan daha güçlü korunmalı, hatta ayrı bir e-posta ile kurtarma yapılandırılmalıdır. Aynı zamanda e-posta adresinizi her siteye vermek yerine bir hizmete özel diğer ad (alias) kullanmak, hangi sitenin veri sattığını da size gösterir.",
              en: "Your email address is the key to your digital identity: password-reset links, invoices, bank correspondence, and personal documents all arrive there. That is why your email account should be protected more strongly than any other, even with a separate recovery address. Using a per-service alias instead of handing out your real address also shows you which sites sell data."
            }
          },
          {
            type: "table",
            headers: {
              tr: ["Hizmet", "Ne sunar?", "Not"],
              en: ["Service", "What it offers", "Note"]
            },
            rows: {
              tr: [
                ["Proton Mail", "Uçtan uca şifreli posta kutusu, İsviçre merkezli, diğer ad desteği", "Ücretsiz katman sınırlı; alan adı ve ek özellikler ücretli"],
                ["Tuta", "Şifreli takvim ve kişilerle birlikte çalışır", "Ekosistem küçük; bazı istemcilerle uyumluluk sınırlı"],
                ["Posteo / mailbox.org", "Almanya merkezli, düşük maliyet, ek diğer ad ve takvim", "Arayüz daha sade; ekosistem dışı özellikler az"],
                ["SimpleLogin / addy.io / Firefox Relay", "Site başına rastgele e-posta adresi", "Yönlendirme hizmetine güvenmek gerekir; bazı siteler engelleyebilir"],
                ["Gmail / Outlook", "Ücretsiz, entegre, tanıdık", "İçerik taranır ve profil oluşturmada kullanılır; hassas işler için ideal değil"]
              ],
              en: [
                ["Proton Mail", "End-to-end encrypted mailbox, Swiss-based, alias support", "Free tier is limited; custom domains and extras are paid"],
                ["Tuta", "Encrypted calendar and contacts included", "Small ecosystem; limited client compatibility"],
                ["Posteo / mailbox.org", "German-based, low cost, extra aliases and calendar", "Plainer interface; fewer outside integrations"],
                ["SimpleLogin / addy.io / Firefox Relay", "Random email address per site", "You trust the forwarding service; some sites block them"],
                ["Gmail / Outlook", "Free, integrated, familiar", "Content is scanned and used for profiling; not ideal for sensitive matters"]
              ]
            }
          },
          {
            type: "table",
            headers: {
              tr: ["Mesajlaşma", "Uçtan uca şifreleme", "Meta veri / yedek"],
              en: ["Messaging", "End-to-end encryption", "Metadata / backup"]
            },
            rows: {
              tr: [
                ["Signal", "Varsayılan olarak tüm sohbetlerde", "Telefon numarası gerekir; artık kullanıcı adı destekleniyor; yedekler şifreli"],
                ["WhatsApp", "Sohbetlerde var", "Meta veri Meta'da; bulut yedeği varsayılan olarak şifresiz olabilir, uçtan uca şifreli yedek açın"],
                ["Telegram", "Yalnızca “gizli sohbetler” ve sesli aramalar", "Normal sohbetler bulutta şifrelenir ama Telegram erişebilir; varsayılan E2EE değil"],
                ["Element / Matrix", "Şifreli odalar destekler", "Sunucu seçimi önemli; meta veri sunucuda kalır"],
                ["SMS / RCS", "Yok", "Operatör ve cihaz üreticisi görebilir; 2FA dışında hassas içerik için uygun değil"]
              ],
              en: [
                ["Signal", "By default on all chats", "Phone number required; usernames now supported; backups encrypted"],
                ["WhatsApp", "In chats", "Metadata stays with Meta; cloud backup may be unencrypted by default, enable end-to-end encrypted backup"],
                ["Telegram", "Only “secret chats” and voice calls", "Regular chats are encrypted in the cloud but Telegram can access them; no E2EE by default"],
                ["Element / Matrix", "Supports encrypted rooms", "Server choice matters; metadata stays on the server"],
                ["SMS / RCS", "None", "Visible to carrier and device vendor; unsuitable for sensitive content beyond 2FA"]
              ]
            }
          },
          {
            type: "steps",
            items: [
              {
                tr: "Günlük mesajlaşmanızı Signal'e taşıyın; kullanıcı adı ayarlayıp numaranızı gizleyebilirsiniz. Kaybolan mesajların süresini ihtiyacınıza göre ayarlayın.",
                en: "Move your daily messaging to Signal; set a username to hide your number. Set disappearing-message timers to suit your needs."
              },
              {
                tr: "WhatsApp kullanmak zorundaysanız: Ayarlar > Sohbetler > Sohbet Yedeği bölümünde “Uçtan uca şifreli yedek” seçeneğini açın ve yedek anahtarını güvenle saklayın.",
                en: "If you must use WhatsApp: enable “End-to-end encrypted backup” under Settings > Chats > Chat Backup and store the backup key safely."
              },
              {
                tr: "Alışveriş, forum ve tek kullanımlık kayıtlar için e-posta diğer adı üretin; her sitede farklı adres kullanmak sızıntıları izole eder.",
                en: "Generate email aliases for shopping, forums, and one-off signups; a different address per site isolates breaches."
              },
              {
                tr: "E-posta istemcinizde uzak içerikleri (izleme pikselleri) varsayılan olarak engelleyin; Thunderbird'de bu ayar Gizlilik bölümündedir.",
                en: "Block remote content (tracking pixels) by default in your email client; in Thunderbird this is in the Privacy section."
              },
              {
                tr: "Gizli belge veya hassas yazışma gönderecekseniz önce uçtan uca şifreli bir kanal (Signal) veya dosya için şifreli arşiv (GPG/age) kullanın; sadece HTTPS'in içerik gizliliği sağladığına güvenmeyin.",
                en: "For confidential documents or sensitive correspondence, use an end-to-end encrypted channel (Signal) or an encrypted archive (GPG/age); do not rely on HTTPS alone for end-to-end confidentiality."
              }
            ]
          },
          {
            type: "callout",
            tone: "warn",
            title: {
              tr: "E-posta şifrelemesi uçtan uca değildir",
              en: "Email encryption is not end-to-end by default"
            },
            text: {
              tr: "Proton Mail gibi hizmetlerde bile iki Proton kullanıcısı arasındaki posta uçtan uca şifrelidir, ancak dışarıya gönderilen veya dışarıdan gelen postalar genelde PGP olmadan şifrelenmez. Gerçek uçtan uca gizlilik için mesajlaşmada Signal, e-postada ise PGP/OpenPGP veya S/MIME ile ek şifreleme gerekir; çoğu kişi için pratik çözüm hassas konuşmayı Signal'e taşımaktır.",
              en: "Even on services like Proton Mail, mail between two Proton users is end-to-end encrypted, but messages leaving or entering the service are usually not encrypted without PGP. True end-to-end confidentiality needs Signal for messaging and additional PGP/OpenPGP or S/MIME encryption for email; for most people the practical answer is moving sensitive conversations to Signal."
            }
          },
          {
            type: "links",
            title: {
              tr: "İlgili PickFOSS sayfaları",
              en: "Related PickFOSS pages"
            },
            items: [
              {
                href: "app.html?id=thunderbird",
                label: "Thunderbird",
                text: {
                  tr: "Açık kaynak e-posta istemcisi ve OpenPGP desteği",
                  en: "Open-source email client with OpenPGP support"
                }
              },
              {
                href: "app.html?id=element",
                label: "Element",
                text: {
                  tr: "Matrix tabanlı şifreli mesajlaşma",
                  en: "Matrix-based encrypted messaging"
                }
              },
              {
                href: "app.html?id=gnupg",
                label: "GnuPG",
                text: {
                  tr: "E-posta ve dosya şifreleme için OpenPGP araçları",
                  en: "OpenPGP tools for email and file encryption"
                }
              }
            ]
          }
        ]
      },
      {
        id: "operating-system",
        icon: "monitor",
        title: {
          tr: "İşletim sistemi ve telemetri: Windows, macOS ve Linux",
          en: "Operating system and telemetry: Windows, macOS, and Linux"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "İşletim sistemi, hangi uygulamaların çalışabileceğini ve hangi verilerin toplanabileceğini belirleyen temel katmandır. Windows 11 varsayılan olarak tanılama verisi, reklam kimliği, etkinlik geçmişi ve bulut bütünleşmesiyle gelir; birçok ayar kapatılabilse de tamamı sınırlıdır. macOS görece daha az telemetri toplar ancak Apple ekosistemine bağlıdır. Linux dağıtımları ise kaynak kodunun denetlenebilir olması ve bağımsız paket yönetimiyle daha fazla kontrol sunar; ancak Linux kullanmak tek başına sizi izlenmez yapmaz.",
              en: "The operating system is the foundation layer that decides which apps can run and which data can be collected. Windows 11 ships with diagnostic data, an advertising ID, activity history, and cloud integration by default; many settings can be disabled, though not completely. macOS collects relatively less telemetry but ties you to the Apple ecosystem. Linux distributions offer more control through auditable source code and independent package management, but using Linux alone does not make you untracked."
            }
          },
          {
            type: "table",
            headers: {
              tr: ["Seçenek", "Gizlilik profili", "Kimler için?"],
              en: ["Option", "Privacy profile", "Who is it for?"]
            },
            rows: {
              tr: [
                ["Linux Mint / Fedora", "Telemetri yok veya minimum; günlük kullanım", "Windows'tan geçenler, ofis ve internet işleri"],
                ["Debian", "Kararlı, yalın, topluluk odaklı", "Sunucu ve sade masaüstü isteyenler"],
                ["Tails", "USB'den çalışır, iz bırakmaz, Tor'a yönlendirir", "Hassas seyahat ve araştırma"],
                ["Qubes OS", "Uygulamaları ayrı sanal makinelere böler", "Yüksek güvenlik ihtiyacı olan gazeteci/araştırmacılar"],
                ["Windows 11 (sertleştirilmiş)", "Varsayılan yoğun; ayarlarla azaltılır", "Windows'a mecbur olanlar; mümkünse ayrı kullanıcı, yerel hesap, Recall kapalı"],
                ["macOS (sertleştirilmiş)", "Orta; Apple ekosistemi", "Apple donanımı kullananlar; FileVault, Lockdown Mode, ADP ile"]
              ],
              en: [
                ["Linux Mint / Fedora", "No or minimal telemetry; daily use", "Windows switchers, office and internet tasks"],
                ["Debian", "Stable, lean, community-driven", "Servers and simple desktops"],
                ["Tails", "Runs from USB, leaves no trace, routes through Tor", "Sensitive travel and research"],
                ["Qubes OS", "Splits apps into separate virtual machines", "Journalists and researchers with high security needs"],
                ["Windows 11 (hardened)", "Heavy defaults; reduced by settings", "Those tied to Windows; use a local account, separate user, Recall off"],
                ["macOS (hardened)", "Moderate; Apple ecosystem", "Apple hardware users; with FileVault, Lockdown Mode, ADP"]
              ]
            }
          },
          {
            type: "checklist",
            items: [
              {
                tr: "Windows 11: Ayarlar > Gizlilik ve güvenlik bölümünde reklam kimliğini, tanılama verisini, etkinlik geçmişini, konum ve çağrı izlemesini gözden geçirin; Kişiselleştirilmiş deneyimleri kapatın.",
                en: "Windows 11: under Settings > Privacy & security, review the advertising ID, diagnostic data, activity history, location, and call logging; turn off personalised experiences."
              },
              {
                tr: "Windows 11: Yerel hesapla oturum açın veya Microsoft hesabını zorunlu kılan kurulumu atlatın; Copilot/Recall açıksa kapatın; oturum açma ekranında ve uyku sonrası parola isteyin.",
                en: "Windows 11: sign in with a local account or bypass the Microsoft-account setup; turn off Copilot/Recall if enabled; require a password on the lock screen and after sleep."
              },
              {
                tr: "Windows 11: BitLocker/Cihaz Şifrelemesi'ni açın; kurtarma anahtarını kaydedin. Gereksiz varsayılan uygulamaları kaldırın, izinleri (mikrofon, kamera, konum, pano) uygulama bazında kısın.",
                en: "Windows 11: enable BitLocker/Device Encryption and save the recovery key. Remove unnecessary default apps and restrict permissions (microphone, camera, location, clipboard) per app."
              },
              {
                tr: "macOS: FileVault'u açın, iCloud Gelişmiş Veri Koruması'nı etkinleştirin, Safari'de İzleme Önleme'yi ve Gizlilik Raporu'nu kontrol edin. Yüksek risk altındaysanız Lockdown Mode'u açın.",
                en: "macOS: enable FileVault and iCloud Advanced Data Protection, and check Safari's Tracking Prevention and Privacy Report. Turn on Lockdown Mode if you are at high risk."
              },
              {
                tr: "Linux: dağıtımınızın telemetri paketlerini kaldırın (ör. ubuntu-report, popularity-contest); Snap'te ölçüm verisi istemeyebilirsiniz. Flatpak izinlerini Flatseal ile kısın.",
                en: "Linux: remove your distribution's telemetry packages (e.g. ubuntu-report, popularity-contest); you may want to opt out of Snap metrics. Restrict Flatpak permissions with Flatseal."
              },
              {
                tr: "Güvenlik duvarını açın: Linux'ta UFW varsayılan olarak çoğu dağıtımda kapalıdır; gelen bağlantıları reddedin.",
                en: "Enable the firewall: UFW is off by default on many Linux distributions; deny incoming connections."
              },
              {
                tr: "Yükseltmeleri otomatikleştirin: güvenlik güncellemelerini geciktirmemek, en büyük gizlilik ve güvenlik kazancıdır.",
                en: "Automate updates: not postponing security updates is the biggest privacy and security win."
              }
            ]
          },
          {
            type: "code",
            label: {
              tr: "Linux'ta temel güvenlik duvarı ve telemetri kontrolü",
              en: "Basic firewall and telemetry check on Linux"
            },
            text: "sudo apt install ufw\nsudo ufw default deny incoming\nsudo ufw default allow outgoing\nsudo ufw enable\nsudo ufw status verbose\nflatpak list --app",
            note: {
              tr: "UFW komutları Debian/Ubuntu/Pardus/Mint içindir; Fedora'da firewalld kullanılır. flatpak list --app yüklü uygulamaları gösterir; izinleri Flatseal ile ayrıntılı düzenleyebilirsiniz.",
              en: "UFW commands are for Debian/Ubuntu/Pardus/Mint; Fedora uses firewalld. flatpak list --app lists installed apps; permissions can be edited in detail with Flatseal."
            }
          },
          {
            type: "callout",
            tone: "warn",
            title: {
              tr: "Linux da otomatik olarak gizli değildir",
              en: "Linux is not automatically private"
            },
            text: {
              tr: "Dağıtım değiştirmek tarayıcı parmak izinizi, İSS'nizin gördüklerini veya çevrimiçi hesaplarınıza girdiğiniz bilgileri değiştirmez. Linux'un avantajı kontrol ve denetlenebilirliktir; bunu kullanmak için güncellemeleri yapmak, gereksiz servisleri kapatmak, Flatpak izinlerini gözden geçirmek ve tarayıcı sertleştirmesini uygulamak gerekir. Ayrıca üçüncü taraf PPA'lar ve rastgele kurulum betikleri güvenlik riskini artırır.",
              en: "Switching distributions does not change your browser fingerprint, what your ISP sees, or the information you type into online accounts. Linux's advantage is control and auditability; realising it requires applying updates, disabling unnecessary services, reviewing Flatpak permissions, and hardening the browser. Third-party PPAs and random install scripts also increase risk."
            }
          }
        ]
      },
      {
        id: "dns-vpn-tor",
        icon: "network",
        title: {
          tr: "DNS, VPN ve Tor: neyi gizler, neyi gizlemez?",
          en: "DNS, VPN, and Tor: what they hide and what they do not"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "İnternete bağlandığınızda trafiğiniz İSS'inizden geçer. HTTPS sayfa içeriğini şifreler ama İSS yine de hangi alan adlarına bağlandığınızı (DNS sorguları ve TLS el sıkışmasındaki SNI), ne kadar veri kullandığınızı ve ne zaman bağlandığınızı görebilir. Şifreli DNS (DoH/DoT) alan adı sorgularını İSS'den gizler; VPN tüm trafiği farklı bir sunucudan yönlendirir ama güvenilir bir VPN seçmeniz gerekir. Tor ise trafiği üç aktör üzerinden dolandırarak sizi ağ düzeyinde daha güçlü biçimde anonimleştirir.",
              en: "When you connect to the internet, your traffic passes through your ISP. HTTPS encrypts page contents, but your ISP can still see which domains you connect to (DNS queries and the SNI in the TLS handshake), how much data you use, and when you connect. Encrypted DNS (DoH/DoT) hides domain lookups from the ISP; a VPN routes all traffic through another server, but you must choose a trustworthy VPN. Tor bounces traffic through three relays, giving much stronger network-level anonymity."
            }
          },
          {
            type: "table",
            headers: {
              tr: ["DNS sağlayıcısı", "Özellik", "Not"],
              en: ["DNS provider", "Feature", "Note"]
            },
            rows: {
              tr: [
                ["Quad9 (9.9.9.9)", "Kötü amaçlı alan adlarını engeller, günlük tutmaz", "Türkiye'den erişimi genelde sorunsuz; DoH/DoT destekli"],
                ["Mullvad DNS", "Reklam ve izleyici engelleme seçenekleri", "Mullvad hesabı olmadan da bazı uç noktaları kullanılabilir"],
                ["NextDNS", "Özelleştirilebilir engelleme listeleri, istatistik", "Hesap oluşturmanız gerekir; ücretsiz kota sınırlı"],
                ["AdGuard DNS", "Reklam engelleme odaklı", "Filtre hataları nadiren site bozabilir"],
                ["İSS / modem varsayılanı", "Kurulum kolay", "Sorgular İSS'de kayıtlı olabilir; sansür veya yönlendirme riski"]
              ],
              en: [
                ["Quad9 (9.9.9.9)", "Blocks malicious domains, no logging", "Generally reachable from Turkey; supports DoH/DoT"],
                ["Mullvad DNS", "Ad and tracker blocking options", "Some endpoints work without a Mullvad account"],
                ["NextDNS", "Customisable blocklists and statistics", "Requires an account; free quota is limited"],
                ["AdGuard DNS", "Ad-blocking focused", "Filter mistakes can occasionally break a site"],
                ["ISP / modem default", "Easy setup", "Queries may be logged at the ISP; risk of censorship or redirection"]
              ]
            }
          },
          {
            type: "table",
            headers: {
              tr: ["Araç", "Neyi gizler?", "Neyi gizlemez?"],
              en: ["Tool", "What it hides", "What it does not hide"]
            },
            rows: {
              tr: [
                ["Şifreli DNS (DoH/DoT)", "Alan adı sorgularını İSS'den", "Bağlandığınız IP'leri ve SNI'yı; DNS sağlayıcınız sorguları yine görür"],
                ["Güvenilir VPN", "IP adresinizi ve trafiğinizi İSS'den", "VPN sağlayıcısı trafiğinizi görür; oturum açtığınız hesaplar kimliğinizi gösterir"],
                ["Tor Browser", "IP adresinizi ve siteyle doğrudan bağlantınızı", "Giriş yaptığınız hesap, indirdiğiniz dosyalar, özel eklentiler anonimliği bozar"],
                ["Proxy", "Yalnızca belirli uygulamada IP'yi", "Trafiği şifrelemez; çoğu zaman güvenilirliği düşüktür"]
              ],
              en: [
                ["Encrypted DNS (DoH/DoT)", "Domain lookups from the ISP", "IPs and SNI you connect to; your DNS provider still sees queries"],
                ["Trusted VPN", "Your IP address and traffic from the ISP", "The VPN provider sees your traffic; accounts you sign into reveal identity"],
                ["Tor Browser", "Your IP address and direct connection to the site", "Accounts you sign into, downloaded files, custom extensions break anonymity"],
                ["Proxy", "IP address in one application only", "Does not encrypt traffic; trustworthiness is often low"]
              ]
            }
          },
          {
            type: "code",
            label: {
              tr: "DNS ve ağ durumunu kontrol etme (Linux)",
              en: "Check DNS and network status (Linux)"
            },
            text: "resolvectl status\nresolvectl query example.com\nnmcli device show | grep -i DNS\nsudo apt install wireguard",
            note: {
              tr: "resolvectl status etkin DNS sunucularını ve DoT/DoH desteğini gösterir. WireGuard istemcisi kurduktan sonra sağlayıcınızın .conf dosyasını sudo wg-quick up wg0 ile etkinleştirebilirsiniz; dosyayı yalnızca güvendiğiniz yerden alın.",
              en: "resolvectl status shows the active DNS servers and DoT/DoH support. After installing the WireGuard client, activate your provider's .conf file with sudo wg-quick up wg0; only obtain the file from a trusted source."
            }
          },
          {
            type: "callout",
            tone: "warn",
            title: {
              tr: "Ücretsiz VPN'lerin çoğu ürün değil, veridir",
              en: "Most free VPNs are not the product, you are"
            },
            text: {
              tr: "“Ücretsiz VPN” reklamlarıyla sunulan uygulamaların önemli bir kısmı gelirini kullanıcı verilerini satmaktan veya reklam enjeksiyonundan sağlar; bazıları zararlı yazılım içerir. VPN sağlayıcınızın merkezi, iş modeli, bağımsız denetimleri ve açık kaynak istemcileri önemlidir. VPN ayrıca tarayıcı parmak izinizi veya çerezlerle izlenmenizi engellemez; yalnızca ağ katmanında IP görünürlüğünü değiştirir.",
              en: "Many apps advertised as “free VPNs” make money by selling user data or injecting ads, and some contain malware. Your VPN provider's jurisdiction, business model, independent audits, and open-source clients matter. A VPN also does not stop browser fingerprinting or cookie tracking; it only changes IP visibility at the network layer."
            }
          },
          {
            type: "callout",
            tone: "info",
            title: {
              tr: "Tor anonimlik ister disiplin",
              en: "Tor anonymity demands discipline"
            },
            text: {
              tr: "Tor Browser'ı yalnızca indirip açmak sizi korumaz: pencere boyutunu değiştirmek, ekstra eklenti kurmak, hesaba giriş yapmak veya Tor üzerinden normal tarayıcıyla aynı siteye giriş yapmak anonimliği bozar. Gerçekten anonimlik gerekiyorsa Tails gibi tüm sistemi geçici hale getiren bir çözüm düşünün; günlük gizlilik için ise güvenilir VPN + DoH + sertleştirilmiş tarayıcı çoğu senaryoda yeterlidir.",
              en: "Simply downloading and opening Tor Browser does not protect you: resizing the window, adding extensions, signing in, or logging into the same site you visit normally breaks anonymity. If you truly need anonymity, consider a solution that makes the whole system amnesic such as Tails; for everyday privacy, a trusted VPN + DoH + hardened browser is enough in most scenarios."
            }
          }
        ]
      },
      {
        id: "disk-encryption",
        icon: "hard-drive",
        title: {
          tr: "Disk ve dosya şifreleme: LUKS, VeraCrypt, Cryptomator",
          en: "Disk and file encryption: LUKS, VeraCrypt, Cryptomator"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "Cihazınız kaybolduğunda veya çalındığında verinizi koruyan son savunma hattı şifrelemedir. Tam disk şifreleme (Linux'ta LUKS, Windows'ta BitLocker, macOS'ta FileVault) diskteki her şeyi tek bir güçlü anahtarla kilitler; bilgisayar çalınmışsa bile parola veya kurtarma anahtarı olmadan veri okunamaz. Bulut dosyaları için ise istemci tarafında şifreleme yapan Cryptomator gibi araçlar gerekir, çünkü sağlayıcı zaten dosyanıza erişebilir.",
              en: "When a device is lost or stolen, encryption is the last line of defence for your data. Full-disk encryption (LUKS on Linux, BitLocker on Windows, FileVault on macOS) locks everything on the disk with one strong key; even if the computer is stolen, the data cannot be read without the passphrase or recovery key. For cloud files you need a tool that encrypts on the client side such as Cryptomator, because the provider has access to your files by default."
            }
          },
          {
            type: "table",
            headers: {
              tr: ["Çözüm", "Ne için?", "Not"],
              en: ["Solution", "Best for", "Note"]
            },
            rows: {
              tr: [
                ["LUKS2", "Linux tam disk/bölüm şifreleme", "Kurulumda tercih edin; başlık yedeği alın; kayıp parola kurtarılamaz"],
                ["VeraCrypt", "Taşınabilir şifreli kapsayıcı, çapraz platform", "Eski TrueCrypt uyumlu desteği var; kapsayıcıyı açmadan kullanır"],
                ["Cryptomator", "Bulut senkronizasyon klasörleri", "Dosya adları ve içerik şifreli; bulut sağlayıcı yalnızca boyut ve değişim görür"],
                ["GPG / age", "Tek dosya, yedek veya yazışma şifreleme", "Alıcı anahtarı veya güçlü parola gerekir; anahtar yönetimi önemli"],
                ["7-Zip / zstd şifreli arşiv", "Geçici paylaşım", "Güçlü parola ve güncel şifreleme (AES-256) seçin; dosya adları görünür olabilir"]
              ],
              en: [
                ["LUKS2", "Linux full-disk/partition encryption", "Choose during installation; back up the header; a lost passphrase is unrecoverable"],
                ["VeraCrypt", "Portable encrypted containers, cross-platform", "Supports legacy TrueCrypt volumes; mounts as a virtual drive"],
                ["Cryptomator", "Cloud-synced folders", "Names and contents are encrypted; the cloud provider sees only sizes and changes"],
                ["GPG / age", "Single files, backups, or correspondence", "Requires a recipient key or strong passphrase; key management matters"],
                ["7-Zip / zstd encrypted archive", "Ad-hoc sharing", "Use a strong passphrase and modern encryption (AES-256); filenames may remain visible"]
              ]
            }
          },
          {
            type: "code",
            label: {
              tr: "Linux'ta şifreli kapsayıcı oluşturma (LUKS)",
              en: "Create an encrypted container on Linux (LUKS)"
            },
            text: "sudo dd if=/dev/zero of=~/vault.img bs=1M count=2048\nsudo cryptsetup luksFormat ~/vault.img\nsudo cryptsetup open ~/vault.img vault\nsudo mkfs.ext4 /dev/mapper/vault\nsudo mount /dev/mapper/vault /mnt\n# when you are done\nsudo umount /mnt\nsudo cryptsetup close vault",
            note: {
              tr: "Bu adımlar 2 GB'lık bir dosya kapsayıcı oluşturur; gerçek disk bölümü için /dev/sdX kullanın ve verilerin yedekli olduğundan emin olun. luksFormat o bölümdeki her şeyi siler. Başlık yedeği: sudo cryptsetup luksHeaderBackup ~/vault.img --header-backup-file vault-header.img (bu dosyayı ayrı ve güvenli saklayın).",
              en: "These steps create a 2 GB file container; for a real disk partition use /dev/sdX and make sure data is backed up. luksFormat erases everything on that partition. Header backup: sudo cryptsetup luksHeaderBackup ~/vault.img --header-backup-file vault-header.img (store this file separately and securely)."
            }
          },
          {
            type: "code",
            label: {
              tr: "Tek dosyayı parolayla şifreleme (GPG)",
              en: "Encrypt a single file with a passphrase (GPG)"
            },
            text: "gpg --symmetric --cipher-algo AES256 --output gizli.pdf.gpg gizli.pdf\ngpg --decrypt --output gizli.pdf gizli.pdf.gpg",
            note: {
              tr: "Komut güçlü bir parola ister. Parolayı aynı kanaldan göndermeyin; alıcıya ayrı bir yoldan iletin. GPG'nin parola yöneticinizdeki anahtarla birlikte çalışmasını isterseniz gpg-agent kullanılır.",
              en: "The command prompts for a strong passphrase. Do not send the passphrase over the same channel; give it to the recipient separately. gpg-agent handles passphrase caching with your password manager."
            }
          },
          {
            type: "steps",
            items: [
              {
                tr: "Linux kurulumunda “Diski şifrele (LUKS)” seçeneğini işaretleyin; güçlü bir parola belirleyin ve yedek olarak bir kurtarma anahtarı veya ikinci parola ekleyin (cryptsetup luksAddKey).",
                en: "Tick “Encrypt disk (LUKS)” during Linux installation; set a strong passphrase and add a backup recovery key or second passphrase (cryptsetup luksAddKey)."
              },
              {
                tr: "Kurulumdan sonra LUKS başlığını yedekleyin ve yedeği şifreli bir USB'de veya çevrimdışı bir yerde saklayın. Başlık bozulursa parola işe yaramaz.",
                en: "After installation, back up the LUKS header and store it on an encrypted USB or offline location. If the header is corrupted, the passphrase is useless."
              },
              {
                tr: "Bulut depolamaya hassas dosya koyacaksanız önce Cryptomator kasasına veya şifreli bir arşive yerleştirin.",
                en: "Before placing sensitive files in cloud storage, put them in a Cryptomator vault or an encrypted archive."
              },
              {
                tr: "Yedek dosyalarınızı da şifreleyin; şifresiz bir yedek, diskinizi şifrelemeyi anlamsız kılar.",
                en: "Encrypt your backups too; an unencrypted backup makes encrypting your disk pointless."
              },
              {
                tr: "Şifreli diskte uyku (hibernation) kullanıyorsanız anahtarın diskte/swap'ta açık kalmadığından emin olun; şüpheliyseniz şifreli swap kullanın.",
                en: "If you use hibernation on an encrypted disk, ensure the key is not left on disk/swap; if unsure, use encrypted swap."
              }
            ]
          },
          {
            type: "callout",
            tone: "warn",
            title: {
              tr: "Şifrelemede parola kaybı = veri kaybı",
              en: "Lost passphrase = lost data"
            },
            text: {
              tr: "LUKS, VeraCrypt ve Cryptomator'da arka kapı yoktur; parolayı veya kurtarma anahtarını kaybederseniz veriye kimse, hatta üretici bile erişemez. Parolayı güvenli bir parola yöneticisinde ve çevrimdışı bir yedekte saklayın; düzenli olarak geri yükleme provası yapın. Cihaz açıkken veya oturum kilitsizken şifreleme sizi fiziksel erişimden korumaz; ekran kilidini de ihmal etmeyin.",
              en: "There is no back door in LUKS, VeraCrypt, or Cryptomator; if you lose the passphrase or recovery key, nobody — not even the vendor — can access the data. Store the passphrase in a secure password manager and an offline backup, and practise recovery regularly. Encryption does not protect you from physical access while the device is unlocked; do not neglect the screen lock."
            }
          },
          {
            type: "links",
            title: {
              tr: "İlgili PickFOSS sayfaları",
              en: "Related PickFOSS pages"
            },
            items: [
              {
                href: "app.html?id=cryptomator",
                label: "Cryptomator",
                text: {
                  tr: "Bulut dosyalarını istemci tarafında şifreleme",
                  en: "Client-side encryption for cloud files"
                }
              },
              {
                href: "app.html?id=veracrypt",
                label: "VeraCrypt",
                text: {
                  tr: "Çapraz platform şifreli disk kapsayıcıları",
                  en: "Cross-platform encrypted disk containers"
                }
              },
              {
                href: "app.html?id=gnupg",
                label: "GnuPG",
                text: {
                  tr: "Dosya ve e-posta şifreleme araçları",
                  en: "File and email encryption tools"
                }
              }
            ]
          }
        ]
      },
      {
        id: "network-security",
        icon: "wifi",
        title: {
          tr: "Ağ güvenliği: modem, Wi-Fi ve misafir ağı",
          en: "Network security: router, Wi-Fi, and guest network"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "Ev ağınız internete açılan ilk kapıdır. Varsayılan yönetici parolası değiştirilmemiş bir modem, güncellenmeyen firmware veya açık bırakılmış uzaktan yönetim, ağdaki tüm cihazları riske atar. Ayrıca akıllı ev cihazları gibi güvenlik güncellemesi almayan ürünler ayrı bir ağa alınmadığında bilgisayar ve telefonlarınızla aynı broadcast alanını paylaşır. Modem ayarlarına 15 dakika ayırmak, sonradan gelen birçok sorunu önler.",
              en: "Your home network is the first door to the internet. A router with the default admin password unchanged, outdated firmware, or remote management left open puts every device on the network at risk. Smart-home devices that do not receive security updates also share the same broadcast domain as your computers and phones unless they are separated. Spending 15 minutes on router settings prevents many problems later."
            }
          },
          {
            type: "checklist",
            items: [
              {
                tr: "Yönetici parolasını değiştirin; kullanıcı adı varsayılan admin yerine farklı bir şey olsun. Parolayı parola yöneticisine kaydedin.",
                en: "Change the admin password; use a username other than the default admin. Store the password in your password manager."
              },
              {
                tr: "Modem firmware'ini güncelleyin ve otomatik güncelleme varsa açın; üretici desteği bitmiş çok eski bir modemse değiştirmeyi planlayın.",
                en: "Update router firmware and enable auto-update if offered; if the vendor no longer supports a very old router, plan to replace it."
              },
              {
                tr: "Uzaktan yönetimi (WAN'dan yönetim) kapatın; yalnızca yerel ağdan erişilebilsin.",
                en: "Disable remote management from the WAN; allow admin access only from the local network."
              },
              {
                tr: "WPS'i kapatın, UPnP'yi mümkünse kapatın; gerekiyorsa oyun konsolu gibi tek cihaz için port yönlendirme tanımlayın.",
                en: "Disable WPS and, if possible, UPnP; if needed, add port forwarding only for a specific device such as a game console."
              },
              {
                tr: "Wi-Fi için WPA3 (destekleyen cihazlarda) veya en az WPA2-AES kullanın; WEP/TKIP ve eski WPS'ten kaçının.",
                en: "Use WPA3 (where devices support it) or at least WPA2-AES for Wi-Fi; avoid WEP/TKIP and legacy WPS."
              },
              {
                tr: "Misafir ağı oluşturun ve akıllı ev cihazlarını, ziyaretçileri oraya bağlayın; misafir ağı yerel cihazlara erişemesin (AP isolation).",
                en: "Create a guest network for smart-home devices and visitors; make sure it cannot reach local devices (AP isolation)."
              },
              {
                tr: "DNS sunucularını gizlilik odaklı sağlayıcıya çevirin (ör. Quad9 veya NextDNS) veya cihazlarda DoH/DoT kullanın.",
                en: "Point DNS to a privacy-focused provider (e.g. Quad9 or NextDNS) or use DoH/DoT on devices."
              },
              {
                tr: "Kullanmadığınız servisleri kapatın: kolay paylaşım (SMB/USB portu), telnet, uzaktan bakım özellikleri.",
                en: "Turn off services you do not use: easy sharing (SMB/USB port), telnet, remote support features."
              }
            ]
          },
          {
            type: "table",
            headers: {
              tr: ["Wi-Fi güvenliği", "Durum", "Yorum"],
              en: ["Wi-Fi security", "Status", "Comment"]
            },
            rows: {
              tr: [
                ["WPA3-SAE", "Önerilen", "Kaba kuvvet ve çevrimdışı saldırılara daha dayanıklı; eski cihazlar bağlanmayabilir"],
                ["WPA2-AES (CCMP)", "Kabul edilebilir", "WPA2-TKIP'ten kaçının; güçlü parola kullanın"],
                ["WPA / TKIP", "Eski", "Kırılabilir; yalnızca eski cihaz için geçici kullanın"],
                ["WEP", "Kullanmayın", "Dakikalar içinde kırılır"],
                ["Açık ağ + captive portal", "Riskli", "Yalnızca VPN veya HTTPS ile; cihaz izolasyonu varsa daha güvenli"]
              ],
              en: [
                ["WPA3-SAE", "Recommended", "More resistant to brute-force and offline attacks; older devices may not connect"],
                ["WPA2-AES (CCMP)", "Acceptable", "Avoid WPA2-TKIP; use a strong passphrase"],
                ["WPA / TKIP", "Legacy", "Breakable; use only temporarily for old devices"],
                ["WEP", "Do not use", "Broken within minutes"],
                ["Open network + captive portal", "Risky", "Only with a VPN or HTTPS; safer with client isolation"]
              ]
            }
          },
          {
            type: "code",
            label: {
              tr: "Linux'ta Wi-Fi MAC adresini rastgeleleştirme",
              en: "Randomise the Wi-Fi MAC address on Linux"
            },
            text: "nmcli connection show\nnmcli con modify \"EvWiFi\" wifi.cloned-mac-address random\nnmcli con up \"EvWiFi\"",
            note: {
              tr: "\"EvWiFi\" yerine kendi ağ adınızı yazın. random her bağlantıda yeni MAC üretir; bazı ağlar MAC tabanlı filtreleme yapıyorsa stable seçin. Kamu Wi-Fi ağlarında telefon ve dizüstülerde MAC rastgeleleştirmeyi açmak takip edilebilirliği azaltır.",
              en: "Replace \"EvWiFi\" with your own network name. random generates a new MAC on every connection; use stable if a network filters by MAC. Enabling MAC randomisation on phones and laptops on public Wi-Fi reduces trackability."
            }
          },
          {
            type: "callout",
            tone: "warn",
            title: {
              tr: "Halka açık Wi-Fi'de ne yapılmaz?",
              en: "What not to do on public Wi-Fi?"
            },
            text: {
              tr: "Kafe, otel ve havalimanı ağlarında bankacılık veya hassas hesap işlemlerini mümkünse erteleyin. Zorundaysanız güvenilir bir VPN kullanın, HTTPS olmayan sitelere giriş yapmayın ve sahte captive portal sayfalarının parola istemesine dikkat edin. Ücretsiz Wi-Fi adına benzeyen sahte erişim noktaları (evil twin) yaygındır; ağ adını personelden doğrulayın.",
              en: "In cafés, hotels, and airports, postpone banking or sensitive account work if possible. If you must, use a trusted VPN, never log into non-HTTPS sites, and beware fake captive portals asking for passwords. Rogue access points imitating free Wi-Fi names (evil twin) are common; verify the network name with staff."
            }
          },
          {
            type: "callout",
            tone: "tip",
            title: {
              tr: "Ağınızı haritalayın",
              en: "Map your own network"
            },
            text: {
              tr: "Modem arayüzündeki bağlı cihaz listesini tanımadığınız cihazlar için kontrol edin; tanımadığınız bir cihaz varsa Wi-Fi parolasını değiştirin ve misafir ağı izolasyonunu açın. Ayrıca ev ağınızda çalışan bir DNS filtresi (Pi-hole, AdGuard Home veya NextDNS) reklam ve izleyicileri tüm cihazlarda engeller; bu projenin ev sunucusu rehberinde Pi-hole kurulumu adım adım anlatılıyor.",
              en: "Check the modem's connected-device list for anything you do not recognise; if something is unknown, change the Wi-Fi password and enable guest-network isolation. A DNS filter on your home network (Pi-hole, AdGuard Home, or NextDNS) blocks ads and trackers on every device; this project's home-server guide walks through Pi-hole setup."
            }
          }
        ]
      },
      {
        id: "isolation",
        icon: "layers",
        title: {
          tr: "İzolasyon: profiller, sanal makineler ve kum havuzları",
          en: "Isolation: profiles, virtual machines, and sandboxes"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "Aynı tarayıcıda iş hesabınıza, kişisel e-postanıza ve şüpheli bir siteden indirdiğiniz dosyaya aynı oturumda erişmek, tüm bu dünyaları birbirine bağlar. İzolasyon (compartmentalization) ilkesi verileri ve kimlikleri ayırmak üzerine kuruludur: iş, kişisel, alışveriş ve hassas araştırma birbirinden ayrı profillerde veya makinelerde çalışır. Bu, hem reklam takibini hem de bir hesap ele geçirildiğinde yayılabilecek hasarı sınırlar.",
              en: "Using the same browser session for your work account, personal email, and a file downloaded from a sketchy site links all of those worlds together. The principle of compartmentalization is to separate data and identities: work, personal, shopping, and sensitive research run in distinct profiles or machines. This limits both ad tracking and the damage that can spread when one account is compromised."
            }
          },
          {
            type: "table",
            headers: {
              tr: ["Yöntem", "Neyi ayırır?", "Ne zaman kullanılır?"],
              en: ["Method", "What it separates", "When to use it"]
            },
            rows: {
              tr: [
                ["Tarayıcı profili / konteyner", "Çerezler, oturumlar, geçmiş", "Günlük iş ve kişisel kullanımı ayırmak için ilk adım"],
                ["Farklı tarayıcı veya cihaz", "Parmak izi ve hesap ilişkileri", "Bankacılık veya iş hesaplarını ayırmak"],
                ["Sanal makine (Boxes, VirtualBox, virt-manager)", "Tam işletim sistemi ve dosya sistemi", "Şüpheli yazılım denemek, ayrı kimlik yönetmek"],
                ["Flatpak / Flatseal", "Dosya, ağ, cihaz izinleri", "Masaüstü uygulamalarının erişimini sınırlamak"],
                ["Firejail / bubblewrap", "Uygulama dosya sistemi ve ağ erişimi", "Tarayıcı, PDF okuyucu gibi riskli uygulamaları sarmak"],
                ["Qubes OS", "Her uygulama ayrı VM, ekran penceresi bazlı", "Yüksek güvenlik ihtiyacı olan araştırmacı ve gazeteciler"],
                ["Tails", "Geçici, iz bırakmayan oturum + Tor", "Hassas seyahat, ödünç bilgisayar kullanımı"],
                ["Ayrı fiziksel cihaz", "Her şey; en güçlü sınır", "Yüksek riskli iş ve kişisel hayatı ayırmak"]
              ],
              en: [
                ["Browser profile / container", "Cookies, sessions, history", "First step to separate daily work and personal use"],
                ["Different browser or device", "Fingerprint and account relationships", "Separating banking or work accounts"],
                ["Virtual machine (Boxes, VirtualBox, virt-manager)", "Entire OS and filesystem", "Trying suspicious software or managing a separate identity"],
                ["Flatpak / Flatseal", "File, network, device permissions", "Limiting what desktop apps can access"],
                ["Firejail / bubblewrap", "Application filesystem and network access", "Wrapping risky apps such as browsers or PDF readers"],
                ["Qubes OS", "Each app in its own VM, window-level isolation", "Researchers and journalists with high security needs"],
                ["Tails", "Amnesic session + Tor", "Sensitive travel or using borrowed computers"],
                ["Separate physical device", "Everything; the strongest boundary", "Separating high-risk work from personal life"]
              ]
            }
          },
          {
            type: "steps",
            items: [
              {
                tr: "Firefox'ta en az iki profil oluşturun: “kişisel” ve “iş/alışveriş”. Firefox'ta about:profiles sayfasından yeni profil açabilir, masaüstü kısayollarına ayrı profil parametresi ekleyebilirsiniz.",
                en: "Create at least two Firefox profiles: “personal” and “work/shopping”. Open about:profiles in Firefox to add a new profile and add a separate profile argument to desktop shortcuts."
              },
              {
                tr: "Daha kolay bir yol: Multi-Account Containers eklentisiyle her siteyi farklı bir renkli konteynere atayın; aynı sekmede bile çerezler konteynerler arasında paylaşılmaz.",
                en: "An easier route: with the Multi-Account Containers extension, assign each site to a differently coloured container; cookies are not shared between containers even in the same window."
              },
              {
                tr: "Şüpheli bir dosya veya yeni bir uygulama denemek için GNOME Boxes ya da virt-manager ile hafif bir sanal makine kurun; makineden çıkmak istediğinizde anlık görüntüye (snapshot) dönün.",
                en: "For a suspicious file or a new app to test, create a lightweight virtual machine with GNOME Boxes or virt-manager; when done, revert to a snapshot."
              },
              {
                tr: "Flatpak uygulamalarının izinlerini Flatseal ile gözden geçirin: bir hesap makinesinin dosya sisteminize veya mikrofonunuza erişmesi gerekmez. Gereksiz home ve network izinlerini kapatın.",
                en: "Review Flatpak app permissions with Flatseal: a calculator does not need access to your filesystem or microphone. Turn off unnecessary home and network permissions."
              },
              {
                tr: "Riskli bir masaüstü uygulamasını doğrudan çalıştırmak yerine Firejail gibi bir sarmalayıcıyla başlatmayı öğrenin (ör. firejail firefox). Profil şablonlarını inceleyip yalnızca gereken dizinlere erişim verin.",
                en: "Instead of running a risky desktop app directly, learn to launch it through a wrapper such as Firejail (e.g. firejail firefox). Inspect the profiles and grant access only to the directories it needs."
              }
            ]
          },
          {
            type: "callout",
            tone: "tip",
            title: {
              tr: "En azından bankacılığı ayırın",
              en: "At minimum, separate banking"
            },
            text: {
              tr: "Hepsini yapmaya zamanınız olmasa bile bankacılık ve e-devlet gibi yüksek değerli hesapları günlük tarayıcınızdan ayırın: ayrı bir tarayıcı profili, tercihen yalnızca bu iş için kullanılan bir tarayıcı ve mümkünse ayrı cihaz. Bu hesaplarda eklenti sayısını minimumda tutun ve giriş bilgilerini yalnızca o profilde kullanın.",
              en: "Even if you have no time for everything, separate high-value accounts such as banking and e-government from your daily browser: a dedicated browser profile, preferably a browser used only for this, and if possible a separate device. Keep extensions to a minimum in those accounts and use login details only in that profile."
            }
          },
          {
            type: "callout",
            tone: "warn",
            title: {
              tr: "İzolasyonun sınırları vardır",
              en: "Isolation has limits"
            },
            text: {
              tr: "Sanal makine veya Flatpak kusursuz bir hapishane değildir; kötü yapılandırılmış bir VM, paylaşılan klasörler veya pano yoluyla ana sisteme veri sızdırabilir. Ayrıca yönetici (root) yetkisiyle çalışan bir zararlı yazılım kum havuzundan kaçabilir. İzolasyon katmanlı bir savunmadır; güncelleme, yedekleme ve dikkatli davranışın yerini almaz.",
              en: "A virtual machine or Flatpak is not a perfect prison; a badly configured VM can leak data to the host via shared folders or the clipboard. Malware running with root privileges can also escape a sandbox. Isolation is one layer of defence; it does not replace updates, backups, and careful behaviour."
            }
          },
          {
            type: "links",
            title: {
              tr: "İlgili PickFOSS sayfaları",
              en: "Related PickFOSS pages"
            },
            items: [
              {
                href: "app.html?id=firejail",
                label: "Firejail",
                text: {
                  tr: "Uygulamaları dosya sistemi ve ağ kısıtlarıyla çalıştırma",
                  en: "Run applications with filesystem and network restrictions"
                }
              },
              {
                href: "app.html?id=flatseal",
                label: "Flatseal",
                text: {
                  tr: "Flatpak izinlerini grafik arayüzle yönetme",
                  en: "Manage Flatpak permissions graphically"
                }
              },
              {
                href: "app.html?id=gnome-boxes",
                label: "GNOME Boxes",
                text: {
                  tr: "Kolay sanal makine oluşturma ve deneme",
                  en: "Create and try virtual machines easily"
                }
              },
              {
                href: "app.html?id=virt-manager",
                label: "virt-manager",
                text: {
                  tr: "KVM/QEMU tabanlı ayrıntılı sanallaştırma yönetimi",
                  en: "Detailed virtualization management on KVM/QEMU"
                }
              }
            ]
          }
        ]
      },
      {
        id: "phone",
        icon: "smartphone",
        title: {
          tr: "Telefon mahremiyeti: izinler, reklam kimliği ve işletim sistemi seçenekleri",
          en: "Phone privacy: permissions, advertising ID, and OS options"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "Telefon, günün her saatinde yanınızda olan ve konum, kamera, mikrofon, kişiler, sağlık verileri ve ödeme bilgilerine erişebilen en hassas cihazınızdır. İzinlerin çoğu uygulamayı ilk açtığınızda sorulur ve sonrasında unutulur; oysa bir flaş uygulamasının kişilerinize erişmesi gerekmez. Hem izinleri gözden geçirmek hem de hangi işletim sistemini kullandığınızı bilinçli seçmek büyük fark yaratır.",
              en: "Your phone is with you every hour of the day and can access location, camera, microphone, contacts, health data, and payment details. Most permissions are requested when you first open an app and then forgotten; a flashlight app does not need your contacts. Reviewing permissions and making a conscious choice about which operating system you use makes a big difference."
            }
          },
          {
            type: "table",
            headers: {
              tr: ["Seçenek", "Artısı", "Sınırı / not"],
              en: ["Option", "Advantage", "Limitation / note"]
            },
            rows: {
              tr: [
                ["GrapheneOS (Pixel)", "Donanım güvenliği güçlü, izinler sıkı, sandboxed Play Services isteğe bağlı", "Yalnızca Pixel cihazlar; kurulum ve bazı uygulamalarda uyum sorunları"],
                ["CalyxOS", "Pixel ve bazı cihazlarda kolay kurulum, microG seçeneği", "Cihaz listesi sınırlı; GrapheneOS kadar sıkı değil"],
                ["LineageOS", "Birçok eski cihazı canlandırır, açık kaynak", "Google servisleri yok; güvenlik yamaları gecikebilir"],
                ["Stok Android", "Geniş uygulama uyumu", "Google veri toplama yoğun; ayarlardan azaltılabilir"],
                ["iOS", "Kilitli ekosistem, iyi varsayılan şifreleme, Lockdown Mode", "Apple'a bağımlılık; yedekler ve iCloud ayarları dikkat ister"]
              ],
              en: [
                ["GrapheneOS (Pixel)", "Strong hardware security, strict permissions, optional sandboxed Play Services", "Pixel devices only; installation and some app compatibility hurdles"],
                ["CalyxOS", "Easier setup on Pixel and some devices, microG option", "Limited device list; not as hardened as GrapheneOS"],
                ["LineageOS", "Revives many older devices, open source", "No Google services; security patches may be delayed"],
                ["Stock Android", "Broadest app compatibility", "Heavy Google data collection; can be reduced in settings"],
                ["iOS", "Locked-down ecosystem, good default encryption, Lockdown Mode", "Apple dependency; backups and iCloud settings need attention"]
              ]
            }
          },
          {
            type: "checklist",
            items: [
              {
                tr: "Ayarlar > Uygulamalar > İzinler bölümünde konum, mikrofon, kamera, kişiler, dosyalar ve yakındaki cihazlar izinlerini tek tek gözden geçirin; “yalnızca kullanırken” seçeneğini tercih edin.",
                en: "In Settings > Apps > Permissions, review location, microphone, camera, contacts, files, and nearby devices one by one; prefer “only while using”."
              },
              {
                tr: "Konum geçmişini (Google Haritalar Zaman Çizelgesi) kapatın veya otomatik silin; reklam kimliğini sıfırlayıp kişiselleştirilmiş reklamları kapatın.",
                en: "Turn off or auto-delete location history (Google Maps Timeline); reset the advertising ID and turn off personalised ads."
              },
              {
                tr: "Gereksiz uygulamaları kaldırın; özellikle ücretsiz oyunlar, flaş, QR tarayıcı ve “temizlik” uygulamaları reklam ve veri toplama odaklıdır.",
                en: "Remove unnecessary apps; free games, flashlights, QR scanners, and “cleaner” apps in particular are focused on ads and data collection."
              },
              {
                tr: "Özel DNS (Private DNS) ayarını açıp güvenilir bir sağlayıcı adresi girin (ör. dns.quad9.net veya cihaz üreticinizin desteklediği DoT sağlayıcısı).",
                en: "Enable Private DNS and enter a trusted provider hostname (e.g. dns.quad9.net or a DoT provider supported by your device)."
              },
              {
                tr: "Ekran kilidini güçlü bir PIN veya parolayla kullanın, biyometriği yalnızca ekran kilidi için açın; telefonunuzun şifreli olduğundan emin olun (modern cihazlarda varsayılan).",
                en: "Use a strong PIN or passphrase for the lock screen and enable biometrics only for unlocking; ensure your phone is encrypted (default on modern devices)."
              },
              {
                tr: "Bulut yedeklerini şifreleyin veya yalnızca güvendiğiniz cihaza yerel yedek alın; WhatsApp/Google yedekleri hesabınıza erişen biri için açık kapı olabilir.",
                en: "Encrypt cloud backups or back up locally to a device you trust; WhatsApp/Google backups can be an open door for anyone with access to your account."
              },
              {
                tr: "Uygulamaları yalnızca resmî mağazadan veya F-Droid gibi güvenilir kaynaklardan yükleyin; APK dosyalarını rastgele sitelerden indirmeyin.",
                en: "Install apps only from official stores or trusted sources such as F-Droid; do not download APKs from random sites."
              }
            ]
          },
          {
            type: "callout",
            tone: "warn",
            title: {
              tr: "SIM kartınız ve numaranız da bir hesaptır",
              en: "Your SIM card and number are an account too"
            },
            text: {
              tr: "Telefon numaranız birçok hesabın kurtarma anahtarıdır. Operatörünüzde SIM değişikliği için ek doğrulama/şifre açın, kayıp durumunda hattı hemen dondurun ve numaranızı mümkün olduğunca az yerde kullanın. SMS tabanlı 2FA'yı kritik hesaplarda uygulama tabanlı kod veya donanım anahtarıyla değiştirin.",
              en: "Your phone number is the recovery key for many accounts. Enable extra verification/a PIN for SIM changes at your carrier, freeze the line immediately if the phone is lost, and use your number in as few places as possible. Replace SMS 2FA on critical accounts with app-based codes or a hardware key."
            }
          },
          {
            type: "callout",
            tone: "info",
            title: {
              tr: "Uçak modu ve konum hakkında gerçekler",
              en: "Facts about aeroplane mode and location"
            },
            text: {
              tr: "Uçak modu hücresel bağlantıyı keser ama Wi-Fi ve Bluetooth'u ayrıca kapatmadıkça cihaz iz bırakabilir. Hücresel ağ açıkken operatörünüz hangi baz istasyonuna bağlandığınızı görür; bu, telefonu kapatana kadar konumunuzu yaklaşık olarak gösterir. Hassas görüşmeler için telefonu tamamen kapatmak veya Faraday çantası kullanmak gerekir; GPS'in kapanması bu operatör kaydını değiştirmez.",
              en: "Aeroplane mode cuts the cellular radio, but the device can still leave traces unless Wi-Fi and Bluetooth are turned off separately. With the cellular radio on, your carrier sees which cell tower you are attached to, which approximates your location until the phone is powered off. Sensitive meetings require powering the phone off completely or using a Faraday bag; turning off GPS does not change that carrier record."
            }
          }
        ]
      },
      {
        id: "social-media",
        icon: "users",
        title: {
          tr: "Sosyal medya, aşırı paylaşım ve fotoğraf meta verileri",
          en: "Social media, oversharing, and photo metadata"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "Sosyal medyada paylaştığınız her fotoğraf, yorum ve “neredeyim” etiketi sizin hakkınızda bir arayüz oluşturur. Seyahat fotoğrafları evde olmadığınızı, doğum günü paylaşımları annelik kızlık soyadınızı, okul ve iş yeri bilgileri kimlik avı sorularının yanıtlarını açığa çıkarabilir. Ayrıca fotoğrafların içinde EXIF denilen ve çekim yeri, cihaz modeli, hatta tarih-saat bilgisini taşıyan meta veriler bulunabilir.",
              en: "Every photo, comment, and “I'm here” tag you share on social media builds a portrait of you. Travel photos reveal that you are away from home, birthday posts can expose your mother's maiden name, and school or workplace details answer phishing security questions. Photos can also contain EXIF metadata such as where and when they were taken and which device was used."
            }
          },
          {
            type: "checklist",
            items: [
              {
                tr: "Her platformda gizlilik ayarlarını gözden geçirin: kimler arkadaş ekleyebilir, kimler yorum yapabilir, etiketlenme onayı açık mı, telefon ve e-posta görünür mü?",
                en: "Review privacy settings on every platform: who can add you, who can comment, is tag approval on, are your phone and email visible?"
              },
              {
                tr: "Kişisel bilgileri profilde minimumda tutun: gerçek doğum tarihi, telefon numarası, ev adresi, işyeri ve okul bilgisi zorunlu değilse eklemeyin.",
                en: "Keep personal details on your profile minimal: do not add your real birth date, phone number, home address, employer, or school unless necessary."
              },
              {
                tr: "Bağlı uygulamaları temizleyin: yıllar önce izin verdiğiniz oyunlar, anketler ve “X ile giriş yap” uygulamalarının erişimini kaldırın.",
                en: "Clean up connected apps: revoke access for games, quizzes, and “log in with X” apps you authorised years ago."
              },
              {
                tr: "Hesap güvenliğini güçlendirin: 2FA, passkey, yetkisiz oturumları kapatma, giriş uyarıları. Kritik hesaplarda şifre yöneticisiyle tekil parola kullanın.",
                en: "Secure accounts: 2FA, passkeys, revoking active sessions, login alerts. Use unique passwords from your password manager on important accounts."
              },
              {
                tr: "Paylaşmadan önce fotoğraflardan konum/EXIF bilgisini silin; birçok platform yüklerken silse de dosyayı başka biriyle ya da bir sitede paylaşırken silinmemiş olabilir.",
                en: "Strip location/EXIF data before sharing photos; many platforms remove it on upload, but the file may still carry it when shared elsewhere."
              },
              {
                tr: "Eski gönderileri gözden geçirin: eski e-postalar, telefon numaraları, adres bilgileri, araç plakası, bilet ve boarding pass fotoğrafları hâlâ görünür olabilir.",
                en: "Review old posts: former emails, phone numbers, addresses, licence plates, and ticket or boarding-pass photos may still be visible."
              },
              {
                tr: "Kullanmadığınız hesapları silin veya devre dışı bırakın; sizden önceki yılların verisi de sızabilir.",
                en: "Delete or deactivate accounts you no longer use; data from years before can still leak."
              }
            ]
          },
          {
            type: "code",
            label: {
              tr: "Fotoğraftaki EXIF bilgisini silme (exiftool)",
              en: "Strip EXIF data from a photo (exiftool)"
            },
            text: "sudo apt install libimage-exiftool-perl\nexiftool -all= -overwrite_original foto.jpg\nexiftool foto.jpg | head",
            note: {
              tr: "-all= tüm meta verileri siler (yön ve renk profili gibi bazı bilgiler de gidebilir). Önce bir kopya üzerinde deneyin. Windows ve macOS için ExifTool sitesindeki ikili dosyalar kullanılabilir; bazı dosya yöneticileri “konumu kaldır” seçeneği de sunar.",
              en: "-all= removes all metadata (some information such as orientation and colour profile may go too). Try it on a copy first. Windows and macOS binaries are available from the ExifTool site; some file managers also offer a “remove location” option."
            }
          },
          {
            type: "callout",
            tone: "warn",
            title: {
              tr: "“Gizli” hesaplar da veri sızdırır",
              en: "“Private” accounts leak data too"
            },
            text: {
              tr: "Özel bir hesap, oradaki herkesin güvenilir olduğu anlamına gelmez; ekran görüntüleri dolaşabilir. Ayrıca bazı platformlar reklam hedefleme için “gizli” tercihlerinizi de kullanır. Zorunlu olmayan gerçek bilgileri paylaşmamak, hesabı kapatmaktan daha etkilidir. Çocukların fotoğraflarını paylaşırken rızayı ve gelecekteki dijital ayak izlerini düşünün.",
              en: "A private account does not mean everyone there is trustworthy; screenshots travel. Some platforms also use your “private” preferences for ad targeting. Not sharing real details that are not required is more effective than closing an account. When sharing photos of children, consider consent and their future digital footprint."
            }
          },
          {
            type: "callout",
            tone: "tip",
            title: {
              tr: "İlişkisel güvenlik: konum paylaşımını sınırlayın",
              en: "Relational safety: limit location sharing"
            },
            text: {
              tr: "Tanıdığınız veya güvendiğiniz biriyle bile canlı konum paylaşmayı süresiz açık bırakmayın; mümkünse yalnızca belirli bir süre için paylaşın. Ayrılık veya anlaşmazlık durumunda eski ortakların hesap erişimi, ortak bulut aile planı, “Ailemi Bul” gibi özellikler ve cihaz paylaşımı kontrol edilmelidir.",
              en: "Do not leave live location sharing on indefinitely, even with someone you trust; if possible, share only for a set period. After a separation or dispute, review ex-partners' account access, shared cloud family plans, features like Find My, and device sharing."
            }
          }
        ]
      },
      {
        id: "backups-and-disposal",
        icon: "archive",
        title: {
          tr: "Yedekleme, şifreli arşivler ve verinin güvenli imhası",
          en: "Backups, encrypted archives, and secure data disposal"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "Gizlilik ve güvenlik pratiğinin en sık ihmal edilen parçası yedeklemedir; çünkü yedek, fidye yazılımından disk arızasına ve cihaz hırsızlığına kadar tüm senaryolarda verinizi kurtarır. Ancak yedek aynı zamanda verinizin ikinci bir kopyasıdır ve şifrelenmemişse yeni bir risk oluşturur. 3-2-1 kuralı: verinin en az üç kopyası, iki farklı ortamda ve biri fiziksel olarak ayrı bir yerde bulunmalı; kritik yedekler şifreli olmalıdır.",
              en: "Backups are the most neglected part of privacy and security practice, yet they rescue your data in every scenario from ransomware to disk failure and theft. But a backup is also a second copy of your data and creates a new risk if left unencrypted. The 3-2-1 rule: keep at least three copies of your data, on two different media, with one physically off-site; critical backups must be encrypted."
            }
          },
          {
            type: "table",
            headers: {
              tr: ["Araç / yöntem", "Ne için?", "Not"],
              en: ["Tool / method", "Best for", "Note"]
            },
            rows: {
              tr: [
                ["restic / Borg", "Şifreli, artımlı yedekleme", "Uzaktaki depoya da şifreli gider; depolama sağlayıcı içeriği görmez"],
                ["Deja Dup (GNOME)", "Basit masaüstü yedeği", "Arka uçta duplicity; şifreleme ve zamanlama ayarlanabilir"],
                ["Syncthing", "Cihazlar arası eşitleme", "Yedek değildir; yanlışlıkla silinen dosya diğer cihazdan da silinir"],
                ["rclone", "Bulut depolama kopyalama/eşitleme", "Şifreli uzak depo (crypt) yapılandırılabilir"],
                ["Çevrimdışı USB/SSD", "Hızlı ve ucuz yedek", "Şifreli kapsayıcıda tutun; evden uzakta ikinci kopya"],
                ["Kâğıt / metal yedek", "Kurtarma kodları, ana parola", "Elektronik olmayan, çevrimdışı son çare"]
              ],
              en: [
                ["restic / Borg", "Encrypted, incremental backups", "Encrypted before reaching remote storage; the provider cannot see contents"],
                ["Deja Dup (GNOME)", "Simple desktop backup", "Uses duplicity under the hood; encryption and scheduling available"],
                ["Syncthing", "Device-to-device sync", "Not a backup; an accidental deletion syncs to other devices too"],
                ["rclone", "Cloud storage copy/sync", "Can configure an encrypted remote (crypt)"],
                ["Offline USB/SSD", "Fast and cheap backup", "Keep in an encrypted container; store a second copy off-site"],
                ["Paper / metal backup", "Recovery codes, master password", "Non-electronic, offline last resort"]
              ]
            }
          },
          {
            type: "code",
            label: {
              tr: "Yedeği şifreleyip bütünlüğünü doğrulama",
              en: "Encrypt a backup and verify its integrity"
            },
            text: "tar -czf backup.tar.gz ~/Documents ~/Pictures\ngpg --symmetric --cipher-algo AES256 backup.tar.gz\nsha256sum backup.tar.gz.gpg > backup.sha256\nsha256sum -c backup.sha256\n# restore test\ngpg --decrypt backup.tar.gz.gpg | tar -tzf - | head",
            note: {
              tr: "gpg --symmetric parola ister; bu parolayı yedekten ayrı saklayın. tar -tzf - arşivin içeriğini açmadan listeler; böylece geri yükleme provası yapmış olursunuz. Büyük arşivler için restic veya Borg gibi artımlı araçlar daha uygundur.",
              en: "gpg --symmetric asks for a passphrase; store it separately from the backup. tar -tzf - lists the archive without extracting, giving you a restore rehearsal. For large archives, incremental tools such as restic or Borg are more suitable."
            }
          },
          {
            type: "steps",
            items: [
              {
                tr: "Yedeklerin şifreli olduğundan emin olun; bulut sağlayıcıya şifreli bloklar dışında bir şey gitmesin.",
                en: "Make sure backups are encrypted; nothing but encrypted blobs should reach a cloud provider."
              },
              {
                tr: "Şifreleme parolasını yedekten ayrı bir yerde saklayın; aynı kutuda duran şifre bir işe yaramaz.",
                en: "Store the encryption passphrase separately from the backup; a password in the same box is useless."
              },
              {
                tr: "Düzenli aralıklarla geri yükleme provası yapın: yedeği başka bir cihaza açıp birkaç dosyanın gerçekten okunabildiğini kontrol edin.",
                en: "Rehearse restoration regularly: open the backup on another device and verify that a few files actually read correctly."
              },
              {
                tr: "Yedeklerinizin en az bir kopyasını fiziksel olarak ayrı bir yerde (güvenli bir dolap, güvendiğiniz bir yakın) tutun; hırsızlık veya yangın durumunda ikinci kopya işe yarar.",
                en: "Keep at least one copy physically off-site (a safe, a trusted relative); the second copy matters in a theft or fire."
              },
              {
                tr: "Kritik yedeklerin kurtarma kodlarını ve anahtar dosyalarını da yedekleyin; şifreli yedek tek başına anahtarsız açılmaz.",
                en: "Back up recovery codes and key files too; an encrypted backup cannot be opened without its key."
              }
            ]
          },
          {
            type: "callout",
            tone: "tip",
            title: {
              tr: "Eski cihazı devretmeden önce",
              en: "Before passing on an old device"
            },
            text: {
              tr: "Diskteki verileri silmeden önce disk şifrelemesini kullandıysanız cihazı fabrika ayarlarına döndürmek anahtarı yok eder ve veri okunamaz hale gelir. Şifresiz bir HDD'de tek geçişli rastgele yazma, SSD'de ise üreticinin Secure Erase/ATA Sanitize aracı veya şifreleme + fabrika sıfırlama gerekir; shred komutu SSD'lerde her hücreyi garanti kapsamaz. En kritik veriler için fiziksel imha (diskin ezilmesi/parçalanması) tek kesin çözümdür.",
              en: "If you used disk encryption before erasing, a factory reset destroys the key and makes the data unreadable. On an unencrypted HDD, a single pass of random overwrite helps; on an SSD you need the vendor's Secure Erase/ATA Sanitize tool or encryption plus factory reset, since shred does not guarantee every SSD cell is overwritten. Physical destruction (crushing/shredding the drive) is the only certain option for truly critical data."
            }
          },
          {
            type: "callout",
            tone: "warn",
            title: {
              tr: "Silinen dosya SSD'de hemen kaybolmaz",
              en: "Deleted files do not vanish immediately on SSDs"
            },
            text: {
              tr: "SSD'lerde TRIM ve aşınma dengeleme nedeniyle silinen bir dosyanın kalıntıları bir süre yazılabilir alanlarda kalabilir. Gizli bir dosyayı sildikten sonra tam disk şifreleme kullanıyorsanız risk düşüktür; kullanmıyorsanız hassas veriler için şifreli kapsayıcı tercih edin. Yedeklerden silinen dosyalar da sızıntı kaynağı olabilir; “her yerde sil” adımını unutmayın.",
              en: "On SSDs, TRIM and wear leveling mean remnants of a deleted file can remain in writable cells for a while. If you use full-disk encryption, the risk after deleting a sensitive file is low; if not, prefer an encrypted container for sensitive data. Deleted files in backups can also leak; do not skip the “delete everywhere” step."
            }
          },
          {
            type: "links",
            title: {
              tr: "İlgili PickFOSS sayfaları",
              en: "Related PickFOSS pages"
            },
            items: [
              {
                href: "app.html?id=restic",
                label: "restic",
                text: {
                  tr: "Şifreli ve artımlı yedekleme aracı",
                  en: "Encrypted incremental backup tool"
                }
              },
              {
                href: "app.html?id=syncthing",
                label: "Syncthing",
                text: {
                  tr: "Kendi cihazlarınız arasında uçtan uca eşitleme",
                  en: "End-to-end sync between your own devices"
                }
              },
              {
                href: "app.html?id=rclone",
                label: "rclone",
                text: {
                  tr: "Bulut depolarına şifreli kopyalama",
                  en: "Encrypted copying to cloud storage"
                }
              }
            ]
          }
        ]
      },
      {
        id: "physical-hardware",
        icon: "cpu",
        title: {
          tr: "Donanım güvenliği: firmware'den fiziksel önlemlere",
          en: "Hardware security: from firmware to physical measures"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "Mahremiyet yalnızca yazılım ayarlarından ibaret değildir; cihazın fiziksel bütünlüğü ve firmware katmanı en temel savunmadır. İyi bir yazılım güvenliği, firmware'i değiştirilmiş veya diskine fiziksel erişilmiş bir cihazda işe yaramaz. Bu bölüm, veriden donanıma uzanan rehberin son halkasında BIOS/UEFI şifresinden TPM'e, DMA saldırılarından kamera kapaklarına ve açık firmware projelerine kadar fiziksel katmanı ele alır.",
              en: "Privacy is not only software settings; the physical integrity of the device and the firmware layer are the most fundamental defence. Good software security is useless on a device whose firmware has been modified or whose disk has been physically accessed. In the final link of this data-to-hardware guide, we cover the physical layer: from BIOS/UEFI passwords to TPM, from DMA attacks to camera covers and open-firmware projects."
            }
          },
          {
            type: "table",
            headers: {
              tr: ["Katman", "Önlem", "Koruduğu tehdit"],
              en: ["Layer", "Measure", "Threat it addresses"]
            },
            rows: {
              tr: [
                ["Firmware", "BIOS yönetici şifresi, Secure Boot, güncel firmware, BIOS Write Protect", "Önyükleme rootkit'leri, evil maid, yetkisiz USB önyükleme"],
                ["Disk", "Tam disk şifreleme (LUKS/BitLocker/FileVault) + güçlü ekran kilidi", "Cihaz hırsızlığı, disk sökme"],
                ["TPM", "Anahtar ve ölçüm koruması; kurtarma anahtarını çevrimdışı saklama", "Disk şifresi anahtarının çalınması"],
                ["DMA / IOMMU", "VT-d / AMD-Vi açık, Thunderbolt güvenliği (IOMMU ile)", "Kötü niyetli PCIe/Thunderbolt cihazlarıyla bellek okuma"],
                ["USB", "USB veri engelleyici (data blocker), usbguard, bilinmeyen USB takmamak", "Kötü niyetli USB, Rubber Ducky, BadUSB"],
                ["Kamera / mikrofon", "Fiziksel kapak, kullanılmayan radyoları kapatma, donanım kesici", "Uzaktan izleme, casus yazılım"],
                ["Ekran / omuz sörfü", "Gizlilik filtresi, ekranı kilitleme alışkanlığı", "Çevredeki kişilerin ekranı görmesi"],
                ["Taşıma", "Faraday çantası, cihazı gözetimsiz bırakmamak", "Hücresel izleme, evil maid, fiziksel müdahale"],
                ["Tedarik zinciri", "Açık firmware (coreboot), güvenilir satıcı, ikinci el cihazı sıfırlama", "Fabrika düzeyinde müdahale, Intel ME/AMD PSP"]
              ],
              en: [
                ["Firmware", "BIOS admin password, Secure Boot, updated firmware, BIOS Write Protect", "Bootkits, evil maid, unauthorised USB boot"],
                ["Disk", "Full-disk encryption (LUKS/BitLocker/FileVault) + strong screen lock", "Device theft, disk removal"],
                ["TPM", "Key and measurement protection; keep recovery key offline", "Theft of the disk encryption key"],
                ["DMA / IOMMU", "VT-d / AMD-Vi enabled, Thunderbolt security via IOMMU", "Memory reads by malicious PCIe/Thunderbolt devices"],
                ["USB", "USB data blocker, usbguard, not plugging in unknown USBs", "Malicious USB, Rubber Ducky, BadUSB"],
                ["Camera / mic", "Physical cover, turn off unused radios, hardware kill switch", "Remote spying, spyware"],
                ["Screen / shoulder surfing", "Privacy filter, habit of locking the screen", "People nearby reading your screen"],
                ["Travel", "Faraday bag, never leaving devices unattended", "Cellular tracking, evil maid, physical tampering"],
                ["Supply chain", "Open firmware (coreboot), trusted vendors, resetting second-hand devices", "Factory-level tampering, Intel ME/AMD PSP"]
              ]
            }
          },
          {
            type: "checklist",
            items: [
              {
                tr: "BIOS/UEFI yönetici şifresi koyun; USB'den önyüklemeyi kısıtlayın (gerektiğinde geçici açın) ve Secure Boot'u etkin bırakın.",
                en: "Set a BIOS/UEFI administrator password; restrict booting from USB (open it temporarily when needed) and leave Secure Boot on."
              },
              {
                tr: "Kullanmadığınız kablosuz radyoları kapatın (Bluetooth, Wi-Fi, webcam, mikrofon) ve dizüstünde kamera kapağı gibi fiziksel kesici varsa kullanın.",
                en: "Turn off unused radios (Bluetooth, Wi-Fi, webcam, microphone) and use physical kill switches on laptops where available."
              },
              {
                tr: "Güvenmediğiniz USB bellekleri takmayın; yabancı bir bilgisayarda USB belleğinizi takarken veri hatlarının yalnızca güç taşıdığından emin olun (USB veri engelleyici).",
                en: "Do not plug in untrusted USB drives; when using your own USB on someone else's computer, ensure only power lines are used (USB data blocker)."
              },
              {
                tr: "Yüksek güvenlik gerekiyorsa Thunderbolt/PCIe hot-plug'ı IOMMU korumasıyla kullanın; eski cihazlarda DMA saldırısına karşı cihazı uyurken bile kilitleyin.",
                en: "For high-security use, enable Thunderbolt/PCIe hot-plug with IOMMU protection; on older devices, keep the device locked even while asleep against DMA attacks."
              },
              {
                tr: "Seyahatte cihazı gözetimsiz bırakmayın; mümkünse varsayılan olarak kapalı (hibernasyonda değil) bir cihaz kullanın ve gerekirse Faraday çantası taşıyın.",
                en: "Do not leave devices unattended when travelling; prefer a device that is powered off (not hibernating) and carry a Faraday bag if needed."
              },
              {
                tr: "Eski cihazı satmadan veya atarken diski şifreleyin/sıfırlayın ya da fiziksel olarak imha edin; SSD'de Secure Erase kullanın.",
                en: "Before selling or discarding old devices, encrypt/reset or physically destroy the disk; use Secure Erase on SSDs."
              },
              {
                tr: "Firmware'inizi düzenli güncelleyin ve fwupd güvenlik raporunu kontrol edin; kritik güncellemeleri geciktirmeyin.",
                en: "Keep firmware updated and check the fwupd security report; do not delay critical updates."
              }
            ]
          },
          {
            type: "code",
            label: {
              tr: "Firmware ve IOMMU durumunu kontrol etme (Linux)",
              en: "Check firmware and IOMMU status (Linux)"
            },
            text: "fwupdmgr get-devices\nsudo dmesg | grep -i -e DMAR -e AMD-Vi\nls /sys/class/tpm/ 2>/dev/null\nsudo fwupdmgr security",
            note: {
              tr: "dmesg çıktısında DMAR veya AMD-Vi satırları IOMMU'nun desteklendiğini gösterir; BIOS'ta VT-d/AMD-Vi açık olmayabilir. fwupdmgr security yalnızca yeni fwupd sürümlerinde bulunur ve HSI puanını gösterir.",
              en: "DMAR or AMD-Vi lines in dmesg indicate IOMMU support; it may still be disabled in BIOS as VT-d/AMD-Vi. fwupdmgr security exists only in newer fwupd versions and shows the HSI score."
            }
          },
          {
            type: "callout",
            tone: "info",
            title: {
              tr: "Intel ME ve AMD PSP: işlemcinin içindeki küçük bilgisayar",
              en: "Intel ME and AMD PSP: a small computer inside your CPU"
            },
            text: {
              tr: "Modern x86 işlemcilerde ana çekirdeklerden bağımsız çalışan bir yönetim alt sistemi bulunur (Intel Management Engine veya AMD Platform Security Processor). Uzaktan yönetim, güç ve fan kontrolü gibi görevler için tasarlanmıştır; kapatılamaz ve kapalı kaynaktır. Gizliliğe çok önem veriyorsanız BIOS'ta ME/PSP ilgili ayarları (varsa) kısıtlayın, coreboot gibi açık firmware projelerini veya Libreboot destekli donanımı değerlendirin; ancak bu, tehdit modelinize bağlıdır.",
              en: "Modern x86 CPUs include a management subsystem running independently of the main cores (Intel Management Engine or AMD Platform Security Processor). It is designed for remote management, power and fan control; it cannot be fully disabled and is closed source. If privacy matters deeply, restrict any ME/PSP-related BIOS settings, and consider open firmware projects such as coreboot or Libreboot-supported hardware; whether this is worth it depends on your threat model."
            }
          },
          {
            type: "callout",
            tone: "warn",
            title: {
              tr: "İkinci el cihaz ve kurumsal cihaz riski",
              en: "Second-hand and corporate device risks"
            },
            text: {
              tr: "İkinci el aldığınız bir dizüstü veya kurumsal cihazda önceki sahibinin MDM profili, BIOS şifresi veya donanım değişikliği olabilir. Cihazı almadan önce BIOS şifresinin kaldırıldığını doğrulayın, mümkünse firmware'i yeniden yazın ve diski sıfırlayın. Kurumsal cihazlarda yönetim ajanları (MDM) cihazı izleyebilir; kişisel kullanım için ayrı cihaz veya temiz kurulum tercih edin.",
              en: "A second-hand laptop or ex-corporate device may carry the previous owner's MDM profile, BIOS password, or hardware modifications. Confirm the BIOS password is removed before buying, reflash firmware if possible, and reset the disk. Corporate devices may have management agents (MDM) that monitor the device; prefer a separate device or clean install for personal use."
            }
          }
        ]
      },
      {
        id: "digital-footprint",
        icon: "search",
        title: {
          tr: "Dijital ayak izinizi kendiniz tarayın",
          en: "Audit your own digital footprint"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "Bazen en değerli bilgi, sizin hakkınızda internette zaten açık olan bilgidir. Bir saldırgan veya dolandırıcı ilk olarak adınızı, e-postanızı ve telefon numaranızı arar; sosyal medya profilleri, eski forum üyeliği, sızmış veri tabanları ve fotoğraf meta verileriyle kimlik avı sorularını yanıtlayabilir. Kendi OSINT taramanızı yapmak hem neyin açıkta olduğunu gösterir hem de hangi hesabı temizlemeniz gerektiğini netleştirir.",
              en: "Sometimes the most valuable information is what is already public about you online. An attacker or scammer first searches your name, email, and phone number; social-media profiles, old forum memberships, leaked databases, and photo metadata can answer phishing questions. Doing your own OSINT scan shows what is exposed and clarifies which account to clean up."
            }
          },
          {
            type: "checklist",
            items: [
              {
                tr: "Adınızı, e-posta adreslerinizi ve kullanıcı adlarınızı tırnak içinde arayın; sonuçlarda eski hesaplar, forum imzaları ve fotoğraflar çıkabilir.",
                en: "Search your name, email addresses, and usernames in quotes; old accounts, forum signatures, and photos may surface."
              },
              {
                tr: "haveibeenpwned.com üzerinden e-posta ve (varsa) parola ihlallerini kontrol edin; sızan hesapları kapatın veya parolalarını değiştirin.",
                en: "Check email and (where available) password breaches on haveibeenpwned.com; close or change the passwords of leaked accounts."
              },
              {
                tr: "Google hesabınız varsa “Hesabımı kontrol et” ve myactivity.google.com sayfalarında hangi cihaz ve aktivitelerin kayıtlı olduğunu görün; oturumları kapatın.",
                en: "If you have a Google account, review “Security checkup” and myactivity.google.com to see which devices and activities are recorded; sign out sessions."
              },
              {
                tr: "Telefon numaranızı arama motorlarında aratın; rehber sitelerinde veya eski ilanlarda görünüyor olabilir, kaldırma talebi oluşturun.",
                en: "Search your phone number; it may appear in directory sites or old listings — file removal requests."
              },
              {
                tr: "Kullandığınız kullanıcı adının başka platformlarda da aynı olup olmadığını kontrol edin; aynı kullanıcı adı hesapları birbirine bağlar.",
                en: "Check whether your username exists on other platforms; the same username links accounts together."
              },
              {
                tr: "Fotoğraflarınızı ters arama (reverse image search) ile kontrol edin; profil fotoğrafınızın başka yerde kullanılıp kullanılmadığını görün.",
                en: "Run reverse image searches on your photos to see whether your profile picture is reused elsewhere."
              },
              {
                tr: "Açık kalan belgeleri kontrol edin: paylaşım bağlantıları olan Google Drive dosyaları, eski blog yazılarındaki PDF'ler ve ekran görüntüleri.",
                en: "Check exposed documents: shared Google Drive links, PDFs in old blog posts, and screenshots."
              }
            ]
          },
          {
            type: "links",
            title: {
              tr: "Kendi kendinizi kontrol edebileceğiniz araçlar",
              en: "Tools to check yourself"
            },
            items: [
              {
                href: "https://haveibeenpwned.com/",
                external: true,
                label: "Have I Been Pwned",
                text: {
                  tr: "E-posta adresinizin bilinen veri ihlallerinde görünüp görünmediğini sorgulayın",
                  en: "Check whether your email appears in known data breaches"
                }
              },
              {
                href: "https://coveryourtracks.eff.org/",
                external: true,
                label: "EFF Cover Your Tracks",
                text: {
                  tr: "Tarayıcı parmak izinizi ve izlenebilirliğinizi test edin",
                  en: "Test your browser fingerprint and trackability"
                }
              },
              {
                href: "https://amiunique.org/",
                external: true,
                label: "AmIUnique",
                text: {
                  tr: "Parmak izi özelliklerinizi diğer kullanıcılarla karşılaştırın",
                  en: "Compare your fingerprint attributes with other users"
                }
              },
              {
                href: "https://myactivity.google.com/",
                external: true,
                label: "Google Etkinlik Denetimi",
                text: {
                  tr: "Google hesabınızda kayıtlı arama, konum ve YouTube etkinliklerini görün",
                  en: "View search, location, and YouTube activity saved in your Google account"
                }
              },
              {
                href: "https://justdeleteme.xyz/",
                external: true,
                label: "JustDeleteMe",
                text: {
                  tr: "Hizmetlerin hesap silme zorluk seviyelerini ve bağlantılarını görün",
                  en: "See account-deletion difficulty ratings and links for services"
                }
              }
            ]
          },
          {
            type: "callout",
            tone: "tip",
            title: {
              tr: "Sorun çıkarmaya gerek yok, azaltmak yeter",
              en: "No need to disappear, reducing is enough"
            },
            text: {
              tr: "Amaç sıfır ayak izi değil, sizin hakkınızda gereksiz bilgiyi azaltmaktır. Eski bir forum hesabını silmek, eski telefon numaranızı kaldırmak veya arama sonuçlarında görünen bir belgeyi silmek, aylarca uğraşmadan yüksek fayda sağlar. Bu taramayı yılda bir kez tekrarlamak yeterlidir.",
              en: "The goal is not zero footprint but less unnecessary information about you. Deleting an old forum account, removing an old phone number, or taking down a document that shows up in search results delivers high value without months of effort. Repeating this scan once a year is enough."
            }
          }
        ]
      },
      {
        id: "incident-response",
        icon: "alert-circle",
        title: {
          tr: "Olay müdahalesi: cihaz kaybı, hesap ele geçirme ve zararlı yazılım",
          en: "Incident response: lost devices, account takeover, and malware"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "En iyi önlemler bile bir gün yetersiz kalabilir. Önemli olan, kötü bir olay yaşandığında ne yapacağınızı önceden bilmek ve panikle yanlış adımlar atmamaktır. Bu bölümdeki adımları bir kriz anında hatırlamak zor olabilir; bu yüzden güvendiğiniz bir kişiye planınızı anlatmak ve önemli kurtarma kodlarını çevrimdışı saklamak işinizi kolaylaştırır.",
              en: "Even the best precautions can fail one day. What matters is knowing in advance what to do when something bad happens and not taking wrong steps in a panic. Remembering the steps below in a crisis is hard, so telling a trusted person your plan and keeping critical recovery codes offline makes things easier."
            }
          },
          {
            type: "steps",
            items: [
              {
                tr: "Cihaz kayboldu/çalındı: mümkünse “Cihazımı Bul” ile uzaktan kilitleyin veya silin; operatörü arayıp SIM'i dondurun, bankacılık uygulamalarını geçici kapatın.",
                en: "Device lost/stolen: if possible lock or erase it remotely with “Find My Device”; call your carrier to freeze the SIM and temporarily disable banking apps."
              },
              {
                tr: "Aynı cihazdaki hesapların oturumlarını başka bir cihazdan kapatın, parolalarını değiştirin ve 2FA cihazlarını yeniden kaydedin; e-posta hesabından başlayın.",
                en: "From another device, revoke sessions of accounts on the lost device, change passwords, and re-enrol 2FA devices; start with the email account."
              },
              {
                tr: "Hesap ele geçirildiyse: hesabın kurtarma e-postasını ve telefonunu kontrol edin, yetkisiz uygulamaları ve yönlendirme kurallarını kaldırın, destek kanalına başvurun.",
                en: "Account compromised: check the recovery email and phone, remove unauthorised apps and forwarding rules, and contact the service's support."
              },
              {
                tr: "Zararlı yazılımdan şüpheleniyorsanız: cihazı ağdan ayırın, önemli dosyaları şifreli bir diske yedekleyin, biçimlendirip temiz kurulum yapın; parolaları temiz bir cihazdan değiştirin.",
                en: "If you suspect malware: disconnect the device from the network, back up important files to an encrypted disk, wipe and reinstall the system, and change passwords from a clean device."
              },
              {
                tr: "Kimlik hırsızlığı veya dolandırıcılık yaşandıysa bankayı, gerekliyse kolluğu bilgilendirin; Türkiye'de KVKK kapsamında veri ihlali bildirimi ve kayıt tutma süreçlerini takip edin.",
                en: "For identity theft or fraud, notify your bank and, if needed, the police; in Turkey follow the data-breach notification and record-keeping processes under KVKK."
              },
              {
                tr: "Olay sonrası: hangi kanaldan sızdığını not edin, ilgili parolaları ve izinleri gözden geçirin, aynı hatayı önleyecek ayarı değiştirin.",
                en: "After the incident: note how it happened, review relevant passwords and permissions, and change the setting that will prevent the same mistake."
              }
            ]
          },
          {
            type: "checklist",
            items: [
              {
                tr: "Kurtarma kodlarını yazdırdım ve çevrimdışı sakladım; bir kopyası güvendiğim bir kişide.",
                en: "I printed recovery codes and stored them offline; a copy is with someone I trust."
              },
              {
                tr: "Cihazlarımın listesi, bulut hesaplarım ve hangi cihazın hangi hesaba bağlı olduğu yazılı.",
                en: "I have a written list of my devices, cloud accounts, and which device links to which account."
              },
              {
                tr: "Uzaktan silme/kilitleme özelliklerinin açık olduğunu ve nasıl kullanılacağını kontrol ettim.",
                en: "I verified that remote wipe/lock features are enabled and know how to use them."
              },
              {
                tr: "Önemli hesaplar için ikinci bir güvenilir kurtarma yolu (yedek e-posta, donanım anahtarı) tanımladım.",
                en: "I set up a second trusted recovery path (backup email, hardware key) for important accounts."
              },
              {
                tr: "Bir olay durumunda arayacağım banka, operatör ve destek numaralarını biliyorum.",
                en: "I know the bank, carrier, and support numbers to call in an incident."
              }
            ]
          },
          {
            type: "callout",
            tone: "warn",
            title: {
              tr: "Şüpheli durumda temiz cihaz kullanın",
              en: "Use a clean device when in doubt"
            },
            text: {
              tr: "Ele geçirildiğinden şüphelendiğiniz bir cihazdan yeni parola belirlemek ya da 2FA ayarlamak, yeni parolanın da çalınmasına yol açabilir. Mümkünse aile üyesinin cihazı veya yeni kurulmuş bir sistem gibi temiz bir cihaz kullanın ve önce e-posta hesabını güvenceye alın. Ayrıca kurtarma e-postasına erişiminiz olduğundan emin olun; saldırganlar genelde ilk olarak kurtarma kanallarını değiştirir.",
              en: "Setting a new password or configuring 2FA from a device you suspect is compromised can leak the new password too. If possible, use a clean device such as a family member's phone or a fresh installation, and secure your email account first. Also make sure you can access your recovery email; attackers usually change recovery channels first."
            }
          },
          {
            type: "callout",
            tone: "tip",
            title: {
              tr: "Panik planınız kısa olsun",
              en: "Keep your panic plan short"
            },
            text: {
              tr: "Kriz anında uzun listeler okunmaz. Bir kartın üzerine üç adım yazın: 1) SIM'i dondur ve cihazı kilitle, 2) e-posta parolasını temiz cihazdan değiştir, 3) oturumları kapat ve bankayı ara. Bu kartı cüzdanınızda veya çevrimdışı bir notta saklayın; yanına güvendiğiniz kişinin telefonunu ekleyin.",
              en: "Nobody reads long lists in a crisis. Write three steps on a card: 1) freeze the SIM and lock the device, 2) change the email password from a clean device, 3) revoke sessions and call the bank. Keep the card in your wallet or an offline note, with the number of a trusted person next to it."
            }
          }
        ]
      },
      {
        id: "common-mistakes",
        icon: "bug",
        title: {
          tr: "Sık yapılan 10 gizlilik hatası",
          en: "10 common privacy mistakes"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "Bu rehberdeki önerilerin çoğu, hayatı zorlaştırmadan uygulanabilir. Yine de en sık karşılaşılan hatalar genelde tek bir yanlış alışkanlıktan kaynaklanır. Aşağıdaki liste, kendinizi kontrol etmeniz için hızlı bir hatırlatıcıdır.",
              en: "Most tips in this guide are practical without making life harder. Still, the most common mistakes usually come from a single bad habit. The list below is a quick reminder to check yourself against."
            }
          },
          {
            type: "list",
            items: [
              {
                tr: "Aynı parolayı birden fazla sitede kullanmak: bir sızıntı tüm hesapları düşürür. Parola yöneticisi kullanın.",
                en: "Reusing one password across sites: a single breach knocks over every account. Use a password manager."
              },
              {
                tr: "Yalnızca SMS ile 2FA kullanmak: SIM swap ve operatör dolandırıcılığına karşı savunmasızdır; uygulama tabanlı kod veya passkey'e geçin.",
                en: "Relying only on SMS 2FA: it is vulnerable to SIM swaps and carrier fraud; move to app-based codes or passkeys."
              },
              {
                tr: "“Ücretsiz VPN” indirmek: çoğu veri satar veya reklam enjekte eder. Ücretsiz katmanı olan saygın sağlayıcıları tercih edin.",
                en: "Downloading a “free VPN”: most sell data or inject ads. Prefer reputable providers with free tiers."
              },
              {
                tr: "Kırık yazılım, crack ve rastgele APK indirmek: gizlilik ve güvenlik riskinin en doğrudan kaynağıdır.",
                en: "Downloading cracked software, cracks, and random APKs: the most direct source of privacy and security risk."
              },
              {
                tr: "Güncellemeleri ertelemek: bilinen açıkların çoğu aylar önce yamalanmıştır; güncellememek saldırganın işini kolaylaştırır.",
                en: "Postponing updates: most known vulnerabilities were patched months ago; not updating makes an attacker's job easy."
              },
              {
                tr: "Her sitede aynı tarayıcı profili ve aynı Google hesabıyla gezinmek: tüm davranışlar tek profilde birleşir.",
                en: "Browsing every site in the same profile and signed into the same Google account: all behaviour merges into one profile."
              },
              {
                tr: "Biniş kartı, kimlik, fatura veya ev anahtarı fotoğrafını paylaşmak: barkod ve belge numaraları kimlik ve rezervasyon bilgisi verir.",
                en: "Sharing photos of boarding passes, IDs, invoices, or house keys: barcodes and document numbers reveal identity and booking data."
              },
              {
                tr: "Yedekleri şifrelemeden buluta koymak: şifreleme dışarıdan sağlayıcıya karşı işe yaramaz.",
                en: "Putting unencrypted backups in the cloud: encryption has to happen before the provider sees the data."
              },
              {
                tr: "Gizli pencereyi anonimlik sanmak: IP adresiniz, İSS'niz ve parmak iziniz görünmeye devam eder.",
                en: "Mistaking a private window for anonymity: your IP address, ISP, and fingerprint remain visible."
              },
              {
                tr: "Antivirüsü tüm güvenlik sanmak veya yedek testi yapmamak: asıl koruma güncelleme, yedek ve bilinçli alışkanlıklardır.",
                en: "Treating antivirus as the whole of security or never testing backups: the real protection is updates, backups, and conscious habits."
              }
            ]
          },
          {
            type: "callout",
            tone: "warn",
            title: {
              tr: "Tek bir hata tüm sistemi çökertmez, ama zinciri zayıflatır",
              en: "One mistake does not break everything, but it weakens the chain"
            },
            text: {
              tr: "Gizlilik ve güvenlik bir zincir gibidir; en zayıf halka kadar güçlüdür. Şifreli disk kullanıp ekran kilidini açık bırakmak, güçlü parola kullanıp onu e-posta ile göndermek veya VPN kullanıp tarayıcıda her siteye giriş yapmak zinciri zayıflatır. Yeni bir önlem eklerken mevcut alışkanlıklarınızı da gözden geçirin.",
              en: "Privacy and security are like a chain: as strong as the weakest link. Using an encrypted disk but leaving the screen unlocked, using a strong password but emailing it, or using a VPN while signing into everything in the browser weakens the chain. When adding a measure, review your existing habits too."
            }
          }
        ]
      },
      {
        id: "30-day-plan",
        icon: "calendar",
        title: {
          tr: "30 günlük uygulanabilir plan",
          en: "A practical 30-day plan"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "Tüm önerileri aynı anda uygulamak zordur. Aşağıdaki plan, en yüksek etkili adımları beş haftaya yayarak kalıcı alışkanlığa dönüştürmeyi hedefler: ilk gün hesaplarınızı güvenceye alın, sonraki haftalarda tarayıcı, ağ, şifreleme ve donanım katmanlarını derinleştirin. Her adımı tamamladıktan sonra işaretleyin; zamanınız yoksa haftaları uzatabilirsiniz.",
              en: "Applying every tip at once is hard. The plan below spreads the highest-impact steps over five weeks to turn them into habits: secure your accounts on day one, then deepen the browser, network, encryption, and hardware layers in the following weeks. Tick each step off as you finish; extend the weeks if you lack time."
            }
          },
          {
            type: "checklist",
            items: [
              {
                tr: "Bugün (1 saat): Parola yöneticisi kurun, ana parolayı belirleyin, e-posta hesabınızda 2FA açın ve kurtarma kodlarını yazdırın.",
                en: "Today (1 hour): install a password manager, set the master passphrase, turn on 2FA for your email account, and print the recovery codes."
              },
              {
                tr: "Bugün: Bankacılık ve e-posta için kullanılan tekrar eden parolaları değiştirin; tarayıcıda kayıtlı kart bilgilerini gözden geçirin.",
                en: "Today: change reused passwords for banking and email; review card details saved in the browser."
              },
              {
                tr: "1. hafta: Firefox veya LibreWolf kurun, uBlock Origin ekleyin, ETP'yi Katı yapın, telemetriyi kapatın; arama motorunu DuckDuckGo ile değiştirin.",
                en: "Week 1: install Firefox or LibreWolf, add uBlock Origin, set ETP to Strict, disable telemetry, and switch search to DuckDuckGo."
              },
              {
                tr: "1. hafta: İş ve kişisel kullanım için ayrı tarayıcı profili/konteyner oluşturun; bankacılığı günlük tarayıcıdan ayırın.",
                en: "Week 1: create separate browser profiles/containers for work and personal use; separate banking from your daily browser."
              },
              {
                tr: "2. hafta: Google/Meta reklam ayarlarını kapatın, eski hesapları silin, haveibeenpwned.com kontrolü yapın, kullanmadığınız hesap ve uygulamaları temizleyin.",
                en: "Week 2: turn off Google/Meta ad settings, delete old accounts, run a haveibeenpwned.com check, and clear unused accounts and apps."
              },
              {
                tr: "2. hafta: Telefon izinlerini gözden geçirin, reklam kimliğini sıfırlayın, Özel DNS açın ve gereksiz uygulamaları kaldırın.",
                en: "Week 2: review phone permissions, reset the advertising ID, enable Private DNS, and remove unnecessary apps."
              },
              {
                tr: "3. hafta: Modem yönetici parolasını değiştirin, WPS/UPnP/uzaktan yönetimi kapatın, misafir ağı ve DNS filtresi kurun; WiFi'de WPA2-AES/WPA3'e geçin.",
                en: "Week 3: change the router admin password, disable WPS/UPnP/remote management, set up a guest network and DNS filter; move Wi-Fi to WPA2-AES/WPA3."
              },
              {
                tr: "3. hafta: Tam disk şifrelemesini doğrulayın (LUKS/BitLocker/FileVault), yedeklerinizin şifreli olduğundan emin olun ve bir geri yükleme provası yapın.",
                en: "Week 3: verify full-disk encryption (LUKS/BitLocker/FileVault), confirm your backups are encrypted, and do a restore rehearsal."
              },
              {
                tr: "4. hafta: BIOS yönetici şifresi, Secure Boot, firmware güncellemesi ve (varsa) IOMMU ayarlarını kontrol edin; eski cihazları sıfırlayın.",
                en: "Week 4: check the BIOS admin password, Secure Boot, firmware updates, and IOMMU settings if available; reset old devices."
              },
              {
                tr: "4. hafta: Paylaşmalardan EXIF temizleyin, sosyal medya gizlilik ayarlarını gözden geçirin, eski gönderileri temizleyin ve dijital ayak izi taramasını tekrarlayın.",
                en: "Week 4: strip EXIF from shared photos, review social-media privacy settings, clean old posts, and repeat the footprint scan."
              }
            ]
          },
          {
            type: "cta",
            title: {
              tr: "Gizlilik araçlarını keşfedin",
              en: "Explore privacy tools"
            },
            text: {
              tr: "Parola yöneticisi, şifreleme, VPN, güvenlik duvarı ve daha fazlası PickFOSS'un Gizlilik ve Güvenlik kategorisinde doğrulanmış kurulum komutlarıyla listeleniyor. Ayrıca kurulum sonrası ilk 10 adım rehberiyle sisteminizi baştan sıkılaştırabilirsiniz.",
              en: "Password managers, encryption, VPNs, firewalls, and more are listed with verified install commands in PickFOSS's Privacy & Security category. You can also harden your system from the start with the first 10 steps after installing guide."
            },
            actions: [
              {
                label: {
                  tr: "Gizlilik uygulamalarını gör",
                  en: "Browse privacy apps"
                },
                href: "category.html?k=privacy",
                kind: "primary",
                icon: "shield-check"
              },
              {
                label: {
                  tr: "Kurulum sonrası ilk 10 adım",
                  en: "First 10 steps after install"
                },
                href: "article.html?id=linux-post-install-first-10-steps",
                kind: "secondary",
                icon: "sparkles"
              }
            ]
          }
        ]
      },
      {
        id: "video-resources",
        icon: "clapperboard",
        title: {
          tr: "Videolu kaynaklar ve rehberler",
          en: "Video sources and guides"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "Yazılı adımları görsel olarak takip etmek için aşağıdaki iki videoyu kullanabilirsiniz. İlk video İngilizce ve tehdit modeli kurmaktan veri envanterine, cihaz güvenliğinden veri saklamaya kadar sistematik bir çerçeve çiziyor; ikinci video Türkçe ve dijital gözetim ile pratik mahremiyet önlemlerini anlatıyor. Ek videolar bölümünde ise günlük hayatta kullanabileceğiniz iki rehber daha var.",
              en: "Use the two videos below to follow the written steps visually. The first is in English and lays out a systematic framework from threat modelling and data inventory to device security and data storage; the second is in Turkish and covers digital surveillance and practical privacy measures. The extra-videos section adds two more guides for everyday use."
            }
          },
          {
            type: "videos",
            items: [
              {
                id: "6AXkJ3dot2s",
                url: "https://www.youtube.com/watch?v=6AXkJ3dot2s",
                title: {
                  tr: "How To Protect Your Online Privacy With A Threat Model | Tutorial 2022",
                  en: "How To Protect Your Online Privacy With A Threat Model | Tutorial 2022"
                },
                source: {
                  tr: "The Hated One (İngilizce)",
                  en: "The Hated One (English)"
                },
                description: {
                  tr: "Tehdit modeli kurma, veri envanteri çıkarma, veri akışını analiz etme ve cihaz güvenliği gibi adımlarla sistematik mahremiyet rehberi.",
                  en: "A systematic privacy tutorial covering threat modelling, building a data inventory, analysing data flows, and device security."
                }
              },
              {
                id: "9XpZcVRoZu0",
                url: "https://www.youtube.com/watch?v=9XpZcVRoZu0",
                title: {
                  tr: "Biri bizi gözetliyor!",
                  en: "Someone is watching us!"
                },
                source: {
                  tr: "Barış Özcan (Türkçe)",
                  en: "Barış Özcan (Turkish)"
                },
                description: {
                  tr: "Dijital gözetim ve veri toplama düzeninin nasıl işlediğini anlatıp şifreler, tarayıcı ve sosyal medya ayarları gibi pratik önlemlere değiniyor.",
                  en: "Explains how digital surveillance and data collection work and touches on practical measures such as passwords, browser, and social-media settings."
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
              tr: "İki ek kaynak: biri İngilizce olarak günlük mahremiyet araçlarını (tarayıcı, arama motoru, mesajlaşma, e-posta, VPN) hızlıca özetliyor; diğeri Türkçe olarak Tails, Qubes OS ve GrapheneOS gibi anonimlik ve izolasyon odaklı işletim sistemlerini inceliyor.",
              en: "Two extras: one quickly summarizes everyday privacy tools (browser, search engine, messaging, email, VPN) in English; the other looks at anonymity- and isolation-focused systems such as Tails, Qubes OS, and GrapheneOS in Turkish."
            },
            items: [
              {
                id: "UgXjxQsyk4w",
                url: "https://www.youtube.com/watch?v=UgXjxQsyk4w",
                title: {
                  tr: "Privacy 101",
                  en: "Privacy 101"
                },
                source: {
                  tr: "Naomi Brockwell TV (İngilizce)",
                  en: "Naomi Brockwell TV (English)"
                },
                description: {
                  tr: "Tarayıcı, arama motoru, mesajlaşma uygulamaları, e-posta, takvim ve VPN için gizlilik odaklı alternatiflere hızlı bakış.",
                  en: "A quick look at privacy-focused alternatives for browsers, search engines, messaging apps, email, calendars, and VPNs."
                }
              },
              {
                id: "JIlYiWlgOog",
                url: "https://www.youtube.com/watch?v=JIlYiWlgOog",
                title: {
                  tr: "Windows'u Sil. Anonimlik İçin 3 Gerçek OS",
                  en: "Delete Windows: 3 Real OSes for Anonymity"
                },
                source: {
                  tr: "Yusuf İpek (Türkçe)",
                  en: "Yusuf İpek (Turkish)"
                },
                description: {
                  tr: "Tails, Qubes OS, Whonix ve GrapheneOS gibi gizlilik odaklı işletim sistemlerinin ne sunduğunu ve kime uygun olduğunu anlatıyor.",
                  en: "Explains what privacy-focused systems such as Tails, Qubes OS, Whonix, and GrapheneOS offer and who they suit."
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
              tr: "Bu rehberdeki bilgileri derinleştirmek ve güncel kalmak için aşağıdaki bağımsız kaynakları takip edebilirsiniz. Hiçbir araç veya hizmet tek başına sihirli değildir; önemli olan tehdit modelinize uygun araçları seçmek ve ayarlarını anlamaktır.",
              en: "To deepen and stay current with the information in this guide, follow the independent sources below. No tool or service is magic on its own; what matters is choosing tools that fit your threat model and understanding their settings."
            }
          },
          {
            type: "links",
            items: [
              {
                href: "https://www.privacyguides.org/",
                external: true,
                label: "Privacy Guides",
                text: {
                  tr: "Topluluk tarafından bakımı yapılan araç ve hizmet önerileri, tehdit modeli rehberleri",
                  en: "Community-maintained tool and service recommendations, threat-model guides"
                }
              },
              {
                href: "https://ssd.eff.org/",
                external: true,
                label: "EFF — Surveillance Self-Defense",
                text: {
                  tr: "Dijital güvenlik ve mahremiyet için senaryo bazlı rehberler",
                  en: "Scenario-based guides for digital security and privacy"
                }
              },
              {
                href: "https://www.torproject.org/",
                external: true,
                label: "Tor Project",
                text: {
                  tr: "Tor Browser indirme, ağ ve anonimlik belgeleri",
                  en: "Tor Browser downloads, network, and anonymity documentation"
                }
              },
              {
                href: "https://grapheneos.org/",
                external: true,
                label: "GrapheneOS",
                text: {
                  tr: "Pixel cihazlar için güvenlik ve mahremiyet odaklı işletim sistemi",
                  en: "Security- and privacy-focused operating system for Pixel devices"
                }
              },
              {
                href: "https://www.qubes-os.org/",
                external: true,
                label: "Qubes OS",
                text: {
                  tr: "Uygulamaları sanal makinelerle izole eden güvenlik odaklı işletim sistemi",
                  en: "Security-focused OS that isolates apps in virtual machines"
                }
              },
              {
                href: "https://tails.net/",
                external: true,
                label: "Tails",
                text: {
                  tr: "USB'den çalışan, iz bırakmayan ve Tor'a yönlendiren işletim sistemi",
                  en: "Amnesic OS that runs from USB and routes through Tor"
                }
              },
              {
                href: "https://github.com/1Xnes/turkish-privacy-guide",
                external: true,
                label: "Türkçe Mahremiyet Rehberi (topluluk)",
                text: {
                  tr: "Türkiye ve Türkçe için topluluk tarafından hazırlanan araç ve kaynak listesi",
                  en: "Community-curated tools and resources in Turkish for Turkey"
                }
              },
              {
                href: "https://thenewoil.org/",
                external: true,
                label: "The New Oil",
                text: {
                  tr: "Topluluk odaklı, reklamsız ve bağımsız mahremiyet rehberleri ile araç listeleri",
                  en: "Community-oriented, ad-free, independent privacy guides and tool lists"
                }
              }
            ]
          }
        ]
      }
    ]
  }
]);
