window.LP = window.LP || {};

LP.data.addArticles([
{
    id: "public-sector-open-source-migration",
    category: "office-public",
    pinned: true,
    order: 3,
    icon: "briefcase",
    tone: "plum",
    published: "2026-12-24",
    updated: "2026-12-24",
    readingTime: 33,
    level: { tr: "Orta", en: "Intermediate" },
    title: {
      tr: "Kamu Kurumları İçin Açık Kaynak ve Linux'a Geçiş Yol Haritası",
      en: "Open Source and Linux Migration Roadmap for Public Institutions"
    },
    summary: {
      tr: "Envanterden pilota, Pardus ve yerel destek ekosisteminden eğitim ve ölçüme kadar kamu kurumları için aşamalı, düşük riskli ve sürdürülebilir bir açık kaynak geçiş rehberi.",
      en: "A phased, low-risk, and sustainable open-source migration guide for public institutions — from inventory and pilots to Pardus, the local support ecosystem, training, and measurement."
    },
    highlights: {
      tr: [
        "Maliyet değil, dijital bağımsızlık ve süreklilik odaklı gerekçelendirme",
        "Envanter, öncelik matrisi ve pilot birim seçimi",
        "Pardus, Active Directory entegrasyonu, dosya biçimleri ve güvenlik politikası",
        "12 aylık aşamalı yol haritası, başarı ölçütleri ve sık yapılan hatalar"
      ],
      en: [
        "A case built on digital sovereignty and continuity, not just cost",
        "Inventory, priority matrix, and picking the pilot unit",
        "Pardus, Active Directory integration, file formats, and security policy",
        "A phased 12-month roadmap, success metrics, and common mistakes"
      ]
    },
    tags: {
      tr: ["Kamu", "Açık Kaynak", "Linux", "Pardus", "Dijital Bağımsızlık", "Geçiş"],
      en: ["Public Sector", "Open Source", "Linux", "Pardus", "Digital Sovereignty", "Migration"]
    },
    sections: [
      {
        id: "why-independence",
        icon: "shield-check",
        title: {
          tr: "Neden bağımsızlık? Maliyetten önce egemenlik ve süreklilik",
          en: "Why independence? Sovereignty and continuity before cost"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "Bir kamu kurumunun açık kaynağa geçme gerekçesi yalnızca lisans ücretlerinden tasarruf değildir. Asıl mesele, kamu hizmetinin dayandığı yazılımın incelenebilir, değiştirilebilir ve uzun vadede erişilebilir olmasıdır. Kapalı bir ürünün fiyatı değişebilir, satıcısı lisans politikasını güncelleyebilir ya da ürünü tamamen kaldırabilir; kamuoyu ise kesintisiz hizmet bekler.",
              en: "The case for open source in a public institution is not only about saving licence fees. The real question is whether the software that public services depend on can be inspected, modified, and kept accessible over the long term. A proprietary product's price can change, its vendor can revise licensing terms or discontinue it entirely, while the public expects uninterrupted service."
            }
          },
          {
            type: "list",
            items: [
              {
                tr: "Denetlenebilirlik ve güvenlik: kaynak kodu açık yazılım bağımsız uzmanlarca incelenebilir; güvenlik açıkları daha hızlı görünür ve yamalar şeffaf biçimde yayımlanır.",
                en: "Auditability and security: open-source code can be reviewed by independent experts; vulnerabilities surface faster and patches are published transparently."
              },
              {
                tr: "Bütçe öngörülebilirliği: lisans başına ödenen bedeller yerine destek, eğitim, entegrasyon ve geliştirme gibi somut hizmetlere yatırım yapılır.",
                en: "Budget predictability: money goes to tangible services such as support, training, integration, and development instead of per-seat licence fees."
              },
              {
                tr: "Dijital egemenlik: veri ve altyapı üzerindeki kontrol artar; kritik hizmetlerde yabancı tek bir tedarikçiye bağımlılık azalır.",
                en: "Digital sovereignty: control over data and infrastructure grows; dependence on a single foreign vendor for critical services decreases."
              },
              {
                tr: "Yerel ekosistem: Pardus, yerel çözüm ortakları, geliştiriciler, üniversiteler ve topluluklar üzerinden sürdürülebilir bir tedarik ağı oluşur.",
                en: "Local ecosystem: a sustainable supplier network forms around Pardus, local solution partners, developers, universities, and communities."
              },
              {
                tr: "Süreklilik: kaynak kod ve açık standartlar sayesinde kurum, kullandığı yazılımın geleceğini kendi ihtiyaçlarına göre belirleyebilir.",
                en: "Continuity: source code and open standards let the institution shape the future of its software around its own needs."
              }
            ]
          },
          {
            type: "callout",
            tone: "info",
            title: {
              tr: "Geçiş bir kurulum işi değil, yönetişim ve değişim yönetimi işidir",
              en: "Migration is governance and change management, not an installation task"
            },
            text: {
              tr: "Açık kaynak kalıcı başarı ancak üst yönetim sahiplenmesi, net bir politika, kullanıcı eğitimi ve güçlü bir destek masasıyla mümkün olur. Aksi halde pilotlar gösteri olarak kalır ve kurum birkaç yıl içinde eski düzene geri döner.",
              en: "Lasting open-source success requires executive ownership, a clear policy, user training, and a strong support desk. Otherwise pilots remain demonstrations and the institution drifts back to its old setup within a few years."
            }
          }
        ]
      },
      {
        id: "inventory",
        icon: "list",
        title: {
          tr: "1. Envanter: Ne kullanılıyor, kimin için, ne kadar kritik?",
          en: "1. Inventory: what is used, by whom, and how critical is it?"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "Göç planı bir envanterle başlar. Hangi cihazların, hangi yazılımların ve hangi bağımlılıkların kullanıldığını bilmeden yapılan geçişler, pilot sırasında ortaya çıkan sürprizlerle yavaşlar. Envanteri yalnızca bilişim ekibi doldurmamalı; her birimin günlük iş akışını anlatan sorumluları da katkı vermelidir.",
              en: "A migration plan starts with an inventory. Migrations carried out without knowing which devices, applications, and dependencies are in use slow down as surprises surface during the pilot. The inventory should not be filled in by the IT team alone; owners who understand each unit's daily workflows must contribute too."
            }
          },
          {
            type: "table",
            headers: {
              tr: ["Varlık türü", "Toplanacak bilgiler", "Neden önemli?"],
              en: ["Asset type", "Information to collect", "Why it matters"]
            },
            rows: {
              tr: [
                ["Donanım", "Yaş, marka/model, CPU, RAM, disk türü (SSD/HDD), TPM, güvenli önyükleme, yazıcı ve tarayıcılar", "Uyumluluk ve yenileme maliyeti belirlenir; Pardus'un hafif masaüstü eski cihazlarda da kullanılabilir."],
                ["İşletim sistemi ve lisanslar", "Windows sürümü, lisans bitiş tarihleri, kurulu yazılım listesi, destek ömrü", "Öncelik ve bütçe planı çıkar; lisans yenileme tarihleri göç için doğal son tarih oluşturur."],
                ["Uygulamalar", "Masaüstü uygulamaları, tarayıcı tabanlı sistemler, özel yazılımlar, eklentiler, makrolar", "Linux karşılığı olanlar, web tabanlılar ve kritik özel yazılımlar birbirinden ayrılır."],
                ["Veri ve dosyalar", "Paylaşılan sürücüler, belge arşivi, e-posta, veritabanları, arşiv biçimleri", "Taşıma yöntemi, erişim yetkileri ve biçim dönüşümü planlanır."],
                ["Bağımlılıklar", "Active Directory/LDAP, tek oturum açma (SSO), VPN, e-imza, akıllı kart, ağ sürücüleri", "Teknik entegrasyon ihtiyacını gösterir; en çok sürpriz bu başlıktan çıkar."],
                ["Kullanıcılar ve roller", "Departman, çalışma biçimi, mobil/uzak erişim, erişilebilirlik ihtiyaçları", "Eğitim planı ve pilot birim seçimi için temel oluşturur."]
              ],
              en: [
                ["Hardware", "Age, make/model, CPU, RAM, disk type (SSD/HDD), TPM, Secure Boot, printers and scanners", "Determines compatibility and refresh cost; Pardus's lightweight desktop can run on older machines."],
                ["Operating systems and licences", "Windows version, licence expiry dates, installed software list, support lifecycle", "Drives priorities and budgeting; licence renewal dates create natural migration deadlines."],
                ["Applications", "Desktop apps, browser-based systems, custom software, add-ins, macros", "Separates apps with Linux equivalents, web-based systems, and critical custom software."],
                ["Data and files", "Shared drives, document archive, email, databases, archive formats", "Plans the migration method, access permissions, and format conversion."],
                ["Dependencies", "Active Directory/LDAP, single sign-on (SSO), VPN, e-signature, smart cards, network drives", "Reveals technical integration needs; most surprises come from this category."],
                ["Users and roles", "Department, working style, mobile/remote access, accessibility needs", "Forms the basis for training plans and pilot unit selection."]
              ]
            }
          },
          {
            type: "checklist",
            items: [
              {
                tr: "Hangi iş süreçleri gerçekten Windows'a veya belirli bir masaüstü uygulamasına bağımlı?",
                en: "Which business processes truly depend on Windows or a specific desktop application?"
              },
              {
                tr: "Hangi uygulamalar tarayıcı üzerinden çalışabiliyor ve modern bir tarayıcıyla uyumlu mu?",
                en: "Which applications work in a browser, and are they compatible with a modern browser?"
              },
              {
                tr: "Kritik veriler nerede tutuluyor; yedekleri düzenli alınıyor ve geri yüklenebiliyor mu?",
                en: "Where is critical data stored, and are backups taken regularly and restorable?"
              },
              {
                tr: "E-imza, akıllı kart, tarayıcı ve özel yazıcılar Linux'ta resmî olarak destekleniyor mu?",
                en: "Are e-signature, smart cards, scanners, and special printers officially supported on Linux?"
              },
              {
                tr: "Lisans sözleşmeleri hangi tarihte yenileniyor; hangi yazılımlar artık kullanılmıyor?",
                en: "When do licence agreements renew, and which software is no longer used?"
              },
              {
                tr: "Kullanıcıların hangi erişilebilirlik, dil veya mobil çalışma ihtiyaçları var?",
                en: "What accessibility, language, or mobile working needs do users have?"
              },
              {
                tr: "Şu anda kaç farklı masaüstü sürümü ve kaç farklı yazılım sürümü destekleniyor?",
                en: "How many desktop editions and software versions are currently supported?"
              },
              {
                tr: "Pilot için hangi birim hevesli, temsil edici ve geri bildirim vermeye açık?",
                en: "Which unit is enthusiastic, representative, and willing to give feedback for the pilot?"
              }
            ]
          },
          {
            type: "callout",
            tone: "tip",
            title: {
              tr: "Önce pilot birimini seçin",
              en: "Choose the pilot unit first"
            },
            text: {
              tr: "Tüm kurumu aynı anda taşımak yerine hevesli, temsil edici ve destek alabilecek 20–50 kişilik bir birimle başlayın. Pilotun amacı teknik riski ölçmek, eğitim malzemesini sahada test etmek ve sonraki dalgalar için gerçekçi bir süre tahmini çıkarmaktır.",
              en: "Instead of migrating the whole institution at once, start with an enthusiastic, representative unit of 20–50 people that can get support. The pilot's purpose is to measure technical risk, test training material in the field, and produce a realistic effort estimate for later waves."
            }
          }
        ]
      },
      {
        id: "priority-matrix",
        icon: "grid-2x2",
        title: {
          tr: "2. Öncelik matrisi: Neyle başlamalı?",
          en: "2. Priority matrix: what to migrate first?"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "Her uygulama aynı riski taşımaz. Geçişi düşük riskli ve yüksek görünürlüklü işlerden başlatmak hem kullanıcı güvenini kazanır hem de ekibin deneyim kazanmasını sağlar. Kritik uzman yazılımları ise ayrı bir planla, en sonda ele alınmalıdır.",
              en: "Not every application carries the same risk. Starting with low-risk, high-visibility work builds user confidence and gives the team experience. Critical specialist software should be handled last, with its own plan."
            }
          },
          {
            type: "table",
            headers: {
              tr: ["Öncelik", "Tipik örnekler", "Geçiş yaklaşımı"],
              en: ["Priority", "Typical examples", "Migration approach"]
            },
            rows: {
              tr: [
                ["Hızlı kazanımlar (düşük risk, yüksek fayda)", "Tarayıcı, ofis paketi, PDF okuyucu, arşiv yöneticisi, parola yöneticisi", "İlk dalgada taşınır; kullanıcılar kısa sürede farkı görür ve güven artar."],
                ["Web tabanlı kurumsal uygulamalar", "İnsan kaynakları, talep, randevu ve ödeme sistemlerinin tarayıcı arayüzleri", "Tarayıcı uyumluluğu test edilir; çoğu zaman istemci tarafında değişiklik gerekmez."],
                ["Linux desteği olan ticari yazılımlar", "Muhasebe, CAD veya güvenlik ürünlerinin Linux sürümleri", "Tedarikçiyle lisans ve destek sözleşmesi Linux'u kapsayacak şekilde güncellenir."],
                ["Kritik uzman yazılımları", "Masaüstü muhasebe, ERP istemcisi, özel yazılım, sürücü gerektiren donanımlar", "En sona bırakılır; alternatif, web sürümü, sanallaştırma veya istisna cihazı değerlendirilir."],
                ["Donanım ve gömülü sistemler", "Yazıcılar, tarayıcılar, kart okuyucular, tıbbi veya laboratuvar cihazları", "Üretici desteği ve Linux uyumluluğu ayrıca doğrulanır; gerekiyorsa ayrı ağ segmenti planlanır."]
              ],
              en: [
                ["Quick wins (low risk, high value)", "Browser, office suite, PDF reader, archive manager, password manager", "Migrate in the first wave; users see the difference quickly and confidence grows."],
                ["Web-based institutional applications", "Browser front ends for HR, requests, appointments, and payment systems", "Test browser compatibility; most of the time no client-side change is needed."],
                ["Commercial software with Linux support", "Linux editions of accounting, CAD, or security products", "Update licensing and support contracts with the vendor to cover Linux."],
                ["Critical specialist software", "Desktop accounting, ERP clients, custom software, hardware with drivers", "Leave until last; evaluate an alternative, web version, virtualisation, or an exception device."],
                ["Hardware and embedded systems", "Printers, scanners, card readers, medical or laboratory devices", "Verify vendor support and Linux compatibility separately; plan a separate network segment if needed."]
              ]
            }
          },
          {
            type: "steps",
            items: [
              {
                tr: "Dalga 0 — Pilot ve teknik altyapı: test laboratuvarı, standart masaüstü imajı, destek akışı ve ölçüm araçları.",
                en: "Wave 0 — Pilot and technical foundation: test lab, standard desktop image, support workflow, and measurement tools."
              },
              {
                tr: "Dalga 1 — Gönüllü birimler ve yaygın ofis işleri: tarayıcı, ofis, e-posta ve dosya paylaşımı ağırlıklı kullanıcılar.",
                en: "Wave 1 — Volunteer units and common office work: users whose day is mainly browser, office, email, and file sharing."
              },
              {
                tr: "Dalga 2 — Kritik olmayan idari birimler: envanteri ve bağımlılıkları netleşmiş, standart iş akışlarına sahip ekipler.",
                en: "Wave 2 — Non-critical administrative units: teams with clear inventories, dependencies, and standard workflows."
              },
              {
                tr: "Dalga 3 — Özel gereksinimli birimler ve istisnalar: kritik uzman yazılımı veya özel donanımı olan birimler için çözüm veya istisna kararı.",
                en: "Wave 3 — Units with special requirements and exceptions: decide on a solution or exception for units with critical specialist software or hardware."
              }
            ]
          },
          {
            type: "callout",
            tone: "warn",
            title: {
              tr: "Her şeyi aynı anda taşımayın",
              en: "Do not migrate everything at once"
            },
            text: {
              tr: "Büyük patlama (big bang) geçişleri, tek bir kritik uyumsuzluk yüzünden bütün projeyi durdurabilir. Dalgalara ayırmak, her dalgada öğrenilenleri bir sonrakine taşımayı ve sorun çıktığında sınırlı sayıda kullanıcıyı etkilemeyi sağlar. Geri dönüş planı olmayan bir geçiş dalgası başlatmayın.",
              en: "Big-bang migrations can stall the entire project because of one critical incompatibility. Splitting into waves lets lessons from each wave feed the next and limits impact to a small group if something goes wrong. Never start a migration wave without a rollback plan."
            }
          }
        ]
      },
      {
        id: "pardus-ecosystem",
        icon: "layers",
        title: {
          tr: "3. Pardus ve yerel destek ekosistemi",
          en: "3. Pardus and the local support ecosystem"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "Türkiye'de kamu kurumları için en hazır seçenek Pardus'tur. TÜBİTAK ULAKBİM tarafından geliştirilen Pardus, Debian tabanlıdır; varsayılan olarak Xfce, ayrıca GNOME seçeneğiyle gelir. APT paket yönetimini ve Flatpak'i destekler; Türkçe belgeler, yerel depolar ve kurumsal destek sunar. Kamu kurumlarında yaygın kullanımı ve yerel çözüm ortakları, geçiş sürecinde destek bulmayı kolaylaştırır.",
              en: "In Türkiye, Pardus is the readiest option for public institutions. Developed by TÜBİTAK ULAKBİM, Pardus is Debian-based and ships with Xfce by default and a GNOME option. It supports APT package management and Flatpak, and offers Turkish documentation, local repositories, and institutional support. Its widespread use in the public sector and local solution partners make it easier to find help during migration."
            }
          },
          {
            type: "list",
            items: [
              {
                tr: "Debian tabanlı, istikrarlı paket tabanı ve geniş APT ekosistemi; mevcut Debian paketleri ve sunucu araçlarıyla uyumluluk.",
                en: "A stable Debian-based package base and a broad APT ecosystem; compatibility with existing Debian packages and server tooling."
              },
              {
                tr: "Xfce ile düşük kaynak kullanan tanıdık masaüstü, isteyen birimler için GNOME seçeneği.",
                en: "A familiar, low-resource Xfce desktop, with a GNOME option for units that prefer it."
              },
              {
                tr: "TÜBİTAK ULAKBİM desteği, Pardus gönüllü topluluğu ve çözüm ortakları üzerinden kurumsal destek ve eğitim imkânı.",
                en: "Institutional support and training through TÜBİTAK ULAKBİM, the Pardus volunteer community, and solution partners."
              },
              {
                tr: "Eğitim kurumları için Pardus ETAP gibi akıllı tahta ve sınıf ortamlarına yönelik çözümler.",
                en: "Solutions for education such as Pardus ETAP for interactive whiteboards and classroom environments."
              },
              {
                tr: "Türkçe belgeler, yerel hata bildirimi, kurumsal dönüşüm rehberleri ve kamu kurumlarındaki saha deneyimi.",
                en: "Turkish documentation, local bug reporting, institutional transformation guides, and field experience from public institutions."
              }
            ]
          },
          {
            type: "p",
            text: {
              tr: "Kurum içinde tek bir standart masaüstü sürümü belirlemek bakım, güncelleme ve destek maliyetini belirgin şekilde düşürür. Farklı dağıtımları yalnızca özel donanım veya yazılım gerektiren birimlerde istisna olarak kullanın. Özel bir gereksinim yoksa Linux Mint, Fedora Workstation, openSUSE Leap veya Debian gibi seçenekler de teknik olarak değerlendirilebilir; ancak her ek masaüstü ailesi destek yükünü artırır.",
              en: "Standardising on one desktop release inside the institution clearly lowers maintenance, update, and support costs. Use other distributions only as exceptions for units with special hardware or software needs. Where there is no specific requirement, options such as Linux Mint, Fedora Workstation, openSUSE Leap, or Debian can also be evaluated technically; however, every additional desktop family increases the support burden."
            }
          },
          {
            type: "links",
            title: {
              tr: "Pardus ve ilgili kaynaklar",
              en: "Pardus and related resources"
            },
            items: [
              {
                href: "distro.html?id=pardus",
                label: { tr: "Pardus dağıtım künyesi", en: "Pardus distribution profile" },
                text: { tr: "Paket yöneticisi, masaüstü seçenekleri ve kurulum notları", en: "Package manager, desktop options, and installation notes" }
              },
              {
                href: "https://www.pardus.org.tr/",
                external: true,
                label: "Pardus",
                text: { tr: "Resmî indirme, belge ve destek sayfası", en: "Official download, documentation, and support site" }
              },
              {
                href: "https://pardus.org.tr/pardus-donusum",
                external: true,
                label: { tr: "Pardus Dönüşüm", en: "Pardus Transformation" },
                text: { tr: "Kamu kurumları için dönüşüm ve geçiş bilgileri", en: "Transformation and migration information for public institutions" }
              },
              {
                href: "why.html#public-sector",
                label: { tr: "Neden açık kaynak ve Linux?", en: "Why open source and Linux?" },
                text: { tr: "Kamu kurumları için bağımsızlık ve açık kaynak gerekçeleri", en: "The sovereignty and open-source case for public institutions" }
              }
            ]
          },
          {
            type: "callout",
            tone: "tip",
            title: {
              tr: "İmajı standartlaştırın, istisnaları yazılı hale getirin",
              en: "Standardise the image and document exceptions"
            },
            text: {
              tr: "Standart imaj; Pardus sürümü, ortak uygulamalar, dil ve klavye ayarları, kurumsal sertifikalar, yazıcı yapılandırması ve güvenlik politikalarını içermelidir. İstisna cihaz veya yazılımlar için gerekçe, sorumlu birim ve gözden geçirme tarihi yazılı olsun; aksi halde istisnalar kısa sürede yeni standarda dönüşür.",
              en: "The standard image should include the Pardus release, common applications, language and keyboard settings, institutional certificates, printer configuration, and security policies. Document the justification, owning unit, and review date for every excepted device or application; otherwise exceptions quickly become the new standard."
            }
          }
        ]
      },
      {
        id: "pilot",
        icon: "sparkles",
        title: {
          tr: "4. Pilot: küçük bir birimle başlayın",
          en: "4. Pilot: start with a small unit"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "Pilot, tüm kurumu riske atmadan gerçek kullanıcı davranışlarını gözlemlemenin yoludur. 20–50 kullanıcı ve 6–12 hafta çoğu kurum için anlamlı bir başlangıçtır. Pilot başarısını “kimse şikâyet etmedi” diye ölçmeyin; baştan yazılı ölçütler belirleyin ve sonunda raporlayın.",
              en: "A pilot is how you observe real user behaviour without putting the whole institution at risk. For most institutions, 20–50 users over 6–12 weeks is a meaningful start. Do not measure pilot success by “nobody complained”; define written criteria up front and report against them at the end."
            }
          },
          {
            type: "steps",
            items: [
              {
                tr: "Pilot birimi seçin: farklı iş yüklerini temsil eden, iletişime açık ve geri bildirim verebilecek bir ekip.",
                en: "Select the pilot unit: a team that represents different workloads, communicates openly, and can give feedback."
              },
              {
                tr: "Başarı ölçütlerini yazın: uygulama uyumluluğu, kullanıcı memnuniyeti, destek çağrısı sayısı ve günlük işlerin kesintisiz sürdürülebilme oranı.",
                en: "Write down success criteria: application compatibility, user satisfaction, support ticket volume, and how much daily work continues without interruption."
              },
              {
                tr: "Test laboratuvarı kurun: pilot cihazlarda ağ, yazıcı, tarayıcı, e-posta, dosya paylaşımı ve e-imza senaryolarını deneyin.",
                en: "Set up a test lab: exercise network, printing, scanning, email, file sharing, and e-signature scenarios on pilot devices."
              },
              {
                tr: "Standart masaüstü imajını hazırlayın: Pardus, ortak uygulamalar, güncelleme ve güvenlik ayarları, kurumsal sertifikalar.",
                en: "Prepare the standard desktop image: Pardus, common applications, update and security settings, institutional certificates."
              },
              {
                tr: "Kullanıcıları kısa ve rol odaklı eğitimlerle hazırlayın; herkese aynı sunumu yapmak yerine günlük iş akışlarına odaklanın.",
                en: "Prepare users with short, role-focused training; focus on daily workflows instead of giving everyone the same presentation."
              },
              {
                tr: "Destek masası kurun: ilk hafta sabit bir iletişim kanalı, hızlı yanıt, bilgi tabanı ve hata toplama formu.",
                en: "Set up a support desk: a fixed communication channel for the first week, fast response, a knowledge base, and an issue collection form."
              },
              {
                tr: "Geri bildirimi haftalık değerlendirin ve düzeltici imaj güncellemelerini çıkarın.",
                en: "Review feedback weekly and release corrective image updates."
              },
              {
                tr: "Pilot sonunda rapor yazın: ne çalıştı, ne çalışmadı, hangi istisnalar gerekli ve sonraki dalga için öneriler.",
                en: "Write a pilot report at the end: what worked, what did not, which exceptions are needed, and recommendations for the next wave."
              }
            ]
          },
          {
            type: "checklist",
            items: [
              {
                tr: "Kullanıcıların günlük görevlerinin en az %95'i kesintisiz tamamlanabiliyor.",
                en: "At least 95% of users' daily tasks can be completed without interruption."
              },
              {
                tr: "Kritik uygulamaların tamamı için yerel, web veya Flatpak çözümü doğrulandı.",
                en: "A native, web, or Flatpak solution is verified for every critical application."
              },
              {
                tr: "Kullanıcı başına destek çağrısı ilk haftadan sonra belirgin şekilde düşüyor.",
                en: "Support tickets per user drop noticeably after the first week."
              },
              {
                tr: "Yazıcı, tarayıcı, e-posta ve dosya paylaşımı senaryoları saha testinden geçti.",
                en: "Printing, scanning, email, and file-sharing scenarios passed field testing."
              },
              {
                tr: "Kullanıcı memnuniyeti anketi ve açık uçlu geri bildirim toplandı.",
                en: "A user satisfaction survey and open-ended feedback were collected."
              },
              {
                tr: "Pilot cihazlarda geri dönüş imajı veya yedekleme yolu hazır tutuldu.",
                en: "A rollback image or backup path stayed available on pilot devices."
              }
            ]
          },
          {
            type: "callout",
            tone: "tip",
            title: {
              tr: "Geri dönüş yolunu pilot bitene kadar açık tutun",
              en: "Keep the rollback path open until the pilot ends"
            },
            text: {
              tr: "Pilot cihazlarda kullanıcı onayı alınana kadar ikinci bir işletim sistemi, yedek imaj veya hızlı geri yükleme prosedürü bulundurun. Bu, kullanıcıların yeni sistemi denemekten çekinmesini engeller ve beklenmedik bir uyumsuzlukta iş sürekliliğini korur.",
              en: "Keep a second operating system, a backup image, or a fast restore procedure on pilot devices until users sign off. This stops users from fearing the new system and protects business continuity if an unexpected incompatibility appears."
            }
          }
        ]
      },
      {
        id: "infrastructure",
        icon: "server",
        title: {
          tr: "5. Teknik altyapı: dizin, dosya, yazıcı ve ağ",
          en: "5. Technical infrastructure: directory, files, printers, and network"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "Masaüstü dağıtımı değiştirmek, kurumsal altyapıdan bağımsız düşünülemez. Kullanıcılar aynı hesaplarla oturum açmalı, aynı ağ sürücülerine erişmeli, aynı yazıcıdan çıktı almalı ve aynı sertifikalarla güvenli bağlantı kurabilmelidir. Bu nedenle entegrasyon testleri pilotun ayrılmaz bir parçasıdır.",
              en: "Changing the desktop distribution cannot be separated from institutional infrastructure. Users must sign in with the same accounts, reach the same network drives, print to the same printers, and connect securely with the same certificates. Integration testing is therefore an inseparable part of the pilot."
            }
          },
          {
            type: "table",
            headers: {
              tr: ["Hizmet", "Linux tarafındaki çözüm", "Geçişte kontrol edilecekler"],
              en: ["Service", "Solution on Linux", "What to check during migration"]
            },
            rows: {
              tr: [
                ["Kimlik doğrulama ve dizin (AD/LDAP)", "SSSD + Kerberos/Active Directory veya FreeIPA; web uygulamalarında SAML/OIDC ile tek oturum açma", "Kullanıcı ev dizinleri, parola politikası, grup üyelikleri ve yetkilendirme kuralları"],
                ["Dosya paylaşımı", "SMB/CIFS istemcisi, NFS, Nextcloud", "Erişim izinleri, bağlama noktaları, çevrimdışı erişim ve yedekleme"],
                ["Yazıcı ve tarayıcı", "CUPS + IPP Everywhere, SANE", "Sürücüsüz yazıcı desteği, tarama profilleri, renkli ve taramalı iş akışları"],
                ["Ağ ve uzaktan erişim", "NetworkManager, 802.1X, OpenVPN, WireGuard", "Sertifikalar, proxy, DNS ve Wi-Fi kimlik doğrulaması"],
                ["E-imza, akıllı kart ve donanım anahtarları", "PC/SC, OpenSC ve tarayıcı eklentileri", "Kullanılan e-imza aracının Linux sürümü ve resmî destek durumu doğrulanmalı"],
                ["Güncelleme ve yapılandırma yönetimi", "Yerel APT aynası, Ansible, merkezî politika ve uygulama mağazası", "Merkezî dağıtım, test halkası, geri alma ve raporlama"]
              ],
              en: [
                ["Authentication and directory (AD/LDAP)", "SSSD + Kerberos/Active Directory or FreeIPA; SAML/OIDC single sign-on for web apps", "User home directories, password policy, group memberships, and authorisation rules"],
                ["File sharing", "SMB/CIFS client, NFS, Nextcloud", "Access permissions, mount points, offline access, and backups"],
                ["Printing and scanning", "CUPS + IPP Everywhere, SANE", "Driverless printer support, scan profiles, colour and scanned-document workflows"],
                ["Network and remote access", "NetworkManager, 802.1X, OpenVPN, WireGuard", "Certificates, proxy, DNS, and Wi-Fi authentication"],
                ["E-signature, smart cards, and hardware tokens", "PC/SC, OpenSC, and browser add-ons", "Verify the Linux edition and official support status of the e-signature tool in use"],
                ["Update and configuration management", "Local APT mirror, Ansible, central policy and software catalogue", "Central deployment, test ring, rollback, and reporting"]
              ]
            }
          },
          {
            type: "code",
            label: {
              tr: "Active Directory'ye katılım (laboratuvar örneği)",
              en: "Joining Active Directory (lab example)"
            },
            text: "sudo apt install realmd sssd-ad adcli samba-common-bin\nsudo realm discover ornek.kurum.gov.tr\nsudo realm join --user=yonetici ornek.kurum.gov.tr",
            note: {
              tr: "Alan adını ve kullanıcı adını kendi ortamınıza göre değiştirin. Bu komutları üretimde değil önce test laboratuvarında deneyin; katılım sonrası oturum açma, ev dizini oluşturma, parola değiştirme ve sudo yetkilerini ayrı ayrı sınayın.",
              en: "Replace the domain and username with your own environment. Run these commands in a test lab, not in production; after joining, test login, home directory creation, password changes, and sudo privileges separately."
            }
          },
          {
            type: "list",
            items: [
              {
                tr: "Active Directory katılımı için SSSD ve Kerberos yapılandırmasını merkezî olarak yönetin; her makinede elle ayar yapmayın.",
                en: "Manage SSSD and Kerberos configuration centrally for Active Directory joins; do not configure each machine by hand."
              },
              {
                tr: "GPO'ların Linux karşılıklarını belirleyin: ekran kilidi, güncelleme politikası, yazıcılar, tarayıcı ana sayfası ve uygulama kısıtları.",
                en: "Define Linux equivalents of GPOs: screen lock, update policy, printers, browser homepage, and application restrictions."
              },
              {
                tr: "Wi-Fi için 802.1X sertifika dağıtımını test edin; sertifika yenileme sürecini belgeleyin.",
                en: "Test 802.1X certificate deployment for Wi-Fi and document the renewal process."
              },
              {
                tr: "Yerel bir APT aynası veya güncelleme sunucusu kurarak bant genişliğini ve güncelleme sürelerini kontrol altına alın.",
                en: "Set up a local APT mirror or update server to control bandwidth and update windows."
              }
            ]
          },
          {
            type: "callout",
            tone: "warn",
            title: {
              tr: "Üretim ortamında doğrudan denemeyin",
              en: "Do not experiment directly in production"
            },
            text: {
              tr: "Dizin katılımı, sertifika dağıtımı ve güvenlik politikaları yanlış yapılandırıldığında kullanıcılar oturum açamaz veya dosyalarına erişemez. Her teknik değişiklik için test laboratuvarı, anlık görüntüyle geri dönüş ve sınırlı bir pilot grubu tanımlayın.",
              en: "Misconfigured directory joins, certificate deployment, or security policies can lock users out of their sessions or files. For every technical change, define a test lab, a snapshot rollback path, and a limited pilot group."
            }
          }
        ]
      },
      {
        id: "apps-and-data",
        icon: "briefcase",
        title: {
          tr: "6. Uygulamalar, veri taşıma ve dosya biçimleri",
          en: "6. Applications, data migration, and file formats"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "Kullanıcılar için geçişin en görünür kısmı uygulamalardır. Her Windows uygulaması için birkaç seçenek değerlendirin: yerel açık kaynak sürüm, Flatpak paketi, tarayıcıdan çalışan web sürümü veya yalnızca zorunlu durumlarda uyumluluk katmanı. Dosya biçimlerini ve şablonları önceden test etmek, geçiş sonrası yaşanan “belge bozuldu” krizlerini önler.",
              en: "Applications are the most visible part of migration for users. Evaluate several options for every Windows application: a native open-source edition, a Flatpak package, a browser-based web version, or a compatibility layer only where strictly necessary. Testing file formats and templates in advance prevents the “the document broke” crises that follow migrations."
            }
          },
          {
            type: "table",
            headers: {
              tr: ["İhtiyaç", "Açık kaynak çözüm", "Geçiş notu"],
              en: ["Need", "Open-source solution", "Migration note"]
            },
            rows: {
              tr: [
                ["Belge, tablo, sunum", "LibreOffice (Writer, Calc, Impress), OnlyOffice", "Karmaşık Word/Excel dosyalarını ve makroları test edin; ortak şablonları merkezîleştirin."],
                ["E-posta ve takvim", "Thunderbird, Nextcloud Takvim, kurumsal grup yazılımı", "IMAP/Exchange erişimini, takvim davetlerini ve adres defteri aktarımını doğrulayın."],
                ["Tarayıcı", "Firefox, LibreWolf", "Kurumsal iç uygulamaların ve e-imza eklentilerinin uyumluluğunu test edin."],
                ["Dosya senkronizasyonu ve paylaşım", "Nextcloud (istemci + sunucu), Samba", "Paylaşım izinleri, sürüm geçmişi ve dış paylaşım politikalarını belirleyin."],
                ["Parola ve kimlik bilgileri", "KeePassXC, Bitwarden/Vaultwarden", "Kurumsal kasa ve yedekleme; çift faktörlü doğrulamayı etkinleştirin."],
                ["PDF ve arşivleme", "Okular, Evince, PDF/A dönüştürme araçları", "Uzun süreli saklama için PDF/A kullanın; taranmış belgelerde OCR planlayın."],
                ["Görsel, medya ve yayın", "GIMP, Inkscape, Krita, VLC, OBS Studio", "Yalnızca ihtiyaç olan birimlerde kurun; eğitim ve şablon desteği sağlayın."]
              ],
              en: [
                ["Documents, spreadsheets, presentations", "LibreOffice (Writer, Calc, Impress), OnlyOffice", "Test complex Word/Excel files and macros; centralise shared templates."],
                ["Email and calendar", "Thunderbird, Nextcloud Calendar, institutional groupware", "Verify IMAP/Exchange access, calendar invitations, and address book migration."],
                ["Browser", "Firefox, LibreWolf", "Test compatibility with internal applications and e-signature add-ons."],
                ["File sync and sharing", "Nextcloud (client + server), Samba", "Define sharing permissions, version history, and external sharing policy."],
                ["Passwords and credentials", "KeePassXC, Bitwarden/Vaultwarden", "Institutional vault and backups; enable two-factor authentication."],
                ["PDF and archiving", "Okular, Evince, PDF/A conversion tools", "Use PDF/A for long-term retention; plan OCR for scanned documents."],
                ["Graphics, media, and publishing", "GIMP, Inkscape, Krita, VLC, OBS Studio", "Install only for units that need them; provide training and template support."]
              ]
            }
          },
          {
            type: "links",
            title: {
              tr: "PickFOSS kategorilerinden uygulama seçin",
              en: "Choose applications from PickFOSS categories"
            },
            items: [
              {
                href: "category.html?k=office",
                label: { tr: "Ofis ve Verimlilik", en: "Office & Productivity" },
                text: { tr: "Belge, tablo, sunum, e-posta ve iş akışı araçları", en: "Documents, spreadsheets, presentations, email, and workflow tools" }
              },
              {
                href: "category.html?k=internet",
                label: { tr: "İnternet ve İletişim", en: "Internet & Communication" },
                text: { tr: "Tarayıcı, dosya paylaşımı, mesajlaşma ve iş birliği", en: "Browsers, file sharing, messaging, and collaboration" }
              },
              {
                href: "category.html?k=privacy",
                label: { tr: "Gizlilik ve Güvenlik", en: "Privacy & Security" },
                text: { tr: "Parola yöneticileri, şifreleme ve güvenlik araçları", en: "Password managers, encryption, and security tools" }
              },
              {
                href: "app-search.html",
                label: { tr: "Uygulama Ara", en: "Find an App" },
                text: { tr: "Bir uygulamanın Linux veya Flathub karşılığını sorgulayın", en: "Check whether an app exists on Linux or Flathub" }
              }
            ]
          },
          {
            type: "callout",
            tone: "info",
            title: {
              tr: "Varsayılan kayıt biçimini kurum politikasıyla belirleyin",
              en: "Set the default save format through institutional policy"
            },
            text: {
              tr: "Kurum içi yazışmalarda açık standart olan ODF (odt, ods, odp) tercih edilebilir; dış paylaşımda PDF en güvenli biçimdir. DOCX/XLSX gerekiyorsa kurulum öncesi gerçek örnek dosyalarla biçim, formül, makro ve yazı tipi testleri yapın ve kullanıcılara hangi biçimi ne zaman seçeceklerini anlatan kısa bir kılavuz verin.",
              en: "For internal documents, prefer the open ODF standard (odt, ods, odp); for external sharing, PDF is the safest format. Where DOCX/XLSX is required, run formatting, formula, macro, and font tests on real sample files before migration and give users a short guide on when to choose which format."
            }
          }
        ]
      },
      {
        id: "security",
        icon: "lock",
        title: {
          tr: "7. Güvenlik, güncelleme ve yedekleme politikası",
          en: "7. Security, update, and backup policy"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "Açık kaynak geçişi güvenlik açısından yeni bir başlangıçtır: kullanılmayan servisler kapanır, yetkiler sadeleşir, güncelleme akışı merkezîleşir. Bu fırsatı kalıcı bir politikaya dönüştürmek için güvenlik kontrollerini geçiş planının ilk gününden itibaren yazılı hale getirin ve düzenli olarak denetleyin.",
              en: "An open-source migration is a fresh start for security: unused services get turned off, privileges are simplified, and updates become centralised. To turn that opportunity into lasting practice, document security controls from day one of the migration plan and audit them regularly."
            }
          },
          {
            type: "checklist",
            items: [
              {
                tr: "Tüm dizüstü ve masaüstülerde tam disk şifreleme (LUKS) ve güçlü oturum kilidi etkin.",
                en: "Full-disk encryption (LUKS) and a strong session lock are enabled on all laptops and desktops."
              },
              {
                tr: "Merkezî yama yönetimi kuruldu: test halkası, kararlı halka ve acil güvenlik güncellemesi prosedürü.",
                en: "Central patch management is in place: a test ring, a stable ring, and an emergency security update procedure."
              },
              {
                tr: "Güvenlik duvarı (ufw/firewalld) varsayılan olarak açık; gereksiz servisler kapatıldı.",
                en: "The firewall (ufw/firewalld) is on by default; unnecessary services are disabled."
              },
              {
                tr: "Yedekleme 3-2-1 kuralına göre yapılandırıldı ve geri yükleme testi belirli aralıklarla tekrarlanıyor.",
                en: "Backups follow the 3-2-1 rule and restore tests are repeated at set intervals."
              },
              {
                tr: "Yönetici yetkileri sınırlı; sudo politikası merkezî yönetiliyor, yerel yönetici hesabı paylaşılmıyor.",
                en: "Administrative privileges are limited; the sudo policy is managed centrally and local admin accounts are not shared."
              },
              {
                tr: "Günlükler merkezî toplama (SIEM/syslog) sistemine aktarılıyor ve saklama süresi belirlendi.",
                en: "Logs are sent to a central collection (SIEM/syslog) system with a defined retention period."
              },
              {
                tr: "USB ve çıkarılabilir medya politikası ile yazılım kurulum kaynağı politikası tanımlı.",
                en: "Policies for USB/removable media and approved software sources are defined."
              },
              {
                tr: "Olay müdahale planı, iletişim listesi ve yedekleme sorumluları güncel.",
                en: "The incident response plan, contact list, and backup owners are up to date."
              }
            ]
          },
          {
            type: "code",
            label: {
              tr: "Debian / Ubuntu / Linux Mint / Pardus — otomatik güvenlik güncellemeleri",
              en: "Debian / Ubuntu / Linux Mint / Pardus — automatic security updates"
            },
            text: "sudo apt install unattended-upgrades\nsudo dpkg-reconfigure --priority=low unattended-upgrades",
            note: {
              tr: "Fedora'da dnf-automatic, Arch tabanlı sistemlerde systemd zamanlayıcıları veya dağıtımın güncelleme aracı kullanılır. Kurumsal ortamda merkezî yapılandırma yönetimi (Ansible gibi) tercih edilir; ayarları /etc/apt/apt.conf.d/50unattended-upgrades dosyasından gözden geçirin.",
              en: "On Fedora use dnf-automatic; on Arch-based systems use systemd timers or the distribution's update tool. Institutional environments should prefer central configuration management such as Ansible; review settings in /etc/apt/apt.conf.d/50unattended-upgrades."
            }
          },
          {
            type: "callout",
            tone: "warn",
            title: {
              tr: "Geri yükleme tatbikatı yapılmamış yedek, yedek sayılmaz",
              en: "A backup never tested for restore is not a backup"
            },
            text: {
              tr: "Yedeklerin düzenli alınması yeterli değildir; kurumun herhangi bir biriminde dosya, e-posta veya sistem geri yükleme prosedürünü belirli aralıklarla gerçekten çalıştırın. Böylece felaket anında hangi adımların izleneceği ve ne kadar süreceği önceden bilinir.",
              en: "Taking regular backups is not enough; actually run a file, email, or system restore procedure somewhere in the institution at set intervals. That way, when a disaster strikes, the steps and timings are already known."
            }
          }
        ]
      },
      {
        id: "training-communication",
        icon: "users",
        title: {
          tr: "8. Eğitim, iletişim ve değişim yönetimi",
          en: "8. Training, communication, and change management"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "Geçişin en çok konuşulan ama en az bütçelenen kısmı insanlardır. Kullanıcılar yeni sisteme yalnızca teknik olarak değil, alışkanlık ve güven açısından da geçer. “Artık Windows yok” cümlesi bir bilgi verir; “Şu işi artık şöyle yapacaksınız ve yardım için buradayız” cümlesi ise güven verir. Eğitim ve iletişim planı bu ikinci cümleyi merkeze almalıdır.",
              en: "The most discussed and least budgeted part of migration is people. Users move to the new system not just technically but in habit and confidence. “Windows is gone” gives information; “Here is how you will do this task now, and we are here to help” gives confidence. The training and communication plan should put that second sentence at its centre."
            }
          },
          {
            type: "table",
            headers: {
              tr: ["Hedef kitle", "Eğitim odağı", "Biçim ve süre"],
              en: ["Audience", "Training focus", "Format and duration"]
            },
            rows: {
              tr: [
                ["Üst yönetim ve karar vericiler", "Geçişin kapsamı, riskler, bütçe, dijital egemenlik ve karar noktaları", "45–60 dakikalık brifing ve aylık kısa ilerleme raporu"],
                ["Bilişim ekibi", "Pardus kurulumu, standart imaj, SSSD/AD, paket ve depo yönetimi, günlük hata ayıklama", "3–5 günlük uygulamalı atölye ve laboratuvar çalışması"],
                ["Destek masası", "Sık karşılaşılan sorunlar, bilet önceliklendirme, bilgi tabanı kullanımı ve iletişim dili", "2 günlük senaryo tabanlı eğitim ve rol oynama"],
                ["Birim şampiyonları", "İleri düzey ipuçları, akran desteği, geri bildirim toplama ve sorunları doğru kişiye yönlendirme", "Yarım günlük atölye ve aylık kısa buluşma"],
                ["Son kullanıcılar", "Dosya yönetimi, e-posta, tarayıcı, yazıcı, toplantı ve günlük iş akışları", "60–90 dakikalık rol odaklı atölye, kısa video ve tek sayfalık SSS"],
                ["Yeni başlayanlar ve stajyerler", "Temel kavramlar, güvenli kullanım ve kurum içi destek kanalları", "E-öğrenme modülü ve oryantasyon oturumu"]
              ],
              en: [
                ["Executive management and decision-makers", "Migration scope, risks, budget, digital sovereignty, and decision points", "45–60 minute briefing and a short monthly progress report"],
                ["IT team", "Pardus installation, standard image, SSSD/AD, package and repository management, everyday troubleshooting", "3–5 day hands-on workshop and lab work"],
                ["Support desk", "Common issues, ticket prioritisation, using the knowledge base, and communication style", "2-day scenario-based training and role play"],
                ["Unit champions", "Advanced tips, peer support, collecting feedback, and routing issues to the right owner", "Half-day workshop and a short monthly meet-up"],
                ["End users", "File management, email, browser, printers, meetings, and daily workflows", "60–90 minute role-focused workshop, short videos, and a one-page FAQ"],
                ["New starters and interns", "Core concepts, safe use, and internal support channels", "E-learning module and orientation session"]
              ]
            }
          },
          {
            type: "list",
            items: [
              {
                tr: "Tek bir iletişim kanalı kullanın: Geçiş takvimi, destek saatleri, sık sorulan sorular ve başvuru formu tek bir iç sayfada erişilebilir olsun. Farklı birimlerin farklı duyurular yapması kafa karışıklığını artırır.",
                en: "Use one communication channel: keep the migration calendar, support hours, FAQ, and request form on a single internal page. Different units issuing different announcements creates confusion."
              },
              {
                tr: "Her birimde şampiyon kullanıcılar belirleyin: Arkadaşlarına yardım edebilecek, soruları toplayıp destek masasına iletebilecek bir veya iki kişi, ilk haftalarda en hızlı destek kanalıdır.",
                en: "Appoint champions in every unit: one or two people who can help colleagues and relay questions to the support desk are the fastest support channel in the first weeks."
              },
              {
                tr: "Kazanımları görünür kılın: Daha hızlı açılan bilgisayarlar, daha az kesinti, güncellenmiş ve güvenli yazılımlar ve ortak bir standarttan söz edin; yalnızca teknik özellikleri sıralamayın.",
                en: "Make the benefits visible: talk about faster-starting computers, fewer disruptions, updated and secure software, and a shared standard rather than listing technical features."
              },
              {
                tr: "Geri bildirimi kolaylaştırın: Kısa bir anket, destek masasına tek tıkla ulaşan bir form ve ayda bir yapılan kısa geri bildirim oturumu, sorunları büyümeden görünür kılar.",
                en: "Make feedback easy: a short survey, a one-click form to the support desk, and a brief monthly feedback session surface problems before they grow."
              },
              {
                tr: "Eğitimi iş gününe yayın: Kullanıcıları bir gün boyunca sınıfa kapatmak yerine iki-üç kısa oturuma bölün; her oturumun sonunda o gün kullanacakları bir görevi tamamlamalarını sağlayın.",
                en: "Spread training across the working day: instead of locking users in a classroom for a full day, split it into two or three short sessions and have them complete a real task in each."
              }
            ]
          },
          {
            type: "callout",
            tone: "tip",
            title: {
              tr: "İlk iki hafta yan yana destek verin",
              en: "Provide side-by-side support for the first two weeks"
            },
            text: {
              tr: "Bir dalga başladığında destek masası ve şampiyonlar geçiş yapılan birimde görünür olsun. Sabah mesai başlangıcında hızlı bir “sorun var mı?” turu, çoğu küçük sorunu büyümeden çözer ve kullanıcıların kendini yalnız hissetmesini engeller.",
              en: "When a wave begins, make the support desk and champions visible in the migrating unit. A quick morning check-in resolves most small issues before they grow and keeps users from feeling alone."
            }
          }
        ]
      },
      {
        id: "roadmap",
        icon: "calendar",
        title: {
          tr: "9. 12 aylık aşamalı yol haritası",
          en: "9. A phased 12-month roadmap"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "Aşağıdaki takvim orta büyüklükte bir kamu kurumu için örnek bir çerçevedir. Kurumun büyüklüğü, tedarik süreçleri, lisans yenileme tarihleri ve birimlerin iş yüküne göre ölçeklenmelidir. Önemli olan tarihlerden çok, her aşamanın çıktısının ve bir sonraki aşamaya geçiş koşulunun tanımlı olmasıdır.",
              en: "The calendar below is an example framework for a medium-sized public institution. It should be scaled to the institution's size, procurement processes, licence renewal dates, and unit workloads. What matters more than dates is that every phase has defined outputs and clear entry criteria for the next phase."
            }
          },
          {
            type: "table",
            headers: {
              tr: ["Dönem", "Odak", "Ana çıktılar", "Karar kapısı / başarı ölçütü"],
              en: ["Period", "Focus", "Key outputs", "Gate / success criterion"]
            },
            rows: {
              tr: [
                ["0–1. ay", "Hazırlık ve yönetişim", "Sponsor ataması, envanter, pilot birim seçimi, başarı ölçütleri, test laboratuvarı ve ilk standart imaj", "Yönetim onayı, envanterin tamlığı ve pilot planının yazılı olması"],
                ["2–3. ay", "Pilot", "20–50 kullanıcıyla saha testi, rol bazlı eğitim, destek masası, haftalık geri bildirim ve geri dönüş planı", "Kritik günlük görevlerin en az %95'inin kesintisiz tamamlanması; kritik uyumsuzlukların çözülmüş veya yazılı istisnaya bağlanmış olması"],
                ["4–6. ay", "Dalga 1", "Gönüllü birimler ve yaygın ofis işleri, standart imaj 1.0, merkezî güncelleme akışı ve bilgi tabanının genişletilmesi", "Kullanıcı başına destek çağrılarında düşüş, memnuniyet hedefinin yakalanması ve imajın kararlı hale gelmesi"],
                ["7–9. ay", "Dalga 2", "Kritik olmayan idari birimler, AD/SSSD entegrasyonu, yazıcı ve dosya paylaşımı, e-imza doğrulaması", "Yeni birimlerde kurulum süresinin öngörülebilir olması ve uyumluluk listesinin tamamlanması"],
                ["10–12. ay", "Yaygınlaştırma ve kapanış", "Kalan standart birimler, istisna kararları, güncel dokümantasyon, ölçüm raporu ve sürdürme planı", "Hedef kapsama oranına ulaşılması, lisans ve destek maliyeti karşılaştırması, yönetime sunulan kapanış raporu"]
              ],
              en: [
                ["Months 0–1", "Preparation and governance", "Sponsor appointment, inventory, pilot unit selection, success criteria, test lab, and the first standard image", "Management approval, complete inventory, and a written pilot plan"],
                ["Months 2–3", "Pilot", "Field testing with 20–50 users, role-based training, support desk, weekly feedback, and a rollback plan", "At least 95% of critical daily tasks completed without interruption; critical incompatibilities resolved or tied to a written exception"],
                ["Months 4–6", "Wave 1", "Volunteer units and common office work, standard image 1.0, central update flow, and an expanded knowledge base", "Fewer support tickets per user, satisfaction target met, and the image is stable"],
                ["Months 7–9", "Wave 2", "Non-critical administrative units, AD/SSSD integration, printing and file sharing, e-signature verification", "Predictable deployment time in new units and a completed compatibility matrix"],
                ["Months 10–12", "Rollout and close-out", "Remaining standard units, exception decisions, up-to-date documentation, measurement report, and a sustainment plan", "Target coverage reached, licence and support cost comparison, close-out report to management"]
              ]
            }
          },
          {
            type: "steps",
            items: [
              {
                tr: "Her dalganın başında hazırlık kontrolü, ortasında ara değerlendirme, sonunda kapanış raporu yapın; bir sonraki dalgaya ancak karar kapısı geçildikten sonra başlayın.",
                en: "Run a readiness check at the start of each wave, a mid-wave review, and a close-out report at the end; begin the next wave only after its gate is passed."
              },
              {
                tr: "Lisans yenileme tarihlerini göç takvimine bağlayın: Yenilemeden hemen önce değil, en az bir çeyrek önce taşıyın; böylece gereksiz yenileme ödemesi yapmazsınız.",
                en: "Tie licence renewal dates to the migration calendar: move at least a quarter before renewal, not right before it, so you do not pay for renewals you no longer need."
              },
              {
                tr: "İstisna kararlarını yazılı hale getirin: Gerekçe, sorumlu birim, geçerlilik süresi ve yeniden değerlendirme tarihi olmayan istisna kabul edilmesin.",
                en: "Document exception decisions: do not accept an exception without a justification, owning unit, validity period, and review date."
              },
              {
                tr: "Dalgayı durdurma veya erteleme ölçütlerini baştan tanımlayın: Örneğin kritik bir güvenlik açığı, iş sürekliliğini tehdit eden bir uyumsuzluk veya destek kapasitesinin aşılması durumunda dalga durdurulur ve yönetime raporlanır.",
                en: "Define stop or delay criteria up front: for example, stop the wave and report to management if a critical vulnerability appears, an incompatibility threatens business continuity, or support capacity is exceeded."
              },
              {
                tr: "Takvimi çeyreklik olarak gözden geçirin: Gecikmeleri gizlemek yerine nedenleriyle raporlayın ve sonraki çeyreğin planını buna göre güncelleyin.",
                en: "Review the calendar quarterly: instead of hiding delays, report them with causes and adjust the next quarter's plan accordingly."
              }
            ]
          },
          {
            type: "callout",
            tone: "info",
            title: {
              tr: "Takvimi lisans ve bütçe döngüsüne bağlayın",
              en: "Align the calendar with licence and budget cycles"
            },
            text: {
              tr: "Yeni mali yıl, lisans yenilemesi veya donanım yenileme dalgası göç için doğal fırsat penceresidir. Bu tarihleri kaçırmak bir yıl boyunca gereksiz lisans ödemek anlamına gelebilir. Öte yandan aceleye getirilen bir dalga kullanıcı güvenini kaybettirir; takvimi gerçekçi tutun, gecikmeleri şeffaf biçimde raporlayın.",
              en: "A new fiscal year, a licence renewal, or a hardware refresh wave is a natural opportunity window for migration. Missing these dates can mean paying for unnecessary licences for another year. On the other hand, a rushed wave erodes user trust; keep the calendar realistic and report delays transparently."
            }
          }
        ]
      },
      {
        id: "budget-procurement",
        icon: "wallet",
        title: {
          tr: "10. Bütçe, tedarik ve sürdürülebilirlik",
          en: "10. Budget, procurement, and sustainability"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "Açık kaynak geçişi “sıfır maliyetli” bir proje değildir; lisans ücretleri azalırken eğitim, destek, entegrasyon ve personel kalemleri öne çıkar. Doğru karşılaştırma, toplam sahip olma maliyetinin (TCO) üç ila beş yıllık bir pencerede hesaplanmasıdır. Yalnızca lisans farkına bakmak, geçişin gerçek faydasını ve maliyetini birlikte görmeyi zorlaştırır.",
              en: "An open-source migration is not a “zero-cost” project; licence fees fall while training, support, integration, and staffing become the main cost lines. The right comparison is total cost of ownership (TCO) over a three-to-five-year window. Looking only at the licence difference makes it hard to see the real benefit and the real cost together."
            }
          },
          {
            type: "table",
            headers: {
              tr: ["Maliyet kalemi", "Nelere dikkat edilmeli?", "Planlama notu"],
              en: ["Cost line", "What to watch", "Planning note"]
            },
            rows: {
              tr: [
                ["Lisans ve abonelikler", "Mevcut ve yenilenecek kalemler, kullanılmayan lisanslar, sözleşme çıkış koşulları", "TCO'da azalan kalemdir; yenileme takvimini göç planıyla eşleştirin."],
                ["Destek ve bakım", "İç destek masası kapasitesi, dış destek sözleşmesi, hizmet seviyesi taahhüdü", "Pilot öncesinde destek bütçesi ayırın; ilk üç ayda talep artışını hesaba katın."],
                ["Eğitim ve dokümantasyon", "Rol bazlı eğitim, şampiyon kullanıcılar, kısa rehberler ve video içerikler", "Eğitim maliyeti lisans tasarrufundan önce gelir; sürekli bir kalem olarak planlayın."],
                ["Entegrasyon ve geliştirme", "AD/SSSD, e-imza, yazıcı, dosya paylaşımı ve özel uygulama uyarlamaları", "Keşif çalışmasıyla belirsizliği azaltın; kritik kalemler için teknik fizibilite yaptırın."],
                ["Donanım", "Eski cihazların yenilenmesi, SSD/RAM artışı, uyumlu yazıcı ve tarayıcılar", "Pardus'un hafif masaüstü eski donanımın ömrünü uzatabilir; yine de kritik birimlerde yenileme payı ayırın."],
                ["Personel ve yönetişim", "Proje yöneticisi, sistem yöneticisi, değişim yönetimi sorumlusu, güvenlik uzmanı", "Görev ve sorumlulukları açık tanımlayın; bu iş yükünü mevcut ekibe görünmez şekilde yüklemeyin."],
                ["Yedekleme ve güvenlik", "Yedek diskleri, yedekleme yazılımı, denetim, olay müdahalesi ve eğitim", "Yeni riskleri ve tatbikatları bütçeye yansıtın."],
                ["Beklenmeyen durumlar", "Sürpriz uyumsuzluklar, ek lisans ihtiyacı, tedarik gecikmeleri", "Toplam bütçenin %10–15'i kadar ihtiyat payı bulundurun."]
              ],
              en: [
                ["Licences and subscriptions", "Current and renewing items, unused licences, contract exit terms", "A declining TCO line; match the renewal calendar to the migration plan."],
                ["Support and maintenance", "Internal support desk capacity, external support contract, service-level commitments", "Budget for support before the pilot; account for a ticket spike in the first three months."],
                ["Training and documentation", "Role-based training, champions, quick guides, and video content", "Training cost comes before licence savings; plan it as an ongoing line."],
                ["Integration and development", "AD/SSSD, e-signature, printing, file sharing, and custom application adaptations", "Reduce uncertainty through discovery; commission technical feasibility work for critical items."],
                ["Hardware", "Refreshing old devices, SSD/RAM upgrades, compatible printers and scanners", "Pardus's lightweight desktop can extend old hardware life; still budget for refresh in critical units."],
                ["Staff and governance", "Project manager, system administrators, change lead, security specialist", "Define roles clearly; do not quietly pile the work onto the existing team."],
                ["Backup and security", "Backup drives, backup software, auditing, incident response, and training", "Reflect new risks and drills in the budget."],
                ["Contingency", "Unexpected incompatibilities, extra licence needs, procurement delays", "Keep a contingency of around 10–15% of the total budget."]
              ]
            }
          },
          {
            type: "list",
            items: [
              {
                tr: "Şartnamelerde açık standart ve Linux uyumluluğu isteyin: Satın alınan her yeni yazılım Linux istemcilerinde çalışmalı ya da tarayıcı üzerinden erişilebilir olmalıdır. Bu şart, gelecekteki geçişleri kolaylaştırır.",
                en: "Require open standards and Linux compatibility in specifications: every new purchase should work on Linux clients or be accessible through a browser. This clause makes future migrations easier."
              },
              {
                tr: "Mevcut lisans sözleşmelerini gözden geçirin: Linux masaüstleri kapsam dışında kaldığı için ek ücret çıkmamasına dikkat edin; kullanıcı sayısı ve cihaz tanımı sözleşmede net olsun.",
                en: "Review existing licence agreements: make sure Linux desktops do not fall outside the scope and trigger extra charges; keep user counts and device definitions clear in the contract."
              },
              {
                tr: "Tedarikçiden çıkış planı ve bilgi transferi isteyin: Kaynak kod açık olsa bile kurum içi yapılandırma, entegrasyon ve veri taşıma bilgisi belgelenmelidir. Tedarikçi değişiminde hizmetin durmaması için devir sürecini sözleşmeye bağlayın.",
                en: "Ask vendors for an exit plan and knowledge transfer: even when the source code is open, internal configuration, integration, and data migration knowledge must be documented. Contract the handover process so services do not stop when a vendor changes."
              },
              {
                tr: "Yerel çözüm ortaklarıyla destek sözleşmesi yapın: Hizmet seviyesi taahhüdü, yanıt süresi, yerinde destek kapsamı ve bilgi transferi maddelerini açıkça yazın.",
                en: "Sign support agreements with local solution partners: spell out service-level commitments, response times, on-site support coverage, and knowledge transfer."
              },
              {
                tr: "Topluluk katkısını planlayın: Kurum içi geliştirilen betikleri, belgeleri ve hata düzeltmelerini açık lisansla paylaşmak, hem Pardus ekosistemini güçlendirir hem de benzer kurumların aynı işi tekrar yapmasını önler.",
                en: "Plan community contributions: sharing internally developed scripts, documentation, and bug fixes under an open licence strengthens the Pardus ecosystem and stops peer institutions from repeating the same work."
              }
            ]
          },
          {
            type: "callout",
            tone: "warn",
            title: {
              tr: "Sıfır maliyet yanılgısına düşmeyin",
              en: "Do not fall for the zero-cost illusion"
            },
            text: {
              tr: "Açık kaynak lisans ücreti ödememek anlamına gelmez; destek, eğitim ve entegrasyon için bütçe ayırmazsanız geçiş yavaşlar, destek masası tıkanır ve kullanıcı memnuniyeti düşer. Lisans tasarrufunun önemli bir kısmını bu kalemlere yeniden yatırmak, geçişin kalıcı olmasını sağlar.",
              en: "Open source does not mean paying no licence fees; without budget for support, training, and integration, migration slows down, the support desk backs up, and user satisfaction falls. Reinvesting a meaningful share of licence savings in these areas is what makes migration last."
            }
          }
        ]
      },
      {
        id: "metrics-success",
        icon: "activity",
        title: {
          tr: "11. Ölçüm ve başarı göstergeleri",
          en: "11. Measurement and success indicators"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "Ölçmediğiniz şeyi yönetemezsiniz. Geçişin başarısını yalnızca “kaç bilgisayara Pardus kuruldu?” sorusuyla ölçmek, kullanıcı deneyimini ve hizmet sürekliliğini gözden kaçırır. Başarı göstergelerini geçiş başlamadan önce belirleyin, mevcut durumun başlangıç değerlerini (baseline) kaydedin ve aynı göstergeleri düzenli olarak raporlayın.",
              en: "You cannot manage what you do not measure. Measuring migration success only by asking “how many computers have Pardus installed?” misses user experience and service continuity. Define success indicators before migration begins, record baseline values for the current state, and report the same indicators regularly."
            }
          },
          {
            type: "table",
            headers: {
              tr: ["Gösterge", "Nasıl ölçülür?", "Örnek hedef / yorum"],
              en: ["Indicator", "How to measure it", "Example target / note"]
            },
            rows: {
              tr: [
                ["Geçiş kapsamı", "Taşınan standart cihaz sayısının hedef cihaz sayısına oranı; birim bazında kapsama", "12. ayda hedef birimlerin en az %90'ı standart masaüstüne geçmiş olmalı"],
                ["Hizmet sürekliliği", "Kritik uygulamalarda yaşanan kesinti sayısı ve süresi; kullanıcı başına aylık kesinti", "Pilot ve dalgalarda kritik iş süreçlerinde sıfır kesinti; kesinti süresi önceki yıla göre azalıyor"],
                ["Destek yükü", "Kullanıcı başına aylık destek çağrısı, ilk temasta çözüm oranı, ortalama çözüm süresi", "İkinci aydan itibaren çağrı sayısı düşüşte; ilk temasta çözüm oranı %70'in üzerinde"],
                ["Kullanıcı memnuniyeti", "5'li memnuniyet anketi, net tavsiye skoru ve açık uçlu geri bildirimler", "Ortalama 4/5 ve üzeri; ilk aydan itibaren artış eğilimi"],
                ["Uyumluluk", "Kritik uygulama listesinde test edilenlerin oranı; açık uyumsuzluk sayısı", "Pilot öncesi kritik uygulamaların %100'ü test edilmiş; kritik uyumsuzluk yok veya çözümü planlı"],
                ["Güncelleme ve güvenlik", "Zamanında yama uygulanan cihaz oranı, açık kritik zafiyet sayısı, başarısız servis sayısı", "Kritik güvenlik yamaları 30 gün içinde cihazların en az %95'ine uygulanmış"],
                ["Yedek ve geri dönüş", "Planlanan ve tamamlanan geri yükleme tatbikatı sayısı; başarılı geri dönüş oranı", "Çeyrekte en az bir başarılı dosya veya sistem geri yükleme tatbikatı"],
                ["Maliyet ve tasarruf", "Lisans, destek, eğitim, entegrasyon ve donanım harcamalarının üç ila beş yıllık karşılaştırması", "Lisans gideri azalırken toplam sahip olma maliyeti kontrol altında ve öngörülebilir"]
              ],
              en: [
                ["Migration coverage", "Migrated standard devices as a share of target devices; coverage by unit", "At least 90% of target units on the standard desktop by month 12"],
                ["Service continuity", "Number and duration of outages in critical applications; monthly downtime per user", "Zero outages in critical business processes during pilot and waves; downtime lower than the previous year"],
                ["Support load", "Monthly support tickets per user, first-contact resolution rate, average resolution time", "Ticket volume declining from month two; first-contact resolution above 70%"],
                ["User satisfaction", "A five-point satisfaction survey, net promoter score, and open-ended feedback", "Average of 4/5 or higher, trending upward from the first month"],
                ["Compatibility", "Share of critical applications tested; number of open incompatibilities", "100% of critical apps tested before the pilot; no critical incompatibility, or a planned fix"],
                ["Updates and security", "Share of devices patched on time, open critical vulnerabilities, failed services", "Critical security patches applied to at least 95% of devices within 30 days"],
                ["Backup and rollback", "Planned versus completed restore drills; successful rollback rate", "At least one successful file or system restore drill per quarter"],
                ["Cost and savings", "Three-to-five-year comparison of licence, support, training, integration, and hardware spend", "Licence spend falls while total cost of ownership stays controlled and predictable"]
              ]
            }
          },
          {
            type: "list",
            items: [
              {
                tr: "Ölçüme başlangıç değeriyle başlayın: Geçiş öncesinde destek çağrısı sayısını, lisans giderini, kritik kesinti süresini ve kullanıcı memnuniyetini ölçün. Aksi halde iyileşmeyi kanıtlamak zorlaşır.",
                en: "Start with baselines: measure ticket volume, licence spend, critical downtime, and user satisfaction before migration. Otherwise, proving improvement becomes difficult."
              },
              {
                tr: "Raporu tek sayfaya indirin: Yönetim için kapsam, öne çıkan riskler, karar bekleyen konular ve bir sonraki dönemin hedefleri tek sayfada görünsün. Ayrıntılı tabloları ek olarak sunun.",
                en: "Keep the report to one page: for management, show coverage, top risks, decisions needed, and next-period targets on a single page. Provide detailed tables as an appendix."
              },
              {
                tr: "Veriyi otomatik toplayın: Destek masası sistemi, envanter aracı, güncelleme yönetimi ve anket sonuçları aynı raporlama döneminde birleştirilebilsin. Elle hazırlanan raporlar gecikir ve güvenilirliğini yitirir.",
                en: "Collect data automatically: combine the support desk system, inventory tool, update management, and survey results in the same reporting period. Manual reports arrive late and lose credibility."
              },
              {
                tr: "İlk aylardaki artışı normal karşılayın: Geçişin hemen ardından destek çağrıları geçici olarak artabilir. Önemli olan çağrıların niteliğinin zamanla “nasıl yapılır?” sorusundan “şu hata düzeldi mi?” sorusuna dönüşmesidir.",
                en: "Expect an early spike: support tickets may rise temporarily right after migration. What matters is that, over time, they shift from “how do I do this?” to “has this bug been fixed?”."
              }
            ]
          },
          {
            type: "callout",
            tone: "tip",
            title: {
              tr: "Başarıyı yalnızca lisans tasarrufuyla ölçmeyin",
              en: "Do not measure success by licence savings alone"
            },
            text: {
              tr: "Kullanıcıların işini daha güvenli, daha az kesintili ve daha bağımsız yapabilmesi asıl hedeftir. Lisans tasarrufu önemli bir yan sonuçtur; ancak destek yükü, kullanıcı memnuniyeti ve hizmet sürekliliği ölçülmezse tasarruf kısa sürede görünmez maliyetlere dönüşebilir.",
              en: "The real goal is for users to do their work more securely, with fewer disruptions, and with greater independence. Licence savings are an important side effect; but if support load, user satisfaction, and service continuity are not measured, savings can quickly turn into hidden costs."
            }
          }
        ]
      },
      {
        id: "risks-pitfalls",
        icon: "alert-circle",
        title: {
          tr: "12. Sık yapılan hatalar ve riskler",
          en: "12. Common mistakes and risks"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "Başarısız geçişlerin çoğu teknik yetersizlikten değil, planlama ve değişim yönetimi boşluklarından kaynaklanır. Aşağıdaki tablo, kamu kurumlarında en sık görülen hataları ve bunları önlemenin yollarını özetler. Riskleri çeyreklik olarak gözden geçirmek, sorunları projeyi tıkayan krizlere dönüşmeden çözmenizi sağlar.",
              en: "Most failed migrations stem not from technical shortcomings but from gaps in planning and change management. The table below summarises the most common mistakes in public institutions and how to prevent them. Reviewing risks quarterly lets you resolve issues before they become project-stopping crises."
            }
          },
          {
            type: "table",
            headers: {
              tr: ["Hata veya risk", "Neden zararlı?", "Doğru yaklaşım"],
              en: ["Mistake or risk", "Why it hurts", "Better approach"]
            },
            rows: {
              tr: [
                ["Projeyi yalnızca bilişim ekibine bırakmak", "Sahiplik zayıf kalır, birimler değişime direnir ve kararlar gecikir", "Üst yönetim sponsoru ve birim temsilcilerinden oluşan bir yönetişim kurulu kurun; kararları düzenli toplantılarda kayda geçirin."],
                ["Lisans ücretini toplam maliyet sanmak", "Eğitim, destek ve entegrasyon gözden kaçar; geçiş yavaşlar ve görünmez maliyetler birikir", "Üç ila beş yıllık TCO hesaplayın; eğitim, destek, entegrasyon ve ihtiyat payını baştan bütçeleyin."],
                ["Pilotu göstermelik veya aceleye getirmek", "Gerçek iş yüklerindeki engeller görünmez, sonraki dalgalarda aynı sorunlar tekrar eder", "Temsilci bir birim seçin, yazılı başarı ölçütleri belirleyin ve pilota 6–12 hafta ayırın."],
                ["Eğitimi ve iletişimi atlamak", "Kullanıcılar yeni sistemi eski alışkanlıklarla kullanmaya çalışır; destek masası tıkanır", "Rol bazlı kısa eğitimler, şampiyon kullanıcılar ve ilk iki hafta yan yana destek planlayın."],
                ["İstisnaları yönetmemek", "Her istisna yeni bir standart yaratır; bakım ve destek yükü hızla artar", "Her istisna için gerekçe, sorumlu birim, geçerlilik süresi ve gözden geçirme tarihi yazın."],
                ["Geri dönüş planı olmadan dalga başlatmak", "Tek bir kritik uyumsuzluk bütün birimin işini durdurabilir", "İmaj yedeği, eski ortama erişim ve dalgayı durdurma ölçütlerini önceden hazırlayın."],
                ["Tedarik sözleşmelerini güncellememek", "Yeni alınan yazılım veya donanım Linux dışında kalır; geçiş sürekli istisna üretir", "Şartnamelere açık standart ve Linux uyumluluğu maddesi ekleyin; mevcut sözleşmeleri gözden geçirin."],
                ["Kullanıcı geri bildirimini toplamamak", "Küçük sorunlar büyür, kullanıcı güveni düşer ve proje sahipsiz kalır", "Haftalık geri bildirim döngüsü, kısa anketler ve destek verisi analizi kurun; sonuçları yazılı yanıtlayın."],
                ["Gölge BT'yi görmezden gelmek", "Kullanıcılar çözemedikleri işler için yetkisiz araçlara veya kişisel hesaplara yönelir", "İhtiyaçları hızla analiz edin, onaylı istisna yolunu açık tutun ve kullanım verilerini izleyin."]
              ],
              en: [
                ["Leaving the project to the IT team alone", "Ownership stays weak, units resist change, and decisions stall", "Set up a governance board with an executive sponsor and unit representatives; record decisions in regular meetings."],
                ["Treating licence fees as the total cost", "Training, support, and integration get overlooked; migration slows and hidden costs mount", "Calculate a three-to-five-year TCO; budget for training, support, integration, and contingency from the start."],
                ["Running a token or rushed pilot", "Obstacles in real workloads stay hidden and recur in later waves", "Pick a representative unit, set written success criteria, and allow 6–12 weeks for the pilot."],
                ["Skipping training and communication", "Users apply old habits to the new system and the support desk backs up", "Plan short role-based training, champions, and side-by-side support for the first two weeks."],
                ["Not managing exceptions", "Every exception creates a new standard; maintenance and support load rises fast", "For each exception, write down the justification, owning unit, validity period, and review date."],
                ["Starting a wave without a rollback plan", "One critical incompatibility can halt work across a whole unit", "Prepare an image backup, access to the old environment, and wave stop criteria in advance."],
                ["Not updating procurement contracts", "New software or hardware stays outside Linux, so migration keeps producing exceptions", "Add open standards and Linux compatibility clauses to specifications; review existing contracts."],
                ["Not collecting user feedback", "Small problems grow, user confidence drops, and the project loses its owners", "Set up a weekly feedback loop, short surveys, and support data analysis; respond to findings in writing."],
                ["Ignoring shadow IT", "Users turn to unauthorised tools or personal accounts for tasks they cannot complete", "Analyse needs quickly, keep an approved exception route open, and monitor usage data."]
              ]
            }
          },
          {
            type: "callout",
            tone: "warn",
            title: {
              tr: "Sessiz geri dönüşe dikkat edin",
              en: "Watch for the silent rollback"
            },
            text: {
              tr: "Kullanıcılar yeni sistemde bir işi yapamıyorsa çoğu zaman şikâyet etmek yerine eski bir aracı, kişisel bulutu veya yetkisiz bir yazılımı kullanmaya başlar. Bu “gölge BT” hem güvenlik hem de veri bütünlüğü riski taşır. Sessiz geri dönüşü önlemek için destek çağrılarını, kullanıcı anketlerini ve birim şampiyonlarının geri bildirimlerini birlikte izleyin; çözülmeyen sorunları görünür kılın.",
              en: "When users cannot complete a task on the new system, they often stop complaining and start using an old tool, a personal cloud, or unauthorised software. This “shadow IT” carries both security and data-integrity risk. To prevent a silent rollback, monitor support tickets, user surveys, and champion feedback together; make unresolved issues visible."
            }
          }
        ]
      },
      {
        id: "checklist",
        icon: "list",
        title: {
          tr: "İlk 90 gün için kontrol listesi",
          en: "A checklist for the first 90 days"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "Aşağıdaki liste, geçişin ilk çeyreğinde atılması gereken temel adımları özetler. Her maddeyi bir sorumluyla ve tarihle eşleştirin; gözden geçirme toplantılarında bu listeyi canlı bir araç olarak kullanın.",
              en: "The list below summarises the essential steps for the first quarter of the migration. Assign every item an owner and a date, and use the list as a living tool in review meetings."
            }
          },
          {
            type: "checklist",
            items: [
              {
                tr: "Yönetim sponsoru ve proje yöneticisi atandı; yönetişim kurulu ilk toplantısını yaptı.",
                en: "An executive sponsor and project manager are appointed; the governance board has held its first meeting."
              },
              {
                tr: "Envanter tamamlandı; cihaz, uygulama, lisans ve bağımlılık listesi güncel.",
                en: "The inventory is complete; the device, application, licence, and dependency list is current."
              },
              {
                tr: "Öncelik matrisi çıkarıldı; hızlı kazanımlar, web tabanlı uygulamalar ve kritik uzman yazılımları ayrıldı.",
                en: "The priority matrix is complete; quick wins, web-based apps, and critical specialist software are separated."
              },
              {
                tr: "Pilot birim seçildi; başarı ölçütleri ve geri dönüş planı yazılı hale getirildi.",
                en: "The pilot unit is selected; success criteria and a rollback plan are written down."
              },
              {
                tr: "Test laboratuvarı ve ilk Pardus standart imajı hazır; sürüm ve değişiklik kaydı tutuluyor.",
                en: "The test lab and the first standard Pardus image are ready; version and change records are kept."
              },
              {
                tr: "AD/SSSD, yazıcı, tarayıcı, dosya paylaşımı, e-posta ve e-imza senaryoları test edildi.",
                en: "AD/SSSD, printing, scanning, file sharing, email, and e-signature scenarios have been tested."
              },
              {
                tr: "Rol bazlı eğitim planı ve takvimi yayımlandı; şampiyon kullanıcılar belirlendi.",
                en: "The role-based training plan and calendar are published; champions are appointed."
              },
              {
                tr: "Destek masası kanalı, bilgi tabanı ve bilet öncelikleri tanımlandı; ilk hafta için nöbet planı yapıldı.",
                en: "The support desk channel, knowledge base, and ticket priorities are defined; an on-call rota is set for week one."
              },
              {
                tr: "Lisans yenileme tarihleri göç takvimiyle eşleştirildi; yeni tedarik şartnameleri gözden geçirildi.",
                en: "Licence renewal dates are mapped to the migration calendar; new procurement specifications have been reviewed."
              },
              {
                tr: "Güvenlik, güncelleme ve yedekleme politikaları yazılı; en az bir geri yükleme testi yapıldı.",
                en: "Security, update, and backup policies are written; at least one restore test has been completed."
              },
              {
                tr: "Haftalık pilot geri bildirim döngüsü işliyor; imaj güncellemeleri sürümleniyor.",
                en: "The weekly pilot feedback loop is running; image updates are versioned."
              },
              {
                tr: "İlk 90 gün raporu ve sonraki dalga için öneri yönetime sunuldu.",
                en: "The first 90-day report and a recommendation for the next wave have been presented to management."
              }
            ]
          },
          {
            type: "cta",
            title: {
              tr: "Kendi kurumunuz için yol haritasını başlatın",
              en: "Start the roadmap for your own institution"
            },
            text: {
              tr: "Açık kaynağa geçişin gerekçesini netleştirin, Pardus'u inceleyin ve kurumunuzdaki ilk uygulama setini PickFOSS kataloğundan seçin.",
              en: "Clarify the case for open source, explore Pardus, and choose your institution's first application set from the PickFOSS catalogue."
            },
            actions: [
              {
                label: { tr: "Neden açık kaynak?", en: "Why open source?" },
                href: "why.html",
                kind: "primary",
                icon: "shield-check"
              },
              {
                label: { tr: "Pardus'u incele", en: "Explore Pardus" },
                href: "distro.html?id=pardus",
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
              tr: "Aşağıdaki iki video, yazıdaki çerçeveyi gerçek kamu deneyimleriyle destekler. İlk video Berlin eyaletinin açık kaynak stratejisini ve uygulamada karşılaşılan zorlukları İngilizce olarak anlatır; ikinci video TÜBİTAK ULAKBİM'in Pardus Çalıştayı'nda kamu kurumlarındaki dönüşüm metodolojisini Türkçe olarak ele alır.",
              en: "The two videos below back up the framework in this guide with real public-sector experience. The first, in English, covers the state of Berlin's open-source strategy and the challenges of implementation; the second, in Turkish, covers the transformation methodology for public institutions from TÜBİTAK ULAKBİM's Pardus Workshop."
            }
          },
          {
            type: "videos",
            items: [
              {
                id: "dsHXM-mHCWQ",
                url: "https://www.youtube.com/watch?v=dsHXM-mHCWQ",
                title: {
                  tr: "Open Source as a Government Goal: Berlin's Strategy for Digital Sovereignty – Lessons Learned",
                  en: "Open Source as a Government Goal: Berlin's Strategy for Digital Sovereignty – Lessons Learned"
                },
                source: {
                  tr: "The Linux Foundation (İngilizce)",
                  en: "The Linux Foundation (English)"
                },
                description: {
                  tr: "Berlin eyaletinin 2025 açık kaynak stratejisini; OSPO kurulumundan satın alma hukukunda açık kaynağa öncelik verilmesine kadar yedi önlemi ve uygulamada karşılaşılan örgütsel, kültürel ve hukuki zorlukları anlatan oturum.",
                  en: "A session on the state of Berlin's 2025 open-source strategy: seven measures from establishing an OSPO to giving open source priority in procurement law, and the organisational, cultural, and legal challenges met in implementation."
                }
              },
              {
                id: "wA7oYiptAXc",
                url: "https://www.youtube.com/watch?v=wA7oYiptAXc",
                title: {
                  tr: "Pardus Çalıştayı 2019 – Pardus Dönüşüm Metodolojisi, Mehmet Mutlu ÇEKİÇ",
                  en: "Pardus Çalıştayı 2019 – Pardus Dönüşüm Metodolojisi, Mehmet Mutlu ÇEKİÇ"
                },
                source: {
                  tr: "TÜBİTAK ULAKBİM TV (Türkçe)",
                  en: "TÜBİTAK ULAKBİM TV (Turkish)"
                },
                description: {
                  tr: "TÜBİTAK ULAKBİM'in Pardus Çalıştayı'nda kamu kurumlarında Pardus dönüşümünün aşamalarını, saha deneyimlerini ve metodolojiyi anlatan Türkçe sunum.",
                  en: "A Turkish presentation from TÜBİTAK ULAKBİM's Pardus Workshop covering the phases, field experience, and methodology of Pardus transformation in public institutions."
                }
              }
            ]
          },
          {
            type: "links",
            title: {
              tr: "Resmî belgeler ve ilgili PickFOSS sayfaları",
              en: "Official documentation and related PickFOSS pages"
            },
            items: [
              {
                href: "article.html?id=linux-post-install-first-10-steps",
                label: { tr: "Kurulum sonrası ilk 10 adım", en: "The first 10 steps after installing Linux" },
                text: { tr: "Güncellemelerden sürücülere, Flatpak'ten yedeklemeye kadar kurulum sonrası rehberi", en: "Post-install guide covering updates, drivers, Flatpak, backups, and more" }
              },
              {
                href: "https://pardus.org.tr/",
                external: true,
                label: "Pardus",
                text: { tr: "Resmî indirme, belge ve destek sayfası", en: "Official download, documentation, and support site" }
              },
              {
                href: "https://pardus.org.tr/pardus-donusum/",
                external: true,
                label: { tr: "Pardus Dönüşüm", en: "Pardus Transformation" },
                text: { tr: "Kamu kurumları için dönüşüm ve geçiş bilgileri", en: "Transformation and migration information for public institutions" }
              },
              {
                href: "https://opensource.org/osd",
                external: true,
                label: "Open Source Definition",
                text: { tr: "Açık kaynak lisanslarının temel ölçütleri", en: "The core criteria for open-source licences" }
              },
              {
                href: "https://ulakbim.tubitak.gov.tr/",
                external: true,
                label: "TÜBİTAK ULAKBİM",
                text: { tr: "Pardus ve akademik ağ hizmetlerini geliştiren kurum", en: "The institution behind Pardus and academic network services" }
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
              tr: "Konuyu farklı açılardan destekleyen iki ek video: ilki İngilizce olarak açık kaynağın dijital egemenliğe katkısını, ikincisi Türkçe olarak kamuda açık kaynak kodlu yazılıma geçişi ele alıyor.",
              en: "Two extras that approach the topic from different angles: the first discusses how open source strengthens digital sovereignty in English, the second covers moving public institutions to open-source software in Turkish."
            },
            items: [
              {
                id: "rg0v1n-WYtQ",
                url: "https://www.youtube.com/watch?v=rg0v1n-WYtQ",
                title: {
                  tr: "How Open Source Strengthens Digital Sovereignty — Gabriele Columbro, Linux Foundation Europe",
                  en: "How Open Source Strengthens Digital Sovereignty — Gabriele Columbro, Linux Foundation Europe"
                },
                source: {
                  tr: "TFiR (İngilizce)",
                  en: "TFiR (English)"
                },
                description: {
                  tr: "Linux Foundation Europe'dan Gabriele Columbro, açık kaynağın kurumsal ve kamusal dijital egemenlikteki rolünü anlatıyor.",
                  en: "Gabriele Columbro of Linux Foundation Europe discusses open source's role in institutional and public digital sovereignty."
                }
              },
              {
                id: "VrIWTaE2hto",
                url: "https://www.youtube.com/watch?v=VrIWTaE2hto",
                title: {
                  tr: "Kamuda Açık Kaynak Kodlu Yazılıma Geçiş",
                  en: "Transition to Open-Source Software in the Public Sector"
                },
                source: {
                  tr: "BeyazNet (Türkçe)",
                  en: "BeyazNet (Turkish)"
                },
                description: {
                  tr: "Kamu kurumlarında açık kaynak yazılıma geçişin gerekçeleri, adımları ve dikkat edilmesi gerekenler.",
                  en: "Rationale, steps, and considerations for migrating public institutions to open-source software."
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
              tr: "Kamu kurumlarında açık kaynak dönüşümünü güvenilir kaynaklardan araştırmak için aşağıdaki kurumsal ve topluluk belgelerine bakabilirsiniz.",
              en: "To research open-source transformation in public institutions, consult the institutional and community resources below."
            }
          },
          {
            type: "links",
            items: [
              {
                href: "https://digitalpublicgoods.net/",
                external: true,
                label: "Digital Public Goods Alliance",
                text: {
                  tr: "Kamu yararına dijital açık kaynak çözümler için uluslararası iş birliği",
                  en: "International collaboration on open-source digital solutions for the public good"
                }
              },
              {
                href: "https://opensource.org/",
                external: true,
                label: "Open Source Initiative",
                text: {
                  tr: "Açık kaynak tanımı, lisanslar ve topluluk kaynakları",
                  en: "Open-source definition, licences, and community resources"
                }
              },
              {
                href: "https://www.linuxfoundation.org/",
                external: true,
                label: "The Linux Foundation",
                text: {
                  tr: "Kurumsal açık kaynak projeleri, eğitimler ve araştırmalar",
                  en: "Open-source projects, training, and research for organisations"
                }
              },
              {
                href: "https://www.pardus.org.tr/",
                external: true,
                label: "Pardus",
                text: {
                  tr: "TÜBİTAK ULAKBİM'in kamu kurumlarına yönelik Linux dağıtımı",
                  en: "TÜBİTAK ULAKBİM's Linux distribution for public institutions"
                }
              },
              {
                href: "https://github.com/pardus",
                external: true,
                label: "Pardus açık kaynak projeleri (GitHub)",
                text: {
                  tr: "Pardus kaynak kodları, araçları ve topluluk depoları",
                  en: "Pardus source code, tools, and community repositories"
                }
              },
              {
                href: "https://publiccode.eu/",
                external: true,
                label: "Public Money, Public Code",
                text: {
                  tr: "Kamu parasıyla geliştirilen yazılımın açık kaynak olmasını savunan FSFE kampanyası",
                  en: "FSFE campaign for publicly funded software to be open source"
                }
              },
              {
                href: "https://interoperable-europe.ec.europa.eu/collection/open-source-observatory-osor",
                external: true,
                label: "Open Source Observatory (OSOR)",
                text: {
                  tr: "Avrupa'da kamu sektörü açık kaynak örnekleri ve raporları",
                  en: "Public-sector open-source cases and reports from Europe"
                }
              },
              {
                href: "https://opensource.guide/",
                external: true,
                label: "Open Source Guides",
                text: {
                  tr: "Açık kaynak projeye katkı ve topluluk yönetimi rehberleri",
                  en: "Guides on contributing to and managing open-source communities"
                }
              }
            ]
          }
        ]
      }
    ]
  }
]);
