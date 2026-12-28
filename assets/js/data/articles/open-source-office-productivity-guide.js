window.LP = window.LP || {};

(function () {
  "use strict";


  function L(tr, en) {
    return { tr: tr, en: en };
  }

  function p(tr, en) {
    return { type: "p", text: L(tr, en) };
  }

  function checklist(items) {
    return {
      type: "checklist",
      items: items.map(function (item) {
        return L(item[0], item[1]);
      })
    };
  }

  function bulletList(items) {
    return {
      type: "list",
      items: items.map(function (item) {
        return L(item[0], item[1]);
      })
    };
  }

  function steps(items) {
    return {
      type: "steps",
      items: items.map(function (item) {
        return L(item[0], item[1]);
      })
    };
  }

  function code(labelTr, labelEn, text, noteTr, noteEn) {
    return {
      type: "code",
      label: L(labelTr, labelEn),
      text: text,
      note: L(noteTr || "", noteEn || "")
    };
  }

  function callout(tone, titleTr, titleEn, textTr, textEn) {
    return {
      type: "callout",
      tone: tone,
      title: L(titleTr, titleEn),
      text: L(textTr, textEn)
    };
  }

  function table(headersTr, headersEn, rowsTr, rowsEn) {
    return {
      type: "table",
      headers: L(headersTr, headersEn),
      rows: L(rowsTr, rowsEn)
    };
  }

  function ext(href, label, textTr, textEn) {
    return {
      href: href,
      external: true,
      label: label,
      text: L(textTr, textEn)
    };
  }

  function pageLink(page, id, labelTr, labelEn, textTr, textEn) {
    var item = { page: page, label: L(labelTr, labelEn), text: L(textTr, textEn) };
    if (id) item.id = id;
    return item;
  }

  function links(titleTr, titleEn, items) {
    var block = { type: "links", items: items };
    if (titleTr || titleEn) block.title = L(titleTr, titleEn);
    return block;
  }

  function videos(titleTr, titleEn, textTr, textEn, items) {
    var block = { type: "videos", items: items };
    if (titleTr || titleEn) block.title = L(titleTr, titleEn);
    if (textTr || textEn) block.text = L(textTr, textEn);
    return block;
  }

  function video(id, titleTr, titleEn, sourceTr, sourceEn, descTr, descEn) {
    return {
      id: id,
      url: "https://www.youtube.com/watch?v=" + id,
      title: L(titleTr, titleEn),
      source: L(sourceTr, sourceEn),
      description: L(descTr, descEn)
    };
  }

  function section(id, icon, titleTr, titleEn, blocks) {
    return {
      id: id,
      icon: icon,
      title: L(titleTr, titleEn),
      blocks: blocks
    };
  }

  var guideOfficeProductivity = {
    id: "open-source-office-productivity-guide",
    category: "office-public",
    order: 33,
    icon: "briefcase",
    tone: "amber",
    published: "2026-12-27",
    updated: "2026-12-27",
    readingTime: 19,
    level: L("Başlangıç", "Beginner"),
    title: L(
      "Ofis ve Üretkenlikte Açık Kaynak: Ücretsiz ve Güvenli Araçlarla Çalışmak",
      "Open Source for Office and Productivity: Getting Work Done with Free and Secure Tools"
    ),
    summary: L(
      "Belge, tablo, sunum, PDF, not, e-posta, takvim ve bulut senkronizasyonu için açık kaynaklı araçlarla tanışın; Microsoft/Google dosyalarıyla uyumluluk, kurulum, güvenlik, yedekleme ve gerçek iş akışlarıyla 19 dakikada kolay bir başlangıç.",
      "Meet open-source tools for documents, spreadsheets, presentations, PDFs, notes, email, calendars and cloud sync; compatibility with Microsoft/Google files, installation, security, backup and real workflows in an easy 19-minute introduction."
    ),
    highlights: L(
      [
        "LibreOffice ve OnlyOffice: Writer, Calc, Impress ve PDF araçları",
        "DOCX/XLSX/PPTX uyumluluğu, yazı tipleri ve ortak düzenleme",
        "Joplin, Thunderbird, Nextcloud, CryptPad ve diğer günlük araçlar",
        "Güvenlik, yedekleme, lisans uyumu ve geçiş kontrol listesi"
      ],
      [
        "LibreOffice and OnlyOffice: Writer, Calc, Impress and PDF tools",
        "DOCX/XLSX/PPTX compatibility, fonts and real-time collaboration",
        "Joplin, Thunderbird, Nextcloud, CryptPad and other daily tools",
        "Security, backup, licence compliance and a migration checklist"
      ]
    ),
    tags: L(
      ["LibreOffice", "OnlyOffice", "Açık kaynak", "Ofis", "Üretkenlik", "PDF", "Joplin", "Thunderbird"],
      ["LibreOffice", "OnlyOffice", "Open source", "Office", "Productivity", "PDF", "Joplin", "Thunderbird"]
    ),
    sections: [
      section(
        "why",
        "circle-help",
        "Neden açık kaynak ofis ve üretkenlik araçları?",
        "Why open-source office and productivity tools?",
        [
          p(
            `Günlük işlerin çoğu birkaç temel araçla yapılır: belge yazmak, hesap tablosu tutmak, sunum hazırlamak, PDF okumak/düzenlemek, not almak, e-posta ve takvim yönetmek, dosyaları yedeklemek. Bu araçların açık kaynaklı alternatifleri uzun zamandır olgun; ücretsizdir, kaynak kodu denetlenebilir, dosyalarınız çoğunlukla kendi cihazınızda kalır ve abonelik baskısı olmadan çalışır.`,
            `Most daily work uses a handful of core tools: writing documents, keeping spreadsheets, making presentations, reading or editing PDFs, taking notes, managing email and calendars, and backing up files. Open-source alternatives for these tools have long been mature: they are free, their source code is auditable, your files usually stay on your own device, and they work without subscription pressure.`
          ),
          p(
            `Açık kaynak her iş için tek bir “mucize uygulama” değildir. Bazen bir iş akışı için iki aracı birleştirmek gerekir; bazen Microsoft Office'e özgü bir makro veya eklenti doğrudan çalışmaz. Bu rehber kolay seviyede başlar: önce günlük ihtiyaçların çoğunu karşılayan güvenilir araçları, sonra uyumluluk ve güvenlik ipuçlarını anlatır. Amaç sizi bir gecede her şeyi değiştirmeye zorlamak değil, bilinçli ve kontrollü bir geçiş yapmanızı sağlamaktır.`,
            `Open source is not one magic app for every job. Sometimes a workflow needs two tools combined; sometimes a Microsoft Office-specific macro or add-in will not work directly. This guide starts at an easy level: first reliable tools that cover most daily needs, then compatibility and security tips. The goal is not to force you to change everything overnight but to help you migrate deliberately and safely.`
          ),
          links("Siteden ilgili rehberler", "Related guides on the site", [
            pageLink(
              "article",
              "microsoft-office-to-libreoffice-migration",
              "Microsoft Office'ten LibreOffice'e geçiş",
              "Migrating from Microsoft Office to LibreOffice",
              "Dosya uyumluluğu, menü karşılıkları ve kurumsal geçiş için daha ayrıntılı rehber.",
              "A more detailed guide to file compatibility, menu equivalents and organisational migration."
            ),
            pageLink(
              "article",
              "public-sector-open-source-migration",
              "Kamu kurumlarında açık kaynağa geçiş",
              "Open-source migration in public institutions",
              "Kurumsal planlama, eğitim ve maliyet değerlendirmesi.",
              "Organisational planning, training and cost assessment."
            ),
            pageLink(
              "category",
              "office",
              "Ofis kategorisindeki uygulamalar",
              "Apps in the Office category",
              "Sitedeki açık kaynak ofis ve üretkenlik uygulamalarının tam listesi.",
              "The full list of open-source office and productivity apps on the site."
            )
          ])
        ]
      ),
      section(
        "getting-started",
        "briefcase",
        "İhtiyaca göre başlangıç seti",
        "A starter stack by need",
        [
          p(
            `Her aracı tek tek öğrenmek yerine önce ihtiyacınızı tanımlayın. Aşağıdaki tablo, en sık ihtiyaç duyulan görevler için önerilen açık kaynak araçları ve hangi durumda alternatif düşünmeniz gerektiğini özetler. Bir ihtiyaç için listeden birini seçin, bir hafta deneyin; alışkanlık kazanmadan üç uygulamayı birlikte kurmayın.`,
            `Instead of learning tools one by one, define your need first. The table below summarises recommended open-source tools for the most common tasks and when to consider an alternative. Pick one tool per need, try it for a week, and do not install three apps before building a habit with one.`
          ),
          table(
            ["İhtiyaç", "Öneri", "Alternatif / not"],
            ["Need", "Recommendation", "Alternative / note"],
            [
              ["Belge yazma", "LibreOffice Writer", "OnlyOffice Desktop Editors, AbiWord (basit belgeler)"],
              ["Hesap tablosu", "LibreOffice Calc", "OnlyOffice, Gnumeric; karmaşık Excel makroları uyumluluğu sınırlı olabilir"],
              ["Sunum", "LibreOffice Impress", "OnlyOffice; animasyon ve yazı tipi uyumluluğunu test edin"],
              ["PDF birleştirme/bölme/sıkıştırma", "LibreOffice Draw, Stirling PDF", "Okuma için Okular veya Evince; tarama için OCRmyPDF/Tesseract"],
              ["Not ve bilgi tabanı", "Joplin, Logseq", "Zettlr, Standard Notes, Trilium; Markdown ile dışa aktarım kolaydır"],
              ["E-posta ve takvim", "Thunderbird", "Betterbird; Nextcloud Calendar/Contacts ile senkronizasyon"],
              ["Dosya senkronizasyonu ve bulut", "Nextcloud (kendi sunucunuz veya sağlayıcı)", "Syncthing ile cihazlar arası eşitleme"],
              ["Çevrimiçi ortak belge", "CryptPad", "OnlyOffice + Nextcloud veya Collabora Online gibi kendi sunucunuzda çalışan seçenekler"],
              ["Görev takibi", "Super Productivity", "Taskwarrior veya Nextcloud Tasks"],
              ["Şifre yöneticisi", "KeePassXC veya Bitwarden/Vaultwarden", "Açık kaynak istemciler; acil durum kitini yedekleyin"]
            ],
            [
              ["Document writing", "LibreOffice Writer", "OnlyOffice Desktop Editors, AbiWord (simple documents)"],
              ["Spreadsheets", "LibreOffice Calc", "OnlyOffice, Gnumeric; complex Excel macros may have limited compatibility"],
              ["Presentations", "LibreOffice Impress", "OnlyOffice; test animations and font compatibility"],
              ["PDF merge/split/compress", "LibreOffice Draw, Stirling PDF", "Okular or Evince for reading; OCRmyPDF/Tesseract for scanning"],
              ["Notes and knowledge base", "Joplin, Logseq", "Zettlr, Standard Notes, Trilium; Markdown makes export easy"],
              ["Email and calendar", "Thunderbird", "Betterbird; sync with Nextcloud Calendar/Contacts"],
              ["File sync and cloud", "Nextcloud (your own server or a provider)", "Syncthing for device-to-device sync"],
              ["Online collaborative docs", "CryptPad", "Self-hosted options such as OnlyOffice + Nextcloud or Collabora Online"],
              ["Task tracking", "Super Productivity", "Taskwarrior or Nextcloud Tasks"],
              ["Password manager", "KeePassXC or Bitwarden/Vaultwarden", "Open-source clients; back up your emergency kit"]
            ]
          ),
          callout(
            "tip",
            "Tek araçla başlayın",
            "Start with one tool",
            `Geçişi kolaylaştırmanın yolu aynı anda on uygulama kurmak değil, en sık kullandığınız işten başlamaktır. Örneğin yalnızca metin yazıyorsanız LibreOffice Writer ile başlayın; e-posta sizin için kritikse önce Thunderbird'ü kurup hesap ayarlarını doğrulayın.`,
            `The way to make migration easy is not installing ten apps at once but starting with your most frequent task. If you only write text, start with LibreOffice Writer; if email is critical, install Thunderbird first and verify your account settings.`
          )
        ]
      ),
      section(
        "libreoffice",
        "file-text",
        "LibreOffice: altı bileşenli özgür ofis paketi",
        "LibreOffice: a free office suite with six components",
        [
          p(
            `LibreOffice, The Document Foundation tarafından geliştirilen açık kaynaklı bir ofis paketidir; Writer (kelime işlemci), Calc (hesap tablosu), Impress (sunum), Draw (çizim ve PDF), Base (veritabanı) ve Math (formül) bileşenlerini içerir. Windows, macOS, Linux ve web tarayıcıları (Collabora Online üzerinden) için sürümleri vardır. Varsayılan açık belge biçimi ODF'dir (.odt, .ods, .odp); istenirse Microsoft biçimlerine (.docx, .xlsx, .pptx) de kaydedilebilir.`,
            `LibreOffice is an open-source office suite developed by The Document Foundation; it includes Writer (word processor), Calc (spreadsheet), Impress (presentations), Draw (drawing and PDF), Base (database) and Math (formulas). Versions exist for Windows, macOS, Linux and web browsers (through Collabora Online). Its default open document format is ODF (.odt, .ods, .odp); it can also save to Microsoft formats (.docx, .xlsx, .pptx).`
          ),
          steps([
            [`Dosyayı açın, içeriği düzenleyin ve ilk kaydı yerel diske yapın; bulut senkronizasyonu kullanıyorsanız sürüm çakışmasına dikkat edin.`, `Open the file, edit it and save the first copy locally; if you use cloud sync, watch for version conflicts.`],
            [`Biçimlendirmeyi yazı tipi, sayfa düzeni, tablo ve başlık stilleriyle denetleyin; karmaşık şablonları PDF olarak paylaşın.`, `Check formatting with fonts, page layout, tables and heading styles; share complex layouts as PDF.`],
            [`Dışa aktarma için Dosya > Farklı Kaydet ile .docx/.xlsx/.pptx seçin veya PDF olarak dışa aktarın; orijinali ODF olarak saklayın.`, `To export choose File > Save As with .docx/.xlsx/.pptx or export to PDF; keep the original as ODF.`],
            [`Belgeyi başka biriyle paylaşmadan önce yazı tiplerini gömebiliyorsanız gömün, değilse PDF/A veya yazı tipi güvenli bir sürüm gönderin.`, `Before sharing, embed fonts if possible; otherwise send PDF/A or a font-safe version.`],
            [`Değişiklikleri sürüm kontrolü veya tarihli dosya adlarıyla saklayın; “final”, “final2” gibi adlandırmalardan kaçının.`, `Keep changes in version control or dated file names; avoid names like "final", "final2".`]
          ]),
          table(
            ["Microsoft Office", "LibreOffice karşılığı", "Not"],
            ["Microsoft Office", "LibreOffice equivalent", "Note"],
            [
              ["Word", "Writer", ".docx açılır; karmaşık sayfa düzeni ve alan kodları farklı görünebilir"],
              ["Excel", "Calc", ".xlsx açılır; pivot, gelişmiş formüller ve VBA makroları sınırlı olabilir"],
              ["PowerPoint", "Impress", ".pptx açılır; yazı tipleri, animasyonlar ve SmartArt dönüşümü değişebilir"],
              ["Publisher", "Draw", "Sayfa düzeni ve vektör çizim için kullanılabilir"],
              ["Access", "Base", "Karmaşık Access veritabanları için tam uyumluluk beklemeyin"],
              ["OneNote", "Joplin / Logseq", "Not alma yaklaşımı farklıdır; Markdown ile dışa aktarma mümkündür"],
              ["Outlook", "Thunderbird", "Takvim ve kişiler CalDAV/CardDAV veya Nextcloud ile eşitlenir"],
              ["Teams", "Jitsi Meet / Element", "Kurumsal toplantılar için tarayıcı tabanlı Jitsi veya kendi sunucunuz"]
            ],
            [
              ["Word", "Writer", ".docx opens; complex page layouts and field codes may differ"],
              ["Excel", "Calc", ".xlsx opens; pivot tables, advanced formulas and VBA macros may be limited"],
              ["PowerPoint", "Impress", ".pptx opens; fonts, animations and SmartArt conversion may change"],
              ["Publisher", "Draw", "Usable for page layout and vector drawing"],
              ["Access", "Base", "Do not expect full compatibility with complex Access databases"],
              ["OneNote", "Joplin / Logseq", "Note-taking approach differs; Markdown export is possible"],
              ["Outlook", "Thunderbird", "Calendar and contacts sync over CalDAV/CardDAV or Nextcloud"],
              ["Teams", "Jitsi Meet / Element", "Browser-based Jitsi or your own server for meetings"]
            ]
          ),
          links("Sitede ilgili uygulamalar ve rehber", "Related apps and guide on the site", [
            pageLink("app", "libreoffice", "LibreOffice uygulama sayfası", "LibreOffice app page", "Kurulum komutları, lisans bilgisi ve alternatifler.", "Install commands, licence details and alternatives."),
            pageLink("app", "onlyoffice", "OnlyOffice Desktop Editors", "OnlyOffice Desktop Editors", "Microsoft biçimlerine yakın arayüz arayanlar için.", "For those wanting an interface closer to Microsoft formats."),
            pageLink("app", "stirling-pdf", "Stirling PDF", "Stirling PDF", "PDF birleştirme, bölme, sıkıştırma ve dönüştürme.", "PDF merge, split, compress and convert."),
            pageLink("mobileapp", "net-cozic-joplin", "Joplin mobil uygulaması", "Joplin mobile app", "Notlarınızı telefon ve bilgisayar arasında şifreli eşitleyin.", "Sync notes between phone and computer with encryption.")
          ])
        ]
      ),
      section(
        "compatibility",
        "layers",
        "Dosya uyumluluğu, yazı tipleri ve ortak çalışma",
        "File compatibility, fonts and collaboration",
        [
          p(
            `Açık kaynak ofis araçlarının en sık şikâyet aldığı konu, Microsoft dosyalarının birebir aynı görünmemesidir. Bu çoğu zaman içeriğin kaybolması değil, yazı tipi değişimi, sayfa kenar boşluğu, satır sonu veya animasyon farkıdır. Önemli belgeleri paylaşmadan önce hem LibreOffice hem de hedef uygulamada kontrol edin; kritik sunumları PDF olarak da saklayın. Kurumsal belgelerde ODF ana kopya, DOCX/PDF ise paylaşım kopyası olarak tutulabilir.`,
            `The most common complaint about open-source office tools is that Microsoft files do not look exactly the same. Usually content is not lost; fonts, margins, line breaks or animations differ. Check important documents in both LibreOffice and the target application before sharing, and keep critical presentations as PDF too. In organisational documents, keep ODF as the master and DOCX/PDF as sharing copies.`
          ),
          bulletList([
            [`Yazı tipleri: Microsoft yazı tipleri yerine Liberation, DejaVu, Carlito ve Caladea gibi metrik uyumlu açık yazı tipleri kullanın.`, `Fonts: use metric-compatible open fonts such as Liberation, DejaVu, Carlito and Caladea instead of Microsoft fonts.`],
            [`PDF/A: uzun süreli arşiv ve yazı tipi sorunu olmadan paylaşım için PDF/A dışa aktarımını tercih edin.`, `PDF/A: prefer PDF/A export for long-term archiving and sharing without font issues.`],
            [`İzlenen değişiklikler: Writer ve Calc değişiklikleri izleyebilir; ancak karmaşık Word izleme verileri kaybolabilir, önemli geri bildirimleri ayrıca not edin.`, `Track changes: Writer and Calc can track changes; complex Word tracking data may be lost, so record important feedback separately.`],
            [`Ortak düzenleme: CryptPad tarayıcıda uçtan uca şifreli ortak çalışma sunar; kendi sunucunuzda OnlyOffice/Collabora + Nextcloud kurmak daha fazla kontrol verir.`, `Real-time collaboration: CryptPad offers end-to-end encrypted collaboration in the browser; self-hosting OnlyOffice/Collabora + Nextcloud gives more control.`],
            [`Makrolar ve eklentiler: LibreOffice Basic/JavaScript makroları vardır; VBA uyumluluğu sınırlıdır, güvenilmeyen belgelerde makroları kapatın.`, `Macros and add-ins: LibreOffice has Basic/JavaScript macros; VBA compatibility is limited, so disable macros in untrusted documents.`],
            [`Büyük dosyalar: çok büyük elektronik tablolarda Calc yavaşlayabilir; veriyi veritabanına veya CSV'ye bölmeyi düşünün.`, `Large files: Calc can slow down on very large spreadsheets; consider splitting data into a database or CSV.`]
          ]),
          callout(
            "warn",
            "Dosya kaybına karşı sürüm ve yedek",
            "Versioning and backup against data loss",
            `Bir belgeyi yalnızca bulut senkronizasyonuna güvenerek saklamayın. 3-2-1 kuralına uygun olarak en az iki yerel kopya ve bir farklı konumda yedek tutun; şifreli yedekler için parola kasası ve kurtarma kodlarınızı ayrı saklayın.`,
            `Do not store a document relying only on cloud sync. Follow the 3-2-1 rule with at least two local copies and one backup in a different location; keep password-manager recovery codes separately for encrypted backups.`
          )
        ]
      ),
      section(
        "notes-email",
        "message-square",
        "Notlar, e-posta, takvim ve bulut: günlük iş akışı",
        "Notes, email, calendar and cloud: daily workflow",
        [
          p(
            `Üretkenlik yalnızca belge yazmak değildir; bilgiyi bulmak, planlamak ve güvenle paylaşmak da iştir. Notlarınızı Markdown gibi taşınabilir bir biçimde tutmak, bir uygulamadan diğerine geçmeyi kolaylaştırır. E-posta hesabınızı Thunderbird'de IMAP ile yapılandırırsanız iletiler sunucuda kalır ve farklı cihazlardan erişebilirsiniz. Takvim ve kişiler için CalDAV/CardDAV destekli bir sağlayıcı veya kendi Nextcloud sunucunuz kullanılabilir.`,
            `Productivity is not only writing documents; finding, planning and safely sharing information is work too. Keeping notes in a portable format such as Markdown makes moving between apps easier. Configure your email in Thunderbird over IMAP and messages remain on the server and stay accessible from multiple devices. For calendar and contacts use a CalDAV/CardDAV provider or your own Nextcloud server.`
          ),
          table(
            ["Araç", "Ne için?", "İpucu"],
            ["Tool", "What for?", "Tip"],
            [
              ["Joplin", "Not, yapılacaklar, web kırpma, şifreli senkronizasyon", "Uçtan uca şifreleme anahtarını ve veritabanı yedeğini saklayın"],
              ["Logseq", "Bağlantılı notlar ve günlük planlama (yerel Markdown)", "Grafik dosyalarınızı düzenli arşivleyin; bulut senkronizasyonunda çakışmaya dikkat"],
              ["Super Productivity", "Görev, zaman takibi, Pomodoro", "Yerel veri + yedek; iş araçları entegrasyonlarını yalnızca gerekirse açın"],
              ["Thunderbird", "E-posta, takvim, kişiler, RSS", "IMAP kullanın, 2FA açın, eklentileri resmi kaynaktan kurun"],
              ["Nextcloud", "Dosya, takvim, kişiler, görevler, ortak çalışma", "Kendi sunucunuzda HTTPS, düzenli yedek ve güncelleme şart"],
              ["CryptPad", "Tarayıcıda şifreli belge ve anket", "Parola paylaşımını güvenli kanaldan yapın; yönetici hesabı gerekmez"]
            ],
            [
              ["Joplin", "Notes, to-dos, web clipping, encrypted sync", "Keep the end-to-end encryption key and a database backup"],
              ["Logseq", "Linked notes and daily planning (local Markdown)", "Archive graph files regularly; watch sync conflicts"],
              ["Super Productivity", "Tasks, time tracking, Pomodoro", "Local data + backup; enable work integrations only if needed"],
              ["Thunderbird", "Email, calendar, contacts, RSS", "Use IMAP, enable 2FA, install add-ons only from official sources"],
              ["Nextcloud", "Files, calendar, contacts, tasks, collaboration", "Self-hosting requires HTTPS, regular backups and updates"],
              ["CryptPad", "Encrypted documents and polls in the browser", "Share passwords over a secure channel; no admin account needed"]
            ]
          ),
          code(
            "Linux'ta ofis ve üretkenlik araçlarını kurma",
            "Installing office and productivity tools on Linux",
            `# Debian / Ubuntu / Linux Mint
sudo apt update
sudo apt install libreoffice libreoffice-l10n-tr thunderbird joplin keepassxc

# Fedora
sudo dnf install libreoffice libreoffice-langpack-tr thunderbird keepassxc

# Arch Linux
sudo pacman -S libreoffice-fresh thunderbird keepassxc

# Flatpak alternatives (sandboxed, easy to remove)
flatpak install flathub org.libreoffice.LibreOffice
flatpak install flathub net.cozic.joplin_desktop
flatpak install flathub org.mozilla.Thunderbird
flatpak install flathub org.keepassxc.KeePassXC

# OnlyOffice Desktop Editors from Flathub
flatpak install flathub org.onlyoffice.desktopeditors

# Verify versions and remove an app cleanly
flatpak list --app | grep -Ei "libreoffice|joplin|thunderbird|onlyoffice"
flatpak uninstall org.onlyoffice.desktopeditors`,
            `Paket adları dağıtıma ve sürüme göre değişebilir. Flatpak sürümleri sistemden daha bağımsız çalışır ve kaldırması kolaydır; ancak dosya erişim izinlerini Flatseal ile kontrol etmek iyi bir alışkanlıktır.`,
            `Package names vary by distribution and release. Flatpak builds are more isolated from the system and easy to remove, but reviewing file-access permissions with Flatseal is a good habit.`
          )
        ]
      ),
      section(
        "security",
        "lock",
        "Güvenlik, gizlilik ve lisans uyumu",
        "Security, privacy and licence compliance",
        [
          p(
            `Açık kaynak “otomatik olarak güvenli” demek değildir; kaynak kodu denetlenebilir demektir. Güvenlik yine sizin alışkanlıklarınıza bağlıdır: güncellemeleri zamanında yükleyin, güvenilmeyen belgelerde makroları kapatın, e-posta eklerini açmadan önce doğrulayın, güçlü ve benzersiz parolalar kullanın, iki adımlı doğrulamayı açın ve önemli verileri şifreli yedekleyin. Kurumsal ortamda lisans uyumluluğu için her açık kaynak bileşenin lisansını (GPL, LGPL, MIT, Apache 2.0, MPL gibi) belgeleyin.`,
            `Open source does not mean “automatically secure”; it means the source can be audited. Security still depends on your habits: install updates in time, disable macros in untrusted documents, verify email attachments before opening, use strong unique passwords, enable two-factor authentication and back up important data encrypted. In organisations, document the licence of every open-source component (GPL, LGPL, MIT, Apache 2.0, MPL and so on) for compliance.`
          ),
          checklist([
            [`İşletim sistemi ve uygulamalar güncel; otomatik güvenlik güncellemeleri açık.`, `The operating system and apps are up to date; automatic security updates are enabled.`],
            [`Belge makroları varsayılan olarak kapalı; yalnızca güvendiğiniz kaynaktan gelen belgelerde açılıyor.`, `Document macros are off by default and enabled only for documents from trusted sources.`],
            [`E-posta ve bulut hesabında iki adımlı doğrulama açık; kurtarma kodları çevrimdışı saklanıyor.`, `Two-factor authentication is on for email and cloud accounts; recovery codes are stored offline.`],
            [`Yedekler şifreli ve en az iki farklı konumda; geri yükleme denenmiş.`, `Backups are encrypted and in at least two locations; restore has been tested.`],
            [`Paylaşılan belgelerde kişisel/ticari veri kontrol edildi; PDF'lerde meta veriler temizlendi.`, `Shared documents were checked for personal/confidential data; PDF metadata was cleaned.`],
            [`Kullanılan açık kaynak lisanslar listelendi; uygulama dağıtımı yapılıyorsa yükümlülükler incelendi.`, `Used open-source licences are listed; if you distribute software, obligations were reviewed.`]
          ]),
          callout(
            "warn",
            "Ücretsiz çevrimiçi dönüştürücülere dikkat",
            "Be careful with free online converters",
            `Gizli sözleşmeleri, kimlik belgelerini veya müşteri verilerini tanımadığınız çevrimiçi PDF/dönüştürme sitelerine yüklemeyin. Mümkünse dönüştürmeyi yerelde LibreOffice, Stirling PDF veya açık kaynak araçlarla yapın.`,
            `Do not upload confidential contracts, identity documents or customer data to unknown online PDF/conversion sites. Where possible convert locally with LibreOffice, Stirling PDF or open-source tools.`
          )
        ]
      ),
      section(
        "workflow",
        "checklist",
        "Örnek iş akışları ve 7 günlük geçiş planı",
        "Sample workflows and a 7-day migration plan",
        [
          p(
            `Geçişi küçük ve ölçülebilir adımlara bölmek başarı şansını artırır. Aşağıdaki plan bir öğrenci, ofis çalışanı veya serbest çalışan için uyarlanabilir. Her gün yeni bir araç denemek yerine bir işi baştan sona tamamlayın; sorun çıkarsa hangi adımda çıktığını not edin.`,
            `Breaking migration into small, measurable steps increases success. The plan below can be adapted for a student, office worker or freelancer. Instead of trying a new tool every day, complete one task end to end; if something fails, note where it failed.`
          ),
          steps([
            [`1. gün: Mevcut dosyalarınızı ve aboneliklerinizi listeleyin; hangi biçimleri gerçekten kullanıyorsunuz?`, `Day 1: List your current files and subscriptions; which formats do you actually use?`],
            [`2. gün: LibreOffice veya OnlyOffice kurun; bir belge, bir tablo ve bir sunumu açıp düzenleyin.`, `Day 2: Install LibreOffice or OnlyOffice; open and edit one document, one spreadsheet and one presentation.`],
            [`3. gün: PDF ve yazı tipi uyumluluğunu test edin; kritik dosyaları PDF olarak dışa aktarın.`, `Day 3: Test PDF and font compatibility; export critical files as PDF.`],
            [`4. gün: Thunderbird'e e-posta hesabınızı IMAP ile ekleyin; takvim ve kişileri içe aktarın.`, `Day 4: Add your email account to Thunderbird over IMAP; import calendar and contacts.`],
            [`5. gün: Notlarınızı Joplin/Logseq'e aktarın; Markdown dışa aktarımını ve yedeği deneyin.`, `Day 5: Import notes into Joplin/Logseq; test Markdown export and backup.`],
            [`6. gün: Dosya senkronizasyonu için Nextcloud veya Syncthing kurun; paylaşım ve izinleri test edin.`, `Day 6: Set up Nextcloud or Syncthing for file sync; test sharing and permissions.`],
            [`7. gün: Eski araçları hemen silmeyin; iki hafta boyunca yedek olarak tutun ve geri bildirim notlarınızı gözden geçirin.`, `Day 7: Do not delete the old tools yet; keep them as backup for two weeks and review your feedback notes.`]
          ]),
          table(
            ["Senaryo", "Önerilen araçlar", "Dikkat"],
            ["Scenario", "Suggested tools", "Watch out"],
            [
              ["Öğrenci: ödev, not, kaynakça", "LibreOffice, Joplin, Zotero, Nextcloud", "Kaynakça biçimlerini ve üniversite şablonlarını test edin"],
              ["Ofis: sözleşme, rapor, tablo", "LibreOffice/OnlyOffice, Thunderbird, Stirling PDF", "Kurumsal şablon ve e-imza uyumluluğunu önceden doğrulayın"],
              ["Serbest çalışan: teklif, fatura, müşteri", "LibreOffice Calc, Super Productivity, CryptPad", "Müşteri verilerini şifreli saklayın; yedek ve erişim kontrolü"],
              ["Aile: ortak takvim ve dosya", "Nextcloud, Joplin, Jitsi Meet", "Sunucu güncellemesi ve yedek sorumluluğu sizde"],
              ["Kamu/kurum: belge yönetimi", "LibreOffice, Nextcloud/Collabora, OpenProject", "KVKK/GDPR, lisans envanteri ve kullanıcı eğitimi"]
            ],
            [
              ["Student: assignments, notes, references", "LibreOffice, Joplin, Zotero, Nextcloud", "Test citation styles and university templates"],
              ["Office: contracts, reports, spreadsheets", "LibreOffice/OnlyOffice, Thunderbird, Stirling PDF", "Verify corporate templates and e-signature compatibility first"],
              ["Freelancer: proposals, invoices, clients", "LibreOffice Calc, Super Productivity, CryptPad", "Store client data encrypted; backup and access control"],
              ["Family: shared calendar and files", "Nextcloud, Joplin, Jitsi Meet", "You own server updates and backups"],
              ["Public sector: document management", "LibreOffice, Nextcloud/Collabora, OpenProject", "Privacy law, licence inventory and user training"]
            ]
          )
        ]
      ),
      section(
        "video-resources",
        "clapperboard",
        "Videolu kaynaklar ve rehberler",
        "Video sources and guides",
        [
          p(
            `Aşağıdaki iki ana video konuyu iki farklı açıdan özetler: ilki İngilizce olarak Microsoft 365 yerine kullanılabilecek açık kaynak araçları tek tek gösterir; ikincisi Türkçe olarak Microsoft Office alternatiflerini (LibreOffice ve OnlyOffice) karşılaştırır. Ek videolarda İngilizce olarak Joplin not uygulamasının yerel/şifreli çalışma mantığı, Türkçe olarak ise LibreOffice Writer'ın temel kullanımı anlatılır.`,
            `The two main videos summarise the topic from two angles: the first shows open-source replacements for Microsoft 365 one by one in English; the second compares Microsoft Office alternatives (LibreOffice and OnlyOffice) in Turkish. The extras cover Joplin's local/encrypted note-taking model in English and basic LibreOffice Writer use in Turkish.`
          ),
          videos("", "", "", "", [
            video(
              "0ejfUUCevMg",
              "Replace Microsoft 365 for Free: The Best Open-Source App for Every Job (2026)",
              "Replace Microsoft 365 for Free: The Best Open-Source App for Every Job (2026)",
              "GeekyGoo (İngilizce)",
              "GeekyGoo (English)",
              "LibreOffice/OnlyOffice, Thunderbird, Nextcloud, Joplin, Jitsi Meet ve diğer açık kaynak araçları Microsoft 365 karşılıklarıyla karşılaştırır.",
              "Compares LibreOffice/OnlyOffice, Thunderbird, Nextcloud, Joplin, Jitsi Meet and other open-source tools with their Microsoft 365 equivalents."
            ),
            video(
              "auB3wNvKhh0",
              "Microsoft Ofis Alternatifleri",
              "Microsoft Ofis Alternatifleri",
              "Yusuf İpek (Türkçe)",
              "Yusuf İpek (Turkish)",
              "LibreOffice ve OnlyOffice'in temel özelliklerini, Microsoft dosyalarıyla uyumluluğunu ve kullanım deneyimini anlatır.",
              "Discusses the basic features, Microsoft file compatibility and user experience of LibreOffice and OnlyOffice."
            )
          ]),
          videos(
            "Ek videolar",
            "Extra videos",
            `İki ek kaynak: Joplin'in açık kaynak, yerel öncelikli ve şifreli senkronizasyon yaklaşımını İngilizce anlatan uzun bir inceleme ve LibreOffice Writer'ın temel kullanımını Türkçe gösteren bir eğitim videosu.`,
            `Two extras: a longer English review of Joplin's open-source, local-first and encrypted-sync approach, and a Turkish tutorial showing basic LibreOffice Writer use.`,
            [
              video(
                "jyzcDIudczA",
                "Joplin Notes: Open Source Notes Without Lock-In",
                "Joplin Notes: Open Source Notes Without Lock-In",
                "Lawrence Systems (İngilizce)",
                "Lawrence Systems (English)",
                "Joplin'in özelliklerini, Markdown yapısını, senkronizasyon seçeneklerini ve kendi sunucunuzda barındırma yaklaşımını gösterir.",
                "Demonstrates Joplin's features, Markdown structure, sync options and self-hosting approach."
              ),
              video(
                "znrO0QUbuk0",
                "LibreOffice Writer Online Eğitim : 1 : Kelime İşlemci - 1",
                "LibreOffice Writer Online Eğitim : 1 : Kelime İşlemci - 1",
                "Şenol ALDIBAŞ (Türkçe)",
                "Şenol ALDIBAŞ (Turkish)",
                "LibreOffice bileşenlerini tanıtır ve Writer'da temel belge işlemlerini Türkçe olarak anlatır.",
                "Introduces the LibreOffice components and covers basic document operations in Writer in Turkish."
              )
            ]
          )
        ]
      ),
      section(
        "additional-resources",
        "link",
        "Ek kaynaklar ve güvenilir bağlantılar",
        "Extra resources and trusted links",
        [
          p(
            `Aşağıdaki sekiz resmi kaynak; LibreOffice, OnlyOffice, Nextcloud, Joplin, Thunderbird, Zotero ve CryptPad hakkında indirme, belge ve güvenlik bilgilerine ulaşmanızı sağlar. Uygulamaları yalnızca resmi sitelerinden veya güvenilir paket yöneticilerinden kurun.`,
            `The eight official resources below provide downloads, documentation and security information for LibreOffice, OnlyOffice, Nextcloud, Joplin, Thunderbird, Zotero and CryptPad. Install apps only from their official sites or trusted package managers.`
          ),
          links("", "", [
            ext("https://www.libreoffice.org/", "LibreOffice", "Özgür ofis paketinin resmi sitesi, indirme ve topluluk bağlantıları.", "Official site of the free office suite, downloads and community links."),
            ext("https://documentation.libreoffice.org/en/english-documentation/", "LibreOffice Documentation", "Writer, Calc, Impress ve diğer bileşenler için resmi kullanım kılavuzları.", "Official user guides for Writer, Calc, Impress and other components."),
            ext("https://www.onlyoffice.com/", "OnlyOffice", "Microsoft biçimlerine yakın arayüz sunan açık kaynak ofis paketi.", "Open-source office suite with an interface close to Microsoft formats."),
            ext("https://nextcloud.com/", "Nextcloud", "Dosya, takvim, kişiler ve ortak belge düzenleme için kendi sunucunuza kurulabilen bulut.", "Self-hostable cloud for files, calendar, contacts and collaborative editing."),
            ext("https://joplinapp.org/", "Joplin", "Markdown tabanlı, şifreli senkronizasyon destekli açık kaynak not uygulaması.", "Open-source Markdown notes app with encrypted sync support."),
            ext("https://www.thunderbird.net/", "Thunderbird", "Açık kaynak e-posta, takvim ve kişiler istemcisi.", "Open-source email, calendar and contacts client."),
            ext("https://www.zotero.org/", "Zotero", "Öğrenciler ve araştırmacılar için kaynakça ve literatür yönetimi.", "Reference and literature management for students and researchers."),
            ext("https://cryptpad.fr/", "CryptPad", "Tarayıcıda uçtan uca şifreli belge, tablo, sunum ve anket.", "End-to-end encrypted documents, sheets, slides and polls in the browser.")
          ])
        ]
      )
    ]
  };

  LP.data.addArticles([guideOfficeProductivity]);
})();
