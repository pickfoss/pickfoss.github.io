window.LP = window.LP || {};

LP.data.addArticles([
{
    "id": "opsec-and-digital-privacy-guide",
    "category": "privacy-security",
    "order": 18,
    "icon": "shield-check",
    "tone": "plum",
    "published": "2026-12-26",
    "updated": "2026-12-26",
    "readingTime": 40,
    "level": {
      "tr": "Orta",
      "en": "Intermediate"
    },
    "title": {
      "tr": "Operasyonel Güvenlik (OPSEC) ve Dijital Gizlilik Rehberi: Tehdit Modeli, İpuçları ve Adım Adım Korunma",
      "en": "Operational Security (OPSEC) and Digital Privacy Guide: Threat Modelling, Tips and Step-by-Step Protection"
    },
    "summary": {
      "tr": "Gizlilik ayarlarının ötesine geçen operasyonel güvenlik rehberi: kritik bilgiyi tanımlamak, tehdit modeli kurmak, kimlikleri ayırmak, iletişimi ve konumu korumak, meta verileri temizlemek, seyahat ve yüksek riskli durumlara hazırlanmak ve ihlal sonrası doğru adımları atmak.",
      "en": "An operational security guide that goes beyond privacy settings: identifying critical information, building a threat model, compartmentalising identities, protecting communications and location, removing metadata, preparing for travel and high-risk situations, and responding correctly after a breach."
    },
    "highlights": {
      "tr": [
        "OPSEC döngüsü: varlık, tehdit, zafiyet, risk ve karşı önlem adımları",
        "Kimlik izolasyonu, tarayıcı profilleri, takma adlar ve güvenli iletişim seçenekleri",
        "Fotoğraf, PDF ve ofis belgelerinden meta veri temizleme komutları",
        "Seyahat, sınır geçişi, fiziksel güvenlik ve olay müdahalesi için kontrol listeleri"
      ],
      "en": [
        "The OPSEC cycle: assets, threats, vulnerabilities, risk, and countermeasures",
        "Identity isolation, browser profiles, aliases, and secure communication options",
        "Commands to strip metadata from photos, PDFs, and office documents",
        "Checklists for travel, border crossings, physical security, and incident response"
      ]
    },
    "tags": {
      "tr": [
        "OPSEC",
        "Dijital Gizlilik",
        "Tehdit Modeli",
        "Güvenlik",
        "Anonimlik",
        "Seyahat",
        "İletişim"
      ],
      "en": [
        "OPSEC",
        "Digital Privacy",
        "Threat Modelling",
        "Security",
        "Anonymity",
        "Travel",
        "Communication"
      ]
    },
    "sections": [
      {
        "id": "what-is-opsec",
        "icon": "shield-check",
        "title": {
          "tr": "OPSEC nedir, gizlilik ve güvenlikten nasıl ayrılır?",
          "en": "What is OPSEC and how does it differ from privacy and security?"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "Operasyonel güvenlik (OPSEC), korumak istediğiniz kritik bilgiyi belirleyip ona yönelik tehditleri, zafiyetleri ve riskleri düzenli olarak değerlendirerek karşı önlemler uygulama sürecidir. Gizlilik, hangi bilgilerin sizin hakkınızda görülebileceğiyle; güvenlik, bu bilgilerin yetkisiz erişime karşı korunmasıyla; anonimlik ise eylemlerinizin kimliğinize bağlanamamasıyla ilgilidir. OPSEC bunların hepsini kapsayan bir düşünme biçimidir: yalnızca araç seçmez, aynı zamanda hangi bilgiyi kiminle, hangi kanaldan ve ne zaman paylaştığınızı yönetir.",
              "en": "Operational security (OPSEC) is the process of identifying the critical information you need to protect, regularly assessing threats, vulnerabilities, and risks against it, and applying countermeasures. Privacy concerns what information can be seen about you; security concerns protecting that information from unauthorised access; anonymity concerns whether your actions can be linked to your identity. OPSEC is a mindset encompassing all of these: it does not just pick tools, it manages what information you share, with whom, through which channel, and when."
            }
          },
          {
            "type": "table",
            "headers": {
              "tr": [
                "Kavram",
                "Sorusu",
                "Örnek"
              ],
              "en": [
                "Concept",
                "Question",
                "Example"
              ]
            },
            "rows": {
              "tr": [
                [
                  "Gizlilik",
                  "Hakkımda hangi veri toplanıyor ve kimler görebiliyor?",
                  "Reklam kimliğini sıfırlamak, konum geçmişini kapatmak."
                ],
                [
                  "Güvenlik",
                  "Verilerim ve hesaplarım saldırıya karşı korunuyor mu?",
                  "Güçlü parola, iki adımlı doğrulama, disk şifreleme."
                ],
                [
                  "Anonimlik",
                  "Bu eylem kimliğime bağlanabilir mi?",
                  "Tor veya ayrı kimlikle hesap açmak."
                ],
                [
                  "OPSEC",
                  "Kritik bilgim kimin elinde, hangi izi bırakıyorum, nasıl azaltırım?",
                  "İş ve özel hayatı ayrı cihaz, ağ ve hesaplarda yürütmek."
                ],
                [
                  "KOBİ / kurumsal güvenlik",
                  "Kurumun varlıklarını sürekli tehditlere karşı korumak.",
                  "Yama yönetimi, yetki ayrımı, olay müdahale planı."
                ]
              ],
              "en": [
                [
                  "Privacy",
                  "What data is collected about me and who can see it?",
                  "Resetting the advertising ID, disabling location history."
                ],
                [
                  "Security",
                  "Are my data and accounts protected against attacks?",
                  "Strong passwords, two-factor authentication, disk encryption."
                ],
                [
                  "Anonymity",
                  "Can this action be linked to my identity?",
                  "Creating an account with Tor or a separate identity."
                ],
                [
                  "OPSEC",
                  "Who holds my critical information, what traces do I leave, how do I reduce them?",
                  "Running work and private life on separate devices, networks, and accounts."
                ],
                [
                  "Enterprise security",
                  "Continuously protect an organisation's assets against threats.",
                  "Patch management, separation of duties, incident response plan."
                ]
              ]
            }
          },
          {
            "type": "p",
            "text": {
              "tr": "OPSEC yalnızca gazeteciler, aktivistler veya güvenlik araştırmacıları için değildir. Bir ebeveynin çocuğunun konumunu paylaşmaması, bir serbest çalışanın müşteri verilerini ayırması, bir öğrencinin sosyal medyada adresini gizlemesi de aynı döngünün küçük ölçekli uygulamasıdır. Önemli olan, tehdit modelinize uygun önlemleri seçmek ve güvenlik ile kullanılabilirlik arasında sürdürülebilir bir denge kurmaktır. Aşırı önlemler kısa sürede bırakılır; sürdürülebilir küçük alışkanlıklar daha güçlüdür.",
              "en": "OPSEC is not only for journalists, activists, or security researchers. A parent avoiding sharing a child's location, a freelancer separating client data, or a student hiding their address on social media are all small-scale applications of the same cycle. What matters is choosing measures that fit your threat model and striking a sustainable balance between security and usability. Extreme measures are abandoned quickly; sustainable small habits are stronger."
            }
          },
          {
            "type": "callout",
            "tone": "info",
            "title": {
              "tr": "OPSEC bir suç aracı değil, korunma disiplinidir",
              "en": "OPSEC is a protective discipline, not a crime tool"
            },
            "text": {
              "tr": "Bu rehberdeki yöntemler mahremiyetinizi, kaynaklarınızı, ailenizi ve işinizi korumak içindir. Yasalara ve kurum kurallarına uymak da operasyonel güvenliğin parçasıdır; başkalarının sistemlerine izinsiz erişim, kimlik taklidi veya zararlı faaliyetler için bu teknikleri kullanmak sizi hukuki ve etik sorumluluk altına sokar. Yüksek riskli durumlarda (aile içi şiddet, gazetecilik, insan hakları savunuculuğu) yerel uzman kuruluşlardan destek alın; hiçbir araç mutlak koruma garanti etmez.",
              "en": "The methods in this guide are meant to protect your privacy, sources, family, and work. Following the law and organisational rules is part of operational security too; using these techniques for unauthorised access, identity theft, or harmful activity creates legal and ethical liability. In high-risk situations (domestic violence, journalism, human rights advocacy), seek support from local specialist organisations; no tool guarantees absolute protection."
            }
          }
        ]
      },
      {
        "id": "threat-model",
        "icon": "circle-help",
        "title": {
          "tr": "Tehdit modeli: kimi, neyden, ne kadar koruyorsunuz?",
          "en": "Threat modelling: who are you protecting, from what, and how much?"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "Gizlilik rehberlerinin en büyük hatası herkese aynı listeyi vermesidir. Oysa öğrenci için en büyük risk hesap ele geçirme ve sosyal mühendislikken, gazeteci için kaynak gizliliği, aile içi şiddet mağduru için konum takibi, küçük işletme için müşteri verisi sızıntısı olabilir. Tehdit modeli dört soruyla başlar: Korunacak ne var? Bunu ele geçirmek isteyebilecek kim? Onlar hangi yollarla erişebilir? Yanlış giderse etkisi ne olur? Bu sorulara yazılı cevap vermek, hangi araçlara gerçekten ihtiyacınız olduğunu gösterir.",
              "en": "The biggest mistake in privacy guides is giving everyone the same list. The main risk for a student may be account takeover and social engineering, for a journalist source protection, for a domestic-abuse survivor location tracking, and for a small business customer-data leaks. Threat modelling starts with four questions: What needs protecting? Who might want to obtain it? How could they reach it? What is the impact if it goes wrong? Writing answers shows which tools you actually need."
            }
          },
          {
            "type": "table",
            "headers": {
              "tr": [
                "Varlık (korunacak şey)",
                "Olası tehdit",
                "İlk karşı önlem"
              ],
              "en": [
                "Asset (what to protect)",
                "Likely threat",
                "First countermeasure"
              ]
            },
            "rows": {
              "tr": [
                [
                  "Hesap erişimleri (e-posta, banka, sosyal medya)",
                  "Parola tekrarı, oltalama, veri ihlalleri.",
                  "Benzersiz parolalar, parola yöneticisi, 2FA/passkey, ihlal izleme."
                ],
                [
                  "Konum ve günlük rutin",
                  "Takip, fiziksel güvenlik, veri simsarları.",
                  "Konum izinlerini kısıtla, sosyal medyada gecikmeli paylaşım, gizli adres."
                ],
                [
                  "İletişim içeriği ve kişi listesi",
                  "Telefon dinleme, mesaj yedeği, hesap ele geçirme.",
                  "Uçtan uca şifreli uygulamalar, ekran kilidi, cihaz şifreleme, yedek şifreleme."
                ],
                [
                  "Kimlik ve finansal bilgiler",
                  "Kimlik hırsızlığı, dolandırıcılık.",
                  "Belgeleri şifreli sakla, SMS yerine uygulama tabanlı 2FA, kredi raporu takibi."
                ],
                [
                  "İş / kaynak / müşteri bilgileri",
                  "Kurumsal casusluk, sözleşme ihlali, hedefli saldırı.",
                  "Ayrı cihaz ve hesaplar, erişim sınırı, şifreli depolama, olay planı."
                ],
                [
                  "İtibar ve sosyal çevre",
                  "Yanlış anlaşılma, doxing, linç kültürü.",
                  "Paylaşım öncesi duraklama, kişisel bilgi azaltma, hesap görünürlüğünü kısma."
                ]
              ],
              "en": [
                [
                  "Account access (email, bank, social media)",
                  "Password reuse, phishing, data breaches.",
                  "Unique passwords, password manager, 2FA/passkeys, breach monitoring."
                ],
                [
                  "Location and daily routine",
                  "Stalking, physical safety, data brokers.",
                  "Restrict location permissions, delayed social posting, private address."
                ],
                [
                  "Communication content and contacts",
                  "Phone interception, message backups, account takeover.",
                  "End-to-end encrypted apps, screen lock, device encryption, encrypted backups."
                ],
                [
                  "Identity and financial data",
                  "Identity theft, fraud.",
                  "Store documents encrypted, app-based 2FA instead of SMS, credit report monitoring."
                ],
                [
                  "Work / source / client data",
                  "Corporate espionage, contract breach, targeted attack.",
                  "Separate devices and accounts, access limits, encrypted storage, incident plan."
                ],
                [
                  "Reputation and social circle",
                  "Misunderstanding, doxing, harassment.",
                  "Pause before posting, minimise personal data, limit account visibility."
                ]
              ]
            }
          },
          {
            "type": "checklist",
            "items": [
              {
                "tr": "Korunacak en önemli üç bilgimi yazdım; hepsini aynı anda korumaya çalışmıyorum.",
                "en": "I wrote down my three most important pieces of information; I am not trying to protect everything at once."
              },
              {
                "tr": "Tehdit edebilecek kişi veya grupları gerçekçi biçimde listeledim: veri simsarları, dolandırıcılar, eski bir tanıdık, işveren, belirli bir çevre.",
                "en": "I realistically listed who or what could threaten me: data brokers, scammers, a former acquaintance, an employer, a specific community."
              },
              {
                "tr": "Her tehdit için erişim yolu ve olasılığı düşündüm; düşük olasılıklı senaryolara aşırı kaynak ayırmıyorum.",
                "en": "For each threat I considered the access path and likelihood, and I am not over-investing in low-probability scenarios."
              },
              {
                "tr": "En kötü durumda etkinin ne olacağını ve hangi önlemin bunu kabul edilebilir seviyeye indireceğini not ettim.",
                "en": "I noted the worst-case impact and which measure reduces it to an acceptable level."
              },
              {
                "tr": "Önlemlerimin kullanılabilir olduğunu ve günlük hayatımı sürdürebileceğimi kontrol ettim.",
                "en": "I checked that my measures are usable and that I can sustain them in daily life."
              }
            ]
          },
          {
            "type": "callout",
            "tone": "warn",
            "title": {
              "tr": "Yüksek riskli durumlarda yalnız kalma",
              "en": "Do not do this alone in high-risk situations"
            },
            "text": {
              "tr": "Aile içi şiddet, takip, siyasi baskı, savaş bölgesi veya kaynak koruma gibi durumlarda genel rehberler yetersiz kalır. Yerel kadın dernekleri, gazetecilik örgütleri, insan hakları kuruluşları veya Access Now gibi dijital güvenlik yardım hatları size duruma özel plan yapmada destek olabilir. Acil fiziksel güvenlik tehlikesi varsa dijital önlemlerden önce acil yardım hattını arayın.",
              "en": "General guides are not enough for domestic violence, stalking, political pressure, conflict zones, or source protection. Local women's organisations, journalism bodies, human rights groups, or digital-security helplines such as Access Now can help build a situation-specific plan. If there is immediate physical danger, call emergency services before digital measures."
            }
          }
        ]
      },
      {
        "id": "opsec-cycle",
        "icon": "list",
        "title": {
          "tr": "OPSEC döngüsü: beş adımda uygulamalı risk azaltma",
          "en": "The OPSEC cycle: practical risk reduction in five steps"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "OPSEC tek seferlik bir ayar değil, sürekli bir döngüdür. Bir adımı atlayıp araç satın almak, çoğu zaman gerçek riski gözden kaçırır. Örneğin pahalı bir VPN almak, aynı parolayı kullandığınız e-postanızı korumaz; karmaşık bir mesajlaşma uygulaması kullanmak da ekran kilidi olmayan bir telefonda işe yaramaz. Aşağıdaki döngü, her yeni uygulama, hesap, cihaz veya seyahat öncesinde tekrarlanabilir.",
              "en": "OPSEC is not a one-time setting but a continuous cycle. Skipping a step and buying a tool often misses the real risk. For example, a paid VPN does not protect the email account where you reuse a password; a complex messaging app is useless on a phone without a screen lock. The cycle below can be repeated before every new app, account, device, or trip."
            }
          },
          {
            "type": "table",
            "headers": {
              "tr": [
                "Adım",
                "Sorulacak soru",
                "Örnek uygulama"
              ],
              "en": [
                "Step",
                "Question to ask",
                "Example action"
              ]
            },
            "rows": {
              "tr": [
                [
                  "1. Kritik bilgiyi belirle",
                  "Hangi bilgi açığa çıkarsa bana zarar verir?",
                  "Ev adresi, kaynak kimliği, müşteri listesi, aile fotoğrafları."
                ],
                [
                  "2. Tehdidi analiz et",
                  "Bu bilgiyi kim, neden ve nasıl elde edebilir?",
                  "Veri simsarları, oltalama çetesi, eski ortak, fiziksel takip."
                ],
                [
                  "3. Zafiyeti bul",
                  "Beni savunmasız bırakan alışkanlık veya eksik nedir?",
                  "Aynı parola, açık sosyal medya profili, şifresiz yedek, eski yazılım."
                ],
                [
                  "4. Riski değerlendir",
                  "Olasılık ve etki ne kadar? Hangi riski kabul ediyorum?",
                  "Düşük olasılık yüksek etki: hesap kurtarma; yüksek olasılık düşük etki: reklam takibi."
                ],
                [
                  "5. Karşı önlem al ve izle",
                  "Hangi önlem riski kabul edilebilir seviyeye indirir ve işe yarıyor mu?",
                  "Parola yöneticisi + 2FA; üç ayda bir eski hesapları kapatma; seyahat öncesi cihaz temizliği."
                ]
              ],
              "en": [
                [
                  "1. Identify critical information",
                  "Which information would harm me if exposed?",
                  "Home address, source identity, client list, family photos."
                ],
                [
                  "2. Analyse the threat",
                  "Who could obtain this, why, and how?",
                  "Data brokers, phishing gangs, a former partner, physical surveillance."
                ],
                [
                  "3. Find vulnerabilities",
                  "What habit or gap leaves me defenceless?",
                  "Password reuse, public social profile, unencrypted backup, outdated software."
                ],
                [
                  "4. Assess risk",
                  "How likely and how severe? Which risk do I accept?",
                  "Low-likelihood high-impact: account recovery; high-likelihood low-impact: ad tracking."
                ],
                [
                  "5. Apply countermeasures and monitor",
                  "Which measure lowers the risk to an acceptable level, and is it working?",
                  "Password manager + 2FA; close old accounts quarterly; clean devices before travel."
                ]
              ]
            }
          },
          {
            "type": "callout",
            "tone": "tip",
            "title": {
              "tr": "En küçük etkili değişiklikle başlayın",
              "en": "Start with the smallest effective change"
            },
            "text": {
              "tr": "Her şeyi aynı hafta değiştirmeye çalışmak, yarım kalan ayarlar ve unutulan hesaplar bırakır. Önce en yüksek riskli iki veya üç maddeyi seçin: örneğin birincil e-posta hesabınızı benzersiz parola, passkey veya uygulama tabanlı 2FA ve kurtarma koduyla güvenceye almak; telefonunuzun ekran kilidini ve şifrelemesini açmak; bulut yedeklerinizi şifrelemek. Bunlar tamamlandıktan sonra sıradaki katmana geçin.",
              "en": "Trying to change everything in one week leaves half-finished settings and forgotten accounts. Pick the two or three highest-risk items first: for example, securing your primary email with a unique password, a passkey or app-based 2FA, and recovery codes; enabling screen lock and encryption on your phone; encrypting cloud backups. Move to the next layer only after these are complete."
            }
          }
        ]
      },
      {
        "id": "compartmentalisation",
        "icon": "layers",
        "title": {
          "tr": "Bölmeler: kimlikleri, cihazları ve tarayıcıları ayırmak",
          "en": "Compartmentalisation: separating identities, devices, and browsers"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "OPSEC'in en etkili tek tekniği bölmelerdir: farklı işler için farklı hesaplar, profiller, e-posta adresleri ve gerektiğinde farklı cihazlar kullanmak. Amaç, bir alandaki hatanın diğerine sızmasını engellemektir. Örneğin alışveriş sitelerinde kullandığınız e-posta adresi sızarsa, o adresle açtığınız tek bir alışveriş hesabı etkilenir; ana e-postanız ve kimliğiniz zarar görmez. Ancak bölmeler yalnızca teknik ayarla değil, davranışsal disiplinle çalışır: aynı takma adı, telefondaki kişi reçetesini veya tarayıcı çerezini iki kimlik arasında paylaşırsanız bölme çöker.",
              "en": "The single most effective OPSEC technique is compartmentalisation: using different accounts, profiles, email addresses, and when needed different devices for different activities. The goal is to stop a mistake in one area from leaking into another. For example, if the email address you use for shopping leaks, only shopping accounts tied to it are affected; your main email and identity stay safe. Compartments work only with behavioural discipline, however: sharing the same alias, phone contact list, or browser cookies between two identities collapses the barrier."
            }
          },
          {
            "type": "table",
            "headers": {
              "tr": [
                "Katman",
                "Nasıl ayrılır?",
                "Neye yarar?",
                "Sık yapılan hata"
              ],
              "en": [
                "Layer",
                "How to separate",
                "What it protects",
                "Common mistake"
              ]
            },
            "rows": {
              "tr": [
                [
                  "E-posta",
                  "Ana e-posta, alışveriş, sosyal ve iş için farklı adresler; takma ad servisi kullanmak.",
                  "Kimlik avı ve veri sızıntısı sonrası hangi hesabın etkilendiğini daraltmak.",
                  "Tüm hesapları aynı Gmail adresine bağlamak; kurtarma e-postasını yanlış yere yazmak."
                ],
                [
                  "Tarayıcı",
                  "Ayrı profiller veya Firefox Multi-Account Containers; ayrı çerez ve geçmiş alanları.",
                  "Reklam takibini ve platformlar arası kimlik bağlantısını azaltmak.",
                  "Bankacılık ve sosyal medyayı aynı profilde açmak; gereksiz eklentiler."
                ],
                [
                  "Telefon profili",
                  "Android iş profili veya ikinci kullanıcı; iş uygulamalarını özel uygulamalardan ayırmak.",
                  "İşverenin cihaz yönetiminin tüm özel veriye erişimini sınırlamak; bildirim karışıklığını azaltmak.",
                  "Aynı cihaza iş sertifikası kurup kişisel fotoğrafları da aynı alanda tutmak."
                ],
                [
                  "Cihaz",
                  "Yüksek riskli işler için ayrı, minimal veri içeren ikinci cihaz veya Tails USB.",
                  "Ana cihazda kötü amaçlı yazılım veya fiziksel ele geçirme riskini ayırmak.",
                  "İkinci cihazda ana hesaba giriş yapmak, aynı Wi-Fi'ye bağlanmak."
                ],
                [
                  "Ağ",
                  "Ev ağı, misafir ağı, mobil veri ve gerekliyse Tor.",
                  "IP tabanlı takibi ve ağ genelindeki izlemeyi azaltmak.",
                  "Tüm kimlikleri aynı router altında toplamak; DNS sızıntısını kontrol etmemek."
                ]
              ],
              "en": [
                [
                  "Email",
                  "Separate addresses for main, shopping, social, and work; use an alias service.",
                  "Limit which account is affected when phishing or a breach happens.",
                  "Tying every account to one Gmail address; putting recovery email in the wrong place."
                ],
                [
                  "Browser",
                  "Separate profiles or Firefox Multi-Account Containers; isolated cookies and history.",
                  "Reduce ad tracking and cross-platform identity linking.",
                  "Opening banking and social media in the same profile; unnecessary extensions."
                ],
                [
                  "Phone profile",
                  "Android work profile or a second user; separate work apps from private ones.",
                  "Limit what device management can see; reduce notification leaks.",
                  "Installing a work certificate on the same phone as personal photos."
                ],
                [
                  "Device",
                  "A separate, minimal second device or a Tails USB for high-risk work.",
                  "Separate malware or physical seizure risk from your main device.",
                  "Signing into the main account on the second device or sharing the same Wi-Fi."
                ],
                [
                  "Network",
                  "Home network, guest network, mobile data, and Tor when needed.",
                  "Reduce IP-based tracking and network-wide observation.",
                  "Grouping all identities behind one router; ignoring DNS leaks."
                ]
              ]
            }
          },
          {
            "type": "callout",
            "tone": "warn",
            "title": {
              "tr": "Bölmeleri kirleten sessiz bağlantılar",
              "en": "Silent links that contaminate compartments"
            },
            "text": {
              "tr": "Bir kimliği diğerine bağlayan en yaygın izler şunlardır: aynı kullanıcı adı, aynı profil fotoğrafı, aynı telefon numarası, aynı kurtarma e-postası, aynı cüzdan adresi, aynı takma ad ve aynı yazım tarzı. İki hesabı ayırırken yalnızca giriş bilgilerini değil, bu üstü kapalı benzerlikleri de ayırmanız gerekir. Ayrıca tarayıcıda aynı sekmede iki hesaba giriş yapmak, oturum çerezlerini paylaşmak bölmeyi anında bozar.",
              "en": "The most common traces linking one identity to another are the same username, profile photo, phone number, recovery email, wallet address, alias, and writing style. When separating two accounts, you must separate not only credentials but these subtle similarities. Signing into two accounts in the same browser window shares session cookies and breaks the compartment instantly."
            }
          }
        ]
      },
      {
        "id": "accounts-and-recovery",
        "icon": "key",
        "title": {
          "tr": "Hesaplar ve kurtarma: en yüksek getirili güvenlik adımları",
          "en": "Accounts and recovery: the highest-return security steps"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "OPSEC'in en büyük bölümü tekrar kullanılan parolalar ve zayıf kurtarma yollarıyla başlar. Bir hesabı ele geçiren saldırgan aynı e-posta ve parolayı diğer sitelerde denediğinde zincirleme ele geçirme yaşanır. Bu yüzden ilk adım, tüm hesaplar için benzersiz parola üreten bir parola yöneticisi kullanmak ve kritik hesaplarda iki adımlı doğrulamayı (2FA) açmaktır. Mümkünse SMS yerine uygulama tabanlı kod veya passkey kullanın; SMS, SIM takası ve operatör ele geçirmesine karşı zayıftır.",
              "en": "Much of OPSEC starts with reused passwords and weak recovery paths. When an attacker takes over one account and tries the same email and password on other sites, a chain of takeovers follows. The first step is therefore a password manager that generates unique passwords for every account, plus two-factor authentication (2FA) on critical accounts. Prefer app-based codes or passkeys over SMS when available; SMS is weak against SIM swapping and carrier takeover."
            }
          },
          {
            "type": "table",
            "headers": {
              "tr": [
                "Katman",
                "Nasıl yapılır?",
                "Neye karşı korur?"
              ],
              "en": [
                "Layer",
                "How",
                "Protects against"
              ]
            },
            "rows": {
              "tr": [
                [
                  "Parola yöneticisi",
                  "Bitwarden, KeePassXC veya Proton Pass; güçlü ana parola ve acil durum kiti.",
                  "Parola tekrarı, phishing'de sahte siteye yazma, hesap listesi kaybı."
                ],
                [
                  "İki adımlı doğrulama",
                  "Aegis, Ente Auth, 2FAS veya donanım anahtarı (YubiKey); SMS'i kapatın.",
                  "Çalınan parola, veri ihlali, uzaktan giriş denemeleri."
                ],
                [
                  "Passkey",
                  "Destekleyen hesaplarda cihaz/senkron tabanlı geçiş anahtarı; yedek cihaz ekleyin.",
                  "Oltalama ve parola çalınması; ancak kurtarma yöntemini kaybetmeyin."
                ],
                [
                  "Kurtarma kodları",
                  "Kâğıda yazıp güvenli bir yerde saklayın; telefonla aynı çantada tutmayın.",
                  "Telefon kaybı, uygulama silinmesi, hesap kilitlenmesi."
                ],
                [
                  "SIM takası koruması",
                  "Operatörde hesap PIN'i/parolası, numara taşıma kilidi, mümkünse SMS 2FA'yı kaldırma.",
                  "Saldırganın numaranızı yeni SIM'e taşıyıp giriş kodlarını alması."
                ],
                [
                  "İhlal izleme",
                  "Have I Been Pwned gibi servislerle e-postanızı kontrol edin; parola yöneticisinin uyarılarını açın.",
                  "Sızmış parola ve eski hesapların fark edilmeden kullanılması."
                ]
              ],
              "en": [
                [
                  "Password manager",
                  "Bitwarden, KeePassXC, or Proton Pass; a strong master password and an emergency kit.",
                  "Password reuse, entering secrets on phishing sites, losing the account list."
                ],
                [
                  "Two-factor authentication",
                  "Aegis, Ente Auth, 2FAS, or a hardware key (YubiKey); disable SMS where possible.",
                  "Stolen passwords, data breaches, remote login attempts."
                ],
                [
                  "Passkey",
                  "Device or synced passkey on supported accounts; add a backup device.",
                  "Phishing and password theft; do not lose the recovery method."
                ],
                [
                  "Recovery codes",
                  "Write them on paper and store them safely; do not keep them in the same bag as the phone.",
                  "Phone loss, app deletion, account lockout."
                ],
                [
                  "SIM-swap protection",
                  "Carrier account PIN/password, port-out lock, removing SMS 2FA where possible.",
                  "An attacker porting your number to a new SIM to receive login codes."
                ],
                [
                  "Breach monitoring",
                  "Check your email on services such as Have I Been Pwned; enable password-manager warnings.",
                  "Leaked passwords and old accounts being used unnoticed."
                ]
              ]
            }
          },
          {
            "type": "checklist",
            "items": [
              {
                "tr": "Birincil e-posta hesabımda benzersiz parola, uygulama tabanlı 2FA veya passkey ve yedek kurtarma kodu var.",
                "en": "My primary email account has a unique password, app-based 2FA or a passkey, and backup recovery codes."
              },
              {
                "tr": "Parola yöneticisinin ana parolasını ve kurtarma anahtarını güvenli, çevrimdışı bir yerde saklıyorum.",
                "en": "I keep the password manager's master password and recovery key in a safe offline location."
              },
              {
                "tr": "Önemli hesaplarda SMS 2FA'yı mümkünse kaldırdım veya operatör hesabıma PIN koydum.",
                "en": "I removed SMS 2FA on important accounts where possible or added a PIN to my carrier account."
              },
              {
                "tr": "Kurtarma e-postası ve telefonu güncel; eski, erişemediğim hesaplara bağlı değil.",
                "en": "My recovery email and phone are current and not tied to old accounts I cannot access."
              },
              {
                "tr": "Aynı parolayı kullandığım eski hesapları kapattım veya parolalarını değiştirdim.",
                "en": "I closed or changed the passwords of old accounts that reused the same password."
              },
              {
                "tr": "Tarayıcı ve parola yöneticisi güncel; şüpheli giriş uyarılarını kontrol ediyorum.",
                "en": "My browser and password manager are up to date, and I review suspicious-login alerts."
              }
            ]
          },
          {
            "type": "callout",
            "tone": "warn",
            "title": {
              "tr": "Telefonunuz hem anahtar hem kasa olmasın",
              "en": "Do not make your phone both the key and the vault"
            },
            "text": {
              "tr": "İki adımlı doğrulama uygulaması, parola yöneticisi ve kurtarma kodları aynı telefonda ve yedeksizse telefonun kaybolması veya bozulması tüm hesaplarınıza erişimi kesebilir. TOTP tohumlarını şifreli bir yedekle başka bir cihaza aktarın; kurtarma kodlarını kâğıda yazın. Buna karşılık kurtarma kodlarını cüzdanınızla aynı yerde taşımak da fiziksel hırsızlıkta risk oluşturur.",
              "en": "If your authenticator app, password manager, and recovery codes live only on the same phone with no backup, losing or breaking that phone can lock you out of every account. Export TOTP seeds in an encrypted backup to another device and write recovery codes on paper. Conversely, carrying recovery codes in the same wallet as your ID creates a risk in a physical theft."
            }
          }
        ]
      },
      {
        "id": "communications",
        "icon": "message-square",
        "title": {
          "tr": "İletişim güvenliği: uçtan uca şifreleme ve meta veri",
          "en": "Communication security: end-to-end encryption and metadata"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "Uçtan uca şifreli (E2EE) bir uygulama mesaj içeriğini sunucudan ve ağdan saklar, ancak kime, ne zaman, ne sıklıkla ve hangi cihazdan yazdığınız gibi meta verileri her zaman saklamaz. Bu yüzden “hangi uygulama daha güvenli?” sorusundan önce “kime karşı, hangi bilgiyi koruyorum ve karşımdaki kişi hangi uygulamayı kullanıyor?” sorusunu sormak gerekir. Signal günlük kullanım için olgun bir seçenektir; SimpleX ve Briar kimlik/telefon numarası gerektirmeyen veya eşten eşe çalışan senaryolar sunar; Matrix ise kendi sunucunuzu barındırmanıza izin verir.",
              "en": "An end-to-end encrypted (E2EE) app hides message content from servers and networks, but it does not always hide metadata such as who you talk to, when, how often, and from which device. Before asking “which app is safer?”, ask “against whom, protecting which information, and which app does the other person use?”. Signal is a mature option for daily use; SimpleX and Briar offer scenarios without phone-number identities or with peer-to-peer delivery; Matrix lets you host your own server."
            }
          },
          {
            "type": "table",
            "headers": {
              "tr": [
                "Uygulama / araç",
                "Çalışma modeli",
                "Güçlü yönü",
                "Sınırı"
              ],
              "en": [
                "App / tool",
                "Model",
                "Strength",
                "Limit"
              ]
            },
            "rows": {
              "tr": [
                [
                  "Signal",
                  "Merkezi sunucu, telefon numarasıyla kayıt, E2EE.",
                  "Olgun şifreleme, açık kaynak istemci, disappearing messages, güvenlik numarası doğrulaması.",
                  "Meta veri sunucuda sınırlı da olsa görülebilir; yedekler şifrelenmeli, numara gizliliği sınırlı."
                ],
                [
                  "SimpleX Chat",
                  "Sunucular aracılığıyla, kalıcı kullanıcı kimliği gerektirmeyen kuyruk tabanlı iletim.",
                  "Telefon numarası veya hesap adı gerekmez; her kişi için ayrı bağlantı.",
                  "Yeni ve daha az yaygın; karşı tarafın da kullanması gerekir, yedekleme alışkanlığı önemli."
                ],
                [
                  "Briar",
                  "Tor veya yerel ağ üzerinden eşten eşe; senkronize değil.",
                  "İnternet kesintilerinde bile yerel ağ/Bluetooth ile mesajlaşma; hesap sunucusu yok.",
                  "Yalnızca çevrimiçi cihazlar arasında; grup ve medya deneyimi sınırlı, pil tüketimi yüksek."
                ],
                [
                  "Matrix (Element)",
                  "Federasyonlu, kendi sunucunu barındırma seçeneği.",
                  "Topluluklar, köprüleme, kendi sunucunuzda veri kontrolü.",
                  "Uçtan uca şifreleme oda bazında açılmalı; yanlış yapılandırma meta veri sızdırır."
                ],
                [
                  "WhatsApp",
                  "Meta sunucuları, E2EE.",
                  "Yaygınlık; çoğu kişi zaten kullanıyor.",
                  "Meta veri ve yedekleme davranışı, telefon numarasına bağlılık; yedekleri şifreleyin."
                ],
                [
                  "E-posta (PGP/S-MIME)",
                  "Sunucular arası, uçtan uca değil.",
                  "Kurumsal ve hukuki kayıt için hâlâ gerekli.",
                  "Konu satırı ve meta veri açıktır; PGP kullanımı zahmetlidir ve yanlış anahtar yönetimi risklidir."
                ]
              ],
              "en": [
                [
                  "Signal",
                  "Central servers, phone-number registration, E2EE.",
                  "Mature encryption, open-source clients, disappearing messages, safety-number verification.",
                  "Metadata is still visible to the server to a degree; backups must be encrypted, number privacy is limited."
                ],
                [
                  "SimpleX Chat",
                  "Queue-based delivery through servers without a persistent user identity.",
                  "No phone number or account name; a separate connection per contact.",
                  "Newer and less widespread; the other person must use it too, and backups matter."
                ],
                [
                  "Briar",
                  "Peer-to-peer over Tor or local network; no sync.",
                  "Messaging over local network/Bluetooth during internet outages; no account server.",
                  "Only between online devices; limited groups and media, high battery use."
                ],
                [
                  "Matrix (Element)",
                  "Federated, with a self-hosting option.",
                  "Communities, bridging, and data control on your own server.",
                  "E2EE must be enabled per room; misconfiguration leaks metadata."
                ],
                [
                  "WhatsApp",
                  "Meta servers, E2EE.",
                  "Ubiquity; most people already use it.",
                  "Metadata and backup behaviour, phone-number binding; encrypt backups."
                ],
                [
                  "Email (PGP/S-MIME)",
                  "Server-to-server, not end-to-end by default.",
                  "Still required for enterprise and legal records.",
                  "Subject lines and metadata are open; PGP is cumbersome and key mismanagement is risky."
                ]
              ]
            }
          },
          {
            "type": "checklist",
            "items": [
              {
                "tr": "Hassas bir konuşmaya başlamadan önce karşımdaki kişinin güvenlik numarasını veya QR kodunu doğruladım.",
                "en": "Before a sensitive conversation I verified the other person's safety number or QR code."
              },
              {
                "tr": "Bildirim önizlemelerini kapattım; kilit ekranında mesaj içeriği görünmüyor.",
                "en": "I turned off notification previews; message content is not visible on the lock screen."
              },
              {
                "tr": "Mesaj yedeklerini şifreledim veya bulut yedeklemeyi kapattım; yedek parolasını güvenli yerde tutuyorum.",
                "en": "I encrypted message backups or disabled cloud backup, and keep the backup passphrase safe."
              },
              {
                "tr": "Kaybolan mesajlar özelliğini açtım; ancak karşı tarafın ekran görüntüsü alabileceğini biliyorum.",
                "en": "I enabled disappearing messages, while knowing the other party can still take screenshots."
              },
              {
                "tr": "Hassas işlerde cihazı yanımda tutmuyorum, gereksiz kişi ve grupları çıkardım, eski sohbetleri temizledim.",
                "en": "For sensitive work I keep the device with me, left unnecessary groups, and cleaned old chats."
              },
              {
                "tr": "Acil bir durumda hangi kanaldan, hangi kod kelimeyle haberleşeceğimi önceden konuştum.",
                "en": "I agreed in advance on a fallback channel and code word for emergencies."
              }
            ]
          },
          {
            "type": "callout",
            "tone": "warn",
            "title": {
              "tr": "Şifreleme cihaz ele geçirilmesine karşı tek başına yetmez",
              "en": "Encryption alone does not stop device seizure"
            },
            "text": {
              "tr": "Mesajlar şifreli olsa bile telefon açık ve kilit ekranı çözülmüşse tüm sohbetler okunabilir. Seyahat veya yüksek risk öncesi cihazı kapatın (birçok sistemde veri şifreli kalır), biyometrik kilit yerine yalnızca sizin bildiğiniz güçlü parola kullanın ve geçici olarak gereksiz uygulamaları kaldırın. Bazı ülkelerde sınır görevlileri cihaz parolasını talep edebilir; hukuki durumu önceden araştırın ve gerekirse cihazı açmadan seyahat için ikinci, temiz bir cihaz kullanın.",
              "en": "Even with encrypted messages, if the phone is unlocked and the screen lock is bypassed, every chat can be read. Before travel or high-risk events, power the device off (on many systems data stays encrypted), use a strong passphrase only you know rather than biometrics, and temporarily remove unnecessary apps. In some countries border officers can demand your device passcode; research the legal situation in advance and, if needed, travel with a second clean device that stays locked."
            }
          }
        ]
      },
      {
        "id": "browsing-and-network",
        "icon": "globe",
        "title": {
          "tr": "Tarayıcı, ağ ve VPN/Tor: neyi gerçekten gizler?",
          "en": "Browser, network, and VPN/Tor: what do they actually hide?"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "VPN'ler internet servis sağlayıcınızdan trafiğinizi gizler, ancak VPN sağlayıcısı da trafiğinizi ve bağlandığınız siteleri görebilir; ayrıca çerezler, hesaplar ve tarayıcı parmak izi sizi yine tanıyabilir. Tor, trafiği üç aktörden geçirerek IP adresinizi ve hedef siteyle bağlantınızı gizler, ama yavaştır, giriş yaptığınız hesap kimliğinizi yine açığa çıkarır ve açtığınız dosyalar bağlantıyı bozabilir. Bu yüzden araç seçmeden önce hangi tehdide karşı olduğunuzu bilin: ağınızdaki biri mi, hedef site mi, reklam ağı mı, yoksa fiziksel takip mi?",
              "en": "VPNs hide your traffic from your internet provider, but the VPN provider can also see your traffic and the sites you connect to; cookies, accounts, and browser fingerprinting can still recognise you. Tor routes traffic through three relays to hide your IP address and your link to the destination, but it is slow, signing into an account reveals your identity anyway, and opening downloaded files can break the connection. Know which threat you face before choosing a tool: someone on your network, the destination site, an ad network, or physical surveillance?"
            }
          },
          {
            "type": "table",
            "headers": {
              "tr": [
                "Araç / önlem",
                "IP'yi gizler",
                "İçeriği gizler",
                "Sınırı"
              ],
              "en": [
                "Tool / measure",
                "Hides IP",
                "Hides content",
                "Limit"
              ]
            },
            "rows": {
              "tr": [
                [
                  "VPN",
                  "Evet, sağlayıcıya karşı; güvenilir sağlayıcı seçilmeli.",
                  "Hayır; yalnızca taşıma katmanını sarar (HTTPS zaten içeriği şifreler).",
                  "Sağlayıcı günlük tutabilir; tarayıcı çerezleri ve hesaplar kimliği açığa çıkarır."
                ],
                [
                  "Tor Browser",
                  "Evet; giriş/çıkış düğümlerini ayırır.",
                  "Siteye karşı içeriği değil, kimliğinizi gizler; HTTPS şart.",
                  "Yavaş, bazı siteler engelleyebilir; indirilen dosyalar güvenlik riski, giriş yapmak anonimliği bitirir."
                ],
                [
                  "Güvenilir DNS (DoH/DoT)",
                  "Hayır.",
                  "DNS sorgularını ağdan saklar.",
                  "Hedef site ve abonelik sağlayıcısı yine trafiği görür; DNS sağlayıcısı sorguları görür."
                ],
                [
                  "Ayrı tarayıcı profili",
                  "Hayır.",
                  "Çerez ve oturumları ayırır.",
                  "Aynı IP ve parmak izi bazı bağlantıları açığa çıkarabilir."
                ],
                [
                  "Reklam engelleyici",
                  "Hayır.",
                  "İzleme betiklerinin bir kısmını durdurur.",
                  "Tüm izlemeyi bitirmez; bazı siteler engelleyiciyi tespit eder."
                ],
                [
                  "Genel Wi-Fi'da VPN",
                  "Wi-Fi ağındaki kişilere karşı.",
                  "Ağın trafiği görmesini azaltır.",
                  "Sahte Captive Portal ve oltalama sayfalarına karşı dikkatli olun."
                ]
              ],
              "en": [
                [
                  "VPN",
                  "Yes, from the provider; choose a trustworthy provider.",
                  "No; it only wraps the transport (HTTPS already encrypts content).",
                  "The provider may keep logs; browser cookies and accounts reveal identity."
                ],
                [
                  "Tor Browser",
                  "Yes; separates entry and exit relays.",
                  "Hides your identity, not content from the site; HTTPS is required.",
                  "Slow, some sites block it; downloaded files are a security risk, logging in ends anonymity."
                ],
                [
                  "Trusted DNS (DoH/DoT)",
                  "No.",
                  "Hides DNS queries from the network.",
                  "The destination and ISP still see traffic; the DNS provider sees queries."
                ],
                [
                  "Separate browser profile",
                  "No.",
                  "Separates cookies and sessions.",
                  "The same IP and fingerprint can still connect some dots."
                ],
                [
                  "Ad blocker",
                  "No.",
                  "Stops some tracking scripts.",
                  "Does not end all tracking; some sites detect blockers."
                ],
                [
                  "VPN on public Wi-Fi",
                  "Against people on the Wi-Fi network.",
                  "Reduces what the network can see.",
                  "Watch out for fake captive portals and phishing pages."
                ]
              ]
            }
          },
          {
            "type": "code",
            "label": {
              "tr": "Tor bağlantısını komut satırından doğrulama örneği",
              "en": "Example: checking a Tor connection from the command line"
            },
            "text": "# If Tor is running locally with its SOCKS proxy on port 9050\ncurl --socks5-hostname 127.0.0.1:9050 https://check.torproject.org/api/ip\n\n# Compare with your normal connection\ncurl https://check.torproject.org/api/ip\n\n# Check which DNS resolver your system is using\nresolvectl status | grep -E \"Current DNS|DNS Servers\"",
            "note": {
              "tr": "Tor Browser kullanıyorsanız proxy portu genellikle 9150'dir; sistem Tor servisi ise 9050'dir. Bu komut yalnızca IP'nin çıkış düğümünden geldiğini gösterir; tarayıcınızdaki oturum ve hesapların sizi tanıyıp tanımadığını göstermez.",
              "en": "Tor Browser usually uses proxy port 9150; the system Tor service uses 9050. This command only shows that your IP comes from an exit relay; it does not show whether sessions and accounts in your browser recognise you."
            }
          },
          {
            "type": "checklist",
            "items": [
              {
                "tr": "Tarayıcımı güncel tutuyorum; yalnızca gerekli eklentileri kullanıyorum ve eklenti izinlerini kontrol ettim.",
                "en": "I keep my browser updated, use only necessary extensions, and reviewed their permissions."
              },
              {
                "tr": "Hassas işler için ayrı profil kullanıyorum; aynı pencerede farklı hesaplara giriş yapmıyorum.",
                "en": "I use a separate profile for sensitive work and do not sign into different accounts in the same window."
              },
              {
                "tr": "İndirdiğim dosyaları açmadan önce kaynağını ve türünü kontrol ediyorum; Tor üzerinden indirilen belgeleri çevrimdışı açıyorum.",
                "en": "Before opening downloads I check their source and type; I open documents downloaded through Tor offline."
              },
              {
                "tr": "VPN'in yalnızca ISP'den gizleme sağladığını, anonimlik sağlamadığını biliyorum.",
                "en": "I know a VPN only hides traffic from the ISP and does not provide anonymity."
              },
              {
                "tr": "Herkese açık Wi-Fi'da otomatik bağlanmayı kapattım; önemli işleri mobil veriyle yapıyorum.",
                "en": "I disabled auto-connect on public Wi-Fi and use mobile data for important work."
              },
              {
                "tr": "Şüpheli bir bağlantıya tıklamadan önce adresi ve sertifikayı kontrol ediyorum.",
                "en": "Before clicking a suspicious link I check the address and certificate."
              }
            ]
          }
        ]
      },
      {
        "id": "devices-and-os",
        "icon": "monitor",
        "title": {
          "tr": "Cihaz ve işletim sistemi güvenliği: Tails, Qubes ve günlük hijyen",
          "en": "Device and OS security: Tails, Qubes, and daily hygiene"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "Uygulamalar ve ayarlar ne kadar doğru olursa olsun, güncellenmeyen bir işletim sistemi veya kilit ekranı olmayan bir telefon tüm çabayı boşa çıkarır. Öncelik sırası şudur: güncellemeleri açık tutmak, ekran kilidi ve tam disk şifrelemesi kullanmak, uygulama izinlerini en aza indirmek ve yalnızca gerekli yazılımları kurmak. Daha yüksek riskli işler için Tails, bilgisayarı USB'den başlatıp tüm oturumu bellekte tutan ve kapanınca iz bırakmayan amnezik bir sistemdir; Qubes OS ise işleri ayrı sanal makinelere bölerek bölmeleri işletim sistemi seviyesine taşır.",
              "en": "No matter how correct the apps and settings are, an unpatched operating system or a phone without a screen lock defeats the effort. The priority order is: keep updates on, use a screen lock and full-disk encryption, minimise app permissions, and install only necessary software. For higher-risk work, Tails boots a computer from USB, keeps the session in memory, and leaves no trace when shut down; Qubes OS takes compartmentalisation to the OS level by separating tasks into isolated virtual machines."
            }
          },
          {
            "type": "table",
            "headers": {
              "tr": [
                "Araç / ayar",
                "Ne yapar?",
                "Kime uygun?",
                "Sınırı"
              ],
              "en": [
                "Tool / setting",
                "What it does",
                "Who is it for?",
                "Limit"
              ]
            },
            "rows": {
              "tr": [
                [
                  "Tam disk şifreleme (LUKS, BitLocker, FileVault)",
                  "Cihaz kapalıyken disk içeriğini okunamaz yapar.",
                  "Dizüstü, telefon kullanan herkes.",
                  "Cihaz açıkken veya parola çalınmışsa korumaz; kurtarma anahtarını kaybetmeyin."
                ],
                [
                  "Tails",
                  "USB'den amnezik oturum; Tor ve şifreli kalıcı depolama seçenekleri.",
                  "Gazeteci, kaynak, yüksek riskli tarama ve iletişim.",
                  "Donanım gerektirir, bazı sürücüler çalışmaz, kalıcı veri varsayılan olarak yoktur."
                ],
                [
                  "Qubes OS",
                  "Her işi ayrı VM'de izole eder; ağ ve USB yönlendirmesi kontrollüdür.",
                  "Yüksek güvenlik ihtiyacı olan teknik kullanıcılar.",
                  "Yüksek RAM (16 GB+) ve uyumlu donanım; öğrenme eğrisi dik."
                ],
                [
                  "GrapheneOS / CalyxOS",
                  "Sertleştirilmiş Android; uygulama izinleri ve profil ayrımı güçlü.",
                  "Gizlilik odaklı telefon kullanıcıları.",
                  "Pixel gibi desteklenen cihazlar; bazı bankacılık ve DRM uygulamaları sorun çıkarır."
                ],
                [
                  "USB ve harici disk hijyeni",
                  "Bilinmeyen USB'leri takmamak, otomatik çalıştırmayı kapatmak, yazma koruması.",
                  "Herkes.",
                  "Donanım seviyesindeki saldırılar (örneğin kötü niyetli USB cihazları) yazılımla tamamen engellenemez."
                ]
              ],
              "en": [
                [
                  "Full-disk encryption (LUKS, BitLocker, FileVault)",
                  "Makes disk contents unreadable when the device is off.",
                  "Everyone with a laptop or phone.",
                  "Does not protect when the device is unlocked or the passphrase is stolen; do not lose the recovery key."
                ],
                [
                  "Tails",
                  "Amnesic session from USB; Tor and optional encrypted persistent storage.",
                  "Journalists, sources, high-risk browsing and communication.",
                  "Needs hardware, some drivers may fail, persistent data is not stored by default."
                ],
                [
                  "Qubes OS",
                  "Isolates each task in a separate VM with controlled network and USB routing.",
                  "Technical users with high security needs.",
                  "Needs high RAM (16 GB+) and compatible hardware; steep learning curve."
                ],
                [
                  "GrapheneOS / CalyxOS",
                  "Hardened Android with strong app permissions and profile separation.",
                  "Privacy-focused phone users.",
                  "Supported devices such as Pixel; some banking and DRM apps may fail."
                ],
                [
                  "USB and external disk hygiene",
                  "Do not plug in unknown USB devices, disable autorun, use write protection.",
                  "Everyone.",
                  "Hardware-level attacks (such as malicious USB devices) cannot be fully stopped by software."
                ]
              ]
            }
          },
          {
            "type": "callout",
            "tone": "tip",
            "title": {
              "tr": "Telefon rehberiyle birlikte okuyun",
              "en": "Read together with the phone guide"
            },
            "text": {
              "tr": "Telefonunuzu özgürleştirmeyi düşünüyorsanız bu sitedeki Telefonunu Özgürleştir rehberi TWRP, GSI, GrapheneOS ve bankacılık uyumluluğu gibi teknik konuları ayrıntılı ele alıyor. OPSEC açısından kritik nokta, cihazın güncel güvenlik yaması alması ve ekran kilidinin biyometrik yerine güçlü parolayla korunmasıdır.",
              "en": "If you are considering freeing your phone, the Free Your Phone guide on this site covers TWRP, GSI, GrapheneOS, and banking compatibility in detail. From an OPSEC perspective, the critical point is that the device receives current security patches and that the lock screen is protected with a strong passphrase rather than only biometrics."
            }
          }
        ]
      },
      {
        "id": "metadata",
        "icon": "file-text",
        "title": {
          "tr": "Meta veri: dosyaların içindeki görünmeyen bilgi",
          "en": "Metadata: the invisible information inside files"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "Paylaştığınız bir fotoğraf yalnızca görüntüden ibaret değildir; telefon kameraları çekim zamanı, cihaz modeli, bazen GPS koordinatı ve yön bilgisini EXIF verisi olarak kaydeder. Ofis belgeleri yazar adı, şirket, önceki sürümler ve yorumlar; PDF dosyaları ise üretim yazılımı, font listesi ve bazen yerleştirilmiş ek dosyalar içerebilir. Bir belgeyi internetten indirip küçük bir düzenleme yaptıysanız, paylaştığınız sürümde bu izlerin bir kısmı hâlâ duruyor olabilir. Hassas bir belgeyi paylaşmadan önce meta verileri temizlemek, içeriği sansürlemek kadar önemlidir.",
              "en": "A photo you share is not just an image; phone cameras record capture time, device model, sometimes GPS coordinates and direction as EXIF data. Office documents can contain author names, company information, previous versions, and comments; PDFs may include the producing software, font list, and embedded files. If you downloaded a document and made a small edit, some of these traces may still be in the version you share. Removing metadata before sharing a sensitive file is as important as redacting the content."
            }
          },
          {
            "type": "code",
            "label": {
              "tr": "Fotoğraf ve belgelerden meta veri temizleme",
              "en": "Removing metadata from photos and documents"
            },
            "text": "# Read all metadata from a photo\nexiftool photo.jpg\n\n# Remove metadata and write a clean copy (the original stays untouched)\nexiftool -all= -o clean-photo.jpg photo.jpg\n\n# Strip metadata from common document formats with mat2\nmat2 document.pdf\nmat2 --inplace document.docx\n\n# Check a PDF or video for remaining metadata\nexiftool document.pdf\nexiftool video.mp4",
            "note": {
              "tr": "`exiftool -all=` bazı durumlarda renk profilini de kaldırır; görsel kaliteyi etkilememesi için görüntü işleme yazılımlarında test edin. Telefonunuzda paylaşım menüsündeki “konum bilgisini kaldır” seçeneği yalnızca bazı uygulamalarda çalışır; ekran görüntüsü almak da meta veriyi azaltır ama görüntü kalitesini düşürür.",
              "en": "`exiftool -all=` may also remove the colour profile; test in image software to make sure quality is not affected. The “remove location” option in a phone's share menu works only in some apps; taking a screenshot also reduces metadata but lowers image quality."
            }
          },
          {
            "type": "table",
            "headers": {
              "tr": [
                "Dosya türü",
                "İçerebileceği gizli bilgi",
                "Azaltma yolu"
              ],
              "en": [
                "File type",
                "Hidden info it may contain",
                "How to reduce"
              ]
            },
            "rows": {
              "tr": [
                [
                  "Fotoğraf (JPEG/HEIC)",
                  "GPS konumu, cihaz seri no, çekim tarihi, yön.",
                  "Paylaşmadan önce EXIF temizleyin veya ekran görüntüsü alın."
                ],
                [
                  "Ofis belgesi",
                  "Yazar, şirket, son düzenleyen, gizli yorumlar, izlenen değişiklikler.",
                  "Belge denetçisi ile inceleyin, yorumları silin, meta veriyi kaldırın."
                ],
                [
                  "PDF",
                  "Üretim yazılımı, yazar, gömülü dosyalar, katmanlar.",
                  "Düzleştirin, gömülü dosyaları kaldırın, meta veriyi sıfırlayın."
                ],
                [
                  "Video",
                  "GPS, cihaz modeli, oluşturulma zamanı.",
                  "Yeniden kodlayın veya meta veri temizleyici kullanın."
                ],
                [
                  "Ekran görüntüsü",
                  "Bildirim içerikleri, kullanıcı adları, sekme başlıkları.",
                  "Paylaşmadan önce kırpın ve hassas alanları kapatın."
                ],
                [
                  "Dosya adı ve klasör yolu",
                  "Gerçek ad, şirket, proje adı, tarih.",
                  "Paylaşmadan önce nötr isimler kullanın (`belge-01.pdf`)."
                ]
              ],
              "en": [
                [
                  "Photo (JPEG/HEIC)",
                  "GPS location, device serial, capture date, direction.",
                  "Strip EXIF before sharing or take a screenshot."
                ],
                [
                  "Office document",
                  "Author, company, last editor, hidden comments, tracked changes.",
                  "Inspect with Document Inspector, delete comments, remove metadata."
                ],
                [
                  "PDF",
                  "Producing software, author, embedded files, layers.",
                  "Flatten, remove attachments, reset metadata."
                ],
                [
                  "Video",
                  "GPS, device model, creation time.",
                  "Re-encode or use a metadata remover."
                ],
                [
                  "Screenshot",
                  "Notification contents, usernames, tab titles.",
                  "Crop and cover sensitive areas before sharing."
                ],
                [
                  "File name and folder path",
                  "Real name, company, project name, date.",
                  "Use neutral names before sharing (`document-01.pdf`)."
                ]
              ]
            }
          },
          {
            "type": "callout",
            "tone": "info",
            "title": {
              "tr": "Orijinali saklayın, paylaşılanı temizleyin",
              "en": "Keep the original, clean the shared copy"
            },
            "text": {
              "tr": "Meta veriyi temizlemek için her zaman ayrı bir kopya üretin; orijinal dosyayı arşivde saklamak isteyebilirsiniz. Paylaşım öncesi bir belgeyi yazdırıp taranmış gibi PDF'e dönüştürmek de meta veriyi büyük ölçüde azaltır, ancak tarayıcı uygulamasının kendi izlerini eklememesi için ayarlarını kontrol edin.",
              "en": "Always produce a separate copy when removing metadata; you may want to keep the original in your archive. Converting a document to PDF via print-to-PDF also reduces metadata significantly, but check the printer tool's settings so it does not add its own traces."
            }
          }
        ]
      },
      {
        "id": "social-media-and-osint",
        "icon": "search",
        "title": {
          "tr": "Sosyal medya ve açık kaynak istihbarat (OSINT): sizden ne öğrenilebilir?",
          "en": "Social media and open-source intelligence (OSINT): what can be learned about you?"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "Saldırganlar, dolandırıcılar ve veri toplayıcılar sizin hakkınızda bilgi toplamak için özel araçlara ihtiyaç duymaz; herkese açık kaynaklar yeterlidir. Profil fotoğrafı, doğum günü kutlamaları, okul adı, evcil hayvan ismi, sık gidilen kafe, çocuğunuzun okulu, tatil paylaşımları ve kullanıcı adı tekrarı birleştirildiğinde kimlik avı sorularına cevap veya güvenlik sorusu kırma mümkün olur. Sosyal medyada paylaşım yaparken “bu bilgiyi bir yabancı benimle ilgili hangi sonuca varmak için kullanır?” diye düşünmek, en etkili OPSEC alışkanlığıdır.",
              "en": "Attackers, scammers, and data collectors do not need special tools to learn about you; public sources are enough. When your profile photo, birthday wishes, school name, pet name, favourite café, child's school, holiday posts, and username reuse are combined, phishing security questions or account recovery can be answered. Before posting, asking “what conclusion could a stranger draw about me from this?” is the most effective OPSEC habit."
            }
          },
          {
            "type": "checklist",
            "items": [
              {
                "tr": "Kendi adımı, kullanıcı adımı ve e-posta adresimi arama motorlarında ve sosyal ağlarda arattım; eski ve unutulmuş hesapları not ettim.",
                "en": "I searched my name, usernames, and email address on search engines and social networks and noted old, forgotten accounts."
              },
              {
                "tr": "Farklı platformlarda aynı kullanıcı adını kullanıyorsam, hesapları birbirine bağlayan bu izi kaldırmayı veya ayırmayı düşündüm.",
                "en": "If I use the same username on different platforms, I considered removing or separating that linking trace."
              },
              {
                "tr": "Profilimin kimlere görünür olduğunu, etiketleme ve yorum izinlerini, geçmiş gönderileri kontrol ettim.",
                "en": "I reviewed who can see my profile, tagging and comment permissions, and old posts."
              },
              {
                "tr": "Ev adresi, kapı numarası, araç plakası, anahtar, biniş kartı, kargo etiketi gibi fotoğrafları paylaşmıyorum.",
                "en": "I do not share photos of my home address, door number, licence plate, keys, boarding passes, or shipping labels."
              },
              {
                "tr": "Çocukların ve yakınlarımın fotoğraflarını paylaşırken onların rızasını ve gizliliğini düşünüyorum; okul/konum bilgisi vermiyorum.",
                "en": "When sharing photos of children and relatives I consider their consent and privacy and avoid school/location details."
              },
              {
                "tr": "Veri simsarlarının sitelerinden çıkma (opt-out) talebinde bulundum veya düzenli olarak kontrol ediyorum.",
                "en": "I submitted opt-out requests to data-broker sites or review them regularly."
              },
              {
                "tr": "İş ve özel hayatımı aynı sosyal hesapta birleştirmiyorum; gerekiyorsa ayrı hesaplar kullanıyorum.",
                "en": "I do not merge work and private life in one social account; when needed I use separate accounts."
              }
            ]
          },
          {
            "type": "callout",
            "tone": "warn",
            "title": {
              "tr": "Gizli hesap, arkadaşınızın ekran görüntüsünü engellemez",
              "en": "A private account does not stop a friend's screenshot"
            },
            "text": {
              "tr": "“Sadece arkadaşlar görebilir” ayarı, kötü niyetli bir tanıdığın ekran görüntüsü almasını veya söylentiyi yaymasını engellemez. Hassas itirafları, sağlık bilgilerini, ilişki durumlarını ve işle ilgili şikâyetleri kalıcı olarak paylaşmamak en güvenli yoldur. Paylaşımı silmek her zaman yeterli değildir; arşivler, ekran görüntüleri ve önbellek kopyaları kalabilir.",
              "en": "The “friends only” setting does not stop a malicious acquaintance from taking a screenshot or spreading a rumour. The safest approach is not to permanently post sensitive confessions, health information, relationship status, or work complaints. Deleting a post is not always enough; archives, screenshots, and cached copies can remain."
            }
          }
        ]
      },
      {
        "id": "travel-and-borders",
        "icon": "map",
        "title": {
          "tr": "Seyahat, sınır geçişi ve cihaz aramaları",
          "en": "Travel, border crossings, and device searches"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "Seyahat, OPSEC'in en çok ihmal edilen alanıdır. Evde güvenli olan bir telefon, sınırda veya otel Wi-Fi'sinde farklı risklerle karşılaşır. Birçok ülke sınırda cihaz araması yapabilir; bazıları parola vermeyi reddetmeyi suç sayabilir veya cihazı geçici olarak alıkoyabilir. Bu yüzden yolculuk öncesi cihazı sadeleştirin: gereksiz hesaplardan çıkış yapın, hassas uygulamaları kaldırın, yedekleri şifreli olarak eve bırakın ve yalnızca seyahatte gereken hesapları taşıyın. Yasal durumu araştırmak ve gerekirse bir avukata danışmak da operasyonel güvenliğin parçasıdır.",
              "en": "Travel is the most neglected area of OPSEC. A phone that is safe at home faces different risks at a border or on hotel Wi-Fi. Many countries allow device searches at the border; some may criminalise refusing to give a passcode or hold the device temporarily. Before travelling, therefore, simplify the device: sign out of unnecessary accounts, remove sensitive apps, leave encrypted backups at home, and carry only the accounts you need for the trip. Researching the legal situation and consulting a lawyer when needed is part of operational security."
            }
          },
          {
            "type": "table",
            "headers": {
              "tr": [
                "Aşama",
                "Yapılacaklar",
                "Yapılmaması gerekenler"
              ],
              "en": [
                "Stage",
                "Actions",
                "What not to do"
              ]
            },
            "rows": {
              "tr": [
                [
                  "Yolculuk öncesi",
                  "Cihazı yedekleyip şifreli kopyayı evde bırakın; ikinci temiz cihaz veya yalnızca sınır için minimal profil hazırlayın; oturumları kapatın; eSIM/operatör planını ayarlayın.",
                  "Tüm hesapları ve hassas belgeleri sınırdan geçirecek cihazda taşımak; parolaları telefon kılıfında taşımak."
                ],
                [
                  "Sınırda",
                  "Cihazı kapatın; biyometrik yerine parola kullanın; sorulara sakin ve kısa cevap verin; formlarda yanlış beyan etmeyin.",
                  "Şifreli bir kasa gibi davranıp gereksiz gizem yaratmak; gümrük görevlisini tehdit etmek veya tartışmak."
                ],
                [
                  "Yolculuk sırasında",
                  "Otel Wi-Fi'sinde VPN kullanın; şifreli mesajlaşma dışında hassas bilgi göndermeyin; cihazı odada bırakırken kilitleyin.",
                  "Herkese açık bilgisayarda bankacılık yapmak; USB'yi bilinmeyen yerde şarj etmek."
                ],
                [
                  "Dönüşte",
                  "Cihazı tarayın, güncellemeleri yapın, oturumları ve girişleri gözden geçirin; sınırda kullanılan hesap şifrelerini değiştirin.",
                  "Ücretsiz SIM veya cihaz hediyesini doğrulamadan kullanmak; sınırda kullandığınız parolayı ana hesapta bırakmak."
                ]
              ],
              "en": [
                [
                  "Before travel",
                  "Back up the device and leave an encrypted copy at home; prepare a second clean device or a minimal profile; sign out of sessions; set up eSIM/carrier plans.",
                  "Carrying all accounts and sensitive documents across the border; keeping passwords in the phone case."
                ],
                [
                  "At the border",
                  "Power off the device; prefer a passcode over biometrics; answer calmly and briefly; never lie on forms.",
                  "Acting like an encrypted vault and creating needless suspicion; arguing with or threatening officers."
                ],
                [
                  "During the trip",
                  "Use a VPN on hotel Wi-Fi; avoid sending sensitive data outside encrypted messaging; lock the device when leaving it in the room.",
                  "Doing banking on a public computer; charging through unknown USB outlets."
                ],
                [
                  "After return",
                  "Scan the device, install updates, review sessions and logins, and change passwords of accounts used at the border.",
                  "Using free SIMs or devices without verification; leaving a border-used password on your main account."
                ]
              ]
            }
          },
          {
            "type": "callout",
            "tone": "warn",
            "title": {
              "tr": "Cihaz aramasında ne yapmalı?",
              "en": "What to do during a device search?"
            },
            "text": {
              "tr": "Sınır görevlisi cihazınızı incelemek isterse sakin olun, kibarca nedenini sorun ve hukuki haklarınızı bilin. Birçok ülkede görevli cihazı uçak moduna alıp inceleyebilir veya kopyalayabilir. Cihazın kilidini açmak zorunda olup olmadığınız ülkeye göre değişir; yanlış bilgi vermek veya görevliyi engellemek daha büyük sorunlara yol açabilir. Yüksek riskli işler için seyahate çıkmadan önce kuruluşunuzun hukuk birimine veya uzman bir avukata danışın.",
              "en": "If a border officer wants to inspect your device, stay calm, politely ask why, and know your legal rights. In many countries officers may put the device in airplane mode and examine or copy it. Whether you must unlock it varies by country; giving false information or obstructing an officer can cause bigger problems. For high-risk work, consult your organisation's legal team or a specialist lawyer before travelling."
            }
          }
        ]
      },
      {
        "id": "physical-and-social",
        "icon": "users",
        "title": {
          "tr": "Fiziksel güvenlik ve sosyal mühendislik",
          "en": "Physical security and social engineering"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "En güçlü şifreleme bile ekranınıza omuz üstünden bakan biri, çöpe attığınız kargo etiketi veya kendini banka görevlisi olarak tanıtan bir telefon dolandırıcısı karşısında işe yaramaz. Sosyal mühendislik saldırıları teknik açıklardan daha sık başarılı olur; çünkü saldırgan güven, korku veya aciliyet duygusunu kullanır. Yaklaşım şudur: kimlik doğrulamayı her zaman sizin başlattığınız resmî bir kanaldan yapın, arayan kişinin verdiği numarayı veya linki kullanmayın; para, kod veya uzaktan erişim isteyen her talebi yavaşlatın.",
              "en": "Even the strongest encryption fails against someone looking over your shoulder, a shipping label thrown in the bin, or a phone scammer pretending to be a bank clerk. Social-engineering attacks succeed more often than technical exploits because the attacker uses trust, fear, or urgency. The approach is: always verify identity through an official channel that you initiate, never through the number or link the caller gave you; slow down any request for money, codes, or remote access."
            }
          },
          {
            "type": "table",
            "headers": {
              "tr": [
                "Risk",
                "Önlem"
              ],
              "en": [
                "Risk",
                "Countermeasure"
              ]
            },
            "rows": {
              "tr": [
                [
                  "Omuz üstünden okuma",
                  "Kalabalıkta ekran parlaklığını kısın, gizlilik filtresi kullanın, hassas ekranları önceden kapatın."
                ],
                [
                  "Telefonla banka/kargo/polis dolandırıcılığı",
                  "Aramayı sonlandırıp kurumun resmî numarasını kendiniz arayın; asla tek kullanımlık kod paylaşmayın."
                ],
                [
                  "Oltalama e-postası ve sahte giriş sayfası",
                  "Adresi ve alan adını kontrol edin; parola yöneticisinin otomatik doldurmadığı sitelere giriş yapmayın."
                ],
                [
                  "Kargo etiketi, fatura ve belge atıkları",
                  "Kişisel bilgileri bölen/karartan bir aletle yok edin veya güvenli parçalayıcı kullanın."
                ],
                [
                  "Herkese açık USB şarjı",
                  "Kendi güç bankanızı veya yalnızca güç kablosunu kullanın; bilinmeyen USB bellekleri takmayın."
                ],
                [
                  "Sahte QR kodları",
                  "QR kodu okutunca açılan adresi kontrol edin; ödeme veya giriş için QR'ı kaynağından doğrulayın."
                ],
                [
                  "Ev ağı ve akıllı cihazlar",
                  "Router yönetici parolasını değiştirin, misafir ağı kurun, uzaktan yönetimi kapatın, firmware güncelleyin."
                ]
              ],
              "en": [
                [
                  "Shoulder surfing",
                  "Lower screen brightness in crowds, use a privacy filter, close sensitive screens ahead of time."
                ],
                [
                  "Phone scams posing as bank/shipping/police",
                  "Hang up and call the institution's official number yourself; never share one-time codes."
                ],
                [
                  "Phishing email and fake login page",
                  "Check the address and domain; do not sign in where your password manager does not autofill."
                ],
                [
                  "Shipping labels, invoices, and paper waste",
                  "Destroy personal details with a shredder or a roller tool; use a cross-cut shredder."
                ],
                [
                  "Public USB charging",
                  "Use your own power bank or a charge-only cable; do not plug in unknown USB drives."
                ],
                [
                  "Fake QR codes",
                  "Check the URL opened by the QR code; verify payment or login QR codes from the source."
                ],
                [
                  "Home network and smart devices",
                  "Change the router admin password, create a guest network, disable remote management, update firmware."
                ]
              ]
            }
          },
          {
            "type": "callout",
            "tone": "tip",
            "title": {
              "tr": "Dolandırıcılığı durduran cümle",
              "en": "The sentence that stops a scam"
            },
            "text": {
              "tr": "Birisi sizden acil para, doğrulama kodu, uzaktan erişim veya kişisel bilgi istediğinde “Bunu resmî numaradan kendim teyit edip geri döneceğim” deyin ve görüşmeyi kapatın. Gerçek bir kurum bundan rahatsız olmaz; dolandırıcı ise ısrar eder, yeni bir numara verir veya sizi acil durum hikâyesiyle ikna etmeye çalışır. Aile içinde ortak bir acil durum kelimesi belirlemek de sesli taklit ve panik dolandırıcılığına karşı işe yarar.",
              "en": "When someone urgently asks for money, a verification code, remote access, or personal details, say “I will verify this myself through the official number and call you back,” then hang up. A real institution will not mind; a scammer will insist, give a new number, or try to persuade you with an emergency story. Agreeing on a family code word also helps against voice-cloning and panic scams."
            }
          }
        ]
      },
      {
        "id": "high-risk-scenarios",
        "icon": "shield-check",
        "title": {
          "tr": "Yüksek riskli senaryolar: gazeteci, aktivist, kaynak ve mağdur desteği",
          "en": "High-risk scenarios: journalists, activists, sources, and survivor support"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "Bazı durumlarda tehditler sistematiktir ve bireysel araçlarla çözülemez: gazetecilik, insan hakları savunuculuğu, siyasi muhalefet, aile içi şiddet veya devlet baskısı. Bu senaryolarda önce güvenlik planı, güvenilir bir insan ağı ve gerekiyorsa hukuki destek gelir; araçlar bu planı destekler. Kaynak koruma, kör nokta oluşturma, acil durumda kaybolma veya güvenli yer bulma gibi fiziksel unsurlar dijital önlemlerden daha kritik olabilir. Bu rehberdeki genel yöntemler yüksek riskli bir durumun tüm ihtiyaçlarını karşılamaz; yerel uzman kuruluşlarla çalışmak şarttır.",
              "en": "In some situations threats are systemic and cannot be solved with individual tools: journalism, human rights advocacy, political opposition, domestic violence, or state pressure. In these scenarios, a safety plan, a trusted human network, and legal support come first; tools support the plan. Physical elements such as source protection, creating blind spots, or having a safe place in an emergency can matter more than digital measures. The generic methods here do not cover every need of a high-risk situation; working with local specialist organisations is essential."
            }
          },
          {
            "type": "table",
            "headers": {
              "tr": [
                "Senaryo",
                "Öncelikli risk",
                "Temel yaklaşım",
                "Dikkat"
              ],
              "en": [
                "Scenario",
                "Primary risk",
                "Basic approach",
                "Caution"
              ]
            },
            "rows": {
              "tr": [
                [
                  "Gazeteci ve kaynak görüşmesi",
                  "Kaynağın ifşa olması, iletişim meta verisi.",
                  "Signal ile kimlik doğrulama, SecureDrop/Tor, Tails veya Qubes, kaynakla temiz cihaz kuralı.",
                  "Kaynağın telefonu ve çevresi de izlenebilir; buluşma ve iletişim saatlerini değiştirin."
                ],
                [
                  "Aktivist ve topluluk örgütleme",
                  "Grup sızması, cihaz ele geçirilmesi, doxing.",
                  "Küçük gruplar, ayrı kimlikler, uçtan uca şifreli grup, üye listesini minimize etme, 2FA.",
                  "Herkes aynı güvenlik seviyesinde olmayabilir; düzenli eğitim ve basit kurallar gerekir."
                ],
                [
                  "Aile içi şiddet veya takip",
                  "Konum takibi, ortak hesap, casus yazılım, fiziksel erişim.",
                  "Güvenli cihaz ve hesap, konum paylaşımını kapatma, ortak bulut/şifreleri değiştirme, sığınma planı.",
                  "Cihaz paylaşılıyorsa tarayıcı geçmişi ve gizli klasörler de görülebilir; güvenli bir kuruluştan destek alın."
                ],
                [
                  "İhbar / muhbir (whistleblower)",
                  "Kimlik ifşası, belge meta verisi, işyeri ağı izlemesi.",
                  "İş cihazını kullanmamak, SecureDrop veya güvenilir gazeteci kanalı, belge meta verisini temizlemek.",
                  "Kendi başınıza kanıt toplarken log ve erişim izi bırakmayın; hukuki danışmanlık alın."
                ],
                [
                  "Seyahat eden iş insanı / yönetici",
                  "Hedefli oltalama, casus yazılım, cihaz kaybı.",
                  "Ayrı seyahat cihazı, donanım anahtarı, ekran gizlilik filmi, şifreli cihaz, yönetici onayı.",
                  "Yüksek mevkili hesaplar için SMS 2FA kullanmayın; kurumsal politika ve hukukla koordine olun."
                ]
              ],
              "en": [
                [
                  "Journalist and source contact",
                  "Source exposure, communication metadata.",
                  "Verified Signal, SecureDrop/Tor, Tails or Qubes, clean-device rule with sources.",
                  "The source's phone and surroundings may also be monitored; vary meeting and contact times."
                ],
                [
                  "Activist and community organising",
                  "Group infiltration, device seizure, doxing.",
                  "Small groups, separate identities, end-to-end encrypted group, minimal member lists, 2FA.",
                  "Not everyone has the same security level; regular training and simple rules are needed."
                ],
                [
                  "Domestic violence or stalking",
                  "Location tracking, shared accounts, spyware, physical access.",
                  "Safe device and accounts, disabling location sharing, changing shared cloud/passwords, shelter plan.",
                  "If devices are shared, browser history and hidden folders are visible too; get support from a specialist organisation."
                ],
                [
                  "Whistleblowing",
                  "Identity exposure, document metadata, workplace network monitoring.",
                  "Do not use work devices, use SecureDrop or a trusted journalist channel, strip document metadata.",
                  "Do not leave logs or access traces while collecting evidence yourself; seek legal advice."
                ],
                [
                  "Travelling executive / business traveller",
                  "Targeted phishing, spyware, device loss.",
                  "Separate travel device, hardware key, privacy screen filter, encrypted device, management approval.",
                  "Do not use SMS 2FA for executive accounts; coordinate with corporate policy and legal."
                ]
              ]
            }
          },
          {
            "type": "callout",
            "tone": "warn",
            "title": {
              "tr": "Profesyonel destek almak OPSEC'in parçasıdır",
              "en": "Getting professional help is part of OPSEC"
            },
            "text": {
              "tr": "Access Now Digital Security Helpline (help@accessnow.org), gazetecilik örgütleri (CPJ, Freedom of the Press Foundation), kadın sığınma hatları ve insan hakları kuruluşları duruma özel destek verebilir. Yardım isterken hangi bilgileri paylaşacağınızı düşünün; güvenilir kuruluşlar bile gereksiz hassas veri istememelidir. Acil fiziksel tehlikede önce yerel acil numarayı arayın; dijital temizlik sonra gelir.",
              "en": "Access Now's Digital Security Helpline (help@accessnow.org), journalism organisations (CPJ, Freedom of the Press Foundation), domestic-violence hotlines, and human rights groups can provide situation-specific help. Think about what information you share when asking for help; even trusted organisations should not ask for unnecessary sensitive data. In immediate physical danger, call local emergency services first; digital cleanup comes later."
            }
          }
        ]
      },
      {
        "id": "incident-response",
        "icon": "alert-circle",
        "title": {
          "tr": "Olay müdahalesi: hesap ihlali, cihaz kaybı ve doxing sonrası ne yapmalı?",
          "en": "Incident response: what to do after account takeover, device loss, or doxing?"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "İhlal yaşandığında ilk dakikalar panik değil, sıra gerektirir: durdur, değerlendir, temizle, kurtar ve öğren. Ele geçirilmiş bir hesabı temizlemek için önce temiz bir cihazdan giriş yapıp parolayı değiştirin, aktif oturumları kapatın, yönlendirme kurallarını ve kurtarma e-postasını kontrol edin, 2FA'yı yenileyin. Kötü amaçlı yazılım bulaşmış olabilecek bir cihazı bankacılık veya ana hesap için kullanmaya devam etmeyin; gerekirse işletim sistemini yeniden kurun ve yedeklerden yalnızca temiz olduğundan emin olduğunuz dosyaları geri yükleyin.",
              "en": "When a breach happens, the first minutes need order, not panic: contain, assess, eradicate, recover, and learn. To clean a compromised account, first sign in from a clean device, change the password, close active sessions, check forwarding rules and recovery email, and reset 2FA. Do not keep using a device that may have malware for banking or your main account; if needed reinstall the operating system and restore only files you are sure are clean."
            }
          },
          {
            "type": "table",
            "headers": {
              "tr": [
                "Olay",
                "İlk 30 dakika",
                "Sonraki adımlar"
              ],
              "en": [
                "Incident",
                "First 30 minutes",
                "Next steps"
              ]
            },
            "rows": {
              "tr": [
                [
                  "E-posta hesabı ele geçirildi",
                  "Temiz cihazdan parolayı değiştir; oturumları kapat; yönlendirme ve kurtarma kurallarını kontrol et; 2FA aç.",
                  "Gönderilmiş e-postaları ve kişileri kontrol et; bağlı hesapları yeniden güvenceye al; ihlali yakınlarına bildir."
                ],
                [
                  "Telefon kayboldu/çalındı",
                  "Uzaktan kilitle/sil; SIM'i operatörden dondur; banka ve kritik hesaplardan çıkış yap; cihazı bulmaya çalışma.",
                  "Kolluğa/operatöre bildir; yeni SIM ve kimlik doğrulayıcı ile hesapları geri al; olay kaydını tut."
                ],
                [
                  "Kötü amaçlı yazılım şüphesi",
                  "Ağ bağlantısını kes; kritik hesapların parolasını temiz cihazdan değiştir; cihazı taramaya al.",
                  "Şüpheliyse işletim sistemini yeniden kur; güncel yedekten seçici geri yükle; tarayıcı uzantılarını temizle."
                ],
                [
                  "Doxing / kişisel bilgi ifşası",
                  "Paylaşımları belgele (ekran görüntüsü, URL, saat); platformdan kaldırma talebi; hesapları kilitle.",
                  "Veri simsarlarından kaldırma talep et; gerekirse karakol/avukat; yeni numara/e-posta ayır."
                ],
                [
                  "Fidye yazılımı",
                  "Ağdan çıkar ama cihazı kapatma öncesi durumu belgele; fidye ödemeyin; yedekleri kontrol et.",
                  "Temiz kurulum, yedekten geri yükleme, yama ve olay sonrası değişiklikler; kuruma bildir."
                ]
              ],
              "en": [
                [
                  "Email account takeover",
                  "Change the password from a clean device; close sessions; check forwarding and recovery rules; enable 2FA.",
                  "Review sent mail and contacts; secure linked accounts again; tell close contacts about the incident."
                ],
                [
                  "Phone lost/stolen",
                  "Remote lock/wipe; freeze the SIM with the carrier; sign out of banking and critical accounts; stop trying to locate it.",
                  "Report to police/carrier; recover accounts with a new SIM and authenticator; keep an incident log."
                ],
                [
                  "Suspected malware",
                  "Disconnect from the network; change critical account passwords from a clean device; scan the device.",
                  "If unsure, reinstall the OS; restore selectively from a current backup; clean browser extensions."
                ],
                [
                  "Doxing / personal data exposure",
                  "Document the posts (screenshots, URLs, time); request removal from the platform; lock down accounts.",
                  "Ask data brokers to remove data; involve police/lawyer if needed; separate a new number/email."
                ],
                [
                  "Ransomware",
                  "Remove from the network but document state before powering off; do not pay; check backups.",
                  "Clean install, restore from backup, patch and post-incident changes; report within the organisation."
                ]
              ]
            }
          },
          {
            "type": "callout",
            "tone": "tip",
            "title": {
              "tr": "Kanıtları kaybetmeyin, aceleyle silmeyin",
              "en": "Do not lose evidence by deleting in a hurry"
            },
            "text": {
              "tr": "Tehdit, taciz veya doxing durumunda ekran görüntülerini, mesaj bağlantılarını, kullanıcı adlarını ve tarih-saatleri kaydedin; bunlar platform şikâyetleri, karakol başvurusu veya hukuki süreç için gerekebilir. Silme veya hesabı kapatma kararını kanıtları güvenceye aldıktan sonra verin. Aynı şifreyi kullandığınız diğer hesapları da hemen değiştirin; saldırganlar çalınan parolaları otomatik olarak başka sitelerde dener.",
              "en": "In cases of threats, harassment, or doxing, save screenshots, message links, usernames, and date/time information; they may be needed for platform reports, police complaints, or legal action. Do not delete or close accounts until the evidence is secured. Immediately change every other account that shared the same password; attackers automatically try stolen passwords on other sites."
            }
          }
        ]
      },
      {
        "id": "thirty-day-plan",
        "icon": "calendar",
        "title": {
          "tr": "30 günlük OPSEC planı, kontrol listesi ve sonraki adımlar",
          "en": "A 30-day OPSEC plan, checklist, and next steps"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "Güvenlik önlemlerini aynı gün içinde uygulamaya çalışmak yorucudur; dört haftaya yayılmış küçük adımlar kalıcı olur. Aşağıdaki plan, en yüksek riskli hesaplardan başlayıp bölmelere, cihaz hijyenine ve alışkanlıklara doğru ilerler. Kendi tehdit modelinize göre sırayı değiştirebilirsiniz; önemli olan her hafta somut bir çıktı elde etmektir.",
              "en": "Trying to apply all security measures in one day is exhausting; small steps spread over four weeks stick. The plan below starts with the highest-risk accounts, then moves to compartments, device hygiene, and habits. You can change the order according to your threat model; what matters is producing a concrete result each week."
            }
          },
          {
            "type": "table",
            "headers": {
              "tr": [
                "Hafta",
                "Hedef",
                "Somut adımlar"
              ],
              "en": [
                "Week",
                "Goal",
                "Concrete actions"
              ]
            },
            "rows": {
              "tr": [
                [
                  "1. Hafta",
                  "Hesapları kilitle",
                  "Parola yöneticisi kur; birincil e-posta, banka ve sosyal hesaplarda benzersiz parola + 2FA/passkey; kurtarma kodlarını yazdır; SMS 2FA'yı azalt."
                ],
                [
                  "2. Hafta",
                  "Bölmeleri oluştur",
                  "Alışveriş/iş/sosyal için ayrı e-posta takma adları; tarayıcı profilleri; telefon iş profili veya ikinci kullanıcı; gereksiz hesap ve uygulamaları kapat."
                ],
                [
                  "3. Hafta",
                  "Cihaz ve veri hijyeni",
                  "Disk şifreleme ve ekran kilidi; güncellemeleri açma; izinleri gözden geçirme; bulut yedeklerini şifreleme; fotoğraf/PDF meta veri temizleme alışkanlığı."
                ],
                [
                  "4. Hafta",
                  "İletişim, seyahat ve alışkanlık",
                  "Signal/SimpleX gibi uçtan uca şifreli kanalı benimseme; bildirim önizlemelerini kapatma; kendini OSINT araması yapma; acil durum planı ve güvenilir kişi belirleme."
                ]
              ],
              "en": [
                [
                  "Week 1",
                  "Lock down accounts",
                  "Install a password manager; unique passwords + 2FA/passkey on primary email, bank, and social accounts; print recovery codes; reduce SMS 2FA."
                ],
                [
                  "Week 2",
                  "Build compartments",
                  "Separate email aliases for shopping/work/social; browser profiles; phone work profile or second user; close unnecessary accounts and apps."
                ],
                [
                  "Week 3",
                  "Device and data hygiene",
                  "Disk encryption and screen lock; enable updates; review permissions; encrypt cloud backups; make metadata stripping a habit for photos/PDFs."
                ],
                [
                  "Week 4",
                  "Communication, travel, habits",
                  "Adopt an end-to-end encrypted channel such as Signal/SimpleX; disable notification previews; run a self-OSINT search; set an emergency plan and trusted contact."
                ]
              ]
            }
          },
          {
            "type": "checklist",
            "items": [
              {
                "tr": "Birincil e-postamda passkey veya uygulama tabanlı 2FA var ve kurtarma kodları çevrimdışı güvende.",
                "en": "My primary email has a passkey or app-based 2FA, and recovery codes are stored safely offline."
              },
              {
                "tr": "Parola yöneticisi tüm hesaplarımda kullanılıyor; tekrar eden parola kalmadı.",
                "en": "A password manager is used for all my accounts; no reused passwords remain."
              },
              {
                "tr": "Telefonumda ekran kilidi ve şifreleme açık; bildirim önizlemeleri kapalı.",
                "en": "My phone has screen lock and encryption enabled, with notification previews off."
              },
              {
                "tr": "Özel, iş ve alışveriş hesaplarım ayrı e-posta adresleri ve tarayıcı profilleri kullanıyor.",
                "en": "My private, work, and shopping accounts use separate email addresses and browser profiles."
              },
              {
                "tr": "Kritik hesaplarımda SMS yerine uygulama tabanlı 2FA veya donanım anahtarı var; operatör hesabımda PIN var.",
                "en": "Critical accounts use app-based 2FA or a hardware key instead of SMS; my carrier account has a PIN."
              },
              {
                "tr": "Hassas mesajlar için uçtan uca şifreli bir kanal kullanıyorum ve karşı tarafın güvenlik numarasını doğruladım.",
                "en": "I use an end-to-end encrypted channel for sensitive messages and verified the other party's safety number."
              },
              {
                "tr": "Bulut yedeklerim şifreli veya çevrimdışı; aile fotoğraflarından GPS meta verisini temizliyorum.",
                "en": "My cloud backups are encrypted or offline; I strip GPS metadata from family photos."
              },
              {
                "tr": "Sosyal medyada ev adresi, plaka, biniş kartı ve günlük rutinimi paylaşmıyorum; eski hesapları temizledim.",
                "en": "On social media I do not share my home address, licence plate, boarding passes, or daily routine; I cleaned old accounts."
              },
              {
                "tr": "Bir cihaz veya hesap ihlalinde ilk 30 dakikada ne yapacağımı ve kime haber vereceğimi biliyorum.",
                "en": "I know what to do and whom to contact in the first 30 minutes of a device or account compromise."
              },
              {
                "tr": "Seyahat öncesi minimal cihaz, şifreli yedek ve oturum kapatma kontrol listem hazır.",
                "en": "My pre-travel checklist for a minimal device, encrypted backup, and closing sessions is ready."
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
                  "tr": "Tehdit modeli, parola yöneticileri, tarayıcı, VPN/Tor, şifreleme ve olay müdahalesi için adım adım temel rehber.",
                  "en": "A step-by-step foundation on threat modelling, password managers, browsers, VPN/Tor, encryption, and incident response."
                }
              },
              {
                "href": "article.html?id=free-your-phone-android-guide",
                "external": false,
                "label": {
                  "tr": "Telefonunu özgürleştir",
                  "en": "Free your phone"
                },
                "text": {
                  "tr": "GrapheneOS, LineageOS, TWRP ve GSI ile Android telefonunuzda gizlilik ve kontrolü artırma rehberi.",
                  "en": "A guide to increasing privacy and control on Android with GrapheneOS, LineageOS, TWRP, and GSI."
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
                  "tr": "Verilerinizi bulut şirketlerinden alıp şifreli olarak kendi sunucunuzda saklamak için pratik altyapı rehberi.",
                  "en": "A practical infrastructure guide to move data off cloud companies and keep it encrypted on your own server."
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
                  "tr": "Parola yöneticileri, şifreleme araçları, güvenli mesajlaşma ve diğer açık kaynak gizlilik uygulamalarını karşılaştırın.",
                  "en": "Compare password managers, encryption tools, secure messengers, and other open-source privacy apps."
                }
              }
            ]
          },
          {
            "type": "cta",
            "title": {
              "tr": "İlk adımı bugün atın",
              "en": "Take the first step today"
            },
            "text": {
              "tr": "Tüm rehberi aynı gün uygulamak zorunda değilsiniz. Birincil e-posta hesabınızda güçlü parola ve 2FA'yı açın, telefonunuzun ekran kilidini güçlendirin ve güvenilir bir parola yöneticisi seçin. Ardından gizlilik ve güvenlik rehberiyle devam edin.",
              "en": "You do not have to apply the whole guide in one day. Enable a strong password and 2FA on your primary email, strengthen your phone lock screen, and choose a trustworthy password manager. Continue with the privacy and security guide afterwards."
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
              "tr": "Aşağıdaki iki ana video, operasyonel güvenliğin günlük hayatta nasıl uygulandığını farklı bakış açılarıyla anlatır. İlk video İngilizce olarak OPSEC temellerini 15 dakikada özetler; ikinci video Türkçe olarak OPSEC'in neden kritik olduğunu ve kötü alışkanlıkların nasıl açığa çıkardığını ele alır.",
              "en": "The two main videos below explain how operational security is applied in daily life from different perspectives. The first summarizes OPSEC fundamentals in about 15 minutes in English; the second discusses in Turkish why OPSEC is critical and how bad habits expose people."
            }
          },
          {
            "type": "videos",
            "items": [
              {
                "id": "rMSgnOYcEVE",
                "url": "https://www.youtube.com/watch?v=rMSgnOYcEVE",
                "title": {
                  "tr": "Learn OpSec Fundamentals in 15 Minutes!",
                  "en": "Learn OpSec Fundamentals in 15 Minutes!"
                },
                "source": {
                  "tr": "Sam Bent (İngilizce)",
                  "en": "Sam Bent (English)"
                },
                "description": {
                  "tr": "OPSEC kavramını, tehdit modeli düşüncesini ve günlük alışkanlıklarda dikkat edilmesi gerekenleri İngilizce olarak hızlıca anlatır.",
                  "en": "A fast English introduction to the OPSEC concept, threat-model thinking, and what to watch in daily habits."
                }
              },
              {
                "id": "T1J8HCDwCpU",
                "url": "https://www.youtube.com/watch?v=T1J8HCDwCpU",
                "title": {
                  "tr": "OPSEC 'siz OLMAZZ | Dark Web' in En Önemli Konusunu Anlattım",
                  "en": "OPSEC 'siz OLMAZZ | Dark Web' in En Önemli Konusunu Anlattım"
                },
                "source": {
                  "tr": "Siber Truck (Türkçe)",
                  "en": "Siber Truck (Turkish)"
                },
                "description": {
                  "tr": "Türkçe anlatımla OPSEC'in neden en önemli güvenlik konularından biri olduğunu ve dijital izlerin nasıl birleştiğini örneklerle açıklar.",
                  "en": "Explains in Turkish why OPSEC is one of the most important security topics and how digital traces combine, with examples."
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
              "tr": "İki ek kaynak: ilki İngilizce olarak bir özel dedektifin gözünden kişisel veri güvenliğini ve OPSEC 101 temellerini anlatır; ikincisi Türkçe olarak güvenlik ve gizlilik ayarlarını adım adım inceler.",
              "en": "Two extras: the first covers personal data security and OPSEC 101 from a private investigator's perspective in English; the second walks through security and privacy settings step by step in Turkish."
            },
            "items": [
              {
                "id": "LsxToz0t5ow",
                "url": "https://www.youtube.com/watch?v=LsxToz0t5ow",
                "title": {
                  "tr": "Private Investigator's Guide To Personal Data Security (OPSEC 101)",
                  "en": "Private Investigator's Guide To Personal Data Security (OPSEC 101)"
                },
                "source": {
                  "tr": "CRUXNET (İngilizce)",
                  "en": "CRUXNET (English)"
                },
                "description": {
                  "tr": "Açık kaynaklardan kişisel bilgi toplamanın nasıl yapıldığını ve buna karşı hangi OPSEC alışkanlıklarının koruyacağını anlatır.",
                  "en": "Explains how personal information is gathered from public sources and which OPSEC habits protect against it."
                }
              },
              {
                "id": "Zh9L226Wpoo",
                "url": "https://www.youtube.com/watch?v=Zh9L226Wpoo",
                "title": {
                  "tr": "Güvenlik ve Gizlilik Ayarları Kapsamlı Rehber: Adım Adım İnceleme",
                  "en": "Güvenlik ve Gizlilik Ayarları Kapsamlı Rehber: Adım Adım İnceleme"
                },
                "source": {
                  "tr": "Onur Gürel (Türkçe)",
                  "en": "Onur Gürel (Turkish)"
                },
                "description": {
                  "tr": "Hesaplar, cihazlar ve uygulamalardaki güvenlik ve gizlilik ayarlarını Türkçe olarak adım adım gözden geçirir.",
                  "en": "Reviews security and privacy settings across accounts, devices, and apps step by step in Turkish."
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
              "tr": "Tehdit modeli, güvenli iletişim, anonimlik araçları ve olay müdahalesi konularında daha derin ve güncel kaynaklara ulaşmak için aşağıdaki sekiz güvenilir bağlantıyı kullanabilirsiniz. Yüksek riskli durumlarda yerel uzman kuruluşlara ve yardım hatlarına başvurmayı ihmal etmeyin.",
              "en": "Use the eight trusted links below for deeper and current resources on threat modelling, secure communication, anonymity tools, and incident response. In high-risk situations, do not hesitate to contact local specialist organisations and helplines."
            }
          },
          {
            "type": "links",
            "items": [
              {
                "href": "https://ssd.eff.org/",
                "external": true,
                "label": "EFF — Surveillance Self-Defense",
                "text": {
                  "tr": "Tehdit modeli, güvenli iletişim ve cihaz güvenliği için senaryo bazlı, çok dilli rehberler.",
                  "en": "Scenario-based, multilingual guides on threat modelling, secure communication, and device security."
                }
              },
              {
                "href": "https://www.torproject.org/",
                "external": true,
                "label": "Tor Project",
                "text": {
                  "tr": "Tor Browser, Tor ağı ve anonimlik araçlarının resmî indirme ve belge kaynağı.",
                  "en": "The official source for Tor Browser, the Tor network, and anonymity tool documentation."
                }
              },
              {
                "href": "https://tails.net/",
                "external": true,
                "label": "Tails",
                "text": {
                  "tr": "USB'den başlatılan amnezik işletim sistemi ve güvenli anonim oturum belgeleri.",
                  "en": "Documentation for the amnesic operating system booted from USB for safer anonymous sessions."
                }
              },
              {
                "href": "https://www.qubes-os.org/",
                "external": true,
                "label": "Qubes OS",
                "text": {
                  "tr": "Bölmelendirme odaklı, sanal makinelerle izole edilmiş masaüstü işletim sistemi.",
                  "en": "A compartmentalisation-focused desktop operating system isolated through virtual machines."
                }
              },
              {
                "href": "https://www.privacyguides.org/",
                "external": true,
                "label": "Privacy Guides",
                "text": {
                  "tr": "Gizlilik araçları, tarayıcılar, mesajlaşma ve işletim sistemleri için topluluk tarafından güncellenen karşılaştırmalar.",
                  "en": "Community-maintained comparisons of privacy tools, browsers, messengers, and operating systems."
                }
              },
              {
                "href": "https://www.accessnow.org/help/",
                "external": true,
                "label": "Access Now — Digital Security Helpline",
                "text": {
                  "tr": "Aktivisyenler, gazeteciler ve risk altındaki kişiler için ücretsiz, çok dilli dijital güvenlik yardım hattı.",
                  "en": "A free, multilingual digital-security helpline for activists, journalists, and people at risk."
                }
              },
              {
                "href": "https://freedom.press/",
                "external": true,
                "label": "Freedom of the Press Foundation",
                "text": {
                  "tr": "Gazeteciler için dijital güvenlik eğitimleri, SecureDrop ve kaynak koruma kaynakları.",
                  "en": "Digital security training, SecureDrop, and source-protection resources for journalists."
                }
              },
              {
                "href": "https://haveibeenpwned.com/",
                "external": true,
                "label": "Have I Been Pwned",
                "text": {
                  "tr": "E-posta adresinizin veri ihlallerinde yer alıp almadığını kontrol etmenizi sağlayan servis.",
                  "en": "A service to check whether your email address appears in known data breaches."
                }
              }
            ]
          }
        ]
      }
    ]
  }
]);
