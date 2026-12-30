window.LP = window.LP || {};

LP.data.addUseCases([
  {
    id: "finance",
    icon: "calculator",
    tone: "teal",
    group: "society",
    readMinutes: 54,
    title: { tr: "Muhasebe ve Finans", en: "Accounting & Finance" },
    subtitle: { tr: "Defter, fatura, bütçe ve denetlenebilir kayıt", en: "Ledgers, invoices, budgets, and auditable records" },
    summary: { tr: "GnuCash, LibreOffice Calc ve güvenli arşivleme araçlarıyla muhasebe süreçlerini özgür yazılıma taşıma paketi.", en: "A pack for moving accounting workflows to free software with GnuCash, LibreOffice Calc, and secure archiving." },
    overview: {
      tr: [
        "Finans süreçlerinde en kritik gereksinim kayıtların doğruluğu, dönem sonu mutabakatı, yasal saklama ve denetim izidir. Elektronik tablolar, muhasebe programları, banka ekstreleri ve e-fatura dosyaları birbirine bağlı çalışır; geçiş sırasında tek bir formül hatası bile raporların güvenilirliğini etkileyebilir.",
        "Bu paket önce paralel çalışma ve mutabakat testini şart koşar: eski sistemden dönem verileri dışa aktarılır, açılış bakiyeleri kontrol edilir ve raporlar karşılaştırılır. Açık kaynak araçlar, verinin nerede durduğunu ve nasıl yedeklendiğini görünür kılarak hem maliyet hem de bağımsızlık kazandırır."
      ],
      en: [
        "The most critical requirements in finance are record accuracy, period-end reconciliation, legal retention, and an audit trail. Spreadsheets, accounting programs, bank statements, and e-invoice files work together; a single formula error during migration can affect the credibility of reports.",
        "This pack requires parallel running and reconciliation testing first: period data is exported from the old system, opening balances are checked, and reports are compared. Open-source tools make where data lives and how it is backed up visible, delivering both cost savings and independence."
      ]
    },
    outcomes: {
      tr: ["Açılış bakiyelerini ve raporları karşılaştırarak doğrulamak", "Banka ve e-fatura dosyalarını güvenli biçimde arşivlemek", "Lisans maliyetini düşürüp kayıt sahipliğini korumak"],
      en: ["Verify opening balances and reports against the old system", "Archive bank and e-invoice files securely", "Lower licence costs while keeping ownership of records"]
    },
    distros: [
      { id: "ubuntu", reason: { tr: "Uzun destekli LTS ve geniş donanım uyumuyla muhasebe istasyonlarında öngörülebilir bakım sağlar.", en: "Provides predictable maintenance on accounting workstations with long-supported LTS and broad hardware compatibility." } },
      { id: "linux-mint", reason: { tr: "Alıştığı masaüstü düzeni sayesinde muhasebe personelinin uyumu hızlanır; yazıcı ve tarayıcı kurulumu kolaydır.", en: "Accelerates accountant adoption through a familiar desktop layout and easy printer/scanner setup." } },
      { id: "debian", reason: { tr: "Kararlı paketler ve uzun güvenlik ömrüyle arşiv ve dosya sunucusu tarafını güvenle taşır.", en: "Safely handles the archive and file-server side with stable packages and long security life." } }
    ],
    apps: [
      { id: "gnucash", role: { tr: "Çift kayıtlı muhasebe, cari hesap takibi ve finansal raporlar için masaüstü uygulaması.", en: "Desktop app for double-entry bookkeeping, accounts receivable/payable tracking, and financial reports." } },
      { id: "libreoffice", role: { tr: "Bütçe modelleri, mutabakat tabloları ve yönetim raporları için Calc ve Writer.", en: "Calc and Writer for budget models, reconciliation tables, and management reports." } },
      { id: "kmymoney", role: { tr: "Kişisel ve küçük işletme bütçesi, banka hesabı takibi ve nakit akışı için.", en: "Personal and small-business budgeting, bank account tracking, and cash flow." } },
      { id: "homebank", role: { tr: "Harcama kategorileri, tekrarlayan işlemler ve grafik raporlarla nakit yönetimi için.", en: "Cash management with spending categories, recurring transactions, and charts." } },
      { id: "keepassxc", role: { tr: "Banka, e-fatura ve muhasebe sistemi parolalarını şifreli kasada tutmak için.", en: "Keep bank, e-invoice, and accounting system passwords in an encrypted vault." } },
      { id: "okular", role: { tr: "Ekstreleri, faturaları ve sözleşmeleri görüntülemek ve not eklemek için.", en: "View and annotate statements, invoices, and contracts." } },
      { id: "nextcloud", role: { tr: "Dosyaları sürüm geçmişiyle saklamak ve yetkili kişilerle paylaşmak için.", en: "Store files with version history and share them with authorised people." } },
      { id: "actual-budget", role: { tr: "Zarf yöntemiyle bütçe takibi ve senkronize hane/işletme planlaması için.", en: "Envelope-method budgeting and synced household or business planning." } }
    ],
    extras: [
      { id: "syncthing", role: { tr: "Şube ve ev ofis arasında şifreli olmayan yerel eşitleme yerine kontrollü paylaşım." } },
      { id: "timeshift", role: { tr: "Sistem güncellemesi öncesi anlık geri dönüş noktası." } },
      { id: "mat2", role: { tr: "Paylaşılacak belgelerden gizli meta verilerini temizlemek için." } }
    ],
    steps: [
      { title: { tr: "Dönem ve hesap planını dondurun", en: "Freeze the period and chart of accounts" }, text: { tr: "Geçiş tarihini bir dönem kapanışına denk getirin; mevcut hesap planı, vergi kodları, cari listesi ve açılış bakiyelerini dışa aktarıp yedekleyin.", en: "Align the migration date with a period close; export and back up the chart of accounts, tax codes, customer list, and opening balances." } },
      { title: { tr: "Paralel çalışma kurgulayın", en: "Set up parallel running" }, text: { tr: "Bir sonraki dönemde eski sistem ve yeni araç aynı işlemlerle yan yana çalışsın; günlük ve aylık rapor farklarını not edin.", en: "For the next period, run the old system and new tools side by side on the same transactions; record daily and monthly report differences." } },
      { title: { tr: "Formül ve rapor testleri yapın", en: "Test formulas and reports" }, text: { tr: "Bütçe tablolarını LibreOffice Calc ile açın; KDV, stopaj ve mutabakat formüllerini örnek verilerle kontrol edin, yuvarlama farklarını belgeleyin.", en: "Open budget workbooks in LibreOffice Calc; check VAT, withholding, and reconciliation formulas with sample data and document rounding differences." } },
      { title: { tr: "Arşiv ve saklama kuralı kurun", en: "Establish archive and retention rules" }, text: { tr: "Fatura ve ekstreleri yasal süre boyunca saklayacak dizin yapısını, adlandırma kuralını ve 3-2-1 yedek planını yazılı hale getirin.", en: "Document the directory structure, naming convention, and 3-2-1 backup plan for retaining invoices and statements for the legal period." } },
      { title: { tr: "Yetki ayrımı ve denetim izi", en: "Segregation of duties and audit trail" }, text: { tr: "Veri girişi, onay ve ödeme yetkilerini ayrı hesaplara bölün; değişikliklerin kaydını tutun ve parola kasasını yalnızca yetkililere verin.", en: "Separate data-entry, approval, and payment permissions across accounts; log changes and give the password vault only to authorised staff." } },
      { title: { tr: "Kapanış ve devir kontrolü", en: "Close and transfer check" }, text: { tr: "Bir dönem sonu kapanışını yeni sistemde tamamlayın; denetçi veya mali müşavirle raporları paylaşıp onay alın, eski veriyi salt okunur arşivde saklayın.", en: "Complete one period-end close in the new system; share reports with the auditor or accountant for sign-off and keep legacy data in a read-only archive." } }
    ],
    commands: [
      { label: { tr: "Ubuntu / Mint", en: "Ubuntu / Mint" }, cmd: "sudo apt install gnucash libreoffice keepassxc okular", note: { tr: "Muhasebe ve ofis araçlarını kurar.", en: "Installs accounting and office tools." } },
      { label: { tr: "Flatpak", en: "Flatpak" }, cmd: "flatpak install flathub org.gnucash.GnuCash org.keepassxc.KeePassXC", note: { tr: "Güncel sürümlerle kurulum.", en: "Install with current versions." } },
      { label: { tr: "Yedekleme", en: "Backup" }, cmd: "rsync -a --delete /home/user/finans/ /mnt/yedek/finans/", note: { tr: "Yerel arşiv dizinini ikinci diske eşitler; düzenli test edin.", en: "Mirrors the local archive directory to a second disk; test regularly." } }
    ],
    checklist: {
      tr: ["Açılış bakiyeleri doğrulandı", "Paralel dönem raporları karşılaştırıldı", "Yedekten geri yükleme test edildi", "Yetki ayrımı ve denetim izi tanımlandı", "Eski veri salt okunur arşivde saklandı"],
      en: ["Opening balances verified", "Parallel period reports compared", "Restore from backup tested", "Segregation of duties and audit trail defined", "Legacy data kept in a read-only archive"]
    },
    pitfalls: {
      tr: ["Formül içeren eski tabloları dönüştürmeden kullanmak hesaplama hatalarına yol açar.", "Yedeklerin sadece aynı diskte tutulması disk arızasında tüm kaydı siler.", "Muhasebe verisini kişisel bulut hesabına yüklemek denetim ve gizlilik sorunu yaratır."],
      en: ["Using legacy workbooks without converting formulas causes calculation errors.", "Keeping backups only on the same disk wipes all records on drive failure.", "Uploading accounting data to a personal cloud account creates audit and privacy problems."]
    },
    articles: ["microsoft-office-to-libreoffice-migration", "linux-backup-and-data-recovery", "privacy-and-security-guide", "open-source-office-productivity-guide"],
    categories: ["office", "privacy", "system"],
    related: ["smallbusiness", "legal", "office"]
  },
  {
    id: "ngo",
    icon: "megaphone",
    tone: "amber",
    group: "society",
    readMinutes: 55,
    title: { tr: "STK'lar ve Savunuculuk", en: "NGOs & Advocacy" },
    subtitle: { tr: "Güvenli iletişim, kampanya yönetimi ve bağışçı verisi", en: "Secure communication, campaign management, and donor data" },
    summary: { tr: "Sivil toplum kuruluşları için uçtan uca şifreli iletişim, gönüllü koordinasyonu ve bağışçı gizliliği paketi.", en: "A pack for civil society with end-to-end encrypted communication, volunteer coordination, and donor privacy." },
    overview: {
      tr: [
        "STK'lar baskı altında çalışabilir; iletişimlerinin gizliliği, gönüllü ve bağışçı verilerinin korunması ile kesintisiz çalışma kapasitesi hayati önem taşır. Ücretsiz veya düşük maliyetli kapalı platformlar veriyi dışarıda tutarken, açık kaynak araçlar kendi altyapınızı kurmanıza ve kaynağı denetlemenize imkân verir.",
        "Bu paket; güvenli mesajlaşma ve toplantı araçları, kendi barındırdığınız dosya ve iletişim platformları, şifreli notlar, bağış ve üye kayıtlarının korunması ve saha güvenliği için pratik adımlar sunar. Kriz anında erişilebilirlik kadar hesap devri ve yedeklerin güvenliği de planlanmalıdır."
      ],
      en: [
        "NGOs may operate under pressure; the confidentiality of their communications, protection of volunteer and donor data, and uninterrupted ability to work are vital. While free or low-cost closed platforms keep data outside, open-source tools let you host your own infrastructure and inspect the code.",
        "This pack offers practical steps for secure messaging and meetings, self-hosted file and communication platforms, encrypted notes, protection of donation and membership records, and field safety. Availability during a crisis, as well as account handover and backup security, must be planned."
      ]
    },
    outcomes: {
      tr: ["Ekip ve gönüllü iletişimini uçtan uca şifrelemek", "Bağışçı ve üye verilerini kendi sunucunuzda korumak", "Kriz anında erişilebilir, devredilebilir hesaplar oluşturmak"],
      en: ["Encrypt team and volunteer communication end to end", "Protect donor and member data on your own server", "Create accessible, transferable accounts for crises"]
    },
    distros: [
      { id: "tails", reason: { tr: "Yüksek riskli saha çalışması ve güvenli yazışma için USB'den çalışan, iz bırakmayan ortam.", en: "An amnesic USB environment for high-risk field work and secure correspondence." } },
      { id: "ubuntu", reason: { tr: "Gönüllüler için kolay kurulum ve geniş uygulama desteğiyle küçük ekiplerin yönetmesi kolaydır.", en: "Easy for small teams to manage with simple installation and broad app support for volunteers." } },
      { id: "debian", reason: { tr: "Kendi barındırdığınız Matrix, Nextcloud ve e-posta servisleri için uzun ömürlü sunucu tabanı.", en: "A long-lived server base for self-hosted Matrix, Nextcloud, and email services." } }
    ],
    apps: [
      { id: "signal-desktop", role: { tr: "Ekip ve gönüllü haberleşmesini uçtan uca şifreli tutmak, kaybolan mesajları sınırlamak için.", en: "Keep team and volunteer messaging end-to-end encrypted and limit disappearing messages." } },
      { id: "element", role: { tr: "Kendi Matrix sunucunuz üzerinden kanal, grup ve topluluk iletişimini barındırmak için.", en: "Host channels, groups, and community communication on your own Matrix server." } },
      { id: "jitsi-meet", role: { tr: "Güvenli çevrimiçi toplantı ve basın açıklaması yayınları için kendi barındırabileceğiniz görüntülü görüşme.", en: "Self-hostable video meetings for secure online gatherings and press briefings." } },
      { id: "nextcloud", role: { tr: "Kampanya belgeleri, gönüllü formları ve fotoğraf arşivini kendi sunucunuzda saklamak için.", en: "Store campaign documents, volunteer forms, and photo archives on your own server." } },
      { id: "cryptpad", role: { tr: "Basın bülteni, metin ve anket taslaklarını uçtan uca şifreli ortak düzenlemek için.", en: "Collaboratively edit press releases, texts, and polls end to end encrypted." } },
      { id: "keepassxc", role: { tr: "Ekip hesaplarının parolalarını rol bazlı paylaşmak ve devir teslimi güvenli yapmak için.", en: "Share team account passwords by role and hand over securely." } },
      { id: "tor-browser", role: { tr: "Sansür veya izleme riski olan bölgelerde anonim araştırma ve yayın erişimi için.", en: "Anonymous research and publishing access in regions with censorship or surveillance risk." } },
      { id: "mattermost-desktop", role: { tr: "Daha büyük ekiplerde özelleştirilebilir, kendi sunucunuzda çalışan iş kanalları için.", en: "Customisable work channels running on your own server for larger teams." } }
    ],
    extras: [
      { id: "onionshare", role: { tr: "Büyük dosyaları anonim ve şifreli paylaşmak için." } },
      { id: "mullvad-vpn", role: { tr: "Güvenilmeyen ağlarda trafiği maskelemek için." } },
      { id: "veracrypt", role: { tr: "Saha disklerinde hassas dosya kasası." } }
    ],
    steps: [
      { title: { tr: "Tehdit modeli ve veri envanteri", en: "Threat model and data inventory" }, text: { tr: "Hangi grupların izlendiğini, hangi verilerin (bağışçı, üye, saha) ifşa olursa zarar vereceğini ve hangi cihazların kaybolabileceğini değerlendirin; risk seviyesine göre araç seçin.", en: "Assess who might be watched, which data (donors, members, field contacts) would cause harm if exposed, and which devices may be lost; choose tools by risk level." } },
      { title: { tr: "İletişimi güvenli kanala taşıyın", en: "Move communication to a secure channel" }, text: { tr: "Ekip için Signal ve gerekirse kendi Matrix sunucunuzu kurun; doğrulama numaralarını paylaşın, grup davetlerini sınırlayın ve kaybolan mesaj süresini belirleyin.", en: "Set up Signal for the team and, if needed, your own Matrix server; verify safety numbers, limit group invites, and set disappearing-message timers." } },
      { title: { tr: "Hesap ve parola devrini düzenleyin", en: "Organise account and password handover" }, text: { tr: "Kurumsal hesapları kişisel telefon numaralarına bağlamayın; parola kasasında rol tabanlı paylaşım ve ayrılan gönüllü için erişim iptal prosedürü oluşturun.", en: "Do not tie organisational accounts to personal phone numbers; set up role-based sharing in the password vault and a revocation procedure for departing volunteers." } },
      { title: { tr: "Kendi servislerinizi barındırın", en: "Host your own services" }, text: { tr: "Nextcloud ve CryptPad gibi servisleri şifreli disk, otomatik yedek ve güncelleme takvimiyle kurun; alan adı ve TLS sertifikasını doğru yapılandırın.", en: "Deploy services such as Nextcloud and CryptPad with encrypted disks, automatic backups, and an update schedule; configure domains and TLS correctly." } },
      { title: { tr: "Saha ve cihaz güvenliği", en: "Field and device safety" }, text: { tr: "Yüksek riskli bölgelerde Tails veya tam disk şifreli cihaz kullanın; ekran kilidi, uzaktan silme ve buluşma öncesi cihaz temizliği kurallarını yazın.", en: "Use Tails or full-disk-encrypted devices in high-risk areas; write rules for screen locks, remote wipe, and device hygiene before meetings." } },
      { title: { tr: "Yedek ve kriz tatbikatı", en: "Backup and crisis drill" }, text: { tr: "Yedekleri farklı şehirlerde ve şifreli olarak tutun; anahtar kaybında erişim prosedürünü ve ekip üyelerinin kriz iletişim ağacını test edin.", en: "Keep encrypted backups in different cities and test the key-recovery procedure and the team's crisis communication tree." } }
    ],
    commands: [
      { label: { tr: "Ubuntu / Debian", en: "Ubuntu / Debian" }, cmd: "sudo apt install signal-desktop keepassxc thunderbird", note: { tr: "Güvenli iletişim ve parola kasası.", en: "Secure communication and password vault." } },
      { label: { tr: "Flatpak", en: "Flatpak" }, cmd: "flatpak install flathub im.riot.Riot org.cryptpad.CryptPad app.tor.browser", note: { tr: "Matrix istemcisi, CryptPad ve Tor Browser.", en: "Matrix client, CryptPad, and Tor Browser." } },
      { label: { tr: "Matrix sunucusu", en: "Matrix server" }, cmd: "docker run -d --name synapse -v /srv/synapse:/data -p 8008:8008 matrixdotorg/synapse:latest", note: { tr: "Örnek Synapse konteyneri; üretimde TLS ve yedek yapılandırması ekleyin.", en: "Sample Synapse container; add TLS and backup configuration for production." } }
    ],
    checklist: {
      tr: ["Ekip iletişimi doğrulandı", "Parola kasası ve rol paylaşımı kuruldu", "Kendi servisler yedeklendi", "Ayrılan gönüllü erişim iptali yazıldı", "Kriz iletişim planı test edildi"],
      en: ["Team communication verified", "Password vault and role sharing set up", "Self-hosted services backed up", "Departing-volunteer revocation documented", "Crisis communication plan tested"]
    },
    pitfalls: {
      tr: ["Kurumsal hesapları kişisel cihazlara bağlamak ayrılışlarda erişim sorunu yaratır.", "Yedek şifresini tek kişide tutmak kriz anında erişimi engeller.", "Düşük riskli işlerde aşırı karmaşık sistem kurmak gönüllüleri yorar."],
      en: ["Tying organisational accounts to personal devices creates access problems when people leave.", "Holding the backup passphrase with one person blocks access during a crisis.", "Over-engineering low-risk work exhausts volunteers."]
    },
    articles: ["opsec-and-digital-privacy-guide", "privacy-and-security-guide", "digital-censorship-bypass-guide", "open-source-communication-community-tools", "self-hosted-cloud-photos-nextcloud-immich"],
    categories: ["privacy", "internet", "virtualization"],
    related: ["privacy", "remote", "government"]
  },
  {
    id: "smallbusiness",
    icon: "store",
    tone: "teal",
    group: "society",
    readMinutes: 53,
    title: { tr: "KOBİ'ler ve Girişimciler", en: "SMEs & Entrepreneurs" },
    subtitle: { tr: "Düşük maliyet, temel operasyon ve müşteri verisi güvenliği", en: "Low cost, core operations, and customer data security" },
    summary: { tr: "Küçük işletmeler için muhasebe, belge, e-posta, tasarım ve yedekleme araçlarını tek bütçede toplayan başlangıç paketi.", en: "A starter pack that bundles accounting, documents, email, design, and backup tools for small businesses on one budget." },
    overview: {
      tr: [
        "Küçük işletmeler için her lisans ücreti doğrudan kârdan düşer; buna karşılık müşteri kayıtları, faturalar ve iletişim de profesyonel görünmek zorundadır. Açık kaynak ofis, tasarım, muhasebe ve dosya paylaşımı araçları, tekrar eden abonelikleri azaltırken verinin işletmenin kendi kontrolünde kalmasını sağlar.",
        "Bu paket; teklif ve fatura şablonları, basit muhasebe, e-posta, logo ve sosyal medya görselleri, müşteri dosyalarının yedeklenmesi ve çalışan bilgisayarlarının güvenliği gibi günlük ihtiyaçlara odaklanır. Büyüdükçe kendi sunucunuza taşınabilecek bir yapıyla başlamak ölçeklenmeyi kolaylaştırır."
      ],
      en: [
        "For small businesses, every licence fee comes straight out of profit, yet customer records, invoices, and communications still have to look professional. Open-source office, design, accounting, and file-sharing tools cut recurring subscriptions while keeping data under the business's control.",
        "This pack focuses on daily needs such as quote and invoice templates, simple accounting, email, logo and social media graphics, backing up client files, and securing staff computers. Starting with a structure that can move to your own server as you grow makes scaling easier."
      ]
    },
    outcomes: {
      tr: ["Yazılım abonelik maliyetlerini azaltmak", "Teklif, fatura ve müşteri dosyalarını düzenli yönetmek", "Müşteri verisini yedekli ve erişim kontrollü tutmak"],
      en: ["Reduce software subscription costs", "Manage quotes, invoices, and client files tidily", "Keep customer data backed up and access-controlled"]
    },
    distros: [
      { id: "linux-mint", reason: { tr: "Tek kişilik ofislerde kurulumu ve bakımı en kolay, tanıdık masaüstü deneyimi sunar.", en: "Offers the easiest install and maintenance for solo offices with a familiar desktop experience." } },
      { id: "ubuntu", reason: { tr: "Yazıcı, tarayıcı ve muhasebe çevre birimlerinde geniş uyumluluk ve uzun destek sağlar.", en: "Provides broad compatibility with printers, scanners, and accounting peripherals plus long support." } },
      { id: "fedora", reason: { tr: "Güncel araçlar ve düzenli sürümlerle tasarım ve geliştirme işlerini de aynı makinede yürütmeye uygun.", en: "Suitable for running design and development work on the same machine with current tools and regular releases." } }
    ],
    apps: [
      { id: "libreoffice", role: { tr: "Teklif, fatura, sözleşme ve müşteri raporlarını hazırlamak için şablonlu ofis paketi.", en: "Office suite with templates for quotes, invoices, contracts, and client reports." } },
      { id: "onlyoffice", role: { tr: "Müşteriden gelen karmaşık Office dosyalarını düzenlemek için ikincil araç.", en: "Secondary tool for editing complex Office files received from clients." } },
      { id: "gnucash", role: { tr: "Gelir-gider, cari hesap ve nakit akışını basit çift kayıtla takip etmek için.", en: "Track income, expenses, accounts, and cash flow with simple double-entry bookkeeping." } },
      { id: "thunderbird", role: { tr: "Kurumsal e-posta, teklif yazışmaları ve müşteri kişilerini yönetmek için.", en: "Manage business email, quote correspondence, and client contacts." } },
      { id: "nextcloud", role: { tr: "Müşteri dosyalarını paylaşmak ve çalışanlar arasında sürüm geçmişiyle saklamak için.", en: "Share client files and store them with version history across staff." } },
      { id: "gimp", role: { tr: "Sosyal medya görselleri, ürün fotoğrafları ve basit banner düzenlemeleri için.", en: "Edit social media graphics, product photos, and simple banners." } },
      { id: "inkscape", role: { tr: "Logo, kartvizit ve vektörel etiket tasarımı için.", en: "Design logos, business cards, and vector labels." } },
      { id: "keepassxc", role: { tr: "Müşteri portalları, pazaryeri ve banka parolalarını güvenli tutmak için.", en: "Keep customer portals, marketplaces, and bank passwords secure." } }
    ],
    extras: [
      { id: "localsend", role: { tr: "Dükkan ve ofis cihazları arasında hızlı dosya aktarımı." } },
      { id: "pika-backup", role: { tr: "Müşteri klasörlerini zamanlanmış biçimde yedeklemek için." } },
      { id: "flameshot", role: { tr: "Sipariş ve ürün ekran görüntülerini hızlıca müşteriye iletmek için." } }
    ],
    steps: [
      { title: { tr: "Abonelik ve araç listesini çıkarın", en: "List subscriptions and tools" }, text: { tr: "Aylık yazılım giderlerini, hangi işler için hangi aracı kullandığınızı ve müşteri dosyalarının nerede durduğunu yazın; ilk geçişte en pahalı ve en basit iki aracı seçin.", en: "Write down monthly software costs, which tool serves which task, and where client files live; for the first migration pick the two most expensive and simplest tools." } },
      { title: { tr: "Marka ve şablonları oluşturun", en: "Create brand assets and templates" }, text: { tr: "LibreOffice ile fatura, teklif ve sözleşme şablonları hazırlayın; logo ve renk dosyalarını tek klasörde toplayın.", en: "Prepare invoice, quote, and contract templates in LibreOffice; keep logo and colour files in one folder." } },
      { title: { tr: "E-posta ve alan adını doğrulayın", en: "Verify email and domain" }, text: { tr: "Thunderbird'de kurumsal hesabı yapılandırın, SPF/DKIM kayıtlarının doğru olduğundan emin olun ve imza şablonunu güncelleyin.", en: "Configure the business account in Thunderbird, confirm SPF/DKIM records are correct, and update the signature template." } },
      { title: { tr: "Müşteri dosyalarını yedekleyin", en: "Back up client files" }, text: { tr: "Müşteri klasörlerini harici diske ve mümkünse ikinci bir konuma şifreli olarak yedekleyin; geri yükleme testi yapın.", en: "Back up client folders encrypted to an external drive and, if possible, a second location; test a restore." } },
      { title: { tr: "Temel güvenlik ayarlarını yapın", en: "Apply basic security settings" }, text: { tr: "Disk şifreleme, ekran kilidi, otomatik güncelleme ve parola kasası kullanın; çalışan bilgisayarlarında ayrı kullanıcı hesapları açın.", en: "Enable disk encryption, screen lock, automatic updates, and a password vault; create separate user accounts on staff computers." } },
      { title: { tr: "Müşteriye geçişi bildirin", en: "Tell clients about the change" }, text: { tr: "Gönderilen belgelerin PDF ve Office biçimlerini test edin; müşterilerden gelen dosyaların açılabildiğinden emin olun ve aşamalı geçişi duyurun.", en: "Test PDF and Office outputs of sent documents, confirm inbound client files open correctly, and announce the phased change." } }
    ],
    commands: [
      { label: { tr: "Ubuntu / Mint", en: "Ubuntu / Mint" }, cmd: "sudo apt install libreoffice gnucash thunderbird gimp inkscape", note: { tr: "Ofis, muhasebe, e-posta ve tasarım araçları.", en: "Office, accounting, email, and design tools." } },
      { label: { tr: "Flatpak", en: "Flatpak" }, cmd: "flatpak install flathub org.onlyoffice.desktopeditors com.nextcloud.desktopclient.nextcloud", note: { tr: "İkincil ofis ve dosya eşitleme.", en: "Secondary office and file sync." } },
      { label: { tr: "Yedek", en: "Backup" }, cmd: "rsync -a --delete /home/user/musteriler/ /mnt/yedek/musteriler/", note: { tr: "Müşteri klasörünü ikinci diske yansıtır.", en: "Mirrors the client folder to a second disk." } }
    ],
    checklist: {
      tr: ["Fatura ve teklif şablonları hazır", "E-posta ve alan adı kayıtları doğrulandı", "Müşteri dosyaları yedeklendi", "Çalışan hesapları ayrıldı", "Giden belgeler müşteride test edildi"],
      en: ["Invoice and quote templates ready", "Email and domain records verified", "Client files backed up", "Staff accounts separated", "Outgoing documents tested with a client"]
    },
    pitfalls: {
      tr: ["Müşteri dosyalarını tek bilgisayarda tutmak işletmeyi tek arızaya bağımlı kılar.", "Kişisel e-posta ile kurumsal yazışma yapmak marka güvenini zedeler.", "Tüm araçları aynı anda değiştirmek günlük operasyonu durdurur."],
      en: ["Keeping client files on one computer makes the business depend on a single failure.", "Using personal email for business correspondence undermines brand trust.", "Changing every tool at once halts daily operations."]
    },
    articles: ["open-source-office-productivity-guide", "microsoft-office-to-libreoffice-migration", "linux-backup-and-data-recovery", "privacy-and-security-guide", "self-hosted-cloud-photos-nextcloud-immich"],
    categories: ["office", "multimedia", "system"],
    related: ["finance", "office", "ngo"]
  },
  {
    id: "remote",
    icon: "wifi",
    tone: "amber",
    group: "society",
    readMinutes: 53,
    title: { tr: "Uzaktan Çalışanlar", en: "Remote Workers" },
    subtitle: { tr: "Güvenli bağlantı, toplantı ve dağınık ekip düzeni", en: "Secure connectivity, meetings, and distributed team workflows" },
    summary: { tr: "Uzaktan çalışanlar için VPN, şifreli iletişim, ekran paylaşımı, dosya eşitleme ve güvenli ortak çalışma paketi.", en: "A pack for remote workers with VPN, encrypted communication, screen sharing, file sync, and secure collaboration." },
    overview: {
      tr: [
        "Uzaktan çalışmada riskler ofis dışına taşınır: güvenilmeyen Wi-Fi ağları, karışan kişisel ve kurumsal hesaplar, kaybolan dizüstüler ve ekran paylaşımı sırasında yanlışlıkla açılan pencereler. Güvenli bir uzaktan çalışma düzeni, güçlü kimlik doğrulama, şifreli tüneller ve uygulama bazlı erişim sınırlarıyla kurulur.",
        "Bu paket; iş ve kişisel hesapları ayırmayı, kurumsal VPN veya kendi WireGuard sunucunuza güvenli bağlanmayı, şifreli mesajlaşma ve toplantı araçlarını, dosya senkronizasyonunu ve uptime/bağlantı sorunlarında hızlı teşhis adımlarını içerir. Ev ağınızı da güçlü parola ve güncel yönlendirici yazılımıyla korumak gerekir."
      ],
      en: [
        "Risks move outside the office when working remotely: untrusted Wi-Fi, mixed personal and corporate accounts, lost laptops, and windows accidentally shown during screen sharing. A secure remote-work setup is built on strong authentication, encrypted tunnels, and application-level access boundaries.",
        "This pack covers separating work and personal accounts, connecting securely to a corporate VPN or your own WireGuard server, encrypted messaging and meeting tools, file sync, and quick diagnostics for uptime or connection problems. Protect your home network with strong passwords and updated router firmware too."
      ]
    },
    outcomes: {
      tr: ["Güvenilmeyen ağlarda güvenli bağlantı kurmak", "İş ve kişisel hesapları net biçimde ayırmak", "Toplantı, dosya ve ekip iletişimini şifreli araçlarla yürütmek"],
      en: ["Build secure connections on untrusted networks", "Separate work and personal accounts clearly", "Run meetings, files, and team communication on encrypted tools"]
    },
    distros: [
      { id: "ubuntu", reason: { tr: "Kurumsal VPN istemcileri, video konferans ve çevre birimleriyle en geniş uyumluluğu sunar.", en: "Offers the broadest compatibility with corporate VPN clients, video conferencing, and peripherals." } },
      { id: "fedora", reason: { tr: "Güncel güvenlik yamaları ve modern masaüstüyle geliştiriciler ve teknik ekipler için iyi bir seçim.", en: "A good pick for developers and technical teams with current security patches and a modern desktop." } },
      { id: "linux-mint", reason: { tr: "Düşük bakımlı, tanıdık arayüzüyle günlük ofis ve iletişim işleri için rahat kullanım sağlar.", en: "Provides comfortable daily office and communication use with a low-maintenance, familiar interface." } }
    ],
    apps: [
      { id: "wireguard", role: { tr: "Kendi VPN sunucunuza veya kurumsal ağınıza hafif, hızlı ve modern şifreli tünel kurmak için.", en: "Build a lightweight, fast, modern encrypted tunnel to your own VPN server or corporate network." } },
      { id: "signal-desktop", role: { tr: "Ekip içi hızlı ve uçtan uca şifreli mesajlaşma için.", en: "Fast, end-to-end encrypted messaging within the team." } },
      { id: "element", role: { tr: "Kurumsal sohbet kanalları ve dosya paylaşımını Matrix üzerinden yönetmek için.", en: "Manage corporate chat channels and file sharing over Matrix." } },
      { id: "jitsi-meet", role: { tr: "Tarayıcıdan katılım kolaylığı olan güvenli görüntülü toplantılar için.", en: "Secure video meetings with easy browser participation." } },
      { id: "nextcloud", role: { tr: "Kurumsal dosyaları şifreli olarak eşitlemek ve paylaşmak için.", en: "Sync and share corporate files encrypted." } },
      { id: "keepassxc", role: { tr: "İş hesaplarının parolalarını kişisel kasalardan ayırmak için.", en: "Keep work account passwords separate from personal vaults." } },
      { id: "libreoffice", role: { tr: "Teklif, rapor ve toplantı notlarını çevrimdışı da düzenleyebilmek için.", en: "Edit proposals, reports, and meeting notes even offline." } },
      { id: "rustdesk", role: { tr: "Ofisteki bilgisayara güvenli uzaktan destek bağlantısı kurmak için.", en: "Connect securely to an office computer for remote support." } }
    ],
    extras: [
      { id: "tailscale", role: { tr: "Karmaşık VPN yapılandırması olmadan cihazlar arası özel ağ." } },
      { id: "syncthing", role: { tr: "Kendi cihazlarınız arasında bulut gerektirmeyen dosya eşitleme." } },
      { id: "mullvad-browser", role: { tr: "Müşteri ve araştırma işlerini izleme riskini azaltmak için." } }
    ],
    steps: [
      { title: { tr: "Cihaz ve hesap ayrımını yapın", en: "Separate devices and accounts" }, text: { tr: "İş için ayrı kullanıcı hesabı veya ayrı profil kullanın; kişisel ve kurumsal bulut hesaplarını karıştırmayın, kurumsal parolaları ayrı kasada tutun.", en: "Use a separate work user account or profile; do not mix personal and corporate cloud accounts, and keep corporate passwords in a separate vault." } },
      { title: { tr: "VPN ve çok faktörlü doğrulamayı doğrulayın", en: "Verify VPN and multi-factor authentication" }, text: { tr: "Kurumsal VPN istemcisini veya kendi WireGuard profilinizi kurun; MFA uygulamasıyla oturum açmayı ve bağlantı kesildiğinde ne olacağını test edin.", en: "Install the corporate VPN client or your own WireGuard profile; test signing in with an MFA app and what happens when the tunnel drops." } },
      { title: { tr: "Toplantı ve ekran paylaşımı ayarları", en: "Meeting and screen-sharing settings" }, text: { tr: "Jitsi veya kurumsal toplantı aracında ekran paylaşımı, bekleme odası, kayıt izni ve bildirim gizleme ayarlarını yapın; yanlış pencere paylaşımını önlemek için temiz masaüstü kullanın.", en: "Configure screen sharing, waiting rooms, recording consent, and notification hiding in Jitsi or your corporate meeting tool; use a clean desktop to avoid sharing the wrong window." } },
      { title: { tr: "Dosya eşitleme ve çevrimdışı erişim", en: "File sync and offline access" }, text: { tr: "Nextcloud veya Syncthing ile kritik dosyaları seçerek eşitleyin; çakışma kurallarını ve yerel disk alanını kontrol edin.", en: "Selectively sync critical files with Nextcloud or Syncthing; check conflict rules and local disk space." } },
      { title: { tr: "Ev ağı ve fiziksel güvenlik", en: "Home network and physical security" }, text: { tr: "Yönlendirici yönetici parolasını değiştirin, WPA3/WPA2 kullanın, dizüstü ekran kilidini kısaltın ve cihaz kaybolursa erişim iptal adımlarını yazın.", en: "Change the router admin password, use WPA3/WPA2, shorten the laptop screen-lock timeout, and document access revocation if a device is lost." } },
      { title: { tr: "Bağlantı sorunları için teşhis kutusu", en: "Diagnostics kit for connection problems" }, text: { tr: "Toplantı öncesi bağlantı testi için hız, gecikme ve DNS kontrol komutlarını öğrenin; yedek internet (mobil erişim noktası) planınız olsun.", en: "Learn speed, latency, and DNS check commands for pre-meeting tests; keep a backup internet plan such as a mobile hotspot." } }
    ],
    commands: [
      { label: { tr: "Ubuntu / Debian", en: "Ubuntu / Debian" }, cmd: "sudo apt install wireguard keepassxc thunderbird", note: { tr: "VPN, parola kasası ve e-posta istemcisi.", en: "VPN, password vault, and email client." } },
      { label: { tr: "Flatpak", en: "Flatpak" }, cmd: "flatpak install flathub org.signal.Signal im.riot.Riot org.jitsi.jitsi-meet", note: { tr: "Şifreli mesajlaşma ve toplantı.", en: "Encrypted messaging and meetings." } },
      { label: { tr: "Bağlantı testi", en: "Connection test" }, cmd: "ping -c 4 1.1.1.1 && resolvectl status", note: { tr: "Gecikme ve DNS çözümlemesini kontrol eder.", en: "Checks latency and DNS resolution." } }
    ],
    checklist: {
      tr: ["İş ve kişisel hesaplar ayrıldı", "VPN ve MFA test edildi", "Ekran paylaşımı ve bildirim gizleme ayarlandı", "Kritik dosyalar çevrimdışı erişilebilir", "Kayıp cihaz erişim iptali yazıldı"],
      en: ["Work and personal accounts separated", "VPN and MFA tested", "Screen sharing and notification hiding configured", "Critical files available offline", "Lost-device revocation documented"]
    },
    pitfalls: {
      tr: ["Toplantıda tüm masaüstünü paylaşmak özel veya gizli pencereleri ifşa eder.", "Kurumsal parolayı kişisel tarayıcıda kaydetmek cihaz kaybında riski büyütür.", "Halka açık Wi-Fi'da VPN olmadan kurumsal sisteme girmek trafiği açar."],
      en: ["Sharing the whole desktop in a meeting exposes private or confidential windows.", "Saving corporate passwords in a personal browser increases risk if the device is lost.", "Signing into corporate systems on public Wi-Fi without a VPN exposes traffic."]
    },
    articles: ["opsec-and-digital-privacy-guide", "privacy-and-security-guide", "build-your-own-vpn-server", "open-source-communication-community-tools", "digital-censorship-bypass-guide"],
    categories: ["privacy", "internet", "networking"],
    related: ["office", "ngo", "developers"]
  },
  {
    id: "family",
    icon: "baby",
    tone: "teal",
    group: "society",
    readMinutes: 52,
    title: { tr: "Aileler ve Çocuklar", en: "Families & Children" },
    subtitle: { tr: "Güvenli çocuk profili, eğitim oyunları ve aile içi ekran dengesi", en: "Safe child profiles, educational games, and healthy screen balance at home" },
    summary: { tr: "Çocuklar için güvenli ve reklamsız öğrenme araçları, ebeveyn kontrolleri, aile medya merkezi ve ortak cihaz düzeni.", en: "Safe, ad-free learning tools for children, parental controls, a family media centre, and shared-device rules." },
    overview: {
      tr: [
        "Çocukların ekran başında geçirdiği süre arttıkça reklam, veri toplama ve uygunsuz içerik riskleri de büyür. Açık kaynak eğitim oyunları ve medya araçları reklam takibi içermez, içerik üzerinde ebeveyn denetimi sağlar ve çocuğun yaşına uygun bir ortam kurmayı kolaylaştırır.",
        "Bu paket; çocuk hesabı ve ebeveyn denetimi, okul öncesi öğrenme oyunları, çevrimdışı ansiklopedi ve kütüphane, aile film arşivi ve ekran süresi kurallarını birlikte ele alır. Amaç yasaklarla değil, güvenli sınırlar ve birlikte kullanılan içeriklerle sağlıklı bir dijital düzen kurmaktır."
      ],
      en: [
        "As children spend more time on screens, risks from advertising, data collection, and inappropriate content grow. Open-source educational games and media tools carry no ad tracking, let parents supervise content, and make it easier to create an age-appropriate environment.",
        "This pack combines child accounts and parental controls, early-learning games, offline encyclopedias and libraries, a family movie archive, and screen-time rules. The goal is not bans but healthy digital habits built on safe boundaries and shared content."
      ]
    },
    outcomes: {
      tr: ["Çocuklar için reklamsız ve yaşa uygun bir ortam kurmak", "Ekran süresi ve uygulama erişimini denetlemek", "Aile medya ve öğrenme arşivini güvenle yönetmek"],
      en: ["Create an ad-free, age-appropriate environment for children", "Supervise screen time and app access", "Manage a family media and learning archive safely"]
    },
    distros: [
      { id: "linux-mint", reason: { tr: "Tanıdık ve renkli masaüstü, kolay kullanıcı hesapları ve ebeveyn denetimi araçlarıyla aile bilgisayarına uygundur.", en: "Suitable for a family computer with a familiar, colourful desktop, easy user accounts, and parental control tools." } },
      { id: "ubuntu", reason: { tr: "Geniş donanım ve ebeveyn denetimi desteğiyle oturum açma, zaman sınırı ve web filtreleme araçlarını kolayca kurar.", en: "Easily sets up sign-in, time limits, and web-filtering tools with broad hardware and parental-control support." } },
      { id: "raspberry-pi-os", reason: { tr: "Düşük maliyetli Raspberry Pi üzerinde çocuklar için öğrenme ve medya merkezi kurmaya uygundur.", en: "Well-suited to building a learning and media centre for children on a low-cost Raspberry Pi." } }
    ],
    apps: [
      { id: "gcompris-qt", role: { tr: "Okul öncesi ve ilkokul çocukları için matematik, okuma ve mantık etkinlikleri içeren reklamsız oyun paketi.", en: "Ad-free activity suite with maths, reading, and logic games for preschool and primary children." } },
      { id: "tuxpaint", role: { tr: "Küçük çocukların yaratıcı resim yapmasını ve ses efektleriyle oynamasını sağlayan basit boyama aracı.", en: "Simple drawing tool that lets young children paint creatively and play with sound effects." } },
      { id: "scratch", role: { tr: "Çocukların bloklarla hikâye, oyun ve animasyon tasarlayarak kodlamayı öğrenmesi için.", en: "Lets children learn coding by designing stories, games, and animations with blocks." } },
      { id: "kiwix", role: { tr: "İnternet olmadan çalışan çocuk ansiklopedisi ve eğitim içerikleri için.", en: "Offline children's encyclopedia and educational content." } },
      { id: "calibre", role: { tr: "Çocuk e-kitaplarını düzenlemek ve okuma listeleri oluşturmak için.", en: "Organise children's e-books and create reading lists." } },
      { id: "kodi", role: { tr: "Aile filmlerini ve çizgi filmleri TV'de düzenli bir kütüphaneden oynatmak için.", en: "Play family films and cartoons from an organised library on the TV." } },
      { id: "firefox", role: { tr: "Ebeveyn denetimi eklentileriyle çocuklar için filtrelenmiş web erişimi sağlamak için.", en: "Offer filtered web access for children with parental-control extensions." } },
      { id: "timeshift", role: { tr: "Çocukların yanlışlıkla bozduğu sistemi hızlıca geri almak için.", en: "Quickly restore the system after accidental damage by children." } }
    ],
    extras: [
      { id: "gnome-clocks", role: { tr: "Ekran süresi ve yatma saati hatırlatıcıları için." } },
      { id: "paper-clip", role: { tr: "Çocukların yazdığı kısa notları saklamak için." } },
      { id: "localsend", role: { tr: "Aile cihazları arasında fotoğraf ve ödev göndermek için." } }
    ],
    steps: [
      { title: { tr: "Çocuk hesabı ve yaş sınırı tanımlayın", en: "Create child accounts and age limits" }, text: { tr: "Her çocuk için standart kullanıcı olmayan ayrı hesap açın; uygulama mağazası erişimini sınırlayın ve yaşa uygun ekran süresi kurallarını belirleyin.", en: "Create a separate non-admin account for each child; restrict app-store access and agree on age-appropriate screen-time rules." } },
      { title: { tr: "Eğitim oyunlarını kurun", en: "Install educational games" }, text: { tr: "Gcompris, Tux Paint ve Scratch'i çocuk hesabına kurun; internet bağlantısı gerektirmeden çalıştıklarını doğrulayın.", en: "Install Gcompris, Tux Paint, and Scratch for the child account; verify they work without an internet connection." } },
      { title: { tr: "Çevrimdışı kütüphane ve medya oluşturun", en: "Build an offline library and media archive" }, text: { tr: "Kiwix ve Calibre ile yaşa uygun içerikleri indirin; Kodi'de aile filtreli bir medya kütüphanesi kurun.", en: "Download age-appropriate content with Kiwix and Calibre; set up a family-filtered media library in Kodi." } },
      { title: { tr: "Web ve reklam engelleme ayarları", en: "Configure web and ad blocking" }, text: { tr: "Çocuk hesabında tarayıcıyı açılış sayfası ve eklentilerle sınırlayın; ağ düzeyinde DNS filtreleme kullanmayı değerlendirin.", en: "Restrict the browser with a home page and extensions in the child account; consider network-level DNS filtering." } },
      { title: { tr: "Ortak cihaz ve yedekleme düzeni", en: "Shared-device and backup routine" }, text: { tr: "Çocukların ödev ve fotoğraflarını düzenli yedekleyin; sistem değişikliklerinden önce Timeshift anlık görüntüsü alın.", en: "Regularly back up children's homework and photos; take a Timeshift snapshot before system changes." } },
      { title: { tr: "Birlikte kullanım kuralları koyun", en: "Agree on shared-use rules" }, text: { tr: "Ekran süresini ödül veya ceza yerine aile takvimiyle planlayın; çocuğun yaşına göre içerik seçimine dahil edin ve ebeveyn denetimini şeffaf biçimde açıklayın.", en: "Plan screen time with a family calendar rather than rewards or punishments; involve the child in content choices by age and explain parental controls transparently." } }
    ],
    commands: [
      { label: { tr: "Ubuntu / Mint", en: "Ubuntu / Mint" }, cmd: "sudo apt install gcompris-qt tuxpaint calibre", note: { tr: "Çocuklara yönelik eğitim ve okuma araçları.", en: "Educational and reading tools for children." } },
      { label: { tr: "Flatpak", en: "Flatpak" }, cmd: "flatpak install flathub org.kiwix.desktop org.kde.kdenlive org.gnome.clocks", note: { tr: "Kiwix ve ek aile araçları.", en: "Kiwix and additional family tools." } },
      { label: { tr: "Ebeveyn denetimi", en: "Parental controls" }, cmd: "sudo apt install malcontent", note: { tr: "GNOME ebeveyn denetimi aracı; uygulama ve süre sınırları için.", en: "GNOME parental control tool for app and time limits." } }
    ],
    checklist: {
      tr: ["Çocuk hesapları ayrıldı", "Eğitim oyunları çevrimdışı çalışıyor", "Çevrimdışı kütüphane kuruldu", "Web filtreleme ve ekran süresi ayarlandı", "Aile yedekleme düzeni kuruldu"],
      en: ["Child accounts separated", "Educational games work offline", "Offline library installed", "Web filtering and screen time configured", "Family backup routine set up"]
    },
    pitfalls: {
      tr: ["Ebeveyn denetimini çocuğa haber vermeden katı biçimde uygulamak güveni zedeler.", "Çocuk hesabına yönetici yetkisi vermek güvenlik ayarlarını anlamsız kılar.", "İnternetsiz çalışma testi yapmamak kırsal veya kesintili bağlantıda sorun çıkarır."],
      en: ["Enforcing strict parental controls without telling the child undermines trust.", "Giving admin rights to a child account defeats security settings.", "Not testing offline operation causes problems on rural or intermittent connections."]
    },
    articles: ["privacy-and-security-guide", "opsec-and-digital-privacy-guide", "linux-installation-guide", "windows-macos-privacy-hardening-guide", "digital-forensics-incident-response-guide"],
    categories: ["education", "gaming", "privacy"],
    related: ["home", "students", "lowspec"]
  },
  {
    id: "accessibility",
    icon: "accessibility",
    tone: "amber",
    group: "society",
    readMinutes: 56,
    title: { tr: "Erişilebilirlik İhtiyacı Olanlar", en: "People with Accessibility Needs" },
    subtitle: { tr: "Ekran okuyucu, kontrast, büyütme ve klavye odaklı kullanım", en: "Screen reader, contrast, magnification, and keyboard-first use" },
    summary: { tr: "Görme, işitme ve motor erişilebilirlik ihtiyaçları için ekran okuyucu, yüksek kontrast, büyütme, konuşma ve uyarlanabilir girdi araçları.", en: "Screen reader, high contrast, magnification, speech, and adaptive input tools for visual, hearing, and motor accessibility needs." },
    overview: {
      tr: [
        "Erişilebilirlik yalnızca bir ayar değil, bilgisayarı kullanabilmenin ön koşuludur. Görme engeli olan kullanıcılar için ekran okuyucu ve Braille desteği, az gören kullanıcılar için büyütme ve yüksek kontrast, motor güçlüğü için klavye yapışkan tuşları ve alternatif işaretçi araçları, işitme engeli için görsel bildirimler ve altyazı kritik önemdedir.",
        "Bu paket, erişilebilirlik tercihlerini kalıcı hale getirmeyi, ekran okuyucu ve metin okuma araçlarını test etmeyi, uyarlanabilir klavye/fare ayarlarını yapmayı ve web sitelerinde erişilebilir içerik üretmeyi kapsar. Linux masaüstleri bu konuda güçlü seçenekler sunar; ancak her uygulamanın erişilebilirlik kalitesi farklıdır, bu yüzden günlük kullandığınız uygulamaları önceden deneyin."
      ],
      en: [
        "Accessibility is not just a setting; it is a precondition for using a computer. Screen readers and Braille support for blind users, magnification and high contrast for low-vision users, sticky keys and alternative pointer tools for motor difficulties, and visual notifications and captions for hearing loss are all critical.",
        "This pack covers making accessibility preferences persistent, testing screen readers and text-to-speech tools, configuring adaptive keyboard and mouse settings, and producing accessible content. Linux desktops offer strong options here, but accessibility quality varies by app, so test the applications you rely on beforehand."
      ]
    },
    outcomes: {
      tr: ["Ekran okuyucu ve konuşma araçlarını güvenle kullanmak", "Kontrast, yazı boyutu ve büyütme tercihlerini kalıcı yapmak", "Klavye ve alternatif girdilerle bilgisayarı bağımsız kullanmak"],
      en: ["Use screen readers and speech tools confidently", "Make contrast, font size, and magnification preferences persistent", "Use the computer independently with keyboard and alternative input"]
    },
    distros: [
      { id: "ubuntu", reason: { tr: "GNOME erişilebilirlik araçları, Orca ekran okuyucu ve geniş sürücü desteğiyle en olgun masaüstü deneyimini sunar.", en: "Offers the most mature desktop experience with GNOME accessibility tools, the Orca screen reader, and broad driver support." } },
      { id: "linux-mint", reason: { tr: "Cinnamon'da yüksek kontrast, büyük yazı tipleri ve klavye ayarlarına kolay erişim sağlar.", en: "Provides easy access to high contrast, large fonts, and keyboard settings in Cinnamon." } },
      { id: "debian", reason: { tr: "Kararlı yapısı ve uzun destek süresiyle kurumsal veya bakım gerektiren kişisel kullanım için güvenilir.", en: "Reliable for institutional or care-dependent personal use with a stable base and long support." } }
    ],
    apps: [
      { id: "gnome-contrast", role: { tr: "Düşük görüş için yüksek kontrastlı renk paletlerini hızlıca açıp kapatmak için.", en: "Quickly toggle high-contrast colour palettes for low vision." } },
      { id: "gnome-fonts", role: { tr: "Yazı boyutu ve arayüz ölçeğini ihtiyaca göre büyütmek için.", en: "Increase font size and interface scale to match your needs." } },
      { id: "piper", role: { tr: "Ekrandaki metni yerel olarak seslendirmek için çevrimdışı metin okuma motoru.", en: "Offline text-to-speech engine that reads on-screen text locally." } },
      { id: "firefox", role: { tr: "Okuma modu, sayfa yakınlaştırma ve erişilebilirlik eklentileriyle konforlu web kullanımı için.", en: "Comfortable web use with reading mode, page zoom, and accessibility extensions." } },
      { id: "libreoffice", role: { tr: "Belge yazımı, ekran okuyucu uyumluluğu ve büyük ölçekli arayüzle çalışmak için.", en: "Work with documents using screen-reader compatibility and a scalable interface." } },
      { id: "workrave", role: { tr: "Tekrarlayan zorlanma ve yorgunluğu azaltmak için mola hatırlatıcıları.", en: "Break reminders to reduce repetitive strain and fatigue." } },
      { id: "xournalpp", role: { tr: "Dokunmatik ekran veya grafik tabletle el yazısı ve çizim yapmak için.", en: "Handwriting and drawing with a touchscreen or graphics tablet." } },
      { id: "foliate", role: { tr: "Yazı tipi ve satır aralığı ayarlanabilen erişilebilir e-kitap okuyucu.", en: "Accessible e-book reader with adjustable font and line spacing." } }
    ],
    extras: [
      { id: "freetube", role: { tr: "Altyazı ve oynatma hızı ayarlarıyla dikkat dağıtmayan video izleme." } },
      { id: "shortwave", role: { tr: "İnternet radyo ve podcast dinlemek için erişilebilir arayüz." } },
      { id: "gnome-clocks", role: { tr: "İlaç ve randevu hatırlatıcıları için." } }
    ],
    steps: [
      { title: { tr: "İhtiyaç ve mevcut araçları belirleyin", en: "Identify needs and current tools" }, text: { tr: "Görme, işitme, motor veya bilişsel desteğe hangi durumlarda ihtiyaç duyduğunuzu ve şu an kullandığınız ekran okuyucu, büyütücü veya girdi cihazlarını yazın.", en: "Describe when you need visual, hearing, motor, or cognitive support and which screen reader, magnifier, or input devices you currently use." } },
      { title: { tr: "Canlı USB'de erişilebilirlik oturumunu açın", en: "Start an accessibility session from a live USB" }, text: { tr: "Kurulumdan önce canlı oturumda ekran okuyucuyu, yüksek kontrastı ve klavye gezinmesini deneyin; ses çıkışı ve ekran okuyucu kısayollarını doğrulayın.", en: "Before installing, test the screen reader, high contrast, and keyboard navigation in a live session; verify audio output and screen-reader shortcuts." } },
      { title: { tr: "Tercihleri kalıcı yapın", en: "Make preferences persistent" }, text: { tr: "Erişilebilirlik ayarlarını kullanıcı profiline kaydedin; büyük yazı tipi, yapışkan tuşlar, yavaş tuşlar, titreşimli uyarılar ve ekran okuyucu otomatik başlatmasını açın.", en: "Save accessibility settings to the user profile; enable large fonts, sticky keys, slow keys, visual alerts, and automatic screen-reader startup." } },
      { title: { tr: "Günlük uygulamaları test edin", en: "Test daily applications" }, text: { tr: "Tarayıcı, e-posta, ofis ve PDF okuyucuyu ekran okuyucu veya klavye ile kullanmayı deneyin; erişilebilir olmayan uygulamalar için alternatif belirleyin.", en: "Try the browser, email, office, and PDF reader with the screen reader or keyboard; choose alternatives for inaccessible apps." } },
      { title: { tr: "Girdi cihazlarını uyarlayın", en: "Adapt input devices" }, text: { tr: "Klavye tekrarını, işaretçi hızını, tıklama kilidini ve dokunmatik ekran hareketlerini ayarlayın; gerekiyorsa alternatif fare veya göz/baş izleme cihazını test edin.", en: "Adjust key repeat, pointer speed, click lock, and touch gestures; test an alternative mouse or eye/head tracking device if needed." } },
      { title: { tr: "Destek ve yedek planı yapın", en: "Plan support and backups" }, text: { tr: "Ayarların yedeğini alın, gerektiğinde yardım çağırabileceğiniz kişiyi ve acil durumda sistemi sıfırlama adımını belirleyin; erişilebilirlik ayarlarını başka cihazlara taşıyın.", en: "Back up settings, identify someone you can call for help, document how to reset the system in an emergency, and carry settings to other devices." } }
    ],
    commands: [
      { label: { tr: "Ubuntu / Debian", en: "Ubuntu / Debian" }, cmd: "sudo apt install orca speech-dispatcher workrave", note: { tr: "Ekran okuyucu, konuşma ve mola araçlarını kurar.", en: "Installs screen reader, speech, and break tools." } },
      { label: { tr: "Metin okuma", en: "Text to speech" }, cmd: "flatpak install flathub net.ankiweb.Anki org.gnome.clocks", note: { tr: "Ek araçlar; Piper için dağıtım paketlerini tercih edin.", en: "Extra tools; prefer distro packages for Piper." } },
      { label: { tr: "Ayarları yedekle", en: "Back up settings" }, cmd: "dconf dump / > ~/erisilebilirlik-ayarlari.bak", note: { tr: "GNOME erişilebilirlik ve masaüstü tercihlerini yedekler.", en: "Backs up GNOME accessibility and desktop preferences." } }
    ],
    checklist: {
      tr: ["Canlı oturumda erişilebilirlik test edildi", "Ekran okuyucu ve ses çıkışı çalışıyor", "Kontrast ve yazı boyutu kalıcı ayarlandı", "Klavye ve alternatif girdi test edildi", "Günlük uygulamalar erişilebilirlik açısından denendi"],
      en: ["Accessibility tested in a live session", "Screen reader and audio output working", "Contrast and font size set persistently", "Keyboard and alternative input tested", "Daily apps tried for accessibility"]
    },
    pitfalls: {
      tr: ["Erişilebilirlik ayarlarını yalnızca oturumluk yapmak yeniden başlatmada kaybettirir.", "Ekran okuyucu uyumluluğu düşük bir uygulamada ısrar etmek günlük işi engeller.", "Klavye odak halkasını gizleyen veya düşük kontrastlı temalar kullanmak gezinmeyi zorlaştırır."],
      en: ["Applying accessibility settings only for one session loses them on reboot.", "Insisting on an app with poor screen-reader support blocks daily tasks.", "Themes that hide focus rings or offer low contrast make navigation difficult."]
    },
    articles: ["privacy-and-security-guide", "linux-post-install-first-10-steps", "desktop-customization-personalization-guide", "linux-installation-guide", "reviving-old-low-spec-pcs"],
    categories: ["system", "desktop", "education"],
    related: ["lowspec", "family", "remote"]
  },
  {
    id: "privacy",
    icon: "lock",
    tone: "amber",
    group: "society",
    readMinutes: 58,
    title: { tr: "Gizlilik Odaklı Kullanıcılar", en: "Privacy-Focused Users" },
    subtitle: { tr: "İzlemeyi azaltmak, veriyi şifrelemek ve anonimleşmek", en: "Reducing tracking, encrypting data, and anonymising" },
    summary: { tr: "Tehdit modeli, tarayıcı sertleştirme, VPN, Tor, şifreli depolama ve günlük iletişimde gizlilik için kapsamlı paket.", en: "A comprehensive pack for threat modelling, browser hardening, VPN, Tor, encrypted storage, and privacy in daily communication." },
    overview: {
      tr: [
        "Gizlilik mutlak bir durum değil, risk azaltma pratiğidir. Hangi tehditlerden korunmak istediğiniz (reklam takibi, veri simsarları, ağ gözlemcisi, işveren veya hedefli saldırı) kullanacağınız araçları belirler. Herkes için aynı araç seti gerekmez; aşırı önlemler kullanılabilirliği düşürebilir.",
        "Bu paket önce tehdit modeli çıkarmayı, ardından tarayıcı ve arama motorunu sertleştirmeyi, şifreli parola ve dosya kasalarını kurmayı, DNS ve VPN/Tor seçeneklerini anlamayı, meta veri temizlemeyi ve yedeklerin de şifreli olmasını kapsar. Gizlilik alışkanlıklarını sürdürülebilir kılmak, en güçlü araçtan daha önemlidir."
      ],
      en: [
        "Privacy is not an absolute state but a practice of risk reduction. What you are protecting against (ad tracking, data brokers, network observers, employers, or targeted attacks) determines the tools you need. One toolset does not fit all; excessive measures can hurt usability.",
        "This pack starts with threat modelling, then covers browser and search-engine hardening, encrypted password and file vaults, understanding DNS and VPN/Tor options, stripping metadata, and encrypting backups. Keeping privacy habits sustainable matters more than the strongest single tool."
      ]
    },
    outcomes: {
      tr: ["Kendi tehdit modelinize uygun araç seti seçmek", "Tarayıcı, DNS ve iletişimde izlemeyi azaltmak", "Parola, disk ve yedeklerde uçtan uca şifreleme kullanmak"],
      en: ["Choose a toolset that matches your threat model", "Reduce tracking in browser, DNS, and communication", "Use end-to-end encryption for passwords, disks, and backups"]
    },
    distros: [
      { id: "qubes", reason: { tr: "Uygulamaları ayrı sanal makinelerde izole ederek hedefli saldırılara karşı güçlü bölümleme sağlar; ileri düzey donanım ve öğrenme eğrisi gerektirir.", en: "Provides strong compartmentalisation against targeted attacks by isolating apps in separate VMs; requires advanced hardware and a learning curve." } },
      { id: "tails", reason: { tr: "İz bırakmadan çalışmak ve Tor üzerinden güvenli tarama için USB'den başlatılan amnezik ortam.", en: "Amnesic USB environment for leaving no trace and browsing securely over Tor." } },
      { id: "fedora", reason: { tr: "Güncel güvenlik yamaları, SELinux ve güçlü donanım desteğiyle günlük kullanımda gizlilik dostu masaüstü.", en: "A privacy-friendly daily desktop with current security patches, SELinux, and strong hardware support." } }
    ],
    apps: [
      { id: "bitwarden", role: { tr: "Benzersiz parolaları bulut senkronizasyonu veya kendi sunucunuzla yönetmek için parola yöneticisi.", en: "Password manager for unique passwords synced via cloud or your own server." } },
      { id: "keepassxc", role: { tr: "Tamamen yerel, şifreli veritabanında parola ve anahtar saklamak için.", en: "Store passwords and keys in a fully local encrypted database." } },
      { id: "tor-browser", role: { tr: "İnternet erişiminin izlendiği ortamlarda anonim tarama ve sansür aşma için.", en: "Anonymous browsing and censorship circumvention where internet access is monitored." } },
      { id: "mullvad-vpn", role: { tr: "Hesap gerektirmeyen, denetlenebilir VPN ile IP ve trafik gizliliği için.", en: "IP and traffic privacy with an account-free, auditable VPN." } },
      { id: "veracrypt", role: { tr: "Harici disklerde ve gizli hacimlerde güçlü disk şifreleme için.", en: "Strong disk encryption for removable drives and hidden volumes." } },
      { id: "signal-desktop", role: { tr: "Günlük mesajlaşma ve sesli görüşmelerde uçtan uca şifreleme için.", en: "End-to-end encryption for daily messaging and voice calls." } },
      { id: "mullvad-browser", role: { tr: "İzleyicileri ve parmak izini azaltmak için önceden sertleştirilmiş tarayıcı.", en: "Pre-hardened browser that reduces trackers and fingerprinting." } },
      { id: "metadata-cleaner", role: { tr: "Paylaşmadan önce fotoğraf ve belgelerden konum, cihaz ve yazar bilgisini silmek için.", en: "Remove location, device, and author metadata from photos and documents before sharing." } }
    ],
    extras: [
      { id: "onionshare", role: { tr: "Tor üzerinden anonim dosya paylaşımı." } },
      { id: "gnupg", role: { tr: "Dosya ve e-posta imzalama/şifreleme için." } },
      { id: "bleachbit", role: { tr: "Diskte kalan geçici ve hassas dosyaları temizlemek için." } }
    ],
    steps: [
      { title: { tr: "Tehdit modelinizi yazın", en: "Write your threat model" }, text: { tr: "Neyi koruyorsunuz, kimden koruyorsunuz, korunmazsa ne kaybedersiniz ve ne kadar zahmete katlanabilirsiniz? Dört soruya yazılı yanıt verin; araçları buna göre seçin.", en: "What are you protecting, from whom, what would you lose if it failed, and how much friction can you tolerate? Answer these four questions in writing and choose tools accordingly." } },
      { title: { tr: "Parola ve iki adımlı doğrulamayı düzeltin", en: "Fix passwords and two-factor authentication" }, text: { tr: "Parola yöneticisinde her site için benzersiz parola üretin, kritik hesaplarda uygulama tabanlı 2FA veya güvenlik anahtarı kullanın ve kurtarma kodlarını çevrimdışı saklayın.", en: "Generate unique passwords for every site in a manager, enable app-based 2FA or security keys on critical accounts, and store recovery codes offline." } },
      { title: { tr: "Tarayıcı ve DNS'i sertleştirin", en: "Harden browser and DNS" }, text: { tr: "Mullvad Browser veya sertleştirilmiş Firefox kullanın, izleme korumasını sıkı yapın, şifreli DNS (DoH/DoT) seçin ve gereksiz eklentileri kaldırın.", en: "Use Mullvad Browser or hardened Firefox, set tracking protection to strict, enable encrypted DNS (DoH/DoT), and remove unnecessary extensions." } },
      { title: { tr: "Veriyi şifreleyin", en: "Encrypt your data" }, text: { tr: "Dizüstü ve harici disklerde tam disk şifreleme açın, bulut senkronizasyonu öncesi dosyaları şifreleyin ve yedekleri de şifreli tutun.", en: "Enable full-disk encryption on laptops and external drives, encrypt files before cloud sync, and keep backups encrypted too." } },
      { title: { tr: "İletişim ve meta veriyi temizleyin", en: "Clean communication and metadata" }, text: { tr: "Hassas mesajlarda Signal veya uçtan uca şifreli araçlar kullanın, paylaşılacak fotoğraf ve belgelerden meta veriyi temizleyin, pikselleştirme kullanın.", en: "Use Signal or end-to-end encrypted tools for sensitive messages, strip metadata from shared photos and documents, and use redaction." } },
      { title: { tr: "Test edin ve sürdürün", en: "Test and sustain" }, text: { tr: "Tarayıcı sızıntı testlerini yapın, cihaz kayıp senaryosunu ve hesap kurtarmayı deneyin; üç ayda bir erişim ve güncellemeleri gözden geçirin.", en: "Run browser leak tests, rehearse device loss and account recovery, and review access and updates every three months." } }
    ],
    commands: [
      { label: { tr: "Ubuntu / Debian", en: "Ubuntu / Debian" }, cmd: "sudo apt install keepassxc gnome-secrets signal-desktop", note: { tr: "Parola kasası ve iletişim araçları.", en: "Password vault and communication tools." } },
      { label: { tr: "Flatpak", en: "Flatpak" }, cmd: "flatpak install flathub org.torproject.torbrowser-launcher org.mullvad.MullvadBrowser org.keepassxc.KeePassXC", note: { tr: "Tor ve sertleştirilmiş tarayıcı.", en: "Tor and hardened browser." } },
      { label: { tr: "Dosya şifreleme", en: "File encryption" }, cmd: "gpg --symmetric --cipher-algo AES256 gizli-belge.pdf", note: { tr: "Dosyayı parola tabanlı simetrik şifreler.", en: "Encrypts the file symmetrically with a passphrase." } }
    ],
    checklist: {
      tr: ["Tehdit modeli yazıldı", "Benzersiz parolalar ve 2FA açıldı", "Tarayıcı ve DNS sertleştirildi", "Disk ve yedek şifrelemesi açıldı", "Meta veri temizleme ve iletişim planı uygulandı"],
      en: ["Threat model written", "Unique passwords and 2FA enabled", "Browser and DNS hardened", "Disk and backup encryption enabled", "Metadata cleaning and communication plan applied"]
    },
    pitfalls: {
      tr: ["Tehdit modeline göre değil moda göre araç seçmek kullanılabilirliği düşürür.", "Tüm gizlilik önlemlerini tek cihazda toplamak cihaz kaybında hepsini riske atar.", "Şifreli DNS'i VPN sanmak yalnızca DNS sorgusunu korur, trafiğin tamamını değil."],
      en: ["Choosing tools by fashion rather than threat model hurts usability.", "Putting every privacy measure on one device risks all of them if it is lost.", "Mistaking encrypted DNS for a VPN protects only DNS queries, not all traffic."]
    },
    articles: ["privacy-and-security-guide", "opsec-and-digital-privacy-guide", "digital-censorship-bypass-guide", "windows-macos-privacy-hardening-guide", "linux-firewall-and-networking-basics"],
    categories: ["privacy", "internet", "system"],
    related: ["remote", "ngo", "lowspec"]
  },
  {
    id: "lowspec",
    icon: "battery",
    tone: "teal",
    group: "society",
    readMinutes: 52,
    title: { tr: "Eski ve Düşük Donanımlar", en: "Old & Low-Spec Hardware" },
    subtitle: { tr: "Hafif dağıtımlar, düşük RAM ve canlandırma teknikleri", en: "Lightweight distributions, low RAM, and revival techniques" },
    summary: { tr: "Eski dizüstü ve masaüstüleri güvenli biçimde günlük kullanıma geri kazandırmak için hafif dağıtım, uygulama ve ayar paketi.", en: "A pack of lightweight distributions, apps, and tweaks to bring old laptops and desktops back to safe daily use." },
    overview: {
      tr: [
        "Eski donanım, yavaş RAM ve eski disklerle mücadele ederken modern işletim sistemleri ağırlaşır. Hafif masaüstü ortamları, düşük bellekli tarayıcılar ve gereksiz hizmetlerin kapatılması, bir cihazı yeniden günlük işlere ve internete açık hale getirebilir. Ancak güvenlik güncellemeleri kesilmiş sistemleri kullanmak risklidir.",
        "Bu paket; cihazın gerçek sınırlarını ölçmeyi, yaşayan ve desteklenen hafif bir dağıtım seçmeyi, tarayıcı ve ofis uygulamalarını hafifletmeyi, disk durumunu kontrol etmeyi ve gerekirse donanım yükseltmesinin (SSD, RAM) en yüksek getiriyi sağlayacağını planlamayı içerir. Güvenlik desteği bitmiş bir dağıtımda ısrar etmek tasarruf değil risktir."
      ],
      en: [
        "Old hardware struggles with slow RAM and ageing disks while modern operating systems grow heavier. Lightweight desktop environments, low-memory browsers, and disabling unnecessary services can bring a machine back to daily work and safe internet use. But running systems without security updates is risky.",
        "This pack covers measuring the device's real limits, choosing a living, supported lightweight distribution, lightening browser and office apps, checking disk health, and planning hardware upgrades (SSD, RAM) where they give the best return. Sticking with an unsupported distro is a risk, not a saving."
      ]
    },
    outcomes: {
      tr: ["Eski cihazı güvenli ve akıcı biçimde kullanmak", "RAM ve disk yükünü ölçüp gereksiz hizmetleri kapatmak", "Yükseltme mi yoksa hafif sistem mi kararını doğru vermek"],
      en: ["Use an old device safely and responsively", "Measure RAM and disk load and disable unnecessary services", "Decide correctly between upgrading and switching to a light system"]
    },
    distros: [
      { id: "antix", reason: { tr: "Çok düşük kaynak kullanımı ve eski donanımda çalışan araçlarıyla 15 yıllık makineleri bile ayağa kaldırır.", en: "Revives even 15-year-old machines with very low resource use and tools built for old hardware." } },
      { id: "lubuntu", reason: { tr: "LXQt masaüstü ve Ubuntu tabanıyla hafif ama güncel, tanıdık bir kullanım sunar.", en: "Offers a light yet current, familiar experience with the LXQt desktop and Ubuntu base." } },
      { id: "mx-linux", reason: { tr: "Xfce ile hafif, kararlı ve donanım algılaması güçlü; düşük bellekli makinelerde dengeli seçim.", en: "Light, stable, and strong at hardware detection with Xfce; a balanced choice for low-memory machines." } }
    ],
    apps: [
      { id: "xfce", role: { tr: "Düşük RAM kullanımıyla eski bilgisayarlara tam masaüstü deneyimi kazandırmak için.", en: "Give old computers a full desktop experience with low RAM use." } },
      { id: "lxqt", role: { tr: "Daha da hafif bir masaüstü arayüzü arayanlar için alternatif.", en: "An alternative for those seeking an even lighter desktop interface." } },
      { id: "falkon", role: { tr: "Düşük bellekli cihazlarda hafif bir web tarayıcısı olarak.", en: "A lightweight web browser on low-memory devices." } },
      { id: "abiword", role: { tr: "Basit belge yazımı için hafif ofis kelime işlemcisi.", en: "Lightweight word processor for simple document writing." } },
      { id: "gnumeric", role: { tr: "Tablolar ve temel hesaplamalar için hafif elektronik tablo.", en: "Lightweight spreadsheet for tables and basic calculations." } },
      { id: "mpv", role: { tr: "Eski donanımda bile düşük kaynakla video oynatmak için.", en: "Play video with few resources even on old hardware." } },
      { id: "timeshift", role: { tr: "Deneme ve güncellemelerden önce sistem anlık görüntüsü almak için.", en: "Take system snapshots before experiments and updates." } },
      { id: "bleachbit", role: { tr: "Disk alanı açmak ve gereksiz önbellekleri temizlemek için.", en: "Free disk space and clear unnecessary caches." } }
    ],
    extras: [
      { id: "strawberry", role: { tr: "Hafif müzik çalar." } },
      { id: "smplayer", role: { tr: "Hafif video ve ses oynatıcı." } },
      { id: "gnome-disks", role: { tr: "Disk sağlığı ve SMART durumunu kontrol etmek için." } }
    ],
    steps: [
      { title: { tr: "Donanım sınırlarını ölçün", en: "Measure hardware limits" }, text: { tr: "RAM miktarı, işlemci modeli, disk türü (HDD/SSD) ve pil sağlığını öğrenin; hangi işlerin cihazı zorladığını not edin.", en: "Find out the RAM amount, CPU model, disk type (HDD/SSD), and battery health; note which tasks strain the device." } },
      { title: { tr: "Verileri yedekleyin ve test başlatın", en: "Back up data and boot a test system" }, text: { tr: "Önemli dosyaları yedekleyin, canlı USB ile hafif dağıtımı açıp Wi-Fi, ses ve ekran kartını test edin; kurulumu ancak sonrasında düşünün.", en: "Back up important files, boot the lightweight distro from a live USB, and test Wi-Fi, audio, and graphics; consider installing only afterwards." } },
      { title: { tr: "Hafif masaüstü ve uygulamaları seçin", en: "Choose a light desktop and apps" }, text: { tr: "Xfce veya LXQt ile başlayın; tarayıcıda hafif sekmeler, ofis yerine basit belgeler için Abiword/Gnumeric, medya için mpv kullanın.", en: "Start with Xfce or LXQt; use fewer browser tabs, Abiword/Gnumeric for simple documents, and mpv for media." } },
      { title: { tr: "Disk ve başlangıç hizmetlerini düzenleyin", en: "Tidy disk and startup services" }, text: { tr: "Smartmontools ile disk sağlığını kontrol edin, açılışta çalışan gereksiz uygulamaları kapatın ve önbellekleri temizleyin.", en: "Check disk health with smartmontools, disable unnecessary startup apps, and clear caches." } },
      { title: { tr: "Donanım yükseltmesini değerlendirin", en: "Evaluate a hardware upgrade" }, text: { tr: "HDD'den SSD'ye geçiş ve RAM artışı çoğu eski cihazda en büyük hız artışını sağlar; maliyetle yeni cihaz fiyatını karşılaştırın.", en: "Switching from HDD to SSD and adding RAM brings the biggest speed-up on most old machines; compare cost with a new device." } },
      { title: { tr: "Güvenlik ve geri dönüş planı", en: "Security and rollback plan" }, text: { tr: "Güncellemeleri düzenli yapın, Timeshift anlık görüntüsü alın ve kritik işler için ikinci bir güncel cihaz veya bulut yedeği bulundurun.", en: "Keep updates regular, take Timeshift snapshots, and keep a second current device or cloud backup for critical work." } }
    ],
    commands: [
      { label: { tr: "Hafif araçlar", en: "Lightweight tools" }, cmd: "sudo apt install xfce4 falkon abiword gnumeric mpv", note: { tr: "Hafif masaüstü ve uygulamaları kurar.", en: "Installs a light desktop and applications." } },
      { label: { tr: "Disk sağlığı", en: "Disk health" }, cmd: "sudo smartctl -a /dev/sda | less", note: { tr: "Disk SMART değerlerini görüntüler.", en: "Displays disk SMART values." } },
      { label: { tr: "Bellek kullanımı", en: "Memory usage" }, cmd: "free -h && ps aux --sort=-%mem | head", note: { tr: "RAM ve en çok bellek kullanan süreçleri gösterir.", en: "Shows RAM and top memory-consuming processes." } }
    ],
    checklist: {
      tr: ["Donanım ve disk sağlığı ölçüldü", "Canlı USB testi yapıldı", "Hafif masaüstü ve uygulamalar kuruldu", "Başlangıç hizmetleri gözden geçirildi", "Yedek ve geri dönüş noktası alındı"],
      en: ["Hardware and disk health measured", "Live USB test completed", "Light desktop and apps installed", "Startup services reviewed", "Backup and restore point taken"]
    },
    pitfalls: {
      tr: ["Güncelleme almayan dağıtımda ısrar etmek güvenlik açıklarını büyütür.", "Ağır tarayıcı ve çok sayıda sekme RAM'i anında tüketir.", "Disk sağlığını kontrol etmeden kurulum yapmak veri kaybı riskini artırır."],
      en: ["Staying on an unsupported distro widens security gaps.", "A heavy browser with many tabs exhausts RAM instantly.", "Installing without checking disk health increases data-loss risk."]
    },
    articles: ["reviving-old-low-spec-pcs", "revive-old-laptop-linux-guide", "linux-installation-guide", "linux-post-install-first-10-steps", "linux-storage-filesystems-disk-management"],
    categories: ["system", "desktop", "office"],
    related: ["home", "students", "accessibility"]
  }
]);
