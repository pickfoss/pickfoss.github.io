window.LP = window.LP || {};

LP.data.addUseCases([
  {
    "id": "government",
    "icon": "landmark",
    "tone": "teal",
    "group": "public",
    "readMinutes": 116,
    "title": {
      "tr": "Kamu Kurumları ve Belediyeler",
      "en": "Government & Municipalities"
    },
    "subtitle": {
      "tr": "Dijital bağımsızlık ve kurumsal masaüstü geçişi",
      "en": "Digital independence and institutional desktop migration"
    },
    "summary": {
      "tr": "Pardus ve Debian tabanlı kararlı masaüstleri, kamuya uygun ofis ve doküman araçları, merkezi yönetim ve aşamalı geçiş planı.",
      "en": "Stable Pardus and Debian-based desktops, public-sector office and document tools, central management, and a phased migration plan."
    },
    "overview": {
      "tr": [
        "Kamu kurumlarında masaüstü dönüşümü yalnızca yazılım değiştirmek değildir; lisans bağımsızlığı, uzun ömürlü destek, yerel dil ve erişilebilirlik, arşiv uyumluluğu ve personel eğitimi aynı anda yönetilmelidir. Pardus gibi Debian tabanlı kararlı dağıtımlar, tanıdık Xfce veya GNOME masaüstü ve APT depolarıyla kurum içi destek ekiplerine öngörülebilir bir zemin sunar.",
        "Bu paket, pilot birimden tüm kuruma yayılacak bir geçişi önce envanter ve uyum analiziyle başlatır; belge biçimleri, e-imza ve parmak izi okuyucu gibi çevre birimleri, ortak ağ sürücüleri ve yazıcılar için doğrulama adımlarını içerir. Amaç tek seferde her şeyi taşımak değil, geri dönüşü mümkün kontrollü dalgalarla ilerlemektir.",
        "İkinci aşamada odak, tek tek masaüstlerinden kurumsal yönetişime kayar: varlık envanteri, veri sınıflandırma, merkezi kimlik doğrulama, yetki ayrımı ve denetim izi olmadan yüzlerce makineyi güvenle yönetmek mümkün değildir. Bu nedenle geçiş planı; LDAP/Active Directory uyumluluğu, SSO, yama yönetimi ve merkezi yapılandırma araçlarını masaüstü dönüşümüyle birlikte ele almalıdır.",
        "Kamu kurumları için uzun ömürlü arşiv ve erişilebilirlik de teknik bir gereksinimdir. ODF/PDF-A gibi açık belge standartları, ekran okuyucu ve klavye odaklı kullanım testleri, yerel dil ve yazı tipi ayarları ile tedarikçiden bağımsız destek modeli baştan planlanmalıdır. Başarı ölçütleri; destek çağrısı sayısı, geçiş süresi, kullanıcı memnuniyeti ve güvenlik olayı sayısıdır."
      ],
      "en": [
        "Desktop transformation in public institutions is not just swapping software; licence independence, long-term support, local language and accessibility, archive compatibility, and staff training must be managed together. Stable Debian-based distributions such as Pardus give internal support teams a predictable base with a familiar Xfce or GNOME desktop and APT repositories.",
        "This pack starts a pilot-to-institution migration with inventory and compliance analysis first, then covers verification steps for document formats, peripherals such as e-signature and fingerprint readers, shared network drives, and printers. The goal is not to move everything at once but to advance in reversible, controlled waves.",
        "In the second phase the focus moves from individual desktops to institutional governance: managing hundreds of machines safely is impossible without an asset inventory, data classification, central authentication, separation of duties, and audit trails. The migration plan must therefore cover LDAP/Active Directory compatibility, SSO, patch management, and central configuration tooling alongside the desktop conversion.",
        "Long-term archiving and accessibility are technical requirements for public bodies as well. Open document standards such as ODF and PDF/A, screen-reader and keyboard-first testing, local language and font settings, and a support model independent of any single vendor must be planned from the outset. Success metrics include help-desk ticket volume, migration time, user satisfaction, and the number of security incidents."
      ]
    },
    "outcomes": {
      "tr": [
        "Lisans maliyetlerini ve tedarikçi bağımlılığını azaltmak",
        "Belge ve arşiv uyumluluğunu koruyarak masaüstlerini dönüştürmek",
        "Yerel destek ekibi için standart, yönetilebilir bir imaj oluşturmak",
        "Merkezi kimlik, yama ve yapılandırma yönetimini tek politika altında toplamak",
        "Erişilebilirlik, çok dillilik ve açık belge standartlarını kurumsal imaja dahil etmek",
        "Tedarikçi bağımsızlığını ölçülebilir destek ve güvenlik göstergeleriyle güvenceye almak"
      ],
      "en": [
        "Reduce licence costs and vendor dependency",
        "Transform desktops while preserving document and archive compatibility",
        "Create a standard, manageable image for the local support team",
        "Unify central identity, patching, and configuration management under one policy",
        "Build accessibility, multilingual support, and open document standards into the institutional image",
        "Secure vendor independence with measurable support and security indicators"
      ]
    },
    "distros": [
      {
        "id": "pardus",
        "reason": {
          "tr": "TÜBİTAK ULAKBİM tarafından geliştirilen, kamu kurumlarında yaygın Pardus; Xfce ve GNOME seçenekleriyle yerel destek ve belge uyumluluğu güçlüdür.",
          "en": "Developed by TÜBİTAK ULAKBİM and widely used in public bodies, Pardus offers Xfce and GNOME options with strong local support and document compatibility."
        }
      },
      {
        "id": "debian",
        "reason": {
          "tr": "On yıla varan güvenlik desteği ve geniş depo ekosistemiyle uzun ömürlü kurumsal masaüstü ve sunucu birleşimi sağlar.",
          "en": "Provides a long-lived institutional desktop and server combination with security support stretching towards a decade and a broad repository ecosystem."
        }
      },
      {
        "id": "rocky",
        "reason": {
          "tr": "RHEL uyumlu uzun destekli taban; kurum içi uygulama sunucuları ve merkezi kimlik yönetimiyle uyumlu bir sunucu tarafı sunar.",
          "en": "An RHEL-compatible long-support base for internal application servers and a server side that fits central identity management."
        }
      },
      {
        "id": "ubuntu",
        "reason": {
          "tr": "Geniş donanım uyumluluğu, LTS desteği ve kurumsal yönetim araçlarıyla pilot birimlerden ölçekli masaüstü filolarına kadar güçlü bir seçenek.",
          "en": "Broad hardware compatibility, LTS support, and enterprise management tooling make it a strong option from pilot units to large desktop fleets."
        }
      },
      {
        "id": "almalinux",
        "reason": {
          "tr": "RHEL uyumlu uzun destek döngüsü ve güvenlik yamalarıyla kimlik, dosya ve iç uygulama sunucularında kararlı bir kurumsal zemin sunar.",
          "en": "Provides a stable enterprise base for identity, file, and internal application servers with an RHEL-compatible long support cycle and security patches."
        }
      },
      {
        "id": "opensuse-leap",
        "reason": {
          "tr": "YaST yapılandırma araçları, uzun destekli sürüm modeli ve merkezi yönetim kolaylığıyla kamu BT ekiplerinin bakım yükünü azaltabilir.",
          "en": "YaST configuration tools, a long-support release model, and central management convenience can reduce the maintenance burden on public IT teams."
        }
      }
    ],
    "apps": [
      {
        "id": "libreoffice",
        "role": {
          "tr": "Yazışma, tablo ve sunumların tamamı için ODF ve Office biçimleriyle uyumlu ofis paketi; kurumsal şablonlarla toplu dağıtılabilir.",
          "en": "Office suite for correspondence, spreadsheets, and presentations with ODF and Office compatibility; deployable with institutional templates."
        }
      },
      {
        "id": "onlyoffice",
        "role": {
          "tr": "Karmaşık Word ve Excel dosyalarında yüksek biçim sadakati gereken birimler için ikincil ofis seçeneği.",
          "en": "A secondary office option for units needing high visual fidelity with complex Word and Excel files."
        }
      },
      {
        "id": "nextcloud",
        "role": {
          "tr": "Kurum içi dosya paylaşımı, sürüm geçmişi ve ortak çalışma alanlarını kendi sunucunuzda barındırmak için.",
          "en": "Self-hosted institutional file sharing, version history, and shared workspaces on your own server."
        }
      },
      {
        "id": "thunderbird",
        "role": {
          "tr": "Kurumsal e-posta, takvim ve adres defteri yönetimi; Exchange benzeri hesaplarla uyumlu masaüstü istemcisi.",
          "en": "Institutional email, calendar, and address book management with a desktop client compatible with Exchange-like accounts."
        }
      },
      {
        "id": "okular",
        "role": {
          "tr": "Resmî yazıları, belgeleri ve taranmış imzalı PDF'leri açıp imza ve ek kontrolü yapmak için hafif görüntüleyici.",
          "en": "Lightweight viewer for official letters, documents, and scanned signed PDFs, with annotation and attachment checks."
        }
      },
      {
        "id": "keepassxc",
        "role": {
          "tr": "Kurumsal parolaları yerel şifreli kasada yönetmek ve yetki devrini kontrollü tutmak için.",
          "en": "Manage institutional passwords in a local encrypted vault and keep privilege handover under control."
        }
      },
      {
        "id": "kde-connect",
        "role": {
          "tr": "Personel telefonlarıyla dosya, bağlantı ve bildirim paylaşımını masaüstüne taşıyarak geçişe alışmayı kolaylaştırır.",
          "en": "Bridges staff phones for file, link, and notification sharing, easing the transition to the desktop."
        }
      },
      {
        "id": "cryptpad",
        "role": {
          "tr": "Belgeleri, tabloları ve görev panolarını uçtan uca şifreli olarak paylaşmayı sağlayan web platformu.",
          "en": "A web platform for sharing documents, spreadsheets, and task boards with end-to-end encryption."
        }
      },
      {
        "id": "element",
        "role": {
          "tr": "Matrix protokolü üzerinde çalışan, uçtan uca şifreli mesajlaşma istemcisi.",
          "en": "An end-to-end encrypted messaging client built on the Matrix protocol."
        }
      },
      {
        "id": "jitsi-meet",
        "role": {
          "tr": "Hesap gerektirmeden görüntülü toplantı yapabileceğiniz açık kaynak Jitsi Meet için masaüstü istemcisi.",
          "en": "Desktop client for Jitsi Meet, the open-source video conferencing service you can join without an account."
        }
      },
      {
        "id": "mattermost-desktop",
        "role": {
          "tr": "Kendi sunucunuzda barındırabileceğiniz açık kaynak ekip mesajlaşma ve iş birliği platformunun masaüstü istemcisi.",
          "en": "Desktop client for the open-source team messaging and collaboration platform you can self-host."
        }
      },
      {
        "id": "pdf-arranger",
        "role": {
          "tr": "PDF sayfalarını sürükleyip bırakarak birleştirme, bölme ve yeniden sıralama aracı.",
          "en": "A drag-and-drop tool for merging, splitting, and reordering PDF pages."
        }
      },
      {
        "id": "tesseract-ocr",
        "role": {
          "tr": "Taranmış belgeleri ve fotoğrafları aranabilir metne dönüştüren OCR motoru.",
          "en": "An optical character recognition engine that turns scanned documents and photos into searchable text."
        }
      },
      {
        "id": "cockpit",
        "role": {
          "tr": "Tarayıcıdan sunucu yönetimi sağlayan; servis, depolama, ağ ve kullanıcıları yönetme paneli.",
          "en": "A browser-based server administration panel for services, storage, networking, and users."
        }
      }
    ],
    "extras": [
      {
        "id": "seafile-client",
        "role": {
          "tr": "Kurum içi dosya sunucusuna eşitleme yapan hafif istemci."
        }
      },
      {
        "id": "caddy",
        "role": {
          "tr": "İç web servisleri için otomatik HTTPS sunan sade ters vekil."
        }
      },
      {
        "id": "ansible",
        "role": {
          "tr": "Yüzlerce masaüstünde yapılandırmayı tekrarlanabilir biçimde dağıtmak için."
        }
      },
      {
        "id": "tailscale",
        "role": {
          "tr": "WireGuard tabanlı özel ağ kurmayı kolaylaştıran istemci; cihazlarınıza nereden olursa olsun erişin.",
          "en": "A WireGuard-based mesh VPN client that makes reaching your devices simple from anywhere."
        }
      },
      {
        "id": "borgbackup",
        "role": {
          "tr": "Veri tekilleştirme ve kimlik doğrulamalı şifreleme sunan yüksek verimli yedekleme programı.",
          "en": "Deduplicating backup program offering strong compression and authenticated encryption."
        }
      },
      {
        "id": "stirling-pdf",
        "role": {
          "tr": "PDF birleştirme, bölme, sıkıştırma ve dönüştürme işlemlerini tarayıcıda yapan kendi sunucunuza kurulabilir araç seti.",
          "en": "A self-hosted browser-based toolkit for merging, splitting, compressing, and converting PDFs."
        }
      }
    ],
    "steps": [
      {
        "title": {
          "tr": "Envanter ve uyum matrisi çıkarın",
          "en": "Build an inventory and compliance matrix"
        },
        "text": {
          "tr": "Birim bazında kullanılan işletim sistemlerini, ofis sürümlerini, yazıcı ve tarayıcıları, e-imza araçlarını ve kritik iş uygulamalarını listeleyin; her kalemi Linux uyumluluğuna göre sınıflandırın.",
          "en": "List operating systems, office versions, printers, scanners, e-signature tools, and critical line-of-business applications by unit; classify each item by Linux compatibility."
        }
      },
      {
        "title": {
          "tr": "Pilot birim ve imaj seçin",
          "en": "Choose a pilot unit and image"
        },
        "text": {
          "tr": "Dokümantasyon yoğun, geri bildirime açık bir birimde Pardus tabanlı standart imaj hazırlayın; masaüstü, yazı tipleri, yazıcı sürücüleri ve tarayıcı politikalarını imaja dahil edin.",
          "en": "Prepare a Pardus-based standard image in a documentation-heavy unit open to feedback; bake the desktop, fonts, printer drivers, and browser policies into the image."
        }
      },
      {
        "title": {
          "tr": "Belge biçimlerini doğrulayın",
          "en": "Validate document formats"
        },
        "text": {
          "tr": "Kurumun şablonlarını, imza bloklarını, makrolu tabloları ve arşivden örnek belgeleri LibreOffice ve OnlyOffice ile açıp dönüştürme testleri yapın; biçim kaybı olan dosyaları belgeleyin.",
          "en": "Open institutional templates, signature blocks, macro spreadsheets, and sample archive files in LibreOffice and OnlyOffice; document any files that lose formatting."
        }
      },
      {
        "title": {
          "tr": "Çevre birimlerini ve kimlik akışını test edin",
          "en": "Test peripherals and identity flows"
        },
        "text": {
          "tr": "Ağ yazıcıları, tarayıcılar, e-imza tokenları, parmak izi okuyucular ve LDAP/Active Directory oturum açma akışını pilot birimde uçtan uca deneyin.",
          "en": "Exercise network printers, scanners, e-signature tokens, fingerprint readers, and LDAP/Active Directory sign-in end to end in the pilot unit."
        }
      },
      {
        "title": {
          "tr": "Eğitim ve destek masası kurun",
          "en": "Set up training and a help desk"
        },
        "text": {
          "tr": "Kısa görev tabanlı eğitimler, klavye kısayolu kartları ve iç destek için bilgi bankası hazırlayın; geçiş sırasında ikinci kademe destek ve geri dönüş imajı hazır beklesin.",
          "en": "Prepare short task-based training, shortcut cards, and an internal knowledge base; keep second-level support and a rollback image ready during migration."
        }
      },
      {
        "title": {
          "tr": "Dalgalar halinde yayın ve ölçün",
          "en": "Roll out in waves and measure"
        },
        "text": {
          "tr": "Pilot sonuçlarını destek bilet sayısı, belge açma başarısı ve kullanıcı memnuniyetiyle değerlendirin; ardından birimleri düşük riskten yükseğe doğru dalgalar halinde geçirin.",
          "en": "Evaluate pilot results by help-desk tickets, document-opening success, and user satisfaction; then migrate units in waves from low to high risk."
        }
      },
      {
        "title": {
          "tr": "Veri sınıflandırma ve saklama kurallarını yazın",
          "en": "Write data classification and retention rules"
        },
        "text": {
          "tr": "Hangi belgenin gizli, hizmete özel veya açık olduğunu; ne kadar süre saklanacağını ve yedeklerden ne zaman silineceğini tanımlayın. Bu kurallar olmadan bulut, yazıcı ve yedek erişimleri güvenli biçimde yapılandırılamaz.",
          "en": "Define which documents are confidential, internal, or public, how long each is retained, and when copies are removed from backups. Without these rules, cloud, printer, and backup access cannot be configured safely."
        }
      },
      {
        "title": {
          "tr": "Kimlik ve tek oturum açma uyumluluğunu doğrulayın",
          "en": "Verify identity and single sign-on compatibility"
        },
        "text": {
          "tr": "LDAP/AD, Kerberos, SSO ve çok faktörlü doğrulamayı test ortamında deneyin; yerel yönetici hesaplarını sınırlandırın ve acil durum erişimini ayrı bir prosedürle koruyun.",
          "en": "Test LDAP/AD, Kerberos, SSO, and multi-factor authentication in a staging environment; limit local administrator accounts and protect break-glass access with a separate procedure."
        }
      },
      {
        "title": {
          "tr": "İmajı otomatik ve tekrarlanabilir üretin",
          "en": "Build the image automatically and reproducibly"
        },
        "text": {
          "tr": "Ansible veya benzeri bir yapılandırma aracıyla masaüstü imajını sürüm kontrolünden üretin; her sürüm için değişiklik günlüğü, imza ve geri dönüş noktası tutun.",
          "en": "Generate the desktop image from version control with Ansible or a similar configuration tool; keep a change log, signature, and rollback point for every release."
        }
      },
      {
        "title": {
          "tr": "Çevrimdışı arşiv ve e-imza akışını sınayın",
          "en": "Exercise the offline archive and e-signature flow"
        },
        "text": {
          "tr": "Uzun süreli saklama için PDF/A dönüşümünü, e-imza kart okuyucularını ve zaman damgası servislerini gerçek belgelerle test edin; doğrulama adımlarını yazılı hale getirin.",
          "en": "Test PDF/A conversion for long-term retention, e-signature card readers, and timestamp services with real documents; document the verification steps."
        }
      },
      {
        "title": {
          "tr": "Olay müdahale ve geri dönüş provası yapın",
          "en": "Rehearse incident response and rollback"
        },
        "text": {
          "tr": "Sıfır gün yaması, fidye yazılımı şüphesi ve donanım arızası senaryolarını masaya yatırın; pilot birimde tam geri dönüşü süre ölçerek prova edin.",
          "en": "Walk through zero-day patching, suspected ransomware, and hardware failure scenarios; rehearse a full rollback in the pilot unit while measuring how long it takes."
        }
      },
      {
        "title": {
          "tr": "Erişilebilirlik ve dil kalite kapısı ekleyin",
          "en": "Add an accessibility and language quality gate"
        },
        "text": {
          "tr": "Ekran okuyucu, yüksek karşıtlık, klavye ile gezinme ve Türkçe karakter/yazı tipi testlerini sürüm kabul ölçütlerine dahil edin; erişilebilirlik hatalarını sürüm engelleyici sayın.",
          "en": "Include screen-reader, high-contrast, keyboard navigation, and Turkish character/font tests in release acceptance criteria; treat accessibility defects as release blockers."
        }
      }
    ],
    "commands": [
      {
        "label": {
          "tr": "Debian / Ubuntu / Pardus",
          "en": "Debian / Ubuntu / Pardus"
        },
        "cmd": "sudo apt update && sudo apt install libreoffice thunderbird keepassxc okular",
        "note": {
          "tr": "Kurumsal depolardan temel ofis ve güvenlik araçlarını kurar.",
          "en": "Installs core office and security tools from official repositories."
        }
      },
      {
        "label": {
          "tr": "Fedora / RHEL",
          "en": "Fedora / RHEL"
        },
        "cmd": "sudo dnf install libreoffice thunderbird keepassxc okular",
        "note": {
          "tr": "Fedora tabanlı kurumlarda DNF ile aynı bileşenleri kurar.",
          "en": "Installs the same components with DNF on Fedora-based institutions."
        }
      },
      {
        "label": {
          "tr": "Flatpak (dağıtımdan bağımsız)",
          "en": "Flatpak (distro-independent)"
        },
        "cmd": "flatpak install flathub org.libreoffice.LibreOffice org.mozilla.Thunderbird org.keepassxc.KeePassXC",
        "note": {
          "tr": "İstemci tarafında hızlı dağıtım ve güncelleme için.",
          "en": "For fast client-side deployment and updates."
        }
      },
      {
        "label": {
          "tr": "CryptPad — Docker",
          "en": "CryptPad — Docker"
        },
        "cmd": "docker run -d -p 3000:3000 --name cryptpad cryptpad/cryptpad",
        "note": {
          "tr": "CryptPad için doğrulanmış kurulum komutu.",
          "en": "Verified install command for CryptPad."
        }
      },
      {
        "label": {
          "tr": "Element — Flatpak",
          "en": "Element — Flatpak"
        },
        "cmd": "flatpak install flathub im.riot.Riot",
        "note": {
          "tr": "Element için doğrulanmış kurulum komutu.",
          "en": "Verified install command for Element."
        }
      },
      {
        "label": {
          "tr": "Jitsi Meet — Flatpak",
          "en": "Jitsi Meet — Flatpak"
        },
        "cmd": "flatpak install flathub org.jitsi.jitsi-meet",
        "note": {
          "tr": "Jitsi Meet için doğrulanmış kurulum komutu.",
          "en": "Verified install command for Jitsi Meet."
        }
      }
    ],
    "checklist": {
      "tr": [
        "Pilot birim ve geri dönüş imajı hazır",
        "Kritik belge şablonları test edildi",
        "Yazıcı, tarayıcı ve e-imza doğrulandı",
        "Yerel destek ve eğitim planı onaylandı",
        "Veri yedekleme ve erişim yetkileri gözden geçirildi",
        "Veri sınıflandırma ve saklama kuralları onaylandı",
        "SSO/MFA ve acil durum yönetici erişimi test edildi",
        "Masaüstü imajı sürüm kontrolünden otomatik üretiliyor",
        "PDF/A arşiv ve e-imza doğrulaması gerçek belgeyle yapıldı",
        "Olay müdahale ve tam geri dönüş provası tamamlandı"
      ],
      "en": [
        "Pilot unit and rollback image ready",
        "Critical document templates tested",
        "Printers, scanners, and e-signature verified",
        "Local support and training plan approved",
        "Backups and access permissions reviewed",
        "Data classification and retention rules approved",
        "SSO/MFA and break-glass administrator access tested",
        "Desktop image is built automatically from version control",
        "PDF/A archive and e-signature verification completed with real documents",
        "Incident response and full rollback rehearsal completed"
      ]
    },
    "pitfalls": {
      "tr": [
        "Tüm kurumu tek haftada geçirmeye çalışmak destek masasını kilitler.",
        "Makrolu ve karmaşık tabloları önceden test etmemek günlük işleri durdurur.",
        "Yerel dil, yazı tipi ve klavye ayarlarını imaja eklememek benimsemeyi zorlaştırır.",
        "E-imza, HSM veya özel donanım sürücülerinin Linux uyumluluğunu son ana bırakmak kritik imza süreçlerini durdurur.",
        "Destek çağrısı ve kullanıcı memnuniyeti ölçülmeden yeni süreçlere geçmek sorunları görünmez kılar.",
        "Erişilebilirlik ve yerel dil gereksinimlerini ihale/satın alma sonrasına bırakmak ek maliyet ve gecikme doğurur."
      ],
      "en": [
        "Trying to migrate the whole institution in one week overwhelms the help desk.",
        "Not testing macro-heavy or complex spreadsheets in advance halts daily work.",
        "Omitting local language, font, and keyboard settings from the image hurts adoption.",
        "Leaving e-signature, HSM, or proprietary device driver compatibility until the last minute can halt critical signing processes.",
        "Moving ahead without measuring help-desk tickets and user satisfaction keeps problems invisible.",
        "Deferring accessibility and local-language requirements until after procurement creates extra cost and delay."
      ]
    },
    "articles": [
      "public-sector-open-source-migration",
      "public-sector-open-source-office-document-management",
      "microsoft-office-to-libreoffice-migration",
      "linux-printer-scanner-office-hardware-guide",
      "linux-backup-and-data-recovery",
      "open-source-office-productivity-guide",
      "linux-automation-bash-systemd-ansible",
      "linux-terminal-guide",
      "privacy-and-security-guide",
      "linux-hardware-drivers-troubleshooting"
    ],
    "categories": [
      "office",
      "privacy",
      "system",
      "networking",
      "virtualization",
      "development"
    ],
    "related": [
      "office",
      "legal",
      "library",
      "healthcare",
      "finance",
      "remote"
    ]
  },
  {
    "id": "office",
    "icon": "briefcase",
    "tone": "amber",
    "group": "public",
    "readMinutes": 108,
    "title": {
      "tr": "Ofis Çalışanları ve İdari Personel",
      "en": "Office Workers & Administrators"
    },
    "subtitle": {
      "tr": "Belge, tablo, e-posta ve günlük iş akışı",
      "en": "Documents, spreadsheets, email, and daily workflows"
    },
    "summary": {
      "tr": "LibreOffice, Thunderbird, Nextcloud ve PDF araçlarıyla günlük ofis işlerini kesintisiz sürdürmek için pratik geçiş paketi.",
      "en": "A practical migration pack for keeping daily office work running with LibreOffice, Thunderbird, Nextcloud, and PDF tools."
    },
    "overview": {
      "tr": [
        "Ofis çalışanı için bilgisayarın değeri açtığı dosya, gönderdiği e-posta ve hazırladığı raporla ölçülür. Bu nedenle geçişin merkezinde belge sadakati, yazıcı ve tarayıcı uyumu, takvim ve e-posta erişimi ile dosya paylaşımı bulunur. LibreOffice çoğu günlük işi karşılarken OnlyOffice karmaşık dosyalarda yedek görevi görür.",
        "Bu paket, mevcut Windows alışkanlıklarını bırakmadan önce yeni araçlarla aynı işleri yapmayı öğrenmeyi, sık kullanılan kısayolları ve şablonları taşımayı, bulut senkronizasyonunu güvenli biçimde kurmayı ve yazdırma/tarama akışını doğrulamayı hedefler. Kurumsal bir politika varsa ilgili BT birimiyle koordine olunmalıdır.",
        "Günlük ofis işinde asıl risk tek bir büyük dosyanın bozulması değil, haftalar içinde biriken küçük sürtünmelerdir: yanlış yerleşen yazı tipleri, çalışmayan bir tarayıcı düğmesi, kaybolan takvim davetleri veya unutulan bir makro. Bu nedenle geçiş, görev listesini tek tek yeşile çeviren bir doğrulama disiplini gerektirir.",
        "İkinci katmanda iş birliği ve belge güvenliği öne çıkar. Ortak şablonlar, sürüm geçmişi, yorum ve değişiklik izleme, parola korumalı PDF'ler ve güvenli dosya paylaşımı kurumsal politikalara uygun biçimde kurgulanmalıdır. E-posta kuralları, takvim paylaşımı ve kişi listeleri taşınırken gizlilik ve yedekleme de birlikte planlanmalıdır."
      ],
      "en": [
        "For an office worker, a computer is measured by the files it opens, the emails it sends, and the reports it produces. So document fidelity, printer and scanner compatibility, calendar and email access, and file sharing sit at the centre of migration. LibreOffice covers most daily work while OnlyOffice serves as a fallback for complex files.",
        "This pack aims to teach the same tasks with new tools before old Windows habits are dropped, carry over frequently used shortcuts and templates, set up cloud sync securely, and verify printing and scanning. Where an institutional policy exists, coordinate with the IT unit.",
        "In everyday office work the real risk is not one large corrupted file but the small frictions that accumulate over weeks: shifted fonts, a scanner button that no longer works, missing calendar invites, or a forgotten macro. The migration therefore needs a verification discipline that turns each task on the list green one by one.",
        "At the second layer, collaboration and document security come forward. Shared templates, version history, comments and tracked changes, password-protected PDFs, and secure file sharing must be designed to match organisational policy. Email rules, calendar sharing, and contact lists should be migrated together with privacy and backup planning."
      ]
    },
    "outcomes": {
      "tr": [
        "Office dosyalarını kayıpsız açmak ve düzenlemek",
        "E-posta, takvim ve ortak dosyalara tek ekrandan erişmek",
        "Yazdırma, tarama ve PDF imzalama işlerini kesintisiz sürdürmek",
        "Ortak şablon, sürüm geçmişi ve yorum akışıyla ekip uyumunu korumak",
        "Tarama, OCR ve PDF imzalama adımlarını masaüstünde kesintisiz sürdürmek",
        "E-posta kuralları, takvim ve kişileri veri kaybı olmadan taşımak"
      ],
      "en": [
        "Open and edit Office files without data loss",
        "Reach email, calendar, and shared files from one interface",
        "Keep printing, scanning, and PDF signing uninterrupted",
        "Preserve team consistency with shared templates, version history, and comments",
        "Keep scanning, OCR, and PDF signing workflows running without interruption",
        "Migrate email rules, calendars, and contacts without data loss"
      ]
    },
    "distros": [
      {
        "id": "linux-mint",
        "reason": {
          "tr": "Cinnamon masaüstü Tanıdık düzeniyle Windows'tan geçen ofis kullanıcılarına en az sürpriz çıkarır; Flatpak ve APT desteği güçlüdür.",
          "en": "Cinnamon offers the most familiar layout for office users coming from Windows, with strong Flatpak and APT support."
        }
      },
      {
        "id": "pardus",
        "reason": {
          "tr": "Türkçe belge ve kamu uygulamalarına yakın yapısı, kararlı paketleri ve yerel desteğiyle idari işler için uygundur.",
          "en": "Well-suited to administrative work with a structure close to Turkish documents and public-sector apps, stable packages, and local support."
        }
      },
      {
        "id": "ubuntu",
        "reason": {
          "tr": "Geniş donanım desteği, uzun destekli LTS sürümleri ve yazıcı sürücüleriyle yaygın ofis çevre birimlerini sorunsuz tanır.",
          "en": "Recognises common office peripherals smoothly thanks to broad hardware support, long-supported LTS releases, and printer drivers."
        }
      },
      {
        "id": "fedora",
        "reason": {
          "tr": "Güncel LibreOffice, yazıcı ve tarayıcı desteği ile modern donanımlı ofislerde uzun ömürlü ve yenilikçi bir masaüstü sunar.",
          "en": "Offers a long-lived, innovative desktop for modern office hardware with current LibreOffice, printer, and scanner support."
        }
      },
      {
        "id": "debian",
        "reason": {
          "tr": "Kararlı depo, düşük bakım yükü ve geniş yazıcı/tarayıcı sürücü kapsamıyla standart ofis iş istasyonları için güvenilir bir taban.",
          "en": "A reliable base for standard office workstations thanks to stable repositories, low maintenance, and broad printer/scanner driver coverage."
        }
      },
      {
        "id": "zorin-os",
        "reason": {
          "tr": "Windows'tan gelen kullanıcılara tanıdık düzen ve hazır ofis araçlarıyla geçişi hızlandırır; düşük öğrenme eğrisi sunar.",
          "en": "Eases the switch for Windows-trained staff with a familiar layout and ready office tools, keeping the learning curve low."
        }
      }
    ],
    "apps": [
      {
        "id": "libreoffice",
        "role": {
          "tr": "Writer, Calc, Impress ve Draw ile rapor, tablo, sunum ve şema hazırlamak için ana ofis paketi.",
          "en": "Primary office suite for reports, spreadsheets, presentations, and diagrams with Writer, Calc, Impress, and Draw."
        }
      },
      {
        "id": "onlyoffice",
        "role": {
          "tr": "Karmaşık Word/Excel/PPTX dosyalarında daha yüksek biçim uyumluluğu gerektiğinde kullanılacak ikinci araç.",
          "en": "Secondary tool when complex Word/Excel/PPTX files need higher formatting compatibility."
        }
      },
      {
        "id": "thunderbird",
        "role": {
          "tr": "E-posta hesaplarını, takvimi ve kişileri tek istemcide toplamak; kurallar ve imzalarla düzenli çalışmak için.",
          "en": "Consolidate email accounts, calendar, and contacts in one client with filters and signatures."
        }
      },
      {
        "id": "nextcloud",
        "role": {
          "tr": "Kurumsal veya kişisel dosyaları eşitlemek, paylaşmak ve sürüm geçmişini tutmak için bulut istemcisi.",
          "en": "Cloud client for syncing, sharing, and versioning institutional or personal files."
        }
      },
      {
        "id": "okular",
        "role": {
          "tr": "PDF belgelerini görüntülemek, not almak, form doldurmak ve imza eklemek için.",
          "en": "View PDFs, annotate, fill forms, and add signatures."
        }
      },
      {
        "id": "pdf-arranger",
        "role": {
          "tr": "Sayfa birleştirme, bölme, sıralama ve döndürme gibi günlük PDF düzenlemeleri için.",
          "en": "Everyday PDF editing such as merging, splitting, reordering, and rotating pages."
        }
      },
      {
        "id": "flameshot",
        "role": {
          "tr": "Hata bildirimi, ekran görüntüsü ve hızlı paylaşım için ekran yakalama aracı.",
          "en": "Screenshot tool for bug reports, captures, and quick sharing."
        }
      },
      {
        "id": "kde-connect",
        "role": {
          "tr": "Telefonla dosya gönderme, panoyu paylaşma ve bildirimleri masaüstünde görme kolaylığı.",
          "en": "Send files to a phone, share the clipboard, and see notifications on the desktop."
        }
      },
      {
        "id": "collabora-online",
        "role": {
          "tr": "Tarayıcıdan ortak belge düzenlemeye olanak tanıyan LibreOffice tabanlı çevrimiçi ofis paketi.",
          "en": "A LibreOffice-based online office suite that enables collaborative document editing in the browser."
        }
      },
      {
        "id": "ocrmypdf",
        "role": {
          "tr": "Taranmış PDF dosyalarına aranabilir metin katmanı ekleyen komut satırı aracı.",
          "en": "A command-line tool that adds a searchable text layer to scanned PDF files."
        }
      },
      {
        "id": "stirling-pdf",
        "role": {
          "tr": "PDF birleştirme, bölme, sıkıştırma ve dönüştürme işlemlerini tarayıcıda yapan kendi sunucunuza kurulabilir araç seti.",
          "en": "A self-hosted browser-based toolkit for merging, splitting, compressing, and converting PDFs."
        }
      },
      {
        "id": "taskwarrior",
        "role": {
          "tr": "Uçbirimde görevleri etiket, öncelik ve bağımlılıklarla yönetmek için güçlü araç.",
          "en": "A powerful command-line task manager with tags, priorities, dependencies, and custom reports."
        }
      },
      {
        "id": "gnome-calendar",
        "role": {
          "tr": "GNOME masaüstü için sade ve yerel takvimlerle senkron çalışan takvim uygulaması.",
          "en": "A clean GNOME calendar application that syncs with local and online calendars."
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
        "id": "gedit",
        "role": {
          "tr": "GNOME masaüstünün sade, çok sekmeli ve eklentilerle genişleyen metin düzenleyicisi.",
          "en": "The GNOME desktop's simple, tabbed text editor, extensible through plugins."
        }
      },
      {
        "id": "qpdf",
        "role": {
          "tr": "PDF dosyalarını birleştirmek, şifrelemek ve yapısal olarak dönüştürmek için komut satırı aracı.",
          "en": "A command-line tool for structurally transforming, merging, splitting, and encrypting PDF files."
        }
      }
    ],
    "extras": [
      {
        "id": "localsend",
        "role": {
          "tr": "Aynı ağdaki cihazlarla hızlı, şifreli dosya aktarımı."
        }
      },
      {
        "id": "cryptpad",
        "role": {
          "tr": "Hassas not ve belgeler için uçtan uca şifreli ortak çalışma."
        }
      },
      {
        "id": "super-productivity",
        "role": {
          "tr": "Görev, zaman takibi ve odaklanma için hafif üretkenlik aracı."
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
        "id": "veracrypt",
        "role": {
          "tr": "Şifreli sanal disk kasaları oluşturmak ve USB/disk sürücülerini korumak için şifreleme aracı.",
          "en": "Free disk encryption utility for creating encrypted virtual volumes or securing drives."
        }
      },
      {
        "id": "restic",
        "role": {
          "tr": "Şifreli, tekilleştirmeli ve artımlı yedekler oluşturan hızlı yedekleme aracı.",
          "en": "A fast, secure backup program with encryption, deduplication, and incremental snapshots."
        }
      }
    ],
    "steps": [
      {
        "title": {
          "tr": "Sık kullandığınız 20 işi listeyin",
          "en": "List the 20 tasks you do most"
        },
        "text": {
          "tr": "Belge açma, tablo formülü, sunum, yazdırma, tarama, PDF birleştirme ve e-posta kuralları gibi günlük işlerinizi yazın; her birinin LibreOffice veya alternatif araçlarla karşılığını deneyin.",
          "en": "Write down daily tasks such as opening documents, spreadsheet formulas, presentations, printing, scanning, PDF merging, and email rules; test each equivalent in LibreOffice or an alternative."
        }
      },
      {
        "title": {
          "tr": "Dosyaları yedekleyip dönüştürme testi yapın",
          "en": "Back up files and test conversions"
        },
        "text": {
          "tr": "Kritik dosyaların bir kopyasını alın; eski .doc, .xls ve makrolu şablonları açıp ODF veya Office biçiminde kaydederek biçim ve formül kaybını kontrol edin.",
          "en": "Copy critical files; open legacy .doc, .xls, and macro templates and save them as ODF or Office formats to check for formatting and formula loss."
        }
      },
      {
        "title": {
          "tr": "E-posta ve takvimi bağlayın",
          "en": "Connect email and calendar"
        },
        "text": {
          "tr": "Thunderbird'de IMAP veya kurumsal hesap ayarlarını yapın, imza ve kuralları taşıyın; takvim ve kişilerin senkronize olduğunu doğrulayın.",
          "en": "Configure IMAP or institutional accounts in Thunderbird, carry over signatures and filters, and verify calendar and contact sync."
        }
      },
      {
        "title": {
          "tr": "Yazıcı ve tarayıcıyı kurun",
          "en": "Set up printer and scanner"
        },
        "text": {
          "tr": "Ağ yazıcısını IPP Everywhere veya üretici sürücüsüyle ekleyin, tarayıcıyı SANE üzerinden test edin; taranan belgeleri PDF olarak kaydedin.",
          "en": "Add the network printer via IPP Everywhere or vendor driver, test the scanner through SANE, and save scanned documents as PDF."
        }
      },
      {
        "title": {
          "tr": "Ortak dosya erişimini doğrulayın",
          "en": "Verify shared file access"
        },
        "text": {
          "tr": "Kurumsal ağ sürücüsüne veya Nextcloud hesabına bağlanın, yetkileri kontrol edin ve çevrimdışı erişim gerekip gerekmediğine karar verin.",
          "en": "Connect to the institutional network drive or Nextcloud account, check permissions, and decide whether offline access is needed."
        }
      },
      {
        "title": {
          "tr": "Kısayol kartı ve alışma süresi tanıyın",
          "en": "Make a shortcut card and allow adjustment time"
        },
        "text": {
          "tr": "Sık kullanılan kısayolları bir karta yazın, ilk hafta boyunca eski makinenizi geri dönüş için açık tutun ve sorun çıkaran dosyaları not edin.",
          "en": "Write common shortcuts on a card, keep the old machine available for rollback during the first week, and note any files that cause problems."
        }
      },
      {
        "title": {
          "tr": "Yazı tipleri ve şablonları eşitleyin",
          "en": "Match fonts and templates"
        },
        "text": {
          "tr": "Kurumun kullandığı tüm yazı tiplerini lisanslarıyla birlikte kurun; sık kullanılan Word/Excel/PowerPoint şablonlarını LibreOffice biçimine uyarlayıp ilk sayfa görünümünü karşılaştırın.",
          "en": "Install every font the organisation uses together with its licence; adapt frequently used Word/Excel/PowerPoint templates for LibreOffice and compare the first-page rendering."
        }
      },
      {
        "title": {
          "tr": "Belge sürümleme ve ortak düzenlemeyi kurun",
          "en": "Set up document versioning and co-editing"
        },
        "text": {
          "tr": "Nextcloud veya Collabora üzerinden sürüm geçmişi, yorum ve değişiklik izlemeyi test edin; ortak klasörlerde kimin düzenleyip kimin yalnızca okuyacağını netleştirin.",
          "en": "Test version history, comments, and tracked changes through Nextcloud or Collabora; define clearly who can edit and who can only read each shared folder."
        }
      },
      {
        "title": {
          "tr": "Taranmış belge ve OCR hattını doğrulayın",
          "en": "Verify the scanned document and OCR pipeline"
        },
        "text": {
          "tr": "Taranan belgeyi PDF/A olarak arşivleyin, OCR katmanını Türkçe ve İngilizce için deneyin; aranabilir PDF çıktısını ve dosya adlandırma kuralını standartlaştırın.",
          "en": "Archive scanned documents as PDF/A, test the OCR layer in Turkish and English, and standardise searchable PDF output and file naming rules."
        }
      },
      {
        "title": {
          "tr": "E-posta kuralları ve takvimi taşıyın",
          "en": "Migrate email rules and calendar"
        },
        "text": {
          "tr": "Thunderbird'de filtreleri, imzaları, takvim aboneliklerini ve kişi gruplarını içe aktarın; toplantı davetlerinin karşı tarafla uyumlu gittiğini test edin.",
          "en": "Import filters, signatures, calendar subscriptions, and contact groups into Thunderbird; verify that meeting invitations interoperate with external attendees."
        }
      },
      {
        "title": {
          "tr": "Yazıcı, tarayıcı ve ağ klasörünü birlikte test edin",
          "en": "Test printer, scanner, and network share together"
        },
        "text": {
          "tr": "Ağ yazıcısında tarama, kopyalama ve çift taraflı baskıyı; tarayıcıda birden fazla sayfa ve PDF birleştirmeyi; ortak ağ sürücüsünde okuma/yazma izinlerini aynı oturumda doğrulayın.",
          "en": "In one session, verify scanning, copying, and duplex printing on the network printer, multi-page PDF scanning, and read/write permissions on the shared network drive."
        }
      },
      {
        "title": {
          "tr": "Makro ve e-posta güvenliğini sıkılaştırın",
          "en": "Tighten macro and email security"
        },
        "text": {
          "tr": "Güvenilmeyen belgelerde makroları varsayılan olarak devre dışı bırakın, e-posta eklerini tarayın ve şüpheli dosyalar için karantina adımını yazılı hale getirin; kritik belgelerin çevrimdışı yedeğini alın.",
          "en": "Disable macros by default in untrusted documents, scan email attachments, document the quarantine step for suspicious files, and keep offline backups of critical documents."
        }
      }
    ],
    "commands": [
      {
        "label": {
          "tr": "Debian / Ubuntu / Mint",
          "en": "Debian / Ubuntu / Mint"
        },
        "cmd": "sudo apt install libreoffice thunderbird okular flameshot",
        "note": {
          "tr": "Temel ofis, e-posta, PDF ve ekran görüntüsü araçları.",
          "en": "Core office, email, PDF, and screenshot tools."
        }
      },
      {
        "label": {
          "tr": "Flatpak",
          "en": "Flatpak"
        },
        "cmd": "flatpak install flathub org.onlyoffice.desktopeditors com.nextcloud.desktopclient.nextcloud org.kde.kdeconnect",
        "note": {
          "tr": "OnlyOffice, Nextcloud ve KDE Connect kurulumu.",
          "en": "Installs OnlyOffice, Nextcloud, and KDE Connect."
        }
      },
      {
        "label": {
          "tr": "Fedora",
          "en": "Fedora"
        },
        "cmd": "sudo dnf install libreoffice thunderbird okular flameshot",
        "note": {
          "tr": "Fedora masaüstlerinde ofis paketi.",
          "en": "Office suite on Fedora desktops."
        }
      },
      {
        "label": {
          "tr": "Collabora Online — Docker",
          "en": "Collabora Online — Docker"
        },
        "cmd": "docker run -d -p 9980:9980 --name collabora collabora/code",
        "note": {
          "tr": "Collabora Online için doğrulanmış kurulum komutu.",
          "en": "Verified install command for Collabora Online."
        }
      },
      {
        "label": {
          "tr": "OCRmyPDF — APT (Debian/Ubuntu)",
          "en": "OCRmyPDF — APT (Debian/Ubuntu)"
        },
        "cmd": "sudo apt install ocrmypdf",
        "note": {
          "tr": "OCRmyPDF için doğrulanmış kurulum komutu.",
          "en": "Verified install command for OCRmyPDF."
        }
      },
      {
        "label": {
          "tr": "Stirling PDF — Docker",
          "en": "Stirling PDF — Docker"
        },
        "cmd": "docker run -d --name stirling-pdf -p 8080:8080 stirlingtools/stirling-pdf:latest",
        "note": {
          "tr": "Stirling PDF için doğrulanmış kurulum komutu.",
          "en": "Verified install command for Stirling PDF."
        }
      }
    ],
    "checklist": {
      "tr": [
        "Kritik dosyaların yedeği alındı",
        "E-posta ve takvim senkronu doğrulandı",
        "Yazıcı ve tarayıcı test edildi",
        "Sık kullanılan kısayollar not edildi",
        "PDF düzenleme aracı kuruldu",
        "Kurumsal yazı tipleri ve şablonlar birebir doğrulandı",
        "Belge sürüm geçmişi ve ortak düzenleme test edildi",
        "Türkçe/İngilizce OCR ve PDF/A arşivleme çalışıyor",
        "E-posta filtreleri, imzalar ve takvim davetleri taşındı",
        "Makro güvenliği ve çevrimdışı belge yedeği tamamlandı"
      ],
      "en": [
        "Critical files backed up",
        "Email and calendar sync verified",
        "Printer and scanner tested",
        "Common shortcuts written down",
        "PDF editor installed",
        "Organisational fonts and templates verified pixel for pixel",
        "Document version history and co-editing tested",
        "Turkish/English OCR and PDF/A archiving working",
        "Email filters, signatures, and calendar invitations migrated",
        "Macro security and offline document backup completed"
      ]
    },
    "pitfalls": {
      "tr": [
        "İlk gün tüm eski araçları silmek geri dönüşü zorlaştırır.",
        "Yazı tiplerini taşımamak sunum ve belgelerde sayfa kaymasına yol açar.",
        "Kurumsal e-posta kurallarını yedeklemeden hesap değiştirmek iş akışını bozar.",
        "Parola ve lisans anahtarlarını sohbet veya e-posta üzerinden paylaşmak ofis hesaplarını riske atar.",
        "Makro veya ActiveX'e bağımlı eski Excel dosyalarını önceden dönüştürmemek ay sonu raporlarını kilitleyebilir.",
        "E-posta kurallarını ve takvim paylaşımlarını test etmeden geçmek toplantı ve onay akışlarını bozar."
      ],
      "en": [
        "Removing all old tools on day one makes rollback harder.",
        "Not carrying fonts over causes page shifts in presentations and documents.",
        "Changing email accounts without backing up institutional rules breaks workflows.",
        "Sharing passwords and licence keys over chat or email puts office accounts at risk.",
        "Failing to convert legacy Excel files that depend on macros or ActiveX can lock month-end reports.",
        "Switching without testing email rules and calendar sharing breaks meeting and approval workflows."
      ]
    },
    "articles": [
      "open-source-office-productivity-guide",
      "microsoft-office-to-libreoffice-migration",
      "linux-printer-scanner-office-hardware-guide",
      "linux-post-install-first-10-steps",
      "self-hosted-cloud-photos-nextcloud-immich",
      "linux-backup-and-data-recovery",
      "privacy-and-security-guide",
      "open-source-communication-community-tools",
      "linux-hardware-drivers-troubleshooting",
      "linux-terminal-guide"
    ],
    "categories": [
      "office",
      "internet",
      "system",
      "privacy",
      "desktop",
      "multimedia"
    ],
    "related": [
      "government",
      "smallbusiness",
      "students",
      "finance",
      "remote",
      "legal"
    ]
  },
  {
    "id": "educators",
    "icon": "graduation-cap",
    "tone": "teal",
    "group": "public",
    "readMinutes": 112,
    "title": {
      "tr": "Öğretmenler ve Eğitimciler",
      "en": "Teachers & Educators"
    },
    "subtitle": {
      "tr": "Sınıf araçları, etkileşimli tahta ve ders materyali üretimi",
      "en": "Classroom tools, interactive boards, and lesson material creation"
    },
    "summary": {
      "tr": "Etkileşimli tahta, sınav ve alıştırma araçları, sunum ve materyal üretimi için açık kaynak sınıf paketi.",
      "en": "An open-source classroom pack for interactive boards, quizzes and exercises, presentations, and material creation."
    },
    "overview": {
      "tr": [
        "Öğretmenlerin dijital ihtiyaçları sınıf yönetimi, içerik üretimi, ölçme değerlendirme ve öğrenci erişilebilirliği etrafında yoğunlaşır. Etkileşimli tahtaların kalibrasyon ve dokunmatik sürücüleri, yazıcı ve projeksiyon cihazları, ders materyallerinin paylaşımı ve sınav güvenliği bu geçişte ayrı ayrı test edilmelidir.",
        "Bu paket, öğretmenin kendi bilgisayarında ders sunumu, çalışma kağıdı, etkileşimli alıştırma ve sınav hazırlamasını; laboratuvarda ise öğrencilere güvenli ve ortak hesaplarla erişim verilmesini hedefler. Okulun ağ politika ve filtreleme kuralları ile uyumlu hareket etmek için BT sorumlusuyla birlikte plan yapın.",
        "Sınıf içi teknoloji kullanımı yalnızca ders sunumuyla sınırlı değildir; ölçme değerlendirme, ödev toplama, veli iletişimi, özel gereksinimli öğrenciler için uyarlanmış materyaller ve okul ağındaki içerik filtreleri de aynı ekosistemin parçasıdır. Bu nedenle öğretmenin kendi bilgisayarındaki araç seçimi kadar laboratuvar ve sınıf politikaları da uyumlu olmalıdır.",
        "İkinci katmanda ders materyallerinin kalıcılığı ve paylaşımı öne çıkar. Açık lisanslı içerikler, çevrimdışı kütüphaneler, düşük bant genişliğinde çalışan kaynaklar ve yedeklenmiş sürüm arşivi; internet kesildiğinde veya dönem sonunda dersin aksamamasını sağlar. Öğrenci verileri işlenirken KVKK/GDPR ilkelerine uygun asgari veri toplama ilkesi benimsenmelidir."
      ],
      "en": [
        "Teachers' digital needs centre on classroom management, content creation, assessment, and student accessibility. Interactive board calibration and touch drivers, printers and projectors, lesson material sharing, and exam security must each be tested during migration.",
        "This pack aims to let a teacher prepare lesson presentations, worksheets, interactive exercises, and exams on their own machine, while giving pupils safe shared access in the lab. Plan with the IT lead so the migration respects the school's network and filtering policies.",
        "Classroom technology is not limited to lesson slides: assessment, homework collection, parent communication, adapted materials for learners with special needs, and school network filtering are all part of the same ecosystem. The tools on a teacher's own machine must therefore align with lab and classroom policies as well.",
        "At the second layer, durability and sharing of lesson materials come to the fore. Openly licensed content, offline libraries, resources that work on low bandwidth, and a backed-up version archive keep lessons running when the internet drops or the term ends. When handling pupil data, apply data-minimisation principles consistent with GDPR and local privacy law."
      ]
    },
    "outcomes": {
      "tr": [
        "Ders sunumu ve çalışma kağıtlarını özgür araçlarla üretmek",
        "Etkileşimli tahta ve projeksiyonu sorunsuz kullanmak",
        "Öğrenciler için erişilebilir, güvenli sınıf araçları kurmak",
        "Ders materyallerini çevrimdışı da erişilebilir ve yedekli tutmak",
        "Öğrenci hesaplarını, verilerini ve sınav güvenliğini okul politikasına uygun yönetmek",
        "Özel gereksinimli öğrenciler için erişilebilir materyal ve araçlar hazırlamak"
      ],
      "en": [
        "Create lesson slides and worksheets with free tools",
        "Use interactive boards and projectors without friction",
        "Set up accessible, safe classroom tools for pupils",
        "Keep lesson materials accessible offline and protected by backups",
        "Manage pupil accounts, data, and exam integrity in line with school policy",
        "Prepare accessible materials and tools for learners with special needs"
      ]
    },
    "distros": [
      {
        "id": "pardus",
        "reason": {
          "tr": "Okullarda yaygın kullanımı, Türkçe desteği ve etkileşimli tahta entegrasyonuyla sınıf ortamına hazır bir seçenek.",
          "en": "Ready for classrooms with widespread school use, Turkish support, and interactive board integration."
        }
      },
      {
        "id": "ubuntu",
        "reason": {
          "tr": "Geniş donanım desteği ve uzun ömürlü LTS sürümleriyle okul laboratuvarlarında kolay bakım sağlar.",
          "en": "Simplifies maintenance in school labs with broad hardware support and long-lived LTS releases."
        }
      },
      {
        "id": "linux-mint",
        "reason": {
          "tr": "Tanıdık masaüstü ve hafif kaynak kullanımıyla eski öğretmen bilgisayarlarında akıcı çalışır.",
          "en": "Runs smoothly on older teacher computers with a familiar desktop and light resource use."
        }
      },
      {
        "id": "fedora",
        "reason": {
          "tr": "Güncel eğitim araçları, güçlü donanım desteği ve düzenli güvenlik yamalarıyla modern sınıf bilgisayarlarına uygun.",
          "en": "Fits modern classroom computers with current educational tools, strong hardware support, and regular security updates."
        }
      },
      {
        "id": "debian",
        "reason": {
          "tr": "Düşük bakım gereksinimi ve uzun destek süresiyle okul laboratuvarlarında yıllarca aynı imajı güvenle çalıştırır.",
          "en": "Runs the same lab image reliably for years with minimal maintenance and long support."
        }
      },
      {
        "id": "xubuntu",
        "reason": {
          "tr": "Hafif Xfce masaüstü ve Ubuntu depolarıyla eski okul bilgisayarlarında akıcı bir sınıf deneyimi sunar.",
          "en": "Delivers a responsive classroom experience on older school computers with the lightweight Xfce desktop and Ubuntu repositories."
        }
      }
    ],
    "apps": [
      {
        "id": "libreoffice",
        "role": {
          "tr": "Ders sunumları, çalışma kağıtları, tablolar ve sınav belgeleri için temel paket.",
          "en": "Core suite for lesson slides, worksheets, spreadsheets, and exam papers."
        }
      },
      {
        "id": "gcompris-qt",
        "role": {
          "tr": "Okul öncesi ve ilköğretim için etkinliklerle dolu eğlenceli öğrenme paketi.",
          "en": "Playful learning suite packed with activities for early and primary education."
        }
      },
      {
        "id": "openboard",
        "role": {
          "tr": "Etkileşimli tahtada ders anlatmak, çizim yapmak ve not almak için beyaz tahta uygulaması.",
          "en": "Whiteboard app for teaching, drawing, and annotating on interactive boards."
        }
      },
      {
        "id": "anki",
        "role": {
          "tr": "Aralıklı tekrar yöntemiyle kelime, formül ve konu kartları oluşturmak için.",
          "en": "Spaced repetition cards for vocabulary, formulas, and topic revision."
        }
      },
      {
        "id": "xournalpp",
        "role": {
          "tr": "PDF ders notları üzerine el yazısıyla açıklama ve ödev düzeltme yapmak için.",
          "en": "Annotate PDF lesson notes by hand and mark assignments."
        }
      },
      {
        "id": "scratch",
        "role": {
          "tr": "Kodlama ve algoritma düşüncesini görsel bloklarla öğretmek için.",
          "en": "Teach coding and computational thinking with visual blocks."
        }
      },
      {
        "id": "calibre",
        "role": {
          "tr": "Ders kitaplarını ve açık kaynak e-kitap arşivini düzenlemek, biçim dönüştürmek için.",
          "en": "Organise textbooks and open e-book archives and convert formats."
        }
      },
      {
        "id": "obs-studio",
        "role": {
          "tr": "Ders kaydı, ekran paylaşımı ve çevrimiçi ders yayını için.",
          "en": "Record lessons, share screens, and stream online classes."
        }
      },
      {
        "id": "klavaro",
        "role": {
          "tr": "On parmak yazma hızını Türkçe ve diğer klavye düzenleriyle geliştiren eğitim uygulaması.",
          "en": "A typing tutor that improves touch-typing speed with Turkish and many other keyboard layouts."
        }
      },
      {
        "id": "ktouch",
        "role": {
          "tr": "Klavye kullanımını adım adım öğreten yazma alıştırmaları sunan uygulama.",
          "en": "A typing tutor that teaches keyboarding step by step with guided exercises."
        }
      },
      {
        "id": "tuxtype",
        "role": {
          "tr": "Çocuklara klavye kullanımını oyunlarla öğreten eğlenceli yazma oyunu.",
          "en": "A fun typing game that teaches keyboarding to children through games."
        }
      },
      {
        "id": "klettres",
        "role": {
          "tr": "Abece Öğreticisi",
          "en": "Learn The Alphabet"
        }
      },
      {
        "id": "kgeography",
        "role": {
          "tr": "Ülke, başkent, bayrak ve bölge bilgilerini interaktif haritalarla öğreten coğrafya aracı.",
          "en": "A geography tool that teaches countries, capitals, flags, and regions with interactive maps."
        }
      },
      {
        "id": "kalzium",
        "role": {
          "tr": "Elementlerin periyodik tablosu",
          "en": "Periodic Table of Elements"
        }
      },
      {
        "id": "kstars",
        "role": {
          "tr": "Gözlemevi denetimi ve yüz binlerce cisim veritabanıyla KDE'nin astronomi stüdyosu.",
          "en": "KDE's astronomy application with a large object catalogue, sky map, and observatory control."
        }
      },
      {
        "id": "goldendict",
        "role": {
          "tr": "Çok sayıda sözlük biçimini destekleyen, hızlı ve özelleştirilebilir sözlük okuyucu.",
          "en": "A feature-rich dictionary lookup program supporting many dictionary formats and online sources."
        }
      }
    ],
    "extras": [
      {
        "id": "tuxpaint",
        "role": {
          "tr": "Küçük yaş grupları için yaratıcı resim ve boyama etkinlikleri."
        }
      },
      {
        "id": "kiwix",
        "role": {
          "tr": "İnternetsiz sınıflarda çevrimdışı ansiklopedi ve kaynak erişimi."
        }
      },
      {
        "id": "stellarium",
        "role": {
          "tr": "Fen bilimleri derslerinde gökyüzünü canlandırmak için."
        }
      },
      {
        "id": "joplin",
        "role": {
          "tr": "Markdown tabanlı notları uçtan uca şifreli eşitlemeyle cihazlar arasında tutan not uygulaması.",
          "en": "A Markdown note-taking app that syncs end-to-end encrypted notes across devices."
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
        "id": "timeshift",
        "role": {
          "tr": "Sistem dosyalarının anlık görüntülerini alarak olası sorunlarda sistemi geri döndüren yedekleme aracı.",
          "en": "System restore utility creating incremental filesystem snapshots via rsync or BTRFS."
        }
      }
    ],
    "steps": [
      {
        "title": {
          "tr": "Sınıf donanımını envanterleyin",
          "en": "Inventory classroom hardware"
        },
        "text": {
          "tr": "Etkileşimli tahta modeli, projeksiyon, yazıcı, belge kamerası ve ses sistemi gibi cihazların Linux sürücü durumunu not edin; desteklenmeyenler için alternatif bağlantı yöntemleri belirleyin.",
          "en": "Note the Linux driver status of interactive board models, projectors, printers, document cameras, and audio systems; identify alternative connection methods for unsupported devices."
        }
      },
      {
        "title": {
          "tr": "Ders materyallerini dönüştürün",
          "en": "Convert lesson materials"
        },
        "text": {
          "tr": "PowerPoint sunumlarını ve PDF çalışma kağıtlarını LibreOffice veya PDF araçlarıyla açıp animasyon, ses ve yazı tipi kaybını kontrol edin; gerekli yazı tiplerini yükleyin.",
          "en": "Open PowerPoint slides and PDF worksheets with LibreOffice or PDF tools and check for lost animations, audio, and fonts; install missing fonts."
        }
      },
      {
        "title": {
          "tr": "Etkileşimli tahtayı kalibre edin",
          "en": "Calibrate the interactive board"
        },
        "text": {
          "tr": "Tahtanın dokunmatik ve kalem desteğini OpenBoard üzerinde test edin; ekran yansıtma ve çoklu monitör düzenini sınıf düzenine göre ayarlayın.",
          "en": "Test touch and pen support in OpenBoard and adjust display mirroring and multi-monitor layout to the classroom setup."
        }
      },
      {
        "title": {
          "tr": "Öğrenci lab oturumlarını planlayın",
          "en": "Plan pupil lab sessions"
        },
        "text": {
          "tr": "Laboratuvarda ortak kullanıcı yerine ayrı öğrenci hesapları veya geçici profiller kullanın; ebeveyn izni ve filtreleme politikalarını okul yönetimiyle netleştirin.",
          "en": "Prefer individual pupil accounts or temporary profiles over shared logins in the lab; clarify parental consent and filtering policies with school management."
        }
      },
      {
        "title": {
          "tr": "Ders akışını prova edin",
          "en": "Rehearse the lesson flow"
        },
        "text": {
          "tr": "Bir ders saatini yeni araçlarla baştan sona prova edin: sunumu açın, tahtada çizin, çalışma kağıdını dağıtın ve ödev toplama yöntemini deneyin.",
          "en": "Rehearse one full lesson with the new tools: open slides, draw on the board, distribute the worksheet, and test homework collection."
        }
      },
      {
        "title": {
          "tr": "Yedek ve geri dönüş hazırlığı yapın",
          "en": "Prepare backup and rollback"
        },
        "text": {
          "tr": "Ders materyallerini Nextcloud veya harici diske yedekleyin; sınav haftaları gibi kritik dönemlerde geçiş yapmaktan kaçının.",
          "en": "Back up lesson materials to Nextcloud or an external drive and avoid migrating during critical periods such as exam weeks."
        }
      },
      {
        "title": {
          "tr": "Öğrenci erişilebilirlik gereksinimlerini belirleyin",
          "en": "Identify pupil accessibility needs"
        },
        "text": {
          "tr": "Görme, işitme, motor ve öğrenme güçlüğü olan öğrenciler için ekran okuyucu, büyük yazı, altyazı ve klavye kısayollarını test edin; hangi aracın hangi sınıfta kullanılacağını yazın.",
          "en": "Test screen readers, large text, captions, and keyboard shortcuts for pupils with visual, hearing, motor, and learning difficulties; record which tool will be used in which class."
        }
      },
      {
        "title": {
          "tr": "Çevrimdışı kaynak kütüphanesi hazırlayın",
          "en": "Prepare an offline resource library"
        },
        "text": {
          "tr": "Kiwix ve yerel PDF/e-kitap arşiviyle internet olmadan açılan ders kaynakları oluşturun; içerik lisanslarını ve güncelleme sorumlusunu belirleyin.",
          "en": "Build lesson resources that open without internet using Kiwix and a local PDF/e-book archive; record content licences and who is responsible for updates."
        }
      },
      {
        "title": {
          "tr": "Öğrenci hesapları ve veri korumasını yapılandırın",
          "en": "Configure pupil accounts and data protection"
        },
        "text": {
          "tr": "Her öğrenciye ayrı hesap açın, gereksiz kişisel veri toplamayın, paylaşılan klasörlerde yazma izinlerini sınırlayın ve dönem sonunda arşivleme/silme planını belirleyin.",
          "en": "Create a separate account for each pupil, avoid collecting unnecessary personal data, restrict write access on shared folders, and define an end-of-term archive and deletion plan."
        }
      },
      {
        "title": {
          "tr": "Sınav ve ödev akışını güvenli hale getirin",
          "en": "Secure the exam and homework workflow"
        },
        "text": {
          "tr": "Çevrimdışı sınav kullanılacaksa tarayıcı kısıtlarını ve geri yükleme adımlarını test edin; ödev tesliminde dosya biçimi, adlandırma ve son teslim saati kurallarını netleştirin.",
          "en": "If offline exams will be used, test browser restrictions and restore steps; clarify file format, naming, and deadline rules for homework submission."
        }
      },
      {
        "title": {
          "tr": "Projeksiyon, ses ve ekran kaydını kontrol edin",
          "en": "Check projection, audio, and screen recording"
        },
        "text": {
          "tr": "HDMI/VGA projeksiyon, hoparlör ve mikrofon seviyelerini, ekran kaydı izinlerini sınıf ortamında deneyin; ders kaydı alınacaksa veli/öğrenci bilgilendirmesini hazırlayın.",
          "en": "Test HDMI/VGA projection, speaker and microphone levels, and screen-recording permissions in the classroom; if lessons will be recorded, prepare the parent/pupil notice."
        }
      },
      {
        "title": {
          "tr": "Ders arşivini sürümleyip yedekleyin",
          "en": "Version and back up the lesson archive"
        },
        "text": {
          "tr": "Materyalleri ders/dönem klasörlerinde tutun, her büyük değişiklikte kopya alın ve harici disk ya da okul sunucusuna düzenli yedek gönderin; geri yükleme adımını bir kez prova edin.",
          "en": "Store materials in lesson/term folders, copy them at each major change, and send regular backups to an external disk or school server; rehearse the restore step once."
        }
      }
    ],
    "commands": [
      {
        "label": {
          "tr": "Pardus / Ubuntu",
          "en": "Pardus / Ubuntu"
        },
        "cmd": "sudo apt install libreoffice gcompris-qt xournalpp calibre",
        "note": {
          "tr": "Sınıf ve ders materyali araçlarını kurar.",
          "en": "Installs classroom and lesson material tools."
        }
      },
      {
        "label": {
          "tr": "Flatpak",
          "en": "Flatpak"
        },
        "cmd": "flatpak install flathub net.ankiweb.Anki org.scribus.Scribus",
        "note": {
          "tr": "Anki ve Scribus'u dağıtımdan bağımsız kurar.",
          "en": "Installs Anki and Scribus independently of the distribution."
        }
      },
      {
        "label": {
          "tr": "Fedora",
          "en": "Fedora"
        },
        "cmd": "sudo dnf install libreoffice gcompris-qt xournalpp calibre",
        "note": {
          "tr": "Fedora sınıf bilgisayarları için.",
          "en": "For Fedora classroom computers."
        }
      },
      {
        "label": {
          "tr": "Klavaro — APT (Debian/Ubuntu)",
          "en": "Klavaro — APT (Debian/Ubuntu)"
        },
        "cmd": "sudo apt install klavaro",
        "note": {
          "tr": "Klavaro için doğrulanmış kurulum komutu.",
          "en": "Verified install command for Klavaro."
        }
      },
      {
        "label": {
          "tr": "KTouch — APT (Debian/Ubuntu)",
          "en": "KTouch — APT (Debian/Ubuntu)"
        },
        "cmd": "sudo apt install ktouch",
        "note": {
          "tr": "KTouch için doğrulanmış kurulum komutu.",
          "en": "Verified install command for KTouch."
        }
      },
      {
        "label": {
          "tr": "Tux Typing — APT (Debian/Ubuntu)",
          "en": "Tux Typing — APT (Debian/Ubuntu)"
        },
        "cmd": "sudo apt install tuxtype",
        "note": {
          "tr": "Tux Typing için doğrulanmış kurulum komutu.",
          "en": "Verified install command for Tux Typing."
        }
      }
    ],
    "checklist": {
      "tr": [
        "Etkileşimli tahta ve projeksiyon test edildi",
        "Ders sunumları ve PDF'ler doğrulandı",
        "Öğrenci hesapları ve filtre politikası netleşti",
        "Materyaller yedeklendi",
        "Bir ders saati prova edildi",
        "Öğrenci erişilebilirlik araçları sınıf ortamında test edildi",
        "Çevrimdışı ders kütüphanesi ve lisansları hazır",
        "Öğrenci hesapları ayrı ve yazma izinleri sınırlı",
        "Sınav/ödev teslim akışı denenip yazılı hale getirildi",
        "Ders materyali arşivi yedeklendi ve geri yükleme prova edildi"
      ],
      "en": [
        "Interactive board and projector tested",
        "Lesson slides and PDFs verified",
        "Pupil accounts and filtering policy clarified",
        "Materials backed up",
        "One lesson rehearsed end to end",
        "Pupil accessibility tools tested in the classroom",
        "Offline lesson library and licences ready",
        "Pupil accounts separated and write permissions restricted",
        "Exam/homework submission workflow tested and documented",
        "Lesson material archive backed up and restore rehearsed"
      ]
    },
    "pitfalls": {
      "tr": [
        "Etkileşimli tahta sürücüsünü önceden test etmemek ders sırasında zaman kaybettirir.",
        "Sınav döneminde işletim sistemi değiştirmek riski artırır.",
        "Öğrenci hesaplarını paylaşımlı bırakmak veri karışmasına yol açar.",
        "Ders materyallerini yalnızca çevrimiçi platformlara bağlamak internet kesintisinde dersi durdurur.",
        "Etkileşimli tahtanın dokunmatik ve kalem sürücülerini sınamadan geçmek sınıf içinde zaman kaybettirir.",
        "Öğrenci verilerini paylaşılan hesaplarda tutmak gizlilik ihlali ve karışıklık yaratır."
      ],
      "en": [
        "Not testing interactive board drivers in advance wastes lesson time.",
        "Switching operating systems during exam periods increases risk.",
        "Leaving pupil accounts shared causes data mix-ups.",
        "Tying lesson materials only to online platforms stops the class when the internet drops.",
        "Skipping interactive whiteboard touch and pen driver tests wastes classroom time.",
        "Keeping pupil data in shared accounts creates privacy violations and mix-ups."
      ]
    },
    "articles": [
      "public-sector-open-source-migration",
      "open-source-office-productivity-guide",
      "linux-installation-guide",
      "linux-post-install-first-10-steps",
      "privacy-and-security-guide",
      "linux-backup-and-data-recovery",
      "linux-printer-scanner-office-hardware-guide",
      "desktop-customization-personalization-guide",
      "microsoft-office-to-libreoffice-migration",
      "revive-old-laptop-linux-guide"
    ],
    "categories": [
      "education",
      "office",
      "multimedia",
      "system",
      "privacy",
      "internet"
    ],
    "related": [
      "students",
      "library",
      "researcher",
      "family",
      "accessibility",
      "remote"
    ]
  },
  {
    "id": "students",
    "icon": "book-open",
    "tone": "amber",
    "group": "public",
    "readMinutes": 106,
    "title": {
      "tr": "Öğrenciler ve Üniversiteliler",
      "en": "Students & University Learners"
    },
    "subtitle": {
      "tr": "Not, kaynak, kodlama ve düşük bütçeli özgür araçlar",
      "en": "Notes, references, coding, and low-budget free tools"
    },
    "summary": {
      "tr": "Ders notları, kaynak yönetimi, ödev yazımı ve programlama dersleri için hafif, ücretsiz ve taşınabilir öğrenci paketi.",
      "en": "A lightweight, free, and portable student pack for lecture notes, reference management, essay writing, and programming courses."
    },
    "overview": {
      "tr": [
        "Öğrenciler için en büyük engeller lisans maliyeti, eski dizüstü bilgisayarlar ve ders dosyalarının farklı biçimlerde gelmesidir. Açık kaynak araçlar; not tutma, kaynakça yönetimi, PDF okuma, ofis belgeleri ve programlama ortamlarını ücretsiz sunarak bütçeyi korur ve öğrencinin kendi verisi üzerinde kontrolünü artırır.",
        "Bu paket, dönem başında not ve kaynak düzenini kurmayı, PDF ve sunumları düzenli arşivlemeyi, grup ödevlerini paylaşmayı ve sınav döneminde odaklanmayı kolaylaştırır. Eski bir dizüstüde bile akıcı çalışacak hafif dağıtımlar önerilir; oyun ve ağır tasarım işleri için ayrı değerlendirme yapılmalıdır.",
        "Öğrenciler için asıl kazanç yazılım maliyetinden çok, dönem boyunca düzenli çalışan bir dijital düzen kurmaktır. Ders notları, kaynakça, ödev taslakları, sınav haftası tekrarları ve grup projeleri aynı yerde aranabilir ve yedekli olduğunda zaman kaybı azalır; açık kaynak araçlar bu düzeni ücretsiz ve reklamsız biçimde kurmayı sağlar.",
        "İkinci katmanda veri güvenliği ve iş birliği öne çıkar. Öğrenci hesapları, bulut senkronizasyonu, paylaşılan grup klasörleri ve kaynakça veritabanları yedeklenmeli; sınav dönemlerinde sistem değişikliği ve büyük güncellemeler ertelenmelidir. Üniversite ağı, VPN ve erişim engelleri gibi kurumsal kısıtlar da baştan test edilmelidir."
      ],
      "en": [
        "The biggest barriers for students are licence costs, older laptops, and course files arriving in different formats. Open-source tools cover note-taking, reference management, PDF reading, office documents, and programming environments for free, protecting budgets and giving learners more control over their own data.",
        "This pack makes it easier to set up a notes and reference system at the start of term, archive PDFs and slides, share group assignments, and focus during exam periods. Lightweight distributions are recommended so even an old laptop stays responsive; gaming and heavy design work need separate evaluation.",
        "For students the main gain is less about software licence costs and more about building a digital routine that works consistently through the semester. When lecture notes, references, assignment drafts, exam revision, and group projects are searchable and backed up in one place, time loss drops; open-source tools let that system run free of charge and without ads.",
        "At the second layer, data safety and collaboration come forward. Student accounts, cloud sync, shared group folders, and reference databases need backups; system changes and major upgrades should be postponed during exam periods. Institutional constraints such as campus networks, VPNs, and access blocks must also be tested early."
      ]
    },
    "outcomes": {
      "tr": [
        "Ücretsiz ofis ve not araçlarıyla ödev ve tez yazmak",
        "Kaynakları düzenli ve alıntılanabilir biçimde yönetmek",
        "Programlama dersleri için hazır bir geliştirme ortamı kurmak",
        "Dönem boyunca not, kaynak ve ödevleri tek bir yedekli düzende toplamak",
        "Üniversite ağı, VPN ve çevrimdışı çalışma koşullarına hazır olmak",
        "Grup projelerinde dosya paylaşımı ve sürüm çakışmalarını önlemek"
      ],
      "en": [
        "Write assignments and theses with free office and note tools",
        "Manage references in an organised, citable way",
        "Set up a ready development environment for programming courses",
        "Keep notes, sources, and assignments in one backed-up system throughout the term",
        "Be ready for campus network, VPN, and offline study conditions",
        "Prevent file-sharing and version conflicts in group projects"
      ]
    },
    "distros": [
      {
        "id": "linux-mint",
        "reason": {
          "tr": "Hafif ve tanıdık arayüzü, zengin sürücü desteği ve düşük öğrenme eğrisiyle öğrenci dizüstülerinde güvenilir seçim.",
          "en": "A reliable pick for student laptops with a light, familiar interface, rich driver support, and a low learning curve."
        }
      },
      {
        "id": "ubuntu",
        "reason": {
          "tr": "Üniversite laboratuvarlarında sık kullanılan komutlar ve araçlarla uyumlu, büyük topluluk desteğine sahip LTS seçeneği.",
          "en": "An LTS option with a huge community and commands and tools familiar from university labs."
        }
      },
      {
        "id": "fedora",
        "reason": {
          "tr": "Güncel programlama dilleri ve araç zincirlerini hızlı alan, geliştirici dostu masaüstü.",
          "en": "A developer-friendly desktop that delivers current programming languages and toolchains quickly."
        }
      },
      {
        "id": "debian",
        "reason": {
          "tr": "Kararlı yapısı ve düşük kaynak tüketimiyle ders boyunca az sorun çıkaran, güvenilir bir öğrenci sistemi sunar.",
          "en": "Provides a dependable student system that causes few problems through the term thanks to its stable base and low resource use."
        }
      },
      {
        "id": "pop-os",
        "reason": {
          "tr": "Hazır gelen geliştirici araçları, temiz masaüstü ve dizüstü bilgisayarlarda iyi güç yönetimiyle mühendislik ve yazılım öğrencilerine uygun.",
          "en": "Suits engineering and computing students with ready developer tools, a clean desktop, and good laptop power management."
        }
      },
      {
        "id": "zorin-os",
        "reason": {
          "tr": "Ders uygulamalarına hızlı erişim ve tanıdık arayüzle üniversiteye yeni başlayanların uyum süresini kısaltır.",
          "en": "Shortens the adjustment period for new university students with quick access to study apps and a familiar interface."
        }
      }
    ],
    "apps": [
      {
        "id": "libreoffice",
        "role": {
          "tr": "Ödev, rapor, tez ve sunumlar için yazım ve biçimlendirme paketi.",
          "en": "Writing and formatting suite for assignments, reports, theses, and presentations."
        }
      },
      {
        "id": "zotero",
        "role": {
          "tr": "Kaynakça toplamak, PDF'lere not eklemek ve otomatik alıntı üretmek için araştırma yöneticisi.",
          "en": "Research manager for collecting references, annotating PDFs, and generating citations."
        }
      },
      {
        "id": "joplin",
        "role": {
          "tr": "Ders notlarını Markdown ile tutmak, etiketlemek ve eşitlemek için.",
          "en": "Take, tag, and sync lecture notes in Markdown."
        }
      },
      {
        "id": "anki",
        "role": {
          "tr": "Sınav öncesi tekrar kartları ve ezber setleri oluşturmak için.",
          "en": "Create revision cards and memorisation decks before exams."
        }
      },
      {
        "id": "xournalpp",
        "role": {
          "tr": "Ders PDF'lerine el yazısıyla not almak ve ödev çözmek için.",
          "en": "Take handwritten notes on lecture PDFs and work through assignments."
        }
      },
      {
        "id": "vscodium",
        "role": {
          "tr": "Programlama dersleri ve küçük projeler için gizlilik dostu kod düzenleyici.",
          "en": "Privacy-friendly code editor for programming courses and small projects."
        }
      },
      {
        "id": "okular",
        "role": {
          "tr": "Ders kaynaklarını, makaleleri ve PDF kitapları görüntülemek için hafif okuyucu.",
          "en": "Lightweight viewer for course readings, papers, and PDF books."
        }
      },
      {
        "id": "obs-studio",
        "role": {
          "tr": "Çevrimiçi ders ve grup sunumlarını kaydetmek için ekran yakalama.",
          "en": "Record online lectures and group presentations with screen capture."
        }
      },
      {
        "id": "onlyoffice",
        "role": {
          "tr": "DOCX, XLSX ve PPTX biçimleriyle yüksek uyumluluk hedefleyen masaüstü ofis paketi.",
          "en": "A desktop office suite aiming for high compatibility with DOCX, XLSX, and PPTX files."
        }
      },
      {
        "id": "thonny",
        "role": {
          "tr": "Yeni başlayanlar için tasarlanmış, Python öğrenmeyi ve hata ayıklamayı kolaylaştıran açık kaynak geliştirme ortamı.",
          "en": "Open-source Python IDE designed for beginners that makes learning and debugging easier."
        }
      },
      {
        "id": "geany",
        "role": {
          "tr": "GTK tabanlı, hızlı ve hafif entegre geliştirme ortamı.",
          "en": "A fast and lightweight GTK-based integrated development environment."
        }
      },
      {
        "id": "qalculate-gtk",
        "role": {
          "tr": "Birim dönüştürme, sembolik hesaplama ve bilimsel işlevler sunan güçlü masaüstü hesap makinesi.",
          "en": "A powerful desktop calculator with unit conversion, symbolic calculation, and scientific functions."
        }
      },
      {
        "id": "goldendict",
        "role": {
          "tr": "Çok sayıda sözlük biçimini destekleyen, hızlı ve özelleştirilebilir sözlük okuyucu.",
          "en": "A feature-rich dictionary lookup program supporting many dictionary formats and online sources."
        }
      },
      {
        "id": "zeal",
        "role": {
          "tr": "Programlama dilleri ve kütüphaneler için çevrimdışı belge setlerine hızlı erişim sağlayan araç.",
          "en": "A tool that provides fast offline access to documentation sets for programming languages and libraries."
        }
      },
      {
        "id": "calibre",
        "role": {
          "tr": "E-kitapları düzenlemek, dönüştürmek ve e-okuyuculara aktarmak için eksiksiz yönetim aracı.",
          "en": "A complete e-book library manager with conversion, metadata editing, and e-reader device support."
        }
      },
      {
        "id": "draw-io",
        "role": {
          "tr": "Diyagram ve akış şemaları oluşturmak için açık kaynak masaüstü uygulaması.",
          "en": "Create and share diagrams"
        }
      }
    ],
    "extras": [
      {
        "id": "syncthing",
        "role": {
          "tr": "Kendi cihazlarınız arasında bulut hesabına ihtiyaç duymadan ders dosyalarını eşitlemek."
        }
      },
      {
        "id": "standard-notes",
        "role": {
          "tr": "Uçtan uca şifreli, cihazlar arası not senkronizasyonu."
        }
      },
      {
        "id": "tldr",
        "role": {
          "tr": "Terminal komutlarını hızlı örneklerle öğrenmek için."
        }
      },
      {
        "id": "timeshift",
        "role": {
          "tr": "Sistem dosyalarının anlık görüntülerini alarak olası sorunlarda sistemi geri döndüren yedekleme aracı.",
          "en": "System restore utility creating incremental filesystem snapshots via rsync or BTRFS."
        }
      },
      {
        "id": "flameshot",
        "role": {
          "tr": "Anında ok, metin ve bulanıklaştırma ekleyebilen hızlı ekran görüntüsü aracı.",
          "en": "Intuitive screenshot utility with instant annotations, blur, arrows, and clipboard export."
        }
      },
      {
        "id": "keepassxc",
        "role": {
          "tr": "Parolalarınızı bulut yerine yerel .kdbx kasalarında şifreli saklayan çevrimdışı yönetici.",
          "en": "Offline, local-first password manager storing vaults in strongly encrypted .kdbx files."
        }
      }
    ],
    "steps": [
      {
        "title": {
          "tr": "İhtiyaç ve donanımınızı netleştirin",
          "en": "Clarify your needs and hardware"
        },
        "text": {
          "tr": "Bilgisayarınızın RAM ve disk durumunu, derslerde kullanılan özel yazılımları (CAD, SPSS, IDE vb.) ve internet erişimini değerlendirin; desteklenmeyen bir ders yazılımı varsa alternatif veya sanal makine planlayın.",
          "en": "Assess your RAM, disk, specialised course software (CAD, SPSS, IDE, etc.), and internet access; if a course app is unsupported, plan an alternative or virtual machine."
        }
      },
      {
        "title": {
          "tr": "Dağıtımı canlı USB ile deneyin",
          "en": "Try the distribution from a live USB"
        },
        "text": {
          "tr": "Kurulum yapmadan önce canlı USB'den başlatıp Wi-Fi, ses, yazıcı ve ekran kartının çalıştığını kontrol edin; verilerinizi yedekleyin.",
          "en": "Boot from a live USB before installing and check Wi-Fi, audio, printer, and graphics; back up your data."
        }
      },
      {
        "title": {
          "tr": "Ders araçlarını tek seferde kurun",
          "en": "Install course tools in one go"
        },
        "text": {
          "tr": "Ofis, kaynak yöneticisi, not uygulaması ve editörü kurun; masaüstünde ders klasörleri için düzenli bir yapı oluşturun.",
          "en": "Install office, reference manager, notes app, and editor; create an orderly folder structure for course files on the desktop."
        }
      },
      {
        "title": {
          "tr": "Not ve kaynak düzenini kurun",
          "en": "Set up notes and references"
        },
        "text": {
          "tr": "Joplin'de ders bazlı not defterleri açın, Zotero tarayıcı eklentisini kurun ve ilk kaynağınızı kaydedip alıntı biçimini test edin.",
          "en": "Create per-course notebooks in Joplin, install the Zotero browser connector, save your first reference, and test a citation style."
        }
      },
      {
        "title": {
          "tr": "Yedekleme alışkanlığı edinin",
          "en": "Build a backup habit"
        },
        "text": {
          "tr": "Ödev ve tez dosyalarını düzenli olarak harici diske veya Syncthing ile ikinci cihaza yedekleyin; bulut hesabınızda iki adımlı doğrulamayı açın.",
          "en": "Regularly back up assignments and theses to an external drive or a second device via Syncthing; enable two-factor authentication on cloud accounts."
        }
      },
      {
        "title": {
          "tr": "Sınav ve grup işlerini planlayın",
          "en": "Plan exams and group work"
        },
        "text": {
          "tr": "Sınav döneminde sistem değişikliği yapmayın; grup ödevlerinde biçim uyumluluğu için ortak ODF veya PDF teslim kuralı belirleyin.",
          "en": "Avoid system changes during exam periods; agree on ODF or PDF delivery rules for formatting compatibility in group assignments."
        }
      },
      {
        "title": {
          "tr": "Ders yazılımlarının alternatiflerini doğrulayın",
          "en": "Confirm alternatives for course software"
        },
        "text": {
          "tr": "Fakültenin zorunlu tuttuğu programları listeleyin; MATLAB, SPSS veya özel sınav tarayıcıları için açık kaynak alternatifi, sanal makine ya da üniversite laboratuvarı seçeneğini önceden netleştirin.",
          "en": "List the software your faculty requires; decide in advance whether MATLAB, SPSS, or proprietary exam browsers have an open-source alternative, a virtual machine, or a campus lab option."
        }
      },
      {
        "title": {
          "tr": "Dönem klasör düzenini ve senkronizasyonu kurun",
          "en": "Set up term folders and sync"
        },
        "text": {
          "tr": "Her ders için not, ödev, sınav ve kaynak alt klasörleri oluşturun; Syncthing veya kendi bulutunuzla cihazlar arasında eşitleyin ve çevrimdışı kopyayı koruyun.",
          "en": "Create notes, assignments, exams, and resources subfolders for each course; sync across devices with Syncthing or your own cloud while keeping an offline copy."
        }
      },
      {
        "title": {
          "tr": "Kaynakça ve PDF okuma düzenini oturtun",
          "en": "Establish a citation and PDF reading workflow"
        },
        "text": {
          "tr": "Zotero'da ders bazlı koleksiyonlar ve etiketler açın, PDF'leri Okular'da notlandırın ve kaynakça çıktısını dersin istediği stile göre bir kez test edin.",
          "en": "Create course-level collections and tags in Zotero, annotate PDFs in Okular, and test bibliography output once in the citation style your course requires."
        }
      },
      {
        "title": {
          "tr": "Hesap güvenliğini ve çok faktörlü doğrulamayı tamamlayın",
          "en": "Complete account security and multi-factor authentication"
        },
        "text": {
          "tr": "Üniversite hesabında MFA'yı açın, parolaları KeepassXC gibi bir kasada tutun ve cihaz kaybı durumunda oturumları kapatma adımını öğrenin.",
          "en": "Enable MFA on your university account, keep passwords in a vault such as KeePassXC, and learn how to revoke sessions if a device is lost."
        }
      },
      {
        "title": {
          "tr": "Grup projesi paylaşımını çakışmasız kurun",
          "en": "Set up conflict-free group project sharing"
        },
        "text": {
          "tr": "Grup arkadaşlarınızla paylaşılan klasörde yazma izinlerini ve dosya adlandırma kuralını belirleyin; metin ve kod için sürüm kontrolü veya zaman damgalı kopyalama kullanın.",
          "en": "Agree on write permissions and file naming in the shared folder with your group; use version control or timestamped copies for text and code."
        }
      },
      {
        "title": {
          "tr": "Sınav haftası için çevrimdışı ve geri dönüş hazırlığı yapın",
          "en": "Prepare offline and rollback readiness for exam week"
        },
        "text": {
          "tr": "Sınav haftasında büyük güncellemeleri erteleyin, önemli dosyaların çevrimdışı kopyasını alın ve sorun çıkarsa dönebileceğiniz bir sistem anlık görüntüsü oluşturun.",
          "en": "Postpone major updates during exam week, keep offline copies of important files, and create a system snapshot you can roll back to if something breaks."
        }
      }
    ],
    "commands": [
      {
        "label": {
          "tr": "Ubuntu / Mint / Pardus",
          "en": "Ubuntu / Mint / Pardus"
        },
        "cmd": "sudo apt install libreoffice okular joplin",
        "note": {
          "tr": "Temel ders ve okuma araçları.",
          "en": "Core study and reading tools."
        }
      },
      {
        "label": {
          "tr": "Flatpak",
          "en": "Flatpak"
        },
        "cmd": "flatpak install flathub org.zotero.Zotero net.ankiweb.Anki com.vscodium.codium",
        "note": {
          "tr": "Zotero, Anki ve VSCodium kurulumu.",
          "en": "Installs Zotero, Anki, and VSCodium."
        }
      },
      {
        "label": {
          "tr": "Fedora",
          "en": "Fedora"
        },
        "cmd": "sudo dnf install libreoffice okular",
        "note": {
          "tr": "Fedora dizüstülerde temel araçlar.",
          "en": "Core tools on Fedora laptops."
        }
      },
      {
        "label": {
          "tr": "ONLYOFFICE Desktop Editors — Flatpak",
          "en": "ONLYOFFICE Desktop Editors — Flatpak"
        },
        "cmd": "flatpak install flathub org.onlyoffice.desktopeditors",
        "note": {
          "tr": "ONLYOFFICE Desktop Editors için doğrulanmış kurulum komutu.",
          "en": "Verified install command for ONLYOFFICE Desktop Editors."
        }
      },
      {
        "label": {
          "tr": "Thonny — Flatpak",
          "en": "Thonny — Flatpak"
        },
        "cmd": "flatpak install flathub org.thonny.Thonny",
        "note": {
          "tr": "Thonny için doğrulanmış kurulum komutu.",
          "en": "Verified install command for Thonny."
        }
      },
      {
        "label": {
          "tr": "Geany — APT (Debian/Ubuntu)",
          "en": "Geany — APT (Debian/Ubuntu)"
        },
        "cmd": "sudo apt install geany",
        "note": {
          "tr": "Geany için doğrulanmış kurulum komutu.",
          "en": "Verified install command for Geany."
        }
      }
    ],
    "checklist": {
      "tr": [
        "Canlı USB denemesi yapıldı",
        "Ders yazılımları için alternatif belirlendi",
        "Not ve kaynak sistemi kuruldu",
        "Harici yedek alındı",
        "Sınav dönemi değişiklik takvimi belirlendi",
        "Zorunlu ders yazılımlarının alternatifleri netleştirildi",
        "Dönem klasörleri senkronize ve çevrimdışı kopyalı",
        "Zotero/Okular kaynak akışı ve atıf stili test edildi",
        "Üniversite hesabında MFA ve parola kasası etkin",
        "Sınav haftası geri dönüş anlık görüntüsü alındı"
      ],
      "en": [
        "Live USB trial completed",
        "Alternatives identified for course software",
        "Notes and reference system set up",
        "External backup taken",
        "Change freeze planned for exam periods",
        "Alternatives for required course software confirmed",
        "Term folders synced and available offline",
        "Zotero/Okular source flow and citation style tested",
        "MFA and password vault enabled on the university account",
        "Rollback snapshot taken before exam week"
      ]
    },
    "pitfalls": {
      "tr": [
        "Desteklenmeyen ders yazılımını son dakika fark etmek ödevleri aksatır.",
        "Yedeklemeden deneme kurulumu yapmak veri kaybına yol açar.",
        "Sınav haftasında sistem güncellemesi yapmak risklidir.",
        "Dosyaları yalnızca bulutta tutup yerel yedek almamak hesap kapanınca tüm dönemi riske atar.",
        "Forumlardan bulunan rastgele kurulum betiklerini çalıştırmak sistemi ve verileri tehlikeye sokar.",
        "Üniversite Wi-Fi, VPN veya eduroam uyumluluğunu kampüse gitmeden test etmemek ilk hafta bağlantı sorunu yaşatır."
      ],
      "en": [
        "Discovering unsupported course software at the last minute disrupts assignments.",
        "Experimenting without a backup leads to data loss.",
        "Updating the system during exam week is risky.",
        "Keeping files only in the cloud without a local backup risks the whole term if the account is closed.",
        "Running random install scripts found on forums endangers the system and your data.",
        "Not testing campus Wi-Fi, VPN, or eduroam compatibility before arriving causes connection problems in the first week."
      ]
    },
    "articles": [
      "linux-installation-guide",
      "linux-post-install-first-10-steps",
      "open-source-office-productivity-guide",
      "linux-terminal-guide",
      "revive-old-laptop-linux-guide",
      "linux-backup-and-data-recovery",
      "microsoft-office-to-libreoffice-migration",
      "privacy-and-security-guide",
      "self-hosted-cloud-photos-nextcloud-immich",
      "digital-censorship-bypass-guide"
    ],
    "categories": [
      "education",
      "office",
      "development",
      "privacy",
      "system",
      "internet"
    ],
    "related": [
      "educators",
      "researcher",
      "developers",
      "lowspec",
      "remote",
      "accessibility"
    ]
  },
  {
    "id": "researcher",
    "icon": "microscope",
    "tone": "teal",
    "group": "public",
    "readMinutes": 114,
    "title": {
      "tr": "Akademisyenler ve Araştırmacılar",
      "en": "Academics & Researchers"
    },
    "subtitle": {
      "tr": "Kaynak yönetimi, veri analizi, yazım ve tekrarlanabilir araştırma",
      "en": "Reference management, data analysis, writing, and reproducible research"
    },
    "summary": {
      "tr": "Zotero, LaTeX, R ve Python araçlarıyla kaynaklı yazım, istatistiksel analiz ve tekrarlanabilir araştırma ortamı.",
      "en": "A reproducible research environment for cited writing, statistical analysis, and collaboration with Zotero, LaTeX, R, and Python."
    },
    "overview": {
      "tr": [
        "Araştırmacının işi literatür takibi, veri toplama, analiz, makale yazımı ve hakem değerlendirmesi döngüsünde ilerler. Bu döngünün her adımında dosya biçimleri, kaynakça doğruluğu, betiklerin tekrar çalıştırılabilirliği ve ortak yazarlarla uyumluluk belirleyicidir. Açık kaynak araçlar, veri ve yöntemi şeffaf biçimde belgelemeyi kolaylaştırır.",
        "Bu paket; kaynak yöneticisi, referanslı yazım ortamı, istatistik ve veri görselleştirme araçlarını bir araya getirir. Üniversite VPN'i, kurumsal depo erişimi ve lisanslı veri tabanları gibi dış bağımlılıkları önceden doğrulamak gerekir; hassas araştırma verileri için şifreli disk ve erişim politikası planlanmalıdır.",
        "Araştırmada tekrarlanabilirlik en az sonuç kadar önemlidir. Aynı betiğin aynı veriyle yıllar sonra aynı çıktıyı vermesi için kullanılan paket sürümleri, işletim sistemi ortamı, rastgelelik tohumları ve veri dönüştürme adımları kayıt altına alınmalıdır. Konteynerler ve sürüm kontrolü bu kaydı otomatikleştirir.",
        "İkinci katmanda araştırma etiği, veri koruma ve iş birliği güvenliği öne çıkar. Katılımcı verileri anonimleştirilmeli, hassas veriler şifreli kasalarda tutulmalı ve ortak yazarlarla paylaşımda erişim yetkileri sınırlandırılmalıdır. Uzun süreli arşivleme, DOI/ORCID entegrasyonu ve lisans seçimi de yayın öncesi tamamlanması gereken adımlardır."
      ],
      "en": [
        "Research advances through a loop of literature tracking, data collection, analysis, manuscript writing, and peer review. File formats, citation accuracy, script reproducibility, and co-author compatibility are decisive at every step. Open-source tools make it easier to document data and methods transparently.",
        "This pack brings together a reference manager, a cited writing environment, and statistical and visualisation tools. Verify external dependencies such as university VPNs, institutional repository access, and licensed databases beforehand; plan encrypted disks and access policies for sensitive research data.",
        "In research, reproducibility matters as much as the result. For the same script to produce the same output years later with the same data, package versions, operating-system environment, random seeds, and data-transformation steps must be recorded. Containers and version control automate that record.",
        "At the second layer, research ethics, data protection, and collaboration security come forward. Participant data should be anonymised, sensitive data kept in encrypted vaults, and access limited when sharing with co-authors. Long-term archiving, DOI/ORCID integration, and licence selection are also steps that must be completed before publication."
      ]
    },
    "outcomes": {
      "tr": [
        "Kaynakçayı hatasız ve tekrarlanabilir biçimde yönetmek",
        "Veri analizini betiklerle belgelemek ve paylaşmak",
        "Makale ve tez yazımını sürüm kontrolüyle yürütmek",
        "Konteyner ve sürüm kilitleme ile analizleri her yerde tekrarlanabilir yapmak",
        "Hassas araştırma verilerini anonimleştirip şifreli ve yetkili biçimde saklamak",
        "Makale, şekil ve tabloları otomatik betiklerle tutarlı üretmek"
      ],
      "en": [
        "Manage citations accurately and reproducibly",
        "Document and share data analysis through scripts",
        "Run manuscript and thesis writing under version control",
        "Make analyses reproducible anywhere through containers and version pinning",
        "Anonymise sensitive research data and store it encrypted with controlled access",
        "Generate manuscripts, figures, and tables consistently with automated scripts"
      ]
    },
    "distros": [
      {
        "id": "ubuntu",
        "reason": {
          "tr": "Üniversite ortamlarında yaygın, uzun destekli ve R, Python, LaTeX ekosistemiyle en uyumlu masaüstü.",
          "en": "Widely used in universities, long-supported, and the most compatible desktop with R, Python, and LaTeX ecosystems."
        }
      },
      {
        "id": "fedora",
        "reason": {
          "tr": "Güncel bilimsel kütüphaneleri ve geliştirici araçlarını hızlı sunar; konteyner ve tekrarlanabilir ortamlar için uygundur.",
          "en": "Delivers current scientific libraries and developer tools quickly; suitable for containers and reproducible environments."
        }
      },
      {
        "id": "debian",
        "reason": {
          "tr": "Kararlı paketler ve uzun destek süresiyle uzun soluklu laboratuvar iş istasyonları için güvenilir temel.",
          "en": "A reliable base for long-lived lab workstations with stable packages and long support."
        }
      },
      {
        "id": "opensuse-tumbleweed",
        "reason": {
          "tr": "Bilimsel kütüphanelerin ve derleyicilerin güncel sürümlerini test edilmiş biçimde sunar; yeni donanım ve GPU hesaplaması için uygundur.",
          "en": "Provides current, tested versions of scientific libraries and compilers, suiting new hardware and GPU computing."
        }
      },
      {
        "id": "rocky",
        "reason": {
          "tr": "Küme (HPC) düğümleri ve kurumsal araştırma sunucuları için uzun destekli, RHEL uyumlu kararlı bir ortam sağlar.",
          "en": "Delivers a long-support, RHEL-compatible stable environment for cluster (HPC) nodes and institutional research servers."
        }
      },
      {
        "id": "arch",
        "reason": {
          "tr": "En güncel bilimsel paketlere ve AUR'daki özel araçlara hızlı erişim isteyen deneyimli araştırmacılar için uygundur.",
          "en": "Suited to experienced researchers who want fast access to the newest scientific packages and specialised AUR tools."
        }
      }
    ],
    "apps": [
      {
        "id": "zotero",
        "role": {
          "tr": "Makale ve kitap kaynaklarını toplamak, PDF notları almak ve Word/LaTeX alıntılarını yönetmek için.",
          "en": "Collect papers and books, annotate PDFs, and manage Word/LaTeX citations."
        }
      },
      {
        "id": "texstudio",
        "role": {
          "tr": "LaTeX ile makale, tez ve matematiksel denklem yazımı için düzenleyici.",
          "en": "Editor for writing papers, theses, and mathematical equations in LaTeX."
        }
      },
      {
        "id": "r-base",
        "role": {
          "tr": "İstatistiksel analiz, veri temizleme ve grafik üretimi için R ortamı.",
          "en": "R environment for statistical analysis, data cleaning, and plotting."
        }
      },
      {
        "id": "jupyterlab",
        "role": {
          "tr": "Python ile etkileşimli veri analizi, not defterleri ve görselleştirme için.",
          "en": "Interactive Python data analysis, notebooks, and visualisation."
        }
      },
      {
        "id": "libreoffice",
        "role": {
          "tr": "Makale taslakları, tablolar, tez düzeni ve ortak yazar düzeltmeleri için.",
          "en": "Manuscript drafts, tables, thesis layout, and co-author revisions."
        }
      },
      {
        "id": "okular",
        "role": {
          "tr": "Literatür PDF'lerini okumak, vurgulamak ve not eklemek için.",
          "en": "Read, highlight, and annotate literature PDFs."
        }
      },
      {
        "id": "logseq",
        "role": {
          "tr": "Bağlantılı notlar ve araştırma günlüğüyle bilgi tabanı oluşturmak için.",
          "en": "Build a knowledge base with linked notes and a research journal."
        }
      },
      {
        "id": "zettlr",
        "role": {
          "tr": "Markdown tabanlı akademik yazım, kaynak bağlama ve dışa aktarma için.",
          "en": "Markdown-based academic writing, citation linking, and export."
        }
      },
      {
        "id": "gnuplot",
        "role": {
          "tr": "Ölçüm verilerini yayın kalitesinde grafiklere dönüştürmek için.",
          "en": "Turn measurement data into publication-quality plots."
        }
      },
      {
        "id": "octave",
        "role": {
          "tr": "MATLAB uyumlu bir dil ve ortamla sayısal hesaplama ve modelleme yapan açık kaynak araç.",
          "en": "An open-source numerical computing environment with a MATLAB-compatible language."
        }
      },
      {
        "id": "scilab",
        "role": {
          "tr": "Kontrol sistemleri ve sinyal işleme için modelleme araçları sunan sayısal hesaplama paketi.",
          "en": "A numerical computation package for engineering and science with modelling and simulation tools."
        }
      },
      {
        "id": "maxima",
        "role": {
          "tr": "Sembolik ve sayısal hesaplamalar yapan, Lisp tabanlı bilgisayar cebiri sistemi.",
          "en": "A Lisp-based computer algebra system for symbolic and numerical calculations."
        }
      },
      {
        "id": "sagemath",
        "role": {
          "tr": "Python tabanlı, birçok matematik yazılımını tek arayüzde birleştiren açık kaynak cebir sistemi.",
          "en": "A Python-based open-source algebra system unifying many mathematics packages under one interface."
        }
      },
      {
        "id": "jabref",
        "role": {
          "tr": "BibTeX kaynakçalarını yönetmek ve akademik yazılara aktarmak için açık kaynak araç.",
          "en": "An open-source tool for managing BibTeX bibliographies and citing them in academic writing."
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
        "id": "spyder",
        "role": {
          "tr": "Veri bilimi ve bilimsel hesaplama için tasarlanmış Python geliştirme ortamı.",
          "en": "A Python IDE designed for data science and scientific computing."
        }
      },
      {
        "id": "paraview",
        "role": {
          "tr": "Bilimsel ve mühendislik verilerini görselleştirmek için paralel çalışabilen analiz uygulaması.",
          "en": "A parallel-capable analysis application for visualizing scientific and engineering data."
        }
      },
      {
        "id": "avogadro",
        "role": {
          "tr": "Moleküler yapıları çizmek, düzenlemek ve görselleştirmek için kullanılan kimya uygulaması.",
          "en": "A chemistry application for drawing, editing, and visualising molecular structures."
        }
      }
    ],
    "extras": [
      {
        "id": "labplot",
        "role": {
          "tr": "Bilimsel veri analizi ve grafik çizimi için."
        }
      },
      {
        "id": "syncthing",
        "role": {
          "tr": "Laboratuvar cihazları arasında veri ve not eşitleme."
        }
      },
      {
        "id": "git",
        "role": {
          "tr": "Makale kaynağı, LaTeX ve analiz betiklerini sürümlemek için."
        }
      },
      {
        "id": "dvc",
        "role": {
          "tr": "Veri kümelerini ve makine öğrenmesi modellerini Git ile sürümlemek için araç.",
          "en": "A data version control tool that brings Git-like workflows to datasets and machine learning models."
        }
      },
      {
        "id": "nextcloud",
        "role": {
          "tr": "Dosya senkronizasyonu, paylaşım ve iş birliği sunan kendi sunucunuza kurulabilen bulut platformu.",
          "en": "A self-hosted cloud platform for file sync, sharing, calendars, and collaboration."
        }
      },
      {
        "id": "timeshift",
        "role": {
          "tr": "Sistem dosyalarının anlık görüntülerini alarak olası sorunlarda sistemi geri döndüren yedekleme aracı.",
          "en": "System restore utility creating incremental filesystem snapshots via rsync or BTRFS."
        }
      }
    ],
    "steps": [
      {
        "title": {
          "tr": "Araç ve veri envanteri yapın",
          "en": "Inventory tools and data"
        },
        "text": {
          "tr": "Kullandığınız istatistik paketleri, lisanslı veri tabanları, yazım biçiminiz, ortak yazarların araçları ve hassas veri kümelerini listeleyin; Linux uyumluluğunu ve erişim yöntemlerini doğrulayın.",
          "en": "List the statistical packages you use, licensed databases, writing format, co-authors' tools, and sensitive datasets; verify Linux compatibility and access methods."
        }
      },
      {
        "title": {
          "tr": "Kaynak ve yazım ortamını taşıyın",
          "en": "Migrate references and writing"
        },
        "text": {
          "tr": "Zotero kitaplığınızı yedekleyip yeni makinede açın; LaTeX şablonunuzu TeXstudio ile derleyin ve kaynakça çıktısını orijinaliyle karşılaştırın.",
          "en": "Back up your Zotero library and open it on the new machine; compile your LaTeX template in TeXstudio and compare the bibliography output with the original."
        }
      },
      {
        "title": {
          "tr": "Analiz betiklerini yeniden çalıştırın",
          "en": "Re-run analysis scripts"
        },
        "text": {
          "tr": "Kritik analiz betiklerini jupyterlab veya R içinde temiz bir ortamda çalıştırın; paket sürümlerini requirements veya renv dosyasıyla sabitleyin.",
          "en": "Run critical analysis scripts in a clean jupyterlab or R environment; pin package versions with a requirements file or renv."
        }
      },
      {
        "title": {
          "tr": "İş birliği ve depolama erişimini test edin",
          "en": "Test collaboration and storage access"
        },
        "text": {
          "tr": "Kurumsal VPN, SSH ile uzak sunucu, paylaşımlı depolama ve Nextcloud bağlantılarını deneyin; ortak yazarlarla dosya değişimi için güvenli bir yol belirleyin.",
          "en": "Test institutional VPN, remote server SSH, shared storage, and Nextcloud access; agree on a secure way to exchange files with co-authors."
        }
      },
      {
        "title": {
          "tr": "Hassas veri korumasını planlayın",
          "en": "Plan sensitive data protection"
        },
        "text": {
          "tr": "Etik kurul ve KVKK gerekliliklerine göre disk şifreleme, erişim yetkileri ve yedekleme politikasını yazılı hale getirin; ham veriyi yalnızca yetkili cihazlarda tutun.",
          "en": "Document disk encryption, access rights, and backup policy under ethics and data-protection rules; keep raw data only on authorised devices."
        }
      },
      {
        "title": {
          "tr": "Yayın öncesi son kontrol yapın",
          "en": "Do a final pre-submission check"
        },
        "text": {
          "tr": "Makale kaynağını, şekilleri ve tabloları PDF'e dönüştürüp biçim ve grafik çözünürlüğünü kontrol edin; sürümü git deposunda etiketleyin.",
          "en": "Export the manuscript source, figures, and tables to PDF and check layout and figure resolution; tag the version in a git repository."
        }
      },
      {
        "title": {
          "tr": "Analiz ortamını konteynere alın",
          "en": "Containerise the analysis environment"
        },
        "text": {
          "tr": "Python/R paket sürümlerini kilitleyin, Dockerfile veya conda ortam dosyasıyla bağımlılıkları sabitleyin ve betiği temiz bir makinede bir kez çalıştırarak sonucu doğrulayın.",
          "en": "Pin Python/R package versions, lock dependencies with a Dockerfile or conda environment file, and run the script once on a clean machine to verify the result."
        }
      },
      {
        "title": {
          "tr": "Veri yönetim planı ve anonimleştirme uygulayın",
          "en": "Apply a data management plan and anonymisation"
        },
        "text": {
          "tr": "Ham veri, işlenmiş veri ve yayın verisini ayırın; kimlik bilgilerini kaldırın, yeniden tanımlama riskini değerlendirin ve erişim yetkilerini araştırma ekibiyle sınırlayın.",
          "en": "Separate raw, processed, and publication data; strip identifiers, assess re-identification risk, and limit access permissions to the research team."
        }
      },
      {
        "title": {
          "tr": "Şekil ve tabloları betikle yeniden üretin",
          "en": "Regenerate figures and tables by script"
        },
        "text": {
          "tr": "Makaledeki her grafik ve tabloyu elle düzenlemek yerine veriden üreten bir betik yazın; çıktı dosyalarına sürüm ve tarih ekleyin, makale taslağıyla eşleştirin.",
          "en": "Instead of editing each figure and table by hand, write a script that produces them from the data; stamp output files with version and date and match them to the manuscript draft."
        }
      },
      {
        "title": {
          "tr": "3-2-1 yedek ve sağlama toplamı kullanın",
          "en": "Use 3-2-1 backups and checksums"
        },
        "text": {
          "tr": "Verinin iki yerel kopyası ve bir farklı konumdaki kopyasını alın; büyük veri setlerinde sha256 sağlama toplamlarını saklayın ve geri yüklemeyi başka bir diskte deneyin.",
          "en": "Keep two local copies and one copy in a different location, store sha256 checksums for large datasets, and test restoring onto another disk."
        }
      },
      {
        "title": {
          "tr": "Etik kurul ve lisans gereksinimlerini kontrol edin",
          "en": "Check ethics board and licence requirements"
        },
        "text": {
          "tr": "İnsan katılımcı verisi, biyolojik örnek veya kişisel sağlık verisi varsa onay kapsamını ve saklama süresini doğrulayın; yayın verisi ve kod için uygun açık lisansı seçin.",
          "en": "If human-participant, biological-sample, or personal health data is involved, verify ethics approval scope and retention period; choose an appropriate open licence for publication data and code."
        }
      },
      {
        "title": {
          "tr": "Yayın öncesi kör hakemlik ve izlenebilirlik kontrolü yapın",
          "en": "Run a pre-submission anonymity and traceability check"
        },
        "text": {
          "tr": "Belge üst verilerini, yazar adlarını ve dosya yollarını temizleyin; kod, veri ve makale sürümlerini birbirine bağlayan bir sürüm etiketi oluşturun.",
          "en": "Clean document metadata, author names, and file paths; create a release tag that links code, data, and manuscript versions together."
        }
      }
    ],
    "commands": [
      {
        "label": {
          "tr": "Ubuntu / Debian",
          "en": "Ubuntu / Debian"
        },
        "cmd": "sudo apt install texstudio r-base gnuplot libreoffice",
        "note": {
          "tr": "Yazım ve analiz araçlarını kurar.",
          "en": "Installs writing and analysis tools."
        }
      },
      {
        "label": {
          "tr": "Flatpak",
          "en": "Flatpak"
        },
        "cmd": "flatpak install flathub org.zotero.Zotero org.jupyter.JupyterLab md.obsidian.Obsidian",
        "note": {
          "tr": "Zotero, JupyterLab ve Obsidian kurulumu.",
          "en": "Installs Zotero, JupyterLab, and Obsidian."
        }
      },
      {
        "label": {
          "tr": "Fedora",
          "en": "Fedora"
        },
        "cmd": "sudo dnf install texstudio R gnuplot libreoffice",
        "note": {
          "tr": "Fedora araştırma bu istasyonu için.",
          "en": "For Fedora research workstations."
        }
      },
      {
        "label": {
          "tr": "GNU Octave — APT (Debian/Ubuntu)",
          "en": "GNU Octave — APT (Debian/Ubuntu)"
        },
        "cmd": "sudo apt install octave",
        "note": {
          "tr": "GNU Octave için doğrulanmış kurulum komutu.",
          "en": "Verified install command for GNU Octave."
        }
      },
      {
        "label": {
          "tr": "Scilab — APT (Debian/Ubuntu)",
          "en": "Scilab — APT (Debian/Ubuntu)"
        },
        "cmd": "sudo apt install scilab",
        "note": {
          "tr": "Scilab için doğrulanmış kurulum komutu.",
          "en": "Verified install command for Scilab."
        }
      },
      {
        "label": {
          "tr": "Maxima — APT (Debian/Ubuntu)",
          "en": "Maxima — APT (Debian/Ubuntu)"
        },
        "cmd": "sudo apt install maxima wxmaxima",
        "note": {
          "tr": "Maxima için doğrulanmış kurulum komutu.",
          "en": "Verified install command for Maxima."
        }
      }
    ],
    "checklist": {
      "tr": [
        "Kütüphane ve kaynaklar yedeklendi",
        "LaTeX şablonu derlendi",
        "Analiz betikleri temiz ortamda çalıştı",
        "VPN ve depolama erişimi test edildi",
        "Hassas veri ve yedek politikası yazıldı",
        "Analiz ortamı konteyner veya kilitli ortam dosyasıyla sabitlendi",
        "Ham/işlenmiş/yayın verisi ayrıldı ve anonimleştirildi",
        "Şekil ve tablolar betikle yeniden üretildi",
        "3-2-1 yedek ve sağlama toplamı doğrulandı",
        "Etik onay kapsamı ve açık lisans kontrol edildi"
      ],
      "en": [
        "Library and references backed up",
        "LaTeX template compiled",
        "Analysis scripts ran in a clean environment",
        "VPN and storage access tested",
        "Sensitive data and backup policy written",
        "Analysis environment pinned with a container or locked environment file",
        "Raw, processed, and publication data separated and anonymised",
        "Figures and tables regenerated by script",
        "3-2-1 backup and checksums verified",
        "Ethics approval scope and open licence checked"
      ]
    },
    "pitfalls": {
      "tr": [
        "Kaynak yöneticisi kitaplığını yedeklemeden taşımak yılların verisini riske atar.",
        "Paket sürümlerini sabitlememek analizlerin farklı sonuç vermesine yol açar.",
        "Hassas veriyi kişisel bulut hesabına eşitlemek uyum ihlali doğurabilir.",
        "Analizleri yalnızca kişisel dizüstü bilgisayarda tutmak cihaz arızasında aylarca süren veri kaybına yol açar.",
        "Hassas katılımcı verilerini kişisel bulut hesaplarına yüklemek etik ve yasal ihlal oluşturur.",
        "Kullanılan yazılım ve paket sürümlerini kaydetmemek hakem değerlendirmesinde sonuçların doğrulanmasını imkânsız kılar."
      ],
      "en": [
        "Moving a reference library without a backup risks years of data.",
        "Not pinning package versions causes analyses to produce different results.",
        "Syncing sensitive data to a personal cloud account can breach compliance.",
        "Keeping analyses only on a personal laptop leads to months of lost work when the device fails.",
        "Uploading sensitive participant data to personal cloud accounts creates ethical and legal violations.",
        "Failing to record software and package versions makes results impossible to verify during peer review."
      ]
    },
    "articles": [
      "linux-installation-guide",
      "linux-terminal-guide",
      "linux-backup-and-data-recovery",
      "open-source-licenses-guide",
      "privacy-and-security-guide",
      "run-open-source-ai-locally",
      "best-40-open-source-llms",
      "virtual-machines-kvm-qemu-gpu-passthrough",
      "software-supply-chain-security-provenance-guide",
      "linux-storage-filesystems-disk-management"
    ],
    "categories": [
      "education",
      "development",
      "ai",
      "graphics3d",
      "system",
      "networking"
    ],
    "related": [
      "students",
      "science",
      "data",
      "developers",
      "workstation",
      "privacy"
    ]
  },
  {
    "id": "library",
    "icon": "library",
    "tone": "amber",
    "group": "public",
    "readMinutes": 104,
    "title": {
      "tr": "Kütüphaneler ve Kamusal Erişim",
      "en": "Libraries & Public Access"
    },
    "subtitle": {
      "tr": "Ortak kullanım bilgisayarları, katalog ve çevrimdışı arşiv",
      "en": "Shared computers, catalogues, and offline archives"
    },
    "summary": {
      "tr": "Halk kütüphaneleri ve okul kütüphanelerinde ortak kullanım için güvenli oturumlar, çevrimdışı kaynaklar ve katalog araçları.",
      "en": "Secure sessions, offline resources, and catalogue tools for shared use in public and school libraries."
    },
    "overview": {
      "tr": [
        "Kütüphane bilgisayarları kısa süreli, çok sayıda farklı kullanıcı tarafından kullanılır; bu nedenle oturum izolasyonu, otomatik çıkış, içerik filtreleme ve yazıcı yönetimi masaüstü kalitesinden daha önemli olabilir. Aynı zamanda kütüphane kataloğu, dijital arşiv ve e-kitap koleksiyonu gibi özel uygulamaların keşfi gerekir.",
        "Bu paket, ortak kullanım terminallerini güvenli ve düşük bakımlı hale getirmeyi, çevrimdışı eğitim ve ansiklopedi içeriklerini internet kesintilerinde erişilebilir tutmayı ve personelin kataloglama araçlarını özgür yazılımla yönetmesini hedefler. Kamu erişim bilgisayarlarında kişisel hesap açmadan geçici profillerle çalışmak en güvenli yaklaşımdır.",
        "Kütüphanelerde bilgisayarlar yalnızca internet erişimi için değil; katalog tarama, dijital arşiv, e-kitap ödünç verme, tarama-yazdırma ve topluluk atölyeleri için de kullanılır. Ortak kullanılan oturumlarda kişisel veri bırakmayan otomatik temizlik, içerik filtreleme ve yaş gruplarına uygun erişim politikaları zorunludur.",
        "İkinci katmanda dijital koruma ve kapsayıcılık öne çıkar. Yerel tarih, gazete ve fotoğraf arşivleri için üst veri, sağlama toplamı ve biçim dönüştürme planı; görme veya işitme güçlüğü olan ziyaretçiler için ekran okuyucu, büyük punto ve altyazılı içerik desteği gerekir. Gönüllü ve personel eğitimi bu hizmetlerin sürdürülebilirliğini belirler."
      ],
      "en": [
        "Library computers are used briefly by many different people, so session isolation, automatic logout, content filtering, and print management can matter more than desktop polish. At the same time, specialist applications such as the library catalogue, digital archive, and e-book collection need to be supported.",
        "This pack aims to make shared terminals secure and low-maintenance, keep offline educational and encyclopedic content available during internet outages, and let staff manage catalogue tools with free software. On public-access computers, working with temporary profiles rather than personal accounts is the safest approach.",
        "Library computers are used not only for internet access but also for catalogue search, digital archives, e-book lending, scanning and printing, and community workshops. Shared sessions require automatic cleanup that leaves no personal data behind, content filtering, and age-appropriate access policies.",
        "At the second layer, digital preservation and inclusion come forward. Local history, newspaper, and photo collections need metadata, checksums, and a format-migration plan; visitors with visual or hearing difficulties need screen readers, large print, and captioned content. Volunteer and staff training determines whether these services remain sustainable."
      ]
    },
    "outcomes": {
      "tr": [
        "Ortak kullanım bilgisayarlarında güvenli ve temiz oturumlar sağlamak",
        "Çevrimdışı kaynak ve e-kitap arşivini erişilebilir tutmak",
        "Katalog ve yazdırma işlerini düşük maliyetle yönetmek",
        "Yerel dijital arşivi üst veri, sağlama toplamı ve yedekle koruma altına almak",
        "Görme, işitme ve motor güçlüğü olan ziyaretçilere kapsayıcı erişim sunmak",
        "Ortak oturumlarda mahremiyeti korurken baskı ve tarama maliyetini denetlemek"
      ],
      "en": [
        "Provide safe, clean sessions on shared computers",
        "Keep offline resources and e-book archives accessible",
        "Manage catalogue and printing tasks at low cost",
        "Protect the local digital archive with metadata, checksums, and backups",
        "Offer inclusive access to visitors with visual, hearing, and motor difficulties",
        "Control printing and scanning costs while preserving privacy in shared sessions"
      ]
    },
    "distros": [
      {
        "id": "linux-mint",
        "reason": {
          "tr": "Tanıdık masaüstü, düşük bakım ve kolay kullanıcı yönetimiyle halk kütüphaneleri için uygundur.",
          "en": "Suitable for public libraries with a familiar desktop, low maintenance, and easy user management."
        }
      },
      {
        "id": "xubuntu",
        "reason": {
          "tr": "Hafif Xfce masaüstü eski kütüphane bilgisayarlarını canlandırır; ortak oturum yönetimi sade kalır.",
          "en": "The lightweight Xfce desktop revives older library machines and keeps shared-session management simple."
        }
      },
      {
        "id": "debian",
        "reason": {
          "tr": "Uzun destekli ve kararlı yapısıyla yıllarca değişmeden çalışacak katalog ve arşiv sunucuları için.",
          "en": "For catalogue and archive servers that must run unchanged for years with long, stable support."
        }
      },
      {
        "id": "ubuntu",
        "reason": {
          "tr": "Geniş donanım ve çevre birimi desteğiyle tarayıcı, yazıcı ve dokunmatik kiosk sistemlerinde sorunsuz çalışır.",
          "en": "Works reliably with scanners, printers, and touch kiosks thanks to broad hardware and peripheral support."
        }
      },
      {
        "id": "lubuntu",
        "reason": {
          "tr": "Hafif LXQt masaüstü sayesinde eski katalog ve ödünç verme terminallerinde hızlı açılış ve düşük bellek kullanımı sağlar.",
          "en": "Provides fast startup and low memory use on older catalogue and lending terminals with the lightweight LXQt desktop."
        }
      },
      {
        "id": "mx-linux",
        "reason": {
          "tr": "Hafif Xfce, kararlı Debian tabanı ve kurtarma araçlarıyla bakım personelinin az müdahalesiyle uzun süre çalışır.",
          "en": "Runs for long periods with minimal maintenance intervention thanks to lightweight Xfce, a stable Debian base, and recovery tools."
        }
      }
    ],
    "apps": [
      {
        "id": "calibre",
        "role": {
          "tr": "E-kitap koleksiyonunu düzenlemek, etiketlemek ve farklı okuyucu biçimlerine dönüştürmek için.",
          "en": "Organise, tag, and convert an e-book collection for different readers."
        }
      },
      {
        "id": "kiwix",
        "role": {
          "tr": "Wikipedia ve eğitim içeriklerini çevrimdışı sunmak için yerel kütüphane sunucusu.",
          "en": "Local library server for offering Wikipedia and educational content offline."
        }
      },
      {
        "id": "calibre-web",
        "role": {
          "tr": "E-kitapları tarayıcı üzerinden kullanıcı hesaplarıyla ödünç vermek için web arayüzü.",
          "en": "Web interface for lending e-books through browser accounts."
        }
      },
      {
        "id": "libreoffice",
        "role": {
          "tr": "Ziyaretçilerin özgeçmiş, dilekçe ve belge hazırlaması için ücretsiz ofis araçları.",
          "en": "Free office tools for visitors preparing CVs, letters, and documents."
        }
      },
      {
        "id": "firefox",
        "role": {
          "tr": "Katalog, e-devlet ve araştırma sitelerine güvenli erişim için",
          "en": "Secure access to catalogues, public services, and research sites."
        }
      },
      {
        "id": "tesseract-ocr",
        "role": {
          "tr": "Taranmış belgeleri ve kurum arşivini aranabilir metne dönüştürmek için.",
          "en": "Turn scanned documents and institutional archives into searchable text."
        }
      },
      {
        "id": "okular",
        "role": {
          "tr": "Ziyaretçilerin PDF ve taranmış belgeleri güvenle görüntülemesi için.",
          "en": "For visitors to safely view PDFs and scanned documents."
        }
      },
      {
        "id": "cryptpad",
        "role": {
          "tr": "Ziyaretçilerin geçici not ve belge taslakları oluşturması için.",
          "en": "For visitors to create temporary notes and document drafts."
        }
      },
      {
        "id": "ocrmypdf",
        "role": {
          "tr": "Taranmış PDF dosyalarına aranabilir metin katmanı ekleyen komut satırı aracı.",
          "en": "A command-line tool that adds a searchable text layer to scanned PDF files."
        }
      },
      {
        "id": "pdf-arranger",
        "role": {
          "tr": "PDF sayfalarını sürükleyip bırakarak birleştirme, bölme ve yeniden sıralama aracı.",
          "en": "A drag-and-drop tool for merging, splitting, and reordering PDF pages."
        }
      },
      {
        "id": "stirling-pdf",
        "role": {
          "tr": "PDF birleştirme, bölme, sıkıştırma ve dönüştürme işlemlerini tarayıcıda yapan kendi sunucunuza kurulabilir araç seti.",
          "en": "A self-hosted browser-based toolkit for merging, splitting, compressing, and converting PDFs."
        }
      },
      {
        "id": "foliate",
        "role": {
          "tr": "E-kitapları şık biçimde okuyun",
          "en": "Read e-books in style"
        }
      },
      {
        "id": "koreader",
        "role": {
          "tr": "E-kitap okuyucu",
          "en": "Ebook reader"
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
        "id": "shotwell",
        "role": {
          "tr": "Fotoğrafları içe aktarıp düzenlemenize ve albümlerde düzenlemenize yardımcı olan GNOME uygulaması.",
          "en": "The GNOME application for importing, editing and organising photos into albums."
        }
      },
      {
        "id": "vlc",
        "role": {
          "tr": "Neredeyse tüm video, ses ve ağ akışı formatlarını ek kodek gerektirmeden oynatan klasik oynatıcı.",
          "en": "Versatile open-source media player handling virtually every video, audio, and stream format."
        }
      }
    ],
    "extras": [
      {
        "id": "syncthing",
        "role": {
          "tr": "Şubeler arası katalog ve arşiv dosyalarını eşitlemek için."
        }
      },
      {
        "id": "snapcast",
        "role": {
          "tr": "Çocuk bölümü ve etkinlik salonu için senkron ses yayını."
        }
      },
      {
        "id": "timeshift",
        "role": {
          "tr": "Ortak kullanım bilgisayarlarında hızlı geri dönüş noktaları."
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
        "id": "kopia",
        "role": {
          "tr": "Hızlı, şifreli ve artımlı yedekleme çözümü.",
          "en": "Backup solution"
        }
      },
      {
        "id": "localsend",
        "role": {
          "tr": "Aynı yerel ağdaki cihazlar arasında internet olmadan dosya ve metin paylaşmayı sağlayan uygulama.",
          "en": "An application for sharing files and text between devices on the same local network without internet."
        }
      }
    ],
    "steps": [
      {
        "title": {
          "tr": "Terminal envanteri ve kullanım senaryoları",
          "en": "Inventory terminals and usage scenarios"
        },
        "text": {
          "tr": "Kaç bilgisayarın ortak kullanıldığını, personel bilgisayarlarını, yazıcıları, katalog istemcilerini ve ziyaretçi ihtiyaçlarını listeyin; her terminali ortak, personel veya kiosk rolüne ayırın.",
          "en": "List how many computers are shared, staff machines, printers, catalogue clients, and visitor needs; assign each terminal a shared, staff, or kiosk role."
        }
      },
      {
        "title": {
          "tr": "Geçici kullanıcı ve otomatik çıkış kurun",
          "en": "Set up guest users and automatic logout"
        },
        "text": {
          "tr": "Ortak terminallerde her oturumda geçici ana dizin oluşturan misafir hesabı kullanın; boşta kalma süresinde otomatik çıkış ve ekran kilidini test edin.",
          "en": "Use a guest account that creates a temporary home directory per session; test automatic logout and screen lock after idle time."
        }
      },
      {
        "title": {
          "tr": "Çevrimdışı arşivi hazırlayın",
          "en": "Prepare the offline archive"
        },
        "text": {
          "tr": "Kiwix ve Calibre kütüphanelerini yerel sunucuya kurun; içerik güncelleme ve disk alanı takibini planlayın.",
          "en": "Install Kiwix and Calibre libraries on a local server; plan content updates and disk-space monitoring."
        }
      },
      {
        "title": {
          "tr": "Yazdırma ve tarama politikası",
          "en": "Set printing and scanning policy"
        },
        "text": {
          "tr": "Yazıcı kuyruklarını, ücretli baskı veya kota sistemini ve tarama hedeflerini yapılandırın; ziyaretçi oturumlarının kapanınca geçici dosyaların silindiğini doğrulayın.",
          "en": "Configure print queues, paid-print or quota systems, and scan destinations; verify temporary files are deleted when guest sessions end."
        }
      },
      {
        "title": {
          "tr": "Erişilebilirlik ve içerik filtreleri",
          "en": "Accessibility and content filters"
        },
        "text": {
          "tr": "Ekran büyütme, ekran okuyucu ve yüksek kontrast seçeneklerini test edin; çocuk bölümünde DNS tabanlı filtreleme uygulayın.",
          "en": "Test screen magnifier, screen reader, and high-contrast options; apply DNS-based filtering in the children's section."
        }
      },
      {
        "title": {
          "tr": "Personel eğitimi ve bakım takvimi",
          "en": "Staff training and maintenance schedule"
        },
        "text": {
          "tr": "Kütüphanecilere temel sorun giderme ve güncelleme prosedürü verin; aylık güncelleme, yedek ve disk kontrolü takvimi oluşturun.",
          "en": "Give librarians basic troubleshooting and update procedures; create a monthly schedule for updates, backups, and disk checks."
        }
      },
      {
        "title": {
          "tr": "Katalog ve üst veri standardını belirleyin",
          "en": "Define a catalogue and metadata standard"
        },
        "text": {
          "tr": "MARC21, Dublin Core veya kurum standardını seçin; barkod, yer numarası, konu başlığı ve ödünç durumu alanlarının tutarlı girilmesini sağlayın.",
          "en": "Choose MARC21, Dublin Core, or the institutional standard; ensure barcode, shelf mark, subject heading, and loan status fields are entered consistently."
        }
      },
      {
        "title": {
          "tr": "Dijital arşiv için sağlama toplamı ve yedek planı yapın",
          "en": "Plan checksums and backups for the digital archive"
        },
        "text": {
          "tr": "Taranan her dosyanın sha256 değerini kaydedin, iki kopya ve farklı konum yedeği tutun; eskiyen biçimleri periyodik olarak açık standartlara dönüştürme takvimi oluşturun.",
          "en": "Record a sha256 value for every scanned file, keep two copies plus an off-site backup, and set a schedule for migrating ageing formats to open standards."
        }
      },
      {
        "title": {
          "tr": "Misafir ağı ve oturum izolasyonunu kurun",
          "en": "Set up guest network and session isolation"
        },
        "text": {
          "tr": "Ziyaretçi bilgisayarlarını iç ağdan ayırın, oturum kapanınca indirilenleri ve geçmişi temizleyin; yazıcı kuyruklarında kullanıcı başına kota ve günlük raporlama tanımlayın.",
          "en": "Separate visitor computers from the internal network, clear downloads and history when a session ends, and define per-user print quotas and daily reporting."
        }
      },
      {
        "title": {
          "tr": "Kapsayıcı erişim araçlarını hazırlayın",
          "en": "Prepare inclusive access tools"
        },
        "text": {
          "tr": "Büyük punto, yüksek karşıtlık, ekran okuyucu ve klavye odaklı gezinmeyi test edin; işitme desteği için altyazı ve yazılı iletişim seçenekleri sunun.",
          "en": "Test large print, high contrast, screen readers, and keyboard-first navigation; provide captions and written communication options for hearing support."
        }
      },
      {
        "title": {
          "tr": "Gönüllü ve personel eğitimini tamamlayın",
          "en": "Complete volunteer and staff training"
        },
        "text": {
          "tr": "Ödünç verme, iade, mahremiyet şikâyeti, arıza bildirimi ve zor durumdaki ziyaretçiye yaklaşım için kısa bir el kitabı hazırlayın; yeni gönüllülere uygulamalı tur verin.",
          "en": "Prepare a short handbook covering lending, returns, privacy complaints, fault reporting, and supporting visitors in difficulty; give new volunteers a hands-on walkthrough."
        }
      },
      {
        "title": {
          "tr": "E-kitap lisansları ve DRM politikasını netleştirin",
          "en": "Clarify e-book licences and DRM policy"
        },
        "text": {
          "tr": "Ödünç verilen e-kitapların eşzamanlı kopya sınırlarını, süre bitiminde erişimin kapanmasını ve kullanıcı verilerinin nasıl silineceğini yazılı hale getirin.",
          "en": "Document concurrent-copy limits for lent e-books, how access closes at expiry, and how user data is deleted."
        }
      }
    ],
    "commands": [
      {
        "label": {
          "tr": "Debian / Ubuntu",
          "en": "Debian / Ubuntu"
        },
        "cmd": "sudo apt install calibre libreoffice firefox",
        "note": {
          "tr": "Kütüphane istemcileri için temel araçlar.",
          "en": "Core tools for library clients."
        }
      },
      {
        "label": {
          "tr": "Flatpak",
          "en": "Flatpak"
        },
        "cmd": "flatpak install flathub org.kiwix.desktop org.calibre.Calibre",
        "note": {
          "tr": "Kiwix ve Calibre kurulumu.",
          "en": "Installs Kiwix and Calibre."
        }
      },
      {
        "label": {
          "tr": "Sunucu",
          "en": "Server"
        },
        "cmd": "sudo apt install nginx docker.io",
        "note": {
          "tr": "Yerel arşiv ve katalog servisleri için temel.",
          "en": "Base for local archive and catalogue services."
        }
      },
      {
        "label": {
          "tr": "OCRmyPDF — APT (Debian/Ubuntu)",
          "en": "OCRmyPDF — APT (Debian/Ubuntu)"
        },
        "cmd": "sudo apt install ocrmypdf",
        "note": {
          "tr": "OCRmyPDF için doğrulanmış kurulum komutu.",
          "en": "Verified install command for OCRmyPDF."
        }
      },
      {
        "label": {
          "tr": "PDF Arranger — APT (Debian/Ubuntu)",
          "en": "PDF Arranger — APT (Debian/Ubuntu)"
        },
        "cmd": "sudo apt install pdfarranger",
        "note": {
          "tr": "PDF Arranger için doğrulanmış kurulum komutu.",
          "en": "Verified install command for PDF Arranger."
        }
      },
      {
        "label": {
          "tr": "Stirling PDF — Docker",
          "en": "Stirling PDF — Docker"
        },
        "cmd": "docker run -d --name stirling-pdf -p 8080:8080 stirlingtools/stirling-pdf:latest",
        "note": {
          "tr": "Stirling PDF için doğrulanmış kurulum komutu.",
          "en": "Verified install command for Stirling PDF."
        }
      }
    ],
    "checklist": {
      "tr": [
        "Misafir oturumu ve otomatik çıkış test edildi",
        "Çevrimdışı arşiv erişilebilir",
        "Yazıcı/tarama politikası tanımlandı",
        "Erişilebilirlik seçenekleri denendi",
        "Bakım ve yedek takvimi oluşturuldu",
        "Katalog üst veri alanları ve barkod standardı uygulandı",
        "Dijital arşiv sağlama toplamları ve çevrimdışı yedeği doğrulandı",
        "Misafir ağı izole ve oturum sonu otomatik temizlik çalışıyor",
        "Ekran okuyucu, büyük punto ve klavye erişimi test edildi",
        "Gönüllü el kitabı ve e-kitap lisans politikası hazır"
      ],
      "en": [
        "Guest session and auto logout tested",
        "Offline archive accessible",
        "Print/scan policy defined",
        "Accessibility options tested",
        "Maintenance and backup schedule created",
        "Catalogue metadata fields and barcode standard applied",
        "Digital archive checksums and off-site backup verified",
        "Guest network isolated and automatic session cleanup working",
        "Screen reader, large print, and keyboard access tested",
        "Volunteer handbook and e-book licence policy ready"
      ]
    },
    "pitfalls": {
      "tr": [
        "Ortak hesapta ziyaretçi dosyalarının kalması gizlilik ihlaline yol açar.",
        "İnternet kesintisinde çevrimdışı kaynağın olmaması hizmeti durdurur.",
        "Yazıcı kuyruğunu kotasız bırakmak kağıt israfını artırır.",
        "Eski dijital arşivi yalnızca tek sabit diskte tutmak donanım arızasında kalıcı kayıp yaratır.",
        "Ziyaretçi oturumlarında indirilen dosyaları silmemek sonraki kullanıcıya kişisel veri sızdırır.",
        "E-kitap lisans sınırlarını aşacak şekilde paylaşım yapmak kurumu telif sorumluluğuna sokar."
      ],
      "en": [
        "Leaving visitor files in a shared account causes privacy breaches.",
        "Lacking offline resources stops service during internet outages.",
        "Leaving print queues unmetered increases paper waste.",
        "Keeping an old digital archive on a single fixed disk causes permanent loss when hardware fails.",
        "Failing to delete downloaded files in visitor sessions leaks personal data to the next user.",
        "Sharing e-books beyond licence limits exposes the institution to copyright liability."
      ]
    },
    "articles": [
      "linux-installation-guide",
      "linux-printer-scanner-office-hardware-guide",
      "privacy-and-security-guide",
      "digital-censorship-bypass-guide",
      "digital-forensics-incident-response-guide",
      "linux-backup-and-data-recovery",
      "self-hosted-cloud-photos-nextcloud-immich",
      "open-source-communication-community-tools",
      "linux-terminal-guide",
      "linux-storage-filesystems-disk-management"
    ],
    "categories": [
      "education",
      "office",
      "privacy",
      "system",
      "internet",
      "multimedia"
    ],
    "related": [
      "educators",
      "government",
      "family",
      "students",
      "accessibility",
      "writer"
    ]
  },
  {
    "id": "healthcare",
    "icon": "stethoscope",
    "tone": "teal",
    "group": "public",
    "readMinutes": 110,
    "title": {
      "tr": "Sağlık Çalışanları ve Klinikler",
      "en": "Healthcare Professionals & Clinics"
    },
    "subtitle": {
      "tr": "Hasta gizliliği, kayıt güvenliği ve güvenilir çalışma istasyonları",
      "en": "Patient privacy, record security, and reliable workstations"
    },
    "summary": {
      "tr": "Klinik iş istasyonları, hasta verisi gizliliği, güvenli iletişim ve açık kaynak sağlık araçları için temkinli geçiş paketi.",
      "en": "A cautious migration pack for clinical workstations, patient-data privacy, secure communication, and open-source health tools."
    },
    "overview": {
      "tr": [
        "Sağlıkta yazılım değişimi yüksek riskli bir alandır: hasta kayıtları, tıbbi cihaz entegrasyonu, reçete ve görüntüleme sistemleri kesintisiz çalışmalıdır. Bu nedenle özgür yazılım geçişi önce masaüstü ve idari işlerde pilot edilmeli, klinik kayıt sistemleri ise ayrı uyum değerlendirmesinden geçmelidir.",
        "Bu paket; hasta verisinin şifreli saklanması, ekran kilidi ve oturum politikaları, güvenli mesajlaşma, tıbbi görüntüleme ve kayıt araçlarının değerlendirilmesi ile çalışan sağlığı araçlarını kapsar. Yasal düzenlemeler ve kurum içi bilgi güvenliği kuralları her zaman önceliklidir; tıbbi cihaz üreticisinin onayı olmadan cihaz istasyonlarına müdahale etmeyin.",
        "Sağlıkta masaüstü dönüşümü hasta güvenliğini doğrudan etkiler; bu nedenle tıbbi cihazlar, görüntüleme iş istasyonları ve idari bilgisayarlar birbirinden ayrı risk sınıfları olarak ele alınmalıdır. Üretici onayı olmayan cihazlarda işletim sistemi değiştirmek klinik ve yasal risk doğurur; idari ve laboratuvar makineleri ise kontrollü pilotlarla dönüştürülebilir.",
        "İkinci katmanda kesintisiz hizmet ve denetlenebilirlik öne çıkar. Hasta verileri en az yetki ilkesiyle erişilmeli, diskler ve taşınabilir medya şifrelenmeli, oturumlar otomatik kilitlenmeli ve yedeklerin geri yüklenebilirliği düzenli olarak test edilmelidir. Tele-tıp ve danışma hatları için uçtan uca şifreli araçlar ve açık rıza/bilgilendirme süreçleri tanımlanmalıdır."
      ],
      "en": [
        "Software change in healthcare is high-risk: patient records, medical device integration, prescribing, and imaging systems must run without interruption. Free-software migration should therefore be piloted first on desktops and administrative work, while clinical record systems receive a separate compliance review.",
        "This pack covers encrypted storage of patient data, screen-lock and session policies, secure messaging, evaluation of medical imaging and record tools, and staff wellbeing tools. Legal regulations and institutional information-security rules always take precedence; do not alter device workstations without the manufacturer's approval.",
        "Desktop transformation in healthcare directly affects patient safety, so medical devices, imaging workstations, and administrative computers must be treated as separate risk classes. Changing the operating system on a device without manufacturer approval creates clinical and legal risk; administrative and laboratory machines, however, can be migrated through controlled pilots.",
        "At the second layer, continuity of service and auditability come forward. Patient data should be accessed on a least-privilege basis, disks and removable media encrypted, sessions locked automatically, and backup restorability tested regularly. For telemedicine and consultation lines, end-to-end encrypted tools and informed-consent processes must be defined."
      ]
    },
    "outcomes": {
      "tr": [
        "Hasta verisini güvenli ve denetlenebilir biçimde korumak",
        "İdari ve laboratuvar istasyonlarını kararlı biçimde geçirmek",
        "Personel iletişimini uçtan uca şifreli araçlara taşımak",
        "Tıbbi cihazları idari ağdan izole edip klinik kesintiyi önlemek",
        "Hasta verisine şifreli, denetim izli ve en az yetkili erişim sağlamak",
        "Yedeklerin gerçekten geri yüklenebildiğini düzenli tatbikatlarla kanıtlamak"
      ],
      "en": [
        "Protect patient data securely and auditable",
        "Migrate administrative and lab workstations reliably",
        "Move staff communication to end-to-end encrypted tools",
        "Isolate medical devices from the administrative network and prevent clinical downtime",
        "Provide encrypted, audited, least-privilege access to patient data",
        "Prove through regular drills that backups can actually be restored"
      ]
    },
    "distros": [
      {
        "id": "debian",
        "reason": {
          "tr": "Kararlı sürüm politikası ve uzun güvenlik desteğiyle tıbbi cihaz dışı istasyonlarda öngörülebilir bakım sağlar.",
          "en": "Provides predictable maintenance on non-device workstations with a stable release policy and long security support."
        }
      },
      {
        "id": "ubuntu",
        "reason": {
          "tr": "Uzun destekli LTS sürümleri ve geniş sürücü desteğiyle laboratuvar ve idari masaüstlerinde kolay destek.",
          "en": "Easy to support on lab and administrative desktops thanks to LTS releases and broad driver support."
        }
      },
      {
        "id": "pardus",
        "reason": {
          "tr": "Kamu sağlık kurumlarında yerel destek ve Türkçe mevzuat belgeleriyle uyumlu masaüstü alternatifi.",
          "en": "A desktop alternative with local support and alignment with Turkish regulatory documents in public health institutions."
        }
      },
      {
        "id": "linux-mint",
        "reason": {
          "tr": "Kararlı LTS tabanı ve tanıdık masaüstüyle klinik sekreterliği ve idari birimlerde düşük destek yükü sağlar.",
          "en": "Provides low support overhead in clinic secretarial and administrative units with a stable LTS base and familiar desktop."
        }
      },
      {
        "id": "fedora",
        "reason": {
          "tr": "Güncel güvenlik yamaları, SELinux ve modern donanım desteğiyle laboratuvar ve araştırma iş istasyonlarına uygundur.",
          "en": "Suitable for laboratory and research workstations with current security patches, SELinux, and modern hardware support."
        }
      },
      {
        "id": "opensuse-leap",
        "reason": {
          "tr": "Uzun destek döngüsü, sağlam paket yönetimi ve denetim odaklı yapılandırmasıyla kurumsal sağlık BT ekiplerine uygundur.",
          "en": "Suited to enterprise healthcare IT teams with its long support cycle, robust package management, and audit-oriented configuration."
        }
      }
    ],
    "apps": [
      {
        "id": "keepassxc",
        "role": {
          "tr": "Klinik sistem parolalarını ve erişim anahtarlarını şifreli kasada yönetmek için.",
          "en": "Manage clinical system passwords and access keys in an encrypted vault."
        }
      },
      {
        "id": "libreoffice",
        "role": {
          "tr": "İdari yazışma, rapor, form ve hasta bilgilendirme belgeleri için.",
          "en": "Administrative correspondence, reports, forms, and patient information documents."
        }
      },
      {
        "id": "signal-desktop",
        "role": {
          "tr": "Hasta verisi içermeyen personel iletişimi için uçtan uca şifreli mesajlaşma.",
          "en": "End-to-end encrypted messaging for staff communication that carries no patient data."
        }
      },
      {
        "id": "okular",
        "role": {
          "tr": "Rapor ve PDF belgelerini görüntülemek ve not almak için.",
          "en": "View and annotate reports and PDF documents."
        }
      },
      {
        "id": "orthanc",
        "role": {
          "tr": "Tıbbi görüntüleme arşivi ve DICOM sunucusu için açık kaynak seçenek.",
          "en": "Open-source option for medical imaging archive and DICOM server."
        }
      },
      {
        "id": "workrave",
        "role": {
          "tr": "Uzun ekran başında çalışan sağlık personeli için mola ve egzersiz hatırlatıcı.",
          "en": "Break and exercise reminders for staff working long shifts at screens."
        }
      },
      {
        "id": "gnu-health",
        "role": {
          "tr": "Kişisel sağlık kayıtları ve hatırlatıcıları yönetmek için.",
          "en": "Manage personal health records and reminders."
        }
      },
      {
        "id": "veracrypt",
        "role": {
          "tr": "Taşınabilir disklerde hasta verisi içeren dosyaları şifrelemek için.",
          "en": "Encrypt files containing patient data on removable drives."
        }
      },
      {
        "id": "openemr",
        "role": {
          "tr": "Doktor muayenehaneleri için elektronik sağlık kaydı ve uygulama yönetim sistemi.",
          "en": "An electronic health record and practice management system for medical offices."
        }
      },
      {
        "id": "openmrs",
        "role": {
          "tr": "Gelişmekte olan ülkelerde yaygın kullanılan, topluluk tabanlı tıbbi kayıt platformu.",
          "en": "A community-driven medical record platform widely used in developing countries."
        }
      },
      {
        "id": "librehealth",
        "role": {
          "tr": "Sağlık kurumları için elektronik sağlık kaydı ve radyoloji araçları sunan topluluk projesi.",
          "en": "A community project offering electronic health records and radiology tools for health institutions."
        }
      },
      {
        "id": "gnumed",
        "role": {
          "tr": "Hevesli hekimler için geliştirilmiş, özgür yazılım elektronik muayenehane kaydı.",
          "en": "A free software electronic practice record developed for physicians."
        }
      },
      {
        "id": "ohif-viewer",
        "role": {
          "tr": "Tarayıcıda DICOM tıbbi görüntüleri görüntülemek için açık kaynak platform.",
          "en": "An open-source platform for viewing DICOM medical images in the browser."
        }
      },
      {
        "id": "weasis",
        "role": {
          "tr": "DICOM görüntülerini görüntülemek ve paylaşmak için çok platformlu açık kaynak araç.",
          "en": "A cross-platform open-source tool for viewing and sharing DICOM images."
        }
      },
      {
        "id": "slicer",
        "role": {
          "tr": "Tıbbi görüntü analizi ve 3B görselleştirme için araştırma platformu.",
          "en": "A research platform for medical image analysis and 3D visualisation."
        }
      },
      {
        "id": "redshift",
        "role": {
          "tr": "Günün saatine göre ekran renk sıcaklığını ayarlayan göz yorgunluğu aracı.",
          "en": "An eye-strain tool that adjusts screen colour temperature according to the time of day."
        }
      }
    ],
    "extras": [
      {
        "id": "bitwarden",
        "role": {
          "tr": "Kurum içi paylaşımlı parola kasası."
        }
      },
      {
        "id": "clamav",
        "role": {
          "tr": "Dosya paylaşımlarında zararlı yazılım taraması."
        }
      },
      {
        "id": "timeshift",
        "role": {
          "tr": "İdari istasyonlarda hızlı geri dönüş."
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
        "id": "nextcloud",
        "role": {
          "tr": "Dosya senkronizasyonu, paylaşım ve iş birliği sunan kendi sunucunuza kurulabilen bulut platformu.",
          "en": "A self-hosted cloud platform for file sync, sharing, calendars, and collaboration."
        }
      },
      {
        "id": "restic",
        "role": {
          "tr": "Şifreli, tekilleştirmeli ve artımlı yedekler oluşturan hızlı yedekleme aracı.",
          "en": "A fast, secure backup program with encryption, deduplication, and incremental snapshots."
        }
      }
    ],
    "steps": [
      {
        "title": {
          "tr": "Risk ve uyum sınırını çizin",
          "en": "Define risk and compliance boundaries"
        },
        "text": {
          "tr": "Hangi istasyonların tıbbi cihaz olduğunu, hangi kayıtların yasal saklama kapsamında bulunduğunu ve kurumsal bilgi güvenliği politikasını belirleyin; cihaz üreticilerinin onay gerektiren alanlarını dışarıda bırakın.",
          "en": "Identify which workstations are medical devices, which records fall under legal retention, and the institutional security policy; exclude areas that need manufacturer approval."
        }
      },
      {
        "title": {
          "tr": "İdari pilotla başlayın",
          "en": "Start with an administrative pilot"
        },
        "text": {
          "tr": "Randevu, satın alma, raporlama ve eğitim gibi hasta verisi içermeyen veya sınırlı içeren birimlerde Debian/Ubuntu masaüstü pilotu yapın.",
          "en": "Run a Debian/Ubuntu desktop pilot in units such as scheduling, procurement, reporting, and training that hold little or no patient data."
        }
      },
      {
        "title": {
          "tr": "Veri sınıflandırma ve şifreleme",
          "en": "Data classification and encryption"
        },
        "text": {
          "tr": "Hasta verisini içeren dizinleri belirleyin; dizüstü ve taşınabilir disklerde tam disk şifreleme, paylaşımdan önce dosya şifreleme ve erişim günlüğü kullanın.",
          "en": "Identify directories containing patient data; use full-disk encryption on laptops and removable drives, file encryption before sharing, and access logging."
        }
      },
      {
        "title": {
          "tr": "Kimlik ve oturum politikası",
          "en": "Identity and session policy"
        },
        "text": {
          "tr": "Ekran kilidi süresini kısaltın, ortak hesapları kaldırın, yetkileri en az ayrıcalık ilkesine göre gözden geçirin ve acil çıkış prosedürünü test edin.",
          "en": "Shorten screen-lock timeouts, remove shared accounts, review permissions under least privilege, and test the emergency access procedure."
        }
      },
      {
        "title": {
          "tr": "İletişimi güvenli kanala taşıyın",
          "en": "Move communication to a secure channel"
        },
        "text": {
          "tr": "Personel mesajlaşmasını uçtan uca şifreli bir araca taşıyın; hasta verisi paylaşılan kanalları, grup üyeliklerini ve cihaz kayıp politikasını tanımlayın.",
          "en": "Move staff messaging to an end-to-end encrypted tool; define channels that may not carry patient data, group membership, and lost-device policy."
        }
      },
      {
        "title": {
          "tr": "Eğitim ve geri dönüş tatbikatı",
          "en": "Training and rollback drill"
        },
        "text": {
          "tr": "Personele oltalama, şifreli belge ve yedekleme eğitimi verin; pilot birimde eski sisteme geri dönüş tatbikatı yapın ve destek numarasını görünür kılın.",
          "en": "Train staff on phishing, encrypted documents, and backups; run a rollback drill in the pilot unit and make the support number visible."
        }
      },
      {
        "title": {
          "tr": "Kesintisizlik ve felaket kurtarma planı yazın",
          "en": "Write a continuity and disaster recovery plan"
        },
        "text": {
          "tr": "Elektrik, internet ve sunucu kesintisinde hasta kabulü, reçete ve randevu işlemlerinin nasıl yürüyeceğini; kağıt formlara dönüş ve geri yükleme süresini tanımlayın.",
          "en": "Define how patient registration, prescriptions, and appointments will continue during power, internet, or server outages, including fallback to paper forms and recovery time targets."
        }
      },
      {
        "title": {
          "tr": "Ağı tıbbi cihaz, idari ve misafir alanlarına bölün",
          "en": "Segment the network into medical, administrative, and guest zones"
        },
        "text": {
          "tr": "Tıbbi cihazları ayrı VLAN'a alın, idari bilgisayarlardan gelen bağlantıları güvenlik duvarıyla sınırlandırın ve misafir Wi-Fi'yi hasta verisi bulunan ağdan tamamen ayırın.",
          "en": "Place medical devices on a separate VLAN, restrict connections from administrative computers with a firewall, and fully separate guest Wi-Fi from the network holding patient data."
        }
      },
      {
        "title": {
          "tr": "DICOM/FHIR birlikte çalışabilirliğini test edin",
          "en": "Test DICOM/FHIR interoperability"
        },
        "text": {
          "tr": "Görüntüleme sisteminin DICOM dışa/içe aktarımını ve laboratuvar sonuçlarının FHIR uç noktasıyla paylaşımını test ortamında doğrulayın; hasta kimliği eşleştirme kurallarını kontrol edin.",
          "en": "Verify imaging system DICOM export/import and laboratory result exchange over a FHIR endpoint in a test environment; check patient identity matching rules."
        }
      },
      {
        "title": {
          "tr": "Denetim günlüğü ve en az yetki erişimini kurun",
          "en": "Set up audit logging and least-privilege access"
        },
        "text": {
          "tr": "Hasta verisi klasörlerine erişimi rol bazlı sınırlandırın, oturum kilitleme ve başarısız giriş denemelerini günlüğe alın; eski personel hesaplarını düzenli gözden geçirin.",
          "en": "Restrict access to patient data folders by role, log session locking and failed login attempts, and regularly review former staff accounts."
        }
      },
      {
        "title": {
          "tr": "Tele-tıp görüşmelerinde gizliliği güvenceye alın",
          "en": "Secure privacy in telemedicine consultations"
        },
        "text": {
          "tr": "Uçtan uca şifreli görüşme aracını test edin, hasta onayını kayıt altına alın ve görüşme bağlantılarının süreli/tek kullanımlık olmasını sağlayın; ekran paylaşımında bildirimleri kapatın.",
          "en": "Test the end-to-end encrypted meeting tool, record patient consent, make consultation links time-limited or single-use, and suppress notifications during screen sharing."
        }
      },
      {
        "title": {
          "tr": "Yama penceresi ve üretici koordinasyonunu planlayın",
          "en": "Plan the patch window and vendor coordination"
        },
        "text": {
          "tr": "Kritik güvenlik yamalarını mesai dışı pencerede uygulayın, tıbbi cihaz üreticilerinden yazılı onay alın ve her güncelleme öncesi geri dönüş noktası oluşturun.",
          "en": "Apply critical security patches in an out-of-hours window, obtain written approval from medical device vendors, and create a rollback point before every update."
        }
      }
    ],
    "commands": [
      {
        "label": {
          "tr": "Ubuntu / Debian",
          "en": "Ubuntu / Debian"
        },
        "cmd": "sudo apt install keepassxc libreoffice okular workrave",
        "note": {
          "tr": "Güvenlik, ofis ve çalışan sağlığı araçları.",
          "en": "Security, office, and staff wellbeing tools."
        }
      },
      {
        "label": {
          "tr": "Flatpak",
          "en": "Flatpak"
        },
        "cmd": "flatpak install flathub org.signal.Signal org.keepassxc.KeePassXC",
        "note": {
          "tr": "Şifreli mesajlaşma ve parola kasası.",
          "en": "Encrypted messaging and password vault."
        }
      },
      {
        "label": {
          "tr": "Görüntüleme sunucusu",
          "en": "Imaging server"
        },
        "cmd": "docker run -d --name orthanc -p 8042:8042 -p 4242:4242 orthancteam/orthanc",
        "note": {
          "tr": "DICOM arşivi için örnek konteyner kurulumu; üretim öncesi güvenlik denetimi gerekir.",
          "en": "Sample container setup for a DICOM archive; a security review is required before production."
        }
      },
      {
        "label": {
          "tr": "OpenEMR — Docker",
          "en": "OpenEMR — Docker"
        },
        "cmd": "docker run -d --name openemr -p 8080:80 openemr/openemr:latest",
        "note": {
          "tr": "OpenEMR için doğrulanmış kurulum komutu.",
          "en": "Verified install command for OpenEMR."
        }
      },
      {
        "label": {
          "tr": "OpenMRS — Docker",
          "en": "OpenMRS — Docker"
        },
        "cmd": "docker run -d --name openmrs -p 8080:8080 openmrs/openmrs-reference-application-distro:latest",
        "note": {
          "tr": "OpenMRS için doğrulanmış kurulum komutu.",
          "en": "Verified install command for OpenMRS."
        }
      },
      {
        "label": {
          "tr": "LibreHealth — Kaynak koddan",
          "en": "LibreHealth — Kaynak koddan"
        },
        "cmd": "git clone https://github.com/LibreHealthIO/lh-toolkit.git",
        "note": {
          "tr": "LibreHealth için doğrulanmış kurulum komutu.",
          "en": "Verified install command for LibreHealth."
        }
      }
    ],
    "checklist": {
      "tr": [
        "Tıbbi cihaz sınırı belirlendi",
        "Hasta verisi dizinleri sınıflandırıldı",
        "Disk ve taşınabilir medya şifrelemesi doğrulandı",
        "En az ayrıcalık erişim gözden geçirildi",
        "Geri dönüş tatbikatı yapıldı",
        "Kesintisizlik planı ve kağıt form geri dönüşü hazır",
        "Tıbbi cihaz, idari ve misafir ağları ayrıldı",
        "DICOM/FHIR test aktarımı ve hasta kimliği eşleşmesi doğrulandı",
        "Rol bazlı erişim ve oturum günlükleri etkin",
        "Yama penceresi ve üretici onayı yazılı hale getirildi"
      ],
      "en": [
        "Medical device boundary defined",
        "Patient data directories classified",
        "Disk and removable media encryption verified",
        "Least-privilege access reviewed",
        "Rollback drill completed",
        "Continuity plan and paper-form fallback ready",
        "Medical device, administrative, and guest networks separated",
        "DICOM/FHIR test exchange and patient identity matching verified",
        "Role-based access and session logs enabled",
        "Patch window and vendor approval documented"
      ]
    },
    "pitfalls": {
      "tr": [
        "Tıbbi cihaz istasyonunda üretici onayı olmadan değişiklik yapmak yasal ve klinik risk doğurur.",
        "Hasta verisini şifresiz bulut veya mesajlaşma ile paylaşmak ciddi ihlaldir.",
        "Yedeklerin geri yüklenebilirliğini test etmemek kriz anında işe yaramaz.",
        "Hasta verisi içeren yedekleri şifrelemeden taşınabilir diskte saklamak veri ihlali riskini artırır.",
        "Tıbbi cihazların idari ağa bağlı kalması fidye yazılımının klinik sistemlere yayılmasını kolaylaştırır.",
        "Personel ayrıldığında hesaplarını kapatmamak yetkisiz hasta verisi erişimine yol açar."
      ],
      "en": [
        "Changing a medical device workstation without manufacturer approval creates legal and clinical risk.",
        "Sharing patient data via unencrypted cloud or messaging is a serious breach.",
        "Not testing backup restores leaves them useless in a crisis.",
        "Storing backups containing patient data on unencrypted removable disks increases breach risk.",
        "Leaving medical devices connected to the administrative network makes ransomware spread to clinical systems easier.",
        "Failing to disable accounts when staff leave leads to unauthorised access to patient data."
      ]
    },
    "articles": [
      "privacy-and-security-guide",
      "opsec-and-digital-privacy-guide",
      "linux-backup-and-data-recovery",
      "public-sector-open-source-migration",
      "windows-macos-privacy-hardening-guide",
      "linux-firewall-and-networking-basics",
      "self-hosted-cloud-photos-nextcloud-immich",
      "digital-forensics-incident-response-guide",
      "open-source-communication-community-tools",
      "software-supply-chain-security-provenance-guide"
    ],
    "categories": [
      "health",
      "privacy",
      "office",
      "networking",
      "system",
      "internet"
    ],
    "related": [
      "government",
      "researcher",
      "legal",
      "accessibility",
      "family",
      "remote"
    ]
  },
  {
    "id": "legal",
    "icon": "scale",
    "tone": "amber",
    "group": "public",
    "readMinutes": 108,
    "title": {
      "tr": "Hukuk Profesyonelleri",
      "en": "Legal Professionals"
    },
    "subtitle": {
      "tr": "Gizli belge yönetimi, güvenli iletişim ve dava dosyası arşivi",
      "en": "Confidential document management, secure communication, and case archives"
    },
    "summary": {
      "tr": "Avukatlar ve hukuk birimleri için şifreli müvekkil dosyaları, PDF düzenleme, güvenli e-posta ve arşiv paketi.",
      "en": "An encrypted client file, PDF editing, secure email, and archive pack for lawyers and legal teams."
    },
    "overview": {
      "tr": [
        "Hukuk bürolarında müvekkil sırrı ve dosya bütünlüğü hem meslek etiği hem de yasal sorumluluktur. Bu nedenle geçişte dosya şifreleme, güvenli yedekleme, belge sürüm takibi, e-posta gizliliği ve uzaktan erişim kontrolü en öncelikli konulardır. Kapalı lisanslı ofis ve PDF araçlarına bağımlılık, küçük bürolar için maliyet ve tedarik riski oluşturur.",
        "Bu paket; LibreOffice ve PDF araçlarıyla dava dosyalarını düzenlemeyi, güvenli parola ve dosya kasalarıyla müvekkil belgelerini korumayı, e-posta imzalama ve şifreleme alışkanlığı kazanmayı ve yedeklerin düzenli doğrulanmasını kapsar. Mahkeme ve kurum sistemleriyle uyumluluk için önceden deneme yapılmalıdır.",
        "Hukuk bürolarında gizlilik yalnızca dosya kasasıyla değil, dijital meta verilerle de korunur. Bir PDF'in yazar adı, düzenleme geçmişi veya gizli yorumları karşı tarafa sızabilir; bu nedenle dosya paylaşmadan önce üst veri temizliği, kırmızıya boyama (redaction) ve şifreli aktarım standart bir adım olmalıdır.",
        "İkinci katmanda müvekkil iletişimi, delil bütünlüğü ve saklama yükümlülükleri öne çıkar. E-posta ve mesajlaşmada avukat-müvekkil gizliliği, dosya erişiminde rol bazlı yetki, delil dosyalarında sağlama toplamı ve saklama süresi sonunda güvenli imha planlanmalıdır. Mahkeme e-ileti ve resmî sistemlerin tarayıcı gereksinimleri de önceden test edilmelidir."
      ],
      "en": [
        "In law firms, client confidentiality and file integrity are both professional ethics and legal liability. During migration, file encryption, secure backups, document versioning, email privacy, and remote-access control are therefore top priorities. Dependence on closed-licence office and PDF tools creates cost and supply risk for small practices.",
        "This pack covers editing case files with LibreOffice and PDF tools, protecting client documents with secure password and file vaults, building email signing and encryption habits, and regularly verifying backups. Compatibility with court and institutional systems must be tested beforehand.",
        "In law firms confidentiality is protected not only by filing cabinets but by digital metadata. A PDF's author name, edit history, or hidden comments can leak to the other side, so metadata cleaning, redaction, and encrypted transfer must be standard steps before sharing a file.",
        "At the second layer, client communication, evidence integrity, and retention duties come forward. Attorney-client privilege in email and messaging, role-based file access, checksums for evidence files, and secure destruction at the end of retention periods must be planned. Court e-filing portals and official systems' browser requirements should also be tested in advance."
      ]
    },
    "outcomes": {
      "tr": [
        "Müvekkil dosyalarını şifreli ve erişim kontrollü tutmak",
        "PDF ve ofis belgelerini güvenle düzenlemek ve imzalamak",
        "Yedek ve arşivi yasal saklama süresine uygun yönetmek",
        "Dosya paylaşımı öncesi meta veri ve gizli içerik sızıntısını önlemek",
        "Müvekkil iletişimini ve dosya paylaşımını şifreli kanallarda yürütmek",
        "Delil ve arşiv dosyalarını sağlama toplamı ve saklama kurallarıyla korumak"
      ],
      "en": [
        "Keep client files encrypted and access-controlled",
        "Edit and sign PDFs and office documents securely",
        "Manage backups and archives in line with retention rules",
        "Prevent metadata and hidden-content leaks before sharing files",
        "Conduct client communication and file exchange over encrypted channels",
        "Protect evidence and archive files with checksums and retention rules"
      ]
    },
    "distros": [
      {
        "id": "ubuntu",
        "reason": {
          "tr": "Uzun destekli LTS, geniş uyumluluk ve kolay uzaktan destek ile küçük hukuk büroları için dengeli seçim.",
          "en": "A balanced choice for small practices with long-supported LTS, wide compatibility, and easy remote support."
        }
      },
      {
        "id": "debian",
        "reason": {
          "tr": "Kararlı paketler ve güvenlik güncellemeleriyle belge arşivi ve dosya sunucusu için güvenilir taban.",
          "en": "A reliable base for document archives and file servers with stable packages and security updates."
        }
      },
      {
        "id": "linux-mint",
        "reason": {
          "tr": "Tanıdık masaüstü, düşük bakım ihtiyacı ve kolay yazıcı/tarayıcı kurulumuyla tek kişilik bürolara uygun.",
          "en": "Suitable for solo practices with a familiar desktop, low maintenance, and easy printer/scanner setup."
        }
      },
      {
        "id": "fedora",
        "reason": {
          "tr": "Güncel güvenlik yamaları ve güçlü şifreleme araçlarıyla yoğun e-posta ve belge işleyen hukuk bürolarına uygundur.",
          "en": "Suited to law offices handling heavy email and document workloads with current security patches and strong encryption tools."
        }
      },
      {
        "id": "pardus",
        "reason": {
          "tr": "Yerel dil desteği, kararlı Debian tabanı ve kamu sistemleriyle uyumluluğuyla adliye ve kamu işlemleri yoğun bürolara uygundur.",
          "en": "Fits offices with heavy court and public-sector filings thanks to local language support, a stable Debian base, and compatibility with official systems."
        }
      },
      {
        "id": "zorin-os",
        "reason": {
          "tr": "Tanıdık masaüstü ve hazır ofis araçlarıyla Windows'tan geçen sekreterya ve avukat yardımcılarının uyum süresini kısaltır.",
          "en": "Shortens the adjustment time for secretarial and paralegal staff moving from Windows with a familiar desktop and ready office tools."
        }
      }
    ],
    "apps": [
      {
        "id": "libreoffice",
        "role": {
          "tr": "Dilekçe, sözleşme, sadeleştirilmiş metin ve tablo hazırlamak için ana ofis paketi.",
          "en": "Primary office suite for petitions, contracts, redacted texts, and tables."
        }
      },
      {
        "id": "okular",
        "role": {
          "tr": "Dava dosyalarını, kararları ve taranmış belgeleri görüntülemek, not almak için.",
          "en": "View case files, decisions, and scanned documents and add notes."
        }
      },
      {
        "id": "pdf-arranger",
        "role": {
          "tr": "PDF birleştirme, sayfa çıkarma, döndürme ve sıralama işlemleri için.",
          "en": "Merge, extract, rotate, and reorder PDF pages."
        }
      },
      {
        "id": "keepassxc",
        "role": {
          "tr": "Müvekkil portalları, e-imza ve e-posta parolalarını şifreli kasada tutmak için.",
          "en": "Keep client portal, e-signature, and email passwords in an encrypted vault."
        }
      },
      {
        "id": "thunderbird",
        "role": {
          "tr": "Birden fazla e-posta hesabını yönetmek, PGP şifreleme ve imza kullanmak için.",
          "en": "Manage multiple email accounts and use PGP encryption and signing."
        }
      },
      {
        "id": "nextcloud",
        "role": {
          "tr": "Büro içi dosya paylaşımı ve sürüm geçmişini kendi sunucunuzda tutmak için.",
          "en": "Keep in-office file sharing and version history on your own server."
        }
      },
      {
        "id": "cryptomator",
        "role": {
          "tr": "Bulut senkronizasyonu öncesi müvekkil dosyalarını uçtan uca şifrelemek için.",
          "en": "Encrypt client files end to end before cloud sync."
        }
      },
      {
        "id": "tesseract-ocr",
        "role": {
          "tr": "Taranmış kararları aranabilir metne dönüştürmek için.",
          "en": "Turn scanned judgments into searchable text."
        }
      },
      {
        "id": "ocrmypdf",
        "role": {
          "tr": "Taranmış PDF dosyalarına aranabilir metin katmanı ekleyen komut satırı aracı.",
          "en": "A command-line tool that adds a searchable text layer to scanned PDF files."
        }
      },
      {
        "id": "stirling-pdf",
        "role": {
          "tr": "PDF birleştirme, bölme, sıkıştırma ve dönüştürme işlemlerini tarayıcıda yapan kendi sunucunuza kurulabilir araç seti.",
          "en": "A self-hosted browser-based toolkit for merging, splitting, compressing, and converting PDFs."
        }
      },
      {
        "id": "qpdf",
        "role": {
          "tr": "PDF dosyalarını birleştirmek, şifrelemek ve yapısal olarak dönüştürmek için komut satırı aracı.",
          "en": "A command-line tool for structurally transforming, merging, splitting, and encrypting PDF files."
        }
      },
      {
        "id": "cryptpad",
        "role": {
          "tr": "Belgeleri, tabloları ve görev panolarını uçtan uca şifreli olarak paylaşmayı sağlayan web platformu.",
          "en": "A web platform for sharing documents, spreadsheets, and task boards with end-to-end encryption."
        }
      },
      {
        "id": "element",
        "role": {
          "tr": "Matrix protokolü üzerinde çalışan, uçtan uca şifreli mesajlaşma istemcisi.",
          "en": "An end-to-end encrypted messaging client built on the Matrix protocol."
        }
      },
      {
        "id": "signal-desktop",
        "role": {
          "tr": "Signal uygulamasının masaüstü istemcisi; uçtan uca şifreli mesaj ve aramalar.",
          "en": "The desktop client for Signal, with end-to-end encrypted messages and calls."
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
        "id": "joplin",
        "role": {
          "tr": "Markdown tabanlı notları uçtan uca şifreli eşitlemeyle cihazlar arasında tutan not uygulaması.",
          "en": "A Markdown note-taking app that syncs end-to-end encrypted notes across devices."
        }
      }
    ],
    "extras": [
      {
        "id": "veracrypt",
        "role": {
          "tr": "Harici disklerde dava arşivini şifrelemek için."
        }
      },
      {
        "id": "gnupg",
        "role": {
          "tr": "Belge ve e-posta imzalama ile şifreleme için."
        }
      },
      {
        "id": "syncthing",
        "role": {
          "tr": "Büro cihazları arasında şifreli olmayan yerel eşitleme yerine kontrollü dosya aktarımı için."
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
        "id": "flameshot",
        "role": {
          "tr": "Anında ok, metin ve bulanıklaştırma ekleyebilen hızlı ekran görüntüsü aracı.",
          "en": "Intuitive screenshot utility with instant annotations, blur, arrows, and clipboard export."
        }
      },
      {
        "id": "timeshift",
        "role": {
          "tr": "Sistem dosyalarının anlık görüntülerini alarak olası sorunlarda sistemi geri döndüren yedekleme aracı.",
          "en": "System restore utility creating incremental filesystem snapshots via rsync or BTRFS."
        }
      }
    ],
    "steps": [
      {
        "title": {
          "tr": "Dosya ve erişim envanteri",
          "en": "Inventory files and access"
        },
        "text": {
          "tr": "Müvekkil dosyalarının nerede tutulduğunu, kimlerin eriştiğini, hangi belgelerin taranmış olduğunu ve yasal saklama sürelerini çıkarın; gereksiz erişimleri kapatın.",
          "en": "Map where client files are stored, who can access them, which documents are scanned, and legal retention periods; close unnecessary access."
        }
      },
      {
        "title": {
          "tr": "Şifreli kasa ve yedek kurun",
          "en": "Set up encrypted vaults and backups"
        },
        "text": {
          "tr": "KeePassXC kasası oluşturun, dizüstü diskini şifreleyin ve 3-2-1 yedek kuralına uygun en az iki kopyayı farklı ortamlarda saklayın.",
          "en": "Create a KeePassXC vault, encrypt laptop disks, and keep at least two copies on different media following the 3-2-1 backup rule."
        }
      },
      {
        "title": {
          "tr": "Belge iş akışını taşıyın",
          "en": "Move the document workflow"
        },
        "text": {
          "tr": "Sözleşme ve dilekçe şablonlarını LibreOffice ile açıp düzenlenebilirliği kontrol edin; PDF düzenleme, birleştirme ve OCR adımlarını test edin.",
          "en": "Open contract and petition templates in LibreOffice and check editability; test PDF editing, merging, and OCR steps."
        }
      },
      {
        "title": {
          "tr": "E-posta güvenliğini güçlendirin",
          "en": "Harden email security"
        },
        "text": {
          "tr": "Thunderbird'de hesapları kurun, iki adımlı doğrulamayı açın ve mümkünse PGP anahtarı oluşturup imza/şifreleme ayarlarını deneyin.",
          "en": "Configure accounts in Thunderbird, enable two-factor authentication, and if possible create a PGP key and test signing/encryption."
        }
      },
      {
        "title": {
          "tr": "Mahkeme ve kurum uyumluluğunu test edin",
          "en": "Test court and institutional compatibility"
        },
        "text": {
          "tr": "UYAP benzeri sistemlere tarayıcı erişimini, e-imza tokenını ve resmî PDF yükleme kurallarını pilot dosyada deneyin; sorun çıkan adımlar için prosedür yazın.",
          "en": "Test browser access to court systems, the e-signature token, and official PDF upload rules on a pilot file; document procedures for any failing step."
        }
      },
      {
        "title": {
          "tr": "Personel eğitimi ve erişim devri",
          "en": "Staff training and handover"
        },
        "text": {
          "tr": "Büro personeline parola hijyeni, şüpheli ekler ve yedekten geri yükleme eğitimi verin; ayrılan personelin erişimini kaldırma prosedürünü yazılı hale getirin.",
          "en": "Train staff on password hygiene, suspicious attachments, and restoring from backup; document the procedure for revoking access when someone leaves."
        }
      },
      {
        "title": {
          "tr": "Meta veri temizliği ve kırmızıya boyama standardı koyun",
          "en": "Set a metadata-cleaning and redaction standard"
        },
        "text": {
          "tr": "PDF ve ofis belgelerini paylaşmadan önce yazar, yorum ve düzenleme geçmişini temizleyin; gerçek kırmızıya boyama yapılmış PDF'i ayrı bir araçla doğrulayıp görsel kontrol edin.",
          "en": "Before sharing PDFs or office documents, remove author, comment, and revision data; verify a truly redacted PDF with a separate tool and inspect it visually."
        }
      },
      {
        "title": {
          "tr": "Müvekkil dosya paylaşım portalını kurun",
          "en": "Set up a client file-sharing portal"
        },
        "text": {
          "tr": "Nextcloud veya CryptPad üzerinden süreli bağlantı, indirme sayısı sınırı ve parola koruması olan paylaşım akışı oluşturun; paylaşım günlüğünü kimin eriştiğini gösterecek şekilde tutun.",
          "en": "Create a sharing flow with expiring links, download limits, and password protection via Nextcloud or CryptPad; keep a sharing log that shows who accessed each file."
        }
      },
      {
        "title": {
          "tr": "Delil dosyalarında sağlama toplamı ve zincir kaydı tutun",
          "en": "Keep checksums and chain-of-custody records for evidence"
        },
        "text": {
          "tr": "Dijital delil dosyasının sha256 değerini alın, kopyalama tarihini ve işlemi kaydedin; orijinali salt okunur ortamda saklayıp üzerinde çalışmak için doğrulanmış kopya kullanın.",
          "en": "Compute the sha256 value of digital evidence, record the copy date and operation, store the original on read-only media, and work from a verified copy."
        }
      },
      {
        "title": {
          "tr": "Mahkeme e-ileti ve resmî sistemleri test edin",
          "en": "Test court e-filing and official systems"
        },
        "text": {
          "tr": "UYAP, e-imza, tarayıcı eklentileri ve PDF imzalama adımlarını gerçek bir dosya üzerinde deneyin; Java veya tarayıcı sürümü gerektiren sistemler için ayrı bir sanal makine düşünün.",
          "en": "Test e-filing, e-signature, browser extensions, and PDF signing on a real case file; consider a separate virtual machine for systems that require specific Java or browser versions."
        }
      },
      {
        "title": {
          "tr": "Mobil cihaz ve uzaktan çalışma güvenliğini tamamlayın",
          "en": "Complete mobile-device and remote-work security"
        },
        "text": {
          "tr": "Dizüstü ve telefonlarda disk şifrelemesini açın, ekran kilidini zorunlu kılın ve kayıp cihazda oturum kapatma/uzaktan silme adımını yazılı hale getirin; halka açık Wi-Fi'de VPN kullanın.",
          "en": "Enable disk encryption and mandatory screen locks on laptops and phones, document session revocation and remote wipe for lost devices, and use a VPN on public Wi-Fi."
        }
      },
      {
        "title": {
          "tr": "Saklama süresi ve güvenli imha planı yapın",
          "en": "Plan retention periods and secure destruction"
        },
        "text": {
          "tr": "Dava ve mevzuat bazında saklama sürelerini belirleyin; süresi dolan dijital ve kâğıt dosyaların güvenli imha yöntemini, imha tutanağını ve yedeklerden silinme kuralını yazın.",
          "en": "Define retention periods by case type and regulation; document the secure destruction method, destruction record, and backup deletion rule for expired digital and paper files."
        }
      }
    ],
    "commands": [
      {
        "label": {
          "tr": "Ubuntu / Mint",
          "en": "Ubuntu / Mint"
        },
        "cmd": "sudo apt install libreoffice thunderbird keepassxc okular",
        "note": {
          "tr": "Temel büro ve güvenlik araçları.",
          "en": "Core office and security tools."
        }
      },
      {
        "label": {
          "tr": "Flatpak",
          "en": "Flatpak"
        },
        "cmd": "flatpak install flathub org.cryptomator.Cryptomator org.keepassxc.KeePassXC",
        "note": {
          "tr": "Bulut öncesi dosya şifreleme için Cryptomator.",
          "en": "Cryptomator for pre-cloud file encryption."
        }
      },
      {
        "label": {
          "tr": "Belge dönüştürme",
          "en": "Document conversion"
        },
        "cmd": "tesseract taranan-belge.png cikti -l tur+eng",
        "note": {
          "tr": "Taranmış görselden OCR metni üretir.",
          "en": "Generates OCR text from a scanned image."
        }
      },
      {
        "label": {
          "tr": "OCRmyPDF — APT (Debian/Ubuntu)",
          "en": "OCRmyPDF — APT (Debian/Ubuntu)"
        },
        "cmd": "sudo apt install ocrmypdf",
        "note": {
          "tr": "OCRmyPDF için doğrulanmış kurulum komutu.",
          "en": "Verified install command for OCRmyPDF."
        }
      },
      {
        "label": {
          "tr": "Stirling PDF — Docker",
          "en": "Stirling PDF — Docker"
        },
        "cmd": "docker run -d --name stirling-pdf -p 8080:8080 stirlingtools/stirling-pdf:latest",
        "note": {
          "tr": "Stirling PDF için doğrulanmış kurulum komutu.",
          "en": "Verified install command for Stirling PDF."
        }
      },
      {
        "label": {
          "tr": "QPDF — APT (Debian/Ubuntu)",
          "en": "QPDF — APT (Debian/Ubuntu)"
        },
        "cmd": "sudo apt install qpdf",
        "note": {
          "tr": "QPDF için doğrulanmış kurulum komutu.",
          "en": "Verified install command for QPDF."
        }
      }
    ],
    "checklist": {
      "tr": [
        "Disk şifreleme açıldı",
        "Parola kasası ve yedek oluşturuldu",
        "Şablonlar ve PDF akışı test edildi",
        "E-posta iki adımlı doğrulama açıldı",
        "E-imza ve resmî sistem erişimi doğrulandı",
        "Paylaşım öncesi meta veri temizliği ve redaction doğrulandı",
        "Müvekkil dosya portalı süreli ve parola korumalı bağlantılarla çalışıyor",
        "Delil dosyalarında sha256 ve zincir kaydı tutuluyor",
        "Mahkeme/e-imza sistemi gerçek dosyayla test edildi",
        "Saklama süresi ve güvenli imha tutanağı hazır"
      ],
      "en": [
        "Disk encryption enabled",
        "Password vault and backup created",
        "Templates and PDF workflow tested",
        "Email two-factor authentication enabled",
        "E-signature and official system access verified",
        "Pre-sharing metadata cleaning and redaction verified",
        "Client file portal works with expiring, password-protected links",
        "sha256 and chain-of-custody records kept for evidence files",
        "Court/e-signature system tested with a real case file",
        "Retention period and secure destruction record ready"
      ]
    },
    "pitfalls": {
      "tr": [
        "Müvekkil dosyalarını parolasız harici diskte taşımak meslek sırrını riske atar.",
        "Yedeklerin şifrelenmemesi kayıp durumunda ikinci bir ihlal yaratır.",
        "Resmî sistemlerin tarayıcı gereksinimlerini önceden test etmemek son teslim gününde sorun çıkarır.",
        "Kırmızıya boyanan metni yalnızca siyah dikdörtgenle kapatmak, PDF içindeki gizli metnin kopyalanmasını engellemez.",
        "Müvekkil belgelerini kişisel e-posta veya şifresiz mesajlaşma ile göndermek gizlilik ihlali doğurur.",
        "Delil dosyasının orijinalini üzerinde çalışarak değiştirmek delilin geçerliliğini zedeler."
      ],
      "en": [
        "Carrying client files on an unencrypted external drive risks confidentiality.",
        "Unencrypted backups create a second breach if the drive is lost.",
        "Not testing official systems' browser requirements causes problems on filing day.",
        "Covering redacted text with a black rectangle alone does not stop hidden text inside the PDF from being copied.",
        "Sending client documents via personal email or unencrypted messaging creates a confidentiality breach.",
        "Working directly on the original evidence file alters it and undermines its admissibility."
      ]
    },
    "articles": [
      "privacy-and-security-guide",
      "opsec-and-digital-privacy-guide",
      "microsoft-office-to-libreoffice-migration",
      "linux-backup-and-data-recovery",
      "public-sector-open-source-migration",
      "open-source-office-productivity-guide",
      "self-hosted-cloud-photos-nextcloud-immich",
      "digital-forensics-incident-response-guide",
      "windows-macos-privacy-hardening-guide",
      "linux-terminal-guide"
    ],
    "categories": [
      "office",
      "privacy",
      "system",
      "internet",
      "networking",
      "desktop"
    ],
    "related": [
      "government",
      "finance",
      "office",
      "smallbusiness",
      "remote",
      "privacy"
    ]
  }
]);
