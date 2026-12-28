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

  var guideDesktop = {
    id: "desktop-customization-personalization-guide",
    category: "install-hardware",
    pinned: true,
    order: 8,
    icon: "palette",
    tone: "plum",
    published: "2026-12-29",
    updated: "2026-12-29",
    readingTime: 51,
    level: L("Orta", "Intermediate"),
    title: L(
      "Temel Masaüstü Özelleştirme ve Kişiselleştirme Rehberi",
      "A Practical Guide to Desktop Customisation and Personalisation on Linux"
    ),
    summary: L(
      "GNOME, XFCE, KDE Plasma ve Hyprland dahil yaygın masaüstü ortamlarında tema, ikon, panel, kompozitör, Wayland bileşeni ve dotfiles ile güvenli biçimde kişiselleştirme yapmayı öğreten ayrıntılı bir rehber.",
      "A detailed guide to customising common desktop environments including GNOME, XFCE, KDE Plasma and Hyprland safely with themes, icons, panels, compositors, Wayland components and dotfiles."
    ),
    highlights: L(
      [
        "GNOME, XFCE, KDE Plasma, Hyprland ve diğer masaüstü ortamlarında temel mimari",
        "Tema, ikon, yazı tipi, panel, kompozitör ve pencere yöneticisi ayarları",
        "Her ortam için çalışan komutlar, yapılandırma örnekleri ve rice tarifleri",
        "Dotfiles repoları, yedekleme, performans, erişilebilirlik ve geri alma"
      ],
      [
        "Core architecture of GNOME, XFCE, KDE Plasma, Hyprland and other desktops",
        "Themes, icons, fonts, panels, compositors and window manager settings",
        "Working commands, configuration examples and rice recipes for each environment",
        "Dotfiles repositories, backups, performance, accessibility and rollback"
      ]
    ),
    tags: L(
      ["Linux", "Masaüstü", "Rice", "GNOME", "XFCE", "Hyprland"],
      ["Linux", "Desktop", "Ricing", "GNOME", "XFCE", "Hyprland"]
    ),
    sections: [
      section(
        "scope",
        "palette",
        "Masaüstü özelleştirme nedir, nereden başlanır?",
        "What is desktop customisation and where do you start?",
        [
          p(
            `Linux masaüstü, görünen yüzeyin altında birbirine bağlı birkaç katmandan oluşur: çekirdek ve sürücüler, görüntü sunucusu veya Wayland bileşeni, pencere yöneticisi, masaüstü ortamı, tema motoru, yazı tipi sistemi ve uygulamalar. Görsel kişiselleştirme bu katmanların bir kısmını değiştirir; iyi bir kullanıcı deneyimi ise hepsinin uyumlu çalışmasına bağlıdır. Bu rehberde amaç yalnızca ekran görüntüsünü güzelleştirmek değil, kendi çalışma düzeninizi daha okunaklı, tutarlı ve hızlı hale getirmektir.`,
            `A Linux desktop consists of several connected layers beneath the visible surface: the kernel and drivers, the display server or Wayland compositor, the window manager, the desktop environment, the theme engine, the font system and applications. Visual customisation changes some of these layers; a good user experience depends on all of them working together. The goal here is not just to make screenshots prettier but to make your working environment more readable, consistent and faster.`
          ),
          table(
            ["Ortam", "Taban / teknoloji", "Kişiselleştirme yaklaşımı"],
            ["Environment", "Base / technology", "Customisation approach"],
            [
              ["GNOME", "GTK 4 / libadwaita, Mutter, Wayland/X11", "Eklentiler, GNOME Tweaks, gsettings ve kullanıcı temaları"],
              ["XFCE", "GTK 3, Xfwm4, X11", "xfconf-query, panel eklentileri, hafif kompozitör ve temalar"],
              ["KDE Plasma", "Qt 6 / KDE Frameworks, KWin, Wayland/X11", "Sistem Ayarları, Global Themes, Kvantum ve KWin efektleri"],
              ["Hyprland", "Wayland compositor, wlroots tabanlı", "Metin tabanlı hyprland.conf, Waybar, Wofi, Mako ve dotfiles"],
              ["Cinnamon / MATE / LXQt", "GTK veya Qt tabanlı klasik masaüstleri", "Kendi ayar araçları, tema ve panel eklentileri"]
            ],
            [
              ["GNOME", "GTK 4 / libadwaita, Mutter, Wayland/X11", "Extensions, GNOME Tweaks, gsettings and user themes"],
              ["XFCE", "GTK 3, Xfwm4, X11", "xfconf-query, panel plugins, lightweight compositing and themes"],
              ["KDE Plasma", "Qt 6 / KDE Frameworks, KWin, Wayland/X11", "System Settings, Global Themes, Kvantum and KWin effects"],
              ["Hyprland", "Wayland compositor, wlroots-based", "Text-based hyprland.conf, Waybar, Wofi, Mako and dotfiles"],
              ["Cinnamon / MATE / LXQt", "Classic GTK- or Qt-based desktops", "Their own settings tools, themes and panel applets"]
            ]
          ),
          p(
            `Kişiselleştirmeye başlamadan önce mevcut oturumunuzun türünü ve kullandığınız masaüstü ortamını öğrenin. Aynı dağıtım üzerinde birden fazla masaüstü ortamı kurulu olabilir; yanlış ortama ait dosyayı düzenlemek ayarların uygulanmamasına veya oturumun bozulmasına yol açar. Aşağıdaki komutlar oturum türünü, masaüstünü ve pencere yöneticisini gösterir.`,
            `Before customising, learn your session type and desktop environment. Several desktop environments may be installed on the same distribution; editing files for the wrong environment can prevent settings from applying or break the session. The commands below show the session type, desktop and window manager.`
          ),
          code(
            "Oturumu tanıma",
            "Identify the session",
            `printf "XDG_SESSION_TYPE=%s\\n" "$XDG_SESSION_TYPE"
printf "XDG_CURRENT_DESKTOP=%s\\n" "$XDG_CURRENT_DESKTOP"
printf "DESKTOP_SESSION=%s\\n" "$DESKTOP_SESSION"
ps -e -o comm= | grep -E "gnome-shell|xfwm4|kwin|Hyprland|sway|cinnamon|mate" | sort -u
inxi -S 2>/dev/null || true`,
            "Çıktıda Hyprland veya sway görürseniz Wayland bileşeni üzerindesiniz; xfwm4 görürseniz XFCE'nin X11 oturumundasınız. Bu bilgi hangi yapılandırma dosyasını düzenleyeceğinizi belirler.",
            "If the output shows Hyprland or sway you are on a Wayland compositor; if it shows xfwm4 you are in XFCE's X11 session. This tells you which configuration file to edit."
          ),
          callout(
            "warn",
            "Önce yedek, sonra deney",
            "Back up first, then experiment",
            "Masaüstü yapılandırması kişisel verilerinize dokunmaz ama bozuk bir tema, imleç veya pencere yöneticisi ayarı oturum açmayı zorlaştırabilir. Değişiklikten önce ilgili ~/.config klasörünü kopyalayın ve en az bir çalışan terminal kısayolunuzun (Ctrl+Alt+T gibi) açıldığından emin olun.",
            "Desktop configuration does not touch your personal files, but a broken theme, cursor or window manager setting can make logging in difficult. Copy the relevant ~/.config folder before a change and make sure a working terminal shortcut such as Ctrl+Alt+T is available."
          )
        ]
      ),
      section(
        "backup-and-xdg",
        "folder",
        "Yedek, dotfiles ve XDG dizin yapısı",
        "Backups, dotfiles and the XDG directory layout",
        [
          p(
            `Linux'ta uygulama ayarlarının çoğu ev dizinindeki gizli nokta dosyalarında veya .config klasöründe tutulur. Tema ve ikonlar için .themes ve .icons, kullanıcı yazı tipleri için .local/share/fonts, komut dosyaları için .local/bin kullanılır. XDG Base Directory belirtimi bu dağılımı standartlaştırır; masaüstü bileşenleri bu klasörleri okur. Dotfiles olarak adlandırılan bu yapılandırma dosyalarını sürüm kontrolünde tutmak, hem geri dönmeyi hem de başka makineye taşımayı kolaylaştırır.`,
            `Most application settings on Linux live in hidden dotfiles in your home directory or in the .config folder. Themes and icons go under .themes and .icons, user fonts under .local/share/fonts and personal scripts under .local/bin. The XDG Base Directory specification standardises this layout and desktop components read these folders. Keeping these configuration files, called dotfiles, under version control makes rollback and moving to another machine easy.`
          ),
          code(
            "Masaüstü yapılandırmasını yedekleme",
            "Back up desktop configuration",
            `mkdir -p ~/desktop-backup
cp -a ~/.config ~/desktop-backup/config
cp -a ~/.themes ~/desktop-backup/themes 2>/dev/null || true
cp -a ~/.icons ~/desktop-backup/icons 2>/dev/null || true
cp -a ~/.local/share/fonts ~/desktop-backup/fonts 2>/dev/null || true
tar -czf ~/desktop-backup-$(date +%F).tar.gz -C ~ desktop-backup
ls -lh ~/desktop-backup-*.tar.gz`,
            "Tüm .config klasörünü kopyalamak büyük uygulama verilerini de taşıyabilir; yalnızca masaüstü ayarlarını yedeklemek isterseniz ilgili alt klasörleri seçin. Arşivi harici bir diske veya güvenli bir konuma kopyalamak iyi bir alışkanlıktır.",
            "Copying all of .config may also include large application data; if you only want desktop settings, back up the relevant subfolders. Copying the archive to an external disk or safe location is good practice."
          ),
          p(
            `Dotfiles yönetimi için üç yaklaşım vardır. Basit yöntem, düzenli aralıklarla yedek klasörü kopyalamaktır. İkinci yöntem, dotfiles klasörünü git deposuna dönüştürmek veya GNU Stow ile ev dizinine sembolik bağlantılar oluşturmaktır. Üçüncü yöntem, chezmoi gibi şablon ve şifreleme destekli araçlar kullanmaktır. Yeni başlayanlar için ayrı bir git deposu ve Stow yeterlidir; her dosyayı elle bağlamak yerine paket mantığıyla yönetirsiniz.`,
            `There are three approaches to managing dotfiles. The simple one is copying a backup folder regularly. The second is making the dotfiles folder a git repository or using GNU Stow to create symlinks into your home directory. The third uses tools such as chezmoi with templates and encryption. For beginners a separate git repository plus Stow is enough; it manages files as packages instead of linking each one by hand.`
          ),
          code(
            "Stow ile dotfiles düzeni",
            "A dotfiles layout with Stow",
            `mkdir -p ~/dotfiles/xfce/.config/xfce4
cp -a ~/.config/xfce4/. ~/dotfiles/xfce/.config/xfce4/
cd ~/dotfiles
git init
git add .
git commit -m "Initial desktop configuration"
sudo apt install stow
stow -d ~/dotfiles -t ~ xfce
tar -czf ~/dotfiles-backup-$(date +%F).tar.gz -C ~ dotfiles`,
            "Stow bir paketi ev dizinine bağlar; var olan dosyanın üzerine yazacaksa uyarı verir. Önce hedefteki dosyaları taşıyın veya kaldırın. Git deposunu uzak bir sunucuya yedeklemek isterseniz erişim anahtarını dosyaya gömmeyin.",
            "Stow links a package into your home directory; it warns before overwriting an existing file. Move or remove target files first. If you want to back up the git repository remotely, do not embed access keys in the repository."
          ),
          checklist([
            ["Değiştireceğim masaüstü yapılandırmasının yedeğini aldım", "I backed up the desktop configuration I am about to change"],
            ["Hangi oturumda ve masaüstü ortamında olduğumu biliyorum", "I know which session and desktop environment I am using"],
            ["Çalışan bir terminal kısayolum ve ikinci bir kullanıcı hesabım var", "I have a working terminal shortcut and a second user account"],
            ["Dotfiles değişikliklerini sürüm kontrolünde tutuyorum", "I keep dotfiles changes under version control"],
            ["Tema ve ikonları yalnızca güvenilir kaynaklardan indiriyorum", "I download themes and icons only from trusted sources"]
          ])
        ]
      ),
      section(
        "themes-fonts",
        "palette",
        "Ortak katman: tema, ikon, imleç ve yazı tipleri",
        "The shared layer: themes, icons, cursors and fonts",
        [
          p(
            `Masaüstü ortamları farklı olsa da tema konusunda ortak kavramlar vardır. GTK tabanlı ortamlar ve uygulamalar GTK tema klasörlerini, Qt tabanlı uygulamalar Qt stil eklentilerini veya Kvantum'u kullanır. GNOME'un yeni uygulamaları libadwaita ile geldiği için eski GTK temalarını her yerde göstermez; bu durumda kullanıcı temaları eklentisi veya uygulama başına tema ayarı gerekir. Tema paketleri çoğunlukla arşiv olarak indirilir ve .themes klasörüne çıkarılır.`,
            `Desktop environments differ, but themes share common concepts. GTK-based environments and apps use GTK theme folders, while Qt apps use Qt style plugins or Kvantum. Newer GNOME apps ship with libadwaita, so legacy GTK themes do not appear everywhere; a user theme extension or per-app theming is needed in that case. Theme packages are usually downloaded as archives and extracted into .themes.`
          ),
          table(
            ["Öğe", "Kullanıcı konumu", "Not"],
            ["Item", "User location", "Note"],
            [
              ["GTK teması", "~/.themes/TemaAdı veya ~/.local/share/themes/TemaAdı", "GTK 3 ve GTK 4 sürümleri ayrı olabilir"],
              ["İkon teması", "~/.icons veya ~/.local/share/icons", "Papirus, Tela, Numix gibi paketler depolarda da bulunur"],
              ["İmleç", "~/.icons/İmleçAdı", "Wayland ve X11 uyumluluğunu kontrol edin"],
              ["Yazı tipleri", "~/.local/share/fonts", "fc-cache -fv ile önbelleği yenileyin"],
              ["Duvar kağıdı", "~/.local/share/backgrounds veya ~/Pictures", "Yüksek çözünürlüklü ve lisansı uygun dosyalar seçin"],
              ["Qt stili", "Kvantum yapılandırması veya qt6ct", "Plasma dışı ortamlarda Kvantum ve qt6ct kullanılır"]
            ],
            [
              ["GTK theme", "~/.themes/ThemeName or ~/.local/share/themes/ThemeName", "GTK 3 and GTK 4 versions may differ"],
              ["Icon theme", "~/.icons or ~/.local/share/icons", "Packages like Papirus, Tela and Numix are also in repositories"],
              ["Cursor", "~/.icons/CursorName", "Check Wayland and X11 compatibility"],
              ["Fonts", "~/.local/share/fonts", "Refresh the cache with fc-cache -fv"],
              ["Wallpaper", "~/.local/share/backgrounds or ~/Pictures", "Choose high-resolution files with a suitable licence"],
              ["Qt style", "Kvantum configuration or qt6ct", "Outside Plasma use Kvantum and qt6ct"]
            ]
          ),
          code(
            "Yazı tipi ve tema kurulumu",
            "Installing fonts and themes",
            `mkdir -p ~/.local/share/fonts ~/.themes ~/.icons
cp Inter.ttf JetBrainsMono.ttf ~/.local/share/fonts/
fc-cache -fv
fc-list | grep -i Inter
unzip Orchis.tar.gz -d ~/.themes/
unzip Papirus.tar.gz -d ~/.icons/
gtk-update-icon-cache ~/.icons/Papirus 2>/dev/null || true`,
            "fc-cache -fv yeni yazı tiplerini sistem önbelleğine ekler. Tema arşivlerinin içinde bazen fazladan bir üst klasör bulunur; .themes altında doğrudan TemaAdı klasörü olmalıdır. Bazı uygulamalar yazı tipi değişikliğini yeniden başlatmadan göstermez.",
            "fc-cache -fv adds new fonts to the system cache. Theme archives sometimes contain an extra parent folder; .themes should directly contain the ThemeName folder. Some apps do not show font changes until restarted."
          ),
          p(
            `Yazı tipleri okunabilirlik ve göz yorgunluğu için tema kadar önemlidir. Ekranınıza uygun boyut ve iyi ipucu verme (hinting) seçenekleri kullanın; yüksek çözünürlüklü ekranlarda ölçekleme ayarlarını masaüstü ortamının ekran ayarlarından yapın. Monospace yazı tipi tercihiniz kodu okumayı kolaylaştırır; arayüz yazı tipi ise Türkçe karakter desteği açısından test edilmelidir. Erişilebilirlik için sistem yazı tipini aşırı küçültmemek, gerekirse büyütme kısayolunu açık bırakmak gerekir.`,
            `Fonts matter as much as themes for readability and eye strain. Use sizes suited to your display and good hinting settings; on high-resolution screens set scaling through the desktop's display settings. A monospace choice makes code easier to read, and your interface font should be tested for Turkish character support. For accessibility, do not make system fonts too small and leave a magnifier shortcut enabled if needed.`
          ),
          callout(
            "info",
            "Flatpak uygulamalarında tema",
            "Theming Flatpak apps",
            "Flatpak uygulamaları sandbox nedeniyle ev dizinindeki tema ve ikon klasörlerini doğrudan göremeyebilir. Çoğu masaüstünde xdg-desktop-portal ayarları ve tema dosyalarının uygun erişimi gerekir; ayrıca uygulamaya özel tema seçmek için Flatseal veya flatpak override kullanılabilir. Tema görünmüyorsa önce Flatpak izinlerini ve uygulamanın GTK/Qt sürümünü kontrol edin.",
            "Flatpak apps may not see theme and icon folders in your home directory directly because of the sandbox. Most desktops need xdg-desktop-portal settings and appropriate access to theme files; Flatseal or flatpak override can also set per-app themes. If a theme does not appear, check Flatpak permissions and the app's GTK/Qt version first."
          )
        ]
      ),
      section(
        "gnome",
        "layout-dashboard",
        "GNOME: eklentiler, GNOME Tweaks, gsettings ve Shell teması",
        "GNOME: extensions, GNOME Tweaks, gsettings and shell theming",
        [
          p(
            `GNOME modern ve sade bir arayüz sunar; kişiselleştirme çoğunlukla GNOME Shell eklentileri, GNOME Tweaks ve gsettings komutlarıyla yapılır. Eklentiler extensions.gnome.org veya Extension Manager uygulamasından kurulur. Her eklentinin GNOME sürümünüzle uyumlu olması gerekir; büyük GNOME yükseltmelerinden sonra bazı eklentiler devre dışı kalabilir ve bu durum oturumun açılmamasına yol açabilir. Eklentileri tek tek etkinleştirerek sorun çıkaranı bulmak en güvenli yöntemdir.`,
            `GNOME offers a modern, minimal interface; customisation mostly happens through GNOME Shell extensions, GNOME Tweaks and gsettings commands. Extensions are installed from extensions.gnome.org or the Extension Manager app. Each extension must support your GNOME version; some extensions break after major GNOME upgrades and that can prevent the session from starting. Enabling extensions one at a time is the safest way to find a problematic one.`
          ),
          table(
            ["Araç", "Ne yapar?", "Kullanım notu"],
            ["Tool", "What it does", "Usage note"],
            [
              ["GNOME Tweaks", "Tema, yazı tipi, pencere düğmeleri, başlangıç uygulamaları", "Önce depodan Tweaks kurun; eski ayarların çoğunu buradan yönetirsiniz"],
              ["Extension Manager", "Eklenti keşfi, kurulumu, açma/kapama", "Eklenti sürümlerini GNOME sürümünüzle doğrulayın"],
              ["User Themes", "Shell temasını değiştirme", "~/.themes klasöründeki GNOME Shell temalarını kullanır"],
              ["Dash to Dock", "Alt panel/dock düzenlemesi", "Otomatik gizleme ve simge boyutu ayarları"],
              ["Blur my Shell", "Panel, dock ve menülerde bulanıklık", "GPU kullanımını artırabilir; zayıf donanımda kapatın"],
              ["Just Perfection", "Üst panel, arama ve animasyon ince ayarları", "Gereksiz öğeleri kaldırmak için kullanışlıdır"]
            ],
            [
              ["GNOME Tweaks", "Themes, fonts, window buttons, startup apps", "Install Tweaks from repositories first; most older settings live here"],
              ["Extension Manager", "Browse, install, enable and disable extensions", "Verify extension versions against your GNOME release"],
              ["User Themes", "Change the shell theme", "Uses GNOME Shell themes in the ~/.themes folder"],
              ["Dash to Dock", "Bottom panel/dock layout", "Auto-hide and icon size controls"],
              ["Blur my Shell", "Blur behind panel, dock and menus", "Increases GPU use; disable on weak hardware"],
              ["Just Perfection", "Top bar, search and animation fine-tuning", "Useful for removing unwanted elements"]
            ]
          ),
          code(
            "GNOME gsettings örnekleri",
            "GNOME gsettings examples",
            `gsettings set org.gnome.desktop.interface gtk-theme "Adwaita-dark"
gsettings set org.gnome.desktop.interface icon-theme "Papirus-Dark"
gsettings set org.gnome.desktop.interface font-name "Inter 11"
gsettings set org.gnome.desktop.interface color-scheme "prefer-dark"
gsettings set org.gnome.desktop.interface enable-animations false
gsettings set org.gnome.desktop.wm.preferences button-layout ":minimize,maximize,close"
gsettings get org.gnome.desktop.interface gtk-theme
dconf dump /org/gnome/ | head -n 40`,
            "gsettings geçerli ayarı değiştirir; get ile kontrol edin. Eski ayarların tamamını dconf dump ile metin olarak saklayabilirsiniz. Hatalı bir değeri geri almak için aynı komutu varsayılan değerle tekrar çalıştırın veya dconf reset kullanın.",
            "gsettings changes the active setting; check it with get. Save your full settings as text with dconf dump. To revert a bad value, run the same command with the default value or use dconf reset."
          ),
          code(
            "Eklenti yönetimi",
            "Managing extensions",
            `gnome-extensions list
gnome-extensions enable user-theme@gnome-shell-extensions.gcampax.github.com
gnome-extensions disable blur-my-shell@aunetx
gnome-extensions info dash-to-dock@micxgx.gmail.com
dconf reset -f /org/gnome/shell/extensions/dash-to-dock/
journalctl --user -b --no-pager | grep -i gnome-shell | tail -n 30`,
            "Eklentileri komut satırından açıp kapatmak, grafik arayüz açılmadığında kurtarma için de kullanılır. Eklenti kimliğini gnome-extensions list çıktısından alın. Sorunlu eklentinin ayarlarını dconf reset -f ile sıfırlayabilirsiniz.",
            "Enabling and disabling extensions from the command line also helps recovery when the graphical interface fails. Take the extension ID from gnome-extensions list. You can reset a problematic extension's settings with dconf reset -f."
          ),
          callout(
            "warn",
            "Eklentileri güncelleme sonrası test edin",
            "Test extensions after upgrades",
            "GNOME büyük sürüm yükseltmesinden sonra uyumsuz bir eklenti oturumu kilitleyebilir. Yükseltmeden önce etkin eklentilerin listesini kaydedin. Sorun olursa Ctrl+Alt+F3 ile TTY'ye geçip kullanıcı olarak giriş yapın ve gnome-extensions disable komutuyla şüpheli eklentiyi kapatın.",
            "After a major GNOME upgrade an incompatible extension can lock the session. Save your enabled extension list before upgrading. If there is a problem, switch to a TTY with Ctrl+Alt+F3, log in as your user and disable the suspect extension with gnome-extensions disable."
          )
        ]
      ),
      section(
        "xfce",
        "monitor",
        "XFCE: hafif, modüler ve xfconf ile yönetilebilir",
        "XFCE: lightweight, modular and manageable with xfconf",
        [
          p(
            `XFCE düşük kaynak kullanımıyla bilinen klasik bir masaüstüdür; panelleri, pencere yöneticisi Xfwm4, masaüstü eklentileri ve ayarları xfconf adlı yapılandırma sisteminde tutulur. Görsel ayarların neredeyse tamamı xfce4-settings-manager arayüzünden yapılabilir, ancak xfconf-query komutu tekrar üretilebilir ayar dosyaları ve betikler için idealdir. XFCE'de tema değişikliği GTK ayarlarına, pencere yöneticisi ayarları ise xfwm4 kanalına yazılır.`,
            `XFCE is a classic desktop known for low resource use; its panels, Xfwm4 window manager, desktop plugins and settings are stored in a configuration system called xfconf. Almost all visual settings are available in xfce4-settings-manager, but the xfconf-query command is ideal for reproducible settings files and scripts. In XFCE theme changes go to the GTK settings channel while window manager changes go to the xfwm4 channel.`
          ),
          code(
            "XFCE tema ve panel komutları",
            "XFCE theme and panel commands",
            `xfconf-query -c xsettings -p /Net/ThemeName -s "Orchis-Dark"
xfconf-query -c xsettings -p /Net/IconThemeName -s "Papirus-Dark"
xfconf-query -c xsettings -p /Gtk/FontName -s "Inter 10"
xfconf-query -c xfwm4 -p /general/use_compositing -s true
xfconf-query -c xfwm4 -p /general/inactive_opacity -s 92
xfconf-query -c xfce4-panel -p /panels/panel-1/background-alpha -s 82
xfconf-query -c xfce4-panel -l
xfconf-query -c xsettings -l | head -n 30`,
            "xfconf-query -s değer atar, -l kanaldaki tüm ayarları listeler. Panele sağ tıklayıp Panel Tercihleri'nden yaptığınız değişiklikler aynı kanala yazılır. Yedek için ~/.config/xfce4 klasörünü veya xfconf-query -c xfce4-panel -l -v çıktısını saklayın.",
            "xfconf-query -s sets a value and -l lists every setting in a channel. Changes made through right-click Panel Preferences write to the same channel. For a backup, save the ~/.config/xfce4 folder or the output of xfconf-query -c xfce4-panel -l -v."
          ),
          table(
            ["Bileşen", "Ne yapar?", "Örnek araç veya ayar"],
            ["Component", "What it does", "Example tool or setting"],
            [
              ["Panel", "Başlatıcı, görev listesi, saat, sistem tepsisi", "xfce4-panel tercihleri, Whisker Menu, Plank"],
              ["Xfwm4", "Pencere başlıkları, gölgeler, kompozitör", "xfwm4-tweaks-settings, xfconf xfwm4 kanalı"],
              ["Masaüstü", "Duvar kağıdı, simgeler, sağ tık menüsü", "xfce4-desktop ayarları, hafif duvar kağıdı aracı"],
              ["Kompozitör", "Gölge, saydamlık, bulanıklık", "Xfwm4 yerleşik kompozitör veya Picom"],
              ["Tema ve ikon", "GTK görünümü, simgeler, imleç", "Orchis, Greybird, Arc, Papirus, Tela"]
            ],
            [
              ["Panel", "Launcher, task list, clock, system tray", "xfce4-panel preferences, Whisker Menu, Plank"],
              ["Xfwm4", "Window titles, shadows, compositor", "xfwm4-tweaks-settings, xfconf xfwm4 channel"],
              ["Desktop", "Wallpaper, icons, context menu", "xfce4-desktop settings, lightweight wallpaper tool"],
              ["Compositor", "Shadows, transparency, blur", "Built-in Xfwm4 compositor or Picom"],
              ["Theme and icons", "GTK appearance, icons, cursors", "Orchis, Greybird, Arc, Papirus, Tela"]
            ]
          ),
          code(
            "XFCE için hafif rice örneği",
            "A lightweight XFCE rice example",
            `xfconf-query -c xfce4-panel -p /panels/panel-1/size -s 34
xfconf-query -c xfce4-panel -p /panels/panel-1/position -s "p=6;x=0;y=0"
xfconf-query -c xfce4-desktop -p /backdrop/screen0/monitor0/workspace0/image-style -s 5
xfconf-query -c xfwm4 -p /general/use_compositing -s true
xfwm4 --replace
picom --config ~/.config/picom/picom.conf --daemon
fc-cache -fv`,
            "Picom kullanmak isterseniz Xfwm4 kompozitörünü kapatıp Picom'u oturum başlangıcına ekleyin; ikisini aynı anda çalıştırmak titremeye yol açar. Monitör adı sisteminize göre değişir; xfconf-query -c xfce4-desktop -p /backdrop -l ile doğru yolu bulun.",
            "If you use Picom, disable the Xfwm4 compositor and add Picom to session startup; running both causes flicker. The monitor name depends on your system; find the right path with xfconf-query -c xfce4-desktop -p /backdrop -l."
          ),
          p(
            `XFCE'de masaüstü simgelerini ve panel eklentilerini azaltmak görsel olarak daha sade bir görünüm verir ve kaynak tüketimini düşürür. Panel için Whisker Menu, Workspace Switcher, PulseAudio Plugin ve System Load Monitor gibi eklentileri kullanabilirsiniz. Duvar kağıdı için hafif bir araç veya xfce4-desktop ayarları yeterlidir; ağır animasyonlu duvar kağıdı bileşenleri düşük donanımda akıcılığı bozabilir. Tema seçerken XFCE'nin GTK 3 uyumlu olduğunu unutmayın; GTK 4 temalarının yalnızca uygulama tarafında etkili olacağını bilerek deneyin.`,
            `Reducing desktop icons and panel plugins in XFCE creates a cleaner look and lowers resource use. Useful panel plugins include Whisker Menu, Workspace Switcher, PulseAudio Plugin and System Load Monitor. A lightweight wallpaper tool or xfce4-desktop settings is enough for wallpapers; heavy animated wallpaper components can hurt smoothness on low-end hardware. Remember XFCE is GTK 3 based when choosing themes; GTK 4 themes may affect only the application side.`
          )
        ]
      ),
      section(
        "kde",
        "settings",
        "KDE Plasma: Global Themes, Kvantum ve KWin ince ayarları",
        "KDE Plasma: Global Themes, Kvantum and KWin fine-tuning",
        [
          p(
            `KDE Plasma en fazla yerleşik kişiselleştirme seçeneği sunan masaüstü ortamıdır. Sistem Ayarları içinde renkler, simgeler, yazı tipleri, pencere dekorasyonları, çalışma alanı efektleri, kısayollar ve panel düzeni ayrı ayrı yönetilir. Global Themes bu bileşenleri tek paket halinde uygular; ancak topluluktan indirilen bir tema bazen arka plan resmini, simgeleri ve renk şemasını birlikte değiştirir. Önce yalnızca bir bileşeni değiştirmek, sorun çıkarsa geri dönmeyi kolaylaştırır.`,
            `KDE Plasma offers the most built-in customisation options. In System Settings, colours, icons, fonts, window decorations, desktop effects, shortcuts and panel layout are managed separately. Global Themes apply these components as one package, but a community theme sometimes changes wallpaper, icons and colour scheme together. Changing one component at a time makes rollback easier if something goes wrong.`
          ),
          table(
            ["Bileşen", "KDE'de karşılığı", "Öneri"],
            ["Component", "Plasma equivalent", "Recommendation"],
            [
              ["Renk şeması", "Sistem Ayarları > Renkler ve Temalar", "Tek renk şeması veya Global Theme olarak uygulayın"],
              ["Pencere dekorasyonu", "Pencere Dekorasyonları", "Başlık düğmelerini ve gölgeleri ayrı ayarlayın"],
              ["Panel ve widget'lar", "Paneli düzenle modu", "Panelleri kilitlemeden önce yedek alın"],
              ["Efektler", "Çalışma Alanı Efektleri", "Zayıf GPU'da bulanıklık ve animasyonları azaltın"],
              ["Qt uygulama stili", "Uygulama Stili, Kvantum", "GTK uygulamalarıyla uyum için ortak yazı tipi seçin"],
              ["Pencere kuralları", "Pencere Yönetimi > Pencere Kuralları", "Belirli uygulamalar için boyut, konum ve çerçeve ayarı"]
            ],
            [
              ["Colour scheme", "System Settings > Colours and Themes", "Apply a single scheme or a Global Theme"],
              ["Window decoration", "Window Decorations", "Set title buttons and shadows separately"],
              ["Panels and widgets", "Edit Mode on the panel", "Back up before unlocking panels"],
              ["Effects", "Desktop Effects", "Reduce blur and animations on weak GPUs"],
              ["Qt app style", "Application Style, Kvantum", "Choose common fonts for consistency with GTK apps"],
              ["Window rules", "Window Management > Window Rules", "Per-app size, position and frame settings"]
            ]
          ),
          code(
            "Plasma komut satırı ayarları",
            "Plasma command-line settings",
            `plasma-apply-colorscheme BreezeDark
plasma-apply-lookandfeel -a org.kde.breezedark.desktop
plasma-apply-wallpaperimage ~/Pictures/wallpaper.jpg
kwriteconfig6 --file kdeglobals --group General --key TerminalApplication org.kde.konsole
kbuildsycoca6 --noincremental
lookandfeeltool --list | head -n 20`,
            "komut adları Plasma 6'da kwriteconfig6 ve kbuildsycoca6 olarak değişti; Plasma 5 kullanıyorsanız 5 sürümlerini deneyin. Sistem Ayarları'ndan yapılan değişiklikler genellikle anında uygulanır, komut satırından yapılanlarda plasma-apply araçlarını tercih edin.",
            "Command names changed to kwriteconfig6 and kbuildsycoca6 in Plasma 6; on Plasma 5 try the 5 versions. Changes made in System Settings usually apply immediately; prefer plasma-apply tools for changes from the command line."
          ),
          p(
            `Kvantum, Qt uygulamalarında ayrıntılı tema ve renk denetimi sunar. Plasma dışı masaüstü ortamlarında da Qt uygulamalarını GTK görünümüne yaklaştırmak için qt6ct ve Kvantum birlikte kullanılabilir. KWin efektlerinde bulanıklık, gölge ve animasyonlar görsel olarak etkileyicidir ancak entegre GPU'larda pil ömrünü ve akıcılığı etkileyebilir. Oyun oynarken veya düşük kaynaklı makinede çalışırken efektleri geçici olarak kapatmak için KWin kısayolu tanımlayabilirsiniz.`,
            `Kvantum provides detailed theme and colour control for Qt apps. On non-Plasma desktops, qt6ct and Kvantum can be used together to make Qt apps look closer to GTK. KWin effects such as blur, shadows and animations look impressive but can affect battery life and smoothness on integrated GPUs. Define a KWin shortcut to temporarily disable effects while gaming or working on a low-resource machine.`
          )
        ]
      ),
      section(
        "hyprland",
        "layers",
        "Hyprland: Wayland bileşeniyle tam kontrol",
        "Hyprland: full control with a Wayland compositor",
        [
          p(
            `Hyprland, Wayland üzerinde çalışan dinamik bir döşeme (tiling) bileşenidir. Masaüstü ortamı paketleri yerine kendi yapılandırma dosyası, pencere kuralları, animasyonları ve eklenti ekosistemiyle gelir. Yapılandırma ~/.config/hypr/hyprland.conf dosyasındadır ve metin tabanlıdır; bu da sürüm kontrolü ve yedeklemeyi kolaylaştırır. Hyprland'i tek başına kurmak yeterli değildir: panel, uygulama başlatıcı, bildirim, duvar kağıdı, ekran kilidi ve oturum yöneticisi için ayrı araçlar seçmeniz gerekir.`,
            `Hyprland is a dynamic tiling compositor running on Wayland. Instead of desktop environment packages it comes with its own configuration file, window rules, animations and plugin ecosystem. The configuration lives in ~/.config/hypr/hyprland.conf and is text based, which makes version control and backups easy. Installing Hyprland alone is not enough: you need to choose separate tools for the panel, launcher, notifications, wallpaper, screen lock and session manager.`
          ),
          table(
            ["Görev", "Yaygın araçlar", "Not"],
            ["Task", "Common tools", "Note"],
            [
              ["Panel / durum çubuğu", "Waybar, eww, hybrid-bar", "Waybar JSON/CSS ile modüler yapılandırılır"],
              ["Uygulama başlatıcı", "Wofi, Rofi, fuzzel", "Wayland uyumlu bir başlatıcı seçin"],
              ["Bildirimler", "Mako, SwayNC, dunst", "Mako hafif ve sade bir seçenektir"],
              ["Duvar kağıdı", "hyprpaper, swww, swaybg", "swww geçiş animasyonları sunar"],
              ["Ekran kilidi / boşta", "hyprlock, hypridle, swaylock", "Önce kilit testini çalıştırın"],
              ["Terminal ve dosya yöneticisi", "kitty, alacritty, foot, nautilus, thunar", "Tema uyumu için ortak yazı tipi ve renk paleti kullanın"]
            ],
            [
              ["Panel / status bar", "Waybar, eww, hybrid-bar", "Waybar is configured with modular JSON and CSS"],
              ["Application launcher", "Wofi, Rofi, fuzzel", "Choose a Wayland-compatible launcher"],
              ["Notifications", "Mako, SwayNC, dunst", "Mako is a light, minimal option"],
              ["Wallpaper", "hyprpaper, swww, swaybg", "swww offers transition animations"],
              ["Screen lock / idle", "hyprlock, hypridle, swaylock", "Test locking before relying on it"],
              ["Terminal and file manager", "kitty, alacritty, foot, nautilus, thunar", "Use a shared font and colour palette for consistency"]
            ]
          ),
          code(
            "Hyprland temel yapılandırma örneği",
            "Basic Hyprland configuration example",
            `monitor = , preferred, auto, 1
$mainMod = SUPER

exec-once = waybar
exec-once = hyprpaper
exec-once = mako

general {
  gaps_in = 4
  gaps_out = 8
  border_size = 2
  col.active_border = rgba(cba6f7ff) rgba(89b4faff) 45deg
  col.inactive_border = rgba(45475aff)
}

decoration {
  rounding = 10
  blur {
    enabled = true
    size = 6
    passes = 2
  }
}

input {
  kb_layout = tr
  follow_mouse = 1
  touchpad {
    natural_scroll = true
  }
}

bind = $mainMod, RETURN, exec, kitty
bind = $mainMod, Q, killactive,
bind = $mainMod, R, exec, wofi --show drun
bind = $mainMod, L, exec, hyprlock`,
            "Bu dosya bir başlangıç iskeletidir; monitör adı, çalışma alanı kısayolları ve pencere kuralları kişiye göre değişir. Değişiklikten sonra hyprctl reload komutuyla yeniden yükleyebilirsiniz. Yapılandırmada tırnak içinde değişken kullanmıyorsanız dosyayı bash gibi çalıştırmayın; Hyprland kendi sözdizimini okur.",
            "This file is a starter skeleton; monitor names, workspace shortcuts and window rules vary per user. Reload after changes with hyprctl reload. Do not run the file like a bash script; Hyprland parses its own syntax."
          ),
          code(
            "Waybar ve Hyprland kontrol komutları",
            "Waybar and Hyprland control commands",
            `hyprctl monitors
hyprctl clients
hyprctl reload
hyprctl dispatch workspace 2
hyprpaper --version 2>/dev/null || true
swww-daemon
swww img ~/Pictures/wallpaper.png
systemctl --user status waybar 2>/dev/null || true`,
            "hyprctl reload yapılandırmayı okur ve hataları terminale yazar. Waybar systemd kullanıcı servisi olarak çalışmıyorsa ~/.config/systemd/user/waybar.service oluşturabilir veya exec-once satırında başlatabilirsiniz. Waybar açılmıyorsa terminalden waybar komutunu çalıştırıp hata mesajını okuyun.",
            "hyprctl reload reads the configuration and prints errors to the terminal. If Waybar is not running as a systemd user service, create ~/.config/systemd/user/waybar.service or start it from exec-once. If Waybar fails to start, run waybar in a terminal and read the error."
          ),
          callout(
            "warn",
            "Wayland'de ekran paylaşımı ve portal",
            "Screen sharing and portals on Wayland",
            "Hyprland altında ekran paylaşımı, ekran yakalama ve bazı dosya seçicileri xdg-desktop-portal-hyprland ve PipeWire üzerinden çalışır. Portal servisleri kurulu değilse uygulamalar ekranı göremez. OBS, tarayıcı veya görüntülü görüşme kullanacaksanız portal paketlerini kurup oturumu yeniden başlatın.",
            "Under Hyprland, screen sharing, capture and some file pickers work through xdg-desktop-portal-hyprland and PipeWire. If portal services are missing, apps cannot see the screen. If you use OBS, a browser or video calls, install the portal packages and restart the session."
          )
        ]
      ),
      section(
        "other-desktops",
        "grid-2x2",
        "Cinnamon, MATE, LXQt ve diğer masaüstleri",
        "Cinnamon, MATE, LXQt and other desktops",
        [
          p(
            `GNOME, XFCE, KDE ve Hyprland dışında Cinnamon, MATE, LXQt, Budgie ve Pantheon gibi ortamlar da yaygındır. Bunların çoğu temel tema ve pencere yöneticisi ayarlarını kendi ayar araçlarından yönetir; GTK veya Qt tabanlı olduklarından tema, ikon ve yazı tipi ayarları diğer ortamlarla benzer biçimde uygulanabilir. Fark, panel eklentileri, masaüstü bileşenleri ve eklenti mağazalarının isimleridir.`,
            `Besides GNOME, XFCE, KDE and Hyprland, environments such as Cinnamon, MATE, LXQt, Budgie and Pantheon are also common. Most manage theme and window manager settings through their own tools; because they are GTK or Qt based, theme, icon and font settings apply in much the same way as other desktops. The difference lies in panel applets, desktop components and extension store names.`
          ),
          table(
            ["Ortam", "Taban", "Kişiselleştirme araçları"],
            ["Environment", "Base", "Customisation tools"],
            [
              ["Cinnamon", "GTK, Muffin pencere yöneticisi", "Temalar, Eklentiler, Masaüstü Bileşenleri, Panel düzeni"],
              ["MATE", "GTK, Marco pencere yöneticisi", "Görünüm, MATE Tweak, Panel ve masaüstü ayarları"],
              ["LXQt", "Qt, Openbox veya KWin", "LXQt Ayarları, Qt stil eklentisi, Kvantum"],
              ["Budgie", "GTK, Budgie masaüstü", "Budgie Ayarları, tema ve panel eklentileri"],
              ["Pantheon", "GTK, Gala pencere yöneticisi", "System Settings, tema ve dock ayarları"]
            ],
            [
              ["Cinnamon", "GTK, Muffin window manager", "Themes, Applets, Desklets, panel layout"],
              ["MATE", "GTK, Marco window manager", "Appearance, MATE Tweak, panel and desktop settings"],
              ["LXQt", "Qt, Openbox or KWin", "LXQt Settings, Qt style plugin, Kvantum"],
              ["Budgie", "GTK, Budgie desktop", "Budgie Settings, themes and panel applets"],
              ["Pantheon", "GTK, Gala window manager", "System Settings, theme and dock settings"]
            ]
          ),
          p(
            `Bu ortamlarda en sık yapılan hata, farklı masaüstleri için hazırlanmış tema ve bileşenleri karıştırmaktır. Örneğin GNOME Shell eklentileri Cinnamon'da çalışmaz; Cinnamon eklentileri de GNOME'da görünmez. Tema aileleri genellikle ortam adına göre sürüm içerir: Orchis'in GTK, GNOME Shell ve Kvantum sürümleri ayrıdır. Uygulama pencereleriyle panel ve menülerin aynı görünmesini istiyorsanız doğru sürümleri eşleştirin.`,
            `The most common mistake in these environments is mixing themes and components built for different desktops. For example GNOME Shell extensions do not run on Cinnamon and Cinnamon applets do not appear on GNOME. Theme families often ship versions per desktop: Orchis has separate GTK, GNOME Shell and Kvantum builds. Match the right variants if you want app windows, panels and menus to look consistent.`
          ),
          code(
            "GTK ve Qt görünümünü eşitleme",
            "Matching GTK and Qt appearance",
            `command -v kvantummanager || true
command -v qt6ct || true
QT_QPA_PLATFORMTHEME=qt6ct
GTK_THEME=Orchis-Dark
export QT_QPA_PLATFORMTHEME QT_THEME GTK_THEME
printenv | grep -E "QT_QPA_PLATFORMTHEME|GTK_THEME" || true`,
            "Masaüstü ortamına göre bu değişkenleri oturum profilinde veya ayar aracında tanımlayın. Kvantum ve qt6ct paket adları dağıtıma göre değişebilir. Ortak yazı tipi seçmek, farklı araç setlerini görsel olarak birbirine yaklaştırmanın en kolay yoludur.",
            "Define these variables in your session profile or settings tool according to your desktop. Kvantum and qt6ct package names vary by distribution. Choosing a shared font is the easiest way to bring different toolkits visually closer."
          )
        ]
      ),
      section(
        "rice-sources",
        "github",
        "Rice ekosistemi ve güvenilir dotfiles repoları",
        "The ricing ecosystem and trusted dotfiles repositories",
        [
          p(
            `Linux topluluğunda masaüstünü estetik ve işlevsel olarak yeniden düzenlemeye rice denir. Rice repolari hazır renk paletleri, panel yapılandırmaları, pencere yöneticisi ayarları ve duvar kağıtları sunar. Bu repolar ilham almak için harikadır ancak olduğu gibi kopyalamak çoğu zaman uyumsuzluk getirir: ekran çözünürlüğü, monitör adı, yazı tipi, uygulama listesi ve donanım farklıdır. Bir repodaki dosyaları inceleyip kendi yapılandırmanıza parça parça uyarlamak en sağlıklı yoldur.`,
            `In the Linux community, rearranging a desktop for aesthetics and function is called ricing. Rice repositories provide ready colour palettes, panel configurations, window manager settings and wallpapers. They are excellent for inspiration, but copying them wholesale often causes mismatches because screen resolution, monitor names, fonts, app lists and hardware differ. The healthiest path is to inspect the files and adapt them piece by piece to your own configuration.`
          ),
          table(
            ["Kaynak türü", "Örnekler", "Ne için kullanılır?"],
            ["Source type", "Examples", "What it is used for"],
            [
              ["Resmi tema aileleri", "Catppuccin, Nord, Gruvbox, Tokyo Night, Rosé Pine, Dracula", "Tutarlı renk paletleri ve çok sayıda uygulama desteği"],
              ["Dotfiles depoları", "JaKooLit/Hyprland-Dots, prasanthrangan/hyprdots, çeşitli kullanıcı repoları", "Hazır Hyprland, Waybar, Wofi ve terminal yapılandırmaları"],
              ["Topluluk galerileri", "r/unixporn, GitHub dotfiles araması", "Ekran görüntüsü ve yapılandırma ilhamı"],
              ["Masaüstü özel depolar", "GNOME Look, XFCE Look, KDE Store", "Tema, ikon, imleç ve duvar kağıdı paketleri"],
              ["Duvar kağıdı kaynakları", "Unsplash, Wikimedia Commons, kişisel koleksiyonlar", "Yüksek çözünürlüklü ve lisansı uygun görseller"]
            ],
            [
              ["Official theme families", "Catppuccin, Nord, Gruvbox, Tokyo Night, Rosé Pine, Dracula", "Consistent colour palettes with broad app support"],
              ["Dotfiles repositories", "JaKooLit/Hyprland-Dots, prasanthrangan/hyprdots, various user repos", "Ready-made Hyprland, Waybar, Wofi and terminal configs"],
              ["Community galleries", "r/unixporn, GitHub dotfiles search", "Screenshots and configuration inspiration"],
              ["Desktop-specific stores", "GNOME Look, XFCE Look, KDE Store", "Theme, icon, cursor and wallpaper packs"],
              ["Wallpaper sources", "Unsplash, Wikimedia Commons, personal collections", "High-resolution images with suitable licences"]
            ]
          ),
          p(
            `Bir dotfiles deposunu denemeden önce içindeki kurulum betiklerini okuyun. Özellikle curl veya wget ile indirilip çalıştırılan betikler, sudo isteyen adımlar ve kullanıcı dizininizdeki mevcut dosyaların üzerine yazabilecek kopyalama komutları dikkat gerektirir. Depoyu önce ayrı bir klasöre klonlayın, README ve kurulum dosyalarını inceleyin, gerekiyorsa yapılandırmaları elle kopyalayın. Lisans dosyasını da kontrol edin; bazı repolar içeriklerini yeniden dağıtım için farklı lisanslarla paylaşır.`,
            `Before trying a dotfiles repository, read its install scripts. Scripts downloaded and run with curl or wget, steps that ask for sudo and copy commands that may overwrite existing files in your home need particular care. Clone the repository into a separate folder first, read the README and install files, and copy configurations manually if needed. Check the licence too; some repositories license their content differently for redistribution.`
          ),
          code(
            "Dotfiles deposunu güvenli inceleme",
            "Inspecting a dotfiles repository safely",
            `mkdir -p ~/rice-lab
git clone --depth 1 https://github.com/JaKooLit/Hyprland-Dots ~/rice-lab/hyprland-dots
find ~/rice-lab/hyprland-dots -maxdepth 2 -type f | head -n 40
sed -n "1,160p" ~/rice-lab/hyprland-dots/README.md
find ~/rice-lab/hyprland-dots -name "*.sh" -print
tar -czf ~/before-rice-$(date +%F).tar.gz -C ~ .config .themes .icons 2>/dev/null || true`,
            "Depoyu doğrudan ev dizinine klonlamak yerine önce laboratuvar klasörüne indirin. Kurulum betiklerini çalıştırmadan önce içeriğini okuyun. Denemeden önce mevcut yapılandırmanızı arşivleyin; sorun çıkarsa geri dönmek için bu arşiv yeterlidir.",
            "Clone into a lab folder instead of your home directory directly. Read install scripts before running them. Archive your current configuration before trying anything; this archive is enough for rollback if something goes wrong."
          ),
          links("Bu rehberle birlikte okuyun", "Read together with this guide", [
            pageLink(
              "article",
              "wayland-vs-x11-guide",
              "Wayland ve X11 karşılaştırması",
              "Wayland vs X11",
              "Oturum türü, portal, ekran paylaşımı ve sürücü farklarını anlamak için.",
              "Understand session type, portals, screen sharing and driver differences."
            ),
            pageLink(
              "article",
              "linux-terminal-guide",
              "Linux terminaline pratik başlangıç",
              "A practical introduction to the Linux terminal",
              "Dotfiles, kabuk yapılandırması ve komut satırı alışkanlıkları için.",
              "For dotfiles, shell configuration and command-line habits."
            )
          ])
        ]
      ),
      section(
        "recipes",
        "sparkles",
        "Her masaüstü için somut rice tarifleri",
        "Concrete rice recipes for each desktop",
        [
          p(
            `Aşağıdaki tarifler tek bir doğru görünüm tanımlamaz; her biri kendi zevkinize göre değiştirebileceğiniz başlangıç noktalarıdır. Ortak ilke aynıdır: önce tek bir tema ailesi ve sınırlı bir renk paleti seçin, ardından simgeleri, yazı tiplerini, paneli ve duvar kağıdını bu palete uyarlayın. Aynı anda birden fazla tema ailesini karıştırmak görsel karmaşaya yol açar.`,
            `The recipes below do not define one correct look; each is a starting point you can change to taste. The shared principle is the same: pick one theme family and a small colour palette first, then adapt icons, fonts, the panel and wallpaper to it. Mixing several theme families at once creates visual clutter.`
          ),
          table(
            ["Masaüstü", "Tema ve ikon", "Panele ve pencereye dokunuş", "Hedef görünüm"],
            ["Desktop", "Theme and icons", "Panel and window touch", "Target look"],
            [
              ["GNOME", "Adwaita-dark veya Orchis-Dark, Papirus-Dark, Inter", "Dash to Dock, Blur my Shell, Just Perfection ile üst panel sadeleştirme", "Modern, koyu, az öğeli"],
              ["XFCE", "Orchis-Dark veya Greybird, Papirus-Dark, Inter", "34 px panel, Whisker Menu, Plank, Picom ile hafif bulanıklık", "Klasik ve hızlı"],
              ["KDE Plasma", "BreezeDark veya Kvantum Catppuccin, Papirus, Inter", "Tek panel, sade sistem tepsisi, KWin gölge ve bulanıklık", "Bütünleşik ve ayarlanabilir"],
              ["Hyprland", "Catppuccin Mocha, JetBrains Mono, kitty, Waybar", "4-8 px boşluk, yuvarlatılmış kenarlar, Wofi ve Mako", "Döşeme, klavye odaklı"]
            ],
            [
              ["GNOME", "Adwaita-dark or Orchis-Dark, Papirus-Dark, Inter", "Simplify the top bar with Dash to Dock, Blur my Shell and Just Perfection", "Modern, dark, minimal"],
              ["XFCE", "Orchis-Dark or Greybird, Papirus-Dark, Inter", "34 px panel, Whisker Menu, Plank, light blur with Picom", "Classic and fast"],
              ["KDE Plasma", "BreezeDark or Kvantum Catppuccin, Papirus, Inter", "Single panel, clean system tray, KWin shadows and blur", "Integrated and configurable"],
              ["Hyprland", "Catppuccin Mocha, JetBrains Mono, kitty, Waybar", "4-8 px gaps, rounded borders, Wofi and Mako", "Tiling, keyboard-first"]
            ]
          ),
          steps([
            ["renk paletinizi ve duvar kağıdınızı seçin; tek bir baskın renk kullanın", "Choose your colour palette and wallpaper; use one dominant accent colour"],
            ["tema ailesini GTK, Qt ve varsa Shell sürümleriyle birlikte kurun", "Install the theme family with its GTK, Qt and shell variants when available"],
            ["ikon ve imleç temasını aynı aileden seçin; yazı tipini iki boyutta sınırlayın", "Pick an icon and cursor theme from the same family; limit fonts to two sizes"],
            ["paneli sadeleştirin: yalnızca gerçekten kullandığınız öğeleri bırakın", "Simplify the panel: keep only the items you actually use"],
            ["kompozitör ve animasyon ayarlarını donanımınıza göre ayarlayın", "Tune compositor and animation settings for your hardware"],
            ["değişiklikleri birer birer uygulayıp her adımda oturumu test edin", "Apply changes one at a time and test the session after each step"],
            ["çalışan yapılandırmayı dotfiles deposuna kaydedin", "Save the working configuration to your dotfiles repository"]
          ]),
          code(
            "GNOME için sade rice örneği",
            "Minimal GNOME rice example",
            `gsettings set org.gnome.desktop.interface color-scheme "prefer-dark"
gsettings set org.gnome.desktop.interface gtk-theme "Orchis-Dark"
gsettings set org.gnome.desktop.interface icon-theme "Papirus-Dark"
gsettings set org.gnome.desktop.interface font-name "Inter 11"
gsettings set org.gnome.desktop.interface enable-animations false
gnome-extensions enable user-theme@gnome-shell-extensions.gcampax.github.com
gnome-extensions enable dash-to-dock@micxgx.gmail.com
gnome-extensions list --enabled`,
            "Blur my Shell ve Just Perfection gibi eklentileri Extension Manager'dan kurup yalnızca gerekli özelliklerini açın. Her eklentiyi tek tek etkinleştirmek sorun çıkaranı bulmayı kolaylaştırır.",
            "Install extensions such as Blur my Shell and Just Perfection from Extension Manager and enable only the features you need. Enabling each extension one at a time makes it easy to find a problematic one."
          ),
          code(
            "Hyprland için Catppuccin esintili renk paleti",
            "A Catppuccin-inspired palette for Hyprland",
            `general {
  gaps_in = 5
  gaps_out = 10
  border_size = 2
  col.active_border = rgba(cba6f7ff) rgba(89b4faff) 45deg
  col.inactive_border = rgba(45475aff)
}
decoration {
  rounding = 12
  active_opacity = 1.0
  inactive_opacity = 0.96
  blur {
    enabled = true
    size = 6
    passes = 2
    new_optimizations = true
  }
}
bind = SUPER, SPACE, exec, wofi --show drun
bind = SUPER, B, exec, firefox
bind = SUPER, T, exec, kitty
bind = SUPER, Q, killactive,`,
            "Bu parçayı ~/.config/hypr/hyprland.conf içindeki ilgili bölümlere ekleyin. Renk kodlarını değiştirmek için palet dosyanızı kullanın; tüm uygulamalarda aynı renkleri tercih edin. Waybar CSS dosyasında da aynı renk değişkenlerini kullanmak bütünlüğü artırır.",
            "Add these sections to the matching blocks in ~/.config/hypr/hyprland.conf. Use your palette file to change colour codes and prefer the same colours across apps. Using the same colour variables in your Waybar CSS improves consistency."
          )
        ]
      ),
      section(
        "performance-accessibility",
        "zap",
        "Performans, pil ömrü ve erişilebilirlik dengesi",
        "Balancing performance, battery life and accessibility",
        [
          p(
            `Görsel efektler her zaman bedava değildir: bulanıklık, gölge, animasyon ve yüksek çözünürlüklü duvar kağıtları GPU ve CPU kullanır. Dizüstü bilgisayarda pil ömrünü uzatmak veya eski donanımda akıcılığı korumak için efektleri kapatmak ya da azaltmak gerekebilir. Ancak erişilebilirlik özelliklerini kapatmadan önce dikkat edin: yüksek kontrast, büyük yazı tipi, ekran okuyucu ve klavye odak göstergesi bazı kullanıcılar için zorunludur.`,
            `Visual effects are not free: blur, shadows, animations and high-resolution wallpapers consume GPU and CPU. To extend battery life on a laptop or keep old hardware responsive, you may need to reduce or disable effects. Be careful before turning off accessibility features, however: high contrast, large fonts, screen readers and keyboard focus indicators are essential for some users.`
          ),
          table(
            ["Ayar", "Performans etkisi", "Erişilebilirlik etkisi", "Öneri"],
            ["Setting", "Performance impact", "Accessibility impact", "Recommendation"],
            [
              ["Bulanıklık / blur", "GPU üzerinde belirgin yük", "Genellikle düşük", "Zayıf GPU'da kapatın"],
              ["Animasyonlar", "CPU/GPU ve pil tüketimi", "Hareket hassasiyeti için azaltmak iyi olabilir", "Azalt veya kapat seçeneğini kullanın"],
              ["Yüksek yenileme hızı", "GPU ve pil", "Hareket hassasiyetinde rahatsız edebilir", "Masaüstünde düşük, oyunda yüksek tutun"],
              ["Büyük yazı tipi / ölçekleme", "Neredeyse yok", "Okunabilirlik için kritik", "Keskinliği bozmayan tam sayı ölçek seçin"],
              ["Yüksek kontrast teması", "Yok", "Görme güçlüğü için kritik", "Koyu temada bile yeterli kontrastı koruyun"]
            ],
            [
              ["Blur", "Noticeable GPU load", "Usually low", "Disable on weak GPUs"],
              ["Animations", "CPU/GPU and battery use", "Reducing can help motion sensitivity", "Use the reduce or disable option"],
              ["High refresh rate", "GPU and battery", "May be uncomfortable with motion sensitivity", "Keep low on desktop and high in games"],
              ["Large font / scaling", "Almost none", "Critical for readability", "Choose integer scaling without blur"],
              ["High-contrast theme", "None", "Critical for low vision", "Maintain enough contrast even in dark themes"]
            ]
          ),
          code(
            "Erişilebilirlik ayarlarını hızlı kontrol etme",
            "Quick accessibility setting checks",
            `gsettings get org.gnome.desktop.interface enable-animations 2>/dev/null || true
gsettings get org.gnome.desktop.interface text-scaling-factor 2>/dev/null || true
gsettings get org.gnome.desktop.a11y.applications screen-magnifier-enabled 2>/dev/null || true
xfconf-query -c xsettings -p /Xft/Antialias 2>/dev/null || true
printf "%s\\n" "$XDG_SESSION_TYPE"`,
            "Her masaüstü aynı anahtarları kullanmaz. GNOME'da Erişilebilirlik menüsünden, XFCE'de Ayarlar Yöneticisi'nden, Plasma'da Sistem Ayarları > Erişilebilirlik bölümünden ilgili seçenekleri açabilirsiniz. Ayarları değiştirdikten sonra ekran okuyucu veya büyüteç gibi araçlarla test edin.",
            "Not every desktop uses the same keys. Enable options in GNOME's Accessibility menu, XFCE Settings Manager or Plasma System Settings > Accessibility. After changing settings, test with tools such as a screen reader or magnifier."
          ),
          callout(
            "tip",
            "Düşük donanımda sade görünüm daha hızlıdır",
            "A simple look is faster on low-end hardware",
            "Bir masaüstünü güzelleştirmek için birden fazla kompozitör, animasyonlu arka plan ve yüksek çözünürlüklü efekt kullanmak zorunda değilsiniz. Tek renk paleti, iyi seçilmiş bir yazı tipi ve sade bir panel çoğu zaman en şık ve en hızlı sonucu verir.",
            "You do not need multiple compositors, animated backgrounds and heavy effects to make a desktop attractive. One colour palette, a well-chosen font and a clean panel often give the most elegant and fastest result."
          )
        ]
      ),
      section(
        "troubleshooting",
        "alert-circle",
        "Sorun giderme: bozuk oturum, siyah ekran ve uygulanmayan temalar",
        "Troubleshooting: broken sessions, black screens and themes that do not apply",
        [
          table(
            ["Belirti", "Olası neden", "Çözüm"],
            ["Symptom", "Likely cause", "Fix"],
            [
              ["Oturum açılmıyor veya siyah ekran", "Bozuk tema, imleç, eklenti veya pencere yöneticisi ayarı", "TTY'ye geçip son değiştirilen yapılandırmayı yedekten geri alın"],
              ["Tema uygulanmıyor", "Yanlış klasör, eksik GTK sürümü veya Flatpak sandbox", "Klasör yapısını, tema sürümünü ve Flatpak izinlerini kontrol edin"],
              ["İkonlar kayboldu", "Eksik ikon önbelleği veya yanlış tema adı", "gtk-update-icon-cache ve doğru tema adını kontrol edin"],
              ["Yazı tipleri bozuk görünüyor", "Yazı tipi önbelleği veya ölçekleme", "fc-cache -fv ve ekran ölçekleme ayarlarını düzeltin"],
              ["Hyprland açılmıyor", "hyprland.conf sözdizimi veya portal çakışması", "hyprctl veya TTY'den hata günlüğünü okuyup yapılandırmayı geri alın"],
              ["Waybar görünmüyor", "Yanlış yapılandırma veya çalışmayan servis", "Terminalden waybar çalıştırıp hatayı okuyun"],
              ["Eklenti çöktü", "GNOME sürümüyle uyumsuz eklenti", "gnome-extensions disable ile kapatın, dconf ayarını sıfırlayın"]
            ],
            [
              ["Session will not start or black screen", "Broken theme, cursor, extension or window manager setting", "Switch to a TTY and restore the last changed config from backup"],
              ["Theme does not apply", "Wrong folder, missing GTK version or Flatpak sandbox", "Check folder layout, theme version and Flatpak permissions"],
              ["Icons disappeared", "Missing icon cache or wrong theme name", "Run gtk-update-icon-cache and check the exact theme name"],
              ["Fonts look wrong", "Font cache or scaling", "Run fc-cache -fv and fix display scaling"],
              ["Hyprland will not start", "hyprland.conf syntax or portal conflict", "Read logs with hyprctl or from a TTY and restore the config"],
              ["Waybar is missing", "Invalid config or service not running", "Run waybar in a terminal and read the error"],
              ["Extension crashed", "Extension incompatible with GNOME release", "Disable with gnome-extensions disable and reset its dconf folder"]
            ]
          ),
          code(
            "Kurtarma ve sıfırlama komutları",
            "Recovery and reset commands",
            `tty
mv ~/.config/hypr/hyprland.conf ~/.config/hypr/hyprland.conf.bak
cp -a ~/desktop-backup/config/xfce4 ~/.config/xfce4
dconf reset -f /org/gnome/shell/extensions/
gnome-extensions disable user-theme@gnome-shell-extensions.gcampax.github.com
xfconf-query -c xfce4-panel -r -p /panels/panel-1/background-alpha
fc-cache -fv
journalctl --user -b --no-pager | tail -n 80`,
            "TTY'ye geçmek için Ctrl+Alt+F3 veya Ctrl+Alt+F2 kullanın; kullanıcı adınız ve parolanızla giriş yapıp masaüstü komutlarını çalıştırabilirsiniz. Bozuk yapılandırmayı silmek yerine adını değiştirip saklamak, sorunu sonradan incelemenizi sağlar.",
            "Use Ctrl+Alt+F3 or Ctrl+Alt+F2 to switch to a TTY; log in with your username and password and run desktop commands there. Renaming a broken config instead of deleting it lets you inspect the problem later."
          ),
          callout(
            "warn",
            "Kurtarma hesabı ve terminal kısayolu",
            "Keep a recovery account and terminal shortcut",
            "Masaüstü kişiselleştirmesine başlamadan önce ikinci bir yönetici kullanıcı hesabı oluşturun ve Ctrl+Alt+T gibi bir terminal kısayolunun çalıştığını doğrulayın. Oturum açılamadığında TTY erişimi ve yedek yapılandırma çoğu sorunu çözer.",
            "Create a second administrator user account before starting desktop customisation and confirm a terminal shortcut such as Ctrl+Alt+T works. When a session will not start, TTY access and a backed-up configuration solve most problems."
          )
        ]
      ),
      section(
        "maintenance-and-security",
        "shield-check",
        "Geri alma, güncelleme ve güvenli kişiselleştirme alışkanlıkları",
        "Rollback, updates and safe customisation habits",
        [
          p(
            `Masaüstü kişiselleştirmesi eğlencelidir ancak güvenilirliği ikinci plana atmamak gerekir. Tema ve eklentileri yalnızca güvenilir kaynaklardan indirin; tanımadığınız sitelerden gelen arşivleri çalıştırmadan önce içeriğini listeleyin. Eklenti ve tema paketlerinin lisansına ve kaynağına dikkat edin. Kendi dotfiles deponuzu git ile yönetmek, bozulan bir ayarı tek komutla geri almanızı sağlar.`,
            `Desktop customisation is fun, but do not put reliability second. Download themes and extensions only from trusted sources; list the contents of archives from unfamiliar sites before using them. Pay attention to the licence and origin of theme and extension packages. Managing your own dotfiles repository with git lets you revert a broken change with one command.`
          ),
          bulletList([
            ["Her büyük değişiklikten önce yedek alın ve tek adımda geri dönebileceğiniz bir planınız olsun", "Back up before every major change and keep a one-step rollback plan"],
            ["Eklentileri GNOME sürümünüzle uyumlu tutun; gereksiz olanları kaldırın", "Keep extensions compatible with your GNOME release and remove unused ones"],
            ["Birden fazla kompozitörü aynı anda çalıştırmayın", "Do not run multiple compositors at the same time"],
            ["Tanımadığınız kurulum betiklerini çalıştırmadan önce okuyun", "Read unfamiliar install scripts before running them"],
            ["Tema ve duvar kağıtlarının lisansına dikkat edin", "Check the licence of themes and wallpapers"],
            ["Sistem güncellemelerinden sonra oturumu yeniden başlatıp temel kısayolları test edin", "After system updates restart the session and test basic shortcuts"],
            ["Kullandığınız config dosyalarını düzenli olarak dotfiles deposuna kaydedin", "Save the config files you use to your dotfiles repository regularly"]
          ]),
          callout(
            "info",
            "Tek bir palet, çok az bağımlılık",
            "One palette, few dependencies",
            "Profesyonel görünen bir masaüstü çok sayıda eklenti ve tema yığınıyla değil, tutarlı bir renk paleti, okunaklı yazı tipleri ve iyi düşünülmüş kısayollarla oluşur. Her yeni eklenti bir güncelleme riski ve bakım yükü demektir. Yalnızca gerçekten kullandığınız bileşenleri tutun.",
            "A professional-looking desktop comes from a consistent colour palette, readable fonts and thoughtful shortcuts, not from piling on extensions and themes. Every new extension adds update risk and maintenance cost. Keep only the components you genuinely use."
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
            `Aşağıdaki iki ana video masaüstü özelleştirmeyi iki dilde gösterir: ilki İngilizce olarak GNOME masaüstünü tema, ikon ve eklentilerle yeniden düzenlemeyi anlatır; ikincisi Türkçe olarak Hyprland'i sıfırdan yapılandırmayı gösterir. Ek videolar İngilizce olarak XFCE kişiselleştirmesini, Türkçe olarak GNOME eklentileriyle masaüstünü güzelleştirmeyi ele alır.`,
            `The two main videos demonstrate desktop customisation in two languages: the first explains reworking a GNOME desktop with themes, icons and extensions in English; the second shows configuring Hyprland from scratch in Turkish. The extras cover XFCE customisation in English and improving the GNOME desktop with extensions in Turkish.`
          ),
          videos("", "", "", "", [
            video(
              "uUg6OEswN9E",
              "Making Gnome Look Better | GNOME Customization Guide",
              "Making Gnome Look Better | GNOME Customization Guide",
              "NH Soft (İngilizce)",
              "NH Soft (English)",
              "GNOME Tweaks, kullanıcı temaları, eklentiler ve dock ayarlarıyla GNOME görünümünü baştan düzenler.",
              "Reworks the GNOME look with GNOME Tweaks, user themes, extensions and dock settings."
            ),
            video(
              "nDIpnjaVoWE",
              "Sıfırdan Hyprland Ayarı Yapıyoruz",
              "Sıfırdan Hyprland Ayarı Yapıyoruz",
              "Yusuf İpek (Türkçe)",
              "Yusuf İpek (Turkish)",
              "Hyprland'i sıfırdan kurup yapılandırmayı, temel ayarları ve dikkat edilecek noktaları anlatır.",
              "Installs and configures Hyprland from scratch and explains essential settings and pitfalls."
            )
          ]),
          videos(
            "Ek videolar",
            "Extra videos",
            `İki ek kaynak: ilki İngilizce olarak XFCE masaüstünü tema, panel ve dock değişiklikleriyle modernleştirir; ikincisi Türkçe olarak GNOME eklentileriyle kişiselleştirme seçeneklerini gösterir.`,
            `Two extras: the first modernises the XFCE desktop with themes, panel and dock changes in English; the second shows personalisation options with GNOME extensions in Turkish.`,
            [
              video(
                "kUZsXUPtIJU",
                "XFCE Customization for Beginners – Make XFCE Look Amazing",
                "XFCE Customization for Beginners – Make XFCE Look Amazing",
                "ZacsTech (İngilizce)",
                "ZacsTech (English)",
                "XFCE'de tema, ikon, panel ve dock kullanarak hafif bir masaüstünü nasıl güzelleştireceğinizi gösterir.",
                "Shows how to make a lightweight XFCE desktop attractive with themes, icons, panels and a dock."
              ),
              video(
                "oDghlmt8pVg",
                "GNOME Eklentileriyle Masaüstünü Kişiselleştirme",
                "GNOME Eklentileriyle Masaüstünü Kişiselleştirme",
                "Yusuf İpek (Türkçe)",
                "Yusuf İpek (Turkish)",
                "GNOME Shell eklentileriyle panel, dock ve masaüstü düzenini Türkçe olarak kişiselleştirir.",
                "Personalises the panel, dock and desktop layout with GNOME Shell extensions in Turkish."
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
            `Aşağıdaki sekiz resmi kaynak GNOME, XFCE, KDE Plasma, Hyprland ve dotfiles ekosistemi için güvenilir başlangıç noktalarıdır. Sürüm notlarını ve yapılandırma sözdizimini kendi sisteminizdeki sürüme göre doğrulayın.`,
            `The eight official resources below are trusted starting points for GNOME, XFCE, KDE Plasma, Hyprland and the dotfiles ecosystem. Verify release notes and configuration syntax against the versions on your own system.`
          ),
          links("", "", [
            ext("https://extensions.gnome.org/", "GNOME Shell Extensions", "GNOME Shell eklentilerini bulma ve sürüm uyumluluğunu kontrol etme.", "Find GNOME Shell extensions and check version compatibility."),
            ext("https://help.gnome.org/users/gnome-help/stable/prefs.html", "GNOME Help: Preferences", "GNOME masaüstü tercihleri ve erişilebilirlik ayarları için resmi kullanıcı belgeleri.", "Official user documentation for GNOME desktop preferences and accessibility settings."),
            ext("https://docs.xfce.org/", "XFCE Documentation", "XFCE bileşenleri, panel, xfwm4 ve ayarlar için resmi belgeler.", "Official documentation for XFCE components, panels, xfwm4 and settings."),
            ext("https://wiki.hypr.land/", "Hyprland Wiki", "Hyprland yapılandırması, kısayollar, dekorasyon, pencere kuralları ve sorun giderme.", "Hyprland configuration, shortcuts, decoration, window rules and troubleshooting."),
            ext("https://github.com/hyprwm/Hyprland", "Hyprland Repository", "Hyprland kaynak kodu, sürüm notları ve sorun takibi.", "Hyprland source code, release notes and issue tracker."),
            ext("https://kde.org/plasma-desktop/", "KDE Plasma", "KDE Plasma masaüstü hakkında resmi bilgiler ve sürüm duyuruları.", "Official information and release announcements for the KDE Plasma desktop."),
            ext("https://github.com/catppuccin/catppuccin", "Catppuccin", "Çok sayıda uygulama ve masaüstü bileşeni için tutarlı pastel renk paletleri.", "Consistent pastel colour palettes for many apps and desktop components."),
            ext("https://github.com/JaKooLit/Hyprland-Dots", "Hyprland-Dots", "Hyprland, Waybar, Wofi ve terminal yapılandırmaları için örnek dotfiles deposu.", "Example dotfiles repository for Hyprland, Waybar, Wofi and terminal configurations.")
          ])
        ]
      )
    ]
  };

  LP.data.addArticles([guideDesktop]);
})();
