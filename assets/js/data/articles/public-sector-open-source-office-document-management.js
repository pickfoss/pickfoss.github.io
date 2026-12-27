window.LP = window.LP || {};

LP.data.addArticles([
{
    "id": "public-sector-open-source-office-document-management",
    "category": "office-public",
    "order": 24,
    "icon": "briefcase",
    "tone": "plum",
    "published": "2026-12-26",
    "updated": "2026-12-26",
    "readingTime": 27,
    "level": {
      "tr": "Orta",
      "en": "Intermediate"
    },
    "title": {
      "tr": "Kamu Kurumları İçin Açık Kaynak Ofis ve Belge Yönetimi: LibreOffice, Nextcloud ve ONLYOFFICE",
      "en": "Open-Source Office and Document Management for Public Institutions: LibreOffice, Nextcloud and ONLYOFFICE"
    },
    "summary": {
      "tr": "Kamu kurumlarında Microsoft Office bağımlılığını azaltıp açık kaynak bir ofis ve belge yönetimi katmanı kurmak için mimari, geçiş ve güvenlik rehberi: LibreOffice geçişi, Nextcloud, Collabora Online/ONLYOFFICE Docs, Paperless-ngx, kimlik yönetimi, KVKK/gizlilik ve 90 günlük yol haritası.",
      "en": "An architecture, migration and security guide for reducing Microsoft Office dependency and building an open-source office and document management layer in public institutions: LibreOffice migration, Nextcloud, Collabora Online/ONLYOFFICE Docs, Paperless-ngx, identity management, privacy and a 90-day roadmap."
    },
    "highlights": {
      "tr": [
        "Kamu kurumları için katmanlı açık kaynak ofis ve belge yönetimi mimarisi",
        "Microsoft Office'ten LibreOffice'ye geçiş rehberine açık referans ve uygulama sırası",
        "Nextcloud, Collabora Online/ONLYOFFICE Docs ve Paperless-ngx ile çalışma akışı",
        "Kimlik/erişim, güvenlik, KVKK, eğitim ve 90 günlük pilot yol haritası"
      ],
      "en": [
        "A layered open-source office and document management architecture for public institutions",
        "An explicit reference to the Microsoft Office to LibreOffice migration guide and rollout order",
        "Workflows with Nextcloud, Collabora Online/ONLYOFFICE Docs and Paperless-ngx",
        "Identity/access, security, privacy, training and a 90-day pilot roadmap"
      ]
    },
    "tags": {
      "tr": [
        "Kamu",
        "Açık Kaynak",
        "LibreOffice",
        "Nextcloud",
        "ONLYOFFICE",
        "Belge Yönetimi",
        "Dijital Egemenlik"
      ],
      "en": [
        "Public Sector",
        "Open Source",
        "LibreOffice",
        "Nextcloud",
        "ONLYOFFICE",
        "Document Management",
        "Digital Sovereignty"
      ]
    },
    "sections": [
      {
        "id": "why-public-sector",
        "icon": "shield-check",
        "title": {
          "tr": "Kamu kurumları neden açık kaynak ofis ve belge yönetimine yöneliyor?",
          "en": "Why public institutions are moving to open-source office and document management"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "Kamu kurumları belgelerini uzun yıllar saklamak, farklı kurumlarla paylaşmak ve vatandaşın verisini kendi denetiminde tutmak zorundadır. Tek bir ticari sağlayıcının lisans modeline, dosya biçimlerine ve bulut altyapısına bağımlı kalmak; maliyet artışı, sürüm değişiklikleri, veri ikametgahı ve tedarik riski doğurur. Açık standartlar (ODF, PDF/A) ve açık kaynak bileşenler bu bağımlılığı azaltır.",
              "en": "Public institutions must preserve documents for decades, exchange them with other bodies and keep citizen data under their own control. Dependence on a single vendor's licensing model, file formats and cloud infrastructure creates cost, versioning, data-residency and procurement risks. Open standards (ODF, PDF/A) and open-source components reduce that dependency."
            }
          },
          {
            "type": "p",
            "text": {
              "tr": "Bu geçiş bir ideoloji meselesi değil, risk ve sürdürülebilirlik kararıdır. Doğru planlanmış bir dönüşümde ofis belgeleri açık biçimde saklanır, ortak çalışma kendi sunucunuzda yürür, denetim izleri kurumda kalır ve bütçe lisans ücretlerinden destek/eğitime kaydırılabilir. Yine de plansız ve eğitimsiz bir geçiş kullanıcı direnci ve veri kaybı üretir; bu yüzden aşamalı pilot şarttır.",
              "en": "This transition is a risk and sustainability decision, not an ideological one. In a well-planned transformation, office documents are stored in open formats, collaboration runs on your own servers, audit trails stay in the institution, and budget shifts from licence fees to support and training. Still, an unplanned migration without training creates user resistance and data loss; a phased pilot is essential."
            }
          },
          {
            "type": "callout",
            "tone": "info",
            "title": {
              "tr": "Dijital egemenlik ve kurumsal süreklilik",
              "en": "Digital sovereignty and institutional continuity"
            },
            "text": {
              "tr": "Açık kaynak, kaynak kodun denetlenebilmesi ve tedarikçi değiştirilebilmesi anlamına gelir. Kamu alımlarında açık standart zorunluluğu ve çıkış (exit) planı maddeleri, ileride yaşanacak fiyat veya destek değişimlerine karşı kurumu korur. Yerel destek ekosistemi ve iç kapasite geliştirmek de bu modelin parçasıdır.",
              "en": "Open source means the code can be audited and the supplier can be changed. Open-standard requirements and exit-plan clauses in public procurement protect the institution against future price or support changes. Building local support capacity and in-house skills is part of the model too."
            }
          },
          {
            "type": "table",
            "headers": {
              "tr": [
                "Hedef",
                "Ölçülebilir gösterge",
                "İlgili katman"
              ],
              "en": [
                "Goal",
                "Measurable indicator",
                "Layer"
              ]
            },
            "rows": {
              "tr": [
                [
                  "Lisans maliyetini azaltmak",
                  "Ofis lisansı ve yenileme giderlerindeki düşüş",
                  "LibreOffice masaüstü"
                ],
                [
                  "Belge biçimlerinde bağımsızlık",
                  "Kurumsal arşivde ODF/PDF-A oranı",
                  "Dosya biçimi politikası"
                ],
                [
                  "Veri ikametgahı ve denetim",
                  "Verinin yurt içi/veri merkezinde kalması, erişim günlükleri",
                  "Nextcloud / belge yönetimi"
                ],
                [
                  "Kurumlar arası birlikte çalışabilirlik",
                  "Açık standartlarla sorunsuz belge paylaşımı",
                  "ODF, PDF/A, entegrasyon"
                ],
                [
                  "Kullanıcı verimliliği",
                  "Destek talepleri, eğitim tamamlama, memnuniyet",
                  "Eğitim ve değişim yönetimi"
                ]
              ],
              "en": [
                [
                  "Reduce licence cost",
                  "Drop in office licence and renewal spending",
                  "LibreOffice desktop"
                ],
                [
                  "Format independence",
                  "Share of ODF/PDF-A in the institutional archive",
                  "File-format policy"
                ],
                [
                  "Data residency and audit",
                  "Data stays in-country/on-premises; access logs",
                  "Nextcloud / document management"
                ],
                [
                  "Interoperability",
                  "Smooth document exchange using open standards",
                  "ODF, PDF/A, integration"
                ],
                [
                  "User productivity",
                  "Support tickets, training completion, satisfaction",
                  "Training and change management"
                ]
              ]
            }
          }
        ]
      },
      {
        "id": "components-map",
        "icon": "layers",
        "title": {
          "tr": "Referans mimari: hangi katman hangi ihtiyacı karşılar?",
          "en": "Reference architecture: which layer serves which need?"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "Sağlıklı bir açık kaynak ofis ve belge yönetimi kurulumu tek bir uygulamadan oluşmaz. Masaüstü ofis paketi, dosya paylaşımı ve ortak düzenleme, taranmış belge arşivi, kimlik yönetimi ve yedekleme ayrı katmanlardır. Her katman için tek bir 'en iyi' ürün yoktur; kurumun ihtiyacı, mevcut altyapısı ve destek kapasitesi belirleyicidir.",
              "en": "A healthy open-source office and document management deployment is not one application. The desktop office suite, file sharing and co-editing, scanned-record archive, identity management and backup are separate layers. There is no single 'best' product for every layer; the institution's needs, existing infrastructure and support capacity decide."
            }
          },
          {
            "type": "table",
            "headers": {
              "tr": [
                "Katman",
                "Açık kaynak seçenekler",
                "Tipik kullanım"
              ],
              "en": [
                "Layer",
                "Open-source options",
                "Typical use"
              ]
            },
            "rows": {
              "tr": [
                [
                  "Masaüstü işletim sistemi",
                  "Pardus, Ubuntu LTS, Debian",
                  "Kamu istemcileri ve güvenli çalışma ortamı"
                ],
                [
                  "Ofis paketi",
                  "LibreOffice (Writer, Calc, Impress)",
                  "Belge, tablo, sunum üretimi ve ODF/PDF"
                ],
                [
                  "Dosya paylaşımı ve işbirliği",
                  "Nextcloud",
                  "Kurumsal dosya alanı, paylaşım, sürümleme, denetim"
                ],
                [
                  "Çevrimiçi belge düzenleme",
                  "Collabora Online, ONLYOFFICE Docs",
                  "Tarayıcıdan ortak Writer/Calc/Impress benzeri düzenleme"
                ],
                [
                  "Belge/arşiv yönetimi",
                  "Paperless-ngx, Mayan EDMS, Alfresco",
                  "Taranmış evrak, OCR, sınıflandırma, saklama"
                ],
                [
                  "Kimlik ve erişim",
                  "LDAP/Active Directory, Keycloak (OIDC/SAML)",
                  "Tek oturum açma, rol tabanlı yetki, MFA"
                ],
                [
                  "Yedek ve arşiv",
                  "BorgBackup, Restic, Proxmox Backup Server",
                  "3-2-1 yedekleme, şifreli arşiv, geri yükleme testi"
                ]
              ],
              "en": [
                [
                  "Desktop OS",
                  "Pardus, Ubuntu LTS, Debian",
                  "Public-sector clients and managed workspaces"
                ],
                [
                  "Office suite",
                  "LibreOffice (Writer, Calc, Impress)",
                  "Documents, spreadsheets, presentations and ODF/PDF"
                ],
                [
                  "File sharing and collaboration",
                  "Nextcloud",
                  "Institutional file space, sharing, versioning, audit"
                ],
                [
                  "Online document editing",
                  "Collabora Online, ONLYOFFICE Docs",
                  "Browser-based co-editing of documents, sheets and slides"
                ],
                [
                  "Document/records management",
                  "Paperless-ngx, Mayan EDMS, Alfresco",
                  "Scanned records, OCR, classification, retention"
                ],
                [
                  "Identity and access",
                  "LDAP/Active Directory, Keycloak (OIDC/SAML)",
                  "Single sign-on, role-based access, MFA"
                ],
                [
                  "Backup and archive",
                  "BorgBackup, Restic, Proxmox Backup Server",
                  "3-2-1 backup, encrypted archive, restore drills"
                ]
              ]
            }
          },
          {
            "type": "callout",
            "tone": "warn",
            "title": {
              "tr": "Tek seferde her şeyi kurmayın",
              "en": "Do not deploy everything at once"
            },
            "text": {
              "tr": "Önce masaüstü ofis geçişini ve dosya paylaşımını pilotla deneyin; çevrimiçi düzenleme ve belge arşivini ikinci aşamada ekleyin. Her yeni servis saldırı yüzeyini, yedek ihtiyacını ve destek yükünü artırır. Kurumsal mimari kararlarını yazılı hale getirin.",
              "en": "Pilot the desktop office migration and file sharing first; add online editing and the records archive in a second phase. Every new service adds attack surface, backup requirements and support load. Document architectural decisions."
            }
          }
        ]
      },
      {
        "id": "office-migration",
        "icon": "file-text",
        "title": {
          "tr": "Microsoft Office'ten LibreOffice'ye geçiş: bu rehberin omurgası",
          "en": "Migrating from Microsoft Office to LibreOffice: the backbone of this guide"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "Kamu kurumlarında açık kaynak ofis dönüşümünün merkezinde masaüstü ofis paketi vardır. Microsoft Office'ten LibreOffice'ye geçişin dosya biçimleri, yazı tipleri, formüller, makrolar, şablonlar, eğitim ve pilot sürecini ayrı ve ayrıntılı bir rehberde ele aldık: Office'ten LibreOffice'ye Geçiş rehberini bu makalenin temel referansı olarak kullanın.",
              "en": "The desktop office suite sits at the centre of open-source office transformation in public institutions. We covered file formats, fonts, formulas, macros, templates, training and the pilot process for moving from Microsoft Office to LibreOffice in a separate, detailed guide: use the Microsoft Office to LibreOffice Migration guide as the primary reference for this article."
            }
          },
          {
            "type": "links",
            "title": {
              "tr": "Temel referans rehber",
              "en": "Primary reference guide"
            },
            "items": [
              {
                "href": "article.html?id=microsoft-office-to-libreoffice-migration",
                "external": false,
                "label": {
                  "tr": "Microsoft Office'ten LibreOffice'ye Geçiş",
                  "en": "Migrating from Microsoft Office to LibreOffice"
                },
                "text": {
                  "tr": "Biçim uyumluluğu, toplu dönüştürme betikleri, formüller, makrolar, eğitim ve 4 haftalık pilot planı.",
                  "en": "Format compatibility, batch conversion scripts, formulas, macros, training and a four-week pilot plan."
                }
              },
              {
                "href": "article.html?id=public-sector-open-source-migration",
                "external": false,
                "label": {
                  "tr": "Kamu Kurumları Açık Kaynak Geçiş Rehberi",
                  "en": "Public-Sector Open-Source Migration Guide"
                },
                "text": {
                  "tr": "Kurumsal dönüşümün envanter, önceliklendirme, tedarik ve 12 aylık yol haritası.",
                  "en": "Inventory, prioritisation, procurement and the 12-month roadmap for institutional transformation."
                }
              }
            ]
          },
          {
            "type": "p",
            "text": {
              "tr": "Bu makalede ise LibreOffice geçişini kurumsal ofis ve belge yönetimi mimarisinin bir parçası olarak ele alıyoruz. Kurum içinde önce dosya biçimi politikası (iç kullanımda ODF, dış paylaşımda gerektiğinde OOXML, arşivde PDF/A) yayımlanmalı, kurumsal şablonlar (.ott/.ots/.otp) hazırlanmalı, kritik makrolar envanterlenmeli ve kullanıcılar 4 haftalık pilotla geçişe hazırlanmalıdır. Ayrıntılı komutlar, betikler ve uyumluluk tabloları için yukarıdaki geçiş rehberine gidin.",
              "en": "In this article, we treat the LibreOffice migration as a component of the institutional office and document management architecture. The institution should first publish a file-format policy (ODF internally, OOXML for external sharing when required, PDF/A for archives), prepare corporate templates (.ott/.ots/.otp), inventory critical macros and prepare users through a four-week pilot. Go to the migration guide linked above for detailed commands, scripts and compatibility tables."
            }
          },
          {
            "type": "table",
            "headers": {
              "tr": [
                "Geçiş adımı",
                "Sorumlu",
                "Çıktı"
              ],
              "en": [
                "Migration step",
                "Owner",
                "Deliverable"
              ]
            },
            "rows": {
              "tr": [
                [
                  "Dosya ve makro envanteri",
                  "Bilgi işlem + birimler",
                  "Kritik belge listesi ve risk kaydı"
                ],
                [
                  "Biçim ve şablon politikası",
                  "Bilgi işlem + hukuk/arşiv",
                  "Kurumsal biçim standardı ve şablonlar"
                ],
                [
                  "Pilot ve eğitim",
                  "Seçilen birim",
                  "4 haftalık pilot raporu ve eğitim materyali"
                ],
                [
                  "Yaygınlaştırma",
                  "Bilgi işlem + destek masası",
                  "Dönüşüm dalgaları ve destek akışı"
                ],
                [
                  "Değerlendirme",
                  "Yönetim + iç denetim",
                  "Maliyet, memnuniyet ve risk değerlendirmesi"
                ]
              ],
              "en": [
                [
                  "File and macro inventory",
                  "IT + departments",
                  "Critical document list and risk register"
                ],
                [
                  "Format and template policy",
                  "IT + legal/records",
                  "Corporate format standard and templates"
                ],
                [
                  "Pilot and training",
                  "Selected unit",
                  "Four-week pilot report and training material"
                ],
                [
                  "Rollout",
                  "IT + service desk",
                  "Migration waves and support flow"
                ],
                [
                  "Evaluation",
                  "Management + internal audit",
                  "Cost, satisfaction and risk assessment"
                ]
              ]
            }
          },
          {
            "type": "callout",
            "tone": "warn",
            "title": {
              "tr": "Büyük patlama değil dalga dalga geçiş",
              "en": "Wave-based migration, not a big bang"
            },
            "text": {
              "tr": "Tüm kurumu bir gecede taşımak yerine birim birim ilerleyin. Her dalgadan önce orijinal dosyaların yedeği alınmalı, geri dönüş yolu ve kullanıcı destek hattı hazır olmalıdır. Eski Microsoft lisanslarını kritik iş süreçleri güvenle taşınana kadar erken iptal etmeyin.",
              "en": "Move unit by unit instead of migrating the whole institution overnight. Back up original files before each wave and have a rollback path and user support line ready. Do not cancel legacy Microsoft licences early before critical workflows are safely migrated."
            }
          }
        ]
      },
      {
        "id": "document-management",
        "icon": "archive",
        "title": {
          "tr": "Belge yönetimi ilkeleri: dosya paylaşımından arşive",
          "en": "Document management principles: from file shares to archives"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "Bir klasör paylaşımı dosya saklar; belge yönetim sistemi ise belginin kim tarafından ne zaman oluşturulduğunu, hangi sınıflandırmaya girdiğini, ne kadar saklanacağını ve kimlerin erişebileceğini tanımlar. Kamu kurumlarında bu; resmî yazışma, evrak kayıt, arşiv mevzuatı ve kişisel verilerin korunması ile doğrudan ilişkilidir. Teknik kurulumdan önce süreç ve saklama kuralları netleştirilmelidir.",
              "en": "A folder share stores files; a document management system defines who created a record and when, how it is classified, how long it must be kept and who may access it. In public institutions this is directly tied to official correspondence, records registration, archival rules and personal-data protection. Clarify processes and retention rules before the technical deployment."
            }
          },
          {
            "type": "table",
            "headers": {
              "tr": [
                "İhtiyaç",
                "Dosya paylaşımı yeterli mi?",
                "Belge yönetimi gerekli mi?"
              ],
              "en": [
                "Need",
                "Is file sharing enough?",
                "Is document management needed?"
              ]
            },
            "rows": {
              "tr": [
                [
                  "Günlük ortak dosyalar, taslaklar",
                  "Evet; sürümleme ve paylaşım yeterli",
                  "Genellikle hayır"
                ],
                [
                  "Taranmış evrak ve OCR ile arama",
                  "Sınırlı",
                  "Evet; Paperless-ngx veya Mayan EDMS"
                ],
                [
                  "Saklama süresi ve imha politikası",
                  "Elle yönetilir, denetlenemez",
                  "Evet; sınıflandırma, etiket ve saklama kuralları"
                ],
                [
                  "Onay ve iş akışı (workflow)",
                  "Yok",
                  "Evet; Mayan EDMS/Alfresco gibi BPM destekli çözümler"
                ],
                [
                  "Kurumlar arası resmî yazışma",
                  "Uygun değil",
                  "Evet; entegrasyonlu EBYS veya kayıt sistemi"
                ]
              ],
              "en": [
                [
                  "Everyday shared files and drafts",
                  "Yes; versioning and sharing suffice",
                  "Usually no"
                ],
                [
                  "Scanned records and OCR search",
                  "Limited",
                  "Yes; Paperless-ngx or Mayan EDMS"
                ],
                [
                  "Retention and disposal policy",
                  "Manual and hard to audit",
                  "Yes; classification, tags and retention rules"
                ],
                [
                  "Approval and workflow",
                  "None",
                  "Yes; BPM-capable tools such as Mayan EDMS/Alfresco"
                ],
                [
                  "Official inter-institution correspondence",
                  "Not suitable",
                  "Yes; an integrated records/EDMS system"
                ]
              ]
            }
          },
          {
            "type": "p",
            "text": {
              "tr": "Dosya adlandırma, klasör yapısı, meta veri ve erişim yetkileri için kurumsal bir şema belirleyin. Kişisel veriler içeren belgelerde erişim en az yetki ilkesine göre verilmeli, dışarıya link paylaşımı süreli ve parola korumalı olmalı, indirme ve paylaşım olayları günlüğe yazılmalıdır. Belge yönetimi sistemleri tek başına KVKK/GDPR uyumu sağlamaz; teknik ve idari tedbirler birlikte gerekir.",
              "en": "Define an institutional schema for file naming, folder structure, metadata and access rights. Documents containing personal data must follow least privilege; external link sharing should be time-limited and password-protected, and download/share events logged. Document management systems alone do not provide privacy-law compliance; technical and organisational measures are both required."
            }
          }
        ]
      },
      {
        "id": "nextcloud",
        "icon": "cloud",
        "title": {
          "tr": "Nextcloud: kurumsal dosya paylaşımı ve işbirliği katmanı",
          "en": "Nextcloud: the institutional file sharing and collaboration layer"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "Nextcloud, dosya senkronizasyonu, grup klasörleri, harici paylaşım, sürüm geçmişi, geri dönüşüm kutusu, takvim/kişiler ve uygulama eklentileri sunan kendi sunucunuzda barındırılan bir platformdur. Kamu kurumunda tek başına bulut sürücüsü değil, denetlenebilir dosya alanı ve belge işbirliği omurgası olarak konumlanır. Kurulum için topluluk destekli resmî yöntemler (AIO veya manuel LAMP/LEMP) vardır; üretim ortamında TLS, düzenli yedek ve sürüm sabitleme gerekir.",
              "en": "Nextcloud is a self-hosted platform offering file sync, group folders, external sharing, version history, trash bin, calendars/contacts and app extensions. In a public institution it is not just cloud storage but an auditable file space and collaboration backbone. Community-supported official deployment options exist (AIO or manual LAMP/LEMP); production requires TLS, regular backups and version pinning."
            }
          },
          {
            "type": "code",
            "label": {
              "tr": "Nextcloud yönetim komutları (manuel kurulum örneği)",
              "en": "Nextcloud administration commands (manual install example)"
            },
            "text": "# Run occ as the web server user from the Nextcloud directory\ncd /var/www/nextcloud\n\n# Check installation status and installed apps\nsudo -u www-data php occ status\nsudo -u www-data php occ app:list\n\n# List users and groups (helpful for access reviews)\nsudo -u www-data php occ user:list\nsudo -u www-data php occ group:list\n\n# Rescan files after a restore or bulk migration\nsudo -u www-data php occ files:scan --all\n\n# Enable maintenance mode before upgrades or restore operations\nsudo -u www-data php occ maintenance:mode --on\n# Remember to turn it off afterwards:\n# sudo -u www-data php occ maintenance:mode --off",
            "note": {
              "tr": "Kurulumunuza göre `occ` yolu ve web sunucusu kullanıcısı değişebilir (`www-data`, `apache`, `nginx`). AIO kullanıyorsanız komutlar konteyner içinde çalıştırılır; resmî belgelerdeki güncel yöntemi izleyin.",
              "en": "The `occ` path and web server user vary by installation (`www-data`, `apache`, `nginx`). With AIO, run commands inside the container; follow the current official documentation."
            }
          },
          {
            "type": "list",
            "items": [
              {
                "tr": "Kurumsal kimlik: LDAP/Active Directory veya OIDC ile tek oturum açma; yerel hesapları sınırlayın.",
                "en": "Institutional identity: LDAP/Active Directory or OIDC single sign-on; limit local accounts."
              },
              {
                "tr": "Grup klasörleri ve kotalar: birim bazlı alanlar, kişisel alanlardan ayrı yönetilir.",
                "en": "Group folders and quotas: departmental spaces managed separately from personal space."
              },
              {
                "tr": "Paylaşım politikası: dış linklerde süre, parola ve indirme sınırı; kurum dışı paylaşım günlüğü.",
                "en": "Sharing policy: expiry, password and download limits for external links; audit external sharing."
              },
              {
                "tr": "Sürümleme ve geri dönüşüm: yanlışlıkla silme ve fidye yazılımına karşı yedekle birlikte kullanın.",
                "en": "Versioning and trash: use together with backups against accidental deletion and ransomware."
              },
              {
                "tr": "Güncelleme ve yedek: uygulama, veritabanı ve veri dizinini tutarlı biçimde yedekleyin; geri yükleme testi yapın.",
                "en": "Updates and backups: back up app, database and data directory consistently; test restores."
              }
            ]
          },
          {
            "type": "callout",
            "tone": "tip",
            "title": {
              "tr": "Nextcloud Office'u ayrı bir belge sunucusuyla eşleyin",
              "en": "Pair Nextcloud with a separate document server"
            },
            "text": {
              "tr": "Nextcloud'ın dosya paylaşımı güçlüdür; tarayıcıda ortak belge düzenleme için Collabora Online veya ONLYOFFICE Docs entegrasyonu gerekir. Belge sunucusunu aynı sunucuda veya ayrı bir iç ağ sunucusunda çalıştırıp yalnızca Nextcloud üzerinden erişilebilir yapın.",
              "en": "Nextcloud's file sharing is strong; browser-based co-editing requires Collabora Online or ONLYOFFICE Docs integration. Run the document server on the same host or an internal network host and make it reachable only through Nextcloud."
            }
          }
        ]
      },
      {
        "id": "onlyoffice-collabora",
        "icon": "file-text",
        "title": {
          "tr": "Collabora Online ve ONLYOFFICE Docs: tarayıcıdan ortak düzenleme",
          "en": "Collabora Online and ONLYOFFICE Docs: browser-based co-editing"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "Nextcloud üzerinde gerçek zamanlı belge düzenleme için iki olgun açık kaynak seçenek öne çıkar. Collabora Online, LibreOffice teknolojisini temel alır ve ODF ile OOXML uyumluluğu sunar; Nextcloud Office için varsayılan çözümlerden biridir. ONLYOFFICE Docs ise özellikle Microsoft Office biçimlerine yakın görünüm ve düzenleme deneyimi arayan kurumlarda tercih edilir. İkisi de kaynak kodu açık topluluk sürümleriyle gelir; kurumsal destek ve ölçekleme ihtiyacı ayrıca değerlendirilmelidir.",
              "en": "Two mature open-source options stand out for real-time editing on Nextcloud. Collabora Online is based on LibreOffice technology and offers ODF and OOXML compatibility; it is one of the default choices for Nextcloud Office. ONLYOFFICE Docs is often preferred by institutions seeking an editing experience closer to Microsoft Office formats. Both have open-source community editions; enterprise support and scaling need separate evaluation."
            }
          },
          {
            "type": "table",
            "headers": {
              "tr": [
                "Ölçüt",
                "Collabora Online",
                "ONLYOFFICE Docs"
              ],
              "en": [
                "Criterion",
                "Collabora Online",
                "ONLYOFFICE Docs"
              ]
            },
            "rows": {
              "tr": [
                [
                  "Temel teknoloji",
                  "LibreOffice tabanlı",
                  "Kendi belge motoru (açık kaynak)"
                ],
                [
                  "Biçim vurgusu",
                  "ODF güçlü, OOXML destekli",
                  "OOXML uyumluluğuna güçlü vurgu"
                ],
                [
                  "Nextcloud entegrasyonu",
                  "Nextcloud Office ile doğal entegrasyon",
                  "ONLYOFFICE connector uygulaması ile"
                ],
                [
                  "Dağıtım",
                  "Konteyner veya paket; ters vekil gerekir",
                  "Konteyner; JWT ve ters vekil gerekir"
                ],
                [
                  "Güvenlik",
                  "Belge sunucusunu iç ağda tutun, TLS kullanın",
                  "JWT sırrını güçlü tutun, dışarıya açmayın"
                ]
              ],
              "en": [
                [
                  "Core technology",
                  "Based on LibreOffice",
                  "Own document engine (open source)"
                ],
                [
                  "Format focus",
                  "Strong ODF, supports OOXML",
                  "Strong emphasis on OOXML compatibility"
                ],
                [
                  "Nextcloud integration",
                  "Native with Nextcloud Office",
                  "Through the ONLYOFFICE connector app"
                ],
                [
                  "Deployment",
                  "Container or packages; reverse proxy required",
                  "Container; JWT and reverse proxy required"
                ],
                [
                  "Security",
                  "Keep the document server internal and use TLS",
                  "Use a strong JWT secret and do not expose it directly"
                ]
              ]
            }
          },
          {
            "type": "code",
            "label": {
              "tr": "ONLYOFFICE Docs için başlangıç compose dosyası",
              "en": "Starter compose file for ONLYOFFICE Docs"
            },
            "text": "services:\n  onlyoffice:\n    image: onlyoffice/documentserver:latest\n    restart: unless-stopped\n    environment:\n      - JWT_ENABLED=true\n      - JWT_SECRET=CHANGE_ME_LONG_RANDOM_SECRET\n    volumes:\n      - onlyoffice_data:/var/www/onlyoffice/Data\n      - onlyoffice_logs:/var/log/onlyoffice\n    networks:\n      - office_internal\n    # Do not publish 80/443 directly; terminate TLS on a reverse proxy.\n\nvolumes:\n  onlyoffice_data:\n  onlyoffice_logs:\n\nnetworks:\n  office_internal:\n    driver: bridge",
            "note": {
              "tr": "Bu dosya yalnızca başlangıç iskeletidir; üretimde imaj sürümünü sabitleyin, TLS sonlandırmasını ters vekilde yapın ve `JWT_SECRET` değerini rastgele uzun bir dizeyle değiştirin. `internal: true` ağının ters vekil erişimi için ayrı bir ağ katmanıyla birlikte tasarlanması gerekir.",
              "en": "This file is only a starter skeleton; pin the image version in production, terminate TLS at the reverse proxy and replace `JWT_SECRET` with a long random value. Restrict the document server ports with the host firewall so only Nextcloud and the reverse proxy can reach them."
            }
          },
          {
            "type": "callout",
            "tone": "warn",
            "title": {
              "tr": "Belge sunucusu internete açık olmamalı",
              "en": "The document server should not face the internet"
            },
            "text": {
              "tr": "Collabora ve ONLYOFFICE belge sunucuları Nextcloud ile iç ağ üzerinden konuşur; kullanıcı doğrudan bu sunuculara bağlanmaz. Güvenlik duvarında belge sunucusu portlarını yalnızca Nextcloud ve ters vekil IP'lerine açın. JWT imzası doğrulanmadan istek kabul etmeyin.",
              "en": "Collabora and ONLYOFFICE document servers talk to Nextcloud over an internal network; users do not connect to them directly. In the firewall open document server ports only to Nextcloud and reverse-proxy IPs. Do not accept requests without JWT signature verification."
            }
          }
        ]
      },
      {
        "id": "paperless-archive",
        "icon": "archive",
        "title": {
          "tr": "Paperless-ngx, Mayan EDMS ve taranmış belge arşivi",
          "en": "Paperless-ngx, Mayan EDMS and the scanned-record archive"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "Kurumlarda ofis belgelerinin yanı sıra taranmış faturalar, dilekçeler, tutanaklar ve resmî yazışmalar bulunur. Paperless-ngx, belgeleri OCR ile metne dönüştürüp etiket, muhataplık, belge türü ve tarih gibi meta verilerle aranabilir bir arşiv oluşturur. Mayan EDMS ise daha karmaşık iş akışı, sürümleme ve kurumsal belge yönetimi ihtiyaçları için daha kapsamlı bir platformdur.",
              "en": "Besides office documents, institutions hold scanned invoices, petitions, minutes and official correspondence. Paperless-ngx uses OCR to convert documents to text and builds a searchable archive with metadata such as tags, correspondents, document types and dates. Mayan EDMS is a broader platform for more complex workflow, versioning and enterprise document management needs."
            }
          },
          {
            "type": "table",
            "headers": {
              "tr": [
                "Ürün",
                "Güçlü yanı",
                "Sınır / dikkat"
              ],
              "en": [
                "Product",
                "Strength",
                "Limit / caveat"
              ]
            },
            "rows": {
              "tr": [
                [
                  "Paperless-ngx",
                  "Hızlı kurulum, güçlü OCR/arama, etiket ve otomasyon kuralları",
                  "Karmaşık onay iş akışları ve resmî kayıt süreçleri için sınırlı"
                ],
                [
                  "Mayan EDMS",
                  "Belge yaşam döngüsü, iş akışı, sürümleme, meta veri",
                  "Daha fazla yönetim ve kaynak ihtiyacı"
                ],
                [
                  "Alfresco",
                  "Kurumsal içerik yönetimi, süreç ve entegrasyon ekosistemi",
                  "Ağır kurulum; lisans/Modül kapsamı dikkatle incelenmeli"
                ],
                [
                  "Nextcloud + grup klasörleri",
                  "Dosya paylaşımı ve tarayıcıdan düzenleme",
                  "OCR/arşiv süreçleri tek başına yok"
                ]
              ],
              "en": [
                [
                  "Paperless-ngx",
                  "Quick setup, strong OCR/search, tags and automation rules",
                  "Limited for complex approval workflows and official records processes"
                ],
                [
                  "Mayan EDMS",
                  "Document lifecycle, workflow, versioning, metadata",
                  "Requires more administration and resources"
                ],
                [
                  "Alfresco",
                  "Enterprise content management, process and integration ecosystem",
                  "Heavy deployment; licence/module scope needs careful review"
                ],
                [
                  "Nextcloud + group folders",
                  "File sharing and browser editing",
                  "No OCR/records process on its own"
                ]
              ]
            }
          },
          {
            "type": "code",
            "label": {
              "tr": "Paperless-ngx Docker Compose ile temel kurulum",
              "en": "Basic Paperless-ngx deployment with Docker Compose"
            },
            "text": "# Example starter compose file; pin image versions for production.\nservices:\n  broker:\n    image: docker.io/library/redis:7\n    restart: unless-stopped\n    volumes:\n      - redisdata:/data\n\n  db:\n    image: docker.io/library/postgres:16\n    restart: unless-stopped\n    environment:\n      POSTGRES_DB: paperless\n      POSTGRES_USER: paperless\n      POSTGRES_PASSWORD: CHANGE_ME_DB_PASSWORD\n    volumes:\n      - pgdata:/var/lib/postgresql/data\n\n  webserver:\n    image: ghcr.io/paperless-ngx/paperless-ngx:latest\n    restart: unless-stopped\n    depends_on: [db, broker]\n    ports:\n      - \"127.0.0.1:8000:8000\"\n    volumes:\n      - data:/usr/src/paperless/data\n      - media:/usr/src/paperless/media\n      - ./consume:/usr/src/paperless/consume\n    environment:\n      PAPERLESS_REDIS: redis://broker:6379\n      PAPERLESS_DBHOST: db\n      PAPERLESS_DBUSER: paperless\n      PAPERLESS_DBPASS: CHANGE_ME_DB_PASSWORD\n      PAPERLESS_URL: https://paperless.example.gov.tr\n\nvolumes:\n  data:\n  media:\n  pgdata:\n  redisdata:",
            "note": {
              "tr": "Bu dosya resmî belgelerdeki temel bileşenleri gösterir; üretimde imaj sürümlerini sabitleyin, güçlü parolalar kullanın, `consume` klasörünü yalnızca yetkili tarayıcı/klasör bağlantısına açın ve yedeği ayrı bir konuma şifreli alın.",
              "en": "This file shows the core components from the official docs; pin image versions in production, use strong passwords, restrict the `consume` folder to an authorised scanner/folder and store encrypted backups offsite."
            }
          },
          {
            "type": "callout",
            "tone": "warn",
            "title": {
              "tr": "Kişisel veri içeren belgelerde erişim ve saklama",
              "en": "Access and retention for documents containing personal data"
            },
            "text": {
              "tr": "Taranmış belgeler kimlik, sağlık, mali veya adli veri içerebilir. Belge türüne göre erişim yetkisi, saklama süresi ve imha prosedürü tanımlayın; OCR metinleri ve yedekler de aynı koruma seviyesine tabidir. Yetkisiz erişimleri düzenli olarak denetleyin.",
              "en": "Scanned records may contain identity, health, financial or judicial data. Define access rights, retention periods and disposal procedures by document type; OCR text and backups are subject to the same protection level. Audit unauthorised access regularly."
            }
          }
        ]
      },
      {
        "id": "identity-access",
        "icon": "users",
        "title": {
          "tr": "Kimlik, tek oturum açma ve en az yetki",
          "en": "Identity, single sign-on and least privilege"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "Kurumsal ortamda yerel kullanıcı hesaplarıyla çalışmak erişim kontrolünü zorlaştırır. Nextcloud, Paperless-ngx, Mayan EDMS ve belge sunucuları LDAP/Active Directory veya OIDC/SAML sağlayıcılarıyla entegre edilmelidir. Böylece personel çıkışında tek yerden hesap kapatılır, rol değişiklikleri merkezi yönetilir ve çok faktörlü kimlik doğrulama (MFA) politikanız tüm servislerde uygulanır.",
              "en": "Local user accounts in an institutional environment make access control difficult. Integrate Nextcloud, Paperless-ngx, Mayan EDMS and document servers with LDAP/Active Directory or OIDC/SAML providers. Then staff departures close accounts in one place, role changes are centrally managed and multi-factor authentication policy applies across services."
            }
          },
          {
            "type": "table",
            "headers": {
              "tr": [
                "Rol",
                "Tipik yetki",
                "Kontrol"
              ],
              "en": [
                "Role",
                "Typical permission",
                "Control"
              ]
            },
            "rows": {
              "tr": [
                [
                  "Son kullanıcı",
                  "Kendi belgeleri, grup klasörlerinde katkı",
                  "MFA, oturum süresi, dış paylaşım onayı"
                ],
                [
                  "Birim yöneticisi",
                  "Birim klasörü ve paylaşım yönetimi",
                  "Rol ataması, düzenli erişim gözden geçirmesi"
                ],
                [
                  "Belge/arşiv sorumlusu",
                  "Sınıflandırma, saklama, imha iş akışı",
                  "Denetim izi, çift onay"
                ],
                [
                  "Sistem yöneticisi",
                  "Altyapı, yedek, güncelleme",
                  "Ayrı yönetici hesabı, en az ayrıcalık, break-glass prosedürü"
                ]
              ],
              "en": [
                [
                  "End user",
                  "Own documents, contributor in group folders",
                  "MFA, session lifetime, external-sharing policy"
                ],
                [
                  "Department manager",
                  "Department folder and sharing management",
                  "Role assignment, periodic access review"
                ],
                [
                  "Records officer",
                  "Classification, retention, disposal workflow",
                  "Audit trail, dual approval"
                ],
                [
                  "System administrator",
                  "Infrastructure, backup, updates",
                  "Separate admin account, least privilege, break-glass procedure"
                ]
              ]
            }
          },
          {
            "type": "callout",
            "tone": "warn",
            "title": {
              "tr": "Yönetici hesaplarını günlük iş için kullanmayın",
              "en": "Do not use admin accounts for daily work"
            },
            "text": {
              "tr": "Sistem yöneticisi hesapları yalnızca yönetim işleri için kullanılmalı, günlük e-posta ve belge işleri ayrı kullanıcı hesabından yürütülmelidir. Yönetici erişiminde MFA ve mümkünse yönetim ağı/VPN kısıtı uygulayın.",
              "en": "System administrator accounts should be used only for administration, while daily email and document work runs from a separate user account. Apply MFA and, where possible, management-network/VPN restrictions to admin access."
            }
          }
        ]
      },
      {
        "id": "security-hardening",
        "icon": "lock",
        "title": {
          "tr": "Güvenlik, güncelleme, yedekleme ve denetim",
          "en": "Security, updates, backup and audit"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "Kamu verisi hedef olabilir; bu nedenle açık kaynak kurulumlar da en az ticari sistemler kadar sıkı sertleştirilmelidir. Tüm servislerde HTTPS zorunlu olmalı, HTTP otomatik yönlendirilmeli, yönetim panelleri internetten ayrılmalı ve güncellemeler planlı bir takvimle uygulanmalıdır. Yedekler 3-2-1 kuralına göre şifreli tutulmalı ve düzenli geri yükleme tatbikatı yapılmalıdır.",
              "en": "Public data can be a target; open-source deployments must therefore be hardened at least as strictly as commercial systems. Require HTTPS on every service, redirect HTTP automatically, separate admin panels from the internet and apply updates on a planned schedule. Follow the 3-2-1 rule for encrypted backups and run regular restore drills."
            }
          },
          {
            "type": "code",
            "label": {
              "tr": "Yedekleme, TLS ve denetim kontrol komutları",
              "en": "Backup, TLS and audit check commands"
            },
            "text": "# Example: encrypted backup of Nextcloud data and database\n# (Run from a script with credentials supplied by a protected env file.)\nDATE=$(date +%F)\ntar -C /var/www -czf - nextcloud | gpg -c -o /backup/nextcloud-$DATE.tar.gz.gpg\n\n# Verify the backup decrypts and lists files (prompts for passphrase)\ngpg -d /backup/nextcloud-$DATE.tar.gz.gpg | tar -tzf - | head\n\n# Renew TLS certificates with Certbot and reload the reverse proxy\nsudo certbot renew --dry-run\nsudo systemctl reload nginx\n\n# Review recent authentication failures on the host\nsudo journalctl -u ssh --since \"24 hours ago\" | grep -i \"failed\" | tail -20",
            "note": {
              "tr": "Yedek dosyalarını aynı sunucuda tutmayın; en az biri çevrimdışı/immutable olmak üzere farklı konumlara kopyalayın. Geri yükleme testi yapmadan yedeği doğrulanmış saymayın.",
              "en": "Do not keep backups on the same server; copy them to separate locations, with at least one offline/immutable copy. Do not consider a backup verified without a restore test."
            }
          },
          {
            "type": "checklist",
            "items": [
              {
                "tr": "Tüm kullanıcı erişimleri HTTPS ve geçerli sertifikayla sağlanıyor; yönetim panelleri halka kapalı.",
                "en": "All user access uses HTTPS with valid certificates; admin panels are not public."
              },
              {
                "tr": "Güvenlik duvarında yalnızca 80/443 ve yönetim erişimi açık; gereksiz portlar kapalı.",
                "en": "Only 80/443 and administrative access are open in the firewall; unnecessary ports are closed."
              },
              {
                "tr": "Nextcloud, belge sunucusu, Paperless ve işletim sistemi güncellemeleri izleniyor.",
                "en": "Nextcloud, document server, Paperless and OS updates are monitored."
              },
              {
                "tr": "Yedekler şifreli, farklı konumlarda ve geri yükleme testi yapılmış durumda.",
                "en": "Backups are encrypted, in separate locations and restore-tested."
              },
              {
                "tr": "Erişim günlükleri saklanıyor ve olağan dışı indirme/paylaşım olayları inceleniyor.",
                "en": "Access logs are retained and unusual download/share events are reviewed."
              },
              {
                "tr": "Makro güvenliği, güçlü parola politikası ve MFA tüm kritik hesaplarda etkin.",
                "en": "Macro security, strong password policy and MFA are enabled on all critical accounts."
              },
              {
                "tr": "KVKK/GDPR veri envanteri ve saklama süreleri belgelenmiş; aydınlatma metinleri güncel.",
                "en": "Privacy data inventory and retention periods are documented; notices are current."
              },
              {
                "tr": "Olay müdahale ve geri dönüş planı yazılı; sorumlular belirlenmiş.",
                "en": "Incident response and rollback plans are written and owners are assigned."
              }
            ]
          }
        ]
      },
      {
        "id": "migration-roadmap",
        "icon": "calendar",
        "title": {
          "tr": "90 günlük pilot ve kurumsal yol haritası",
          "en": "90-day pilot and institutional roadmap"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "Bu yol haritası tek bir kurumda ofis ve belge yönetimi dönüşümünü güvenli biçimde başlatmak için örnek bir çerçevedir. Daha kapsamlı kurumsal dönüşüm, mevzuat, tedarik ve tüm birimlere yayılma için Kamu Kurumları Açık Kaynak Geçiş rehberindeki envanter, öncelik matrisi ve 12 aylık planla birlikte kullanın.",
              "en": "This roadmap is an example framework for safely starting an office and document management transformation in one institution. Use it together with the inventory, priority matrix and 12-month plan in the Public-Sector Open-Source Migration guide for a broader transformation, regulatory and procurement work and scaling to all departments."
            }
          },
          {
            "type": "table",
            "headers": {
              "tr": [
                "Dönem",
                "Odak",
                "Çıktı"
              ],
              "en": [
                "Period",
                "Focus",
                "Deliverable"
              ]
            },
            "rows": {
              "tr": [
                [
                  "1–30. gün",
                  "Envanter, mimari kararlar, güvenlik politikası, pilot birim seçimi",
                  "Mimari karar kaydı ve pilot planı"
                ],
                [
                  "31–60. gün",
                  "LibreOffice geçiş pilotu, Nextcloud ve belge sunucusu kurulumu",
                  "Test ortamı, 30–50 gerçek belgeyle doğrulama, eğitim"
                ],
                [
                  "61–90. gün",
                  "Paperless/arşiv pilotu, erişim ve güvenlik testleri, ölçüm",
                  "Pilot raporu, risk kaydı, yaygınlaştırma kararı"
                ],
                [
                  "90+ gün",
                  "Dalga dalga yaygınlaştırma, destek masası, şablon kütüphanesi",
                  "Kurumsal standart ve sürekli iyileştirme"
                ]
              ],
              "en": [
                [
                  "Days 1–30",
                  "Inventory, architecture decisions, security policy, pilot unit selection",
                  "Architecture decision record and pilot plan"
                ],
                [
                  "Days 31–60",
                  "LibreOffice migration pilot, Nextcloud and document server deployment",
                  "Test environment, validation with 30–50 real documents, training"
                ],
                [
                  "Days 61–90",
                  "Paperless/archive pilot, access and security testing, measurement",
                  "Pilot report, risk register, rollout decision"
                ],
                [
                  "Days 90+",
                  "Wave-based rollout, service desk, template library",
                  "Institutional standard and continuous improvement"
                ]
              ]
            }
          },
          {
            "type": "steps",
            "items": [
              {
                "tr": "Paydaşları belirleyin: bilgi işlem, arşiv, hukuk, satın alma, pilot birim ve yönetim temsilcisi.",
                "en": "Identify stakeholders: IT, records, legal, procurement, pilot unit and a management sponsor."
              },
              {
                "tr": "Mevcut dosya, lisans, sunucu ve ağ envanterini çıkarın; veri ikametgahı gereksinimlerini netleştirin.",
                "en": "Inventory current files, licences, servers and network; clarify data-residency requirements."
              },
              {
                "tr": "Pilot kapsamını ve başarı ölçütlerini yazılı hale getirin (destek talebi, süre, memnuniyet).",
                "en": "Write down pilot scope and success metrics (ticket count, time, satisfaction)."
              },
              {
                "tr": "Güvenlik ve yedekleme testlerini canlıya almadan önce tamamlayın.",
                "en": "Complete security and backup tests before going live."
              },
              {
                "tr": "Pilot sonunda karar toplantısı yapın; kalan riskleri azaltma planıyla yaygınlaştırın.",
                "en": "Hold a decision meeting after the pilot; roll out with a plan to reduce remaining risks."
              }
            ]
          }
        ]
      },
      {
        "id": "training-support",
        "icon": "book-open",
        "title": {
          "tr": "Eğitim, destek ve değişim iletişimi",
          "en": "Training, support and change communication"
        },
        "blocks": [
          {
            "type": "p",
            "text": {
              "tr": "Kamu personeli için en kritik faktör güvendir: belgenin kaybolmayacağı, dış paylaşımın çalışacağı ve yardım alınabileceği bilinmelidir. Eğitim yalnızca tıklama anlatımıyla sınırlı kalmamalı; dosya biçimi politikası, güvenli paylaşım, makro riski, yedekten geri yükleme ve destek kanalı birlikte anlatılmalıdır. İç şampiyonlar ve kısa çözüm videoları destek yükünü belirgin biçimde azaltır.",
              "en": "The most critical factor for public staff is trust: knowing that documents will not be lost, external sharing will work and help is available. Training should not be limited to click-throughs; cover the file-format policy, secure sharing, macro risk, restoring from backup and the support channel. Internal champions and short solution videos noticeably reduce support load."
            }
          },
          {
            "type": "list",
            "items": [
              {
                "tr": "İki dilli kısa kılavuzlar: Ofis uygulamaları, dosya kaydetme biçimi, dış paylaşım ve destek iletişimi.",
                "en": "Bilingual quick guides: office apps, save formats, external sharing and support contacts."
              },
              {
                "tr": "Rol bazlı eğitim: son kullanıcı, birim belge sorumlusu ve sistem yöneticisi için ayrı içerik.",
                "en": "Role-based training: separate content for end users, department records officers and administrators."
              },
              {
                "tr": "Haftalık soru-cevap saatleri ve ortak sorun kaydı; tekrarlayan sorunları kılavuza ekleyin.",
                "en": "Weekly office hours and a shared issue log; add recurring questions to the guide."
              },
              {
                "tr": "Geri bildirim ve ölçüm: destek talebi sayısı, çözüm süresi ve memnuniyet anketi.",
                "en": "Feedback and measurement: ticket count, resolution time and satisfaction survey."
              },
              {
                "tr": "Güvenlik farkındalığı: oltalama e-postası, makrolu belge, dış link paylaşımı konularında düzenli hatırlatma.",
                "en": "Security awareness: regular reminders on phishing, macro documents and external link sharing."
              }
            ]
          },
          {
            "type": "callout",
            "tone": "tip",
            "title": {
              "tr": "Başarıyı görünür kılın",
              "en": "Make success visible"
            },
            "text": {
              "tr": "Pilot birimde tasarruf edilen lisans maliyetini, kapanan destek taleplerini ve kullanıcı memnuniyetini basit bir panoyla paylaşın. Yönetim desteği ve diğer birimlerin katılımı somut sonuçlarla artar.",
              "en": "Share licence savings, closed support tickets and user satisfaction in the pilot unit on a simple dashboard. Management support and participation from other units grow with concrete results."
            }
          }
        ]
      },
      {
        "id": "checklist",
        "icon": "list",
        "title": {
          "tr": "Kurumsal uygulama kontrol listesi ve sonraki adımlar",
          "en": "Institutional rollout checklist and next steps"
        },
        "blocks": [
          {
            "type": "checklist",
            "items": [
              {
                "tr": "Ofis ve belge yönetimi katmanları için yazılı mimari karar kaydı ve veri ikametgahı notu hazır.",
                "en": "A written architecture decision record and data-residency note exist for the office and document management layers."
              },
              {
                "tr": "Microsoft Office'ten LibreOffice'ye geçiş rehberi temel referans olarak kullanıldı; pilot ve biçim politikası uygulandı.",
                "en": "The Microsoft Office to LibreOffice migration guide was used as the primary reference; pilot and format policy were applied."
              },
              {
                "tr": "Nextcloud iletişim, belge sunucusu (Collabora/ONLYOFFICE) ise yalnızca iç ağdan erişilecek şekilde kuruldu.",
                "en": "Nextcloud and the document server (Collabora/ONLYOFFICE) are deployed with the latter reachable only internally."
              },
              {
                "tr": "Belge arşivi için Paperless-ngx veya Mayan EDMS pilotu yapıldı; OCR ve saklama kuralları test edildi.",
                "en": "A Paperless-ngx or Mayan EDMS pilot for the records archive is complete; OCR and retention rules were tested."
              },
              {
                "tr": "Kimlik doğrulama LDAP/AD veya OIDC/SAML ile merkezileştirildi; MFA açıldı.",
                "en": "Authentication is centralised with LDAP/AD or OIDC/SAML; MFA is enabled."
              },
              {
                "tr": "Yedekler şifreli, farklı konumlarda ve geri yükleme testi yapıldı.",
                "en": "Backups are encrypted, in separate locations and restore-tested."
              },
              {
                "tr": "KVKK/GDPR veri envanteri, erişim rolleri ve olay müdahale planı belgelendi.",
                "en": "The privacy data inventory, access roles and incident response plan are documented."
              },
              {
                "tr": "Eğitim, destek kanalı ve pilot ölçümleri tamamlandı; yaygınlaştırma kararı verildi.",
                "en": "Training, support channel and pilot metrics are complete; a rollout decision was made."
              }
            ]
          },
          {
            "type": "cta",
            "title": {
              "tr": "Geçiş rehberiyle devam edin",
              "en": "Continue with the migration guide"
            },
            "text": {
              "tr": "Bu kurumsal yapının masaüstü ayağı için Microsoft Office'ten LibreOffice'ye Geçiş rehberindeki biçim, formül, makro ve pilot adımlarını uygulayın.",
              "en": "For the desktop side of this institutional architecture, apply the format, formula, macro and pilot steps in the Microsoft Office to LibreOffice Migration guide."
            },
            "actions": [
              {
                "href": "article.html?id=microsoft-office-to-libreoffice-migration",
                "icon": "file-text",
                "label": {
                  "tr": "Office'ten LibreOffice'ye geçiş rehberi",
                  "en": "Microsoft Office to LibreOffice migration guide"
                }
              },
              {
                "href": "article.html?id=public-sector-open-source-migration",
                "kind": "secondary",
                "icon": "layers",
                "label": {
                  "tr": "Kamu açık kaynak geçiş rehberi",
                  "en": "Public-sector open-source migration guide"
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
              "tr": "Yazılı adımları görsel olarak takip etmek isterseniz aşağıdaki iki videoyu kullanabilirsiniz. İlk video İngilizce olarak Nextcloud'a ONLYOFFICE entegrasyonunu gösterir; ikinci video Türkçe olarak adım adım Nextcloud kurulum rehberini anlatır.",
              "en": "Use the two videos below to follow the written steps visually. The first demonstrates integrating ONLYOFFICE with Nextcloud in English; the second is a Turkish step-by-step Nextcloud installation guide."
            }
          },
          {
            "type": "videos",
            "items": [
              {
                "id": "D5vSZntbso4",
                "url": "https://www.youtube.com/watch?v=D5vSZntbso4",
                "title": {
                  "tr": "Upgrade Nextcloud with ONLYOFFICE",
                  "en": "Upgrade Nextcloud with ONLYOFFICE"
                },
                "source": {
                  "tr": "Pro Tech Show (İngilizce)",
                  "en": "Pro Tech Show (English)"
                },
                "description": {
                  "tr": "Nextcloud kurulumuna ONLYOFFICE Docs entegrasyonunu ve çevrimiçi belge düzenleme kurulumunu gösterir.",
                  "en": "Shows integrating ONLYOFFICE Docs into a Nextcloud deployment for browser-based document editing."
                }
              },
              {
                "id": "LZ4BNB2pQjk",
                "url": "https://www.youtube.com/watch?v=LZ4BNB2pQjk",
                "title": {
                  "tr": "Adım Adım Nextcloud Kurulum Rehberi",
                  "en": "Adım Adım Nextcloud Kurulum Rehberi"
                },
                "source": {
                  "tr": "Hosting Dünyam (Türkçe)",
                  "en": "Hosting Dünyam (Turkish)"
                },
                "description": {
                  "tr": "Türkçe anlatımla Nextcloud kurulumunu ve temel yapılandırmayı adım adım gösterir.",
                  "en": "A Turkish step-by-step guide to installing and configuring Nextcloud."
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
              "tr": "İki ek kaynak: ilki İngilizce olarak Paperless-ngx belge arşivini ve isteğe bağlı yerel yapay zekâ destekli gelişmiş OCR kullanımını gösterir; ikincisi Türkçe olarak TÜBİTAK ULAKBİM'in Pardus ve LibreOffice Writer eğitimini sunar.",
              "en": "Two extras: the first demonstrates the Paperless-ngx document archive and optional local-AI-assisted OCR in English; the second is TÜBİTAK ULAKBİM's Pardus and LibreOffice Writer training in Turkish."
            },
            "items": [
              {
                "id": "NMAwHjleqHg",
                "url": "https://www.youtube.com/watch?v=NMAwHjleqHg",
                "title": {
                  "tr": "Paperless-ngx + Local AI (Optional): Better OCR, Self-Hosted, No Cloud",
                  "en": "Paperless-ngx + Local AI (Optional): Better OCR, Self-Hosted, No Cloud"
                },
                "source": {
                  "tr": "Techno Tim (İngilizce)",
                  "en": "Techno Tim (English)"
                },
                "description": {
                  "tr": "Kendi sunucunuzda Paperless-ngx kurulumunu, OCR ile aranabilir belge arşivini ve yerel yapay zekâ seçeneğini gösterir.",
                  "en": "Demonstrates self-hosting Paperless-ngx, a searchable OCR archive and an optional local AI setup."
                }
              },
              {
                "id": "QX8s5k_Nfro",
                "url": "https://www.youtube.com/watch?v=QX8s5k_Nfro",
                "title": {
                  "tr": "Pardus & LibreOffice Eğitimi Kelime İşlemci Writer - Şenol ALDIBAŞ",
                  "en": "Pardus & LibreOffice Eğitimi Kelime İşlemci Writer - Şenol ALDIBAŞ"
                },
                "source": {
                  "tr": "TUBITAK ULAKBIM TV (Türkçe)",
                  "en": "TUBITAK ULAKBIM TV (Turkish)"
                },
                "description": {
                  "tr": "TÜBİTAK ULAKBİM'in kamu personeline yönelik Pardus ve LibreOffice Writer eğitim kaydı.",
                  "en": "TÜBİTAK ULAKBİM's Pardus and LibreOffice Writer training recording aimed at public-sector staff."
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
              "tr": "Kurumsal ofis ve belge yönetimi bileşenlerini resmî belgelerden doğrulamak için aşağıdaki sekiz güvenilir kaynağı kullanabilirsiniz. Her kurulum öncesinde kendi sürümünüzün belgelerini ve kurumunuzun bilgi güvenliği politikalarını esas alın.",
              "en": "Use the eight trusted sources below to verify the office and document management components from official documentation. Before every deployment, follow your own version's docs and your institution's information security policies."
            }
          },
          {
            "type": "links",
            "items": [
              {
                "href": "https://docs.nextcloud.com/server/latest/admin_manual/office/index.html",
                "external": true,
                "label": "Nextcloud Admin Manual — Office",
                "text": {
                  "tr": "Nextcloud Office ve belge sunucusu entegrasyonu için resmî yönetici belgeleri.",
                  "en": "Official administrator documentation for Nextcloud Office and document server integration."
                }
              },
              {
                "href": "https://docs.nextcloud.com/server/latest/user_manual/en/",
                "external": true,
                "label": "Nextcloud User Manual",
                "text": {
                  "tr": "Dosya paylaşımı, sürümleme, grup klasörleri ve günlük kullanım için resmî kullanıcı belgeleri.",
                  "en": "Official user documentation for file sharing, versioning, group folders and daily use."
                }
              },
              {
                "href": "https://helpcenter.onlyoffice.com/docs/installation/community/linux/installing/install-ubuntu",
                "external": true,
                "label": "ONLYOFFICE Docs — Installation Guide",
                "text": {
                  "tr": "ONLYOFFICE Docs Community Edition'ın Linux üzerinde kurulumu ve yapılandırması.",
                  "en": "Installation and configuration of ONLYOFFICE Docs Community Edition on Linux."
                }
              },
              {
                "href": "https://www.collaboraoffice.com/code/",
                "external": true,
                "label": "Collabora Online — CODE",
                "text": {
                  "tr": "Collabora Online Development Edition hakkında resmî bilgi ve indirme noktası.",
                  "en": "Official information and download entry point for Collabora Online Development Edition."
                }
              },
              {
                "href": "https://docs.paperless-ngx.com/",
                "external": true,
                "label": "Paperless-ngx Documentation",
                "text": {
                  "tr": "Belge tarama, OCR, etiketleme, otomasyon ve Docker kurulumu için resmî belgeler.",
                  "en": "Official documentation for document scanning, OCR, tagging, automation and Docker setup."
                }
              },
              {
                "href": "https://docs.mayan-edms.com/",
                "external": true,
                "label": "Mayan EDMS Documentation",
                "text": {
                  "tr": "Kurumsal belge yönetimi, iş akışı ve sürümleme için resmî Mayan EDMS belgeleri.",
                  "en": "Official Mayan EDMS documentation for enterprise document management, workflow and versioning."
                }
              },
              {
                "href": "https://pardus.org.tr/",
                "external": true,
                "label": "Pardus — Resmî Site",
                "text": {
                  "tr": "TÜBİTAK ULAKBİM tarafından geliştirilen Pardus işletim sistemi ve kamu kurumlarına yönelik çözümler.",
                  "en": "Pardus operating system developed by TÜBİTAK ULAKBİM and its solutions for public institutions."
                }
              },
              {
                "href": "https://www.oasis-open.org/standard/opendocumentv1-0/",
                "external": true,
                "label": "OASIS — OpenDocument Format",
                "text": {
                  "tr": "Kamu arşivlerinde uzun vadeli erişim için açık belge biçimi standardı.",
                  "en": "The open document format standard for long-term access in public archives."
                }
              }
            ]
          }
        ]
      }
    ]
  }
]);
