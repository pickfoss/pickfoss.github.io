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


  var guideAccessibility = {
    id: "linux-desktop-accessibility-guide",
    category: "install-hardware",
    order: 4.5,
    icon: "users",
    tone: "plum",
    published: "2027-01-01",
    updated: "2027-01-01",
    readingTime: 29,
    level: L("Başlangıç", "Beginner"),
    title: L(
      "Linux Masaüstünde Erişilebilirlik: Ekran Okuyucu, Büyüteç, Kontrast ve Klavye Yapılandırması",
      "Accessibility on the Linux Desktop: Screen Reader, Magnifier, Contrast and Keyboard Configuration"
    ),
    summary: L(
      "GNOME, KDE Plasma, XFCE ve MATE masaüstlerinde Orca ekran okuyucuyu, ekran büyüteciyi, yüksek kontrastı, yapışkan tuşları, Braille desteğini ve uygulama erişilebilirliğini adım adım yapılandırın; test edin, kalıcı hale getirin ve sorunları çözün.",
      "Configure the Orca screen reader, screen magnifier, high contrast, sticky keys, Braille support and application accessibility on GNOME, KDE Plasma, XFCE and MATE step by step; test it, make it persistent and troubleshoot problems."
    ),
    highlights: L(
      [
        "AT-SPI, Orca, Speech Dispatcher ve erişilebilirlik mimarisini anlama",
        "GNOME, Plasma, XFCE ve MATE üzerinde ekran okuyucu ve büyüteç kurulumu",
        "Klavye, fare, kontrast, renk filtresi, altyazı ve Braille yapılandırması",
        "gsettings, dconf ve oturum profilleriyle kalıcı ve tekrarlanabilir ayarlar"
      ],
      [
        "Understanding AT-SPI, Orca, Speech Dispatcher and the accessibility architecture",
        "Installing the screen reader and magnifier on GNOME, Plasma, XFCE and MATE",
        "Configuring keyboard, mouse, contrast, colour filters, captions and Braille",
        "Persistent, repeatable settings with gsettings, dconf and session profiles"
      ]
    ),
    tags: L(
      ["Linux", "Erişilebilirlik", "Orca", "Ekran Okuyucu", "Büyüteç", "Klavye", "Masaüstü"],
      ["Linux", "Accessibility", "Orca", "Screen Reader", "Magnifier", "Keyboard", "Desktop"]
    ),
    sections: [
      section(
        "accessibility-model",
        "circle-help",
        "Linux erişilebilirlik modeli ve temel kavramlar",
        "The Linux accessibility model and core concepts",
        [
          p(
            `Erişilebilirlik yalnızca görme engelli kullanıcılar için ekran okuyucu açmak değildir; görme, işitme, hareket ve bilişsel farklılıkları olan kullanıcıların bilgisayarı bağımsız biçimde kullanabilmesini sağlayan bütüncül bir tasarım ve yapılandırma yaklaşımıdır. Linux masaüstünde bu deneyim birden fazla katmanın birlikte çalışmasıyla oluşur: uygulamalar erişilebilirlik ağacını AT-SPI üzerinden yayınlar, yardımcı teknolojiler bu bilgiyi okuyup kullanıcıya aktarır, masaüstü ortamı da klavye odaklı kullanım, büyütme, kontrast ve oturum tercihlerini yönetir.`,
            `Accessibility is not merely turning on a screen reader for blind users; it is a holistic design and configuration approach that lets users with visual, hearing, motor and cognitive differences operate a computer independently. On the Linux desktop this experience comes from several layers working together: applications expose an accessibility tree through AT-SPI, assistive technologies consume that information and present it to the user, and the desktop environment manages keyboard-driven operation, magnification, contrast and session preferences.`
          ),
          table(
            ["Katman", "Görevi", "Linux bileşeni", "Kullanıcıya etkisi"],
            ["Layer", "Role", "Linux component", "User impact"],
            [
              ["Erişilebilirlik veri yolu", "Uygulamaların erişilebilirlik ağacını paylaşmasını sağlar", "AT-SPI2, at-spi2-core, DBus", "Ekran okuyucunun düğme, metin ve durum bilgisini görmesi"],
              ["Yardımcı teknoloji", "Ekranı ve olayları sesli ya da dokunsal sunar", "Orca, BRLTTY", "Ekran okuyucu ve Braille çıktısı"],
              ["Konuşma katmanı", "Metni sese çevirir ve ses aygıtına gönderir", "Speech Dispatcher, espeak-ng, Piper", "Sesli geri bildirim"],
              ["Masaüstü ayarları", "Büyütme, kontrast, klavye ve fare kolaylıkları", "GNOME, Plasma, XFCE, MATE", "Görsel ve motor erişilebilirlik"],
              ["Uygulama desteği", "Rolleri, adları ve durumları doğru bildirir", "GTK, Qt, Electron, Firefox, LibreOffice", "Uygulamaların ekran okuyucuyla uyumluluğu"],
              ["Oturum yönetimi", "Tercihleri girişte ve oturum boyunca uygular", "GDM, SDDM, LightDM, systemd user", "Ayarların yeniden başlatma sonrası korunması"]
            ],
            [
              ["Accessibility bus", "Lets applications share their accessibility tree", "AT-SPI2, at-spi2-core, DBus", "Allows the screen reader to see buttons, text and state"],
              ["Assistive technology", "Presents screen content and events audibly or tactilely", "Orca, BRLTTY", "Screen reader and Braille output"],
              ["Speech layer", "Converts text to speech and sends it to the audio device", "Speech Dispatcher, espeak-ng, Piper", "Spoken feedback"],
              ["Desktop settings", "Magnification, contrast, keyboard and mouse helpers", "GNOME, Plasma, XFCE, MATE", "Visual and motor accessibility"],
              ["Application support", "Reports roles, names and states correctly", "GTK, Qt, Electron, Firefox, LibreOffice", "How well applications work with screen readers"],
              ["Session management", "Applies preferences at login and during the session", "GDM, SDDM, LightDM, systemd user", "Settings surviving a reboot"]
            ]
          ),
          callout(
            "info",
            "Erişilebilirlik bir güvenlik ve verimlilik konusudur",
            "Accessibility is a security and productivity concern",
            "Erişilebilirlik ayarları yalnızca bir kullanıcı ihtiyacı değildir; geçici sakatlıklar, parlak ışık, gürültülü ortam veya tek elle çalışma gibi durumlarda herkesin işine yarar. Kurumsal ortamda erişilebilirlik profillerini merkezi olarak yönetmek, kullanıcıların kendi ayarlarını kaybetmeden farklı makinelerde çalışabilmesini sağlar.",
            "Accessibility settings are not only for a specific user need; they help anyone dealing with temporary impairment, bright light, a noisy environment or one-handed operation. Managing accessibility profiles centrally in an organisation lets users work across machines without losing their own settings."
          )
        ]
      ),
      section(
        "desktop-environment",
        "layout-dashboard",
        "Masaüstü ortamı seçimi ve özel erişilebilirlik özellikleri",
        "Choosing a desktop environment and its specific accessibility features",
        [
          p(
            `Her masaüstü ortamı aynı düzeyde erişilebilirlik sunmaz. GNOME, Orca ile en sıkı entegrasyona sahiptir ve ekran okuyucu, büyüteç, yüksek kontrast, ekran klavyesi ve yapışkan tuşları ayarlar uygulamasından tek yerden sunar. KDE Plasma güçlü bir büyüteç ve renk düzeltme setine sahiptir ancak ekran okuyucu için Orca paketinin ayrıca kurulması gerekir. XFCE ve MATE daha hafiftir; MATE özellikle düşük donanımlı ve görme engelli kullanıcılar için tercih edilen bir masaüstü olarak bilinir.`,
            `Not every desktop environment offers the same level of accessibility. GNOME has the tightest integration with Orca and exposes the screen reader, magnifier, high contrast, on-screen keyboard and sticky keys from one place in Settings. KDE Plasma has a strong magnifier and colour correction set, but Orca must be installed separately for screen reader support. XFCE and MATE are lighter; MATE is known as a desktop often preferred on low-end hardware and by blind users.`
          ),
          table(
            ["Masaüstü", "Ekran okuyucu", "Büyüteç", "Ekran klavyesi", "Renk filtresi", "Durum"],
            ["Desktop", "Screen reader", "Magnifier", "On-screen keyboard", "Colour filter", "Status"],
            [
              ["GNOME", "Orca, sistemle entegre", "Yerleşik, güçlü", "Yerleşik", "Yerleşik", "En kapsamlı varsayılan destek"],
              ["KDE Plasma", "Orca ayrıca kurulur", "Yerleşik, güçlü", "Yerleşik", "Yerleşik", "Ayarlar ve KWin entegrasyonu güçlü"],
              ["XFCE", "Orca ayrıca kurulur", "xfce4-magnifier veya bağımsız araç", "Onboard", "Bağımsız araç", "Hafif, sınırlı yerleşik destek"],
              ["MATE", "Orca ayrıca kurulur", "Yerleşik", "Onboard", "Bağımsız araç", "Düşük kaynak, olgun Orca desteği"],
              ["Cinnamon", "Orca ayrıca kurulur", "Yerleşik", "Onboard", "Bağımsız araç", "Orta düzey destek"]
            ],
            [
              ["GNOME", "Orca, integrated", "Built-in, powerful", "Built-in", "Built-in", "Most complete default support"],
              ["KDE Plasma", "Orca installed separately", "Built-in, powerful", "Built-in", "Built-in", "Strong Settings and KWin integration"],
              ["XFCE", "Orca installed separately", "xfce4-magnifier or standalone tool", "Onboard", "Standalone tool", "Lightweight, limited built-in support"],
              ["MATE", "Orca installed separately", "Built-in", "Onboard", "Standalone tool", "Low resource use, mature Orca support"],
              ["Cinnamon", "Orca installed separately", "Built-in", "Onboard", "Standalone tool", "Moderate support"]
            ]
          ),
          code(
            "Masaüstü ortamı ve erişilebilirlik servislerini kontrol etme",
            "Checking the desktop environment and accessibility services",
            `echo "$XDG_CURRENT_DESKTOP"
echo "$XDG_SESSION_TYPE"
systemctl --user status at-spi-dbus-bus.service --no-pager
busctl --user list | grep -i -E 'a11y|atspi'
gsettings list-schemas | grep -E 'org.gnome.desktop.a11y|org.gnome.desktop.interface'`,
            "İlk iki komut hangi masaüstü oturumunda olduğunuzu gösterir. AT-SPI veri yolu servisi çalışmıyorsa ekran okuyucu uygulamaların içeriğini göremez. gsettings şemaları yalnızca GNOME tabanlı ortamlarda bulunur; Plasma ve XFCE için ayarlar kendi yapılandırma dosyalarından yönetilir.",
            "The first two commands show which desktop session you are in. If the AT-SPI bus service is not running the screen reader cannot see application content. gsettings schemas exist only on GNOME-based environments; Plasma and XFCE manage settings through their own configuration files."
          ),
          p(
            `Wayland ve X11 oturumları erişilebilirlik araçlarını farklı biçimde etkiler. Modern GNOME ve Plasma varsayılan olarak Wayland kullanır; ekran okuyucu ve büyüteç burada genellikle daha iyi çalışır, ancak bazı ekran yakalama ve otomasyon araçları X11 uyumluluk katmanına ihtiyaç duyar. Eski bir uygulama ya da kurumsal araç uyumsuzsa giriş ekranından Xorg oturumunu seçerek geçici olarak X11'e dönebilirsiniz.`,
            `Wayland and X11 sessions affect accessibility tools differently. Modern GNOME and Plasma use Wayland by default; the screen reader and magnifier generally work better there, but some screen capture and automation tools need the X11 compatibility layer. If a legacy application or enterprise tool is incompatible, you can temporarily switch to an Xorg session from the login screen.`
          )
        ]
      ),
      section(
        "screen-reader",
        "monitor",
        "Orca ekran okuyucuyu kurma, başlatma ve yapılandırma",
        "Installing, starting and configuring the Orca screen reader",
        [
          p(
            `Orca, GNOME projesinin geliştirdiği açık kaynak ekran okuyucudur ve AT-SPI, Speech Dispatcher ve Braille sürücüleriyle çalışır. Kurulduktan sonra GNOME'da Ayarlar, Erişilebilirlik, Ekran Okuyucu yolundan veya Super+Alt+S kısayoluyla açılabilir. İlk açılışta ses çıkmıyorsa önce Speech Dispatcher ve espeak-ng paketlerinin kurulu olduğunu ve ses aygıtının doğru seçildiğini doğrulayın.`,
            `Orca is the open-source screen reader developed by the GNOME project and works with AT-SPI, Speech Dispatcher and Braille drivers. After installation it can be enabled from Settings, Accessibility, Screen Reader in GNOME or with the Super+Alt+S shortcut. If there is no sound on first launch, first verify that Speech Dispatcher and espeak-ng are installed and that the audio device is selected correctly.`
          ),
          code(
            "Orca ve konuşma paketlerini kurma",
            "Installing Orca and speech packages",
            `sudo apt update
sudo apt install orca espeak-ng speech-dispatcher speech-dispatcher-espeak-ng at-spi2-core
oras=$(command -v orca)
test -n "$oras" && echo "orca installed"
spd-say "Speech dispatcher test"
orca -s`,
            "Debian ve Ubuntu için bu komutlar temel paketleri kurar. Fedora'da dnf install orca espeak-ng speech-dispatcher at-spi2-core, Arch'ta pacman -S orca espeak-ng speech-dispatcher at-spi2-core kullanın. Son komut Orca tercihleri penceresini açar; buradan ses sentezleyiciyi, dili, hızı ve klavye düzenini ayarlayın.",
            "These commands install the base packages on Debian and Ubuntu. On Fedora use dnf install orca espeak-ng speech-dispatcher at-spi2-core and on Arch use pacman -S orca espeak-ng speech-dispatcher at-spi2-core. The last command opens the Orca preferences window where you set the speech synthesizer, language, rate and keyboard layout."
          ),
          p(
            `Orca'da iki temel gezinme kipi vardır. Göz atma kipi içerik üzerinde yapısal olarak gezinmenize, odak kipi ise form alanlarına yazmanıza olanak tanır. Orca+A bu kipleri değiştirir; düzenlenebilir bir metin alanına girildiğinde Orca çoğu zaman kipi otomatik değiştirir. Düz inceleme kipi Orca+Z ile açılır ve ekrandaki öğeleri nesne sırasına göre okumanızı sağlar. Orca+H bulunduğunuz öğeyi, Orca+F1 ise kısayol yardımını açar.`,
            `Orca has two main navigation modes. Browse mode moves structurally through content, while focus mode lets you type into form fields. Orca+A toggles these modes; when you enter an editable text field Orca usually switches mode automatically. Flat review is toggled with Orca+Z and lets you read items on screen in object order. Orca+H describes the current item and Orca+F1 opens keyboard help.`
          ),
          callout(
            "tip",
            "Dizüstü bilgisayarda Orca değiştiricisini Caps Lock yapın",
            "Use Caps Lock as the Orca modifier on laptops",
            "Sayısal tuş takımı olmayan dizüstülerde varsayılan Insert tuşu yerine Caps Lock değiştiricisini seçmek gezinmeyi belirgin biçimde kolaylaştırır. Orca tercihleri, Klavye sayfasından hem masaüstü hem dizüstü düzeni seçilebilir. Değiştirici tuşu kullanıcıya kalmış olmakla birlikte, erişilebilirlik desteği verirken standart bir düzen belirlemek eğitimi hızlandırır.",
            "On laptops without a numeric keypad, choosing Caps Lock instead of the default Insert key as the Orca modifier makes navigation noticeably easier. Orca preferences offer both desktop and laptop layouts on the Keyboard page. The modifier is a user choice, but setting a consistent layout while providing accessibility support speeds up training."
          ),
          p(
            `Türkçe kullanıcılar için doğru dil ve ses seçimi kritiktir. espeak-ng Türkçe için tr sesini destekler; ancak doğallık beklentisi yüksekse Piper gibi nöral Türkçe ses modelleri Speech Dispatcher veya Orca ile ayrı bir köprü üzerinden kullanılabilir. İlk aşamada espeak-ng ile işleyen bir kurulum yapmak, ardından ses kalitesini iyileştirmek en sağlam yoldur. Orca tercihlerinde Konuşma sayfasından sentezleyici, dil, hız ve ton ayarlarını değiştirebilirsiniz.`,
            `For Turkish users choosing the right language and voice is critical. espeak-ng supports a Turkish tr voice, but if higher naturalness is expected neural Turkish voices such as Piper models can be used through a separate bridge with Speech Dispatcher or Orca. Building a working setup with espeak-ng first and improving voice quality afterwards is the most reliable path. In Orca preferences the Speech page lets you change synthesizer, language, rate and pitch.`
          )
        ]
      ),
      section(
        "magnifier-contrast",
        "search",
        "Ekran büyüteç, kontrast, yazı boyutu ve imleç ayarları",
        "Screen magnifier, contrast, text size and cursor settings",
        [
          p(
            `Az görme yaşayan kullanıcılar için tek bir ayar yeterli değildir; büyütme, yüksek kontrast, büyük yazı ve belirgin imleç birlikte ayarlanmalıdır. GNOME'da büyüteç Super+Alt+8 ile açılır, Super+Alt+= ile yakınlaştırılır ve Super+Alt+- ile uzaklaştırılır. Büyüteçin takip kipi fareyi, odağı veya her ikisini izleyecek şekilde seçilebilir. Aşırı büyütme bağlam kaybına yol açtığı için 1,5 ile 3 kat arası bir değerle başlamak ve kullanıcıyla birlikte ayarlamak gerekir.`,
            `For users with low vision a single setting is not enough; magnification, high contrast, large text and a prominent cursor must be configured together. In GNOME the magnifier is enabled with Super+Alt+8, zoomed in with Super+Alt+= and zoomed out with Super+Alt+-. Its tracking mode can follow the mouse, the focus or both. Because excessive zoom causes loss of context, start between 1.5 and 3 times and tune it together with the user.`
          ),
          code(
            "GNOME erişilebilirlik ayarlarını komutla yapılandırma",
            "Configuring GNOME accessibility settings from the command line",
            `gsettings set org.gnome.desktop.a11y.applications screen-reader-enabled true
gsettings set org.gnome.desktop.a11y.magnifier mag-factor 2.0
gsettings set org.gnome.desktop.a11y.magnifier screen-position full-screen
gsettings set org.gnome.desktop.interface text-scaling-factor 1.5
gsettings set org.gnome.desktop.interface cursor-size 48
gsettings set org.gnome.desktop.interface high-contrast true
gsettings set org.gnome.desktop.a11y.magnifier show-crosshairs true
gsettings get org.gnome.desktop.a11y.magnifier mag-factor`,
            "Bu anahtarlar GNOME tabanlı masaüstlerinde çalışır. high-contrast anahtarı yüksek kontrast temayı etkinleştirir; bazı sürümlerde tema adı ayrıca org.gnome.desktop.interface gtk-theme üzerinden değiştirilir. Değişikliği anında görmek için dconf watch / komutuyla ayar değişimlerini izleyebilirsiniz.",
            "These keys work on GNOME-based desktops. The high-contrast key enables the high-contrast theme; on some releases the theme name is also changed through org.gnome.desktop.interface gtk-theme. To see changes live you can watch settings changes with dconf watch /."
          ),
          p(
            `KDE Plasma'da Ayarlar, Erişilebilirlik altında Ekran Okuyucu, Büyüteç ve Renk Düzeltme ayrı sayfalardadır. KWin büyüteci odak takibi ve kenar yumuşatma sunar; ayrıca Masaüstü Efektleri altında Renk Körlüğü Düzeltme ve Gece Işığı bulunur. XFCE'de xfce4-accessibility-settings paketi temel klavye ve fare yardımcılarını sağlar, büyütme için xfce4-magnifier veya bağımsız bir araç kurulmalıdır. Her ortamda ayarları önce kullanıcı hesabında denemek, ardından sistem genelinde bir politika dosyasına taşımak güvenlidir.`,
            `In KDE Plasma, Screen Reader, Magnifier and Colour Correction are separate pages under Settings, Accessibility. The KWin magnifier offers focus tracking and smoothing, and Colour Blindness Correction and Night Light are under Desktop Effects. On XFCE the xfce4-accessibility-settings package provides basic keyboard and mouse helpers, while magnification requires xfce4-magnifier or a standalone tool. In every environment it is safer to test settings in a user account and then move them into a system-wide policy file.`
          )
        ]
      ),
      section(
        "keyboard-mouse",
        "command",
        "Klavye ve fare erişilebilirliği: yapışkan tuşlar, ekran klavyesi ve tek elle kullanım",
        "Keyboard and mouse accessibility: sticky keys, on-screen keyboard and one-handed use",
        [
          p(
            `Hareket kısıtlılığı, tekrarlayan zorlanma veya tek elle çalışma durumunda klavye ve fare davranışını değiştirmek gerekir. Yapışkan tuşlar Ctrl, Alt ve Shift gibi değiştirici tuşların bir kısayol boyunca basılı kalmasını sağlar; yavaş tuşlar istemsiz basışları engeller, zıplayan tuşlar ise titremeden kaynaklanan çift basışları yok sayar. Fare tuşları sayısal tuş takımını fare imleci hareketi için kullanır. Bu özelliklerin her biri bağımsız açılıp kapatılabilir ve kullanıcıya hangi kombinasyonun uygun olduğu birlikte belirlenmelidir.`,
            `Motor impairments, repetitive strain or one-handed use require changing keyboard and mouse behaviour. Sticky keys let modifier keys such as Ctrl, Alt and Shift stay active for a shortcut; slow keys reject accidental presses, and bounce keys ignore repeated presses caused by tremor. Mouse keys use the numeric keypad to move the pointer. Each feature can be enabled independently, and the right combination must be decided together with the user.`
          ),
          table(
            ["Özellik", "Ne yapar", "GNOME anahtarı", "Kullanım örneği"],
            ["Feature", "What it does", "GNOME key", "Example use"],
            [
              ["Yapışkan tuşlar", "Değiştirici tuşu sırayla basmayı sağlar", "stickykeys-enable", "Ctrl+Alt+T için tuşları tek tek basma"],
              ["Yavaş tuşlar", "Kısa basışları yok sayar", "slowkeys-enable", "İstem dışı dokunmaları engelleme"],
              ["Zıplayan tuşlar", "Tekrarlı basışları birleştirir", "bouncekeys-enable", "Titreme kaynaklı çift harfleri azaltma"],
              ["Fare tuşları", "Sayısal tuşlarla imleci hareket ettirir", "mousekeys-enable", "Fare kullanmadan işaretçi kontrolü"],
              ["Ekran klavyesi", "Dokunmatik veya fareyle yazma sağlar", "screen-keyboard-enabled", "Dokunmatik ekran ve yıkılmış klavye"],
              ["Yavaş fare", "İmleç hızını düşürür", "org.gnome.desktop.peripherals.mouse speed", "Hassas hedefleme"]
            ],
            [
              ["Sticky keys", "Lets modifiers be pressed sequentially", "stickykeys-enable", "Pressing Ctrl+Alt+T one key at a time"],
              ["Slow keys", "Ignores brief key presses", "slowkeys-enable", "Preventing accidental touches"],
              ["Bounce keys", "Merges repeated presses", "bouncekeys-enable", "Reducing tremor-induced double letters"],
              ["Mouse keys", "Moves the pointer with the keypad", "mousekeys-enable", "Pointer control without a mouse"],
              ["On-screen keyboard", "Allows typing by touch or mouse", "screen-keyboard-enabled", "Touchscreens and broken keyboards"],
              ["Slow mouse", "Reduces pointer speed", "org.gnome.desktop.peripherals.mouse speed", "Precise targeting"]
            ]
          ),
          code(
            "Klavye ve fare kolaylıklarını açma",
            "Enabling keyboard and mouse helpers",
            `gsettings set org.gnome.desktop.a11y.keyboard stickykeys-enable true
gsettings set org.gnome.desktop.a11y.keyboard slowkeys-enable true
gsettings set org.gnome.desktop.a11y.keyboard bouncekeys-enable true
gsettings set org.gnome.desktop.a11y.keyboard mousekeys-enable true
gsettings set org.gnome.desktop.a11y.applications screen-keyboard-enabled true
gsettings set org.gnome.desktop.peripherals.mouse speed -0.4
gsettings set org.gnome.desktop.a11y.keyboard mousekeys-accel-time 300`,
            "Ekran klavyesi için onboard veya GNOME'un yerleşik ekran klavyesi kullanılabilir. Onboard'u otomatik başlatmak için oturum açılış uygulamalarına ekleyin ya da systemd kullanıcı birimi oluşturun. Yapışkan tuşların yanlışlıkla açılmasını engellemek için beş kez Shift'e basma kısayolunu kullanıcıya göre kapatabilirsiniz.",
            "The on-screen keyboard can be Onboard or the built-in GNOME screen keyboard. To start Onboard automatically, add it to session startup applications or create a systemd user unit. If sticky keys are enabled accidentally, the press-Shift-five-times shortcut can be disabled per user."
          )
        ]
      ),
      section(
        "vision-color",
        "palette",
        "Renk körlüğü, kontrast, yazı tipleri ve görsel erişilebilirlik",
        "Colour blindness, contrast, fonts and visual accessibility",
        [
          p(
            `Renk körlüğü olan kullanıcılar için bilgiyi yalnızca renkle kodlamamak temel ilkedir. Masaüstünde renk filtresi, yüksek kontrast teması, büyük yazı tipi ve kalın imleç birlikte kullanılabilir. GNOME'da Renk Körlüğü Düzeltme için gsettings anahtarları org.gnome.desktop.a11y.magnifier altında değil, görsel efektler ve erişilebilirlik eklentileri altında tutulur; sürüme göre değişebileceği için ayarı önce Grafik Arayüz, Erişilebilirlik, Görme bölümünden etkinleştirip ardından dconf dump ile kalıcı hale getirmek daha güvenlidir.`,
            `For users with colour blindness the core principle is not to encode information by colour alone. On the desktop a colour filter, high-contrast theme, large font and thick cursor can be used together. In GNOME the gsettings keys for Colour Blindness Correction are not under org.gnome.desktop.a11y.magnifier but under visual effects and accessibility extensions; because this varies by release, enable the setting first from the graphical Accessibility, Seeing section and then persist it with dconf dump.`
          ),
          p(
            `Kontrast yalnızca siyah beyaz bir tema değildir; metin ile arka plan arasındaki parlaklık farkının okunabilir olmasıdır. Destek verdiğiniz kullanıcının ekran parlaklığını ve ortam ışığını hesaba katın. Koyu tema herkes için daha iyi değildir; astigmatizmi olan bazı kullanıcılar açık zeminde koyu metni daha rahat okur. Bu nedenle yüksek kontrast açık ve koyu varyantları ayrı ayrı test edilmeli, terminal ve editör yazı tiplerinde eş aralıklı ve büyük puntolar tercih edilmelidir.`,
            `Contrast is not merely a black-and-white theme; it is the luminance difference between text and background that makes content readable. Account for the user's screen brightness and ambient light. A dark theme is not better for everyone; some users with astigmatism read dark text on a light background more comfortably. Therefore test both light and dark high-contrast variants separately and prefer monospaced, larger fonts in terminals and editors.`
          ),
          code(
            "Yazı tipi, imleç ve tema ayarlarını yedekleme",
            "Backing up font, cursor and theme settings",
            `dconf dump /org/gnome/desktop/interface/ > gnome-interface-backup.ini
dconf dump /org/gnome/desktop/a11y/ > gnome-a11y-backup.ini
gsettings set org.gnome.desktop.interface font-name "Cantarell 14"
gsettings set org.gnome.desktop.interface monospace-font-name "JetBrains Mono 14"
gsettings set org.gnome.desktop.interface cursor-theme "Adwaita"
gsettings set org.gnome.desktop.interface gtk-theme "HighContrast"
dconf load /org/gnome/desktop/interface/ < gnome-interface-backup.ini`,
            "dconf dump çıktısını saklamak, yanlış bir tema denemesinden sonra kullanıcının önceki ayarlarına dönmeyi kolaylaştırır. Ayarları başka bir makineye taşımak için aynı dosyayı dconf load ile içe aktarın. Yüksek kontrast temasının adı dağıtıma göre HighContrast veya HighContrastInverse olabilir.",
            "Saving dconf dump output makes it easy to return to the user's previous settings after a failed theme experiment. To move settings to another machine, import the same file with dconf load. The high-contrast theme name may be HighContrast or HighContrastInverse depending on the distribution."
          )
        ]
      ),
      section(
        "hearing-speech",
        "music",
        "İşitme erişilebilirliği, görsel uyarılar ve altyazılar",
        "Hearing accessibility, visual alerts and captions",
        [
          p(
            `İşitme kaybı olan kullanıcılar için sesli uyarıların görsel karşılığı olmalıdır. Masaüstü bildirimleri ekranda görünür, ancak terminal zili, sistem hataları ve medya oynatıcı geri bildirimleri için görsel uyarıları ayrıca açmak gerekir. GNOME'da org.gnome.desktop.wm.preferences visual-bell ve auditory-bell anahtarları kullanılabilir. Mono ses çıkışı tek kulağı duyan kullanıcıların her iki kanaldaki içeriği duymasını sağlar; PipeWire veya PulseAudio üzerinden mono downmix etkinleştirilebilir.`,
            `For users with hearing loss, auditory alerts need a visual equivalent. Desktop notifications appear on screen, but visual alerts for terminal bells, system errors and media player feedback must be enabled separately. In GNOME the org.gnome.desktop.wm.preferences visual-bell and auditory-bell keys can be used. Mono audio output lets users who hear in one ear receive content from both channels; mono downmix can be enabled through PipeWire or PulseAudio.`
          ),
          code(
            "Görsel uyarı ve mono ses ayarları",
            "Visual alert and mono audio settings",
            `gsettings set org.gnome.desktop.wm.preferences visual-bell true
gsettings set org.gnome.desktop.wm.preferences visual-bell-type frame-flash
gsettings set org.gnome.desktop.wm.preferences auditory-bell false
pactl load-module module-remap-sink sink_name=mono master=alsa_output.pci-0000_00_1f.3.analog-stereo channels=2 channel_map=mono,mono
wpctl status`,
            "PulseAudio modül adındaki master aygıtı kendi sisteminizdeki sink adıyla değiştirin. PipeWire altında wpctl status çıktısındaki aygıt kimliğini kullanarak benzer bir remap yapılandırması WirePlumber dosyasına eklenebilir. Görsel zil, odaklanmamış pencerelerde çerçeve yanıp sönerek dikkat çeker.",
            "Replace the master device in the PulseAudio module name with your own sink name. Under PipeWire you can add a similar remap configuration to a WirePlumber file using the device id from wpctl status. The visual bell flashes the window frame for unfocused windows."
          ),
          p(
            `Video ve çevrimiçi toplantı altyazıları ayrı bir erişilebilirlik katmanıdır. Firefox ve Chromium tabanlı tarayıcılarda WebVTT altyazılarını destekleyen siteler otomatik altyazı sunabilir; ancak canlı toplantılarda konuşmacıların etkinleştirmesi gereken canlı altyazı veya not tutma akışı gerekir. Kendi video içeriklerinizi yayınlıyorsanız altyazı dosyalarını dağıtmanız hem erişilebilirlik hem de arama motoru görünürlüğü açısından önemlidir.`,
            `Video and online meeting captions are a separate accessibility layer. In Firefox and Chromium-based browsers, sites supporting WebVTT captions can offer automatic captions; live meetings instead need live captioning or a note-taking workflow enabled by the organisers. If you publish your own video content, shipping caption files matters for both accessibility and search visibility.`
          )
        ]
      ),
      section(
        "apps-browser",
        "globe",
        "Uygulama ve tarayıcı erişilebilirliği",
        "Application and browser accessibility",
        [
          p(
            `Uygulama desteği, işletim sisteminin sağladığı altyapı kadar önemlidir. GTK ve Qt uygulamaları erişilebilirlik arayüzlerini doğru uyguladığında Orca düğmeleri, etiketleri, sekmeleri ve durum değişikliklerini okuyabilir. Electron tabanlı uygulamalar Chromium'un erişilebilirlik katmanını kullanır; bazılarında ekran okuyucu desteği bayrakla açılır veya sürümle sınırlıdır. Bir uygulama ekran okuyucuyla çalışmıyorsa önce erişilebilirlik köprüsünün açık olduğunu, ardından uygulamanın son sürümünü kullandığınızı doğrulayın.`,
            `Application support matters as much as the operating system infrastructure. When GTK and Qt applications implement accessibility interfaces correctly, Orca can read buttons, labels, tabs and state changes. Electron-based applications use Chromium's accessibility layer; in some, screen reader support is enabled by a flag or is limited by version. If an application does not work with the screen reader, first verify the accessibility bridge is running and then confirm you are using the latest application version.`
          ),
          table(
            ["Uygulama alanı", "Erişilebilirlik durumu", "Öneri", "Test"],
            ["Application area", "Accessibility status", "Recommendation", "Test"],
            [
              ["Firefox", "Güçlü ekran okuyucu ve klavye desteği", "Caret browsing ve erişilebilirlik özelliklerini etkinleştirin", "Form doldurma ve bağlantı gezinmesi"],
              ["LibreOffice", "Gelişmiş ekran okuyucu desteği", "Erişilebilirlik sihirbazını çalıştırın", "Belge başlıkları ve tablo okuma"],
              ["Terminal", "Metin akışı doğal, grafik TUI daha zor", "Orca terminal profili kullanın", "Komut çıktısı ve satır gezinmesi"],
              ["PDF okuyucu", "Etiketli PDF'lerde iyi", "Etiketli PDF üretin", "Başlık hiyerarşisi ve okuma sırası"],
              ["Dosya yöneticisi", "GTK ve Qt'de genellikle iyi", "Klavye kısayollarını öğrenin", "Klasör ve dosya adı okuma"],
              ["Web uygulamaları", "ARIA kalitesine bağlı", "Erişilebilir arayüzleri tercih edin", "Düğme, uyarı ve odak sırası"]
            ],
            [
              ["Firefox", "Strong screen reader and keyboard support", "Enable caret browsing and accessibility features", "Form filling and link navigation"],
              ["LibreOffice", "Advanced screen reader support", "Run the accessibility wizard", "Reading document headings and tables"],
              ["Terminal", "Text stream is natural, graphical TUIs are harder", "Use an Orca terminal profile", "Command output and line navigation"],
              ["PDF reader", "Good with tagged PDFs", "Produce tagged PDFs", "Heading hierarchy and reading order"],
              ["File manager", "Usually good in GTK and Qt", "Learn keyboard shortcuts", "Reading folder and file names"],
              ["Web applications", "Depends on ARIA quality", "Prefer accessible interfaces", "Buttons, alerts and focus order"]
            ]
          ),
          p(
            `Tarayıcıda erişilebilirlik desteğini test etmek için klavyeyle sekme sırasını takip edin, odak göstergesinin görünür olduğunu doğrulayın, form alanlarının etiketlerini okuyup okumadığını kontrol edin ve sayfayı büyüterek yatay kaydırma gerekip gerekmediğine bakın. Web geliştiriyorsanız semantik HTML, doğru başlık hiyerarşisi, erişilebilir adlar ve ARIA nitelikleri temel gereksinimdir. Erişilebilirlik denetimi için tarayıcı geliştirici araçlarındaki erişilebilirlik ağacı görünümü ve Lighthouse denetimleri başlangıç noktası olabilir.`,
            `To test browser accessibility, follow the tab order with the keyboard, confirm the focus indicator is visible, check whether form fields expose their labels and zoom the page to see whether horizontal scrolling becomes necessary. If you develop for the web, semantic HTML, a correct heading hierarchy, accessible names and ARIA attributes are baseline requirements. The accessibility tree view in browser developer tools and Lighthouse audits are useful starting points for accessibility checks.`
          )
        ]
      ),
      section(
        "terminal-braille",
        "terminal",
        "Terminal erişilebilirliği ve Braille ekran desteği",
        "Terminal accessibility and Braille display support",
        [
          p(
            `Metin tabanlı terminal, ekran okuyucuyla çalışmak için grafik arayüzlerden daha öngörülebilir olabilir; ancak satır kaydırma, bağlantılı çıktı ve tam ekran TUI uygulamaları zorluk çıkarabilir. Orca terminal penceresinde satır satır okuma yaparken düz inceleme kipiyle önceki çıktıya dönebilirsiniz. Çok uzun çıktıları sayfalayıcıya yönlendirmek yerine dosyaya yazıp daha sonra okumak veya less -N kullanmak erişilebilirliği artırır.`,
            `A text terminal can be more predictable with a screen reader than graphical interfaces, but line wrapping, interleaved output and full-screen TUI applications can still be difficult. While Orca reads the terminal window line by line, flat review returns to earlier output. Instead of sending very long output to a pager, writing it to a file and reading it afterwards or using less -N improves accessibility.`
          ),
          code(
            "Braille ve konsol erişilebilirlik servislerini kurma",
            "Installing Braille and console accessibility services",
            `sudo apt install brltty brltty-x11
systemctl status brltty --no-pager
ls -l /dev/ttyUSB* /dev/ttyACM* 2>/dev/null
brltty --version
spd-say -L`,
            "BRLTTY, USB veya Bluetooth Braille ekranları destekler. Aygıtı taktıktan sonra /dev/ttyUSB veya /dev/ttyACM düğümü görünür ve kullanıcınız dialout grubundaysa BRLTTY aygıtı tanıyabilir. Metin konsolunda Speakup çekirdek modülü ayrı bir sesli okuyucu sağlar; kurulumu dağıtıma göre değişir ve grafik oturumun yerine geçmez.",
            "BRLTTY supports USB or Bluetooth Braille displays. After plugging in the device, a /dev/ttyUSB or /dev/ttyACM node appears, and if your user is in the dialout group BRLTTY can recognise the device. On the text console the Speakup kernel module provides a separate spoken interface; installation varies by distribution and it does not replace a graphical session."
          ),
          p(
            `Braille ekranı olan kullanıcılar için ekran okuyucu ile Braille çıktısını birlikte kullanmak yaygındır; ses hızlı tarama için, Braille ise yazım, kod ve noktalama doğruluğu için tercih edilir. BRLTTY yapılandırması /etc/brltty.conf dosyasında saklanır ve sürücü ile tablo seçimi burada yapılır. Kullanıcının kendi Braille tablosunu seçebilmesi için oturum açılışında kullanıcıya özel yapılandırma kullanmak daha esnektir.`,
            `Using the screen reader and Braille output together is common for users with a Braille display; speech is preferred for fast scanning and Braille for accuracy in spelling, code and punctuation. BRLTTY configuration is stored in /etc/brltty.conf where the driver and table are selected. Using per-user configuration at login is more flexible if the user needs a specific Braille table.`
          )
        ]
      ),
      section(
        "config-automation",
        "file-text",
        "Ayarları kalıcı ve tekrarlanabilir hale getirme",
        "Making settings persistent and repeatable",
        [
          p(
            `Geçici olarak etkinleştirilen erişilebilirlik ayarları oturum kapanınca kaybolabilir. Kullanıcıya özel ayarları dconf veritabanında tutmak ve bunları gerektiğinde dışa aktarmak en pratik yöntemdir. Kurumsal ortamlarda ise sistem genelinde varsayılan profil tanımlamak, kullanıcıların kendi tercihlerini ezmeden giriş ekranında ve yeni hesaplarda temel erişilebilirlik imkanlarını sunar.`,
            `Accessibility settings enabled temporarily can disappear when the session ends. Keeping per-user settings in the dconf database and exporting them when needed is the most practical method. In organisations, defining a system-wide default profile provides baseline accessibility on the login screen and for new accounts without overwriting users' own preferences.`
          ),
          code(
            "Erişilebilirlik ayarlarını sistem geneline yazma",
            "Writing accessibility settings system-wide",
            `sudo mkdir -p /etc/dconf/profile /etc/dconf/db/local.d /etc/dconf/db/local.d/locks
printf 'user-db:user\\nsystem-db:local\\n' | sudo tee /etc/dconf/profile/user
sudo tee /etc/dconf/db/local.d/00-accessibility >/dev/null <<'EOF'
[org/gnome/desktop/a11y/applications]
screen-reader-enabled=true
screen-keyboard-enabled=true
[org/gnome/desktop/interface]
text-scaling-factor=1.25
cursor-size=36
EOF
sudo dconf update
dconf update`,
            "Bu dosya yeni oturumlarda okunur; mevcut kullanıcı oturumunda değişikliği görmek için oturumu kapatıp açmak gerekir. Kilit dosyaları eklenerek kullanıcıların belirli ayarları değiştirmesi engellenebilir, ancak erişilebilirlik ayarlarında kullanıcıya esneklik tanımak genellikle daha doğrudur.",
            "This file is read in new sessions; log out and back in to see the change in an existing user session. Lock files can prevent users from changing specific settings, but leaving accessibility settings flexible is usually the better choice."
          ),
          p(
            `Giriş yöneticisi ekranı da erişilebilir olmalıdır. GDM, SDDM ve LightDM giriş ekranlarında ekran okuyucu veya yüksek kontrast düğmesi bulundurur; bu düğmenin görünür olduğunu ve kullanıcı hesabına giriş yapmadan önce çalıştığını test edin. Sunucu ya da uzak masaüstü ortamlarında ise erişilebilirlik ayarlarının yalnızca yerel oturumda değil, uzak oturumda da uygulandığını doğrulamak gerekir.`,
            `The login manager screen must also be accessible. GDM, SDDM and LightDM provide screen reader or high contrast controls; verify that the control is visible and works before logging into the user account. On servers or remote desktop environments, confirm that accessibility settings apply not only in the local session but also in the remote session.`
          )
        ]
      ),
      section(
        "troubleshooting",
        "alert-circle",
        "Sorun giderme: ses yok, erişilebilirlik ağacı boş veya kısayol çalışmıyor",
        "Troubleshooting: no sound, empty accessibility tree or shortcuts not working",
        [
          p(
            `Ekran okuyucu sorunlarında ilk ayrım ses katmanı ile erişilebilirlik veri yolu arasındadır. spd-say komutu ses çıkarıyorsa konuşma altyapısı çalışıyor demektir; sorun Orca ayarlarında veya AT-SPI bağlantısındadır. spd-say da sessizse ses aygıtı, PipeWire/PulseAudio oturumu veya Speech Dispatcher servisi incelenmelidir. Orca pencereleri okuyup düğmeleri okumuyorsa uygulamanın erişilebilirlik arayüzünü yayınlamaması ya da AT-SPI köprüsünün kapalı olması muhtemeldir.`,
            `In screen reader problems the first distinction is between the speech layer and the accessibility bus. If spd-say produces sound, the speech infrastructure works and the problem is in Orca settings or the AT-SPI connection. If spd-say is also silent, inspect the audio device, the PipeWire/PulseAudio session or the Speech Dispatcher service. If Orca reads windows but not buttons, the application is probably not exposing its accessibility interface or the AT-SPI bridge is disabled.`
          ),
          table(
            ["Belirti", "Olası neden", "Kontrol", "Çözüm"],
            ["Symptom", "Likely cause", "Check", "Fix"],
            [
              ["Hiç ses yok", "Yanlış ses aygıtı veya Speech Dispatcher kapalı", "spd-say testi, wpctl status", "Aygıtı seçin, servisi yeniden başlatın"],
              ["Pencere okunuyor ama düğmeler okunmuyor", "AT-SPI köprüsü veya uygulama desteği yok", "busctl --user list", "at-spi2-core kurun, uygulamayı güncelleyin"],
              ["Kısayollar çalışmıyor", "Orca değiştiricisi farklı veya Wayland kısıtı", "Orca klavye ayarları", "Değiştiriciyi değiştirin, oturumu test edin"],
              ["Konuşma kesiliyor", "Yüksek hız veya düşük ses tamponu", "Orca hız ve ses çıkışı", "Hızı düşürün, tamponu artırın"],
              ["Büyüteç takip etmiyor", "Odak takibi kapalı", "Büyüteç ayarları", "Fare ve odak takibini açın"],
              ["Braille görünmüyor", "Aygıt izni veya sürücü seçimi", "ls /dev/ttyUSB*, journalctl -u brltty", "dialout grubu, brltty.conf sürücüsü"]
            ],
            [
              ["No sound at all", "Wrong audio device or Speech Dispatcher stopped", "spd-say test, wpctl status", "Select the device, restart the service"],
              ["Windows read but buttons not", "Missing AT-SPI bridge or app support", "busctl --user list", "Install at-spi2-core, update the application"],
              ["Shortcuts do not work", "Different Orca modifier or Wayland limitation", "Orca keyboard settings", "Change the modifier, test the session"],
              ["Speech is cut off", "Rate too high or small audio buffer", "Orca rate and audio output", "Lower the rate, increase the buffer"],
              ["Magnifier does not follow", "Focus tracking disabled", "Magnifier settings", "Enable mouse and focus tracking"],
              ["Braille not detected", "Device permission or driver selection", "ls /dev/ttyUSB*, journalctl -u brltty", "dialout group, brltty.conf driver"]
            ]
          ),
          code(
            "Erişilebilirlik sorunlarını tanılama",
            "Diagnosing accessibility problems",
            `systemctl --user status at-spi-dbus-bus.service --no-pager
systemctl --user status speech-dispatcher.service --no-pager
ps -ef | grep -E 'orca|at-spi|speech-dispatcher' | grep -v grep
journalctl --user -b --no-pager | grep -i -E 'orca|speech|at-spi|a11y' | tail -n 40
spd-say -L
wpctl status`,
            "Bu komutlar hangi servisin çalıştığını ve son günlüklerde hangi hatanın oluştuğunu gösterir. Servis kullanıcı oturumunda çalışmıyorsa systemctl --user enable --now ile etkinleştirmeyi deneyin. Uygulama özelinde bir sorun varsa GTK_MODULES=gail:atk-bridge ortam değişkeni eski GTK3 uygulamalarında erişilebilirlik köprüsünü zorlamak için kullanılabilir.",
            "These commands show which service is running and which error appears in recent logs. If a service is not running in the user session, try enabling it with systemctl --user enable --now. For an application-specific issue the GTK_MODULES=gail:atk-bridge environment variable can force the accessibility bridge in older GTK3 applications."
          )
        ]
      ),
      section(
        "checklist",
        "check",
        "Uygulama kontrol listesi",
        "Implementation checklist",
        [
          checklist([
            ["Kullanıcının ihtiyaçlarını ve tercih ettiği masaüstü ortamını birlikte belirledim", "I identified the user's needs and preferred desktop environment together"],
            ["AT-SPI servisinin ve Orca paketlerinin kurulu ve çalışır olduğunu doğruladım", "I verified that the AT-SPI service and Orca packages are installed and running"],
            ["Konuşma dilini, hızını ve klavye değiştiricisini kullanıcıyla test ettim", "I tested speech language, rate and keyboard modifier with the user"],
            ["Büyüteç, kontrast, yazı boyutu ve imleç ayarlarını kullanıcıya göre ayarladım", "I adjusted magnifier, contrast, text size and cursor settings for the user"],
            ["Gerekli klavye ve fare kolaylıklarını etkinleştirdim", "I enabled the required keyboard and mouse helpers"],
            ["Tarayıcı, ofis ve terminal uygulamalarında temel görevleri erişilebilirlikle test ettim", "I tested basic tasks in browser, office and terminal applications with accessibility"],
            ["Görsel uyarı, altyazı ve mono ses gibi işitme erişilebilirliği ayarlarını gözden geçirdim", "I reviewed hearing accessibility settings such as visual alerts, captions and mono audio"],
            ["Braille ekran varsa sürücü ve tablo ayarlarını doğruladım", "I verified Braille display driver and table settings where present"],
            ["Ayarları dconf ile yedekledim ve giriş ekranında test ettim", "I backed up settings with dconf and tested them on the login screen"],
            ["Sorun giderme komutlarını ve geri dönüş adımlarını belgeledim", "I documented troubleshooting commands and rollback steps"]
          ])
        ]
      ),
      section(
        "video-resources",
        "clapperboard",
        "Videolu kaynaklar ve rehberler",
        "Video sources and guides",
        [
          p(
            `Aşağıdaki iki ana video konuyu iki dilde ele alır: ilki İngilizce olarak Linux'ta Orca ekran okuyucunun temel kullanımını tanıtır; ikincisi Türkçe olarak Pardus üzerinde Orca ekran okuyucu uygulamasını gösterir. Ek videolar İngilizce olarak Orca ekran okuyucuya giriş ve ayarlarını, Türkçe olarak erişilebilir bir Linux dağıtımında Orca panel ayarlarını ele alır.`,
            `The two main videos cover the topic in two languages: the first introduces basic use of the Orca screen reader on Linux in English; the second demonstrates the Orca screen reader application on Pardus in Turkish. The extras introduce the Orca screen reader and its settings in English and cover Orca panel settings on an accessible Linux distribution in Turkish.`
          ),
          videos("", "", "", "", [
            video(
              "ugcaDHSWtaE",
              "Introduction to the Orca screen reader on Linux!",
              "Introduction to the Orca screen reader on Linux!",
              "Colton Loftus (İngilizce)",
              "Colton Loftus (English)",
              "Orca'nın temel gezinme kipleri, değiştirici tuşu ve günlük kullanım kısayollarını uygulamalı olarak tanıtır.",
              "Practically introduces Orca's basic navigation modes, modifier key and everyday shortcuts."
            ),
            video(
              "MZaQNJRvJNA",
              "Pardus Dersleri - Ekran okuyucu Orca uygulaması",
              "Pardus Dersleri - Ekran okuyucu Orca uygulaması",
              "abdullah turgut (Türkçe)",
              "abdullah turgut (Turkish)",
              "Pardus masaüstünde Orca ekran okuyucuyu açmayı, tanıtmayı ve temel kullanımını Türkçe olarak gösterir.",
              "Shows enabling, introducing and basically using the Orca screen reader on the Pardus desktop in Turkish."
            )
          ]),
          videos(
            "Ek videolar",
            "Extra videos",
            `İki ek kaynak: ilki İngilizce olarak Orca ekran okuyucuya ayrıntılı bir giriş sunar; ikincisi Türkçe olarak erişilebilir bir Linux dağıtımında Orca panel ayarlarını gösterir.`,
            `Two extras: the first gives a detailed English introduction to the Orca screen reader; the second demonstrates Orca panel settings on an accessible Linux distribution in Turkish.`,
            [
              video(
                "mDVG0DfwuxQ",
                "Introduction to Orca Screen reader for Linux",
                "Introduction to Orca Screen reader for Linux",
                "ZAccess (İngilizce)",
                "ZAccess (English)",
                "Orca'yı açma, kapatma, tercihler penceresi ve dizüstü klavye düzeni hakkında ayrıntılı bir tanıtım sunar.",
                "Offers a detailed introduction to starting and stopping Orca, the preferences dialog and the laptop keyboard layout."
              ),
              video(
                "g5BJkptDy-M",
                "Accessible Coconut Linux İşletim Sistemi #3: Orca ekran okuyucu panel ayarları",
                "Accessible Coconut Linux İşletim Sistemi #3: Orca ekran okuyucu panel ayarları",
                "Uygulama Akademisi (Türkçe)",
                "Uygulama Akademisi (Turkish)",
                "Erişilebilirlik odaklı bir Linux dağıtımında Orca ekran okuyucunun panel ve tercih ayarlarını Türkçe olarak gösterir.",
                "Demonstrates Orca screen reader panel and preference settings on an accessibility-focused Linux distribution in Turkish."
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
            `Aşağıdaki sekiz resmî kaynak Orca, AT-SPI, masaüstü erişilebilirliği, Braille ve web erişilebilirliği konularında birincil başvuru noktalarıdır. Sürüm farklarını ve masaüstü ortamına özel ayarları kendi dağıtımınızın belgelerinden doğrulayın.`,
            `The eight official resources below are primary references for Orca, AT-SPI, desktop accessibility, Braille and web accessibility. Verify version differences and desktop-specific settings in your own distribution's documentation.`
          ),
          links("", "", [
            ext("https://help.gnome.org/users/orca/stable/", "GNOME Orca Help", "Orca ekran okuyucunun resmî kullanım kılavuzu, kısayollar ve tercihler.", "Official Orca screen reader user guide, shortcuts and preferences."),
            ext("https://gitlab.gnome.org/GNOME/orca", "Orca Repository", "Orca kaynak kodu, sürüm notları ve sorun takibi.", "Orca source code, release notes and issue tracker."),
            ext("https://gitlab.freedesktop.org/accessibility/at-spi2-core", "AT-SPI2 Core", "Erişilebilirlik veri yolu ve AT-SPI2 altyapısının resmî deposu.", "Official repository for the accessibility bus and AT-SPI2 infrastructure."),
            ext("https://wiki.archlinux.org/title/Accessibility", "Arch Wiki: Accessibility", "Masaüstü erişilebilirlik araçları, ekran okuyucu ve yapılandırma notları.", "Desktop accessibility tools, screen reader and configuration notes."),
            ext("https://wiki.debian.org/accessibility", "Debian Accessibility", "Debian üzerinde erişilebilirlik paketleri, kurulum ve topluluk kaynakları.", "Accessibility packages, installation and community resources on Debian."),
            ext("https://www.w3.org/WAI/", "W3C Web Accessibility Initiative", "Web içeriği, bileşenler ve araçlar için uluslararası erişilebilirlik standartları.", "International accessibility standards for web content, components and tools."),
            ext("https://support.mozilla.org/en-US/kb/accessibility-features-firefox", "Firefox Accessibility Features", "Firefox'ta ekran okuyucu, klavye gezinmesi ve erişilebilirlik özellikleri.", "Screen reader, keyboard navigation and accessibility features in Firefox."),
            ext("https://brltty.app/", "BRLTTY", "Braille ekranları destekleyen açık kaynak erişilebilirlik köprüsü.", "Open-source accessibility bridge supporting Braille displays.")
          ])
        ]
      )
    ]
  };

  LP.data.addArticles([guideAccessibility]);

})();
