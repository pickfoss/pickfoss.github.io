window.LP = window.LP || {};

LP.data.addArticles([
{
    id: "linux-post-install-first-10-steps",
    category: "install-hardware",
    pinned: true,
    order: 2,
    icon: "sparkles",
    tone: "amber",
    published: "2026-12-24",
    updated: "2026-12-24",
    readingTime: 24,
    level: { tr: "Başlangıç", en: "Beginner" },
    title: {
      tr: "Linux Kurulumundan Sonra: İlk 10 Adım ve Günlük Kullanım Kurulumu",
      en: "After Installing Linux: The First 10 Steps and Everyday Setup"
    },
    summary: {
      tr: "Güncellemelerden sürücülere, Flatpak ve temel uygulamalardan yedekleme, gizlilik ve Windows alışkanlıklarının karşılıklarına kadar kurulum sonrası ilk günlerin eksiksiz yol haritası.",
      en: "A complete roadmap for your first days after installing Linux: from updates and drivers to Flatpak, core apps, backups, privacy, and the Linux equivalents of Windows habits."
    },
    highlights: {
      tr: [
        "Dağıtım ailesine göre güncelleme, sürücü ve dil ayarları",
        "Flatpak/Flathub kurulumu ve günlük uygulama seti",
        "Terminalde 10 temel komut, dosya sistemi ve yedekleme düzeni",
        "Windows alışkanlıklarının Linux karşılıkları ve sorun giderme tablosu"
      ],
      en: [
        "Updates, drivers, and language settings by distribution family",
        "Flatpak/Flathub setup and a core everyday application set",
        "Ten essential terminal commands, the filesystem, and a backup routine",
        "Linux equivalents of Windows habits and a troubleshooting table"
      ]
    },
    tags: {
      tr: ["Linux", "Kurulum sonrası", "Flatpak", "Yedekleme", "Başlangıç", "İpuçları"],
      en: ["Linux", "Post-install", "Flatpak", "Backup", "Beginners", "Tips"]
    },
    sections: [
      {
        id: "first-update",
        icon: "download",
        title: {
          tr: "1. Önce sistemi güncelleyin",
          en: "1. Update the system first"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "Kurulumu tamamladınız; artık sistem sizin. İlk iş yeni bir şey kurmak değil, mevcut sistemi güncellemek ve çalıştığını doğrulamaktır. Kurulum medyasındaki paketler indirdiğiniz tarihte kalmıştır; güncellemeler ise güvenlik yamalarını, çekirdek iyileştirmelerini ve donanım desteğini getirir.",
              en: "Installation is done; the system is yours now. The first job is not to install something new but to update what you have and check that it works. The packages on the installation media are frozen at the date you downloaded it; updates bring security patches, kernel improvements, and hardware support."
            }
          },
          {
            type: "p",
            text: {
              tr: "Aşağıdaki komutları dağıtım ailenize göre seçin. İlk çalıştırmada ağ bağlantınızın açık olduğundan emin olun; tüm paketleri tek seferde yüklemek yerine güncellemenin bitmesini bekleyin ve yeni bir çekirdek kurulduysa yeniden başlatın.",
              en: "Pick the commands below for your distribution family. Make sure you are online before the first run; let the upgrade finish rather than installing everything at once, and reboot if a new kernel was installed."
            }
          },
          {
            type: "code",
            label: {
              tr: "Debian / Ubuntu / Linux Mint / Pardus",
              en: "Debian / Ubuntu / Linux Mint / Pardus"
            },
            text: "sudo apt update && sudo apt upgrade",
            note: {
              tr: "Yeni bağımlılıklar gerektiren sürüm yükseltmeleri için sudo apt full-upgrade kullanabilirsiniz. İşlem sonunda yeni çekirdek kurulduysa yeniden başlatın.",
              en: "For upgrades that pull in new dependencies, you can use sudo apt full-upgrade. Reboot when the run finishes if a new kernel was installed."
            }
          },
          {
            type: "code",
            label: "Fedora",
            text: "sudo dnf upgrade --refresh",
            note: {
              tr: "Depo bilgilerini yenilemek için --refresh eklenir. Onay istendiğinde güncellemeleri uygulamak için onaylayın.",
              en: "--refresh refreshes repository metadata. Confirm the prompt to apply the updates."
            }
          },
          {
            type: "code",
            label: {
              tr: "Arch Linux / CachyOS",
              en: "Arch Linux / CachyOS"
            },
            text: "sudo pacman -Syu",
            note: {
              tr: "Arch tabanlı sistemlerde kısmi güncelleme yapmayın; paket kurmadan önce her zaman -Syu ile tam güncelleme alın.",
              en: "Never perform partial upgrades on Arch-based systems; always run a full -Syu upgrade before installing new packages."
            }
          },
          {
            type: "checklist",
            items: [
              {
                tr: "Güncelleme hatasız tamamlandı; çıktıda “failed” veya “error” satırı kalmadı.",
                en: "The upgrade finished without errors; no “failed” or “error” lines remain in the output."
              },
              {
                tr: "Yeni çekirdek kurulduysa sistem yeniden başlatıldı ve açılış sorunsuz tamamlandı.",
                en: "If a new kernel was installed, the system was rebooted and booted cleanly."
              },
              {
                tr: "Sistem saati ve ağ bağlantısı doğru görünüyor; tarayıcı bir siteyi açabiliyor.",
                en: "The system clock and network connection look right; a browser can open a website."
              }
            ]
          },
          {
            type: "callout",
            tone: "tip",
            title: {
              tr: "Güncelleme sonrası ilk yeniden başlatmayı ertelemeyin",
              en: "Do not postpone the first reboot after updating"
            },
            text: {
              tr: "Çekirdek, mikro kod veya grafik sürücüsü güncellemeleri ancak yeniden başlatmadan sonra etkinleşir. Kurulumdan sonraki ilk yeniden başlatmada sorun çıkarsa, önceki çekirdekle açılış yapabileceğinizi hatırlayın.",
              en: "Kernel, microcode, or graphics driver updates only take effect after a reboot. If the first reboot after installation runs into trouble, remember that you can boot with the previous kernel."
            }
          }
        ]
      },
      {
        id: "drivers",
        icon: "monitor",
        title: {
          tr: "2. Ekran kartı ve donanım sürücülerini doğrulayın",
          en: "2. Check graphics and hardware drivers"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "Linux çoğu donanımı kutudan çıktığı gibi tanır; ancak özellikle yeni NVIDIA kartlar, bazı Wi-Fi çipleri ve tarayıcılar ek sürücü veya ürün yazılımı isteyebilir. Kurulumdan sonra birkaç dakika ayırıp ekran, ağ, ses, yazıcı ve pil durumunu kontrol etmek sonradan yaşanacak sürprizleri önler.",
              en: "Linux recognises most hardware out of the box, but new NVIDIA cards, some Wi-Fi chips, and scanners may need extra drivers or firmware. Spending a few minutes after installation checking display, network, sound, printing, and battery status prevents surprises later."
            }
          },
          {
            type: "table",
            headers: {
              tr: ["Donanım", "Kontrol aracı veya komut", "Nelere dikkat etmeli?"],
              en: ["Hardware", "Tool or command to check", "What to look out for"]
            },
            rows: {
              tr: [
                ["Ekran kartı", "Sürücü Yöneticisi · Ek Sürücüler · lspci -k | grep -EA3 'VGA|3D'", "NVIDIA için kapalı sürücüyü dağıtımın kendi aracıyla kurun; Secure Boot açıksa MOK kaydı istenebilir. AMD ve Intel kartlar genellikle açık kaynak sürücülerle sorunsuz çalışır."],
                ["Wi-Fi ve Bluetooth", "nmcli device status · dmesg | grep -i firmware", "Sürücü veya ürün yazılımı eksikse geçici olarak Ethernet ya da telefon USB paylaşımı kullanın; dağıtımın depo paketini kurup yeniden başlatın."],
                ["Yazıcı ve tarayıcı", "Ayarlar › Yazıcılar · systemctl status cups", "Modern yazıcıların çoğu sürücüsüz (IPP Everywhere) çalışır. Tarayıcı için SANE paketlerinin ve kullanıcı izinlerinin kurulu olduğundan emin olun."],
                ["Ses ve mikrofon", "Ayarlar › Ses · pactl info", "Çıkış aygıtının doğru seçildiğini ve kanalların sessize alınmadığını kontrol edin. PipeWire çoğu dağıtımda varsayılan olarak gelir."],
                ["Pil ve güç (dizüstü)", "upower -e · upower -i /org/freedesktop/UPower/devices/battery_BAT0", "Aygıt yolunu upower -e çıktısından alın. Güç tasarrufu profilini Ayarlar › Güç bölümünden dengeleyin."]
              ],
              en: [
                ["Graphics card", "Driver Manager · Additional Drivers · lspci -k | grep -EA3 'VGA|3D'", "Install the proprietary NVIDIA driver through your distribution's own tool; with Secure Boot enabled it may ask for MOK enrolment. AMD and Intel cards usually work well with open-source drivers."],
                ["Wi-Fi and Bluetooth", "nmcli device status · dmesg | grep -i firmware", "If a driver or firmware is missing, temporarily use Ethernet or phone USB tethering; install the distribution's repository package and reboot."],
                ["Printer and scanner", "Settings › Printers · systemctl status cups", "Most modern printers work driverlessly (IPP Everywhere). For scanning, make sure SANE packages and user permissions are installed."],
                ["Sound and microphone", "Settings › Sound · pactl info", "Check that the right output device is selected and the channels are not muted. PipeWire is the default on most distributions."],
                ["Battery and power (laptop)", "upower -e · upower -i /org/freedesktop/UPower/devices/battery_BAT0", "Take the device path from upower -e output. Adjust the power profile in Settings › Power."]
              ]
            }
          },
          {
            type: "code",
            label: {
              tr: "Donanım özetini tek komutla görün",
              en: "See a hardware summary in one command"
            },
            text: "sudo apt install inxi\ninxi -Fz",
            note: {
              tr: "Fedora'da sudo dnf install inxi, Arch tabanlı sistemlerde sudo pacman -S inxi kullanın. -F tam donanım özetini, -z ise hassas bilgileri (seri numarası, MAC adresi) gizler.",
              en: "On Fedora use sudo dnf install inxi, on Arch-based systems sudo pacman -S inxi. -F prints a full hardware summary and -z hides sensitive details such as serial numbers and MAC addresses."
            }
          },
          {
            type: "list",
            items: [
              {
                tr: "Grafik sürücüsü kurulduktan sonra oturumu kapatıp açın veya yeniden başlatın; değişiklik ancak o zaman etkinleşir.",
                en: "After installing a graphics driver, log out and back in or reboot; the change only takes effect then."
              },
              {
                tr: "Ekranda yırtılma, takılma veya çözünürlük sorunu varsa önce dağıtımın sürücü aracını kontrol edin; rastgele PPA veya üçüncü taraf depo eklemeyin.",
                en: "If you see tearing, stuttering, or wrong resolution, check your distribution's driver tool first; do not add random PPAs or third-party repositories."
              },
              {
                tr: "Dizüstü bilgisayarda uyku modu, parlaklık tuşları ve harici monitör çıkışını ilk gün test edin.",
                en: "On a laptop, test suspend, brightness keys, and external monitor output on day one."
              }
            ]
          },
          {
            type: "callout",
            tone: "warn",
            title: {
              tr: "Üretici sitesinden indirilen .run dosyalarını tercih etmeyin",
              en: "Avoid .run installers downloaded from vendor websites"
            },
            text: {
              tr: "Özellikle NVIDIA sürücülerinde üreticinin sitesinden indirilen betikler çekirdek güncellemelerinde sistemi kırabilir. Dağıtımın deposundaki veya Flathub'daki sürümler hem güncelleme akışına dahildir hem de geri alınabilir. Secure Boot'u kalıcı olarak kapatmak yerine dağıtımın imzalı sürücü paketini kullanın.",
              en: "Vendor scripts from manufacturer websites, especially for NVIDIA, can break the system on kernel updates. Packages from your distribution's repositories or Flathub are part of the update flow and can be rolled back. Instead of disabling Secure Boot permanently, use your distribution's signed driver package."
            }
          }
        ]
      },
      {
        id: "language-keyboard",
        icon: "languages",
        title: {
          tr: "3. Dil, klavye, saat dilimi ve erişilebilirlik",
          en: "3. Language, keyboard, time zone, and accessibility"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "Kurulum sırasında seçtiğiniz dil ve klavye her zaman günlük kullanıma yetmeyebilir. Türkçe karakterlerin doğru yazılması, yazım denetimi, saat dilimi ve erişilebilirlik ayarları ilk gün tamamlanması gereken küçük ama sürekli hissedilen düzenlemelerdir.",
              en: "The language and keyboard chosen during installation may not be enough for everyday use. Correct Turkish characters, spell checking, time zone, and accessibility settings are small but constantly felt adjustments that belong on day one."
            }
          },
          {
            type: "code",
            label: {
              tr: "Saat dilimi ve yerel ayarları kontrol edin",
              en: "Check time zone and locale settings"
            },
            text: "sudo timedatectl set-timezone Europe/Istanbul\ntimedatectl\nlocale",
            note: {
              tr: "Saat dilimi yalnızca gösterimi değil, günlük kayıtlarını ve sertifika doğrulamasını da etkiler. locale çıktısında UTF-8 görünmelidir. Sistem dilini ve klavyeyi masaüstü Ayarlar › Bölge ve Dil bölümünden değiştirebilirsiniz.",
              en: "The time zone affects logs and certificate validation, not just the displayed time. The locale output should show UTF-8. You can also change system language and keyboard from Settings › Region & Language."
            }
          },
          {
            type: "list",
            items: [
              {
                tr: "Türkçe klavye için “Türkçe” veya “Turkish (F)” düzenini seçin; dizüstünde AltGr ile yazılan karakterleri (€, @, #) deneyin.",
                en: "Choose the “Turkish” or “Turkish (F)” layout; on a laptop, test characters typed with AltGr (€, @, #)."
              },
              {
                tr: "Yazım denetimi için LibreOffice ve tarayıcı Türkçe sözlüğünü kurun: Debian ailesinde sudo apt install hunspell-tr libreoffice-l10n-tr, Fedora'da sudo dnf install hunspell-tr libreoffice-langpack-tr.",
                en: "Install a Turkish dictionary for LibreOffice and the browser: on Debian family sudo apt install hunspell-tr libreoffice-l10n-tr, on Fedora sudo dnf install hunspell-tr libreoffice-langpack-tr."
              },
              {
                tr: "Erişilebilirlik: Ayarlar › Erişilebilirlik bölümünden büyük metin, yüksek kontrast, ekran okuyucu (Orca), yavaş tuşlar ve ekran klavyesi seçeneklerini gözden geçirin.",
                en: "Accessibility: review large text, high contrast, screen reader (Orca), slow keys, and on-screen keyboard in Settings › Accessibility."
              },
              {
                tr: "Dokunmatik yüzey için doğal kaydırma, sağ tık ve iki parmakla kaydırma ayarlarını test edin; hassasiyet kişiye göre değişir.",
                en: "Test natural scrolling, right-click, and two-finger scrolling for the touchpad; sensitivity is personal."
              }
            ]
          },
          {
            type: "callout",
            tone: "info",
            title: {
              tr: "Dual boot'ta Windows ile saat farkı",
              en: "Clock mismatch with Windows in dual boot"
            },
            text: {
              tr: "Windows donanım saatini yerel saate göre tutarken Linux UTC kullanır. İki sistem arasında saat farkı görürseniz Linux'ta sudo timedatectl set-local-rtc 1 --adjust-system-clock komutunu çalıştırabilir veya Windows'ta UTC kullanımını etkinleştirebilirsiniz. Bu ayarı yaptıktan sonra iki sistemi de yeniden başlatıp saati doğrulayın.",
              en: "Windows keeps the hardware clock in local time while Linux uses UTC. If the two systems disagree about the time, run sudo timedatectl set-local-rtc 1 --adjust-system-clock on Linux or enable UTC time in Windows. After changing it, reboot both systems and confirm the time."
            }
          }
        ]
      },
      {
        id: "flatpak-flathub",
        icon: "package",
        title: {
          tr: "4. Flatpak ve Flathub'ı kurun",
          en: "4. Set up Flatpak and Flathub"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "Flatpak, uygulamaları dağıtımdan bağımsız ve kendi bağımlılıklarıyla paketleyen bir sistemdir. Masaüstü uygulamalarının güncel sürümlerini kurmanın ve denemenin en kolay yollarından biridir; Flathub ise en büyük uygulama deposudur. Sistem araçları ve sürücüler için yerel paket yöneticisini, masaüstü uygulamaları için Flatpak'i tercih etmek dengeli bir yaklaşımdır.",
              en: "Flatpak packages applications independently of the distribution together with their own dependencies. It is one of the easiest ways to install and try current desktop applications, and Flathub is the largest app repository. Prefer the native package manager for system tools and drivers, and Flatpak for desktop apps."
            }
          },
          {
            type: "code",
            label: {
              tr: "Debian / Ubuntu / Linux Mint / Pardus",
              en: "Debian / Ubuntu / Linux Mint / Pardus"
            },
            text: "sudo apt install flatpak\nflatpak remote-add --if-not-exists flathub https://flathub.org/repo/flathub.flatpakrepo",
            note: {
              tr: "Kurulumdan sonra oturumu kapatıp açın; uygulama menüsünde Flatpak uygulamalarının görünmesi için bu gerekir.",
              en: "Log out and back in after setup; this is required for Flatpak apps to appear in the application menu."
            }
          },
          {
            type: "code",
            label: "Fedora",
            text: "sudo dnf install flatpak\nflatpak remote-add --if-not-exists flathub https://flathub.org/repo/flathub.flatpakrepo",
            note: {
              tr: "Fedora'da Flathub'ı GNOME Software üzerinden de etkinleştirebilirsiniz; komut satırı tüm masaüstlerinde aynı sonucu verir.",
              en: "On Fedora you can also enable Flathub from GNOME Software; the command line gives the same result on every desktop."
            }
          },
          {
            type: "code",
            label: {
              tr: "Arch Linux / CachyOS",
              en: "Arch Linux / CachyOS"
            },
            text: "sudo pacman -S flatpak\nflatpak remote-add --if-not-exists flathub https://flathub.org/repo/flathub.flatpakrepo",
            note: {
              tr: "Arch tabanlı sistemlerde paket kurmadan önce tam güncelleme almış olmanız gerekir.",
              en: "On Arch-based systems you should have run a full upgrade before installing packages."
            }
          },
          {
            type: "code",
            label: {
              tr: "Örnek kurulum ve güncelleme",
              en: "Example install and update"
            },
            text: "flatpak install flathub org.mozilla.firefox org.libreoffice.LibreOffice org.videolan.VLC\nflatpak list\nflatpak update",
            note: {
              tr: "Uygulama kimliklerini PickFOSS Uygulama Ara sayfasında veya Flathub'da bulabilirsiniz. flatpak uninstall <kimlik> ile kaldırabilirsiniz.",
              en: "You can find application IDs on the PickFOSS Find an App page or on Flathub. Remove an app with flatpak uninstall <id>."
            }
          },
          {
            type: "callout",
            tone: "info",
            title: {
              tr: "Flatpak mı, yerel paket mi?",
              en: "Flatpak or native package?"
            },
            text: {
              tr: "Flatpak uygulamaları günceldir ve dağıtım sürümünden bağımsızdır; buna karşılık diskte daha fazla yer kaplayabilir ve dosyalara erişim izinleriyle gelir. Flatseal uygulamasıyla bu izinleri görsel olarak yönetebilirsiniz. Güvenlik araçları, sürücüler ve kabuk araçları için dağıtımın kendi paketlerini kullanmaya devam edin.",
              en: "Flatpak apps are current and independent of the distribution release; on the other hand they can use more disk space and come with file-access permissions. Flatseal lets you manage those permissions visually. Keep using distribution packages for security tools, drivers, and shell utilities."
            }
          }
        ]
      },
      {
        id: "essential-apps",
        icon: "grid-2x2",
        title: {
          tr: "5. Günlük kullanım için temel uygulama setini kurun",
          en: "5. Install a core set of everyday applications"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "İlk gün elli uygulama kurmak yerine en sık kullandığınız beş iş akışına odaklanın: web, ofis, medya, e-posta ve parola yönetimi. Aşağıdaki seçki PickFOSS kataloğundan günlük kullanım için güvenilir bir başlangıçtır; gerisini ihtiyaç duydukça ekleyin.",
              en: "Instead of installing fifty apps on day one, focus on the five workflows you use most: web, office, media, email, and password management. The selection below is a reliable everyday starter from the PickFOSS catalogue; add the rest as you need them."
            }
          },
          {
            type: "table",
            headers: {
              tr: ["İhtiyaç", "PickFOSS'tan öneriler", "Kurulum notu"],
              en: ["Need", "Recommendations from PickFOSS", "Install note"]
            },
            rows: {
              tr: [
                ["Web tarayıcı", "Firefox, LibreWolf", "Flatpak kimlikleri org.mozilla.firefox ve io.gitlab.librewolf-community; sistem tarayıcısını da güncel tutun."],
                ["Ofis paketi", "LibreOffice, OnlyOffice", "LibreOffice çoğu dağıtımda kurulu gelir. OnlyOffice'i Flatpak ile kurup karmaşık belgelerde deneyebilirsiniz."],
                ["Medya oynatıcı", "VLC, mpv", "VLC için Flatpak kimliği org.videolan.VLC. mpv hafiftir ve terminalden mpv dosya.mp4 ile açılır."],
                ["E-posta ve takvim", "Thunderbird, Nextcloud", "Thunderbird e-posta ve takvimi tek yerde toplar; Nextcloud istemcisi kurumsal dosyalarınızı eşitler."],
                ["Parola yöneticisi", "KeePassXC, Bitwarden", "KeePassXC çevrimdışı kasa sunar; Bitwarden bulut tabanlıdır. Kurulumdan sonra kurtarma yedeğinizi alın."],
                ["Not ve bilgi tabanı", "Joplin, Logseq", "Notlarınızı markdown olarak tutun ve düzenli olarak harici diske veya bulut hesabınıza yedekleyin."]
              ],
              en: [
                ["Web browser", "Firefox, LibreWolf", "Flatpak IDs are org.mozilla.firefox and io.gitlab.librewolf-community; keep the system browser updated too."],
                ["Office suite", "LibreOffice, OnlyOffice", "LibreOffice ships with most distributions. You can try OnlyOffice from Flatpak for complex documents."],
                ["Media player", "VLC, mpv", "The Flatpak ID for VLC is org.videolan.VLC. mpv is lightweight and opens files from the terminal with mpv file.mp4."],
                ["Email and calendar", "Thunderbird, Nextcloud", "Thunderbird brings email and calendar together; the Nextcloud client syncs your institutional files."],
                ["Password manager", "KeePassXC, Bitwarden", "KeePassXC offers an offline vault; Bitwarden is cloud-based. Save a recovery backup after setup."],
                ["Notes and knowledge base", "Joplin, Logseq", "Keep notes in Markdown and back them up regularly to an external drive or cloud account."]
              ]
            }
          },
          {
            type: "links",
            title: {
              tr: "Kategorilerden keşfedin",
              en: "Explore by category"
            },
            items: [
              {
                href: "category.html?k=internet",
                label: { tr: "İnternet ve İletişim", en: "Internet & Communication" },
                text: { tr: "Tarayıcılar, e-posta istemcileri, mesajlaşma ve dosya paylaşımı", en: "Browsers, email clients, messaging, and file sharing" }
              },
              {
                href: "category.html?k=office",
                label: { tr: "Ofis ve Verimlilik", en: "Office & Productivity" },
                text: { tr: "Belge, tablo, sunum, not alma ve proje yönetimi", en: "Documents, spreadsheets, presentations, notes, and project management" }
              },
              {
                href: "category.html?k=multimedia",
                label: { tr: "Çoklu Ortam", en: "Multimedia" },
                text: { tr: "Medya oynatıcıları, ses ve video düzenleme araçları", en: "Media players, audio editors, and video tools" }
              },
              {
                href: "category.html?k=privacy",
                label: { tr: "Gizlilik ve Güvenlik", en: "Privacy & Security" },
                text: { tr: "Parola yöneticileri, şifreleme ve gizlilik araçları", en: "Password managers, encryption, and privacy tools" }
              }
            ]
          },
          {
            type: "callout",
            tone: "tip",
            title: {
              tr: "Tek bir kaynaktan kurun, çoğaltmayın",
              en: "Install from one source and avoid duplicates"
            },
            text: {
              tr: "Aynı uygulamanın hem yerel hem Flatpak sürümünü kurmak menüde iki simge ve karışık ayar dosyaları demektir. Bir uygulamayı hangi yolla kurduysanız güncellemelerini de aynı araçla yapın. Kararsızsanız sistem araçları için yerel, masaüstü uygulamaları için Flatpak yolunu seçin.",
              en: "Installing both native and Flatpak versions of the same app gives you two menu icons and split settings. Update an app through the same channel you installed it from. When in doubt, use native packages for system tools and Flatpak for desktop apps."
            }
          }
        ]
      },
      {
        id: "terminal-basics",
        icon: "terminal",
        title: {
          tr: "6. Terminalde ilk adımlar: 10 temel komut",
          en: "6. First steps in the terminal: 10 essential commands"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "Terminalden korkmak gerekmez; Linux'ta terminal, grafik arayüzün yapamadığı işleri gösteren bir kontrol panelidir. PickFOSS'taki kurulum komutlarını kopyalayıp yapıştıracak kadar bilmek bile yeterlidir. Ancak sudo ile çalışan komutları çalıştırmadan önce ne yaptığını anlamak önemlidir.",
              en: "There is no need to fear the terminal; on Linux it is a control panel that reveals what the graphical interface cannot do. Knowing enough to copy and paste the install commands on PickFOSS is already sufficient. Still, understand what a command does before running it with sudo."
            }
          },
          {
            type: "table",
            headers: {
              tr: ["Komut", "Ne yapar?", "Örnek"],
              en: ["Command", "What it does", "Example"]
            },
            rows: {
              tr: [
                ["pwd", "Bulunduğunuz dizinin tam yolunu gösterir.", "pwd"],
                ["ls -la", "Gizli dosyalar dahil ayrıntılı liste verir.", "ls -la ~/Belgeler"],
                ["cd", "Bir başka dizine geçer.", "cd ~/İndirilenler"],
                ["cp", "Dosya veya dizin kopyalar.", "cp rapor.odt yedek/"],
                ["mv", "Dosyayı taşır ya da adını değiştirir.", "mv eski.txt yeni.txt"],
                ["mkdir", "Yeni bir dizin oluşturur.", "mkdir projeler"],
                ["cat / less", "Metin dosyasını okur; less uzun dosyada sayfa sayfa gezinir.", "less /var/log/syslog"],
                ["df -h", "Disklerin doluluk oranını insan okur biçimde gösterir.", "df -h"],
                ["free -h", "Bellek ve takas alanı kullanımını gösterir.", "free -h"],
                ["man / --help", "Komutun kılavuzunu veya kısa yardımını açar.", "man ls · ls --help"]
              ],
              en: [
                ["pwd", "Prints the full path of the current directory.", "pwd"],
                ["ls -la", "Lists files in detail, including hidden ones.", "ls -la ~/Documents"],
                ["cd", "Changes to another directory.", "cd ~/Downloads"],
                ["cp", "Copies a file or directory.", "cp report.odt backup/"],
                ["mv", "Moves or renames a file.", "mv old.txt new.txt"],
                ["mkdir", "Creates a new directory.", "mkdir projects"],
                ["cat / less", "Reads a text file; less pages through long files.", "less /var/log/syslog"],
                ["df -h", "Shows disk usage in human-readable form.", "df -h"],
                ["free -h", "Shows memory and swap usage.", "free -h"],
                ["man / --help", "Opens a command's manual or quick help.", "man ls · ls --help"]
              ]
            }
          },
          {
            type: "code",
            label: {
              tr: "Sistemin durumuna hızlı bakış",
              en: "A quick look at system status"
            },
            text: "df -h\nfree -h\nip -brief address",
            note: {
              tr: "İlk komut disk doluluğunu, ikincisi belleği, üçüncüsü ağ arayüzlerini özetler. Bir komutun ne yaptığını bilmiyorsanız çalıştırmadan önce man sayfasına veya --help çıktısına bakın.",
              en: "The first command summarises disk usage, the second memory, and the third network interfaces. If you do not know what a command does, check its man page or --help output before running it."
            }
          },
          {
            type: "callout",
            tone: "warn",
            title: {
              tr: "Anlamadığınız komutu sudo ile çalıştırmayın",
              en: "Never run a command you do not understand with sudo"
            },
            text: {
              tr: "İnternetteki “tek satırlık çözüm”lerin bir kısmı sisteme kalıcı zarar verebilir. Özellikle rm -rf, disk biçimlendirme araçları (dd, mkfs) ve curl ... | sudo bash kalıplarından uzak durun. Bir komutu çalıştırmadan önce hangi dosyayı veya aygıtı hedeflediğini okuyun.",
              en: "Some “one-line fixes” on the internet can permanently damage your system. Stay away from rm -rf, disk tools (dd, mkfs), and curl ... | sudo bash patterns unless you fully understand them. Read which file or device a command targets before running it."
            }
          },
          {
            type: "callout",
            tone: "tip",
            title: {
              tr: "Terminalde işinizi hızlandıran kısayollar",
              en: "Shortcuts that speed up terminal work"
            },
            text: {
              tr: "Tab tuşu dosya ve komut adlarını tamamlar; yukarı ok önceki komutları getirir; Ctrl+R geçmişte arar; Ctrl+C çalışan komutu durdurur; Ctrl+Shift+V panodan yapıştırır; Ctrl+Shift+C seçimi kopyalar. Terminalde Ctrl+C'nin kopyalama değil, iptal anlamına geldiğini unutmayın.",
              en: "Tab completes file and command names; the up arrow recalls previous commands; Ctrl+R searches history; Ctrl+C stops the running command; Ctrl+Shift+V pastes from the clipboard; Ctrl+Shift+C copies the selection. Remember that in a terminal Ctrl+C means cancel, not copy."
            }
          }
        ]
      },
      {
        id: "filesystem",
        icon: "folder",
        title: {
          tr: "7. Dosya sistemi, ev dizini ve uygulama konumları",
          en: "7. Filesystem, home directory, and where things live"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "Windows'taki C: sürücüsü mantığının yerini Linux'ta tek bir kök ağacı alır. Her şey / altında başlar; kullanıcı dosyaları ise kendi ev dizininizde (~) durur. Bu yapıyı bir kez anlamak, dosya kaybını ve gereksiz yetki hatalarını büyük ölçüde önler.",
              en: "In place of Windows drive letters, Linux uses a single root tree. Everything starts under /, while your files live in your home directory (~). Understanding this structure once prevents most file loss and permission errors."
            }
          },
          {
            type: "table",
            headers: {
              tr: ["Yol", "Ne için kullanılır?", "Günlük hayatta örnek"],
              en: ["Path", "What is it for?", "Everyday example"]
            },
            rows: {
              tr: [
                ["/", "Kök dizin; tüm dosya sisteminin başlangıcı.", "Diskin tamamı buradan dallanır."],
                ["/home/kullanici (~)", "Belgeleriniz, masaüstünüz, indirilenler ve kişisel ayarlarınız.", "~/Belgeler, ~/İndirilenler, ~/.config"],
                ["/etc", "Sistem ve servis yapılandırma dosyaları.", "Ağ, yazıcı, saat dilimi ayarları"],
                ["/var/log", "Sistem ve uygulama günlükleri.", "Sorun giderme için journalctl ve log dosyaları"],
                ["/usr", "Paket yöneticisinin kurduğu programlar ve kütüphaneler.", "Elle dosya eklemeyin; paket yöneticisi yönetsin"],
                ["/media ve /mnt", "Takılı USB diskler ve geçici bağlama noktaları.", "Harici yedek diski"],
                ["/tmp", "Geçici dosyalar; yeniden başlatmada temizlenebilir.", "Büyük geçici çıktıları buraya koymayın"],
                ["/opt", "Üçüncü taraf büyük uygulamaların kendi dizinleri.", "Nadiren gerekir; tercihen paket kullanın"]
              ],
              en: [
                ["/", "Root directory; the start of the whole filesystem.", "The entire disk branches from here."],
                ["/home/user (~)", "Your documents, desktop, downloads, and personal settings.", "~/Documents, ~/Downloads, ~/.config"],
                ["/etc", "System and service configuration files.", "Network, printer, and time zone settings"],
                ["/var/log", "System and application logs.", "journalctl and log files for troubleshooting"],
                ["/usr", "Programs and libraries installed by the package manager.", "Do not add files by hand; let the package manager manage it"],
                ["/media and /mnt", "Mounted USB drives and temporary mount points.", "An external backup drive"],
                ["/tmp", "Temporary files; may be cleared on reboot.", "Do not store large temporary output here"],
                ["/opt", "Self-contained directories for large third-party apps.", "Rarely needed; prefer packages"]
              ]
            }
          },
          {
            type: "code",
            label: {
              tr: "Gizli dosyaları ve önbelleği inceleyin",
              en: "Inspect hidden files and cache"
            },
            text: "ls -la ~\ndu -sh ~/.cache ~/.local/share",
            note: {
              tr: "Nokta ile başlayan dosyalar gizlidir: .config uygulama ayarlarını, .local/share uygulama verilerini, .cache geçici önbelleği, .ssh ise SSH anahtarlarını tutar. .ssh dizinini kimseyle paylaşmayın ve yedeğini şifreli tutun.",
              en: "Files starting with a dot are hidden: .config holds app settings, .local/share app data, .cache temporary cache, and .ssh your SSH keys. Never share the .ssh directory and keep its backup encrypted."
            }
          },
          {
            type: "list",
            items: [
              {
                tr: "Kişisel dosyalarınızı ev dizininde tutun; kök dizine veya /usr altına elle belge koymayın.",
                en: "Keep personal files in your home directory; do not put documents in the root directory or under /usr by hand."
              },
              {
                tr: "Harici diskler takıldığında /media altında görünür; çıkarmadan önce dosya yöneticisindeki çıkar simgesini kullanın.",
                en: "External drives appear under /media when mounted; use the eject icon in your file manager before unplugging."
              },
              {
                tr: "Uygulama ayarlarını yedeklemek istiyorsanız ~/.config ve ~/.local/share dizinlerini seçin; tarayıcı profilleri de burada saklanır.",
                en: "To back up app settings, include ~/.config and ~/.local/share; browser profiles are stored there too."
              },
              {
                tr: "Disk alanı azalırsa önce du -sh komutuyla hangi dizinin büyüdüğünü bulun; rastgele sistem dizinleri silmeyin.",
                en: "If disk space runs low, first use du -sh to find which directory grew; do not delete system directories at random."
              }
            ]
          },
          {
            type: "callout",
            tone: "info",
            title: {
              tr: "/etc altında değişiklik yapmadan önce yedek alın",
              en: "Back up before changing anything under /etc"
            },
            text: {
              tr: "Sistem ayarlarını metin düzenleyiciyle değiştirdiğinizde önce dosyanın bir kopyasını farklı bir adla saklayın. Örneğin sudo cp /etc/fstab /etc/fstab.bak. Yanlış bir satır sistemi açılmaz hale getirebilir; yedek ise tek komutla geri dönmenizi sağlar.",
              en: "When editing system configuration by hand, keep a copy of the original under a different name first, e.g. sudo cp /etc/fstab /etc/fstab.bak. One wrong line can make the system unbootable, while a backup lets you recover with a single command."
            }
          }
        ]
      },
      {
        id: "backups",
        icon: "archive",
        title: {
          tr: "8. Yedekleme ve sistem anlık görüntüleri",
          en: "8. Backups and system snapshots"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "Yedek, Linux'ta da Windows'ta olduğu kadar önemlidir; belki daha da fazla, çünkü güncelleme ve yapılandırma denemeleri sırasında geri dönmek isteyebilirsiniz. İyi bir düzen üç kurala dayanır: en az iki farklı ortam, bir kopya evin/kurumun dışında ve düzenli olarak test edilen geri yükleme. Anlık görüntü ile yedek aynı şey değildir.",
              en: "Backups matter on Linux as much as on Windows, perhaps more, because you may want to roll back during updates or configuration experiments. A sound routine rests on three rules: at least two different media, one copy off-site, and restore tests at regular intervals. Snapshots and backups are not the same thing."
            }
          },
          {
            type: "table",
            headers: {
              tr: ["Araç", "Neyi korur?", "En uygun olduğu durum"],
              en: ["Tool", "What it protects", "Best for"]
            },
            rows: {
              tr: [
                ["Timeshift", "Sistem dosyalarının anlık görüntüsünü alır; güncelleme öncesi geri dönüş sağlar.", "Linux Mint, Ubuntu tabanlı dağıtımlar ve Btrfs kullanan sistemler"],
                ["Snapper", "Btrfs alt birimlerinin anlık görüntülerini ve temizliğini yönetir.", "openSUSE ve Btrfs ile kurulmuş Fedora, CachyOS gibi sistemler"],
                ["Déjà Dup / Yedekler", "Ev dizini ve belgeleri şifreli olarak yedekler.", "GNOME masaüstü kullanan bireysel kullanıcılar"],
                ["rsync", "Dizinleri artımlı olarak eşitler; komut satırından çalışır.", "Harici disk veya ağ sunucusuna düzenli yedek"],
                ["BorgBackup / restic", "Sürümlemeli, şifreli ve tekilleştirilmiş yedek depoları oluşturur.", "Birden fazla makine veya sunucu yöneten kullanıcılar"],
                ["Nextcloud", "Dosyaları sunucuyla eşitler ve sürüm geçmişi sunar.", "Kendi bulutunuzu kurmak veya kurumsal dosya paylaşımı"]
              ],
              en: [
                ["Timeshift", "Takes snapshots of system files for rolling back before updates.", "Linux Mint, Ubuntu-based distributions, and Btrfs systems"],
                ["Snapper", "Manages Btrfs subvolume snapshots and cleanup.", "openSUSE and systems installed with Btrfs such as Fedora or CachyOS"],
                ["Déjà Dup / Backups", "Backs up your home directory and documents with encryption.", "Individual users on GNOME desktops"],
                ["rsync", "Incrementally syncs directories from the command line.", "Regular backups to an external drive or network server"],
                ["BorgBackup / restic", "Creates versioned, encrypted, deduplicated backup repositories.", "Users managing several machines or servers"],
                ["Nextcloud", "Syncs files with a server and keeps version history.", "Running your own cloud or sharing files in an institution"]
              ]
            }
          },
          {
            type: "code",
            label: {
              tr: "rsync ile harici diske kopya",
              en: "Copy to an external drive with rsync"
            },
            text: "mkdir -p \"/media/$USER/BACKUP/Documents\"\nrsync -avh --delete ~/Documents/ \"/media/$USER/BACKUP/Documents/\"",
            note: {
              tr: "BACKUP yerine takılı diskinizin etiketini yazın; disk otomatik bağlandığında /media/kullanıcı/ETİKET altında görünür. Documents klasörünüz farklı adlandırılmışsa yolu ona göre değiştirin. Kaynak ve hedef yolun sonundaki / işareti önemlidir: kaynakta dizinin içeriğini, hedefte o dizinin kendisini hedefler. --delete hedefte kaynakta olmayan dosyaları siler; ilk denemede bu seçeneği kaldırıp deneme kopyası alın.",
              en: "Replace BACKUP with your mounted drive's label; when the drive mounts automatically it appears under /media/user/LABEL. Adjust ~/Documents if your folders use different names. The trailing / matters: on the source it means the directory's contents, on the destination the directory itself. --delete removes files on the target that no longer exist in the source; for a first run, omit it or test on a copy."
            }
          },
          {
            type: "checklist",
            items: [
              {
                tr: "Sistem anlık görüntüsü için Timeshift veya Snapper kuruldu ve haftalık zamanlama açıldı.",
                en: "Timeshift or Snapper is installed for system snapshots with a weekly schedule."
              },
              {
                tr: "Belgeler ve fotoğraflar harici bir diske veya kendi bulut sunucunuza düzenli kopyalanıyor.",
                en: "Documents and photos are copied regularly to an external drive or your own cloud server."
              },
              {
                tr: "Yedeklerin şifreli olduğundan ve parola yöneticisindeki kurtarma kodlarının yedeklendiğinden emin olundu.",
                en: "Backups are encrypted and password-manager recovery codes are stored safely."
              },
              {
                tr: "Bir dosyayı geri yükleyerek yedeğin gerçekten çalıştığı en az bir kez test edildi.",
                en: "Restore was tested at least once by recovering an actual file."
              }
            ]
          },
          {
            type: "callout",
            tone: "warn",
            title: {
              tr: "Anlık görüntü, disk arızasına karşı yedek değildir",
              en: "A snapshot is not a backup against disk failure"
            },
            text: {
              tr: "Aynı fiziksel diskte tutulan anlık görüntüler yalnızca yanlış güncelleme veya silinen dosya gibi mantıksal hatalara karşı işe yarar. Disk tamamen arızalandığında hem sistem hem de anlık görüntüler kaybolur. Sistem anlık görüntüsünü harici veya çevrimdışı bir kopyayla mutlaka birleştirin.",
              en: "Snapshots kept on the same physical disk only help with logical mistakes such as a bad update or a deleted file. If the disk fails, both the system and its snapshots are gone. Always pair system snapshots with an external or offline copy."
            }
          }
        ]
      },
      {
        id: "performance-privacy",
        icon: "shield-check",
        title: {
          tr: "9. Performans, güvenlik ve gizlilik ayarları",
          en: "9. Performance, security, and privacy settings"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "Kurulumdan sonraki ilk hafta içinde güvenlik duvarını açmak, otomatik güncellemeleri kontrol etmek ve gereksiz başlangıç servislerini gözden geçirmek iyi bir alışkanlıktır. Ayrıca donanım ürün yazılımı (firmware) güncellemelerini kontrol etmek, özellikle dizüstü bilgisayarlarda pil ve güvenlik açısından fark yaratır.",
              en: "Within your first week, enable the firewall, check automatic updates, and review unnecessary startup services. Checking hardware firmware updates also makes a difference for battery life and security, especially on laptops."
            }
          },
          {
            type: "code",
            label: {
              tr: "Güvenlik duvarı — Debian / Ubuntu / Linux Mint / Pardus",
              en: "Firewall — Debian / Ubuntu / Linux Mint / Pardus"
            },
            text: "sudo ufw enable\nsudo ufw status verbose",
            note: {
              tr: "Fedora'da firewalld varsayılan olarak gelir: sudo systemctl enable --now firewalld ve sudo firewall-cmd --state. Arch tabanlı sistemlerde sudo pacman -S ufw ile kurabilirsiniz. Sunucu değil masaüstü kullanıyorsanız gelen bağlantıları reddeden varsayılan politika yeterlidir.",
              en: "Fedora ships firewalld by default: sudo systemctl enable --now firewalld and sudo firewall-cmd --state. On Arch-based systems install it with sudo pacman -S ufw. On a desktop rather than a server, the default policy that rejects incoming connections is enough."
            }
          },
          {
            type: "code",
            label: {
              tr: "Bellenim güncellemelerini kontrol edin",
              en: "Check firmware updates"
            },
            text: "sudo fwupdmgr refresh\nfwupdmgr get-updates",
            note: {
              tr: "Güncelleme listelenirse sudo fwupdmgr update ile kurun. fwupd yalnızca destekleyen donanımlarda çalışır; dizüstünde güç kablosu takılıyken güncelleme yapın.",
              en: "If updates are listed, install them with sudo fwupdmgr update. fwupd only works on supported hardware; keep the laptop plugged in during firmware updates."
            }
          },
          {
            type: "checklist",
            items: [
              {
                tr: "Güvenlik duvarı açık ve gelen bağlantıları gereksiz kabul etmiyor.",
                en: "The firewall is enabled and does not accept unnecessary incoming connections."
              },
              {
                tr: "Otomatik güncellemeler açık; güncelleme yöneticisi düzenli olarak güvenlik yamalarını bildiriyor.",
                en: "Automatic updates are enabled and the update manager regularly reports security patches."
              },
              {
                tr: "Ekran kilidi, oturum açma parolası ve mümkünse tam disk şifrelemesi etkin.",
                en: "Screen lock, login password, and full-disk encryption where possible are enabled."
              },
              {
                tr: "Başlangıçta açılan gereksiz uygulamalar kapatıldı; systemctl --failed çıktısı temiz.",
                en: "Unnecessary startup applications are disabled; systemctl --failed output is clean."
              },
              {
                tr: "Tarayıcıda reklam/izleyici engelleyici ve güçlü bir parola yöneticisi kullanılıyor.",
                en: "The browser uses an ad/tracker blocker and a strong password manager."
              },
              {
                tr: "Yazılımlar yalnızca resmî depolardan, Flathub'dan veya güvenilir üreticilerden kuruluyor.",
                en: "Software is installed only from official repositories, Flathub, or trusted vendors."
              },
              {
                tr: "Yedeklerin geri yüklenmesi bir kez test edildi; yedekleme planı yazılı.",
                en: "Restoring backups has been tested once and the backup plan is written down."
              }
            ]
          },
          {
            type: "callout",
            tone: "tip",
            title: {
              tr: "İnternetteki “hızlandırma” betiklerine temkinli yaklaşın",
              en: "Be cautious with “optimisation” scripts from the internet"
            },
            text: {
              tr: "Rastgele çalıştırılan betikler çekirdek parametrelerini, servisleri veya masaüstü ayarlarını bozabilir. Eski bir makinede gerçekten hızlanmak istiyorsanız hafif bir masaüstü ortamı (Xfce, LXQt) ve zram kullanmak gibi geri alınabilir, belgelenmiş yöntemleri tercih edin. Değişikliklerinizi not edin.",
              en: "Scripts run at random can break kernel parameters, services, or desktop settings. If you genuinely need speed on an old machine, prefer documented and reversible steps such as a lightweight desktop (Xfce, LXQt) and zram. Note down the changes you make."
            }
          }
        ]
      },
      {
        id: "switching-from-windows",
        icon: "grid-2x2",
        title: {
          tr: "10. Windows alışkanlıklarının Linux karşılıkları",
          en: "10. Windows habits and their Linux equivalents"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "Windows'tan gelen kullanıcıların ilk günlerde yaşadığı zorlukların çoğu teknik değil, alışkanlık kaynaklıdır. Aradığınız aracın adı değişmiştir ama işi aynıdır. Aşağıdaki eşleştirme tablosu, “Windows'ta şöyle yapıyordum” dediğiniz anda Linux'ta nereye bakacağınızı gösterir.",
              en: "Most difficulties Windows users face in their first days come from habits, not technology. The tool may have a different name, but the job is the same. The table below shows where to look on Linux whenever you think “I used to do this in Windows”."
            }
          },
          {
            type: "table",
            headers: {
              tr: ["Windows'ta", "Linux'ta", "Not"],
              en: ["On Windows", "On Linux", "Note"]
            },
            rows: {
              tr: [
                ["C:\\Users\\Ad", "/home/ad", "Ev dizini ~ ile kısaltılır; belgeleriniz burada yaşar."],
                ["C:\\Program Files", "Paket yöneticisi, /usr, /opt veya Flatpak", "Uygulamaları elle program files dizinine kopyalamayın."],
                ["Görev Yöneticisi", "Sistem İzleyicisi · htop · btop", "İşlem, bellek ve disk kullanımını gösterir; gerekirse işlem sonlandırılır."],
                ["Aygıt Yöneticisi", "lspci -k · lsusb · inxi -Fz", "Aygıtın hangi çekirdek sürücüsünü kullandığını gösterir."],
                ["Windows Update", "Güncelleme Yöneticisi · apt · dnf · pacman · flatpak update", "Güncellemeleri düzenli çalıştırın; yeni çekirdekte yeniden başlatmayı unutmayın."],
                ["Denetim Masası / Ayarlar", "Sistem Ayarları (GNOME, KDE, Xfce)", "Dağıtıma göre uygulama adı değişir: gnome-control-center, systemsettings, xfce4-settings-manager."],
                ["Windows Gezgini", "Dosya Yöneticisi: Nautilus, Dolphin, Thunar", "Adres satırına ~/Belgeler yazarak hızlıca gidebilirsiniz."],
                ["MS Office", "LibreOffice · OnlyOffice", "Belge, tablo ve sunumlar için; karmaşık dosyalarda biçim farklarını test edin."],
                ["Outlook", "Thunderbird · Nextcloud Takvim", "E-posta, takvim ve kişileri yönetir."],
                ["WinRAR / 7-Zip", "Arşiv Yöneticisi · unzip · tar", "Sağ tık menüsünden çıkarabilir veya terminalden açabilirsiniz."],
                ["Notepad", "gedit · Kate · Mousepad · Xed", "Masaüstüne göre değişen metin düzenleyiciler."],
                ["Paint / Photoshop", "GIMP · Krita · Inkscape · Pinta", "Fotoğraf için GIMP, çizim için Krita, vektör için Inkscape."],
                ["cmd / PowerShell", "Terminal + Bash veya Zsh", "Ortak komutlar benzerdir; paket komutları dağıtıma göre değişir."],
                ["Setup.exe çalıştırmak", "Native paket, Flatpak veya Bottles/Wine", "Önce açık kaynak alternatifini arayın; Windows uygulamasını son çare olarak deneyin."]
              ],
              en: [
                ["C:\\Users\\Name", "/home/name", "The home directory is shortened to ~; your files live here."],
                ["C:\\Program Files", "Package manager, /usr, /opt, or Flatpak", "Do not copy apps into system directories by hand."],
                ["Task Manager", "System Monitor · htop · btop", "Shows process, memory, and disk usage; end a process if needed."],
                ["Device Manager", "lspci -k · lsusb · inxi -Fz", "Shows which kernel driver a device is using."],
                ["Windows Update", "Update Manager · apt · dnf · pacman · flatpak update", "Run updates regularly and reboot after a new kernel."],
                ["Control Panel / Settings", "System Settings (GNOME, KDE, Xfce)", "The app name varies by desktop: gnome-control-center, systemsettings, xfce4-settings-manager."],
                ["Windows Explorer", "File Manager: Nautilus, Dolphin, Thunar", "Type ~/Documents in the address bar to jump straight there."],
                ["MS Office", "LibreOffice · OnlyOffice", "For documents, spreadsheets, and presentations; test formatting on complex files."],
                ["Outlook", "Thunderbird · Nextcloud Calendar", "Manages email, calendar, and contacts."],
                ["WinRAR / 7-Zip", "Archive Manager · unzip · tar", "Extract from the right-click menu or from the terminal."],
                ["Notepad", "gedit · Kate · Mousepad · Xed", "Text editors that depend on the desktop."],
                ["Paint / Photoshop", "GIMP · Krita · Inkscape · Pinta", "GIMP for photos, Krita for painting, Inkscape for vector graphics."],
                ["cmd / PowerShell", "Terminal + Bash or Zsh", "Common commands are similar; package commands vary by distribution."],
                ["Running Setup.exe", "Native package, Flatpak, or Bottles/Wine", "Look for an open-source alternative first; try Windows apps only as a last resort."]
              ]
            }
          },
          {
            type: "list",
            items: [
              {
                tr: "Windows tuşu → Super tuşu: Uygulama menüsünü açar, pencereleri düzenler ve kısayollarla birlikte çalışır.",
                en: "Windows key → Super key: it opens the app menu, tiles windows, and works with shortcuts."
              },
              {
                tr: "Ctrl+C / Ctrl+V çoğu uygulamada aynıdır; terminalde yapıştırmak için Ctrl+Shift+V, kopyalamak için Ctrl+Shift+C kullanılır.",
                en: "Ctrl+C / Ctrl+V work the same in most apps; in the terminal use Ctrl+Shift+V to paste and Ctrl+Shift+C to copy."
              },
              {
                tr: "Alt+Tab pencereler arasında, Super+ok tuşları pencereleri ekran kenarlarına yapıştırmak için kullanılır. Sık kullandığınız kısayolları Ayarlar › Klavye bölümünden kişiselleştirebilirsiniz.",
                en: "Alt+Tab switches windows and Super+arrows snaps windows to screen edges. Customise frequent shortcuts in Settings › Keyboard."
              },
              {
                tr: "Kurulumları çoğunlukla mağaza veya terminelle yaparsınız; .exe dosyasını çift tıklamak Windows'taki gibi çalışmaz.",
                en: "Install software mostly through a software centre or the terminal; double-clicking an .exe does not work as it does on Windows."
              }
            ]
          },
          {
            type: "callout",
            tone: "tip",
            title: {
              tr: "Windows uygulamasını zorlamak yerine alternatifini arayın",
              en: "Look for an alternative instead of forcing a Windows app"
            },
            text: {
              tr: "PickFOSS Uygulama Ara sayfası, bir uygulamanın Linux'ta veya Flathub'da bulunup bulunmadığını söyler ve yoksa açık kaynak alternatifleri önerir. Yalnızca gerçekten zorunlu kalan tek tük Windows uygulaması için Bottles veya Wine gibi çözümlere yönelin.",
              en: "The PickFOSS Find an App page tells you whether an application exists on Linux or Flathub and suggests open-source alternatives if it does not. Reserve options like Bottles or Wine for the few Windows apps you truly cannot replace."
            }
          }
        ]
      },
      {
        id: "troubleshooting",
        icon: "alert-circle",
        title: {
          tr: "11. Kurulum sonrası sık karşılaşılan sorunlar",
          en: "11. Common post-install issues"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "Kurulumdan sonraki ilk günlerde en sık görülen sorunlar genellikle sürücü, yetki veya yapılandırma kaynaklıdır ve çoğunun basit bir çözümü vardır. Sorunu çözerken tek seferde tek değişiklik yapın; böylece hangi adımın işe yaradığını bilirsiniz.",
              en: "The most common issues in your first days are usually driver, permission, or configuration related, and most have a simple fix. Change one thing at a time while troubleshooting; that way you know which step worked."
            }
          },
          {
            type: "table",
            headers: {
              tr: ["Belirti", "Olası neden", "Çözüm"],
              en: ["Symptom", "Likely cause", "Fix"]
            },
            rows: {
              tr: [
                ["Açılışta siyah ekran veya takılma (NVIDIA)", "Kapalı sürücü kurulu değil ya da yanlış mod seçili", "Önyükleme menüsünden “safe graphics / nomodeset” seçeneğini deneyin; ardından dağıtımın sürücü aracıyla kapalı sürücüyü kurun. Secure Boot açıksa MOK kaydını tamamlayın."],
                ["Wi-Fi ağı görünmüyor", "Ürün yazılımı eksik veya radyo rfkill ile kapatılmış", "rfkill list çalıştırın, dmesg | grep -i firmware çıktısını okuyun. Geçici olarak Ethernet veya telefon USB paylaşımıyla bağlanıp eksik firmware paketini kurun."],
                ["Ses gelmiyor", "Yanlış çıkış aygıtı seçili veya kanal sessizde", "Ayarlar › Ses bölümünde çıkış aygıtını değiştirin; pavucontrol veya alsamixer ile kanalları kontrol edin."],
                ["Flatpak uygulaması menüde görünmüyor", "Oturum yenilenmemiş veya portal servisi eksik", "Oturumu kapatıp açın; flatpak run <uygulama-kimliği> çalışıyor mu deneyin. Gerekirse xdg-desktop-portal paketini kurun."],
                ["Türkçe karakterler bozuk görünüyor", "Locale UTF-8 değil veya yanlış klavye düzeni seçili", "locale ve localectl status çıktılarını kontrol edin; UTF-8 içermiyorsa dil ayarlarını düzeltin ve oturumu yenileyin."],
                ["Yazıcı yazdırmıyor", "CUPS servisi kapalı veya yanlış kuyruk", "systemctl status cups ile servisi kontrol edin, Ayarlar › Yazıcılar bölümünden kuyruğu silip yeniden ekleyin. lpstat -p -d çıktısına bakın."],
                ["Windows ile saat farklı", "Windows yerel saati, Linux UTC'yi kullanıyor", "Linux'ta sudo timedatectl set-local-rtc 1 --adjust-system-clock çalıştırın veya Windows'ta UTC kullanımını etkinleştirin."],
                ["Disk alanı beklenmedik şekilde doluyor", "Günlükler, paket önbelleği veya anlık görüntüler büyümüş", "journalctl --disk-usage ve sudo du -sh /var/log ~/.cache çıktılarını inceleyin; Timeshift/Snapper temizliğini ayarlayın."]
              ],
              en: [
                ["Black screen or freeze at boot (NVIDIA)", "Proprietary driver not installed or wrong mode selected", "Try the “safe graphics / nomodeset” boot option, then install the proprietary driver with your distribution's driver tool. Complete MOK enrolment if Secure Boot is on."],
                ["Wi-Fi network not visible", "Missing firmware or radio blocked by rfkill", "Run rfkill list and read dmesg | grep -i firmware. Temporarily connect via Ethernet or phone USB tethering and install the missing firmware package."],
                ["No sound", "Wrong output device selected or channel muted", "Switch the output device in Settings › Sound; check channels with pavucontrol or alsamixer."],
                ["Flatpak app missing from the menu", "Session not refreshed or portal service missing", "Log out and back in; test flatpak run <app-id>. Install the xdg-desktop-portal package if needed."],
                ["Turkish characters look corrupted", "Locale is not UTF-8 or wrong keyboard layout selected", "Check locale and localectl status; fix language settings if UTF-8 is missing and refresh the session."],
                ["Printer does not print", "CUPS service stopped or wrong queue", "Check the service with systemctl status cups, remove and re-add the queue in Settings › Printers. Inspect lpstat -p -d."],
                ["Clock differs from Windows", "Windows uses local time while Linux uses UTC", "Run sudo timedatectl set-local-rtc 1 --adjust-system-clock on Linux or enable UTC time in Windows."],
                ["Disk space filling unexpectedly", "Logs, package cache, or snapshots have grown", "Inspect journalctl --disk-usage and sudo du -sh /var/log ~/.cache; adjust Timeshift/Snapper retention."]
              ]
            }
          },
          {
            type: "callout",
            tone: "info",
            title: {
              tr: "Yardım isterken günlük çıktısını paylaşın",
              en: "Share log output when asking for help"
            },
            text: {
              tr: "“Çalışmıyor” demek yerine belirtiyi, hangi komutu çalıştırdığınızı ve hata mesajını yazın. journalctl -p err -b son açılıştaki hataları, systemctl --failed başarısız servisleri, inxi -Fz ise donanım özetini gösterir. Forumlarda kişisel bilgilerinizi (seri numarası, MAC adresi) paylaşmamaya dikkat edin.",
              en: "Instead of saying “it does not work”, describe the symptom, the command you ran, and the error message. journalctl -p err -b shows errors from the last boot, systemctl --failed lists failed services, and inxi -Fz gives a hardware summary. Avoid sharing personal identifiers such as serial numbers or MAC addresses on forums."
            }
          }
        ]
      },
      {
        id: "checklist",
        icon: "list",
        title: {
          tr: "Kurulum sonrası kontrol listesi",
          en: "Post-install checklist"
        },
        blocks: [
          {
            type: "p",
            text: {
              tr: "Aşağıdaki maddeleri ilk hafta içinde işaretlemek, sonradan “keşke şunu da yapsaydım” demenizi önler. Hepsini tek günde bitirmek zorunda değilsiniz; önemli olan yedekleme ve güncelleme düzenini baştan kurmaktır.",
              en: "Ticking these items off within your first week prevents later “I wish I had done that” moments. You do not have to finish them all in one day; what matters is setting up updates and backups properly from the start."
            }
          },
          {
            type: "checklist",
            items: [
              {
                tr: "Sistem güncellendi ve gerekliyse yeniden başlatıldı; açılış sorunsuz.",
                en: "The system is updated and rebooted if needed; it boots cleanly."
              },
              {
                tr: "Ekran kartı, Wi-Fi, ses, yazıcı ve dizüstü güç ayarları kontrol edildi.",
                en: "Graphics, Wi-Fi, sound, printing, and laptop power settings are checked."
              },
              {
                tr: "Dil, klavye, saat dilimi ve erişilebilirlik ayarları tamamlandı.",
                en: "Language, keyboard, time zone, and accessibility settings are complete."
              },
              {
                tr: "Flatpak ve Flathub kuruldu; günlük kullanım için temel uygulamalar yüklendi.",
                en: "Flatpak and Flathub are set up; core everyday applications are installed."
              },
              {
                tr: "Aynı uygulamanın iki farklı sürümü (yerel + Flatpak) kurulu değil.",
                en: "No application is installed twice (native + Flatpak)."
              },
              {
                tr: "Güvenlik duvarı açıldı; otomatik güncellemeler denetlendi.",
                en: "The firewall is enabled and automatic updates were reviewed."
              },
              {
                tr: "Bellenim güncellemeleri kontrol edildi.",
                en: "Firmware updates were checked."
              },
              {
                tr: "Sistem anlık görüntüsü (Timeshift/Snapper) ve harici yedekleme planı kuruldu.",
                en: "System snapshots (Timeshift/Snapper) and an external backup plan are in place."
              },
              {
                tr: "Bir dosyanın yedekten geri yüklenmesi test edildi.",
                en: "Restoring a file from backup was tested."
              },
              {
                tr: "Parola yöneticisi kuruldu ve kurtarma yedeği alındı.",
                en: "A password manager is installed and its recovery backup is saved."
              },
              {
                tr: "Terminalde en az 10 temel komut ve man sayfası denendi.",
                en: "At least the ten essential terminal commands and a man page were tried."
              },
              {
                tr: "Karşılaşılan sorunlar ve çözümleri küçük bir not dosyasına yazıldı.",
                en: "Issues encountered and their fixes are recorded in a small notes file."
              }
            ]
          },
          {
            type: "cta",
            title: {
              tr: "Sıradaki adım: kendi araç setinizi seçin",
              en: "Next step: choose your own toolkit"
            },
            text: {
              tr: "Günlük işleriniz için açık kaynak uygulamaları kategorilerden bulabilir ya da bir uygulamanın Linux'ta olup olmadığını Uygulama Ara sayfasında sorgulayabilirsiniz.",
              en: "Find open-source applications for everyday work in the categories, or check whether an app is available on Linux from the Find an App page."
            },
            actions: [
              {
                label: { tr: "Kategorilere göz at", en: "Browse categories" },
                href: "categories.html",
                kind: "primary",
                icon: "grid-2x2"
              },
              {
                label: { tr: "Uygulama Ara", en: "Find an App" },
                href: "app-search.html",
                kind: "secondary",
                icon: "search"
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
              tr: "Yazılı adımları görsel olarak takip etmek isterseniz aşağıdaki iki videoyu kullanabilirsiniz. İlk video İngilizce ve Linux Mint 22.3 kurulum sonrası ayarlarını anlatır; ikinci video Türkçe olarak kurulum sonrası yapılmaması gereken 16 ayarı ele alır.",
              en: "If you want to follow the written steps visually, use the two videos below. The first is in English and covers post-install settings for Linux Mint 22.3; the second is in Turkish and walks through 16 settings not to skip after installing Linux."
            }
          },
          {
            type: "videos",
            items: [
              {
                id: "1gBKFvAjefM",
                url: "https://www.youtube.com/watch?v=1gBKFvAjefM",
                title: {
                  tr: "12 Things to Do After Installing Linux Mint 22.3 | Essential Setup Guide",
                  en: "12 Things to Do After Installing Linux Mint 22.3 | Essential Setup Guide"
                },
                source: {
                  tr: "Love Linux Mint (İngilizce)",
                  en: "Love Linux Mint (English)"
                },
                description: {
                  tr: "Masaüstü, güncelleme, sürücü, güvenlik duvarı, Timeshift ve başlangıç ayarlarını anlatan 12 maddelik kurulum sonrası rehberi.",
                  en: "A 12-point post-install guide covering desktop, updates, drivers, firewall, Timeshift, and startup settings."
                }
              },
              {
                id: "rnNoaWYJYlU",
                url: "https://www.youtube.com/watch?v=rnNoaWYJYlU",
                title: {
                  tr: "Linux Kurdun. Sakın Bu 16 Ayarı Atlama!",
                  en: "Linux Kurdun. Sakın Bu 16 Ayarı Atlama!"
                },
                source: {
                  tr: "Yusuf İpek (Türkçe)",
                  en: "Yusuf İpek (Turkish)"
                },
                description: {
                  tr: "Kurulum sonrası yapılması gereken 16 ayarı Türkçe olarak anlatan uygulamalı rehber.",
                  en: "A hands-on Turkish walkthrough of 16 settings you should not skip after installing Linux."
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
                href: "article.html?id=linux-installation-guide",
                label: { tr: "Linux kurulum rehberi", en: "Linux installation guide" },
                text: { tr: "USB hazırlığından ilk açılışa kadar adım adım kurulum", en: "Step-by-step installation from USB preparation to first boot" }
              },
              {
                href: "https://docs.flathub.org/",
                external: true,
                label: "Flathub Docs",
                text: { tr: "Flatpak uygulamaları, izinler ve sorun giderme", en: "Flatpak apps, permissions, and troubleshooting" }
              },
              {
                href: "https://linuxmint-user-guide.readthedocs.io/en/latest/",
                external: true,
                label: "Linux Mint User Guide",
                text: { tr: "Linux Mint için resmî kullanım kılavuzu", en: "Official user guide for Linux Mint" }
              },
              {
                href: "https://wiki.archlinux.org/title/Main_page",
                external: true,
                label: "Arch Wiki",
                text: { tr: "Hemen her dağıtımda işe yarayan ayrıntılı sistem belgeleri", en: "Detailed system documentation useful on almost any distribution" }
              },
              {
                href: "https://docs.fedoraproject.org/",
                external: true,
                label: "Fedora Docs",
                text: { tr: "Fedora kurulum, yükseltme ve sistem yönetimi belgeleri", en: "Fedora installation, upgrade, and administration documentation" }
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
              tr: "Kurulum sonrası ayarları pekiştirmek için iki ek video: ilki İngilizce olarak Linux Mint'te yapılması gereken 18 ayarı, ikincisi Türkçe olarak kurulum sonrası 14 öneriyi anlatıyor.",
              en: "Two extras to reinforce post-install setup: the first covers 18 things to do after installing Linux Mint in English, the second shares 14 post-install recommendations in Turkish."
            },
            items: [
              {
                id: "kV8Hu54zhbA",
                url: "https://www.youtube.com/watch?v=kV8Hu54zhbA",
                title: {
                  tr: "18 Things You MUST DO After Installing Linux Mint 22 (Right Now!)",
                  en: "18 Things You MUST DO After Installing Linux Mint 22 (Right Now!)"
                },
                source: {
                  tr: "Linux Tex (İngilizce)",
                  en: "Linux Tex (English)"
                },
                description: {
                  tr: "Linux Mint kurulumundan hemen sonra yapılması önerilen güncelleme, sürücü, uygulama ve gizlilik ayarları.",
                  en: "Updates, drivers, applications, and privacy settings recommended right after installing Linux Mint."
                }
              },
              {
                id: "W51HStJmna8",
                url: "https://www.youtube.com/watch?v=W51HStJmna8",
                title: {
                  tr: "Linux Kurulumu Sonrası 14 ÖNERİ",
                  en: "14 Recommendations After Installing Linux"
                },
                source: {
                  tr: "Yusuf İpek (Türkçe)",
                  en: "Yusuf İpek (Turkish)"
                },
                description: {
                  tr: "Kurulum sonrası ilk ayarlar, temel uygulamalar ve günlük kullanım için pratik öneriler.",
                  en: "Initial settings, essential apps, and practical tips for daily use after installation."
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
              tr: "Kurulum sonrası ayarları güvenilir kaynaklardan derinleştirmek için sistem bakımı, güncelleme, Flatpak ve yedekleme belgelerine aşağıdan göz atabilirsiniz.",
              en: "To deepen your post-install setup from trusted sources, browse the system maintenance, update, Flatpak, and backup documentation below."
            }
          },
          {
            type: "links",
            items: [
              {
                href: "https://wiki.archlinux.org/title/General_recommendations",
                external: true,
                label: "Arch Wiki — General recommendations",
                text: {
                  tr: "Kurulum sonrası sistem bakımı, güvenlik ve kullanışlılık için topluluk önerileri",
                  en: "Community recommendations for post-install maintenance, security, and usability"
                }
              },
              {
                href: "https://wiki.archlinux.org/title/System_maintenance",
                external: true,
                label: "Arch Wiki — System maintenance",
                text: {
                  tr: "Güncelleme, yedekleme ve sistem bakımı için düzenli işlemler",
                  en: "Routine tasks for updates, backups, and system maintenance"
                }
              },
              {
                href: "https://wiki.ubuntu.com/UncomplicatedFirewall",
                external: true,
                label: "Ubuntu Wiki — Uncomplicated Firewall",
                text: {
                  tr: "UFW güvenlik duvarının kurulumu ve temel kullanımı",
                  en: "Installing and using the UFW firewall basics"
                }
              },
              {
                href: "https://docs.flatpak.org/",
                external: true,
                label: "Flatpak belgeleri",
                text: {
                  tr: "Flatpak kurulumu, izinler ve uygulama paketleme belgeleri",
                  en: "Flatpak installation, permissions, and app packaging documentation"
                }
              },
              {
                href: "https://flathub.org/",
                external: true,
                label: "Flathub",
                text: {
                  tr: "Linux için binlerce açık kaynak uygulamanın bulunduğu mağaza",
                  en: "Store of thousands of open-source apps for Linux"
                }
              },
              {
                href: "https://github.com/linuxmint/timeshift",
                external: true,
                label: "Timeshift (GitHub)",
                text: {
                  tr: "Sistem anlık görüntüsü ve geri yükleme aracı",
                  en: "System snapshot and restore tool"
                }
              },
              {
                href: "https://github.com/luong-komorebi/Awesome-Linux-Software",
                external: true,
                label: "Awesome Linux Software",
                text: {
                  tr: "Kategorilere ayrılmış topluluk açık kaynak uygulama listesi",
                  en: "Community-curated list of open-source apps by category"
                }
              },
              {
                href: "https://ubuntu.com/tutorials/command-line-for-beginners",
                external: true,
                label: "Ubuntu — Command line for beginners",
                text: {
                  tr: "Terminal temellerini öğreten resmî başlangıç eğitimi",
                  en: "Official beginner tutorial teaching terminal basics"
                }
              }
            ]
          }
        ]
      }
    ]
  }
]);
