window.LP = window.LP || {};

LP.data.addUseCases([
  {
    id: "government",
    icon: "landmark",
    tone: "teal",
    group: "public",
    readMinutes: 58,
    title: { tr: "Kamu Kurumları ve Belediyeler", en: "Government & Municipalities" },
    subtitle: { tr: "Dijital bağımsızlık ve kurumsal masaüstü geçişi", en: "Digital independence and institutional desktop migration" },
    summary: { tr: "Pardus ve Debian tabanlı kararlı masaüstleri, kamuya uygun ofis ve doküman araçları, merkezi yönetim ve aşamalı geçiş planı.", en: "Stable Pardus and Debian-based desktops, public-sector office and document tools, central management, and a phased migration plan." },
    overview: {
      tr: [
        "Kamu kurumlarında masaüstü dönüşümü yalnızca yazılım değiştirmek değildir; lisans bağımsızlığı, uzun ömürlü destek, yerel dil ve erişilebilirlik, arşiv uyumluluğu ve personel eğitimi aynı anda yönetilmelidir. Pardus gibi Debian tabanlı kararlı dağıtımlar, tanıdık Xfce veya GNOME masaüstü ve APT depolarıyla kurum içi destek ekiplerine öngörülebilir bir zemin sunar.",
        "Bu paket, pilot birimden tüm kuruma yayılacak bir geçişi önce envanter ve uyum analiziyle başlatır; belge biçimleri, e-imza ve parmak izi okuyucu gibi çevre birimleri, ortak ağ sürücüleri ve yazıcılar için doğrulama adımlarını içerir. Amaç tek seferde her şeyi taşımak değil, geri dönüşü mümkün kontrollü dalgalarla ilerlemektir."
      ],
      en: [
        "Desktop transformation in public institutions is not just swapping software; licence independence, long-term support, local language and accessibility, archive compatibility, and staff training must be managed together. Stable Debian-based distributions such as Pardus give internal support teams a predictable base with a familiar Xfce or GNOME desktop and APT repositories.",
        "This pack starts a pilot-to-institution migration with inventory and compliance analysis first, then covers verification steps for document formats, peripherals such as e-signature and fingerprint readers, shared network drives, and printers. The goal is not to move everything at once but to advance in reversible, controlled waves."
      ]
    },
    outcomes: {
      tr: ["Lisans maliyetlerini ve tedarikçi bağımlılığını azaltmak", "Belge ve arşiv uyumluluğunu koruyarak masaüstlerini dönüştürmek", "Yerel destek ekibi için standart, yönetilebilir bir imaj oluşturmak"],
      en: ["Reduce licence costs and vendor dependency", "Transform desktops while preserving document and archive compatibility", "Create a standard, manageable image for the local support team"]
    },
    distros: [
      { id: "pardus", reason: { tr: "TÜBİTAK ULAKBİM tarafından geliştirilen, kamu kurumlarında yaygın Pardus; Xfce ve GNOME seçenekleriyle yerel destek ve belge uyumluluğu güçlüdür.", en: "Developed by TÜBİTAK ULAKBİM and widely used in public bodies, Pardus offers Xfce and GNOME options with strong local support and document compatibility." } },
      { id: "debian", reason: { tr: "On yıla varan güvenlik desteği ve geniş depo ekosistemiyle uzun ömürlü kurumsal masaüstü ve sunucu birleşimi sağlar.", en: "Provides a long-lived institutional desktop and server combination with security support stretching towards a decade and a broad repository ecosystem." } },
      { id: "rocky", reason: { tr: "RHEL uyumlu uzun destekli taban; kurum içi uygulama sunucuları ve merkezi kimlik yönetimiyle uyumlu bir sunucu tarafı sunar.", en: "An RHEL-compatible long-support base for internal application servers and a server side that fits central identity management." } }
    ],
    apps: [
      { id: "libreoffice", role: { tr: "Yazışma, tablo ve sunumların tamamı için ODF ve Office biçimleriyle uyumlu ofis paketi; kurumsal şablonlarla toplu dağıtılabilir.", en: "Office suite for correspondence, spreadsheets, and presentations with ODF and Office compatibility; deployable with institutional templates." } },
      { id: "onlyoffice", role: { tr: "Karmaşık Word ve Excel dosyalarında yüksek biçim sadakati gereken birimler için ikincil ofis seçeneği.", en: "A secondary office option for units needing high visual fidelity with complex Word and Excel files." } },
      { id: "nextcloud", role: { tr: "Kurum içi dosya paylaşımı, sürüm geçmişi ve ortak çalışma alanlarını kendi sunucunuzda barındırmak için.", en: "Self-hosted institutional file sharing, version history, and shared workspaces on your own server." } },
      { id: "thunderbird", role: { tr: "Kurumsal e-posta, takvim ve adres defteri yönetimi; Exchange benzeri hesaplarla uyumlu masaüstü istemcisi.", en: "Institutional email, calendar, and address book management with a desktop client compatible with Exchange-like accounts." } },
      { id: "okular", role: { tr: "Resmî yazıları, belgeleri ve taranmış imzalı PDF'leri açıp imza ve ek kontrolü yapmak için hafif görüntüleyici.", en: "Lightweight viewer for official letters, documents, and scanned signed PDFs, with annotation and attachment checks." } },
      { id: "keepassxc", role: { tr: "Kurumsal parolaları yerel şifreli kasada yönetmek ve yetki devrini kontrollü tutmak için.", en: "Manage institutional passwords in a local encrypted vault and keep privilege handover under control." } },
      { id: "kde-connect", role: { tr: "Personel telefonlarıyla dosya, bağlantı ve bildirim paylaşımını masaüstüne taşıyarak geçişe alışmayı kolaylaştırır.", en: "Bridges staff phones for file, link, and notification sharing, easing the transition to the desktop." } }
    ],
    extras: [
      { id: "seafile-client", role: { tr: "Kurum içi dosya sunucusuna eşitleme yapan hafif istemci." } },
      { id: "caddy", role: { tr: "İç web servisleri için otomatik HTTPS sunan sade ters vekil." } },
      { id: "ansible", role: { tr: "Yüzlerce masaüstünde yapılandırmayı tekrarlanabilir biçimde dağıtmak için." } }
    ],
    steps: [
      { title: { tr: "Envanter ve uyum matrisi çıkarın", en: "Build an inventory and compliance matrix" }, text: { tr: "Birim bazında kullanılan işletim sistemlerini, ofis sürümlerini, yazıcı ve tarayıcıları, e-imza araçlarını ve kritik iş uygulamalarını listeleyin; her kalemi Linux uyumluluğuna göre sınıflandırın.", en: "List operating systems, office versions, printers, scanners, e-signature tools, and critical line-of-business applications by unit; classify each item by Linux compatibility." } },
      { title: { tr: "Pilot birim ve imaj seçin", en: "Choose a pilot unit and image" }, text: { tr: "Dokümantasyon yoğun, geri bildirime açık bir birimde Pardus tabanlı standart imaj hazırlayın; masaüstü, yazı tipleri, yazıcı sürücüleri ve tarayıcı politikalarını imaja dahil edin.", en: "Prepare a Pardus-based standard image in a documentation-heavy unit open to feedback; bake the desktop, fonts, printer drivers, and browser policies into the image." } },
      { title: { tr: "Belge biçimlerini doğrulayın", en: "Validate document formats" }, text: { tr: "Kurumun şablonlarını, imza bloklarını, makrolu tabloları ve arşivden örnek belgeleri LibreOffice ve OnlyOffice ile açıp dönüştürme testleri yapın; biçim kaybı olan dosyaları belgeleyin.", en: "Open institutional templates, signature blocks, macro spreadsheets, and sample archive files in LibreOffice and OnlyOffice; document any files that lose formatting." } },
      { title: { tr: "Çevre birimlerini ve kimlik akışını test edin", en: "Test peripherals and identity flows" }, text: { tr: "Ağ yazıcıları, tarayıcılar, e-imza tokenları, parmak izi okuyucular ve LDAP/Active Directory oturum açma akışını pilot birimde uçtan uca deneyin.", en: "Exercise network printers, scanners, e-signature tokens, fingerprint readers, and LDAP/Active Directory sign-in end to end in the pilot unit." } },
      { title: { tr: "Eğitim ve destek masası kurun", en: "Set up training and a help desk" }, text: { tr: "Kısa görev tabanlı eğitimler, klavye kısayolu kartları ve iç destek için bilgi bankası hazırlayın; geçiş sırasında ikinci kademe destek ve geri dönüş imajı hazır beklesin.", en: "Prepare short task-based training, shortcut cards, and an internal knowledge base; keep second-level support and a rollback image ready during migration." } },
      { title: { tr: "Dalgalar halinde yayın ve ölçün", en: "Roll out in waves and measure" }, text: { tr: "Pilot sonuçlarını destek bilet sayısı, belge açma başarısı ve kullanıcı memnuniyetiyle değerlendirin; ardından birimleri düşük riskten yükseğe doğru dalgalar halinde geçirin.", en: "Evaluate pilot results by help-desk tickets, document-opening success, and user satisfaction; then migrate units in waves from low to high risk." } }
    ],
    commands: [
      { label: { tr: "Debian / Ubuntu / Pardus", en: "Debian / Ubuntu / Pardus" }, cmd: "sudo apt update && sudo apt install libreoffice thunderbird keepassxc okular", note: { tr: "Kurumsal depolardan temel ofis ve güvenlik araçlarını kurar.", en: "Installs core office and security tools from official repositories." } },
      { label: { tr: "Fedora / RHEL", en: "Fedora / RHEL" }, cmd: "sudo dnf install libreoffice thunderbird keepassxc okular", note: { tr: "Fedora tabanlı kurumlarda DNF ile aynı bileşenleri kurar.", en: "Installs the same components with DNF on Fedora-based institutions." } },
      { label: { tr: "Flatpak (dağıtımdan bağımsız)", en: "Flatpak (distro-independent)" }, cmd: "flatpak install flathub org.libreoffice.LibreOffice org.mozilla.Thunderbird org.keepassxc.KeePassXC", note: { tr: "İstemci tarafında hızlı dağıtım ve güncelleme için.", en: "For fast client-side deployment and updates." } }
    ],
    checklist: {
      tr: ["Pilot birim ve geri dönüş imajı hazır", "Kritik belge şablonları test edildi", "Yazıcı, tarayıcı ve e-imza doğrulandı", "Yerel destek ve eğitim planı onaylandı", "Veri yedekleme ve erişim yetkileri gözden geçirildi"],
      en: ["Pilot unit and rollback image ready", "Critical document templates tested", "Printers, scanners, and e-signature verified", "Local support and training plan approved", "Backups and access permissions reviewed"]
    },
    pitfalls: {
      tr: ["Tüm kurumu tek haftada geçirmeye çalışmak destek masasını kilitler.", "Makrolu ve karmaşık tabloları önceden test etmemek günlük işleri durdurur.", "Yerel dil, yazı tipi ve klavye ayarlarını imaja eklememek benimsemeyi zorlaştırır."],
      en: ["Trying to migrate the whole institution in one week overwhelms the help desk.", "Not testing macro-heavy or complex spreadsheets in advance halts daily work.", "Omitting local language, font, and keyboard settings from the image hurts adoption."]
    },
    articles: ["public-sector-open-source-migration", "public-sector-open-source-office-document-management", "microsoft-office-to-libreoffice-migration", "linux-printer-scanner-office-hardware-guide", "linux-backup-and-data-recovery"],
    categories: ["office", "privacy", "system"],
    related: ["office", "legal", "library"]
  },
  {
    id: "office",
    icon: "briefcase",
    tone: "amber",
    group: "public",
    readMinutes: 54,
    title: { tr: "Ofis Çalışanları ve İdari Personel", en: "Office Workers & Administrators" },
    subtitle: { tr: "Belge, tablo, e-posta ve günlük iş akışı", en: "Documents, spreadsheets, email, and daily workflows" },
    summary: { tr: "LibreOffice, Thunderbird, Nextcloud ve PDF araçlarıyla günlük ofis işlerini kesintisiz sürdürmek için pratik geçiş paketi.", en: "A practical migration pack for keeping daily office work running with LibreOffice, Thunderbird, Nextcloud, and PDF tools." },
    overview: {
      tr: [
        "Ofis çalışanı için bilgisayarın değeri açtığı dosya, gönderdiği e-posta ve hazırladığı raporla ölçülür. Bu nedenle geçişin merkezinde belge sadakati, yazıcı ve tarayıcı uyumu, takvim ve e-posta erişimi ile dosya paylaşımı bulunur. LibreOffice çoğu günlük işi karşılarken OnlyOffice karmaşık dosyalarda yedek görevi görür.",
        "Bu paket, mevcut Windows alışkanlıklarını bırakmadan önce yeni araçlarla aynı işleri yapmayı öğrenmeyi, sık kullanılan kısayolları ve şablonları taşımayı, bulut senkronizasyonunu güvenli biçimde kurmayı ve yazdırma/tarama akışını doğrulamayı hedefler. Kurumsal bir politika varsa ilgili BT birimiyle koordine olunmalıdır."
      ],
      en: [
        "For an office worker, a computer is measured by the files it opens, the emails it sends, and the reports it produces. So document fidelity, printer and scanner compatibility, calendar and email access, and file sharing sit at the centre of migration. LibreOffice covers most daily work while OnlyOffice serves as a fallback for complex files.",
        "This pack aims to teach the same tasks with new tools before old Windows habits are dropped, carry over frequently used shortcuts and templates, set up cloud sync securely, and verify printing and scanning. Where an institutional policy exists, coordinate with the IT unit."
      ]
    },
    outcomes: {
      tr: ["Office dosyalarını kayıpsız açmak ve düzenlemek", "E-posta, takvim ve ortak dosyalara tek ekrandan erişmek", "Yazdırma, tarama ve PDF imzalama işlerini kesintisiz sürdürmek"],
      en: ["Open and edit Office files without data loss", "Reach email, calendar, and shared files from one interface", "Keep printing, scanning, and PDF signing uninterrupted"]
    },
    distros: [
      { id: "linux-mint", reason: { tr: "Cinnamon masaüstü Tanıdık düzeniyle Windows'tan geçen ofis kullanıcılarına en az sürpriz çıkarır; Flatpak ve APT desteği güçlüdür.", en: "Cinnamon offers the most familiar layout for office users coming from Windows, with strong Flatpak and APT support." } },
      { id: "pardus", reason: { tr: "Türkçe belge ve kamu uygulamalarına yakın yapısı, kararlı paketleri ve yerel desteğiyle idari işler için uygundur.", en: "Well-suited to administrative work with a structure close to Turkish documents and public-sector apps, stable packages, and local support." } },
      { id: "ubuntu", reason: { tr: "Geniş donanım desteği, uzun destekli LTS sürümleri ve yazıcı sürücüleriyle yaygın ofis çevre birimlerini sorunsuz tanır.", en: "Recognises common office peripherals smoothly thanks to broad hardware support, long-supported LTS releases, and printer drivers." } }
    ],
    apps: [
      { id: "libreoffice", role: { tr: "Writer, Calc, Impress ve Draw ile rapor, tablo, sunum ve şema hazırlamak için ana ofis paketi.", en: "Primary office suite for reports, spreadsheets, presentations, and diagrams with Writer, Calc, Impress, and Draw." } },
      { id: "onlyoffice", role: { tr: "Karmaşık Word/Excel/PPTX dosyalarında daha yüksek biçim uyumluluğu gerektiğinde kullanılacak ikinci araç.", en: "Secondary tool when complex Word/Excel/PPTX files need higher formatting compatibility." } },
      { id: "thunderbird", role: { tr: "E-posta hesaplarını, takvimi ve kişileri tek istemcide toplamak; kurallar ve imzalarla düzenli çalışmak için.", en: "Consolidate email accounts, calendar, and contacts in one client with filters and signatures." } },
      { id: "nextcloud", role: { tr: "Kurumsal veya kişisel dosyaları eşitlemek, paylaşmak ve sürüm geçmişini tutmak için bulut istemcisi.", en: "Cloud client for syncing, sharing, and versioning institutional or personal files." } },
      { id: "okular", role: { tr: "PDF belgelerini görüntülemek, not almak, form doldurmak ve imza eklemek için.", en: "View PDFs, annotate, fill forms, and add signatures." } },
      { id: "pdf-arranger", role: { tr: "Sayfa birleştirme, bölme, sıralama ve döndürme gibi günlük PDF düzenlemeleri için.", en: "Everyday PDF editing such as merging, splitting, reordering, and rotating pages." } },
      { id: "flameshot", role: { tr: "Hata bildirimi, ekran görüntüsü ve hızlı paylaşım için ekran yakalama aracı.", en: "Screenshot tool for bug reports, captures, and quick sharing." } },
      { id: "kde-connect", role: { tr: "Telefonla dosya gönderme, panoyu paylaşma ve bildirimleri masaüstünde görme kolaylığı.", en: "Send files to a phone, share the clipboard, and see notifications on the desktop." } }
    ],
    extras: [
      { id: "localsend", role: { tr: "Aynı ağdaki cihazlarla hızlı, şifreli dosya aktarımı." } },
      { id: "cryptpad", role: { tr: "Hassas not ve belgeler için uçtan uca şifreli ortak çalışma." } },
      { id: "super-productivity", role: { tr: "Görev, zaman takibi ve odaklanma için hafif üretkenlik aracı." } }
    ],
    steps: [
      { title: { tr: "Sık kullandığınız 20 işi listeyin", en: "List the 20 tasks you do most" }, text: { tr: "Belge açma, tablo formülü, sunum, yazdırma, tarama, PDF birleştirme ve e-posta kuralları gibi günlük işlerinizi yazın; her birinin LibreOffice veya alternatif araçlarla karşılığını deneyin.", en: "Write down daily tasks such as opening documents, spreadsheet formulas, presentations, printing, scanning, PDF merging, and email rules; test each equivalent in LibreOffice or an alternative." } },
      { title: { tr: "Dosyaları yedekleyip dönüştürme testi yapın", en: "Back up files and test conversions" }, text: { tr: "Kritik dosyaların bir kopyasını alın; eski .doc, .xls ve makrolu şablonları açıp ODF veya Office biçiminde kaydederek biçim ve formül kaybını kontrol edin.", en: "Copy critical files; open legacy .doc, .xls, and macro templates and save them as ODF or Office formats to check for formatting and formula loss." } },
      { title: { tr: "E-posta ve takvimi bağlayın", en: "Connect email and calendar" }, text: { tr: "Thunderbird'de IMAP veya kurumsal hesap ayarlarını yapın, imza ve kuralları taşıyın; takvim ve kişilerin senkronize olduğunu doğrulayın.", en: "Configure IMAP or institutional accounts in Thunderbird, carry over signatures and filters, and verify calendar and contact sync." } },
      { title: { tr: "Yazıcı ve tarayıcıyı kurun", en: "Set up printer and scanner" }, text: { tr: "Ağ yazıcısını IPP Everywhere veya üretici sürücüsüyle ekleyin, tarayıcıyı SANE üzerinden test edin; taranan belgeleri PDF olarak kaydedin.", en: "Add the network printer via IPP Everywhere or vendor driver, test the scanner through SANE, and save scanned documents as PDF." } },
      { title: { tr: "Ortak dosya erişimini doğrulayın", en: "Verify shared file access" }, text: { tr: "Kurumsal ağ sürücüsüne veya Nextcloud hesabına bağlanın, yetkileri kontrol edin ve çevrimdışı erişim gerekip gerekmediğine karar verin.", en: "Connect to the institutional network drive or Nextcloud account, check permissions, and decide whether offline access is needed." } },
      { title: { tr: "Kısayol kartı ve alışma süresi tanıyın", en: "Make a shortcut card and allow adjustment time" }, text: { tr: "Sık kullanılan kısayolları bir karta yazın, ilk hafta boyunca eski makinenizi geri dönüş için açık tutun ve sorun çıkaran dosyaları not edin.", en: "Write common shortcuts on a card, keep the old machine available for rollback during the first week, and note any files that cause problems." } }
    ],
    commands: [
      { label: { tr: "Debian / Ubuntu / Mint", en: "Debian / Ubuntu / Mint" }, cmd: "sudo apt install libreoffice thunderbird okular flameshot", note: { tr: "Temel ofis, e-posta, PDF ve ekran görüntüsü araçları.", en: "Core office, email, PDF, and screenshot tools." } },
      { label: { tr: "Flatpak", en: "Flatpak" }, cmd: "flatpak install flathub org.onlyoffice.desktopeditors com.nextcloud.desktopclient.nextcloud org.kde.kdeconnect", note: { tr: "OnlyOffice, Nextcloud ve KDE Connect kurulumu.", en: "Installs OnlyOffice, Nextcloud, and KDE Connect." } },
      { label: { tr: "Fedora", en: "Fedora" }, cmd: "sudo dnf install libreoffice thunderbird okular flameshot", note: { tr: "Fedora masaüstlerinde ofis paketi.", en: "Office suite on Fedora desktops." } }
    ],
    checklist: {
      tr: ["Kritik dosyaların yedeği alındı", "E-posta ve takvim senkronu doğrulandı", "Yazıcı ve tarayıcı test edildi", "Sık kullanılan kısayollar not edildi", "PDF düzenleme aracı kuruldu"],
      en: ["Critical files backed up", "Email and calendar sync verified", "Printer and scanner tested", "Common shortcuts written down", "PDF editor installed"]
    },
    pitfalls: {
      tr: ["İlk gün tüm eski araçları silmek geri dönüşü zorlaştırır.", "Yazı tiplerini taşımamak sunum ve belgelerde sayfa kaymasına yol açar.", "Kurumsal e-posta kurallarını yedeklemeden hesap değiştirmek iş akışını bozar."],
      en: ["Removing all old tools on day one makes rollback harder.", "Not carrying fonts over causes page shifts in presentations and documents.", "Changing email accounts without backing up institutional rules breaks workflows."]
    },
    articles: ["open-source-office-productivity-guide", "microsoft-office-to-libreoffice-migration", "linux-printer-scanner-office-hardware-guide", "linux-post-install-first-10-steps", "self-hosted-cloud-photos-nextcloud-immich"],
    categories: ["office", "internet", "system"],
    related: ["government", "smallbusiness", "students"]
  },
  {
    id: "educators",
    icon: "graduation-cap",
    tone: "teal",
    group: "public",
    readMinutes: 56,
    title: { tr: "Öğretmenler ve Eğitimciler", en: "Teachers & Educators" },
    subtitle: { tr: "Sınıf araçları, etkileşimli tahta ve ders materyali üretimi", en: "Classroom tools, interactive boards, and lesson material creation" },
    summary: { tr: "Etkileşimli tahta, sınav ve alıştırma araçları, sunum ve materyal üretimi için açık kaynak sınıf paketi.", en: "An open-source classroom pack for interactive boards, quizzes and exercises, presentations, and material creation." },
    overview: {
      tr: [
        "Öğretmenlerin dijital ihtiyaçları sınıf yönetimi, içerik üretimi, ölçme değerlendirme ve öğrenci erişilebilirliği etrafında yoğunlaşır. Etkileşimli tahtaların kalibrasyon ve dokunmatik sürücüleri, yazıcı ve projeksiyon cihazları, ders materyallerinin paylaşımı ve sınav güvenliği bu geçişte ayrı ayrı test edilmelidir.",
        "Bu paket, öğretmenin kendi bilgisayarında ders sunumu, çalışma kağıdı, etkileşimli alıştırma ve sınav hazırlamasını; laboratuvarda ise öğrencilere güvenli ve ortak hesaplarla erişim verilmesini hedefler. Okulun ağ politika ve filtreleme kuralları ile uyumlu hareket etmek için BT sorumlusuyla birlikte plan yapın."
      ],
      en: [
        "Teachers' digital needs centre on classroom management, content creation, assessment, and student accessibility. Interactive board calibration and touch drivers, printers and projectors, lesson material sharing, and exam security must each be tested during migration.",
        "This pack aims to let a teacher prepare lesson presentations, worksheets, interactive exercises, and exams on their own machine, while giving pupils safe shared access in the lab. Plan with the IT lead so the migration respects the school's network and filtering policies."
      ]
    },
    outcomes: {
      tr: ["Ders sunumu ve çalışma kağıtlarını özgür araçlarla üretmek", "Etkileşimli tahta ve projeksiyonu sorunsuz kullanmak", "Öğrenciler için erişilebilir, güvenli sınıf araçları kurmak"],
      en: ["Create lesson slides and worksheets with free tools", "Use interactive boards and projectors without friction", "Set up accessible, safe classroom tools for pupils"]
    },
    distros: [
      { id: "pardus", reason: { tr: "Okullarda yaygın kullanımı, Türkçe desteği ve etkileşimli tahta entegrasyonuyla sınıf ortamına hazır bir seçenek.", en: "Ready for classrooms with widespread school use, Turkish support, and interactive board integration." } },
      { id: "ubuntu", reason: { tr: "Geniş donanım desteği ve uzun ömürlü LTS sürümleriyle okul laboratuvarlarında kolay bakım sağlar.", en: "Simplifies maintenance in school labs with broad hardware support and long-lived LTS releases." } },
      { id: "linux-mint", reason: { tr: "Tanıdık masaüstü ve hafif kaynak kullanımıyla eski öğretmen bilgisayarlarında akıcı çalışır.", en: "Runs smoothly on older teacher computers with a familiar desktop and light resource use." } }
    ],
    apps: [
      { id: "libreoffice", role: { tr: "Ders sunumları, çalışma kağıtları, tablolar ve sınav belgeleri için temel paket.", en: "Core suite for lesson slides, worksheets, spreadsheets, and exam papers." } },
      { id: "gcompris-qt", role: { tr: "Okul öncesi ve ilköğretim için etkinliklerle dolu eğlenceli öğrenme paketi.", en: "Playful learning suite packed with activities for early and primary education." } },
      { id: "openboard", role: { tr: "Etkileşimli tahtada ders anlatmak, çizim yapmak ve not almak için beyaz tahta uygulaması.", en: "Whiteboard app for teaching, drawing, and annotating on interactive boards." } },
      { id: "anki", role: { tr: "Aralıklı tekrar yöntemiyle kelime, formül ve konu kartları oluşturmak için.", en: "Spaced repetition cards for vocabulary, formulas, and topic revision." } },
      { id: "xournalpp", role: { tr: "PDF ders notları üzerine el yazısıyla açıklama ve ödev düzeltme yapmak için.", en: "Annotate PDF lesson notes by hand and mark assignments." } },
      { id: "scratch", role: { tr: "Kodlama ve algoritma düşüncesini görsel bloklarla öğretmek için.", en: "Teach coding and computational thinking with visual blocks." } },
      { id: "calibre", role: { tr: "Ders kitaplarını ve açık kaynak e-kitap arşivini düzenlemek, biçim dönüştürmek için.", en: "Organise textbooks and open e-book archives and convert formats." } },
      { id: "obs-studio", role: { tr: "Ders kaydı, ekran paylaşımı ve çevrimiçi ders yayını için.", en: "Record lessons, share screens, and stream online classes." } }
    ],
    extras: [
      { id: "tuxpaint", role: { tr: "Küçük yaş grupları için yaratıcı resim ve boyama etkinlikleri." } },
      { id: "kiwix", role: { tr: "İnternetsiz sınıflarda çevrimdışı ansiklopedi ve kaynak erişimi." } },
      { id: "stellarium", role: { tr: "Fen bilimleri derslerinde gökyüzünü canlandırmak için." } }
    ],
    steps: [
      { title: { tr: "Sınıf donanımını envanterleyin", en: "Inventory classroom hardware" }, text: { tr: "Etkileşimli tahta modeli, projeksiyon, yazıcı, belge kamerası ve ses sistemi gibi cihazların Linux sürücü durumunu not edin; desteklenmeyenler için alternatif bağlantı yöntemleri belirleyin.", en: "Note the Linux driver status of interactive board models, projectors, printers, document cameras, and audio systems; identify alternative connection methods for unsupported devices." } },
      { title: { tr: "Ders materyallerini dönüştürün", en: "Convert lesson materials" }, text: { tr: "PowerPoint sunumlarını ve PDF çalışma kağıtlarını LibreOffice veya PDF araçlarıyla açıp animasyon, ses ve yazı tipi kaybını kontrol edin; gerekli yazı tiplerini yükleyin.", en: "Open PowerPoint slides and PDF worksheets with LibreOffice or PDF tools and check for lost animations, audio, and fonts; install missing fonts." } },
      { title: { tr: "Etkileşimli tahtayı kalibre edin", en: "Calibrate the interactive board" }, text: { tr: "Tahtanın dokunmatik ve kalem desteğini OpenBoard üzerinde test edin; ekran yansıtma ve çoklu monitör düzenini sınıf düzenine göre ayarlayın.", en: "Test touch and pen support in OpenBoard and adjust display mirroring and multi-monitor layout to the classroom setup." } },
      { title: { tr: "Öğrenci lab oturumlarını planlayın", en: "Plan pupil lab sessions" }, text: { tr: "Laboratuvarda ortak kullanıcı yerine ayrı öğrenci hesapları veya geçici profiller kullanın; ebeveyn izni ve filtreleme politikalarını okul yönetimiyle netleştirin.", en: "Prefer individual pupil accounts or temporary profiles over shared logins in the lab; clarify parental consent and filtering policies with school management." } },
      { title: { tr: "Ders akışını prova edin", en: "Rehearse the lesson flow" }, text: { tr: "Bir ders saatini yeni araçlarla baştan sona prova edin: sunumu açın, tahtada çizin, çalışma kağıdını dağıtın ve ödev toplama yöntemini deneyin.", en: "Rehearse one full lesson with the new tools: open slides, draw on the board, distribute the worksheet, and test homework collection." } },
      { title: { tr: "Yedek ve geri dönüş hazırlığı yapın", en: "Prepare backup and rollback" }, text: { tr: "Ders materyallerini Nextcloud veya harici diske yedekleyin; sınav haftaları gibi kritik dönemlerde geçiş yapmaktan kaçının.", en: "Back up lesson materials to Nextcloud or an external drive and avoid migrating during critical periods such as exam weeks." } }
    ],
    commands: [
      { label: { tr: "Pardus / Ubuntu", en: "Pardus / Ubuntu" }, cmd: "sudo apt install libreoffice gcompris-qt xournalpp calibre", note: { tr: "Sınıf ve ders materyali araçlarını kurar.", en: "Installs classroom and lesson material tools." } },
      { label: { tr: "Flatpak", en: "Flatpak" }, cmd: "flatpak install flathub net.ankiweb.Anki org.scribus.Scribus", note: { tr: "Anki ve Scribus'u dağıtımdan bağımsız kurar.", en: "Installs Anki and Scribus independently of the distribution." } },
      { label: { tr: "Fedora", en: "Fedora" }, cmd: "sudo dnf install libreoffice gcompris-qt xournalpp calibre", note: { tr: "Fedora sınıf bilgisayarları için.", en: "For Fedora classroom computers." } }
    ],
    checklist: {
      tr: ["Etkileşimli tahta ve projeksiyon test edildi", "Ders sunumları ve PDF'ler doğrulandı", "Öğrenci hesapları ve filtre politikası netleşti", "Materyaller yedeklendi", "Bir ders saati prova edildi"],
      en: ["Interactive board and projector tested", "Lesson slides and PDFs verified", "Pupil accounts and filtering policy clarified", "Materials backed up", "One lesson rehearsed end to end"]
    },
    pitfalls: {
      tr: ["Etkileşimli tahta sürücüsünü önceden test etmemek ders sırasında zaman kaybettirir.", "Sınav döneminde işletim sistemi değiştirmek riski artırır.", "Öğrenci hesaplarını paylaşımlı bırakmak veri karışmasına yol açar."],
      en: ["Not testing interactive board drivers in advance wastes lesson time.", "Switching operating systems during exam periods increases risk.", "Leaving pupil accounts shared causes data mix-ups."]
    },
    articles: ["public-sector-open-source-migration", "open-source-office-productivity-guide", "linux-installation-guide", "linux-post-install-first-10-steps", "privacy-and-security-guide"],
    categories: ["education", "office", "multimedia"],
    related: ["students", "library", "researcher"]
  },
  {
    id: "students",
    icon: "book-open",
    tone: "amber",
    group: "public",
    readMinutes: 53,
    title: { tr: "Öğrenciler ve Üniversiteliler", en: "Students & University Learners" },
    subtitle: { tr: "Not, kaynak, kodlama ve düşük bütçeli özgür araçlar", en: "Notes, references, coding, and low-budget free tools" },
    summary: { tr: "Ders notları, kaynak yönetimi, ödev yazımı ve programlama dersleri için hafif, ücretsiz ve taşınabilir öğrenci paketi.", en: "A lightweight, free, and portable student pack for lecture notes, reference management, essay writing, and programming courses." },
    overview: {
      tr: [
        "Öğrenciler için en büyük engeller lisans maliyeti, eski dizüstü bilgisayarlar ve ders dosyalarının farklı biçimlerde gelmesidir. Açık kaynak araçlar; not tutma, kaynakça yönetimi, PDF okuma, ofis belgeleri ve programlama ortamlarını ücretsiz sunarak bütçeyi korur ve öğrencinin kendi verisi üzerinde kontrolünü artırır.",
        "Bu paket, dönem başında not ve kaynak düzenini kurmayı, PDF ve sunumları düzenli arşivlemeyi, grup ödevlerini paylaşmayı ve sınav döneminde odaklanmayı kolaylaştırır. Eski bir dizüstüde bile akıcı çalışacak hafif dağıtımlar önerilir; oyun ve ağır tasarım işleri için ayrı değerlendirme yapılmalıdır."
      ],
      en: [
        "The biggest barriers for students are licence costs, older laptops, and course files arriving in different formats. Open-source tools cover note-taking, reference management, PDF reading, office documents, and programming environments for free, protecting budgets and giving learners more control over their own data.",
        "This pack makes it easier to set up a notes and reference system at the start of term, archive PDFs and slides, share group assignments, and focus during exam periods. Lightweight distributions are recommended so even an old laptop stays responsive; gaming and heavy design work need separate evaluation."
      ]
    },
    outcomes: {
      tr: ["Ücretsiz ofis ve not araçlarıyla ödev ve tez yazmak", "Kaynakları düzenli ve alıntılanabilir biçimde yönetmek", "Programlama dersleri için hazır bir geliştirme ortamı kurmak"],
      en: ["Write assignments and theses with free office and note tools", "Manage references in an organised, citable way", "Set up a ready development environment for programming courses"]
    },
    distros: [
      { id: "linux-mint", reason: { tr: "Hafif ve tanıdık arayüzü, zengin sürücü desteği ve düşük öğrenme eğrisiyle öğrenci dizüstülerinde güvenilir seçim.", en: "A reliable pick for student laptops with a light, familiar interface, rich driver support, and a low learning curve." } },
      { id: "ubuntu", reason: { tr: "Üniversite laboratuvarlarında sık kullanılan komutlar ve araçlarla uyumlu, büyük topluluk desteğine sahip LTS seçeneği.", en: "An LTS option with a huge community and commands and tools familiar from university labs." } },
      { id: "fedora", reason: { tr: "Güncel programlama dilleri ve araç zincirlerini hızlı alan, geliştirici dostu masaüstü.", en: "A developer-friendly desktop that delivers current programming languages and toolchains quickly." } }
    ],
    apps: [
      { id: "libreoffice", role: { tr: "Ödev, rapor, tez ve sunumlar için yazım ve biçimlendirme paketi.", en: "Writing and formatting suite for assignments, reports, theses, and presentations." } },
      { id: "zotero", role: { tr: "Kaynakça toplamak, PDF'lere not eklemek ve otomatik alıntı üretmek için araştırma yöneticisi.", en: "Research manager for collecting references, annotating PDFs, and generating citations." } },
      { id: "joplin", role: { tr: "Ders notlarını Markdown ile tutmak, etiketlemek ve eşitlemek için.", en: "Take, tag, and sync lecture notes in Markdown." } },
      { id: "anki", role: { tr: "Sınav öncesi tekrar kartları ve ezber setleri oluşturmak için.", en: "Create revision cards and memorisation decks before exams." } },
      { id: "xournalpp", role: { tr: "Ders PDF'lerine el yazısıyla not almak ve ödev çözmek için.", en: "Take handwritten notes on lecture PDFs and work through assignments." } },
      { id: "vscodium", role: { tr: "Programlama dersleri ve küçük projeler için gizlilik dostu kod düzenleyici.", en: "Privacy-friendly code editor for programming courses and small projects." } },
      { id: "okular", role: { tr: "Ders kaynaklarını, makaleleri ve PDF kitapları görüntülemek için hafif okuyucu.", en: "Lightweight viewer for course readings, papers, and PDF books." } },
      { id: "obs-studio", role: { tr: "Çevrimiçi ders ve grup sunumlarını kaydetmek için ekran yakalama.", en: "Record online lectures and group presentations with screen capture." } }
    ],
    extras: [
      { id: "syncthing", role: { tr: "Kendi cihazlarınız arasında bulut hesabına ihtiyaç duymadan ders dosyalarını eşitlemek." } },
      { id: "standard-notes", role: { tr: "Uçtan uca şifreli, cihazlar arası not senkronizasyonu." } },
      { id: "tldr", role: { tr: "Terminal komutlarını hızlı örneklerle öğrenmek için." } }
    ],
    steps: [
      { title: { tr: "İhtiyaç ve donanımınızı netleştirin", en: "Clarify your needs and hardware" }, text: { tr: "Bilgisayarınızın RAM ve disk durumunu, derslerde kullanılan özel yazılımları (CAD, SPSS, IDE vb.) ve internet erişimini değerlendirin; desteklenmeyen bir ders yazılımı varsa alternatif veya sanal makine planlayın.", en: "Assess your RAM, disk, specialised course software (CAD, SPSS, IDE, etc.), and internet access; if a course app is unsupported, plan an alternative or virtual machine." } },
      { title: { tr: "Dağıtımı canlı USB ile deneyin", en: "Try the distribution from a live USB" }, text: { tr: "Kurulum yapmadan önce canlı USB'den başlatıp Wi-Fi, ses, yazıcı ve ekran kartının çalıştığını kontrol edin; verilerinizi yedekleyin.", en: "Boot from a live USB before installing and check Wi-Fi, audio, printer, and graphics; back up your data." } },
      { title: { tr: "Ders araçlarını tek seferde kurun", en: "Install course tools in one go" }, text: { tr: "Ofis, kaynak yöneticisi, not uygulaması ve editörü kurun; masaüstünde ders klasörleri için düzenli bir yapı oluşturun.", en: "Install office, reference manager, notes app, and editor; create an orderly folder structure for course files on the desktop." } },
      { title: { tr: "Not ve kaynak düzenini kurun", en: "Set up notes and references" }, text: { tr: "Joplin'de ders bazlı not defterleri açın, Zotero tarayıcı eklentisini kurun ve ilk kaynağınızı kaydedip alıntı biçimini test edin.", en: "Create per-course notebooks in Joplin, install the Zotero browser connector, save your first reference, and test a citation style." } },
      { title: { tr: "Yedekleme alışkanlığı edinin", en: "Build a backup habit" }, text: { tr: "Ödev ve tez dosyalarını düzenli olarak harici diske veya Syncthing ile ikinci cihaza yedekleyin; bulut hesabınızda iki adımlı doğrulamayı açın.", en: "Regularly back up assignments and theses to an external drive or a second device via Syncthing; enable two-factor authentication on cloud accounts." } },
      { title: { tr: "Sınav ve grup işlerini planlayın", en: "Plan exams and group work" }, text: { tr: "Sınav döneminde sistem değişikliği yapmayın; grup ödevlerinde biçim uyumluluğu için ortak ODF veya PDF teslim kuralı belirleyin.", en: "Avoid system changes during exam periods; agree on ODF or PDF delivery rules for formatting compatibility in group assignments." } }
    ],
    commands: [
      { label: { tr: "Ubuntu / Mint / Pardus", en: "Ubuntu / Mint / Pardus" }, cmd: "sudo apt install libreoffice okular joplin", note: { tr: "Temel ders ve okuma araçları.", en: "Core study and reading tools." } },
      { label: { tr: "Flatpak", en: "Flatpak" }, cmd: "flatpak install flathub org.zotero.Zotero net.ankiweb.Anki com.vscodium.codium", note: { tr: "Zotero, Anki ve VSCodium kurulumu.", en: "Installs Zotero, Anki, and VSCodium." } },
      { label: { tr: "Fedora", en: "Fedora" }, cmd: "sudo dnf install libreoffice okular", note: { tr: "Fedora dizüstülerde temel araçlar.", en: "Core tools on Fedora laptops." } }
    ],
    checklist: {
      tr: ["Canlı USB denemesi yapıldı", "Ders yazılımları için alternatif belirlendi", "Not ve kaynak sistemi kuruldu", "Harici yedek alındı", "Sınav dönemi değişiklik takvimi belirlendi"],
      en: ["Live USB trial completed", "Alternatives identified for course software", "Notes and reference system set up", "External backup taken", "Change freeze planned for exam periods"]
    },
    pitfalls: {
      tr: ["Desteklenmeyen ders yazılımını son dakika fark etmek ödevleri aksatır.", "Yedeklemeden deneme kurulumu yapmak veri kaybına yol açar.", "Sınav haftasında sistem güncellemesi yapmak risklidir."],
      en: ["Discovering unsupported course software at the last minute disrupts assignments.", "Experimenting without a backup leads to data loss.", "Updating the system during exam week is risky."]
    },
    articles: ["linux-installation-guide", "linux-post-install-first-10-steps", "open-source-office-productivity-guide", "linux-terminal-guide", "revive-old-laptop-linux-guide"],
    categories: ["education", "office", "development"],
    related: ["educators", "researcher", "developers"]
  },
  {
    id: "researcher",
    icon: "microscope",
    tone: "teal",
    group: "public",
    readMinutes: 57,
    title: { tr: "Akademisyenler ve Araştırmacılar", en: "Academics & Researchers" },
    subtitle: { tr: "Kaynak yönetimi, veri analizi, yazım ve tekrarlanabilir araştırma", en: "Reference management, data analysis, writing, and reproducible research" },
    summary: { tr: "Zotero, LaTeX, R ve Python araçlarıyla kaynaklı yazım, istatistiksel analiz ve tekrarlanabilir araştırma ortamı.", en: "A reproducible research environment for cited writing, statistical analysis, and collaboration with Zotero, LaTeX, R, and Python." },
    overview: {
      tr: [
        "Araştırmacının işi literatür takibi, veri toplama, analiz, makale yazımı ve hakem değerlendirmesi döngüsünde ilerler. Bu döngünün her adımında dosya biçimleri, kaynakça doğruluğu, betiklerin tekrar çalıştırılabilirliği ve ortak yazarlarla uyumluluk belirleyicidir. Açık kaynak araçlar, veri ve yöntemi şeffaf biçimde belgelemeyi kolaylaştırır.",
        "Bu paket; kaynak yöneticisi, referanslı yazım ortamı, istatistik ve veri görselleştirme araçlarını bir araya getirir. Üniversite VPN'i, kurumsal depo erişimi ve lisanslı veri tabanları gibi dış bağımlılıkları önceden doğrulamak gerekir; hassas araştırma verileri için şifreli disk ve erişim politikası planlanmalıdır."
      ],
      en: [
        "Research advances through a loop of literature tracking, data collection, analysis, manuscript writing, and peer review. File formats, citation accuracy, script reproducibility, and co-author compatibility are decisive at every step. Open-source tools make it easier to document data and methods transparently.",
        "This pack brings together a reference manager, a cited writing environment, and statistical and visualisation tools. Verify external dependencies such as university VPNs, institutional repository access, and licensed databases beforehand; plan encrypted disks and access policies for sensitive research data."
      ]
    },
    outcomes: {
      tr: ["Kaynakçayı hatasız ve tekrarlanabilir biçimde yönetmek", "Veri analizini betiklerle belgelemek ve paylaşmak", "Makale ve tez yazımını sürüm kontrolüyle yürütmek"],
      en: ["Manage citations accurately and reproducibly", "Document and share data analysis through scripts", "Run manuscript and thesis writing under version control"]
    },
    distros: [
      { id: "ubuntu", reason: { tr: "Üniversite ortamlarında yaygın, uzun destekli ve R, Python, LaTeX ekosistemiyle en uyumlu masaüstü.", en: "Widely used in universities, long-supported, and the most compatible desktop with R, Python, and LaTeX ecosystems." } },
      { id: "fedora", reason: { tr: "Güncel bilimsel kütüphaneleri ve geliştirici araçlarını hızlı sunar; konteyner ve tekrarlanabilir ortamlar için uygundur.", en: "Delivers current scientific libraries and developer tools quickly; suitable for containers and reproducible environments." } },
      { id: "debian", reason: { tr: "Kararlı paketler ve uzun destek süresiyle uzun soluklu laboratuvar iş istasyonları için güvenilir temel.", en: "A reliable base for long-lived lab workstations with stable packages and long support." } }
    ],
    apps: [
      { id: "zotero", role: { tr: "Makale ve kitap kaynaklarını toplamak, PDF notları almak ve Word/LaTeX alıntılarını yönetmek için.", en: "Collect papers and books, annotate PDFs, and manage Word/LaTeX citations." } },
      { id: "texstudio", role: { tr: "LaTeX ile makale, tez ve matematiksel denklem yazımı için düzenleyici.", en: "Editor for writing papers, theses, and mathematical equations in LaTeX." } },
      { id: "r-base", role: { tr: "İstatistiksel analiz, veri temizleme ve grafik üretimi için R ortamı.", en: "R environment for statistical analysis, data cleaning, and plotting." } },
      { id: "jupyterlab", role: { tr: "Python ile etkileşimli veri analizi, not defterleri ve görselleştirme için.", en: "Interactive Python data analysis, notebooks, and visualisation." } },
      { id: "libreoffice", role: { tr: "Makale taslakları, tablolar, tez düzeni ve ortak yazar düzeltmeleri için.", en: "Manuscript drafts, tables, thesis layout, and co-author revisions." } },
      { id: "okular", role: { tr: "Literatür PDF'lerini okumak, vurgulamak ve not eklemek için.", en: "Read, highlight, and annotate literature PDFs." } },
      { id: "logseq", role: { tr: "Bağlantılı notlar ve araştırma günlüğüyle bilgi tabanı oluşturmak için.", en: "Build a knowledge base with linked notes and a research journal." } },
      { id: "zettlr", role: { tr: "Markdown tabanlı akademik yazım, kaynak bağlama ve dışa aktarma için.", en: "Markdown-based academic writing, citation linking, and export." } },
      { id: "gnuplot", role: { tr: "Ölçüm verilerini yayın kalitesinde grafiklere dönüştürmek için.", en: "Turn measurement data into publication-quality plots." } }
    ],
    extras: [
      { id: "labplot", role: { tr: "Bilimsel veri analizi ve grafik çizimi için." } },
      { id: "syncthing", role: { tr: "Laboratuvar cihazları arasında veri ve not eşitleme." } },
      { id: "git", role: { tr: "Makale kaynağı, LaTeX ve analiz betiklerini sürümlemek için." } }
    ],
    steps: [
      { title: { tr: "Araç ve veri envanteri yapın", en: "Inventory tools and data" }, text: { tr: "Kullandığınız istatistik paketleri, lisanslı veri tabanları, yazım biçiminiz, ortak yazarların araçları ve hassas veri kümelerini listeleyin; Linux uyumluluğunu ve erişim yöntemlerini doğrulayın.", en: "List the statistical packages you use, licensed databases, writing format, co-authors' tools, and sensitive datasets; verify Linux compatibility and access methods." } },
      { title: { tr: "Kaynak ve yazım ortamını taşıyın", en: "Migrate references and writing" }, text: { tr: "Zotero kitaplığınızı yedekleyip yeni makinede açın; LaTeX şablonunuzu TeXstudio ile derleyin ve kaynakça çıktısını orijinaliyle karşılaştırın.", en: "Back up your Zotero library and open it on the new machine; compile your LaTeX template in TeXstudio and compare the bibliography output with the original." } },
      { title: { tr: "Analiz betiklerini yeniden çalıştırın", en: "Re-run analysis scripts" }, text: { tr: "Kritik analiz betiklerini jupyterlab veya R içinde temiz bir ortamda çalıştırın; paket sürümlerini requirements veya renv dosyasıyla sabitleyin.", en: "Run critical analysis scripts in a clean jupyterlab or R environment; pin package versions with a requirements file or renv." } },
      { title: { tr: "İş birliği ve depolama erişimini test edin", en: "Test collaboration and storage access" }, text: { tr: "Kurumsal VPN, SSH ile uzak sunucu, paylaşımlı depolama ve Nextcloud bağlantılarını deneyin; ortak yazarlarla dosya değişimi için güvenli bir yol belirleyin.", en: "Test institutional VPN, remote server SSH, shared storage, and Nextcloud access; agree on a secure way to exchange files with co-authors." } },
      { title: { tr: "Hassas veri korumasını planlayın", en: "Plan sensitive data protection" }, text: { tr: "Etik kurul ve KVKK gerekliliklerine göre disk şifreleme, erişim yetkileri ve yedekleme politikasını yazılı hale getirin; ham veriyi yalnızca yetkili cihazlarda tutun.", en: "Document disk encryption, access rights, and backup policy under ethics and data-protection rules; keep raw data only on authorised devices." } },
      { title: { tr: "Yayın öncesi son kontrol yapın", en: "Do a final pre-submission check" }, text: { tr: "Makale kaynağını, şekilleri ve tabloları PDF'e dönüştürüp biçim ve grafik çözünürlüğünü kontrol edin; sürümü git deposunda etiketleyin.", en: "Export the manuscript source, figures, and tables to PDF and check layout and figure resolution; tag the version in a git repository." } }
    ],
    commands: [
      { label: { tr: "Ubuntu / Debian", en: "Ubuntu / Debian" }, cmd: "sudo apt install texstudio r-base gnuplot libreoffice", note: { tr: "Yazım ve analiz araçlarını kurar.", en: "Installs writing and analysis tools." } },
      { label: { tr: "Flatpak", en: "Flatpak" }, cmd: "flatpak install flathub org.zotero.Zotero org.jupyter.JupyterLab md.obsidian.Obsidian", note: { tr: "Zotero, JupyterLab ve Obsidian kurulumu.", en: "Installs Zotero, JupyterLab, and Obsidian." } },
      { label: { tr: "Fedora", en: "Fedora" }, cmd: "sudo dnf install texstudio R gnuplot libreoffice", note: { tr: "Fedora araştırma bu istasyonu için.", en: "For Fedora research workstations." } }
    ],
    checklist: {
      tr: ["Kütüphane ve kaynaklar yedeklendi", "LaTeX şablonu derlendi", "Analiz betikleri temiz ortamda çalıştı", "VPN ve depolama erişimi test edildi", "Hassas veri ve yedek politikası yazıldı"],
      en: ["Library and references backed up", "LaTeX template compiled", "Analysis scripts ran in a clean environment", "VPN and storage access tested", "Sensitive data and backup policy written"]
    },
    pitfalls: {
      tr: ["Kaynak yöneticisi kitaplığını yedeklemeden taşımak yılların verisini riske atar.", "Paket sürümlerini sabitlememek analizlerin farklı sonuç vermesine yol açar.", "Hassas veriyi kişisel bulut hesabına eşitlemek uyum ihlali doğurabilir."],
      en: ["Moving a reference library without a backup risks years of data.", "Not pinning package versions causes analyses to produce different results.", "Syncing sensitive data to a personal cloud account can breach compliance."]
    },
    articles: ["linux-installation-guide", "linux-terminal-guide", "linux-backup-and-data-recovery", "open-source-licenses-guide", "privacy-and-security-guide"],
    categories: ["education", "development", "ai"],
    related: ["students", "science", "data"]
  },
  {
    id: "library",
    icon: "library",
    tone: "amber",
    group: "public",
    readMinutes: 52,
    title: { tr: "Kütüphaneler ve Kamusal Erişim", en: "Libraries & Public Access" },
    subtitle: { tr: "Ortak kullanım bilgisayarları, katalog ve çevrimdışı arşiv", en: "Shared computers, catalogues, and offline archives" },
    summary: { tr: "Halk kütüphaneleri ve okul kütüphanelerinde ortak kullanım için güvenli oturumlar, çevrimdışı kaynaklar ve katalog araçları.", en: "Secure sessions, offline resources, and catalogue tools for shared use in public and school libraries." },
    overview: {
      tr: [
        "Kütüphane bilgisayarları kısa süreli, çok sayıda farklı kullanıcı tarafından kullanılır; bu nedenle oturum izolasyonu, otomatik çıkış, içerik filtreleme ve yazıcı yönetimi masaüstü kalitesinden daha önemli olabilir. Aynı zamanda kütüphane kataloğu, dijital arşiv ve e-kitap koleksiyonu gibi özel uygulamaların keşfi gerekir.",
        "Bu paket, ortak kullanım terminallerini güvenli ve düşük bakımlı hale getirmeyi, çevrimdışı eğitim ve ansiklopedi içeriklerini internet kesintilerinde erişilebilir tutmayı ve personelin kataloglama araçlarını özgür yazılımla yönetmesini hedefler. Kamu erişim bilgisayarlarında kişisel hesap açmadan geçici profillerle çalışmak en güvenli yaklaşımdır."
      ],
      en: [
        "Library computers are used briefly by many different people, so session isolation, automatic logout, content filtering, and print management can matter more than desktop polish. At the same time, specialist applications such as the library catalogue, digital archive, and e-book collection need to be supported.",
        "This pack aims to make shared terminals secure and low-maintenance, keep offline educational and encyclopedic content available during internet outages, and let staff manage catalogue tools with free software. On public-access computers, working with temporary profiles rather than personal accounts is the safest approach."
      ]
    },
    outcomes: {
      tr: ["Ortak kullanım bilgisayarlarında güvenli ve temiz oturumlar sağlamak", "Çevrimdışı kaynak ve e-kitap arşivini erişilebilir tutmak", "Katalog ve yazdırma işlerini düşük maliyetle yönetmek"],
      en: ["Provide safe, clean sessions on shared computers", "Keep offline resources and e-book archives accessible", "Manage catalogue and printing tasks at low cost"]
    },
    distros: [
      { id: "linux-mint", reason: { tr: "Tanıdık masaüstü, düşük bakım ve kolay kullanıcı yönetimiyle halk kütüphaneleri için uygundur.", en: "Suitable for public libraries with a familiar desktop, low maintenance, and easy user management." } },
      { id: "xubuntu", reason: { tr: "Hafif Xfce masaüstü eski kütüphane bilgisayarlarını canlandırır; ortak oturum yönetimi sade kalır.", en: "The lightweight Xfce desktop revives older library machines and keeps shared-session management simple." } },
      { id: "debian", reason: { tr: "Uzun destekli ve kararlı yapısıyla yıllarca değişmeden çalışacak katalog ve arşiv sunucuları için.", en: "For catalogue and archive servers that must run unchanged for years with long, stable support." } }
    ],
    apps: [
      { id: "calibre", role: { tr: "E-kitap koleksiyonunu düzenlemek, etiketlemek ve farklı okuyucu biçimlerine dönüştürmek için.", en: "Organise, tag, and convert an e-book collection for different readers." } },
      { id: "kiwix", role: { tr: "Wikipedia ve eğitim içeriklerini çevrimdışı sunmak için yerel kütüphane sunucusu.", en: "Local library server for offering Wikipedia and educational content offline." } },
      { id: "calibre-web", role: { tr: "E-kitapları tarayıcı üzerinden kullanıcı hesaplarıyla ödünç vermek için web arayüzü.", en: "Web interface for lending e-books through browser accounts." } },
      { id: "libreoffice", role: { tr: "Ziyaretçilerin özgeçmiş, dilekçe ve belge hazırlaması için ücretsiz ofis araçları.", en: "Free office tools for visitors preparing CVs, letters, and documents." } },
      { id: "firefox", role: { tr: "Katalog, e-devlet ve araştırma sitelerine güvenli erişim için", en: "Secure access to catalogues, public services, and research sites." } },
      { id: "tesseract-ocr", role: { tr: "Taranmış belgeleri ve kurum arşivini aranabilir metne dönüştürmek için.", en: "Turn scanned documents and institutional archives into searchable text." } },
      { id: "okular", role: { tr: "Ziyaretçilerin PDF ve taranmış belgeleri güvenle görüntülemesi için.", en: "For visitors to safely view PDFs and scanned documents." } },
      { id: "cryptpad", role: { tr: "Ziyaretçilerin geçici not ve belge taslakları oluşturması için.", en: "For visitors to create temporary notes and document drafts." } }
    ],
    extras: [
      { id: "syncthing", role: { tr: "Şubeler arası katalog ve arşiv dosyalarını eşitlemek için." } },
      { id: "snapcast", role: { tr: "Çocuk bölümü ve etkinlik salonu için senkron ses yayını." } },
      { id: "timeshift", role: { tr: "Ortak kullanım bilgisayarlarında hızlı geri dönüş noktaları." } }
    ],
    steps: [
      { title: { tr: "Terminal envanteri ve kullanım senaryoları", en: "Inventory terminals and usage scenarios" }, text: { tr: "Kaç bilgisayarın ortak kullanıldığını, personel bilgisayarlarını, yazıcıları, katalog istemcilerini ve ziyaretçi ihtiyaçlarını listeyin; her terminali ortak, personel veya kiosk rolüne ayırın.", en: "List how many computers are shared, staff machines, printers, catalogue clients, and visitor needs; assign each terminal a shared, staff, or kiosk role." } },
      { title: { tr: "Geçici kullanıcı ve otomatik çıkış kurun", en: "Set up guest users and automatic logout" }, text: { tr: "Ortak terminallerde her oturumda geçici ana dizin oluşturan misafir hesabı kullanın; boşta kalma süresinde otomatik çıkış ve ekran kilidini test edin.", en: "Use a guest account that creates a temporary home directory per session; test automatic logout and screen lock after idle time." } },
      { title: { tr: "Çevrimdışı arşivi hazırlayın", en: "Prepare the offline archive" }, text: { tr: "Kiwix ve Calibre kütüphanelerini yerel sunucuya kurun; içerik güncelleme ve disk alanı takibini planlayın.", en: "Install Kiwix and Calibre libraries on a local server; plan content updates and disk-space monitoring." } },
      { title: { tr: "Yazdırma ve tarama politikası", en: "Set printing and scanning policy" }, text: { tr: "Yazıcı kuyruklarını, ücretli baskı veya kota sistemini ve tarama hedeflerini yapılandırın; ziyaretçi oturumlarının kapanınca geçici dosyaların silindiğini doğrulayın.", en: "Configure print queues, paid-print or quota systems, and scan destinations; verify temporary files are deleted when guest sessions end." } },
      { title: { tr: "Erişilebilirlik ve içerik filtreleri", en: "Accessibility and content filters" }, text: { tr: "Ekran büyütme, ekran okuyucu ve yüksek kontrast seçeneklerini test edin; çocuk bölümünde DNS tabanlı filtreleme uygulayın.", en: "Test screen magnifier, screen reader, and high-contrast options; apply DNS-based filtering in the children's section." } },
      { title: { tr: "Personel eğitimi ve bakım takvimi", en: "Staff training and maintenance schedule" }, text: { tr: "Kütüphanecilere temel sorun giderme ve güncelleme prosedürü verin; aylık güncelleme, yedek ve disk kontrolü takvimi oluşturun.", en: "Give librarians basic troubleshooting and update procedures; create a monthly schedule for updates, backups, and disk checks." } }
    ],
    commands: [
      { label: { tr: "Debian / Ubuntu", en: "Debian / Ubuntu" }, cmd: "sudo apt install calibre libreoffice firefox", note: { tr: "Kütüphane istemcileri için temel araçlar.", en: "Core tools for library clients." } },
      { label: { tr: "Flatpak", en: "Flatpak" }, cmd: "flatpak install flathub org.kiwix.desktop org.calibre.Calibre", note: { tr: "Kiwix ve Calibre kurulumu.", en: "Installs Kiwix and Calibre." } },
      { label: { tr: "Sunucu", en: "Server" }, cmd: "sudo apt install nginx docker.io", note: { tr: "Yerel arşiv ve katalog servisleri için temel.", en: "Base for local archive and catalogue services." } }
    ],
    checklist: {
      tr: ["Misafir oturumu ve otomatik çıkış test edildi", "Çevrimdışı arşiv erişilebilir", "Yazıcı/tarama politikası tanımlandı", "Erişilebilirlik seçenekleri denendi", "Bakım ve yedek takvimi oluşturuldu"],
      en: ["Guest session and auto logout tested", "Offline archive accessible", "Print/scan policy defined", "Accessibility options tested", "Maintenance and backup schedule created"]
    },
    pitfalls: {
      tr: ["Ortak hesapta ziyaretçi dosyalarının kalması gizlilik ihlaline yol açar.", "İnternet kesintisinde çevrimdışı kaynağın olmaması hizmeti durdurur.", "Yazıcı kuyruğunu kotasız bırakmak kağıt israfını artırır."],
      en: ["Leaving visitor files in a shared account causes privacy breaches.", "Lacking offline resources stops service during internet outages.", "Leaving print queues unmetered increases paper waste."]
    },
    articles: ["linux-installation-guide", "linux-printer-scanner-office-hardware-guide", "privacy-and-security-guide", "digital-censorship-bypass-guide", "digital-forensics-incident-response-guide"],
    categories: ["education", "office", "privacy"],
    related: ["educators", "government", "family"]
  },
  {
    id: "healthcare",
    icon: "stethoscope",
    tone: "teal",
    group: "public",
    readMinutes: 55,
    title: { tr: "Sağlık Çalışanları ve Klinikler", en: "Healthcare Professionals & Clinics" },
    subtitle: { tr: "Hasta gizliliği, kayıt güvenliği ve güvenilir çalışma istasyonları", en: "Patient privacy, record security, and reliable workstations" },
    summary: { tr: "Klinik iş istasyonları, hasta verisi gizliliği, güvenli iletişim ve açık kaynak sağlık araçları için temkinli geçiş paketi.", en: "A cautious migration pack for clinical workstations, patient-data privacy, secure communication, and open-source health tools." },
    overview: {
      tr: [
        "Sağlıkta yazılım değişimi yüksek riskli bir alandır: hasta kayıtları, tıbbi cihaz entegrasyonu, reçete ve görüntüleme sistemleri kesintisiz çalışmalıdır. Bu nedenle özgür yazılım geçişi önce masaüstü ve idari işlerde pilot edilmeli, klinik kayıt sistemleri ise ayrı uyum değerlendirmesinden geçmelidir.",
        "Bu paket; hasta verisinin şifreli saklanması, ekran kilidi ve oturum politikaları, güvenli mesajlaşma, tıbbi görüntüleme ve kayıt araçlarının değerlendirilmesi ile çalışan sağlığı araçlarını kapsar. Yasal düzenlemeler ve kurum içi bilgi güvenliği kuralları her zaman önceliklidir; tıbbi cihaz üreticisinin onayı olmadan cihaz istasyonlarına müdahale etmeyin."
      ],
      en: [
        "Software change in healthcare is high-risk: patient records, medical device integration, prescribing, and imaging systems must run without interruption. Free-software migration should therefore be piloted first on desktops and administrative work, while clinical record systems receive a separate compliance review.",
        "This pack covers encrypted storage of patient data, screen-lock and session policies, secure messaging, evaluation of medical imaging and record tools, and staff wellbeing tools. Legal regulations and institutional information-security rules always take precedence; do not alter device workstations without the manufacturer's approval."
      ]
    },
    outcomes: {
      tr: ["Hasta verisini güvenli ve denetlenebilir biçimde korumak", "İdari ve laboratuvar istasyonlarını kararlı biçimde geçirmek", "Personel iletişimini uçtan uca şifreli araçlara taşımak"],
      en: ["Protect patient data securely and auditable", "Migrate administrative and lab workstations reliably", "Move staff communication to end-to-end encrypted tools"]
    },
    distros: [
      { id: "debian", reason: { tr: "Kararlı sürüm politikası ve uzun güvenlik desteğiyle tıbbi cihaz dışı istasyonlarda öngörülebilir bakım sağlar.", en: "Provides predictable maintenance on non-device workstations with a stable release policy and long security support." } },
      { id: "ubuntu", reason: { tr: "Uzun destekli LTS sürümleri ve geniş sürücü desteğiyle laboratuvar ve idari masaüstlerinde kolay destek.", en: "Easy to support on lab and administrative desktops thanks to LTS releases and broad driver support." } },
      { id: "pardus", reason: { tr: "Kamu sağlık kurumlarında yerel destek ve Türkçe mevzuat belgeleriyle uyumlu masaüstü alternatifi.", en: "A desktop alternative with local support and alignment with Turkish regulatory documents in public health institutions." } }
    ],
    apps: [
      { id: "keepassxc", role: { tr: "Klinik sistem parolalarını ve erişim anahtarlarını şifreli kasada yönetmek için.", en: "Manage clinical system passwords and access keys in an encrypted vault." } },
      { id: "libreoffice", role: { tr: "İdari yazışma, rapor, form ve hasta bilgilendirme belgeleri için.", en: "Administrative correspondence, reports, forms, and patient information documents." } },
      { id: "signal-desktop", role: { tr: "Hasta verisi içermeyen personel iletişimi için uçtan uca şifreli mesajlaşma.", en: "End-to-end encrypted messaging for staff communication that carries no patient data." } },
      { id: "okular", role: { tr: "Rapor ve PDF belgelerini görüntülemek ve not almak için.", en: "View and annotate reports and PDF documents." } },
      { id: "orthanc", role: { tr: "Tıbbi görüntüleme arşivi ve DICOM sunucusu için açık kaynak seçenek.", en: "Open-source option for medical imaging archive and DICOM server." } },
      { id: "workrave", role: { tr: "Uzun ekran başında çalışan sağlık personeli için mola ve egzersiz hatırlatıcı.", en: "Break and exercise reminders for staff working long shifts at screens." } },
      { id: "gnu-health", role: { tr: "Kişisel sağlık kayıtları ve hatırlatıcıları yönetmek için.", en: "Manage personal health records and reminders." } },
      { id: "veracrypt", role: { tr: "Taşınabilir disklerde hasta verisi içeren dosyaları şifrelemek için.", en: "Encrypt files containing patient data on removable drives." } }
    ],
    extras: [
      { id: "bitwarden", role: { tr: "Kurum içi paylaşımlı parola kasası." } },
      { id: "clamav", role: { tr: "Dosya paylaşımlarında zararlı yazılım taraması." } },
      { id: "timeshift", role: { tr: "İdari istasyonlarda hızlı geri dönüş." } }
    ],
    steps: [
      { title: { tr: "Risk ve uyum sınırını çizin", en: "Define risk and compliance boundaries" }, text: { tr: "Hangi istasyonların tıbbi cihaz olduğunu, hangi kayıtların yasal saklama kapsamında bulunduğunu ve kurumsal bilgi güvenliği politikasını belirleyin; cihaz üreticilerinin onay gerektiren alanlarını dışarıda bırakın.", en: "Identify which workstations are medical devices, which records fall under legal retention, and the institutional security policy; exclude areas that need manufacturer approval." } },
      { title: { tr: "İdari pilotla başlayın", en: "Start with an administrative pilot" }, text: { tr: "Randevu, satın alma, raporlama ve eğitim gibi hasta verisi içermeyen veya sınırlı içeren birimlerde Debian/Ubuntu masaüstü pilotu yapın.", en: "Run a Debian/Ubuntu desktop pilot in units such as scheduling, procurement, reporting, and training that hold little or no patient data." } },
      { title: { tr: "Veri sınıflandırma ve şifreleme", en: "Data classification and encryption" }, text: { tr: "Hasta verisini içeren dizinleri belirleyin; dizüstü ve taşınabilir disklerde tam disk şifreleme, paylaşımdan önce dosya şifreleme ve erişim günlüğü kullanın.", en: "Identify directories containing patient data; use full-disk encryption on laptops and removable drives, file encryption before sharing, and access logging." } },
      { title: { tr: "Kimlik ve oturum politikası", en: "Identity and session policy" }, text: { tr: "Ekran kilidi süresini kısaltın, ortak hesapları kaldırın, yetkileri en az ayrıcalık ilkesine göre gözden geçirin ve acil çıkış prosedürünü test edin.", en: "Shorten screen-lock timeouts, remove shared accounts, review permissions under least privilege, and test the emergency access procedure." } },
      { title: { tr: "İletişimi güvenli kanala taşıyın", en: "Move communication to a secure channel" }, text: { tr: "Personel mesajlaşmasını uçtan uca şifreli bir araca taşıyın; hasta verisi paylaşılan kanalları, grup üyeliklerini ve cihaz kayıp politikasını tanımlayın.", en: "Move staff messaging to an end-to-end encrypted tool; define channels that may not carry patient data, group membership, and lost-device policy." } },
      { title: { tr: "Eğitim ve geri dönüş tatbikatı", en: "Training and rollback drill" }, text: { tr: "Personele oltalama, şifreli belge ve yedekleme eğitimi verin; pilot birimde eski sisteme geri dönüş tatbikatı yapın ve destek numarasını görünür kılın.", en: "Train staff on phishing, encrypted documents, and backups; run a rollback drill in the pilot unit and make the support number visible." } }
    ],
    commands: [
      { label: { tr: "Ubuntu / Debian", en: "Ubuntu / Debian" }, cmd: "sudo apt install keepassxc libreoffice okular workrave", note: { tr: "Güvenlik, ofis ve çalışan sağlığı araçları.", en: "Security, office, and staff wellbeing tools." } },
      { label: { tr: "Flatpak", en: "Flatpak" }, cmd: "flatpak install flathub org.signal.Signal org.keepassxc.KeePassXC", note: { tr: "Şifreli mesajlaşma ve parola kasası.", en: "Encrypted messaging and password vault." } },
      { label: { tr: "Görüntüleme sunucusu", en: "Imaging server" }, cmd: "docker run -d --name orthanc -p 8042:8042 -p 4242:4242 orthancteam/orthanc", note: { tr: "DICOM arşivi için örnek konteyner kurulumu; üretim öncesi güvenlik denetimi gerekir.", en: "Sample container setup for a DICOM archive; a security review is required before production." } }
    ],
    checklist: {
      tr: ["Tıbbi cihaz sınırı belirlendi", "Hasta verisi dizinleri sınıflandırıldı", "Disk ve taşınabilir medya şifrelemesi doğrulandı", "En az ayrıcalık erişim gözden geçirildi", "Geri dönüş tatbikatı yapıldı"],
      en: ["Medical device boundary defined", "Patient data directories classified", "Disk and removable media encryption verified", "Least-privilege access reviewed", "Rollback drill completed"]
    },
    pitfalls: {
      tr: ["Tıbbi cihaz istasyonunda üretici onayı olmadan değişiklik yapmak yasal ve klinik risk doğurur.", "Hasta verisini şifresiz bulut veya mesajlaşma ile paylaşmak ciddi ihlaldir.", "Yedeklerin geri yüklenebilirliğini test etmemek kriz anında işe yaramaz."],
      en: ["Changing a medical device workstation without manufacturer approval creates legal and clinical risk.", "Sharing patient data via unencrypted cloud or messaging is a serious breach.", "Not testing backup restores leaves them useless in a crisis."]
    },
    articles: ["privacy-and-security-guide", "opsec-and-digital-privacy-guide", "linux-backup-and-data-recovery", "public-sector-open-source-migration", "windows-macos-privacy-hardening-guide"],
    categories: ["health", "privacy", "office"],
    related: ["government", "researcher", "legal"]
  },
  {
    id: "legal",
    icon: "scale",
    tone: "amber",
    group: "public",
    readMinutes: 54,
    title: { tr: "Hukuk Profesyonelleri", en: "Legal Professionals" },
    subtitle: { tr: "Gizli belge yönetimi, güvenli iletişim ve dava dosyası arşivi", en: "Confidential document management, secure communication, and case archives" },
    summary: { tr: "Avukatlar ve hukuk birimleri için şifreli müvekkil dosyaları, PDF düzenleme, güvenli e-posta ve arşiv paketi.", en: "An encrypted client file, PDF editing, secure email, and archive pack for lawyers and legal teams." },
    overview: {
      tr: [
        "Hukuk bürolarında müvekkil sırrı ve dosya bütünlüğü hem meslek etiği hem de yasal sorumluluktur. Bu nedenle geçişte dosya şifreleme, güvenli yedekleme, belge sürüm takibi, e-posta gizliliği ve uzaktan erişim kontrolü en öncelikli konulardır. Kapalı lisanslı ofis ve PDF araçlarına bağımlılık, küçük bürolar için maliyet ve tedarik riski oluşturur.",
        "Bu paket; LibreOffice ve PDF araçlarıyla dava dosyalarını düzenlemeyi, güvenli parola ve dosya kasalarıyla müvekkil belgelerini korumayı, e-posta imzalama ve şifreleme alışkanlığı kazanmayı ve yedeklerin düzenli doğrulanmasını kapsar. Mahkeme ve kurum sistemleriyle uyumluluk için önceden deneme yapılmalıdır."
      ],
      en: [
        "In law firms, client confidentiality and file integrity are both professional ethics and legal liability. During migration, file encryption, secure backups, document versioning, email privacy, and remote-access control are therefore top priorities. Dependence on closed-licence office and PDF tools creates cost and supply risk for small practices.",
        "This pack covers editing case files with LibreOffice and PDF tools, protecting client documents with secure password and file vaults, building email signing and encryption habits, and regularly verifying backups. Compatibility with court and institutional systems must be tested beforehand."
      ]
    },
    outcomes: {
      tr: ["Müvekkil dosyalarını şifreli ve erişim kontrollü tutmak", "PDF ve ofis belgelerini güvenle düzenlemek ve imzalamak", "Yedek ve arşivi yasal saklama süresine uygun yönetmek"],
      en: ["Keep client files encrypted and access-controlled", "Edit and sign PDFs and office documents securely", "Manage backups and archives in line with retention rules"]
    },
    distros: [
      { id: "ubuntu", reason: { tr: "Uzun destekli LTS, geniş uyumluluk ve kolay uzaktan destek ile küçük hukuk büroları için dengeli seçim.", en: "A balanced choice for small practices with long-supported LTS, wide compatibility, and easy remote support." } },
      { id: "debian", reason: { tr: "Kararlı paketler ve güvenlik güncellemeleriyle belge arşivi ve dosya sunucusu için güvenilir taban.", en: "A reliable base for document archives and file servers with stable packages and security updates." } },
      { id: "linux-mint", reason: { tr: "Tanıdık masaüstü, düşük bakım ihtiyacı ve kolay yazıcı/tarayıcı kurulumuyla tek kişilik bürolara uygun.", en: "Suitable for solo practices with a familiar desktop, low maintenance, and easy printer/scanner setup." } }
    ],
    apps: [
      { id: "libreoffice", role: { tr: "Dilekçe, sözleşme, sadeleştirilmiş metin ve tablo hazırlamak için ana ofis paketi.", en: "Primary office suite for petitions, contracts, redacted texts, and tables." } },
      { id: "okular", role: { tr: "Dava dosyalarını, kararları ve taranmış belgeleri görüntülemek, not almak için.", en: "View case files, decisions, and scanned documents and add notes." } },
      { id: "pdf-arranger", role: { tr: "PDF birleştirme, sayfa çıkarma, döndürme ve sıralama işlemleri için.", en: "Merge, extract, rotate, and reorder PDF pages." } },
      { id: "keepassxc", role: { tr: "Müvekkil portalları, e-imza ve e-posta parolalarını şifreli kasada tutmak için.", en: "Keep client portal, e-signature, and email passwords in an encrypted vault." } },
      { id: "thunderbird", role: { tr: "Birden fazla e-posta hesabını yönetmek, PGP şifreleme ve imza kullanmak için.", en: "Manage multiple email accounts and use PGP encryption and signing." } },
      { id: "nextcloud", role: { tr: "Büro içi dosya paylaşımı ve sürüm geçmişini kendi sunucunuzda tutmak için.", en: "Keep in-office file sharing and version history on your own server." } },
      { id: "cryptomator", role: { tr: "Bulut senkronizasyonu öncesi müvekkil dosyalarını uçtan uca şifrelemek için.", en: "Encrypt client files end to end before cloud sync." } },
      { id: "tesseract-ocr", role: { tr: "Taranmış kararları aranabilir metne dönüştürmek için.", en: "Turn scanned judgments into searchable text." } }
    ],
    extras: [
      { id: "veracrypt", role: { tr: "Harici disklerde dava arşivini şifrelemek için." } },
      { id: "gnupg", role: { tr: "Belge ve e-posta imzalama ile şifreleme için." } },
      { id: "syncthing", role: { tr: "Büro cihazları arasında şifreli olmayan yerel eşitleme yerine kontrollü dosya aktarımı için." } }
    ],
    steps: [
      { title: { tr: "Dosya ve erişim envanteri", en: "Inventory files and access" }, text: { tr: "Müvekkil dosyalarının nerede tutulduğunu, kimlerin eriştiğini, hangi belgelerin taranmış olduğunu ve yasal saklama sürelerini çıkarın; gereksiz erişimleri kapatın.", en: "Map where client files are stored, who can access them, which documents are scanned, and legal retention periods; close unnecessary access." } },
      { title: { tr: "Şifreli kasa ve yedek kurun", en: "Set up encrypted vaults and backups" }, text: { tr: "KeePassXC kasası oluşturun, dizüstü diskini şifreleyin ve 3-2-1 yedek kuralına uygun en az iki kopyayı farklı ortamlarda saklayın.", en: "Create a KeePassXC vault, encrypt laptop disks, and keep at least two copies on different media following the 3-2-1 backup rule." } },
      { title: { tr: "Belge iş akışını taşıyın", en: "Move the document workflow" }, text: { tr: "Sözleşme ve dilekçe şablonlarını LibreOffice ile açıp düzenlenebilirliği kontrol edin; PDF düzenleme, birleştirme ve OCR adımlarını test edin.", en: "Open contract and petition templates in LibreOffice and check editability; test PDF editing, merging, and OCR steps." } },
      { title: { tr: "E-posta güvenliğini güçlendirin", en: "Harden email security" }, text: { tr: "Thunderbird'de hesapları kurun, iki adımlı doğrulamayı açın ve mümkünse PGP anahtarı oluşturup imza/şifreleme ayarlarını deneyin.", en: "Configure accounts in Thunderbird, enable two-factor authentication, and if possible create a PGP key and test signing/encryption." } },
      { title: { tr: "Mahkeme ve kurum uyumluluğunu test edin", en: "Test court and institutional compatibility" }, text: { tr: "UYAP benzeri sistemlere tarayıcı erişimini, e-imza tokenını ve resmî PDF yükleme kurallarını pilot dosyada deneyin; sorun çıkan adımlar için prosedür yazın.", en: "Test browser access to court systems, the e-signature token, and official PDF upload rules on a pilot file; document procedures for any failing step." } },
      { title: { tr: "Personel eğitimi ve erişim devri", en: "Staff training and handover" }, text: { tr: "Büro personeline parola hijyeni, şüpheli ekler ve yedekten geri yükleme eğitimi verin; ayrılan personelin erişimini kaldırma prosedürünü yazılı hale getirin.", en: "Train staff on password hygiene, suspicious attachments, and restoring from backup; document the procedure for revoking access when someone leaves." } }
    ],
    commands: [
      { label: { tr: "Ubuntu / Mint", en: "Ubuntu / Mint" }, cmd: "sudo apt install libreoffice thunderbird keepassxc okular", note: { tr: "Temel büro ve güvenlik araçları.", en: "Core office and security tools." } },
      { label: { tr: "Flatpak", en: "Flatpak" }, cmd: "flatpak install flathub org.cryptomator.Cryptomator org.keepassxc.KeePassXC", note: { tr: "Bulut öncesi dosya şifreleme için Cryptomator.", en: "Cryptomator for pre-cloud file encryption." } },
      { label: { tr: "Belge dönüştürme", en: "Document conversion" }, cmd: "tesseract taranan-belge.png cikti -l tur+eng", note: { tr: "Taranmış görselden OCR metni üretir.", en: "Generates OCR text from a scanned image." } }
    ],
    checklist: {
      tr: ["Disk şifreleme açıldı", "Parola kasası ve yedek oluşturuldu", "Şablonlar ve PDF akışı test edildi", "E-posta iki adımlı doğrulama açıldı", "E-imza ve resmî sistem erişimi doğrulandı"],
      en: ["Disk encryption enabled", "Password vault and backup created", "Templates and PDF workflow tested", "Email two-factor authentication enabled", "E-signature and official system access verified"]
    },
    pitfalls: {
      tr: ["Müvekkil dosyalarını parolasız harici diskte taşımak meslek sırrını riske atar.", "Yedeklerin şifrelenmemesi kayıp durumunda ikinci bir ihlal yaratır.", "Resmî sistemlerin tarayıcı gereksinimlerini önceden test etmemek son teslim gününde sorun çıkarır."],
      en: ["Carrying client files on an unencrypted external drive risks confidentiality.", "Unencrypted backups create a second breach if the drive is lost.", "Not testing official systems' browser requirements causes problems on filing day."]
    },
    articles: ["privacy-and-security-guide", "opsec-and-digital-privacy-guide", "microsoft-office-to-libreoffice-migration", "linux-backup-and-data-recovery", "public-sector-open-source-migration"],
    categories: ["office", "privacy", "system"],
    related: ["government", "finance", "office"]
  }
]);
